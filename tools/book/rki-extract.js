#!/usr/bin/env node
/*
 * Выгрузка уроков РКИ (rki/lessons/*) в «сырой» JSON для rki-export.js.
 * Уроки РКИ — это данные и генераторы, которые исполняет движок в браузере (rki/engine/engine.js), поэтому здесь урок запускается
 * в настоящем браузере (Playwright, как в остальных проверках проекта) на русском, узбекском и английском: из страницы берутся
 * готовая теория (HTML), упражнения, словарь, задания тренажёра и теста. Случайность зафиксирована (Math.random с зерном) —
 * выгрузка повторяема. Ничего в rki/ не меняется.
 *
 *   node tools/book/rki-extract.js <папка-репозитория> <выход.json> [--lessons a1-0-1,a1-1-1]
 */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (pos.length < 2) { console.error('Использование: rki-extract.js <папка-репозитория> <выход.json> [--lessons a,b]'); process.exit(2); }
const ROOT = path.resolve(pos[0]), OUT = path.resolve(pos[1]), RKI = path.join(ROOT, 'rki');
const only = opt('lessons') ? opt('lessons').split(',') : null;

// реестр уроков (rki/lessons/index.js) — только то, что в оглавлении курса
const box = { window: {} }; vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(RKI, 'lessons/index.js'), 'utf8'), box);
const COURSE = box.window.RKI_COURSE;

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const p = path.join(RKI, decodeURIComponent(req.url.split('?')[0].replace(/^\/+/, '')) || 'index.html');
  if (!p.startsWith(RKI) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.statusCode = 404; return res.end(); }
  res.setHeader('Content-Type', MIME[path.extname(p)] || 'application/octet-stream'); res.end(fs.readFileSync(p));
});

// ——— код, исполняемый в странице ———
function inPage(lang) {
  const R = window.__rki;
  R.setLang(lang); R.S.tab = 'teor'; R.render();
  const app = document.querySelector('#app');
  const out = { theory: app.innerHTML };
  // упражнения: разбор готовой разметки вкладки (так учтены переопределения ovr и тексты на нужном языке)
  R.S.tab = 'exr'; R.S.exn = ''; R.S.exf = []; R.S.exq = false; R.render();
  const txt = el => { if (!el) return ''; const c = el.cloneNode(true); c.querySelectorAll('br').forEach(b => b.replaceWith('\n')); return c.textContent.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').trim(); };
  out.ex = [...document.querySelectorAll('#app .ex')].map(d => {
    const h = d.querySelector('h3'), n = +(h.textContent.match(/№\s*(\d+)/) || [])[1];
    const ps = [...d.children].filter(c => c.tagName === 'P');
    const key = d.querySelector('details.key > div');
    return {
      n, task: txt(ps[0]), mat: txt(d.querySelector('.mat')), obr: txt(d.querySelector('.obr')).replace(/^(Образец|Namuna|Model):\s*/, ''),
      items: [...d.querySelectorAll(':scope > ol > li, :scope > .cols2 li')].map(txt),
      self: !!d.querySelector(':scope > ol.self'),
      check: [...d.querySelectorAll(':scope > ul.check > li')].map(txt),
      key: key ? [...key.children].filter(c => !c.classList.contains('tr')).map(txt).join(' ').trim() || txt(key) : '',
      keyNote: key ? [...key.querySelectorAll('.tr')].map(txt).join(' ') : '',
      tag: txt(h.querySelector('.tag')),
    };
  });
  return out;
}
function inPageCommon() {
  const R = window.__rki, E = R.E;
  // вопрос на узбекском (основной вид) и, если варианты ответа зависят от языка (перевод слов), — они же на английском
  const strip = raw => { R.setLang('uz'); const u = JSON.parse(JSON.stringify(R.qOf(raw))); R.setLang('en'); const e = R.qOf(raw); if (e && e.o && JSON.stringify(e.o) !== JSON.stringify(u.o)) u.oEn = JSON.parse(JSON.stringify(e.o)); R.setLang('uz'); return u; };
  const ex = R.ALL.map(e => ({ n: e.n, st: e.st, g: e.g, req: !!e.req, cx: !!e.cx, fmt: e.fmt || null, min: e.min || 0 }));
  const words = R.WORDS.map(w => ({ w: w.slice(0, 4), core: !!E.isCore(w) }));
  R.setLang('uz');
  let tr = [], te = {};
  try { tr = R.TR_ALL.map(strip); } catch (e) { tr = []; }
  for (const m of R.testModes()) { try { te[m] = R.buildTE(m).map(strip); } catch (e) { te[m] = []; } }
  const modes = (R.G && R.G.trainer && R.G.trainer.modes) || [];
  const tmodes = ((R.G && R.G.test && R.G.test.modes) || []).map(m => ({ id: m.id, label: m.label || null, note: m.note || null }));
  const ttitle = (R.G && R.G.test && R.G.test.title) || null;
  return { tmodes, ttitle, exMeta: ex, words, tr, te, trModes: modes, L: { LL: R.L.LL || 0, id: R.L.id, title: R.L.title, sub: R.L.sub || null, crumb: R.L.crumb || null, scenes: R.L.scenes || null, links: R.L.links || [] } };
}

(async () => {
  const { chromium } = require('playwright');
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const browser = await chromium.launch();
  const lessons = [];
  const list = COURSE.lessons.filter(l => !only || only.includes(l.id));
  for (const les of list) {
    const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.addInitScript(() => {
      let a = 20260101; Math.random = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
      try { localStorage.clear(); } catch (e) {}
    });
    await page.goto(base + 'lessons/' + les.id + '/index.html', { waitUntil: 'load' });
    await page.waitForFunction(() => window.__rki, null, { timeout: 15000 });
    const rec = { id: les.id, n: les.n, module: les.module, title: les.title, sub: les.sub, errors: errs };
    rec.common = await page.evaluate(inPageCommon);
    rec.lang = {};
    for (const lang of ['ru', 'uz', 'en']) rec.lang[lang] = await page.evaluate(inPage, lang);
    // картинки теории: снимок каждой <img> (SVG-сцены) в PNG
    await page.evaluate(() => { window.__rki.setLang('uz'); window.__rki.S.tab = 'teor'; window.__rki.render(); });
    const imgs = await page.$$('#app img[data-img]');
    rec.images = [];
    for (const im of imgs) {
      const file = await im.getAttribute('data-img');
      try { await im.scrollIntoViewIfNeeded(); await page.waitForFunction(el => el.complete && el.naturalWidth > 0, im, { timeout: 4000 }); const buf = await im.screenshot({ type: 'png' }); rec.images.push({ file, png: buf.toString('base64') }); }
      catch (e) { rec.images.push({ file, error: e.message.slice(0, 80) }); }
    }
    await page.close();
    lessons.push(rec);
    process.stderr.write(`  ${les.id}: упражнений ${rec.lang.ru.ex.length}, тренажёр ${rec.common.tr.length}, тест ${Object.values(rec.common.te).map(a => a.length).join('+')}, картинок ${rec.images.length}${errs.length ? ', ОШИБКИ страницы: ' + errs.length : ''}\n`);
  }
  await browser.close(); server.close();
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ modules: COURSE.modules, lessons }));
  console.log('Выгружено уроков: ' + lessons.length + ' → ' + OUT);
})().catch(e => { console.error(e); try { server.close(); } catch (_) {} process.exit(1); });

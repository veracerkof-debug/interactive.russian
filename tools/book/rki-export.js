#!/usr/bin/env node
/*
 * Выгрузка курса «Интерактивный русский: русский как иностранный» (rki/, уроки из rki/lessons/index.js) в формат книги Deixis
 * (*.deixis-book.json, docs/book/FORMAT.md). Одна книга «Русский как иностранный — A1»: главы = модули (A1-0, A1-1, …), уроки = уроки.
 *
 *   node tools/book/rki-export.js <папка-репозитория> <выход.json> [--teacher] [--rev X] [--gz путь] [--meta путь] [--manifest путь]
 *                                  [--report путь] [--dump сырой.json] [--lessons a1-0-1,a1-1-1]
 *
 * Уроки РКИ — данные и генераторы, которые исполняет браузерный движок, поэтому сначала tools/book/rki-extract.js запускает их
 * в Playwright и сохраняет сырой JSON (теория, упражнения, словарь, тренажёр, тест на русском/узбекском/английском; картинки-сцены — PNG);
 * здесь этот JSON переводится в блоки формата. Если дан --dump и файл есть, браузер не запускается.
 *
 * Язык книги — русский (метаязык ru из данных уроков). Пояснения на родных языках уже стоят в данных: узбекская и английская
 * версии теории — отдельные части урока («O‘zbek tilida», «In English»; вида части для языка в формате нет — это `deep` с названием),
 * переводы слов — в таблице «Слова урока», узбекские/английские строки — в заданиях и пояснениях к вопросам. Ничего не выдумывается:
 * то, что не переносится (звук, интерактивные механики, рисунки мелодии ИК, которые не картинки-сцены), пропущено и посчитано в отчёте.
 * Без --teacher в файле нет ответов к упражнениям в тетрадь (`key`, `answers`).
 */
'use strict';
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto'), cp = require('child_process');
const { normalize, addBreaks, layout, violations } = require('./limits.js');

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (pos.length < 2) { console.error('Использование: rki-export.js <папка-репозитория> <выход.json> [--teacher] [--rev X] [--gz п] [--meta п] [--manifest п] [--report п] [--dump сырой.json]'); process.exit(2); }
const ROOT = path.resolve(pos[0]), OUT = path.resolve(pos[1]);
const TEACHER = args.includes('--teacher');

// ——— сырые данные ———
let dumpPath = opt('dump') ? path.resolve(opt('dump')) : null;
if (!dumpPath || !fs.existsSync(dumpPath)) {
  dumpPath = dumpPath || path.join(require('os').tmpdir(), 'rki-dump-' + process.pid + '.json');
  const a = [path.join(__dirname, 'rki-extract.js'), ROOT, dumpPath]; if (opt('lessons')) a.push('--lessons', opt('lessons'));
  const r = cp.spawnSync(process.execPath, a, { stdio: ['ignore', 'inherit', 'inherit'] });
  if (r.status !== 0) { console.error('Не удалось выгрузить уроки (rki-extract.js)'); process.exit(1); }
}
const dump = JSON.parse(fs.readFileSync(dumpPath, 'utf8'));

// ——— HTML → дерево ———
const VOID = new Set(['br', 'hr', 'img', 'input']);
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
function parseHtml(src) {
  const root = { tag: '#root', attrs: {}, kids: [] }, stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9]+)\s*>|<([a-zA-Z0-9]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)|(<)/g;
  let m;
  while ((m = re.exec(src))) {
    const top = stack[stack.length - 1];
    if (m[1]) { const t = m[1].toLowerCase(); for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === t) { stack.length = i; break; } }
    else if (m[2]) {
      const attrs = {}; (m[3] || '').replace(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, (_, k, a, b, c) => { attrs[k] = ent(a ?? b ?? c ?? ''); });
      const node = { tag: m[2].toLowerCase(), attrs, kids: [] };
      top.kids.push(node);
      if (!m[4] && !VOID.has(node.tag)) stack.push(node);
    } else if (m[5] !== undefined) top.kids.push({ tag: '#text', text: ent(m[5]) });
    else if (m[6]) top.kids.push({ tag: '#text', text: '<' });
  }
  return root;
}
const cls = n => (n.attrs && n.attrs.class ? n.attrs.class.split(/\s+/) : []);
const has = (n, c) => cls(n).includes(c);
const childEls = n => n.kids.filter(k => k.tag !== '#text');

// ——— строка с разметкой формата ———
const esc = s => String(s).replace(/([\\{}*_^])/g, '\\$1').replace(/\/(?=\/)/g, '\\/');
const acute = s => String(s).replace(/([А-Яа-яЁё])'/g, '$1\u0301');          // ' после гласной — знак ударения, как в движке (ac)
const trim = s => s.replace(/^[ \n]+|[ \n]+$/g, '');
const stats = { dropped: {}, svg: 0, images: 0, imagesMissing: 0, buttons: 0 };
function inline(nodes) {
  let out = '';
  for (const n of nodes) {
    if (n.tag === '#text') { out += esc(n.text.replace(/\s+/g, ' ')); continue; }
    const inner = () => inline(n.kids), wrap = (a, b, s) => (s.trim() ? a + s + b : s);
    switch (n.tag) {
      case 'b': case 'strong': out += has(n, 'ru') ? wrap('{ex|', '}', inner()) : wrap('**', '**', inner()); break;
      case 'i': case 'em': out += wrap('//', '//', inner()); break;
      case 'sup': out += wrap('^^', '^^', inner()); break;
      case 'br': out += '\n'; break;
      case 'button': stats.buttons++; break;
      case 'svg': case 'img': case 'path': case 'circle': case 'text': break;
      case 'span': {
        const s = inner();
        if (has(n, 'tr')) out += wrap('//', '//', s);
        else if (has(n, 'ru') || has(n, 'sign') || has(n, 'ex')) out += wrap('{ex|', '}', s);
        else if (has(n, 'mark')) out += wrap('{m|', '}', s);
        else out += s;
        break;
      }
      default: out += inner();
    }
  }
  return out.replace(/ {2,}/g, ' ');
}
const text = n => trim(inline(n.kids));
const plainText = n => n.tag === '#text' ? n.text : n.kids.map(plainText).join('');

// ——— блоки ———
const L = { ru: { dlgHead: ['Русский', 'Перевод'], wordHead: ['Слово', 'Перевод'] }, uz: { dlgHead: ['Русский', 'Oʻzbekcha'], wordHead: ['Soʻz', 'Tarjima'] }, en: { dlgHead: ['Русский', 'English'], wordHead: ['Word', 'Translation'] } };
const INLINE = new Set(['#text', 'b', 'strong', 'i', 'em', 'span', 'sup', 'br', 'a', 'small']);
function cellOf(c) {
  let s = trim(inline(c.kids)); if (!s) s = '—';
  if (has(c, 'ru') && !s.startsWith('{ex|')) s = '{ex|' + s + '}';
  const cs = +(c.attrs.colspan || 1), rs = +(c.attrs.rowspan || 1);
  return cs > 1 || rs > 1 ? { text: s, colspan: cs, rowspan: rs } : s;
}
function tableOf(t) {
  const rows = []; (function f(n) { for (const k of n.kids) { if (k.tag === 'tr') rows.push(k); else if (k.tag !== '#text') f(k); } })(t);
  if (!rows.length) return null;
  const cellsOf = r => r.kids.filter(k => k.tag === 'td' || k.tag === 'th');
  let head = null;
  if (cellsOf(rows[0]).length && cellsOf(rows[0]).every(c => c.tag === 'th')) { head = cellsOf(rows[0]).map(c => { const x = cellOf(c); return typeof x === 'string' ? x : x.text; }); rows.shift(); }
  const body = rows.map(r => cellsOf(r).map(cellOf)).filter(r => r.length);
  if (!body.length) return head ? { type: 'paragraph', text: head.join(' · ') } : null;
  const b = { type: 'table', rows: body };
  if (head) b.head = head;
  return b;
}
const CTX = { lang: 'ru', imgs: {}, assets: null, lessonId: '' };
function blocks(nodes) {
  const out = []; let loose = [];
  const flush = () => { const s = trim(inline(loose)); if (s) out.push({ type: 'paragraph', text: s }); loose = []; };
  for (const n of nodes) {
    if (INLINE.has(n.tag)) { if (n.tag === '#text' && !n.text.trim() && !loose.length) continue; loose.push(n); continue; }
    flush();
    const tag = n.tag;
    if (tag === 'h1') continue;                                                       // название урока — в данных урока
    if (tag === 'h2') { const s = text(n); if (s) out.push({ type: 'heading', level: 1, text: s }); continue; }
    if (tag === 'h3' || tag === 'h4') { const s = text(n); if (s) out.push({ type: 'heading', level: 2, text: s }); continue; }
    if (tag === 'p') {
      const s = text(n); if (!s) continue;
      if (has(n, 'hint')) out.push({ type: 'callout', kind: 'tip', blocks: [{ type: 'paragraph', text: s }] });
      else out.push({ type: 'paragraph', text: has(n, 'ru') && !s.startsWith('{ex|') ? '{ex|' + s + '}' : s });
      continue;
    }
    if (tag === 'ul' || tag === 'ol') { const items = n.kids.filter(k => k.tag === 'li').map(li => trim(inline(li.kids))).filter(Boolean); if (items.length) out.push({ type: 'list', ordered: tag === 'ol' && !has(n, 'check'), items }); continue; }
    if (tag === 'table') { const b = tableOf(n); if (b) out.push(b); continue; }
    if (tag === 'figure') { out.push(...figure(n)); continue; }
    if (tag === 'svg') { const a = n.attrs['aria-label']; stats.svg++; if (a) out.push({ type: 'paragraph', text: esc(acute(a)) }); continue; }
    if (tag === 'button') { stats.buttons++; continue; }                               // кнопки перехода («Весь словарь») — только в браузере
    if (tag === 'div') {
      if (has(n, 'goal') || has(n, 'note')) {
        const kind = has(n, 'goal') ? 'key' : 'note';
        const els = childEls(n), first = els[0] && els[0].tag === 'b' ? els[0] : null;
        const kids = first ? n.kids.filter(k => k !== first) : n.kids;
        const inner = blocks(kids);
        const title = first ? trim(inline(first.kids)).replace(/\.$/, '') : '';
        if (inner.length) out.push({ type: 'callout', kind, ...(title ? { title } : {}), blocks: inner.flatMap(b => (b.type === 'callout' ? b.blocks : [b])) });
        continue;
      }
      if (has(n, 'dlg')) { out.push(...dialog(n)); continue; }
      if (has(n, 'wg')) { out.push(...wordGrid(n)); continue; }
      if (has(n, 'signs')) { const items = [...n.kids].filter(k => k.tag === 'div').map(d => trim(inline(d.kids))).filter(Boolean); if (items.length) out.push({ type: 'examples', items }); continue; }
      if (has(n, 'melrow')) {
        for (const c of n.kids.filter(k => k.tag === 'div')) {
          const svg = (function f(x) { for (const k of x.kids) { if (k.tag === 'svg') return k; const r = k.kids && f(k); if (r) return r; } })(c);
          stats.svg++;
          const lab = svg && svg.attrs['aria-label']; if (lab) out.push({ type: 'paragraph', text: esc(acute(lab)) });
        }
        continue;
      }
      out.push(...blocks(n.kids)); continue;
    }
    stats.dropped[tag] = (stats.dropped[tag] || 0) + 1;
    out.push(...blocks(n.kids || []));
  }
  flush();
  return out;
}
function dialog(n) {
  const lines = [];
  for (const p of n.kids.filter(k => k.tag === 'p')) {
    const who = p.kids.find(k => has(k, 'who')), rest = p.kids.find(k => k !== who && k.tag === 'span');
    const ruEl = rest && rest.kids.find(k => has(k, 'ru')), trEl = rest && rest.kids.find(k => has(k, 'tr'));
    const ru = ruEl ? trim(inline(ruEl.kids)) : trim(inline(rest ? rest.kids : p.kids)), tr = trEl ? trim(inline(trEl.kids)) : '';
    if (!ru) continue;
    lines.push({ who: who ? trim(plainText(who)) : '', ru, tr });
  }
  if (!lines.length) return [];
  if (CTX.lang === 'ru' || !lines.some(l => l.tr)) return [{ type: 'paragraph', text: lines.map(l => (l.who ? l.who + ' ' : '') + '{ex|' + l.ru + '}').join('\n') }];
  return [{ type: 'table', head: L[CTX.lang].dlgHead, rows: lines.map(l => [(l.who ? l.who + ' ' : '') + '{ex|' + l.ru + '}', l.tr || '—']) }];
}
function wordGrid(n) {
  const ws = n.kids.filter(k => k.tag === 'div').map(d => ({ w: trim(inline((d.kids.find(k => k.tag === 'b') || d).kids || [])), t: trim(inline((d.kids.find(k => k.tag === 'i') || { kids: [] }).kids)) })).filter(x => x.w);
  if (!ws.length) return [];
  if (!ws.some(x => x.t)) return [{ type: 'paragraph', text: ws.map(x => '{ex|' + x.w + '}').join('   ') }];
  return [{ type: 'table', head: L[CTX.lang].wordHead, rows: ws.map(x => ['{ex|' + x.w + '}', x.t || '—']) }];
}
function figure(n) {
  const im = (function f(x) { for (const k of x.kids) { if (k.tag === 'img') return k; const r = k.kids && f(k); if (r) return r; } })(n);
  if (!im) return [];
  const file = im.attrs['data-img'], alt = trim(im.attrs.alt || '');
  const assetId = file && CTX.imgs[file];
  if (assetId) { stats.images++; return [{ type: 'image', asset: assetId, ...(alt ? { caption: esc(acute(alt)) } : {}) }]; }
  stats.imagesMissing++;
  return alt ? [{ type: 'paragraph', text: '//Иллюстрация: ' + esc(acute(alt)) + '//' }] : [];
}
const prep = list => addBreaks(normalize(list));

// ——— упражнения ———
const stripNum = s => String(s).replace(/^\d{1,3}[).]\s+/, '');
const nat = (uz, en) => [uz, en].filter(Boolean).map(t => '//' + esc(acute(t)) + '//').join('\n');
function exercises(les) {
  const ru = les.lang.ru.ex, uz = Object.fromEntries(les.lang.uz.ex.map(e => [e.n, e])), en = Object.fromEntries(les.lang.en.ex.map(e => [e.n, e]));
  const meta = Object.fromEntries(les.common.exMeta.map(e => [e.n, e]));
  const out = [];
  for (const e of ru) {
    const m = meta[e.n] || {}, u = uz[e.n] || {}, g = en[e.n] || {};
    const pre = m.fmt === 'oral' ? 'Устно. ' : m.fmt === 'pair' ? 'В паре. ' : '';
    const task = esc(acute(pre + e.task)) + (u.task || g.task ? '\n' + nat(u.task, g.task) : '');
    const x = { id: les.id + '-e' + e.n, number: e.n, stars: Math.min(5, Math.max(1, m.st || 1)), lesson: les.id, task };
    if (e.obr) x.sample = esc(acute(e.obr));
    if (e.items.length) x.items = e.items.map(t => esc(acute(e.self ? stripNum(t) : t)));
    else {
      const body = [];
      if (e.mat) body.push(esc(acute(e.mat)));
      if (e.check.length) body.push('Проверьте себя:\n' + e.check.map(c => '• ' + esc(acute(c))).join('\n'));
      if (!body.length) body.push('Задание выполняется письменно в тетради.');
      x.text = body.join('\n\n');
    }
    if (TEACHER && e.key) {
      const key = acute(e.key), note = [u.keyNote, g.keyNote].filter(Boolean);
      const parts = e.items.length ? key.split(/(?:^|;\s*|\s+)(?=\d{1,2}\)\s)/).map(s => s.trim().replace(/\s*[;.]$/, '').replace(/^\d{1,2}\)\s*/, '')).filter(Boolean) : null;
      const noteTxt = note.map(t => '//' + esc(acute(t)) + '//').join('\n');
      // пункты ответа — по одному, если сошлись с пунктами задания и пояснений нет; иначе ответ целиком вместе с пояснением на родных языках
      if (parts && parts.length === e.items.length && !note.length) x.answers = parts.map(esc); else x.key = esc(key) + (noteTxt ? '\n' + noteTxt : '');
    }
    out.push(x);
  }
  return out;
}

// ——— вопросы ———
const bump = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const qstat = { sets: 0, questions: 0, byType: {}, skipped: {}, cut: 0 };
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
function qText(q, les) {
  const ru = [], nt = [];
  const add = x => { if (x == null || x === '') return; if (typeof x === 'object' && x.n) { if (x.n[2]) ru.push(x.n[2]); nt.push([x.n[0], x.n[1]]); } else ru.push(String(x)); };
  if (q.p) ru.push('Текст: ' + q.p);
  if (Array.isArray(q.q)) q.q.forEach(add); else add(q.q);
  if (q.qu != null) nt.push([q.qu, q.qe]);
  if (q.hi != null && les.common.words[q.hi]) { const w = les.common.words[q.hi].w; nt.push([`Maslahat: ${w[1]}`, `Hint: ${w[2]}`]); }
  let s = ru.map(t => esc(acute(t))).join('\n');
  const uzL = nt.map(x => x[0]).filter(Boolean), enL = nt.map(x => x[1]).filter(Boolean);
  if (uzL.length || enL.length) s += '\n' + [uzL.join(' '), enL.join(' ')].filter(Boolean).map(t => '//' + esc(acute(t)) + '//').join('\n');
  return s;
}
const why = q => {
  const w = q.why; if (!w) return '';
  if (typeof w === 'string') return esc(acute(w));
  const ru = w.ru || '', ex = [w.uz, w.en].filter(t => t && t !== ru);
  return [esc(acute(ru)), ...ex.map(t => '//' + esc(acute(t)) + '//')].filter(Boolean).join('\n');
};
const OPT = i => String.fromCharCode(97 + (i % 26)) + (i >= 26 ? Math.floor(i / 26) : '');
const optText = (q, j) => { const u = acute(q.o[j]); const e = q.oEn ? acute(q.oEn[j]) : null; return esc(e && e !== u ? u + ' / ' + e : u); };
function capOptions(idx, correct, cap) {            // оставить не больше cap вариантов: верные — всегда
  if (idx.length <= cap) return idx;
  const keep = idx.filter(j => correct.includes(j)), rest = idx.filter(j => !correct.includes(j)).slice(0, Math.max(0, cap - keep.length));
  return idx.filter(j => keep.includes(j) || rest.includes(j));
}
function convQ(q, id, les) {
  const T = clip(qText(q, les), 1000), X = clip(why(q), 2000);
  const mk = (type, extra, text) => { const o = { id, type, text: text || T, ...extra }; if (X) o.explanation = X; bump(qstat.byType, type); return o; };
  if (q.t === 'choice' || q.t === 'many') {
    const n = q.o.length;
    let cor = q.t === 'many' ? q.a.slice() : [q.a === null || q.a === undefined ? q.o.indexOf(q.right) : q.a];
    if (cor.some(j => j < 0 || j >= n)) { bump(qstat.skipped, 'нет верного варианта'); return []; }
    const idx = capOptions(q.o.map((_, j) => j), cor, 6);
    if (idx.length < 2) { bump(qstat.skipped, 'меньше двух вариантов'); return []; }
    const opts = idx.map((j, k) => ({ id: OPT(k), text: optText(q, j), ...(cor.includes(j) ? { correct: true } : {}) }));
    const nOk = opts.filter(o => o.correct).length;
    if (!nOk) { bump(qstat.skipped, 'нет верного варианта'); return []; }
    if (new Set(opts.map(o => o.text)).size !== opts.length) { bump(qstat.skipped, 'одинаковые варианты'); return []; }
    if (nOk === 1) return [mk('single', { options: opts })];
    if (nOk === opts.length) { bump(qstat.skipped, 'верны все варианты'); return []; }
    return [mk('multiple', { scoring: 'partial', options: opts })];
  }
  if (q.t === 'type') {
    const acc = [...new Set((q.a || []).map(String))].slice(0, 10); if (!acc.length) { bump(qstat.skipped, 'нет ответа'); return []; }
    return [mk('input', { accepted: acc })];
  }
  if (q.t === 'order') {
    const A = [].concat(q.a).map(a => String(a) + (q.end || '')).slice(0, 10), words = (q.pl || q.w).map(String);
    // слова даются в порядке, который задал генератор (он перемешан); порядок слов в ответе — по данным
    const text = T + '\n' + words.map(w => '{ex|' + esc(acute(w)) + '}').join(' / ');
    return [mk('input', { accepted: A }, clip(text, 1000))];
  }
  if (q.t === 'sort') {
    const cats = (q.cats || ['Кто', 'Что']).map(c => c + '?'), out = [];
    (q.items || []).slice(0, 4).forEach((it, k) => {
      const o = cats.map((c, j) => ({ id: OPT(j), text: esc(c), ...(j === it[1] ? { correct: true } : {}) }));
      out.push({ id: id + '_' + (k + 1), type: 'single', text: clip(T + '\n{ex|' + esc(acute(it[0])) + '}', 1000), options: o, ...(X ? { explanation: X } : {}) }); bump(qstat.byType, 'single');
    });
    return out;
  }
  bump(qstat.skipped, 'тип «' + q.t + '»'); return [];
}
function setOf(id, title, lesson, qs, les) {
  const questions = []; qs.forEach((q, i) => questions.push(...convQ(q, id + '_' + (i + 1), les)));
  const seen = new Set(); questions.forEach(x => { while (seen.has(x.id)) x.id += 'x'; seen.add(x.id); });
  const ps = questions.slice(0, 40);
  if (ps.length < 2) return null;
  qstat.sets++; qstat.questions += ps.length;
  return { id, title: clip(title, 90), lesson, questions: ps };
}
function quizzes(les) {
  const res = [], lid = les.id, tl = les.common.trModes;
  // тренажёр: пул из всех тем, «веером» по темам, порциями по 20 (до трёх порций)
  const by = {}; (les.common.tr || []).forEach(q => (by[q.g || 'x'] = by[q.g || 'x'] || []).push(q));
  const groups = Object.values(by), pool = [];
  for (let r = 0; pool.length < 60 && groups.some(g => r < g.length); r++) for (const g of groups) { if (r < g.length && pool.length < 60) pool.push(g[r]); }
  const nSets = Math.min(3, Math.ceil(pool.length / 20) || 0);
  for (let s = 0; s < nSets; s++) {
    const part = pool.filter((_, i) => i % nSets === s).slice(0, 20);
    const st = setOf(lid + '-tr' + (s + 1), 'Тренажёр' + (nSets > 1 ? ` ${s + 1}/${nSets}` : '') + ': ' + les.title.ru, lid, part, les); if (st) res.push(st);
  }
  for (const m of les.common.tmodes) {
    const qs = les.common.te[m.id] || []; if (!qs.length) continue;
    const lab = m.label ? m.label.ru : 'Тест';
    const st = setOf(lid + '-te-' + m.id, lab + ': ' + les.title.ru, lid, qs, les); if (st) res.push(st);
  }
  return res;
}

// ——— книга ———
const assets = {};
const modules = dump.modules, byModule = {};
const rep = { chapters: 0, lessons: 0, blocks: 0, breaks: 0, exercises: 0, quizSets: 0, questions: 0, images: 0, skipped: [], warnings: [] };
for (const les of dump.lessons) (byModule[les.module] = byModule[les.module] || []).push(les);
const chapters = [];
for (const [mid, list] of Object.entries(byModule)) {
  const md = modules[mid] || { ru: mid, uz: '', en: '' };
  const lessons = [], allEx = [], allQz = [];
  for (const les of list) {
    // картинки-сцены (PNG-снимки SVG) — в assets
    CTX.imgs = {};
    for (const im of les.images || []) {
      if (im.png) { const id = 'img-' + im.file.replace(/^img\//, '').replace(/\.svg$/, '').replace(/[^A-Za-z0-9_.-]+/g, '-'); assets[id] = { mime: 'image/png', data: im.png }; CTX.imgs[im.file] = id; }
      else rep.warnings.push(`${les.id}: картинка ${im.file} не снята (${im.error || ''})`);
    }
    const sections = [];
    const langs = [['ru', 'full', null], ['uz', 'deep', 'Oʻzbek tilida (tushuntirishlar)'], ['en', 'deep', 'In English (explanations)']];
    for (const [lg, kind, title] of langs) {
      CTX.lang = lg;
      let b = blocks(parseHtml(les.lang[lg].theory).kids);
      if (lg === 'ru') {
        // слова урока с переводами — в русскую часть (там переводов нет)
        const wrows = (les.common.words || []).map(x => ['{ex|' + esc(acute(x.w[0])) + '}', esc(acute(x.w[1])) + ' / ' + esc(acute(x.w[2]))]);
        if (wrows.length) b.push({ type: 'heading', level: 1, text: 'Словарь урока с переводом' }, { type: 'paragraph', text: 'Перевод: узбекский / английский.' }, { type: 'table', head: ['Слово', 'Oʻzbekcha / English'], rows: wrows });
      }
      b = prep(b);
      if (b.length) { sections.push({ kind, ...(title ? { title } : {}), blocks: b }); rep.blocks += b.length; }
    }
    const ex = exercises(les), qz = quizzes(les);
    allEx.push(...ex); allQz.push(...qz);
    const full = sections.find(s => s.kind === 'full');
    const tail = [];
    const first = ex.find(e => e.stars <= 2) || ex[0]; if (first) tail.push({ type: 'exercise', ref: first.id });
    for (const q of qz) tail.push({ type: 'quiz', ref: q.id });
    if (full && tail.length) full.blocks.push({ type: 'break' }, ...tail);
    for (const s of sections) s.blocks = layout(s.blocks);
    rep.breaks += sections.reduce((a, s) => a + s.blocks.filter(x => x.type === 'break').length, 0);
    lessons.push({ id: les.id, title: les.n + '. ' + les.title.ru, summary: esc(acute(les.sub.ru)), sections });
    for (const e of les.errors || []) rep.warnings.push(`${les.id}: ошибка страницы: ${e}`);
  }
  rep.exercises += allEx.length; rep.quizSets += allQz.length;
  chapters.push({ id: 'm-' + mid.toLowerCase(), title: mid + '. ' + md.ru, subtitle: [md.uz, md.en].filter(Boolean).join(' · '), kicker: 'Русский как иностранный · A1', source: 'Курс «Интерактивный русский как иностранный», А. Ким', lessons, exercises: allEx, quizzes: allQz });
  rep.chapters++; rep.lessons += lessons.length;
}
rep.questions = qstat.questions; rep.images = Object.keys(assets).length;
const book = {
  format: 'deixis-book', version: 1, id: 'rki-a1', title: 'Русский как иностранный — A1', subtitle: 'Курс русского языка для говорящих на узбекском и английском языках', language: 'ru',
  credits: 'Курс «Интерактивный русский как иностранный», уровень A1. Автор — Александр Ким. Пояснения: русский, узбекский (латиница), английский.',
  license: 'Содержание — CC BY 4.0, код — MIT (LICENSE учебника)',
  parts: [{ id: 'a1', title: 'Уровень A1', chapters: chapters.map(c => c.id) }], chapters, glossary: {}, assets,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const json = JSON.stringify(book);
fs.writeFileSync(OUT, json);

// ——— хвост: gzip, версия, манифест, отчёт ———
const rev = opt('rev') || (() => { try { return cp.execSync('git rev-parse --short HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { return new Date().toISOString().slice(0, 10); } })();
const sha256 = crypto.createHash('sha256').update(json).digest('hex'), built = new Date().toISOString().slice(0, 16) + 'Z';
let gzBytes = null;
if (opt('gz')) { const z = zlib.gzipSync(json, { level: 9 }); fs.mkdirSync(path.dirname(path.resolve(opt('gz'))), { recursive: true }); fs.writeFileSync(path.resolve(opt('gz')), z); gzBytes = z.length; }
const bytes = Buffer.byteLength(json);
if (opt('meta')) fs.writeFileSync(path.resolve(opt('meta')), JSON.stringify({ version: rev, built, bytes, gzBytes, sha256, teacherVersion: rev, id: book.id }) + '\n');
if (opt('manifest')) {
  // манифест общий: старые поля (первая книга — школьная) остаются как были, список всех книг — в `books`
  const mp = path.resolve(opt('manifest'));
  let man = {}; try { man = JSON.parse(fs.readFileSync(mp, 'utf8')); } catch (e) { man = {}; }
  const books = Array.isArray(man.books) ? man.books.filter(b => b.id !== book.id) : [];
  if (!books.length && man.id && man.id !== book.id) books.push({ id: man.id, title: man.title, rev: man.rev, built: man.built, file: man.file, meta: 'book.meta.json', bytes: man.bytes, sha256: man.sha256, answers: !!man.answers, chapters: man.chapters, lessons: man.lessons });
  books.push({ id: book.id, title: book.title, rev, built: new Date().toISOString(), file: opt('gz') ? path.basename(opt('gz')) : path.basename(OUT), meta: opt('meta') ? path.basename(opt('meta')) : null, bytes, sha256, answers: TEACHER, chapters: rep.chapters, lessons: rep.lessons, exercises: rep.exercises, questions: rep.questions });
  if (!man.format) Object.assign(man, { format: 'deixis-book-manifest', version: 1 });   // старые поля первой (школьной) книги не подменяются
  man.books = books;
  fs.writeFileSync(mp, JSON.stringify(man, null, 1));
}
const viol = violations(book);
const summary = { ...rep, bytes, gzBytes, rev, teacher: TEACHER, questionTypes: qstat.byType, questionsSkipped: qstat.skipped, slides: viol.slides, dropped: stats.dropped, svgDescribed: stats.svg, buttonsDropped: stats.buttons, imagesInBlocks: stats.images, imagesAsText: stats.imagesMissing };
if (opt('report')) {
  const per = Object.values(viol.v || {}).map(a => a.length).reduce((a, b) => a + b, 0);
  const md = `# Отчёт: книга «Русский как иностранный — A1» для Deixis

Сформирован \`tools/book/rki-export.js\` при сборке (перезаписывается). Формат — \`docs/book/FORMAT.md\`.

| | |
|---|---|
| Версия (\`rev\`) | \`${rev}\` |
| Собрано (UTC) | ${built} |
| Файл | ${TEACHER ? 'с ответами (учитель)' : 'публичный, без ответов'} |
| Размер | ${(bytes / 1048576).toFixed(1)} МБ; gzip — ${gzBytes ? (gzBytes / 1048576).toFixed(1) + ' МБ' : '—'}; картинки — ${rep.images} |
| sha256 | \`${sha256}\` |
| Глав (модулей) / уроков | ${rep.chapters} / ${rep.lessons} |
| Блоков в уроках / \`break\` | ${rep.blocks} / ${rep.breaks} |
| Упражнений в тетрадь | ${rep.exercises} |
| Наборов вопросов / вопросов | ${rep.quizSets} / ${rep.questions} |
| Слайдов на урок (оценка), 16:9 | медиана ${viol.slides.wideMedian}, максимум ${viol.slides.wideMax} |
| Слайдов на урок (оценка), 9:16 | медиана ${viol.slides.tallMedian}, максимум ${viol.slides.tallMax} |

## Типы вопросов

${Object.entries(qstat.byType).map(([k, n]) => `- \`${k}\`: ${n}`).join('\n') || '_нет_'}

Вопросы тренажёра и теста — те же, что строят генераторы уроков (случайность зафиксирована): тренажёр — до трёх порций по 20 (по темам «веером»), тест урока и «Формат ТРКИ» — как в уроке. Порядок слов («Составьте предложение») — \`input\` с допустимыми ответами; «разложить по группам» — по одному \`single\` на слово (не больше четырёх на задание); перевод слов — варианты «узбекский / английский».

## Что не перенесено и почему

- **Звук**: в курсе пока нет аудио (решение 10.12.2026) — переносить нечего.
- **Интерактивные механики** движка (перетаскивание слов, словарные карточки с интервальным повторением, мини-клавиатура, сохранение прогресса, выбор языка): остаются в браузерном курсе; в книге — вопросы типов \`single/multiple/input\` и упражнения в тетрадь.
- **Кнопки перехода** внутри теории («Весь словарь и карточки»): пропущены (${stats.buttons}); словарь — таблицей «Словарь урока с переводом» в конце русской части урока.
- **Рисунки мелодии ИК** (SVG): заменены текстовым описанием из \`aria-label\` (${stats.svg}); картинки-сцены (${stats.images} в блоках, ${rep.images} уникальных) — снимки PNG, подпись — их \`alt\`; без снимка — подпись курсивом (${stats.imagesMissing}).
- **Языки**: основной язык книги — русский; узбекская и английская версии теории — отдельные части урока с названиями «Oʻzbek tilida…» и «In English…» (в формате версии 1 нет вида части «язык», поэтому \`deep\`); переводы слов — в таблице «Словарь урока с переводом»; задания и пояснения к вопросам содержат строки на узбекском и английском (курсивом).
- Вопросов пропущено: ${Object.entries(qstat.skipped).map(([k, n]) => `${k} — ${n}`).join('; ') || '0'}; отброшено тегов разметки: ${Object.entries(stats.dropped).map(([k, n]) => `${k} — ${n}`).join(', ') || '0'}.
- Урок A1-6.3 написан, но не проверен и не в реестре курса — в книгу не входит.

## Замечания сборки

${rep.warnings.length ? rep.warnings.map(w => '- ' + w).join('\n') : '_нет_'}
`;
  fs.mkdirSync(path.dirname(path.resolve(opt('report'))), { recursive: true });
  fs.writeFileSync(path.resolve(opt('report')), md);
}
console.log(JSON.stringify(summary, null, 1));

/*
 * Схемы учебника ({{lab:имя}}, labs.js глав) -> блоки книги scheme (таблица, которой учитель управляет с телефона)
 * и drill (упражнение у доски по шагам). Формат — docs/book/FORMAT.md, ТЗ — docs/book/TZ-EXPORT.md п. 5.
 * convert(name, ctx) возвращает блок или null (тогда в книге остаётся `interactive` с именем).
 *
 * Как устроены схемы учебника: у каждой главы свой labs.js; в нём константы с данными пошаговых схем (`*_STEP`: пример, вопросы
 * по порядку, варианты, верный ответ) и разные «движки» (выбрать/нажать/собрать). Пошаговые схемы переводятся в `drill`,
 * табличные (спряжение и т. п.) — в `scheme`. Данные берутся из labs.js выполнением файла в песочнице vm (как course.js
 * читает lessons.js), ничего в учебнике не меняется. Таблица видов с числами — `node tools/book/schemes.js --report`.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../..');

// ——— пределы формата (docs/book/TZ-EXPORT.md п. 5.2–5.3) ———
const LIM = { variants: 12, rows: 10, cols: 6, cell: 24, layers: 4, items: 12, steps: 5, optMin: 2, optMax: 5, opt: 40, why: 200, note: 140 };

// ——— разметка формата ———
const esc = s => String(s).replace(/([\\{}*_^|])/g, '\\$1').replace(/\/(?=\/)/g, '\\/');
const clean = s => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
// *слово* в данных учебника — выделение: {m|слово}; «_» — пропуск: «..»
function fm(s, o) {
  s = clean(s); o = o || {};
  if (o.gap !== false) s = s.replace(/_/g, '\u0001');
  let out = '', last = 0, m; const re = /\*([^*]+)\*/g;
  while ((m = re.exec(s))) { out += esc(s.slice(last, m.index)) + '{m|' + esc(m[1]) + '}'; last = re.lastIndex; }
  out += esc(s.slice(last));
  return out.replace(/\u0001/g, '..');
}
// длина «как её видит человек»: без управляющих знаков разметки
const vis = s => String(s).replace(/\{(?:ex|m\d?)\|/g, '').replace(/\}/g, '').replace(/\\(.)/g, '$1').length;
const plainOf = s => String(s).replace(/\{(?:ex|m\d?)\|/g, '').replace(/\}/g, '').replace(/\\(.)/g, '$1');
// обрезка по границе предложения/слова до n видимых знаков (без разрыва разметки: режем сырой текст до разметки)
function cut(raw, n) {
  raw = clean(raw); if (raw.length <= n) return raw;
  const t = raw.slice(0, n - 1), k = Math.max(t.lastIndexOf('. '), t.lastIndexOf('; '), t.lastIndexOf(' — '));
  return (k > n * 0.5 ? t.slice(0, k + 1) : t.replace(/\s+\S*$/, '')).replace(/[\s,;:—]+$/, '') + (k > n * 0.5 ? '' : '…');
}

// ——— данные из labs.js ———
let DATA = null;
function load() {
  if (DATA) return DATA;
  DATA = {};
  const dir = path.join(ROOT, 'src/chapters');
  for (const id of fs.readdirSync(dir)) {
    const f = path.join(dir, id, 'labs.js'); if (!fs.existsSync(f)) continue;
    const src = fs.readFileSync(f, 'utf8');
    const names = [...src.matchAll(/^const (\w+)\s*=/gm)].map(m => m[1]);
    const box = { console: { log() {}, warn() {}, error() {} }, LABS: {}, document: { querySelectorAll() { return []; }, querySelector() { return null; }, addEventListener() {} }, window: {}, localStorage: { getItem() { return null; }, setItem() {} } };
    vm.createContext(box);
    const grab = names.map(n => `try{__C[${JSON.stringify(n)}]=${n}}catch(e){}`).join(';');
    try { vm.runInContext(src + `\n;globalThis.__C={};${grab};globalThis.__L=Object.keys(typeof LABS!=='undefined'?LABS:{});`, box, { filename: f }); }
    catch (e) { continue; }
    DATA[id] = { consts: box.__C, labs: box.__L };
  }
  return DATA;
}
const find = name => { for (const [ch, d] of Object.entries(load())) if (d.labs.includes(name)) return { ch, ...d }; return null; };

// ——— пошаговые схемы -> единый вид { t, items: [{ w, why, steps: [{ q, o, a, k }] }] } ———
function stepSource(name) {
  const f = find(name); if (!f) return null;
  const C = f.consts;
  for (const [cn, S] of Object.entries(C)) {
    if (!/_STEP$/.test(cn) || !S) continue;
    const D = S[name]; if (!D) continue;
    // заголовок для схем без собственного t (rz/rc): *_TTL рядом
    const ttlName = cn.replace(/_STEP$/, '_TTL'), ttl = C[ttlName] && C[ttlName][name];
    if (Array.isArray(D)) return { ch: f.ch, t: ttl ? ttl[0] : name, items: D.map(it => ({ w: it.w, why: it.why, fin: it.fin, steps: it.steps })) };
    if (Array.isArray(D.items) && D.items.length && Array.isArray(D.items[0])) {
      // leknorm: [текст, пояснение, [варианты, ответ], …] и вопросы D.qs
      return { ch: f.ch, t: D.t, items: D.items.map(it => ({ w: it[0], why: it[1], steps: it.slice(2).map((x, k) => ({ q: (D.qs || [])[k] || 'Что выбрать?', o: x[0], a: x[1] })) })) };
    }
    if (Array.isArray(D.items)) return { ch: f.ch, t: D.t, items: D.items.map(it => ({ w: it.w, why: it.why, fin: it.fin || it.full, steps: it.steps })) };
  }
  return null;
}

// один пример -> DrillItem или null (не вписывается в пределы)
function drillItem(it) {
  if (!it || !it.w || !Array.isArray(it.steps) || !it.steps.length) return null;
  const steps = [];
  // разбор длиннее пяти шагов: берутся первые пять (остальное — в «Тонкостях» и в самой схеме на телефоне ученика)
  for (const st of it.steps.slice(0, LIM.steps)) {
    if (!st || !Array.isArray(st.o)) return null;
    let o = st.o.map(x => short(fm(x))), a = short(fm(st.a));
    if (new Set(o).size !== o.length || !o.includes(a)) { o = [...new Set(o)]; if (!o.includes(a)) return null; }
    o = o.filter(x => x.trim());
    if (o.length > LIM.optMax) { const rest = o.filter(x => x !== a).slice(0, LIM.optMax - 1); o = o.filter(x => x === a || rest.includes(x)); }
    if (o.length < LIM.optMin) return null;
    steps.push({ q: fm(st.q), options: o, answer: a, ...(st.k ? { keepOrder: true } : {}) });
  }
  const why = it.why ? fm(cut(it.why, LIM.why)) : '';
  return { w: fm(it.w), ...(why ? { why } : {}), steps };
}
// вариант ответа длиннее 40 знаков: часть до скобки/запятой/тире, иначе — обрезка по слову с «…»
function short(x) {
  if (vis(x) <= LIM.opt) return x;
  for (const sep of [' (', ', ', ' — ', ': ', '; ']) { const k = x.indexOf(sep); if (k > 3 && vis(x.slice(0, k)) <= LIM.opt && x.slice(0, k).split('{').length === x.slice(0, k).split('}').length) return x.slice(0, k); }
  let t = x; while (vis(t) > LIM.opt - 1) { const k = t.lastIndexOf(' '); t = k > 3 ? t.slice(0, k) : t.slice(0, -1); }
  // не оставить непарную разметку
  t = t.replace(/\\+$/, '');
  const open = (t.match(/\{(?:m\d?|ex)\|/g) || []).length, close = (t.match(/(?<!\\)\}/g) || []).length;
  return t + '}'.repeat(Math.max(0, open - close)) + '…';
}
const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);

function fallbackFor(title, items) {
  const rows = items.map(it => [it.w, it.steps.map((s, i) => (i + 1) + ') ' + s.q + ' — ' + s.answer).join('\n'), it.why || '']);
  return [{ type: 'table', head: ['Пример', 'Вопрос — ответ', 'Пояснение'], rows, caption: title }];
}

function drillOf(name) {
  const S = stepSource(name); if (!S) return null;
  const good = S.items.map(drillItem).filter(Boolean);
  if (!good.length) return null;
  const items = spread(good, LIM.items);
  const title = clean(S.t || name).slice(0, 80);
  return { type: 'drill', id: name, title, items, fallback: fallbackFor(title, items) };
}

// ——— таблицы -> scheme ———
// Каждая функция возвращает { title, variants: [{ id, label, head, rows }], layers, reveal, note } или null.
const TABLES = {
  // «Спряжение по лицам» (glag): 6 глаголов × 6 форм; окончание — слой
  gltbl(C) {
    const T = C.GL_TBL, P = C.GL_TQ; if (!T || !P) return null;
    const variants = T.map((x, i) => ({
      id: 'v' + (i + 1), label: x.w,
      head: ['Лицо', 'Форма'],
      rows: P.map((p, j) => [esc(p), esc(x.f[j]) + '{m|' + esc(x.e[j]) + '}']),
      d: x.d
    }));
    return { title: 'Спряжение по лицам', variants, layers: [{ id: 'endings', label: 'Окончания', kind: 'highlight', level: 1, default: false }], reveal: 'rows',
      note: 'Окончание показывает спряжение: I — -ешь, -ет, -ем, -ете, -ут/-ют; II — -ишь, -ит, -им, -ите, -ат/-ят.' };
  },
};

function checkScheme(sc) {
  for (const v of sc.variants) {
    if (v.rows.length > LIM.rows || v.rows.length < 1) return false;
    const cols = v.head.length; if (cols > LIM.cols) return false;
    for (const r of v.rows) { if (r.length > cols) return false; for (const c of r) if (vis(typeof c === 'string' ? c : c.text) > LIM.cell) return false; }
    for (const h of v.head) if (vis(h) > LIM.cell) return false;
  }
  return sc.variants.length >= 1 && sc.variants.length <= LIM.variants && (sc.layers || []).length <= LIM.layers;
}
function schemeOf(name) {
  const f = find(name), mk = TABLES[name]; if (!f || !mk) return null;
  const sc = mk(f.consts); if (!sc) return null;
  const variants = sc.variants.map(({ d, ...v }) => v);
  if (!checkScheme({ ...sc, variants })) return null;
  // запасной вариант для печати: таблицы всех вариантов подряд (подпись — вариант); выделения — видны как {m|…}
  const fb = [];
  variants.forEach((v, i) => fb.push({ type: 'table', head: v.head, rows: v.rows, caption: sc.variants[i].d ? v.label + ' — ' + sc.variants[i].d : v.label }));
  return { type: 'scheme', id: name, title: sc.title, variants, ...(sc.layers && sc.layers.length ? { layers: sc.layers } : {}), reveal: sc.reveal || 'all', ...(sc.note ? { note: cut(sc.note, LIM.note) } : {}), fallback: fb };
}

const cache = {};
function convert(name, ctx) {
  if (name in cache) return cache[name];
  let r = null;
  try { r = schemeOf(name) || drillOf(name); } catch (e) { r = null; }
  return (cache[name] = r);
}
module.exports = { convert, LIM, fm, esc, vis, _find: find, _load: load, _stepSource: stepSource };

// отчёт: node tools/book/schemes.js --report  (виды, числа, что осталось interactive)
if (require.main === module && process.argv.includes('--report')) {
  const cp = require('child_process');
  const cnt = {};
  for (const m of cp.execSync(`grep -rho "{{lab:[a-z0-9_]*}}" ${path.join(ROOT, 'src')}`).toString().split('\n').filter(Boolean)) { const n = m.slice(6, -2); cnt[n] = (cnt[n] || 0) + 1; }
  const kinds = { scheme: [0, 0], drill: [0, 0], interactive: [0, 0] };
  const left = [];
  for (const [n, c] of Object.entries(cnt)) { const b = convert(n, {}); const k = b ? b.type : 'interactive'; kinds[k][0]++; kinds[k][1] += c; if (!b) left.push([n, c, (find(n) || {}).ch]); }
  console.log(JSON.stringify(kinds));
  left.sort((a, b) => b[1] - a[1]);
  console.log('осталось:', left.length, left.slice(0, 20).map(x => x.join(':')).join(' '));
}

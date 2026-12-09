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

// Детерминированный Math.random в песочницах vm (в labs.js есть перемешивание): выгрузка должна быть побайтно одинаковой.
function hash32(str) { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function seedMath(ctx, seedStr) {
  let a = hash32(seedStr) || 1;
  ctx.__rnd = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  vm.runInContext('Math.random = __rnd', ctx);
}

// ——— пределы формата (docs/book/TZ-EXPORT.md п. 5.2–5.3) ———
const LIM = { variants: 12, rows: 10, cols: 6, cell: 24, layers: 4, items: 12, steps: 5, labels: ['А', 'Б', 'В', 'Г', 'Д'], optMin: 2, optMax: 5, opt: 40, why: 200, note: 140 };

// ——— разметка формата ———
const esc = s => String(s).replace(/([\\{}*_^|])/g, '\\$1').replace(/\/(?=\/)/g, '\\/');
const clean = s => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
// *слово* в данных учебника — выделение: {m|слово}; «_» — пропуск: «..»
function fm(s, o) {
  s = clean(s); o = o || {};
  if (o.gap !== false) s = s.replace(/[_~]/g, '\u0001');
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
    vm.createContext(box); seedMath(box, 'labs:' + id);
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
    let o = st.o.map(x => fm(x)), a = fm(st.a), q = fm(st.q), full = a;
    if (new Set(o).size !== o.length) o = [...new Set(o)];
    if (!o.includes(a)) return null;
    o = o.filter(x => x.trim());
    if (o.length > LIM.optMax) { const rest = o.filter(x => x !== a).slice(0, LIM.optMax - 1); o = o.filter(x => x === a || rest.includes(x)); }
    if (o.length < LIM.optMin) return null;
    if (o.some(x => vis(x) > LIM.opt)) {
      // вариант длиннее 40 знаков: чистая обрезка по запятой/скобке/тире, если по всем вариантам выходит однозначно; иначе — подписи А, Б, В,
      // а сами варианты переносятся в вопрос (обрезка с «…» посреди мысли не годится: по такому варианту нельзя выбрать)
      const sh = o.map(cleanShort);
      if (sh.every(Boolean) && new Set(sh).size === sh.length) { a = sh[o.indexOf(a)]; o = sh; }
      else {
        if (o.reduce((n, x) => n + vis(x), 0) > 420 || o.length > LIM.labels.length) return null;
        const lab = LIM.labels.slice(0, o.length), ai = o.indexOf(a);
        q = q + '\n' + o.map((x, i) => lab[i] + ') ' + x).join('\n');
        a = lab[ai]; o = lab;
      }
    }
    steps.push({ q, options: o, answer: a, ...(st.k ? { keepOrder: true } : {}), _full: full });
  }
  const why = it.why ? fm(cut(it.why, LIM.why)) : '';
  return { w: fm(it.w), ...(why ? { why } : {}), steps };
}
// вариант длиннее 40 знаков: часть до скобки/запятой/тире, если она осмысленна (не короче 8 видимых знаков и скобки разметки парны); иначе null
function cleanShort(x) {
  if (vis(x) <= LIM.opt) return x;
  for (const sep of [' (', ', ', ' — ', ': ', '; ']) { const k = x.indexOf(sep); if (k > 7 && vis(x.slice(0, k)) <= LIM.opt && x.slice(0, k).split('{').length === x.slice(0, k).split('}').length) return x.slice(0, k); }
  return null;
}
const spread = (a, n) => a.length <= n ? a : Array.from({ length: n }, (_, i) => a[Math.floor(i * a.length / n)]);

function fallbackFor(title, items) {
  // ячейка длиннее ~450 знаков не помещается на слайд: лишние шаги в запасной таблице опускаются
  const cellOf = it => { let o = ''; it.steps.forEach((s, i) => { const t = (i + 1) + ') ' + s.q.split('\n')[0] + ' — ' + (s._full || s.answer); if ((o + '\n' + t).length <= 430) o += (o ? '\n' : '') + t; }); return o || (it.steps[0].q.split('\n')[0] + ' — ' + (it.steps[0]._full || it.steps[0].answer)).slice(0, 430); };
  const wOf = w => w.length <= 430 ? w : esc(cut(plainOf(w), 430));
  const rows = items.map(it => [wOf(it.w), cellOf(it), it.why || '']);
  return [{ type: 'table', head: ['Пример', 'Вопрос — ответ', 'Пояснение'], rows, caption: title }];
}

// Другие «выбери верное» схемы: данные не в *_STEP, а в собственных константах -> единый вид { t, items }
const DRILLS = {
  // PZ_Q: {w, o, a, why} с общим вопросом q (произношение)
  pznorm: pzq('pznorm'), pzcomb: pzq('pzcomb'), pzcht: pzq('pzcht'),
  // PZ_BINS: [слово, столбик, пояснение, ответ на предварительный вопрос]
  pzchn: pzbin('pzchn'), pzte: pzbin('pzte'),
};
function pzq(n) { return C => { const D = C.PZ_Q && C.PZ_Q[n]; return D && { t: D.t, items: D.items.map(x => ({ w: x.w, why: x.why, steps: [{ q: D.q, o: x.o, a: x.a }] })) }; }; }
function pzbin(n) { return C => { const D = C.PZ_BINS && C.PZ_BINS[n]; if (!D) return null;
  return { t: D.t, items: D.items.map(x => ({ w: x[0], why: x[2], steps: (D.pre && x[3] ? [{ q: D.pre.q, o: D.pre.o, a: x[3] }] : []).concat([{ q: 'Как произносится?', o: D.cats, a: x[1] }]) })) }; }; }

function drillOf(name) {
  let S = stepSource(name);
  if (!S && DRILLS[name]) { const f = find(name); S = f && DRILLS[name](f.consts); }
  if (!S) return null;
  const good = S.items.map(drillItem).filter(Boolean);
  if (!good.length) return null;
  const items0 = spread(good, LIM.items);
  const title = clean(S.t || name).slice(0, 80);
  const fallback = fallbackFor(title, items0);
  const items = items0.map(it => ({ ...it, steps: it.steps.map(({ _full, ...st }) => st) }));
  return { type: 'drill', id: name, title, items, fallback };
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

// Общий шаблон «слово — формы по строкам»: variants задают {w, d, head, rows}
const L1 = { id: 'endings', label: 'Окончания', kind: 'highlight', level: 1, default: false };
Object.assign(TABLES, {
  // «Сколько причастий у глагола»: действительные/страдательные × настоящее/прошедшее
  matrix(C) {
    const M = C.MATRIX; if (!M) return null;
    return { title: 'Сколько причастий у глагола', reveal: 'rows',
      variants: Object.entries(M).map(([v, [vid, per, f]], i) => {
        const why = k => { if (f[k] === '—') return 'не употребляется'; const pres = k === 0 || k === 2, pas = k >= 2; if (pres && vid === 'сов.') return 'нет: сов. вид'; if (pas && per === 'неперех.') return 'нет: неперех.'; return 'нет'; };
        const c = k => f[k] && f[k] !== '—' ? esc(f[k]) : esc(why(k));
        return { id: 'v' + (i + 1), label: v, d: (vid === 'сов.' ? 'совершенный' : 'несовершенный') + ' вид, ' + (per === 'перех.' ? 'переходный' : 'непереходный'),
          head: ['', 'Настоящее', 'Прошедшее'], rows: [['Действит.', c(0), c(1)], ['Страдат.', c(2), c(3)]] };
      }),
      note: 'Настоящее время — только у несовершенного вида. Страдательные причастия — только у переходных глаголов.' };
  },
  // Склонение полных причастий: падеж × род/число; окончание — слой
  decl(C) {
    const D = C.DECL, K = C.CASES; if (!D || !K) return null;
    return { title: 'Склонение причастий', reveal: 'rows', layers: [L1],
      variants: Object.entries(D).map(([w, a], i) => ({ id: 'v' + (i + 1), label: w,
        head: ['Падеж', 'м. р.', 'ж. р.', 'ср. р.', 'мн. ч.'],
        rows: K.map((k, r) => [esc(k), ...[1, 2, 3, 4].map(j => esc(a[0]) + '{m|' + esc(a[j][r]) + '}')]), d: a[5] ? 'краткие формы: ' + a[5] : '' })),
      note: 'Причастие склоняется как прилагательное: окончания зависят от рода, числа и падежа.' };
  },
  // Конструктор причастия: основа + суффикс + окончание
  build(C) {
    const B = C.BUILD, N = C.FNAMES; if (!B || !N) return null;
    return { title: 'Конструктор причастия', reveal: 'rows',
      layers: [{ id: 'suf', label: 'Суффикс', kind: 'highlight', level: 1, default: false }, { id: 'end', label: 'Окончание', kind: 'highlight', level: 2, default: false }],
      variants: Object.entries(B).map(([v, o], i) => ({ id: 'v' + (i + 1), label: v, head: ['Причастие', 'Форма', 'Образуется от'],
        rows: N.map((n, k) => { const f = o.f[k]; return f ? [esc(n), esc(f[1].split(' / ').pop()) + '{m|' + esc(f[2]) + '}{m2|' + esc(f[3]) + '}', esc(o[f[0]][0])] : [esc(n), 'нет', '—']; }),
        d: '' })),
      note: 'Основа + суффикс + окончание; от формы «они …» или от неопределённой формы.' };
  },
  // Склонение существительных: падеж × форма слова
  sutable(C) {
    const T = C.SU_TBL, Q = C.SU_TQ; if (!T || !Q) return null;
    return { title: 'Склонение существительных', reveal: 'rows', layers: [L1],
      variants: T.map((x, i) => ({ id: 'v' + (i + 1), label: x.w, d: x.d, head: ['Вопрос', 'Форма'],
        rows: Q.map((q, k) => [esc(q), esc(x.f[k]) + '{m|' + esc(x.e[k]) + '}']) })),
      note: 'Падежные окончания — слой «Окончания». Склонение определяется по начальной форме.' };
  },
  // Звуковая лента: буква — звук (гласные и мягкие согласные — слои)
  zvtape(C) {
    const W = C.ZV_W, T = C.ZV_TAPE; if (!W || !T) return null;
    const V = new Set(['а', 'о', 'у', 'э', 'и', 'ы']);
    const snd = x => { const st = x.includes('¤'); const b = x.replace('¤', ''); const t = '[' + b + (st ? '́' : '') + ']'; return V.has(b) ? '{m|' + esc(t) + '}' : /'$/.test(b) ? '{m2|' + esc(t) + '}' : esc(t); };
    const out = [];
    for (const w of T) { if (!W[w]) continue; const rows = W[w].split('|').map(p => { const [l, ss] = p.split(':'); const sounds = (ss || '').trim() ? ss.trim().split(' ').map(snd).join(' ') : 'нет звука'; return [esc(l), sounds]; }); out.push({ id: 'w' + (out.length + 1), label: w, head: ['Буква', 'Звук'], rows, d: '' }); }
    return { title: 'Звуковая лента', reveal: 'rows',
      layers: [{ id: 'vow', label: 'Гласные', kind: 'highlight', level: 1, default: false }, { id: 'soft', label: 'Мягкие согласные', kind: 'highlight', level: 2, default: false }],
      variants: out.slice(0, 12), note: 'Букв и звуков может быть разное число: е, ё, ю, я после гласных дают два звука, ь и ъ звука не дают.' };
  },
  // Разбор слова по составу: часть — морфема
  scrazbor(C) {
    const T = C.SC_RAZ_T, N = C.SC_NAME; if (!T || !N) return null;
    const lay = k => k === 'к' ? 'm' : k === 'о' ? 'm2' : 'm3';
    const show = x => x.k === 'п' ? x.t + '-' : x.k === 'с' ? '-' + x.t + '-' : x.k === 'ф' ? '-' + x.t + '*' : x.k === 'о' ? '-' + x.t : x.k === 'г' ? '-' + x.t + '-' : x.k === 'х' ? '-' + x.t : x.t;
    return { title: 'Разбор слова по составу', reveal: 'rows',
      layers: [{ id: 'root', label: 'Корень', kind: 'highlight', level: 1, default: false }, { id: 'end', label: 'Окончание', kind: 'highlight', level: 2, default: false }, { id: 'aff', label: 'Приставки и суффиксы', kind: 'highlight', level: 3, default: false }],
      variants: T.slice(0, 12).map((t, i) => ({ id: 'w' + (i + 1), label: t.map(x => x.t === 'ø' ? '' : x.t).join(''), head: ['Часть слова', 'Морфема'],
        rows: t.slice(0, 10).map(x => [esc(N[x.k]), '{' + lay(x.k) + '|' + esc(show(x)) + '}']) })),
      note: 'Корень, окончание, приставки и суффиксы включаются по слоям.' };
  },
});

// Дополнительные адаптеры по главам: tools/book/schemes-extra/<глава>.js экспортирует функцию h => ({ drills: {имя: C => {t, items}}, tables: {имя: C => схема} }),
// где C — константы labs.js главы, h = { esc, fm, vis, L1 }. drills — пошаговые «выбери верное» (items: [{w, why, steps:[{q, o, a}]}]), tables — таблицы со слоями.
{
  const EX = path.join(__dirname, 'schemes-extra');
  if (fs.existsSync(EX)) for (const f of fs.readdirSync(EX).sort()) {
    if (!f.endsWith('.js')) continue;
    try { const m = require(path.join(EX, f))({ esc, fm, vis, L1 }); Object.assign(DRILLS, m.drills || {}); Object.assign(TABLES, m.tables || {}); }
    catch (e) { console.error('schemes-extra/' + f + ': ' + e.message); }
  }
}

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
  if (r) r = JSON.parse(JSON.stringify(r).replace(/\{m\d?\|\}/g, ''));   // пустое выделение (нулевое окончание) не нужно
  return (cache[name] = r);
}
module.exports = { seedMath, hash32, convert, LIM, fm, esc, vis, _find: find, _load: load, _stepSource: stepSource };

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

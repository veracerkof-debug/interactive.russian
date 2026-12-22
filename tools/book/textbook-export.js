#!/usr/bin/env node
/*
 * Выгрузка учебника «Интерактивный русский» (репозиторий interactive.russian) в формат книги Deixis (*.deixis-book.json).
 *
 *   node tools/book/textbook-export.js <папка-учебника> <выходной.json> [--chapters nn,prichastie] [--id ID] [--title "Название"] [--teacher]
 *
 * Читает данные учебника его же загрузчиком (tools/lib/course.js) и главы (lessons/bank/classic/index) в песочнице vm;
 * HTML теории переводит в блоки формата (docs/book/FORMAT.md). Ничего не меняет в учебнике. Только встроенные модули Node.
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const schemes = require('./schemes.js');

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : null; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--')));
if (pos.length < 2) { console.error('Использование: textbook-export.js <папка-учебника> <выход.json> [--chapters a,b] [--id ID] [--title T]'); process.exit(2); }
const ROOT = path.resolve(pos[0]), OUT = path.resolve(pos[1]);
const only = opt('chapters') ? opt('chapters').split(',') : null;
const TEACHER = args.includes('--teacher');   // с ответами к упражнениям в тетрадь (в публичный файл они не попадают)
const course = require(path.join(ROOT, 'tools/lib/course.js')).load();

// ——— HTML → дерево (словарь учебника узкий: h4 p ul ol li b i u sup span div table… button br) ———
const VOID = new Set(['br', 'hr', 'img']);
function parseHtml(src) {
  const root = { tag: '#root', attrs: {}, kids: [] }, stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z0-9]+)\s*>|<([a-zA-Z0-9]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+)|(<)/g;
  let m;
  while ((m = re.exec(src))) {
    const top = stack[stack.length - 1];
    if (m[1]) { const t = m[1].toLowerCase(); for (let i = stack.length - 1; i > 0; i--) if (stack[i].tag === t) { stack.length = i; break; } }
    else if (m[2]) {
      const attrs = {}; (m[3] || '').replace(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g, (_, k, a, b, c) => { attrs[k] = a ?? b ?? c ?? ''; });
      const node = { tag: m[2].toLowerCase(), attrs, kids: [] };
      top.kids.push(node);
      if (!m[4] && !VOID.has(node.tag)) stack.push(node);
    } else if (m[5] !== undefined) top.kids.push({ tag: '#text', text: ent(m[5]) });
    else if (m[6]) top.kids.push({ tag: '#text', text: '<' });
  }
  return root;
}
const ent = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const cls = n => (n.attrs && n.attrs.class ? n.attrs.class.split(/\s+/) : []);
const has = (n, c) => cls(n).includes(c);

// ——— Строка с разметкой формата ———
const esc = s => s.replace(/([\\{}*_^])/g, '\\$1').replace(/\/(?=\/)/g, '\\/');
const stats = { labs: {}, dropped: {}, termsUsed: new Set() };
function inline(nodes, wrap) {
  let out = '';
  for (const n of nodes) {
    if (n.tag === '#text') {
      const t = n.text.replace(/\{\{lab:\w+\}\}/g, '').replace(/\s+/g, ' ');
      // Термины [[id|слово]]: id остаётся как есть (в нём бывает «_»), экранируется только показанное слово.
      let last = 0, m2; const re2 = /\[\[([\w]+)\|([^\]]+)\]\]/g;
      while ((m2 = re2.exec(t))) { stats.termsUsed.add(m2[1]); out += esc(t.slice(last, m2.index)) + '{term|' + m2[1] + '|' + esc(m2[2]) + '}'; last = re2.lastIndex; }
      out += esc(t.slice(last));
      continue;
    }
    const inner = () => inline(n.kids, wrap);
    switch (n.tag) {
      case 'b': case 'strong': { const s = inner(); out += has(n, 'm') ? (s ? '{m|' + s + '}' : '') : (s.trim() ? '**' + s + '**' : s); break; }
      case 'i': case 'em': { const s = inner(); out += s.trim() ? '//' + s + '//' : s; break; }
      case 'u': { const s = inner(); out += s.trim() ? '__' + s + '__' : s; break; }
      case 'sup': out += '^^' + inner() + '^^'; break;
      case 'br': out += '\\n'.replace('\\n', '\n'); break;
      case 'span': { const s = inner(); out += has(n, 'ex') ? '{ex|' + s + '}' : s; break; }
      case 'button': { const s = inner(); const go = n.attrs['data-ojump2'] || n.attrs['data-ch']; out += go ? '{go|' + go + '|' + s + '}' : s; break; }
      case 'a': out += inner(); break;
      default: stats.dropped[n.tag] = (stats.dropped[n.tag] || 0) + 1; out += inner();
    }
  }
  return out.replace(/\{ex\|\}/g, '').replace(/ {2,}/g, ' ');
}
const trimInline = s => s.replace(/^[ \n]+|[ \n]+$/g, '');

// ——— Блоки ———
// Длинный текст ячейки — абзацами по предложениям (до ~300 знаков): цельный кусок программа не разделит.
function cellParas(t, head) {
  if (t.trim() === '…') t = '(отрывок опущен)';
  const m = t.match(/^\{ex\|([\s\S]*)\}$/), wrapEx = !!m && !/\{ex\|/.test(m[1]), body = wrapEx ? m[1] : t;
  const parts = splitText(body, 300, true);
  return parts.map((x, k) => ({ type: 'paragraph', text: (k === 0 && head ? '//' + head + '.// ' : '') + (wrapEx ? '{ex|' + x + '}' : x) }));
}
function table(node) {
  const t = node.tag === 'table' ? node : (function f(n) { for (const k of n.kids || []) { if (k.tag === 'table') return k; const r = f(k); if (r) return r; } })(node);
  if (!t) return null;
  const rowsOf = sec => (sec ? sec.kids.filter(k => k.tag === 'tr') : []);
  const thead = t.kids.find(k => k.tag === 'thead'), tbody = t.kids.find(k => k.tag === 'tbody');
  let headRows = rowsOf(thead), bodyRows = tbody ? rowsOf(tbody) : t.kids.filter(k => k.tag === 'tr');
  if (!headRows.length && bodyRows.length && bodyRows[0].kids.every(k => k.tag === 'th')) { headRows = [bodyRows[0]]; bodyRows = bodyRows.slice(1); }
  const cell = c => {
    let s = trimInline(inline(c.kids)); if (!s) s = '—';
    if (has(c, 'ex') && s && !s.startsWith('{ex|')) s = '{ex|' + s + '}';
    const cs = +(c.attrs.colspan || 1), rs = +(c.attrs.rowspan || 1);
    return cs > 1 || rs > 1 ? { text: s, colspan: cs, rowspan: rs } : s;
  };
  const cellsOf = r => r.kids.filter(k => k.tag === 'td' || k.tag === 'th').map(cell);
  const headCells = headRows.length ? cellsOf(headRows[0]).map(c => (typeof c === 'string' ? c : c.text)) : [];
  const rows = headRows.slice(1).concat(bodyRows).map(cellsOf);
  if (!rows.length) return null;
  // Ячейка длиннее ~450 знаков (целый отрывок текста) не поместится на слайд ни при каком кегле: такая таблица становится
  // подзаголовками «первая ячейка → остальные абзацами», иначе программа не сможет её разделить.
  const len = c => (typeof c === 'string' ? c : c.text).length;
  if (rows.some(r => r.some(c => len(c) > CELL_MAX))) {
    const flat = c => (typeof c === 'string' ? c : c.text);
    const bl = rows.flatMap(r => { const ps = r.slice(1).filter(c => flat(c).trim()).flatMap((c, i) => cellParas(flat(c), headCells[i + 1])); return ps.length ? [{ type: 'heading', level: 2, text: flat(r[0]).replace(/\*\*/g, '') }, ...ps] : []; });
    if (bl.length) return { type: '#many', blocks: bl };
  }
  const b = { type: 'table', rows };
  if (headCells.length) b.head = headCells;
  const wide = cls(node).includes('wide') || cls(t).includes('wide');
  if (wide) b.keepTogether = false;
  return b;
}
function blocks(nodes, chapter) {
  const out = []; let loose = [];
  const flush = () => { const s = trimInline(inline(loose)); if (s) out.push({ type: 'paragraph', text: s }); loose = []; };
  for (const n of nodes) {
    if (n.tag === '#text') {
      const lab = n.text.match(/\{\{lab:(\w+)\}\}/g), tab = /\{\{table\}\}/.test(n.text);
      if (lab || tab) {
        flush();
        (lab || []).forEach(l => { const name = l.slice(6, -2); stats.labs[name] = (stats.labs[name] || 0) + 1; out.push(schemes.convert(name, { chapter }) || { type: 'interactive', name }); });
        if (tab && chapter.table) { const tb = table(parseHtml(chapter.table)); if (tb) tb.type === '#many' ? out.push(...tb.blocks) : out.push(tb); }
        const rest = n.text.replace(/\{\{[^}]+\}\}/g, '').trim(); if (rest) loose.push({ tag: '#text', text: rest });
      } else if (n.text.trim()) loose.push(n);
      continue;
    }
    if (['b', 'i', 'u', 'span', 'sup', 'br', 'a'].includes(n.tag)) { loose.push(n); continue; }
    flush();
    switch (n.tag) {
      case 'h4': case 'h3': case 'h2': { const s = trimInline(inline(n.kids)); if (s) out.push({ type: 'heading', level: n.tag === 'h2' ? 1 : 2, text: s }); break; }
      case 'p': { const s = trimInline(inline(n.kids)); if (s) out.push({ type: 'paragraph', text: s }); break; }
      case 'ul': case 'ol': {
        const items = n.kids.filter(k => k.tag === 'li').map(li => trimInline(inline(li.kids))).filter(Boolean);
        if (items.length) out.push({ type: 'list', ordered: n.tag === 'ol', items });
        break;
      }
      case 'table': { const b = table(n); if (b) b.type === '#many' ? out.push(...b.blocks) : out.push(b); break; }
      case 'div': {
        if (has(n, 'tblw')) { const b = table(n); if (b) b.type === '#many' ? out.push(...b.blocks) : out.push(b); break; }
        if (has(n, 'bins') || has(n, 'bkey') || has(n, 'bnorm') || has(n, 'btip') || has(n, 'bkhint')) {
          const kind = has(n, 'bkey') ? 'key' : has(n, 'bnorm') ? 'norm' : has(n, 'btip') ? 'tip' : 'note';
          const head = n.kids.find(k => k.tag === 'div' && has(k, 'h'));
          const inner = blocks(n.kids.filter(k => k !== head), chapter);
          if (inner.length) out.push({ type: 'callout', kind, ...(head ? { title: trimInline(inline(head.kids)) } : {}), blocks: inner.flatMap(b => (b.type === 'callout' ? [...(b.title ? [{ type: 'paragraph', text: '**' + b.title + '**' }] : []), ...b.blocks] : [b])) });
          break;
        }
        out.push(...blocks(n.kids, chapter)); break;
      }
      case 'button': { const s = trimInline(inline([n])); if (s) out.push({ type: 'paragraph', text: s }); break; }
      default: stats.dropped[n.tag] = (stats.dropped[n.tag] || 0) + 1; out.push(...blocks(n.kids || [], chapter));
    }
  }
  flush();
  return out;
}


// ——— Подсказки для слайдов ———
// Файл хранит смысл; делит на слайды программа (BookPaginator). Мы лишь ставим `break` там, где начинается новая мысль:
// перед подзаголовком, если с прошлого разрыва набралось больше ~900 знаков. Заголовок при этом остаётся с абзацем-продолжением.
const CELL_MAX = +(process.env.CELL_MAX || 450);
const { normalize, addBreaks, violations, splitText, layout } = require('./limits.js');
// ——— Блоки «печатный вариант схемы» ———
// В источнике после {{lab:…}} стоит таблица/список «для печати». В книге у `drill`/`scheme` содержание уже лежит в `fallback`: такие блоки убираются;
// у `interactive` без своего вида они становятся его `fallback`; без соседней схемы слова «печатный», «для печати» просто убираются из подписи.
const isLab = b => b && (b.type === 'drill' || b.type === 'scheme' || b.type === 'interactive');
const PRINT_RE = /(печатный вариант|для печати)/i;
function printPass(list) {
  const out = list.slice();
  const neutral = t => t.replace(/Печатный вариант схемы/gi, 'Памятка').replace(/Печатный вариант таблицы/gi, 'Памятка').replace(/Печатный вариант/gi, 'Памятка').replace(/Алгоритм для печати/gi, 'Алгоритм').replace(/Для печати\.?/gi, 'Памятка.').replace(/\s*\((?:печатный вариант|для печати)[^)]*\)/gi, '');
  for (let i = 0; i < out.length; i++) {
    const b = out[i];
    if (!b || !['heading', 'paragraph', 'callout'].includes(b.type)) continue;
    const mt = b.type === 'heading' ? b.text : b.type === 'callout' ? (b.title || '') : b.text.slice(0, 90);
    if (!PRINT_RE.test(mt)) continue;
    const free = x => x && x.type !== 'heading' && x.type !== 'break' && !isLab(x);
    let content = [], span = 1;
    if (b.type === 'heading') { if (free(out[i + 1])) { content = [out[i + 1]]; span = 2; } }
    else if (b.type === 'callout') content = b.blocks || [];
    else if (/:\s*$/.test(b.text.trim())) { if (free(out[i + 1])) { content = [out[i + 1]]; span = 2; } }
    else { const rest = b.text.replace(/^\*\*[^*]*(?:печатный вариант|для печати)[^*]*\*\*\s*/i, '').replace(/^(?:Печатный вариант|Для печати)[^:.—]*[:.—]\s*/i, '').trim(); if (rest && rest !== b.text.trim() && rest.length > 20 && !PRINT_RE.test(rest) && !/(?:ниже|выше)\.?$/.test(rest)) content = [{ type: 'paragraph', text: rest }]; }
    // ближайшая схема: позади (до трёх блоков, не считая break) или сразу впереди
    let lab = null, seen = 0;
    for (let j = i - 1; j >= 0 && seen < 3; j--) { if (out[j].type === 'break') continue; seen++; if (isLab(out[j])) { lab = out[j]; break; } }
    if (!lab) { let j = i + span; while (out[j] && out[j].type === 'break') j++; if (isLab(out[j])) lab = out[j]; }
    if (!lab) { out[i] = b.type === 'heading' ? { ...b, text: neutral(b.text) } : b.type === 'callout' ? { ...b, title: neutral(b.title || '') } : { ...b, text: neutral(b.text) }; continue; }
    if (lab.type === 'interactive' && !lab.fallback && content.length) lab.fallback = content;
    out.splice(i, span); i--;
  }
  // ссылки на «схему ниже/выше» и «интерактивную схему» рядом со схемой без своего вида: убрать фразу
  const ref = /интерактивн[а-яё]*\s+схем|схем[аыуе]\s+(?:ниже|выше)|печатн[а-яё]+\s+вариант|для печати/i;
  for (let i = 0; i < out.length; i++) {
    if (out[i].type !== 'interactive') continue;
    const re = out[i].fallback ? /интерактивн[а-яё]*\s+схем|печатн[а-яё]+\s+вариант|для печати/i : ref;
    for (let j = Math.max(0, i - 3); j <= Math.min(out.length - 1, i + 3); j++) {
      const x = out[j]; if (!x || x.type !== 'paragraph') continue;
      let t = x.text.replace(/\s*\([^()]*печатн[^()]*\)/gi, '');
      if (re.test(t)) t = t.split(/(?<=[.!?…])\s+/).filter(z => !re.test(z)).join(' ');
      x.text = t.trim();
    }
  }
  const ia = /интерактивн[а-яё]*\s+схем/i;
  for (const x of out) if (x.type === 'paragraph' && ia.test(x.text)) x.text = x.text.split(/(?<=[.!?…])\s+/).filter(z => !ia.test(z)).join(' ').trim();
  return out.filter(x => !(x.type === 'paragraph' && !x.text));
}
const prep = list => addBreaks(normalize(printPass(list)));

// ——— Загрузка глав ———
// Каждая глава — в своей «песочнице»: файлы исполняются по одному в порядке сборки; сбой одного файла не роняет главу.
const FILES = ['lessons.js', 'bank.js', 'classic.js', 'tests.js', 'adv.js', 'index.js'];
function loadChapter(dir) {
  const box = { console, queueMicrotask: () => {}, setTimeout: () => 0, CHAPTERS: {}, CHAPTERS_ADV: {}, LABS: {}, localStorage: { getItem() { return null }, setItem() {} }, document: { querySelector() { return null }, addEventListener() {} }, window: {} };
  vm.createContext(box); schemes.seedMath(box, 'chapter:' + dir);
  const errs = [];
  for (const f of FILES) {
    const p = path.join(ROOT, 'src/chapters', dir, f);
    if (!fs.existsSync(p)) continue;
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), box, { filename: dir + '/' + f }); } catch (e) { errs.push(dir + '/' + f + ': ' + e.message); }
  }
  let ch = Object.values(box.CHAPTERS)[0];
  if (!ch) {   // «Н и НН» подключается в сборке иначе: берём константу главы из lessons.js
    const lp = path.join(ROOT, 'src/chapters', dir, 'lessons.js');
    const m = fs.existsSync(lp) && fs.readFileSync(lp, 'utf8').match(/^const\s+([A-Za-z_$][\w$]*)\s*=\s*\{/m);
    try { if (m) ch = vm.runInContext(m[1], box); } catch (e) { /* нет */ }
  }
  if (!ch) return { errs: errs.concat(dir + ': глава не собралась') };
  return { ch, adv: box.CHAPTERS_ADV[ch.id] || null, errs };
}
const { buildQuizzes, linkLessons, splitNumbered, htmlToText, plain, clip } = require('./quizzes.js');

// ——— Книга ———
const sel = new Set(only || []);
const report = { chapters: 0, lessons: 0, blocks: 0, breaks: 0, exercises: 0, advExercises: 0, quizzes: 0, questions: 0, skippedBank: 0, skippedTests: 0, advSections: 0, errors: [] };
const loaded = {};
for (const d of fs.readdirSync(path.join(ROOT, 'src/chapters'))) {
  const r = loadChapter(d); r.errs.forEach(e => report.errors.push(e));
  if (r.ch) loaded[r.ch.id] = r;
}
const chapters = [], partsOut = [];
for (const part of course.PARTS) {
  const ids = [];
  for (const c of part.ch) {
    if (only && !sel.has(c.id)) continue;
    const r = loaded[c.id]; if (!r) continue;
    const { ch, adv } = r;
    const lessons = ch.lessons.map(l => {
      const sections = [];
      for (const [kind, key] of [['full', 'h'], ['lite', 'lite'], ['deep', 'deep'], ['easy', 'easy'], ['fix', 'fix']]) {
        if (!l[key] || !String(l[key]).trim()) continue;
        const b = prep(blocks(parseHtml(String(l[key])).kids, ch));
        if (b.length) { sections.push({ kind, ...(kind === 'deep' ? { title: 'Тонкости' } : {}), blocks: b }); report.blocks += b.length; report.breaks += b.filter(x => x.type === 'break').length; }
      }
      // «Углублённо» — своя теория главы (CHAPTERS_ADV.<глава>.theory[<id урока>]). В формате версии 1 такого вида части нет:
      // выгружается как `deep` с названием «Углублённо» (предложено добавить вид `adv`).
      if (adv && adv.theory && adv.theory[l.id]) {
        const b = prep(blocks(parseHtml(String(adv.theory[l.id])).kids, ch));
        if (b.length) { sections.push({ kind: 'deep', title: 'Углублённо', blocks: b }); report.blocks += b.length; report.advSections++; }
      }
      report.lessons++;
      const summary = plain(l.hint);
      return { id: l.id, title: l.t, ...(summary ? { summary: esc(summary) } : {}), sections };
    }).filter(l => l.sections.length);
    const lessonOf = n => (ch.lessons[n - 1] ? ch.lessons[n - 1].id : null);

    // Выделенные слова в заданиях в источнике взяты в «ёлочки»; в книге это жирный шрифт (**…**), как принято в учебниках.
    // Не трогаем: названия произведений в круглых скобках (источник цитаты), «слово в слове» (вложенные кавычки),
    // длинные куски и прямую речь (со знаками конца предложения внутри).
    const emph = t => {
      const keep = []; t = t.replace(/\([^()]*\)/g, m => { keep.push(m); return '\u0001' + (keep.length - 1) + '\u0001'; });
      t = t.replace(/«([^«»\n]{1,40})»/g, (m, w, off, all) => {
        if (/[.!?…:;—]/.test(w) || /^\s|\s$/.test(w)) return m;
        const before = all.slice(Math.max(0, off - 40), off);
        if (/(роман|повест|рассказ|поэм|стихотворени|басн|пьес|комеди|сказк|очерк|драм|трагеди|газет|журнал|фильм|картин|песн|оп[еи]р|балет|произведени|цикл|книг|баллад|стих)\S*\s*$/i.test(before)) return m;
        return '**' + w + '**';
      });
      return t.replace(/\u0001(\d+)\u0001/g, (_, i) => keep[+i]);
    };
    const E2 = t => emph(esc(htmlToText(t)));
    const exOf = (e, i, isAdv) => {
      const body = String(e.body || '').trim(), key = String(e.key || '').trim();
      const items = splitNumbered(htmlToText(body)), ans = splitNumbered(htmlToText(key));
      const x = { id: 'e' + (e.n || i + 1), number: e.n || i + 1, stars: Math.min(5, Math.max(1, e.st || (isAdv ? 4 : 1))), task: (isAdv ? 'Углублённо. ' : '') + E2(e.task) };
      const l = lessonOf(e.l); if (l) x.lesson = l;
      if (e.obr) x.sample = E2(e.obr);
      if (items) x.items = items.map(t => emph(esc(t))); else x.text = E2(body);
      if (TEACHER) { if (items && ans && ans.length === items.length) x.answers = ans.map(esc); else if (key) x.key = esc(htmlToText(key)); }
      if (!x.items && !x.text) return null;
      return x;
    };
    // три уровня (решение 66, поле lv): в книгу — обычный уровень как основные, сложный — к «Углублённо»; «Проще» не выгружается
    const CLS = ch.classic || [], hasLv = CLS.some(e => e.lv), lvOn = k => e => !e.lv || e.lv.includes(k);
    const exercises = (hasLv ? CLS.filter(lvOn(2)) : CLS).map((e, i) => exOf(e, i, false)).filter(Boolean);
    const advEx = [...(hasLv ? CLS.filter(e => e.lv && e.lv.includes(3) && !e.lv.includes(2)) : []), ...((adv && adv.classic) || [])].map((e, i) => exOf(e, i, true)).filter(Boolean);
    report.exercises += exercises.length; report.advExercises += advEx.length;
    const nNormal = exercises.length;
    exercises.push(...advEx);

    const quizzes = buildQuizzes({ ch, adv, lessonOf, report });
    linkLessons(lessons, exercises.slice(0, nNormal), quizzes, report, exercises.slice(nNormal));
    for (const l of lessons) for (const sc of l.sections) sc.blocks = layout(sc.blocks);   // итоговое деление на слайды
    report.quizzes += quizzes.length; report.questions += quizzes.reduce((s, q) => s + q.questions.length, 0);
    chapters.push({ id: ch.id, title: ch.t, ...(ch.s ? { subtitle: esc(plain(ch.s)) } : {}), ...(ch.kicker ? { kicker: ch.kicker } : {}), ...(ch.src ? { source: ch.src } : {}), lessons, ...(exercises.length ? { exercises } : {}), ...(quizzes.length ? { quizzes } : {}) });
    ids.push(ch.id); report.chapters++;
  }
  if (ids.length) partsOut.push({ id: 'p' + part.n, title: part.t, chapters: ids });
}
const glossary = {};
for (const [id, g] of Object.entries(course.GLOSS || {})) glossary[id] = { title: g.t, text: esc(plain(g.d)), ...(g.ex ? { example: esc(plain(g.ex)) } : {}), ...(g.cat ? { category: g.cat } : {}) };
const book = {
  format: 'deixis-book', version: 1, id: opt('id') || 'interactive-russian', title: opt('title') || 'Интерактивный русский', subtitle: 'Учебник русского языка', language: 'ru',
  credits: 'Учебник «Интерактивный русский», А. Ким. Источники глав указаны в каждой главе.', license: 'Содержание — CC BY 4.0, код — MIT (LICENSE учебника)',
  parts: partsOut, chapters, glossary,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
const json = JSON.stringify(book);
fs.writeFileSync(OUT, json);
const out = { ...report, bytes: json.length, teacher: TEACHER, labs: Object.keys(stats.labs).length, labsTotal: Object.values(stats.labs).reduce((a, b) => a + b, 0), dropped: stats.dropped };
// ——— Хвост: контракт файлов (TZ-EXPORT п. 9), манифест, отчёт приёмки (п. 7) ———
// --gz <путь>      gzip книги (book.deixis-book.json.gz / book-teacher.deixis-book.json.gz)
// --meta <путь>    book.meta.json {version, built, bytes, teacherVersion, gzBytes, sha256}; version = --rev (по умолчанию короткий хэш git)
// --manifest <п.>  старый манифест (сохранён для совместимости)
// --report <путь>  docs/book/REPORT.md (только для публичного файла; перезаписывается при сборке)
const crypto = require('crypto'), zlib = require('zlib');
const rev = opt('rev') || (() => { try { return require('child_process').execSync('git rev-parse --short HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { return new Date().toISOString().slice(0, 10); } })();
const sha256 = crypto.createHash('sha256').update(json).digest('hex'), built = new Date().toISOString().slice(0, 16) + 'Z';
let gzBytes = null;
const gz = opt('gz');
if (gz) { const z = zlib.gzipSync(json, { level: 9 }); fs.mkdirSync(path.dirname(path.resolve(gz)), { recursive: true }); fs.writeFileSync(path.resolve(gz), z); gzBytes = z.length; }
const mt = opt('meta');
if (mt) fs.writeFileSync(path.resolve(mt), JSON.stringify({ version: rev, built, bytes: Buffer.byteLength(json), gzBytes, sha256, teacherVersion: rev }) + '\n');
const mp = opt('manifest');
if (mp) {
  const man = { format: 'deixis-book-manifest', version: 1, id: book.id, title: book.title, rev, built: new Date().toISOString(), file: gz ? path.basename(gz) : path.basename(OUT),
    bytes: Buffer.byteLength(json), sha256, answers: TEACHER, chapters: report.chapters, lessons: report.lessons, exercises: report.exercises + report.advExercises, questions: report.questions };
  fs.writeFileSync(path.resolve(mp), JSON.stringify(man, null, 1));
}
const rp = opt('report');
if (rp) require('./report.js').write(path.resolve(rp), { book, stats, report, rev, built, bytes: Buffer.byteLength(json), gzBytes, sha256, teacher: TEACHER });
out.rev = rev; if (gzBytes) out.gzBytes = gzBytes;
out.limits = (() => { const r = violations(book); return { ...r.slides, ...Object.fromEntries(Object.entries(r.v).map(([k, a]) => [k, a.length])) }; })();
console.log(JSON.stringify(out, null, 1));

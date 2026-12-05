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
      case 'b': case 'strong': { const s = inner(); out += has(n, 'm') ? '{m|' + s + '}' : (s.trim() ? '**' + s + '**' : s); break; }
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
  const m = t.match(/^\{ex\|([\s\S]*)\}$/), wrapEx = !!m && !/\{ex\|/.test(m[1]), body = wrapEx ? m[1] : t;
  const parts = []; let cur = '';
  for (const sent of body.split(/(?<=[.!?…»])\s+/)) { if (cur && (cur + ' ' + sent).length > 300) { parts.push(cur); cur = sent; } else cur = cur ? cur + ' ' + sent : sent; }
  if (cur) parts.push(cur);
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
    let s = trimInline(inline(c.kids));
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
  if (rows.some(r => r.some(c => len(c) > 450))) {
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
        (lab || []).forEach(l => { const name = l.slice(6, -2); stats.labs[name] = (stats.labs[name] || 0) + 1; out.push({ type: 'interactive', name }); });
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
const weight = b => {
  if (!b) return 0;
  switch (b.type) {
    case 'paragraph': case 'heading': return (b.text || '').length;
    case 'list': case 'examples': return (b.items || []).reduce((s, x) => s + (typeof x === 'string' ? x : x.text || '').length + 20, 0);
    case 'table': return ((b.rows || []).reduce((s, r) => s + r.reduce((q, c) => q + (typeof c === 'string' ? c : c.text).length + 8, 0), 0)) + 120;
    case 'callout': return (b.blocks || []).reduce((s, x) => s + weight(x), 0) + 60;
    case 'steps': return (b.items || []).reduce((s, x) => s + (x.text || '').length + 30, 0);
    case 'columns': return (b.cols || []).reduce((s, c) => s + (c.blocks || []).reduce((q, x) => q + weight(x), 0), 0);
    case 'interactive': return 200;
    default: return 100;
  }
};
function addBreaks(list) {
  const out = []; let acc = 0;
  for (const b of list) {
    if (b.type === 'heading' && out.length && acc > 900) { out.push({ type: 'break' }); acc = 0; }
    out.push(b); acc += weight(b);
  }
  return out;
}

// ——— Загрузка глав ———
// Каждая глава — в своей «песочнице»: файлы исполняются по одному в порядке сборки; сбой одного файла не роняет главу.
const FILES = ['lessons.js', 'bank.js', 'classic.js', 'tests.js', 'adv.js', 'index.js'];
function loadChapter(dir) {
  const box = { console, queueMicrotask: () => {}, setTimeout: () => 0, CHAPTERS: {}, CHAPTERS_ADV: {}, LABS: {}, localStorage: { getItem() { return null }, setItem() {} }, document: { querySelector() { return null }, addEventListener() {} }, window: {} };
  vm.createContext(box);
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
const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const OPT_ID = i => String.fromCharCode(97 + (i % 26)) + (i >= 26 ? Math.floor(i / 26) : '');
const splitNumbered = s => {
  const parts = s.split(/(?:^|\s)(?=\d{1,3}[.)]\s)/).map(x => x.trim()).filter(Boolean);
  const items = parts.map(x => x.replace(/^\d{1,3}[.)]\s*/, '').trim()).filter(Boolean);
  return /^\s*1[.)]\s/.test(s) && items.length >= 2 ? items : null;
};
const htmlToText = s => String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

// ——— Вопросы ———
// Формат вопросов — как у уроков-викторин Deixis (docs/quiz/FORMAT.md). Дубли вариантов убираются, вариантов не больше 8.
function optionsOf(all, correct) {
  const seen = new Set(), arr = [];
  for (const o of all) { const t = String(o); if (!seen.has(t)) { seen.add(t); arr.push(t); } }
  const fix = [...correct].map(String); for (const c of fix) if (!seen.has(c)) arr.unshift(c);
  if (arr.length <= 8) return arr;
  const keep = arr.filter(o => fix.includes(o)), rest = arr.filter(o => !fix.includes(o));
  return keep.concat(rest.slice(0, 8 - keep.length));
}
function single(id, text, why, all, a) {
  const opts = optionsOf(all, [a]);
  if (opts.length < 2) return null;
  if (opts.length > 8 || all.length > 8) return { id, type: 'input', text: clip(text + '  [' + all.join(' / ') + ']', 1500), explanation: String(why || ''), accepted: [String(a)] };
  return { id, type: 'single', text: clip(text, 1500), explanation: String(why || ''), options: opts.map((o, k) => ({ id: OPT_ID(k), text: o, ...(o === String(a) ? { correct: true } : {}) })) };
}
function fromBank(bank, prefix, report) {
  const byLesson = {};
  (bank || []).forEach((b, i) => {
    const it = Array.isArray(b) ? { w: b[0], a: b[1], why: b[2], l: b[3], opts: b[4] } : b;
    const opts = it.opts && it.opts.length ? it.opts : ['н', 'нн'];
    if (!it.w || !opts.map(String).includes(String(it.a))) { report.skippedBank++; return; }
    const q = single(prefix + (it.id || (i + 1)), String(it.w), it.why, opts, it.a);
    if (q) (byLesson[it.l || 0] = byLesson[it.l || 0] || []).push(q);
  });
  return byLesson;
}
function fromTests(tests, prefix, report) {
  const byLesson = {};
  (tests || []).forEach((s, si) => {
    const list = s.items || [];
    list.forEach((raw, k) => {
      const it = Array.isArray(raw) ? { w: raw[0], a: raw[1], why: raw[2] } : raw;
      const tpl = s.q[(si + k) % s.q.length], inl = tpl.includes('{w}');
      const w = it.w || '';
      const text = inl ? tpl.replace('{w}', w) : (w ? tpl + '\n' + w : tpl);
      const id = prefix + (si + 1) + '_' + (k + 1);
      let q = null;
      if (s.k === 'one') q = single(id, text, it.why || s.why, it.o || s.o || [], it.a);
      else if (s.k === 'sort') { q = single(id, tpl.replace(/\.$/, '') + ':\n' + raw[0], '', s.cats, raw[1]); if (q) q.explanation = 'Группа: ' + raw[1]; }
      else if (s.k === 'many') {
        const ans = it.a || [], opts = optionsOf(it.o || s.o || [], ans);
        if (opts.length >= 2 && ans.length) q = { id, type: 'multiple', text: clip(text, 1500), explanation: String(it.why || s.why || ''), options: opts.map((o, j) => ({ id: OPT_ID(j), text: o, ...(ans.map(String).includes(o) ? { correct: true } : {}) })) };
      } else if (s.k === 'type') {
        const acc = (Array.isArray(it.a) ? it.a : [it.a]).filter(Boolean).map(String).slice(0, 10);
        if (acc.length) q = { id, type: 'input', text: clip(text, 1500), explanation: String(it.why || s.why || ''), accepted: acc };
      }
      if (q) (byLesson[s.l || 0] = byLesson[s.l || 0] || []).push(q);
      else report.skippedTests++;
    });
  });
  return byLesson;
}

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
        const b = addBreaks(blocks(parseHtml(String(l[key])).kids, ch));
        if (b.length) { sections.push({ kind, blocks: b }); report.blocks += b.length; report.breaks += b.filter(x => x.type === 'break').length; }
      }
      // «Углублённо» — своя теория главы (CHAPTERS_ADV.<глава>.theory[<id урока>]). В формате версии 1 такого вида части нет:
      // выгружается как `deep` с названием «Углублённо» (предложено добавить вид `adv`).
      if (adv && adv.theory && adv.theory[l.id]) {
        const b = addBreaks(blocks(parseHtml(String(adv.theory[l.id])).kids, ch));
        if (b.length) { sections.push({ kind: 'deep', title: 'Углублённо', blocks: b }); report.blocks += b.length; report.advSections++; }
      }
      report.lessons++;
      const summary = plain(l.hint);
      return { id: l.id, title: l.t, ...(summary ? { summary: esc(summary) } : {}), sections };
    }).filter(l => l.sections.length);
    const lessonOf = n => (ch.lessons[n - 1] ? ch.lessons[n - 1].id : null);

    const exOf = (e, i, isAdv) => {
      const body = String(e.body || '').trim(), key = String(e.key || '').trim();
      const items = splitNumbered(htmlToText(body)), ans = splitNumbered(htmlToText(key));
      const x = { id: 'e' + (e.n || i + 1), number: e.n || i + 1, stars: Math.min(5, Math.max(1, e.st || (isAdv ? 4 : 1))), task: esc(htmlToText(e.task)) };
      const l = lessonOf(e.l); if (l) x.lesson = l;
      if (e.obr) x.sample = esc(htmlToText(e.obr));
      if (items) x.items = items.map(esc); else x.text = esc(htmlToText(body));
      if (TEACHER) { if (items && ans && ans.length === items.length) x.answers = ans.map(esc); else if (key) x.key = esc(htmlToText(key)); }
      if (!x.items && !x.text) return null;
      return x;
    };
    const exercises = (ch.classic || []).map((e, i) => exOf(e, i, false)).filter(Boolean);
    const advEx = ((adv && adv.classic) || []).map((e, i) => exOf(e, i, true)).filter(Boolean);
    report.exercises += exercises.length; report.advExercises += advEx.length;
    exercises.push(...advEx);

    const quizzes = [];
    const addQuizzes = (by, idp, title, advTag) => {
      for (const k of Object.keys(by)) {
        const qs = by[k]; if (qs.length < 2) continue;
        quizzes.push({ id: idp + k, title: (advTag ? 'Углублённо — ' : '') + title + (+k ? ': урок ' + k : ': повторение'), ...(lessonOf(+k) ? { lesson: lessonOf(+k) } : {}), questions: qs.slice(0, 200) });
      }
    };
    addQuizzes(fromBank(ch.bank, 'b', report), 'q', 'Тренажёр');
    addQuizzes(fromTests(ch.tests, 't', report), 'qt', 'Тест');
    if (adv) { addQuizzes(fromBank(adv.bank, 'ab', report), 'qa', 'Тренажёр', true); addQuizzes(fromTests(adv.tests, 'at', report), 'qat', 'Тест', true); }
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
// Манифест рядом: по нему программа решает, нужно ли скачивать книгу заново (маленький файл).
const mp = opt('manifest');
if (mp) {
  const crypto = require('crypto');
  const man = { format: 'deixis-book-manifest', version: 1, id: book.id, title: book.title, rev: opt('rev') || new Date().toISOString().slice(0, 10), built: new Date().toISOString(), file: path.basename(OUT),
    bytes: Buffer.byteLength(json), sha256: crypto.createHash('sha256').update(json).digest('hex'), answers: TEACHER, chapters: report.chapters, lessons: report.lessons, exercises: report.exercises + report.advExercises, questions: report.questions };
  fs.writeFileSync(path.resolve(mp), JSON.stringify(man, null, 1));
}
console.log(JSON.stringify(out, null, 1));

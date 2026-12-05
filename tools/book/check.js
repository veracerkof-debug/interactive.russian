#!/usr/bin/env node
/*
 * Проверка файла книги `*.deixis-book.json` без Deixis (для Actions): та же структура и правила, что у BookValidator в Deixis
 * (docs/book/FORMAT.md): формат и версия, уникальность id, ссылки на главы/уроки/упражнения/наборы/термины, парность знаков разметки,
 * число вариантов у вопросов, отсутствие ответов в публичном файле (`key`, `answers`). Ошибка — выход 1.
 *   node tools/book/check.js <книга.json> [--teacher]
 */
'use strict';
const fs = require('fs');
const file = process.argv[2], teacher = process.argv.includes('--teacher');
if (!file) { console.error('Использование: check.js <книга.json> [--teacher]'); process.exit(2); }
const raw = fs.readFileSync(file, 'utf8');
const errs = [], warns = [];
const E = (code, p, m) => errs.push(`${code} ${p} ${m || ''}`), W = (code, p, m) => warns.push(`${code} ${p} ${m || ''}`);
let b; try { b = JSON.parse(raw); } catch (e) { console.error('bad_json', e.message); process.exit(1); }
if (b.format !== 'deixis-book') E('wrong_format', 'format');
if (b.version !== 1) E('bad_version', 'version');
if (Buffer.byteLength(raw) > 96 * 1024 * 1024) E('file_too_big', '');
if (!b.title) E('empty_title', 'title');
if (!Array.isArray(b.chapters) || !b.chapters.length) E('no_chapters', 'chapters');
const gloss = b.glossary || {}, lessonIds = new Set(), chapIds = new Set();
// разметка внутри строки: **, //, __, ^^ парные; { } только как {ex|…} {m|…} {term|id|…} {go|id|…}; \ экранирует
function markup(s, p) {
  const st = []; let br = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { if (i === s.length - 1) return E('bad_markup', p, 'хвостовой \\'); i++; continue; }
    if (c === '{') { const m = s.slice(i).match(/^\{(ex|m|term|go)\|/); if (!m) return E('bad_markup', p, 'неизвестный знак { ' + s.slice(i, i + 12)); br++; st.push(m[1]); i += m[0].length - 1; if (m[1] === 'term' || m[1] === 'go') { const rest = s.slice(i + 1), k = rest.indexOf('|'); if (k < 0) return E('bad_markup', p, '{' + m[1] + '|id}'); const id = rest.slice(0, k); if (m[1] === 'term' && !gloss[id]) W('unknown_term', p, id); i += k + 1; } continue; }
    if (c === '}') { if (!br) return E('bad_markup', p, 'лишняя }'); br--; st.pop(); continue; }
    const two = s.slice(i, i + 2);
    if (two === '**' || two === '//' || two === '__' || two === '^^') { if (st[st.length - 1] === two) st.pop(); else st.push(two); i++; }
  }
  if (st.length) E('bad_markup', p, 'не закрыто: ' + st[st.length - 1]);
}
const txt = (s, p) => { if (typeof s !== 'string' || !s.trim()) E('empty_text', p); else markup(s, p); };
const refs = [];
function block(x, p, depth) {
  switch (x.type) {
    case 'heading': if (![1, 2, 3].includes(x.level)) E('bad_level', p); txt(x.text, p + '.text'); break;
    case 'paragraph': txt(x.text, p + '.text'); break;
    case 'list': case 'examples': if (!x.items || !x.items.length) E('empty_list', p); else x.items.forEach((t, i) => txt(t, p + `.items[${i}]`)); break;
    case 'callout': if (depth) E('nested_callout', p); if (!x.blocks || !x.blocks.length) E('empty_callout', p); else x.blocks.forEach((y, i) => block(y, p + `.blocks[${i}]`, 1)); break;
    case 'table': {
      if (!x.rows || !x.rows.length) { E('empty_table', p); break; }
      // ширину строк не сверяем: rowspan соседних строк делает её неочевидной (точную проверку делает BookValidator в Deixis)
      x.rows.forEach((r, i) => r.forEach((c, j) => { const t = typeof c === 'string' ? c : c.text; if (t) markup(t, p + `.rows[${i}][${j}]`); }));
      break;
    }
    case 'steps': (x.items || []).forEach((t, i) => txt(t.text, p + `.items[${i}]`)); break;
    case 'columns': (x.cols || []).forEach((c, i) => (c.blocks || []).forEach((y, j) => block(y, p + `.cols[${i}].blocks[${j}]`, 1))); break;
    case 'exercise': case 'quiz': refs.push([x.type, x.ref, p]); break;
    case 'interactive': if (!x.name) E('empty_text', p + '.name'); break;
    case 'break': case 'image': break;
    default: W('unknown_block', p, String(x.type));
  }
}
const KINDS = new Set(['full', 'lite', 'deep', 'easy', 'fix']);
(b.chapters || []).forEach((c, ci) => {
  const cp = `chapters[${ci}]`;
  if (chapIds.has(c.id)) E('duplicate_id', cp); chapIds.add(c.id);
  if (!c.lessons || !c.lessons.length) E('no_lessons', cp);
  const ex = new Set((c.exercises || []).map(e => e.id)), qz = new Set((c.quizzes || []).map(q => q.id));
  (c.lessons || []).forEach((l, li) => {
    const lp = `${cp}.lessons[${li}]`;
    if (lessonIds.has(l.id)) E('duplicate_id', lp, l.id); lessonIds.add(l.id);
    if (!l.sections || !l.sections.length) E('no_sections', lp);
    (l.sections || []).forEach((s, si) => { if (!KINDS.has(s.kind)) E('bad_kind', `${lp}.sections[${si}]`, s.kind); if (!s.blocks || !s.blocks.length) E('empty_section', `${lp}.sections[${si}]`); (s.blocks || []).forEach((x, bi) => block(x, `${lp}.sections[${si}].blocks[${bi}]`, 0)); });
  });
  (c.exercises || []).forEach((e, i) => {
    const p = `${cp}.exercises[${i}]`;
    if (e.lesson && !(c.lessons || []).some(l => l.id === e.lesson)) E('missing_lesson', p, e.lesson);
    if (!e.items && !e.text) E('empty_exercise', p);
    if (!teacher && (e.key !== undefined || e.answers !== undefined)) E('answers_in_public_file', p);
  });
  (c.quizzes || []).forEach((q, i) => {
    const ids = new Set();
    (q.questions || []).forEach((x, j) => {
      const p = `${cp}.quizzes[${i}].questions[${j}]`;
      if (ids.has(x.id)) E('duplicate_id', p); ids.add(x.id);
      if (!x.text) E('empty_text', p);
      if (['single', 'multiple'].includes(x.type)) { const n = (x.options || []).length, ok = (x.options || []).filter(o => o.correct).length; if (n < 2 || n > 8) E('bad_option_count', p, n); if (!ok) E('no_correct', p); if (x.type === 'single' && ok > 1) E('many_correct', p); }
      if (x.type === 'input' && !(x.accepted && x.accepted.length && x.accepted.length <= 10)) E('bad_accepted', p);
    });
    if (!q.questions || !q.questions.length || q.questions.length > 200) E('bad_structure', `${cp}.quizzes[${i}]`, 'вопросов 1–200');
  });
  for (const [t, ref, p] of refs.splice(0)) if (!(t === 'exercise' ? ex : qz).has(ref)) E(t === 'exercise' ? 'missing_exercise' : 'missing_quiz', p, ref);
});
// ссылки {go|id|…}: на урок или главу; нет такого — предупреждение (глава может быть ещё не выпущена)
for (const m of raw.matchAll(/\{go\|([\w.-]+)\|/g)) if (!lessonIds.has(m[1]) && !chapIds.has(m[1])) W('unknown_ref', 'go', m[1]);
const sum = {}; warns.forEach(w => { const c = w.split(' ')[0]; sum[c] = (sum[c] || 0) + 1; });
console.log(`Книга «${b.title}»: глав ${chapIds.size}, уроков ${lessonIds.size}, ${(Buffer.byteLength(raw) / 1048576).toFixed(1)} МБ; ошибок ${errs.length}, предупреждений ${warns.length}` + (warns.length ? ' ' + JSON.stringify(sum) : ''));
errs.slice(0, 20).forEach(e => console.log('  ✗ ' + e));
process.exit(errs.length ? 1 : 0);

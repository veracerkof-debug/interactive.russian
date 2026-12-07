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
    if (c === '{') { const m = s.slice(i).match(/^\{(ex|m|m1|m2|m3|term|go)\|/); if (!m) return E('bad_markup', p, 'неизвестный знак { ' + s.slice(i, i + 12)); br++; st.push(m[1]); i += m[0].length - 1; if (m[1] === 'term' || m[1] === 'go') { const rest = s.slice(i + 1), k = rest.indexOf('|'); if (k < 0) return E('bad_markup', p, '{' + m[1] + '|id}'); const id = rest.slice(0, k); if (m[1] === 'term' && !gloss[id]) W('unknown_term', p, id); i += k + 1; } continue; }
    if (c === '}') { if (!br) return E('bad_markup', p, 'лишняя }'); br--; st.pop(); continue; }
    const two = s.slice(i, i + 2);
    if (two === '**' || two === '//' || two === '__' || two === '^^') { if (st[st.length - 1] === two) st.pop(); else st.push(two); i++; }
  }
  if (st.length) E('bad_markup', p, 'не закрыто: ' + st[st.length - 1]);
}
const txt = (s, p) => { if (typeof s !== 'string' || !s.trim()) E('empty_text', p); else markup(s, p); };
const plainLen = t => String(t).replace(/\{(?:ex|m\d?)\|/g, '').replace(/\}/g, '').replace(/\\(.)/g, '$1').length;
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
    case 'scheme': {
      // пределы и состав — как у BookValidator (scheme_too_big, empty_table, bad_level, bad_mode, no_fallback) + «ячейка ≤ 24 знака» из ТЗ п. 5.2
      if (!x.id || x.id.length > 64 || !/^[A-Za-z0-9_.-]+$/.test(x.id)) E('bad_id', p + '.id', x.id);
      const vs = x.variants || [];
      if (!vs.length) E('empty_table', p + '.variants'); if (vs.length > 12) E('scheme_too_big', p + '.variants', vs.length);
      if (new Set(vs.map(v => v.id)).size !== vs.length) E('duplicate_id', p + '.variants');
      if ((x.layers || []).length > 4) E('scheme_too_big', p + '.layers');
      (x.layers || []).forEach(l => { if (![1, 2, 3].includes(l.level ?? 1)) E('bad_level', p + '.layers'); });
      if (!['all', 'rows', 'cells'].includes(x.reveal || 'all')) E('bad_mode', p + '.reveal', x.reveal);
      if (!x.fallback || !x.fallback.length) W('no_fallback', p); else x.fallback.forEach((y, i) => block(y, p + `.fallback[${i}]`, depth));
      if (x.note) { markup(x.note, p + '.note'); if (plainLen(x.note) > 140) E('scheme_too_big', p + '.note', 'note > 140'); }
      vs.forEach((v, vi) => {
        const vp = p + `.variants[${vi}]`, rows = v.rows || [];
        if (!rows.length) E('empty_table', vp + '.rows'); if (rows.length > 10) E('scheme_too_big', vp + '.rows', rows.length);
        const cols = (v.head || []).length || Math.max(0, ...rows.map(r => r.reduce((s, c) => s + (c.colspan || 1), 0)));
        if (cols > 6) E('scheme_too_big', vp, 'столбцов ' + cols);
        (v.head || []).forEach((t, k) => { markup(t, vp + `.head[${k}]`); });
        rows.forEach((r, ri) => { if (r.reduce((s, c) => s + (typeof c === 'string' ? 1 : c.colspan || 1), 0) > cols) E('bad_table', vp + `.rows[${ri}]`); r.forEach((c, k) => { const t = typeof c === 'string' ? c : c.text; markup(t, vp + `.rows[${ri}][${k}]`); if (plainLen(t) > 24) E('scheme_too_big', vp + `.rows[${ri}][${k}]`, 'ячейка > 24'); }); });
      });
      break;
    }
    case 'drill': {
      if (!x.id || x.id.length > 64 || !/^[A-Za-z0-9_.-]+$/.test(x.id)) E('bad_id', p + '.id', x.id);
      const its = x.items || [];
      if (!its.length) E('empty_list', p + '.items'); if (its.length > 12) E('scheme_too_big', p + '.items', its.length);
      if (!x.fallback || !x.fallback.length) W('no_fallback', p); else x.fallback.forEach((y, i) => block(y, p + `.fallback[${i}]`, depth));
      its.forEach((it, k) => {
        const ip = p + `.items[${k}]`; txt(it.w, ip + '.w'); if (it.why) { markup(it.why, ip + '.why'); if (plainLen(it.why) > 200) E('scheme_too_big', ip + '.why', 'why > 200'); }
        if (!it.steps || !it.steps.length) E('empty_list', ip + '.steps'); else if (it.steps.length > 5) E('scheme_too_big', ip + '.steps', it.steps.length);
        (it.steps || []).forEach((st, j) => {
          const sp = ip + `.steps[${j}]`; txt(st.q, sp + '.q');
          const o = st.options || []; if (o.length < 2 || o.length > 5) E('bad_option_count', sp, o.length);
          if (!o.includes(st.answer)) E('no_answer', sp, st.answer);
          o.forEach(t => { markup(t, sp + '.options'); if (plainLen(t) > 40) E('scheme_too_big', sp + '.options', 'вариант > 40: ' + t.slice(0, 20)); });
        });
      });
      break;
    }
    case 'scheme': {
      const vs = x.variants || [];
      if (!vs.length || vs.length > 12 || (x.layers || []).length > 4) E('scheme_too_big', p, 'вариантов ' + vs.length);
      vs.forEach((v, i) => { if ((v.rows || []).length > 10 || (v.head || []).length > 6) E('scheme_too_big', p + `.variants[${i}]`, 'строк/столбцов'); (v.rows || []).forEach((r, j) => r.forEach((c, k) => { const t = typeof c === 'string' ? c : c.text; if (t) markup(t, p + `.variants[${i}].rows[${j}][${k}]`); })); });
      if (!(x.fallback && x.fallback.length)) W('no_fallback', p, x.id); else x.fallback.forEach((y, i) => block(y, p + `.fallback[${i}]`, 1));
      break;
    }
    case 'drill': {
      if (!x.items || !x.items.length || x.items.length > 12) E('scheme_too_big', p, 'примеров');
      (x.items || []).forEach((it, i) => { if ((it.steps || []).length > 5) E('scheme_too_big', p + `.items[${i}]`, 'шагов'); (it.steps || []).forEach((st, j) => { if (!(st.options || []).map(String).includes(String(st.answer))) E('no_answer', p + `.items[${i}].steps[${j}]`); if ((st.options || []).length < 2 || st.options.length > 5) E('bad_option_count', p + `.items[${i}].steps[${j}]`, (st.options || []).length); }); });
      if (!(x.fallback && x.fallback.length)) W('no_fallback', p, x.id); else x.fallback.forEach((y, i) => block(y, p + `.fallback[${i}]`, 1));
      break;
    }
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
    if (e.answers && e.items && e.answers.length !== e.items.length) E('answers_mismatch', p, `${e.answers.length} ответов на ${e.items.length} пунктов`);
    if (teacher && !e.answers && e.key === undefined) W('no_answers', p, e.id);
  });
  (c.quizzes || []).forEach((q, i) => {
    const ids = new Set();
    (q.questions || []).forEach((x, j) => {
      const p = `${cp}.quizzes[${i}].questions[${j}]`;
      if (ids.has(x.id)) E('duplicate_id', p); ids.add(x.id);
      if (!x.text) E('empty_text', p);
      if (['single', 'multiple'].includes(x.type)) { const n = (x.options || []).length, ok = (x.options || []).filter(o => o.correct).length; if (n < 2 || n > 8) E('bad_option_count', p, n); if (!ok) E('no_correct', p); if (x.type === 'single' && ok > 1) E('many_correct', p); }
      if (x.type === 'truefalse' && typeof x.answer !== 'boolean') E('no_answer', p);
      if (x.type === 'match') { const n = (x.pairs || []).length; if (n < 2 || n > 8) E('bad_pair_count', p, n); if (new Set((x.pairs || []).map(r => r.id)).size !== n || (x.pairs || []).some(r => !r.left || !r.right)) E('bad_pairs', p); if (new Set((x.pairs || []).map(r => r.right)).size !== n) W('dup_match_right', p); }
      if (x.type === 'fill') { const n = (String(x.text).match(/\{\{[^{}]+\}\}/g) || []).length; if (n < 1 || n > 8) E('bad_blanks', p, n); }
      if (x.type === 'order' && ((x.options || []).length < 2 || x.options.length > 8)) E('bad_option_count', p);
      if (!['single', 'multiple', 'truefalse', 'match', 'fill', 'order', 'input', 'poll', 'wordcloud'].includes(x.type)) E('unknown_type', p, x.type);
      if (String(x.text).length > 1000 || String(x.explanation || '').length > 2000) E('text_too_long', p);
      if (x.type === 'input' && !(x.accepted && x.accepted.length && x.accepted.length <= 10)) E('bad_accepted', p);
    });
    if ((q.questions || []).length > 40) E('set_over_40', `${cp}.quizzes[${i}]`, q.questions.length);
    if (!q.questions || !q.questions.length || q.questions.length > 200) E('bad_structure', `${cp}.quizzes[${i}]`, 'вопросов 1–200');
  });
  for (const [t, ref, p] of refs.splice(0)) if (!(t === 'exercise' ? ex : qz).has(ref)) E(t === 'exercise' ? 'missing_exercise' : 'missing_quiz', p, ref);
});
// ссылки {go|id|…}: на урок или главу; нет такого — предупреждение (глава может быть ещё не выпущена)
for (const m of raw.matchAll(/\{go\|([\w.-]+)\|/g)) if (!lessonIds.has(m[1]) && !chapIds.has(m[1])) W('unknown_ref', 'go', m[1]);
// цель ТЗ (п. 7): unknown_ref и unknown_term — 0; нарушение — ошибка выгрузки
const strict = warns.filter(w => /^(unknown_ref|unknown_term) /.test(w)); strict.slice(0, 20).forEach(w => errs.push(w));
if (!teacher && /"(?:answers|key)"\s*:/.test(raw.replace(/"(?:text|task|sample|explanation|w|why|q)":"(?:[^"\\]|\\.)*"/g, ''))) E('answers_in_public_file', 'file', 'в публичном файле встретилось поле answers/key');
const sum = {}; warns.forEach(w => { const c = w.split(' ')[0]; sum[c] = (sum[c] || 0) + 1; });
console.log(`Книга «${b.title}»: глав ${chapIds.size}, уроков ${lessonIds.size}, ${(Buffer.byteLength(raw) / 1048576).toFixed(1)} МБ; ошибок ${errs.length}, предупреждений ${warns.length}` + (warns.length ? ' ' + JSON.stringify(sum) : ''));
errs.slice(0, 20).forEach(e => console.log('  ✗ ' + e));
process.exit(errs.length ? 1 : 0);

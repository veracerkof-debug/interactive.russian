/*
 * Вопросы книги (тренажёр, тесты, повторение): банк и тесты главы -> наборы формата deixis-quiz.
 * Модуль подключается из textbook-export.js; правила размера — docs/book/TZ-EXPORT.md п. 4 (Deixis).
 */
'use strict';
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


// Наборы вопросов главы. ctx: { ch, adv, lessonOf(n) -> id урока|null, report }. Возвращает quizzes[] главы.
function buildQuizzes(ctx) {
  const { ch, adv, lessonOf, report } = ctx;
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
  return quizzes;
}
module.exports = { buildQuizzes, splitNumbered, htmlToText, plain, clip };

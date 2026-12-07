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
// Формат вопросов — как у уроков-викторин Deixis (docs/quiz/FORMAT.md). Размеры — docs/book/TZ-EXPORT.md п. 4.
const LIM = { text: 140, textMax: 1000, opt: 40, optMax: 300, expl: 200, explMax: 2000 };
const bump = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
// Режет по границе предложения: целые предложения, что умещаются в n; null — первое предложение уже длиннее n.
function cutSent(s, n) {
  if (s.length <= n) return s;
  const out = []; let len = 0;
  for (const p of s.split(/(?<=[.!?…»])\s+/)) { if (len + p.length + (len ? 1 : 0) > n) break; out.push(p); len += p.length + (len ? 1 : 0); }
  return out.length ? out.join(' ') : null;
}
// Нормализация и подсчёт границ; report.fit — счётчики «не влезло, оставлено как есть / урезано».
function fitText(s, report, field) {
  s = String(s || '').trim();
  const lim = field === 'expl' ? LIM.expl : LIM.text, max = field === 'expl' ? LIM.explMax : LIM.textMax;
  if (s.length <= lim) return s;
  const fit = report.fit = report.fit || {};
  const c = cutSent(s, lim);
  if (c && field === 'expl') { bump(fit, 'explanationDroppedSentences'); return c; }   // лишние предложения пояснения убраны целиком, счёт — в отчёте
  if (s.length <= max) { bump(fit, field === 'expl' ? 'explanationOver200' : 'textOver140'); return s; }
  bump(fit, field === 'expl' ? 'explanationCutAt2000' : 'textCutAt1000');
  return cutSent(s, max) || s.slice(0, max - 1) + '…';
}
const fitOpt = (t, report) => { t = String(t); if (t.length > LIM.optMax) { bump(report.fit = report.fit || {}, 'optionCutAt300'); return t.slice(0, LIM.optMax - 1) + '…'; } if (t.length > LIM.opt) bump(report.fit = report.fit || {}, 'optionOver40'); return t; };

// 2–5 вариантов: верные остаются всегда, остальные — первые по порядку.
function optionsOf(all, correct, cap) {
  const seen = new Set(), arr = [];
  for (const o of all) { const t = String(o); if (!seen.has(t)) { seen.add(t); arr.push(t); } }
  const fix = [...correct].map(String); for (const c of fix) if (!seen.has(c)) arr.unshift(c);
  if (arr.length <= cap) return arr;
  const keep = arr.filter(o => fix.includes(o)), rest = arr.filter(o => !fix.includes(o));
  return keep.concat(rest.slice(0, Math.max(0, cap - keep.length))).sort((a, b) => arr.indexOf(a) - arr.indexOf(b));
}
function Q(id, type, text, why, extra, report) {
  const q = { id, type, text: fitText(text, report, 'text'), ...extra };
  const e = fitText(why, report, 'expl'); if (e) q.explanation = e;
  bump(report.byType = report.byType || {}, type);
  return q;
}
function single(id, text, why, all, a, report) {
  const opts = optionsOf(all, [a], 5);
  if (opts.length < 2) { bump(report.skipped = report.skipped || {}, 'одного варианта (нет выбора)'); return null; }
  if (opts.length === 2) bump(report.fit = report.fit || {}, 'singleWith2Options');
  return Q(id, 'single', text, why, { options: opts.map((o, k) => ({ id: OPT_ID(k), text: fitOpt(o, report), ...(o === String(a) ? { correct: true } : {}) })) }, report);
}
const GAPW = /^(.*?)_(.*)$/s;
// Ранг сложности для порядка «от узнавания к применению».
const RANK = { truefalse: 0, single: 1, match: 2, multiple: 3, order: 3, fill: 4, input: 5 };

function fromBank(bank, prefix, report) {
  const byLesson = {};
  (bank || []).forEach((b, i) => {
    const it = Array.isArray(b) ? { w: b[0], a: b[1], why: b[2], l: b[3], opts: b[4] } : b;
    const opts = it.opts && it.opts.length ? it.opts : ['н', 'нн'];
    if (!it.w || !opts.map(String).includes(String(it.a))) { report.skippedBank++; return; }
    const id = prefix + (it.id || (i + 1)), w = String(it.w), a = String(it.a);
    const text = it.q ? String(it.q).replace(/[?:.\s]+$/, '') + ':\n' + w : w;
    const gaps = (w.match(/_/g) || []).length;
    let q = null;
    const mod = i % 4;
    if (opts.length === 2 && mod === 1) {   // «Верно ли…»: чередуем верное и неверное утверждение
      const claim = (i % 8 === 1) ? a : String(opts.find(o => String(o) !== a));
      const t = gaps === 1 ? `Верно ли: на месте пропуска пишется «${claim}»?\n${w}` : `Верно ли: «${w}» — ${claim}?`;
      q = Q(id, 'truefalse', t, it.why, { answer: claim === a }, report);
    } else if (gaps === 1 && a.length <= 4 && !/\s/.test(a) && mod === 3 && w.length <= 60) {   // применение: вписать самому
      q = Q(id, 'fill', w.replace('_', '{{' + a + '}}'), it.why, { scoring: 'all' }, report);
    }
    if (!q) q = single(id, text, it.why, opts, a, report);
    if (q) (byLesson[it.l || 0] = byLesson[it.l || 0] || []).push(q);
  });
  return byLesson;
}
function fromTests(tests, prefix, report) {
  const byLesson = {};   // l -> { slots: [[q,…],…] } — вопросы сгруппированы по слотам, чтобы набрать тест по одному из каждого
  const push = (l, si, q) => { const o = (byLesson[l || 0] = byLesson[l || 0] || []); (o[si] = o[si] || []).push(q); };
  const skip = r => bump(report.skipped = report.skipped || {}, r);
  (tests || []).forEach((s, si) => {
    const list = s.items || [];
    if (s.k === 'sort') {   // группы: пары «пример → группа» (match), по одному примеру на группу; лишнее — single
      const cats = s.cats || [], by = {};
      list.forEach(raw => { (by[raw[1]] = by[raw[1]] || []).push(raw); });
      const rounds = Math.max(0, ...Object.values(by).map(x => x.length));
      let n = 0;
      for (let r = 0; r < rounds; r++) {
        const pairs = cats.filter(c => by[c] && by[c][r]).map(c => by[c][r]);
        const id = prefix + (si + 1) + '_m' + (++n), tpl = s.q[(si + r) % s.q.length].replace(/\.$/, '');
        if (pairs.length >= 2 && pairs.length <= 8 && pairs.every(p => String(p[0]).length <= 60)) {
          push(s.l, si, Q(id, 'match', tpl + ':', 'Группы: ' + pairs.map(p => p[0] + ' — ' + p[1]).join('; '), { scoring: 'partial', pairs: pairs.map((p, j) => ({ id: 'p' + (j + 1), left: fitOpt(p[0], report), right: fitOpt(p[1], report) })) }, report));
        } else for (const p of pairs) { const q = single(prefix + (si + 1) + '_' + (++n), tpl + ':\n' + p[0], 'Группа: ' + p[1], cats, p[1], report); if (q) push(s.l, si, q); else skip('sort: нет вопроса'); }
      }
      return;
    }
    list.forEach((raw, k) => {
      const it = Array.isArray(raw) ? { w: raw[0], a: raw[1], why: raw[2] } : raw;
      const tpl = s.q[(si + k) % s.q.length], inl = tpl.includes('{w}');
      const w = it.w || '';
      const text = inl ? tpl.replace('{w}', w) : (w ? tpl + '\n' + w : tpl);
      const id = prefix + (si + 1) + '_' + (k + 1);
      let q = null;
      if (s.k === 'one') q = single(id, text, it.why || s.why, it.o || s.o || [], it.a, report);
      else if (s.k === 'many') {
        const ans = it.a || [], opts = optionsOf(it.o || s.o || [], ans, 6);
        if (opts.length >= 2 && ans.length) q = Q(id, 'multiple', text, it.why || s.why, { scoring: 'partial', options: opts.map((o, j) => ({ id: OPT_ID(j), text: fitOpt(o, report), ...(ans.map(String).includes(o) ? { correct: true } : {}) })) }, report);
      } else if (s.k === 'type') {
        const acc = (Array.isArray(it.a) ? it.a : [it.a]).filter(Boolean).map(String).slice(0, 10);
        if (acc.length) q = Q(id, 'input', text, it.why || s.why, { accepted: acc }, report);
      } else skip('тест вида «' + s.k + '»');
      if (q) push(s.l, si, q); else report.skippedTests++;
    });
  });
  return byLesson;
}

// Раздать вопросы по порциям: «веером», чтобы в каждой были и простые, и сложные; внутри порции — от узнавания к применению.
function portions(qs, max) {
  const k = Math.max(1, Math.ceil(qs.length / max)), parts = Array.from({ length: k }, () => []);
  qs.slice().sort((a, b) => RANK[a.type] - RANK[b.type]).forEach((q, i) => parts[i % k].push(q));
  return parts.map(p => p.sort((a, b) => RANK[a.type] - RANK[b.type]));
}
// Тест: по одному вопросу из каждого слота (8–12), лёгкие вперёд; остаток уходит в тренажёр.
function pickTest(slots) {
  const sl = slots.filter(Boolean).map(a => a.slice()), test = [];
  const target = Math.min(12, Math.max(8, Math.min(10, sl.length)));
  for (let round = 0; test.length < target; round++) {
    let any = false;
    for (const s of sl) { if (test.length >= target) break; const q = s[round]; if (q) { test.push(q); any = true; } }
    if (!any) break;
  }
  const used = new Set(test);
  return { test: test.sort((a, b) => RANK[a.type] - RANK[b.type]), rest: sl.flat().filter(q => !used.has(q)) };
}

// Наборы вопросов главы. ctx: { ch, adv, lessonOf(n) -> id урока|null, report }. Возвращает quizzes[] главы.
function buildQuizzes(ctx) {
  const { ch, adv, lessonOf, report } = ctx;
  const quizzes = [];
  const lessonTitle = n => { const l = ch.lessons[n - 1]; return l ? String(l.t).replace(/<[^>]+>/g, '') : null; };
  const emit = (by, tests, idp, advTag) => {
    const tag = advTag ? 'Углублённо — ' : '', ids = new Set([...Object.keys(by), ...Object.keys(tests)].map(Number)).add(0);
    const pools = {};
    for (const l of [...ids].filter(x => x > 0).sort((a, b) => a - b)) {
      const lid = lessonOf(l), lt = lessonTitle(l) || ('урок ' + l);
      const add = (id, title, qs) => { if (qs.length < 2) return; bump(report.sizeHist = report.sizeHist || {}, qs.length < 8 ? '<8' : qs.length <= 20 ? '8-20' : qs.length <= 40 ? '21-40' : '>40'); quizzes.push({ id, title: (tag + title).slice(0, 90), ...(lid ? { lesson: lid } : {}), questions: qs }); };
      const { test, rest } = pickTest(tests[l] || []);
      const pool = (by[l] || []).concat(rest);
      add(idp + 't' + l, 'Тест: ' + lt, test);
      const ps = portions(pool, 20);
      ps.forEach((p, i) => add(idp + l + (ps.length > 1 ? '_' + (i + 1) : ''), 'Тренажёр: ' + lt + (ps.length > 1 ? `, ${i + 1}/${ps.length}` : ''), p));
      pools[l] = pool.concat(test);
    }
    // Повторение главы: 20–30 вопросов из всех уроков; lesson не указывается
    const ls = Object.keys(pools).map(Number).sort((a, b) => a - b), total = ls.reduce((s, l) => s + pools[l].length, 0), extra = (by[0] || []);
    if (total + extra.length >= 20) {
      const want = Math.min(30, Math.max(20, ls.length * 3)), q = [];
      const per = ls.map(l => pools[l].slice().sort((x, y) => (x.id < y.id ? -1 : 1))), take = ls.map(() => 0);
      for (let guard = 0; q.length < want && guard < 400; guard++) { let any = false; for (let i = 0; i < per.length && q.length < want; i++) { const p = per[i], j = (take[i] * 3) % Math.max(1, p.length); if (take[i] < p.length) { q.push(p[j]); take[i]++; any = true; } } if (!any) break; }
      for (const x of extra) if (q.length < want) q.push(x);
      const seen = new Set(), uniq = q.filter(x => !seen.has(x.id) && seen.add(x.id));
      if (uniq.length >= 20 || uniq.length >= Math.min(20, total)) { bump(report.sizeHist = report.sizeHist || {}, uniq.length <= 20 ? '8-20' : '21-40'); quizzes.push({ id: idp + 'rev', title: tag + 'Повторение главы', questions: uniq.sort((a, b) => RANK[a.type] - RANK[b.type]) }); }
    }
  };
  const bankBy = fromBank(ch.bank, 'b', report), testBy = fromTests(ch.tests, 't', report);
  emit(bankBy, testBy, 'q', false);
  if (adv) emit(fromBank(adv.bank, 'ab', report), fromTests(adv.tests, 'at', report), 'qa', true);
  return quizzes;
}

// Блоки `exercise` и `quiz` в теории урока: упражнение — в середине (перед подзаголовком) и в конце, тренажёр и тест — в конце части full.
function linkLessons(lessons, exercises, quizzes, report) {
  for (const l of lessons) {
    const full = l.sections.find(s => s.kind === 'full'); if (!full) continue;
    const ex = exercises.filter(e => e.lesson === l.id).sort((a, b) => a.stars - b.stars || a.number - b.number);
    const qs = quizzes.filter(q => q.lesson === l.id && !/^Углублённо/.test(q.title));
    const tail = [];
    if (ex[0]) tail.push({ type: 'exercise', ref: ex[0].id });
    for (const q of qs.filter(q => /^Тренажёр/.test(q.title))) tail.push({ type: 'quiz', ref: q.id });
    const t = qs.find(q => /^Тест/.test(q.title)); if (t) tail.push({ type: 'quiz', ref: t.id });
    if (ex.length > 2) {   // середина: перед подзаголовком, ближайшим к половине текста
      const hs = full.blocks.map((b, i) => (b.type === 'heading' && b.level === 2 ? i : -1)).filter(i => i > 0);
      if (hs.length >= 2) { const mid = hs.reduce((b, i) => (Math.abs(i - full.blocks.length / 2) < Math.abs(b - full.blocks.length / 2) ? i : b)); const at = full.blocks[mid - 1] && full.blocks[mid - 1].type === 'break' ? mid - 1 : mid; full.blocks.splice(at, 0, { type: 'exercise', ref: ex[Math.floor(ex.length / 2)].id }); bump(report.linked = report.linked || {}, 'exerciseMid'); }
    }
    if (tail.length) { full.blocks.push({ type: 'break' }, ...tail); bump(report.linked = report.linked || {}, 'tailBlocks', tail.length); }
  }
}
module.exports = { buildQuizzes, linkLessons, splitNumbered, htmlToText, plain, clip };

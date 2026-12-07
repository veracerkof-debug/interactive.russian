/*
 * Отчёт приёмки книги (TZ-EXPORT п. 7) -> docs/book/REPORT.md. Все числа считаются по готовой книге; поля `report` (счётчики
 * помощников по вопросам) используются как есть, если они есть, иначе «—».
 */
'use strict';
const fs = require('fs');
const { violations, plain } = require('./limits.js');

const mb = n => (n / 1048576).toFixed(1) + ' МБ';
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
const list = (a, n = 40) => a.length ? a.slice(0, n).map(x => '- `' + x + '`').join('\n') + (a.length > n ? `\n- … и ещё ${a.length - n}` : '') : '_нет_';

function write(file, { book, stats, report, rev, built, bytes, gzBytes, sha256, teacher }) {
  const { v, per, slides } = violations(book);
  const walkBlocks = (fn) => { for (const c of book.chapters) for (const l of c.lessons) for (const s of l.sections) { const go = (bl) => bl.forEach(b => { fn(b, l, s); if (b.blocks) go(b.blocks); (b.cols || []).forEach(k => go(k.blocks || [])); }); go(s.blocks); } };
  const kinds = {}; let imgBytes = 0;
  walkBlocks(b => { kinds[b.type] = (kinds[b.type] || 0) + 1; });
  for (const a of Object.values(book.assets || {})) imgBytes += (a.data || '').length;
  // наборы вопросов
  const sizes = [], types = {}; let over40 = 0, qn = 0;
  const bigSets = [];
  for (const c of book.chapters) for (const q of c.quizzes || []) {
    sizes.push(q.questions.length); qn += q.questions.length;
    if (q.questions.length > 40) { over40++; bigSets.push(`${c.id}/${q.id} — ${q.questions.length}`); }
    for (const x of q.questions) types[x.type] = (types[x.type] || 0) + 1;
  }
  const inRange = sizes.filter(n => n >= 8 && n <= 20).length;
  const sk = (report && report.skipped) ? Object.entries(report.skipped).map(([k, n]) => `${k}: ${n}`).join('; ') : '';
  const dash = x => (x === undefined || x === null ? '—' : x);
  // схемы
  const labsTop = Object.entries(stats.labs).sort((a, b) => b[1] - a[1]);
  const left = labsTop.filter(([name]) => true);
  const interactiveLeft = kinds.interactive || 0;
  const interTop = {};
  walkBlocks(b => { if (b.type === 'interactive') interTop[b.name] = (interTop[b.name] || 0) + 1; });
  const top = Object.entries(interTop).sort((a, b) => b[1] - a[1]).slice(0, 20);
  let noFallback = 0;
  walkBlocks(b => { if ((b.type === 'scheme' || b.type === 'drill') && !(b.fallback && b.fallback.length)) noFallback++; });

  const md = `# Отчёт приёмки книги для Deixis

Сформирован \`tools/book/report.js\` при сборке (перезаписывается). Мерки — \`docs/book/TZ-EXPORT.md\` (п. 2–3, 7); оценка слайдов — собственная
(\`tools/book/limits.js\`, откалибрована по настоящему \`BookPaginator\`: на выгрузке 5.12.2026 он давал 16:9 медиана 10, максимум 20; оценка — 10 и 21).

| | |
|---|---|
| Версия (\`rev\`) | \`${rev}\` |
| Собрано (UTC) | ${built} |
| Файл | ${teacher ? 'с ответами (учитель)' : 'публичный, без ответов'} |
| Размер | ${mb(bytes)} (${bytes} байт); gzip — ${gzBytes ? mb(gzBytes) : '—'}; картинки — ${mb(imgBytes)} (${bytes ? (100 * imgBytes / bytes).toFixed(1) : 0} %); цель ≤ 60 МБ |
| sha256 | \`${sha256}\` |
| Глав / уроков / блоков | ${report.chapters} / ${report.lessons} / ${report.blocks} (\`break\`: ${report.breaks}) |
| Упражнений в тетрадь | ${report.exercises} + углублённых ${report.advExercises} |

## Слайды (оценка)

| | 16:9 | 9:16 |
|---|---|---|
| Медиана слайдов на урок | ${slides.wideMedian} | ${slides.tallMedian} |
| Максимум | ${slides.wideMax} | ${slides.tallMax} |
| Уроков > 20 / > 36 | ${slides.wideOver20} | ${slides.tallOver36} |

Уроки > 20 слайдов (16:9):
${list(v.slidesWide)}

Уроки > 36 слайдов (9:16):
${list(v.slidesTall)}

## Нарушения мягких мерок (п. 3)

Абзацы > 450 знаков (${v.para.length}):
${list(v.para)}

Списки > 10 пунктов (${v.list.length}):
${list(v.list)}

Примеры > 12 строк (${v.examples.length}):
${list(v.examples)}

Шаги > 8 (${v.steps.length}):
${list(v.steps)}

Врезки > 500 знаков (${v.callout.length}) — запись «урок [часть] #блок знаков»:
${list(v.callout)}

Таблицы с ячейкой > 60 знаков (${v.cell.length}) — запись «урок [часть] #блок наибольшая ячейка»:
${list(v.cell, 30)}

Отрезки между \`break\` > 900 знаков (не рвём: кроме разрывов, которых ждёт ТЗ, лишние сделали бы уроки > 20 слайдов; длинные отрезки программа делит сама) (${v.slide.length}) — «урок [часть] #с–по знаков»:
${list(v.slide, 30)}

## Наборы вопросов

| | |
|---|---|
| Наборов / вопросов | ${sizes.length} / ${qn} (в отчёте выгрузки: ${dash(report.quizzes)} / ${dash(report.questions)}) |
| Размер набора: медиана / максимум | ${med(sizes)} / ${Math.max(0, ...sizes)} |
| В диапазоне 8–20 | ${inRange} из ${sizes.length} |
| Наборов > 40 | ${over40} |
| Типы | ${Object.entries(types).map(([k, n]) => k + ' ' + n).join(', ') || '—'} |
| Пропущено (банк / тесты) | ${dash(report.skippedBank)} / ${dash(report.skippedTests)}${sk ? '; причины: ' + sk : ''} |

${bigSets.length ? 'Наборы > 40:\n' + list(bigSets, 20) : ''}

## Схемы (п. 5)

| Вид блока | Число |
|---|---|
| \`scheme\` | ${kinds.scheme || 0} |
| \`drill\` | ${kinds.drill || 0} |
| \`image\` | ${kinds.image || 0} |
| \`interactive\` (без вида) | ${interactiveLeft} |
| \`scheme\`/\`drill\` без \`fallback\` | ${noFallback} |

Всего схем в учебнике: ${Object.keys(stats.labs).length} разных, ${Object.values(stats.labs).reduce((a, b) => a + b, 0)} вхождений.

Топ-20 оставшихся \`interactive\`:
${top.length ? top.map(([n, k]) => `- \`${n}\` — ${k}`).join('\\n') : '_нет_'}
`;
  fs.mkdirSync(require('path').dirname(file), { recursive: true });
  fs.writeFileSync(file, md);
}
module.exports = { write };

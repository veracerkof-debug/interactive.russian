/*
 * Схемы учебника (`{{lab:имя}}`, src/chapters/*/labs.js) -> блоки книги `scheme` (таблица, которой учитель управляет с телефона)
 * и `drill` (упражнение у доски по шагам). Формат — docs/book/FORMAT.md, ТЗ — docs/book/TZ-EXPORT.md п. 5.
 * convert(name, ctx) возвращает блок или null (тогда в книге остаётся `interactive` с именем).
 */
'use strict';
function convert(name, ctx) { return null; }
module.exports = { convert };

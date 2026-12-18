# Ядро «Natija» (`natija-core.js`)

Чистый JS без DOM, зависимостей и сети: журнал оценок, настройки школы, расчёты, импорт/экспорт CSV, аудит, хранилище. Не привязано к экранам — подключается в любом сервисе. Данные в примерах вымышленные.

## Подключение

```html
<script src="core/natija-core.js"></script>   <!-- в браузере: window.Natija; в Node: const Natija = require('./natija-core.js') -->
<script>
const store = Natija.createStore({adapter: Natija.adapters.localStorage('мой-ключ')});
store.add('subjects', {name: 'Русский язык'}, 'admin');                      // последний аргумент — кто делает (попадёт в аудит)
const g = store.add('groups', {name: '8 «Б»', studentIds: [], days: [1,3,5]}, 'admin');
const p = store.add('people', {name: 'Мадина Тургунова', roles: [{role: 'student', groupId: g.id}]}, 'admin');
store.update('groups', g.id, {studentIds: [p.id]}, 'admin');
const w = store.add('works', {groupId: g.id, subjectId: store.list('subjects')[0].id, date: '2026-09-10', type: 'ответ', title: 'Приставки'}, 'teacher1');
store.setGrade(w.id, p.id, 5, 'teacher1');                                    // правка попадает в журнал аудита
const avg = Natija.calc.average(store.state, p.id, {quarter: 1});              // взвешенное среднее по настройкам
console.log(Natija.calc.finalGrade(avg, store.settings().scale));              // итог четверти → 5
store.rollback(store.history()[0].id, 'director');                             // откатить последнюю правку
</script>
```

## Сущности (`state`)
У каждой: `id`, `org` (организация), `deletedAt` (`null` или время мягкого удаления). Списки — `store.list(kind, org, includeDeleted)`.

| Коллекция | Поля |
|---|---|
| `orgs` | `name` |
| `people` | `name`, `roles:[{role, groupId?, childIds?}]` — несколько ролей у одного человека; роли: `student parent teacher homeroom deputy director admin` (`Natija.ROLES`) |
| `groups` | `name`, `grade`, `teacherId`, `days` (1–6), `studentIds` — класс или группа |
| `subjects` | `name` |
| `works` | `groupId`, `subjectId`, `date`, `type` (вес типа — в настройках), `title` |
| `grades` | `workId`, `studentId`, `value` (число по шкале или `'н'`); пустая оценка не хранится |
| `attendance` | `groupId`, `studentId`, `date`, `status`: `present absent late excused` |

Плюс `state.settings[org]`, `state.audit[]`.

## Настройки как данные
`store.settings(org)` — значения по умолчанию + изменения организации. Меняются `store.setSetting(org, ключ, значение, actor)` (с записью в аудит и откатом):
`scale {min,max,pass,absent}` (2–5 по умолчанию; 1–10 — сменой чисел), `weights {тип: вес}` (по умолчанию 1 — простое среднее), `quarters`, `breaks` (каникулы), `holidays`, `attention` (пороги списка внимания), `effort {hw, attendance}` (доли «старания»).

## Функции
- Хранилище: `createStore({adapter, now})` → `state`, `add`, `update`, `remove` (мягко), `restore`, `list`, `find`, `setGrade(workId, studentId, value|null, actor)`, `setSetting`, `history({kind, entityId, org, actor})`, `rollback(auditId, actor)`, `subscribe(fn)`.
- Аудит: запись `{id, at, actor, org, kind, entityId, action: create|update|delete|restore|rollback, before, after}`; откат сам пишется в аудит; повторно откатить правку нельзя.
- Расчёты `Natija.calc`: `mean`, `weightedMean(items, weights)`, `finalGrade(avg, scale)`, `gradeItems`, `average`, `quarterFinal`, `attendanceShare`, `effort`, `attention(entries, settings)` (список внимания), `rank`, `ratingByAverage`, `ratingByEffort`, `growth`, `f1` (формат «4,8»).
- Календарь `Natija.date`: `quarterOf`, `isHoliday`, `lessonDates`, `addDays`, `normDate`.
- CSV `Natija.csv`: `parseCSV`, `toCSV` (BOM, `;`, CRLF — открывается в Excel), `importClassList(text)` (колонки «ФИО», «Класс») и `applyClassImport(store, result, actor)`, `importGrades(text, state)` (колонки «Ученик, Предмет, Дата, Балл, Тип»; дата `ГГГГ-ММ-ДД` или `ДД.ММ.ГГГГ`) и `applyGradesImport(store, result, actor)`, `kundalikRows(state, groupId, quarter)`, `reportCard(state, studentId, quarter)` (табель — структура данных, печать позже). Разбор ничего не пишет: возвращает `{…, errors:[{line, text}]}` — применяйте после показа ошибок.

## Контракт адаптера хранилища
```
{ load() → state | null,           // синхронно; null — данных ещё нет
  save(state),                      // вызывается после каждой правки
  subscribe?(cb) → отписка }        // cb(state) при внешнем изменении (например, другая вкладка)
```
Готовые: `Natija.adapters.memory(initial)`, `Natija.adapters.localStorage(key, {storage})` (формат `{v:1, s:состояние}`; недоступное хранилище не ломает работу). `http` — заготовка (см. комментарий в коде): `GET/PUT {base}/state`, ревизии, `409` при конфликте, SSE `{base}/events`; сетевых запросов в самом ядре нет.

Тесты: `node tools/test/kabinet-core.js`.

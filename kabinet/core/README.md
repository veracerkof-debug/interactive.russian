# Ядро «Natija» (`natija-core.js`)

Чистый JS без DOM, зависимостей и сети: журнал оценок, настройки школы, расчёты, импорт/экспорт CSV, аудит, хранилище. Не привязано к экранам — подключается в любом сервисе. Данные в примерах вымышленные.

## Файлы ядра
`natija-core.js` — основа (учёба, настройки, аудит, CSV, адаптеры). Модули подключаются **после** него и добавляют `Natija.<имя>` и свои настройки по умолчанию (`Natija.registerDefaults`): `crm.js` → `Natija.crm`, `schedule.js` → `Natija.schedule`, `attendance.js` → `Natija.attendance`, `access.js` → `Natija.access`, `notify.js` → `Natija.notify`. В Node: `const N=require('./natija-core.js'); require('./crm.js'); …` (модули дополняют тот же объект `N`).

## Отключаемые модули (по умолчанию ВСЕ выключены)
Кабинет — личный инструмент одного учителя; остальное включается флагами в настройках: `funnel` (воронка лидов и стадии), `billing` (абонементы, платежи, долги), `access` (права по ролям), `notify` (очередь уведомлений), `multiorg` (несколько школ/групп, масштабы). `Natija.modules.set(store,'billing',true,actor)` / `store.setSetting('main','modules',{…})`, проверка — `Natija.modules.enabled(state,org,'billing')`. Сейчас флаги влияют так: `access` выключен → `access.can(…, state)` разрешает всё; `notify` выключен → `notify.scan` ничего не ставит в очередь; остальные — на уровне интерфейса (сами функции CRM работают всегда). Данные и функции модулей остаются в ядре и покрыты тестами.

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
| `people` | `name`, `roles:[{role, groupId?, childIds?}]` — несколько ролей у одного человека; роли: `student parent teacher homeroom deputy director admin owner` (`Natija.ROLES`) |
| `groups` | `name`, `grade`, `teacherId`, `days` (1–6), `studentIds` — класс или группа |
| `subjects` | `name` |
| `works` | `groupId`, `subjectId`, `date`, `type` (вес типа — в настройках), `title` |
| `grades` | `workId`, `studentId`, `value` (число по шкале или `'н'`); пустая оценка не хранится |
| `attendance` | `groupId`, `studentId`, `date`, `status`: `present absent late excused` |

Плюс `state.settings[org]`, `state.audit[]`. Коллекции модулей (те же правила: `org`, `deletedAt`, аудит):

| Коллекция | Поля |
|---|---|
| `contacts` (CRM) | `type` person/org, `name`, `phone`, `email`, `telegram`, `source`, `stage`, `tags[]`, `cls`, `fields{}` (пользовательские поля из настроек), `links[{type:'parent_of'\|'works_at', to}]`, `personId` (ученик — частный случай контакта), `owner` |
| `deals` | `contactId`, `title`, `amount`, `currency`, `from`, `to`, `status` open/active/closed/cancelled |
| `payments` | `dealId`, `contactId`, `date`, `amount`, `method` |
| `tasks` | `contactId?`, `title`, `due`, `assignee`, `status` open/done/cancelled |
| `events` (лента контакта) | `contactId`, `type` call/message/meeting/note/lesson/payment/stage/task/created, `at`, `text`, `actor` |
| `slots` / `lessons` | слот недели (`groupId`, `dow` 0–6, `start`, `end`, `teacherId`, `room`) / занятие на дату (+ `slotId`, `status` planned/held/cancelled, `movedFrom`) |
| `notifications` | `ruleId`, `recipientId`, `channel`, `lang`, `text`, `status` queued/sent/failed/cancelled, `simulated` |
| `attendance` | (как выше) + `lessonId`, `eventId` |

## Настройки как данные
`store.settings(org)` — значения по умолчанию + изменения организации. Меняются `store.setSetting(org, ключ, значение, actor)` (с записью в аудит и откатом):
`scale {min,max,pass,absent}` (2–5 по умолчанию; 1–10 — сменой чисел), `weights {тип: вес}` (по умолчанию 1 — простое среднее), `quarters`, `breaks` (каникулы), `holidays`, `attention` (пороги списка внимания), `effort {hw, attendance}` (доли «старания»).

## Функции
- Хранилище: `createStore({adapter, now})` → `state`, `add`, `update`, `remove` (мягко), `restore`, `list`, `find`, `setGrade(workId, studentId, value|null, actor)`, `setSetting`, `history({kind, entityId, org, actor})`, `rollback(auditId, actor)`, `subscribe(fn)`.
- Аудит: запись `{id, at, actor, org, kind, entityId, action: create|update|delete|restore|rollback, before, after}`; откат сам пишется в аудит; повторно откатить правку нельзя.
- Расчёты `Natija.calc`: `mean`, `weightedMean(items, weights)`, `finalGrade(avg, scale)`, `gradeItems`, `average`, `quarterFinal`, `attendanceShare`, `effort`, `attention(entries, settings)` (список внимания), `rank`, `ratingByAverage`, `ratingByEffort`, `growth`, `f1` (формат «4,8»).
- Календарь `Natija.date`: `quarterOf`, `isHoliday`, `lessonDates`, `addDays`, `normDate`.
- CSV `Natija.csv`: `parseCSV`, `toCSV` (BOM, `;`, CRLF — открывается в Excel), `importClassList(text)` (колонки «ФИО», «Класс») и `applyClassImport(store, result, actor)`, `importGrades(text, state)` (колонки «Ученик, Предмет, Дата, Балл, Тип»; дата `ГГГГ-ММ-ДД` или `ДД.ММ.ГГГГ`) и `applyGradesImport(store, result, actor)`, `kundalikRows(state, groupId, quarter)`, `reportCard(state, studentId, quarter)` (табель — структура данных, печать позже). Разбор ничего не пишет: возвращает `{…, errors:[{line, text}]}` — применяйте после показа ошибок.

## CRM (`crm.js`)
`addContact`, `updateContact`, `setStage` (пишет событие «смена стадии»), `addTag/removeTag`, `addLink/removeLink` (родитель—ребёнок, «работает в»), `parentsOf/childrenOf/employerOf/membersOf`, `ensureStudentContact(store, personId)` / `contactForPerson` (ученик → контакт); `logEvent`, `feed(state, contactId)` (лента, новые сверху), `lastContact`; сделки/платежи: `addDeal`, `setDealStatus`, `addPayment` (пишет событие), `dealBalance`, `debt(state, contactId, asOf)` (сделки active/closed, начавшиеся не позже даты, минус платежи), `debtors`; задачи: `addTask`, `setTaskStatus`, `doneTask`, `tasks(state, org, {assignee,status,date,contactId})`, `overdue`; поиск: `search(state, org, {q,type,stage,notStage,tags,tagsAny,source,cls,debt,noContactDays,hasOverdue,fields}, today)`, `segment`, `runSegment` (сохранённые сегменты — в настройках), `whoToCall` (нет контакта N дней / просроченные задачи / долг), `funnel`; настройки: `setPipeline` (стадии меняются; нельзя убрать стадию, где есть контакты), `setCustomFields`, `setCrmSetting`; `exportRows` (для CSV).

## Расписание и посещаемость (`schedule.js`, `attendance.js`)
`schedule.addSlot` (конфликты: учитель/кабинет/группа заняты → ошибка с `err.conflicts`; `{force:true}` — вопреки), `generateLessons(store, slotId, from, to)` (без праздников и дублей), `addLesson`, `cancelLesson`, `moveLesson` (конфликты, праздники, `movedFrom`; пишет событие в ленту учеников), `timetable`. `attendance.mark(store, {lessonId|groupId+date, studentId, status}, actor, {feed})` (повторная отметка заменяет; пишет/обновляет событие «занятие» в ленте контакта), `markLesson`, `stats` (`pct`: опоздавшие посетили, «по уважительной» вне знаменателя — настройка `attendanceRules`), `groupReport`, `missStreak`, `unmarked`.

## Права (`access.js`) и уведомления (`notify.js`)
`settings.access` — таблица «роль × сущность × чтение/правка/удаление» (`'all'`, `'own'` или `false`), роли `owner admin director deputy teacher homeroom parent student`; `access.can(user, action, entity, record, state)`, `filter`, `sections`, `matrix`, `setAccess`. Свои записи: родитель — своих детей, ученик — себя, учитель — свои группы; финансы (`deals`, `payments`) — только владелец/администратор. `notify`: шаблоны ru/uz и правила в `settings.notify` (оценка ≤ порога, пропуск, долг, напоминание о занятии, срок задачи), `render`, `preview`, `scan(store, today)` (в очередь, без дублей), `dispatch` (каналы-заглушки telegram/sms/email/push: ничего не отправляют, `simulated:true`), `cancel`, `retry`, `queue`.

## Пример (учебный контакт, оплата, пропуск)
```js
const N=require('./natija-core.js');['crm','schedule','attendance'].forEach(m=>require('./'+m+'.js'));
const store=N.createStore({adapter:N.adapters.memory()});
const g=store.add('groups',{name:'Группа Б',teacherId:'me',studentIds:[]},'me');
const p=store.add('people',{name:'Мадина',roles:[{role:'student',groupId:g.id}]},'me');store.update('groups',g.id,{studentIds:[p.id]},'me');
const c=N.crm.ensureStudentContact(store,p.id,'me');                         // ученик → контакт (стадия «ученик»)
const slot=N.schedule.addSlot(store,{groupId:g.id,dow:1,start:'09:00',end:'10:00',room:'1'},'me');
const {created}=N.schedule.generateLessons(store,slot.id,'2026-12-07','2026-12-21','me');
N.attendance.mark(store,{lessonId:created[0].id,studentId:p.id,status:'absent'},'me');   // → событие в ленте контакта
N.crm.addTask(store,{contactId:c.id,title:'Позвонить маме',due:'2026-12-09',assignee:'me'},'me');
console.log(N.crm.feed(store.state,c.id).map(e=>e.text),N.crm.whoToCall(store.state,'main','2026-12-20').length);
```

## Резервная копия, сброс, миграция
`Natija.backup`: `toJSON(store, extra)` — всё состояние одним JSON `{app:'natija', format:1, at, state, extra}` (`extra` — любые данные оболочки, ядро их не читает); `parse(text)` — проверка файла без изменений → `{ok, state, extra, at, counts}` или `{ok:false, error}` (не JSON, чужой файл, неизвестная версия, повреждён раздел, запись без `id`); `apply(store, text, actor)` — заменить состояние копией (старое пропадает) и записать в аудит (`settings main/lastImport`); мусор не применяется. `Natija.migrate(state)` — приводит старую форму состояния к текущей (недостающие коллекции, счётчик `seq`, версия), идемпотентна, вызывается при создании хранилища и в `store.replace`. `store.reset()` — пустое состояние (адаптеру уходит оно же).

## Демо «Natija» на `store` (волна 3)
Демо `kabinet/app.js` больше не держит данные в своём формате: ученики, группы, работы и оценки по русскому языку, занятия, посещаемость, задачи, заметки, платежи, настройки школы — в `store`, он сохраняется в localStorage под ключом **`natija-store-v1`** (формат адаптера `{v:1,s}`). Ключ **`natija-demo-v1`** остался за видом экранов (`S`: роль, вкладка, язык, флаги модулей, напоминание о копии); при первом запуске новой версии правки оценок прежнего формата (`S.ed`, `S.addW`) переносятся в `store` с записью в аудит (`actor:'migration'`). Начальные данные строит `buildSeed` из seed-генератора (числа демо неизменны: Мадина Тургунова 4,8→3,8, Азиз Расулов 3,3→3,9, оценки ≈ 23/43/28/5 %), один раз, без записи в аудит. Правка оценки в «Журнале» — `store.setGrade(…,'me')` (аудит, откат кнопкой «Откатить»); оценка 2 вызывает `notify.scan` (если модуль включён). Масштабы «Центр» и «Школа» (модуль `multiorg`) и прочие предметы кроме русского — демонстрационные: живут в памяти/`S.ed`, не в `store`.
Оболочка: `kabinet/manifest.webmanifest`, `kabinet/sw.js` (кэш `natija-shell-v1`, «сначала кэш, фоном обновляем»; при изменении файлов оболочки менять `VERSION`), `kabinet/icons/`; строки интерфейса — `kabinet/i18n.js` (ru и uz, кириллица).

## Контракт адаптера хранилища
```
{ load() → state | null,           // синхронно; null — данных ещё нет
  save(state),                      // вызывается после каждой правки
  subscribe?(cb) → отписка }        // cb(state) при внешнем изменении (например, другая вкладка)
```
Готовые: `Natija.adapters.memory(initial)`, `Natija.adapters.localStorage(key, {storage})` (формат `{v:1, s:состояние}`; недоступное хранилище не ломает работу). `http` — заготовка (см. комментарий в коде): `GET/PUT {base}/state`, ревизии, `409` при конфликте, SSE `{base}/events`; сетевых запросов в самом ядре нет.

Тесты: `node tools/test/kabinet-core.js` (основа и числа демо), `node tools/test/kabinet-crm.js` (CRM, расписание, посещаемость, права, уведомления, флаги модулей), `node tools/test/kabinet.js` (демо в браузере по http: сохранение и аудит, язык, service worker и офлайн, копия файлом, 360/768/1280 px; нужен playwright).

## Задания по ссылке (`kabinet/zadanie/`, решение 66)
Это не коллекции `store` ядра, а отдельное хранилище `zstore.js` (`window.ZS`): ключ `natija-zad-v1` (задания учителя и принятые коды результатов), `natija-zad-run-<код>-<имя>` (попытка ученика на его устройстве). В базе Supabase те же сущности — таблицы `groups`, `students` (имя, группа), `assignments` (код, название, глава, уроки, шаги, правила, срок, группа, `created_by`), `attempts` (задание, ученик, начало/конец, баллы, `answers`, `violations`, `steps`, `time_ms`, статус), `events` (журнал); схема и права — `kabinet/supabase/`. Описание правил и античита — `kabinet/zadanie/README.md`.

## Статистика заданий и состав групп (`kabinet/stats/`, окно 2)
Не часть ядра учёбы, но написано так же: чистые модули без привязки к экранам.
- `stats/stats.js` → `Natija.stats` (работает и в Node): `prep(ds)`, `overview(D,группа)`, `studentCard`, `studentList`, `assignmentCard` (разбор по вопросам: доля верных по «шаблону» вопроса — урок + номер в банке теста, частые неверные ответы), `weakMap` (ученик × глава/урок), `violationLog`, `csv` (BOM, `;`), `summaryText` (без имён детей). Вход `ds`: `{today, groups:[{name,students}], assignments, attempts}`; попытки — как отправляет страница ученика. Старые попытки без полей `l`, `sl`, `q` в `answers` не ломают расчёты (у них нет разбора по вопросам).
- `stats/roster.js` → `NatijaRoster`: состав групп Б и Ц в **отдельном** хранилище ядра (`natija-roster-v1`): аудит, мягкое удаление (`remove`/`restore`), `addMany` (список из буфера), `rename`, `move`, `merge`. Хранится только имя и группа.
- `stats/demo.js` → `NatijaDemo.build({students,today})`: вымышленные результаты 20 учеников и 6 заданий, детерминированно.
- `stats/ui.js`: экраны «Статистика» и «Состав»; подключается после `app.js` через `window.NATAPP`.
- База: `ZS.teacher.listAssignments/listResults/questionStats/listGroups/upsertStudent/renameStudent/moveStudent/deleteStudent/pushRoster` — RPC из `supabase/rls.sql` (проверены на настоящем PostgreSQL 16 со стабами `auth.jwt()`).
- Тесты: `tools/test/kabinet-stats.js` (чистые функции), `tools/test/kabinet-e2e.js` (сквозной).

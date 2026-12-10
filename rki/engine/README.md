# Движок уроков РКИ

Общий движок курса «Интерактивный Русский (как иностранный)»: вкладки (Теория · Словарь · Тренажёр · Упражнения · Тест), языки uz/en/ru, лестница метаязыка Л0–Л4, подсказки, ключи, мини-клавиатура, иллюстрации, сохранение прогресса. **Урок — только данные и свои генераторы**: движок в урок не копируется.

Без сборки: статичные файлы, публикуются копированием папки `rki/` (`.github/workflows/pages.yml`: `cp -r rki _site/rki`).

## Структура

```
rki/
  index.html            оглавление курса (список уроков, выбор языка, «Предисловие» при PREFACE)
  preface.js            слот «Предисловие» (var PREFACE=null;)
  engine/engine.js      движок (подключается одной строкой)
  engine/engine.css     общие стили
  lessons/index.js      реестр уроков для оглавления (window.RKI_COURSE)
  lessons/<id>/         один урок (id вида a1-1-1)
    index.html          тонкая страница: <title>, объявление LESSON, подключение скриптов
    meta-l0.js          настройки движка для урока (ударения, ins, special, хуки словаря)
    data-vocab.js       словарь: LESSON.vocab.{sits,words,core,sitN}
    data-lesson.js      диалоги, ситуации, тексты, образцы, ovr, gn, sample, LL
    ex-*.js             упражнения: RKI.add("exercises",[…])
    theory.js           теория: LESSON.theory=function(E){…return html}  (или массив блоков)
    gen.js              свои генераторы тренажёра и теста: RKI.gen(function(E){…})
    lesson.css          (необязательно) стили, нужные только этому уроку
  img/index.json, img/<урок>/*.svg   иллюстрации (описание и alt на трёх языках)
  fonts/                шрифты
```

`index.html` урока (образец — `lessons/a1-0-1/index.html`):

```html
<script>
var LESSON={ id:"a1-1-1", storageKey:"rki-…", title:{ru,uz,en}, sub:{…}, crumb:{…}, foot:{…},
  links:[{href,uz,en,ru}], scenes:["klass","semya"] };
</script>
<script src="../../engine/engine.js"></script>   <!-- движок: стили, язык, предисловие подключаются сами -->
<script src="meta-l0.js"></script> … data, ex, theory, gen …
```

Скрипты урока подключаются **после** движка (он создаёт `RKI.add`, `RKI.gen`, `LESSON.vocab`). Движок запускается сам после загрузки страницы.

**Ключ состояния `storageKey` не менять** — иначе у учеников пропадёт прогресс. Язык хранится общим ключом `rki-lang`.

## Поля LESSON

Обязательные: `id`, `storageKey`, `title{ru,uz,en}`, `vocab.words`, `vocab.sits`, `exercises` (через `RKI.add`), `theory`.
Желательные: `sub`, `crumb`, `foot`, `links`, `LL`, `scenes`, генераторы (`RKI.gen`).

| Поле | Что это |
|---|---|
| `id`, `storageKey`, `title`, `sub`, `crumb`, `foot`, `links` | шапка, хлебная крошка, подвал, ссылки на соседние уроки (`{href,uz,en,ru}`) |
| `LL` | ступень лестницы метаязыка 0–4 (см. ниже) |
| `vocab.words` | `[ru (' — ударение), uz, en, признак, ситуация, …]`; индекс ситуации — в `vocab.sits` (названия по-русски); пояснения урока — `vocab.sitN=[[uz…],[en…]]` |
| `vocab.core` | основные слова (список ru-форм; показываются первыми) |
| `vocab.*` хуки | `sitOf, newPer, extraTag, coreFirst, tags, card(w,E), example, search` — необязательно |
| `theory` | функция `(E)=>html` или массив блоков (см. ниже) |
| `exercises` | список упражнений: `RKI.add("exercises",[{n,st,g,task,tu,te,obr,items,key,…}])`; `n` постоянный, не переиспользовать |
| `gn`, `ovr`, `sample` | названия групп упражнений, переопределения ключей, образцы |
| `special`, `exIntro(E,ctx)` | свои режимы упражнений и вводные |
| `stress`, `cats`, `optTr`, `optN`, `ins`, `keyRu` | ударения в тексте, категории, показ вариантов, вставки, шрифт ключей |
| `keyboard` | `{letters:[…]}` — мини-клавиатура из букв урока под полем ввода |
| `trainer`, `test` | можно задать прямо в LESSON; обычно их возвращает `RKI.gen` |
| `scenes` | иллюстрации урока (см. ниже) |

Состав и формат — смотреть на двух готовых уроках (`lessons/a1-0-1`, `lessons/a1-1-1`).

## Теория

Функция `(E)=>html` — полная свобода, или массив блоков (`LESSON.theory=[…]`): `{h1|h2|h3:{ru,uz,en}}`, `{p}`, `{hint}`, `{goal,title}`, `{note,title}`, `{card:{title,lines:[[ru,uz,en]]}}`, `{dialog:[[кто,ru,uz,en]]}`, `{table:{head,rows}}`, `{words:"core"|true}`, `{img:"ключ",riddle}`, `{check}`, `{next}`, `{html}`.

Внутри функции: `E.MT(ru,uz,en)` — текст по языку; `E.BT` (то же для заголовков/кнопок), `E.inl`, `E.HD(тег,класс,ru,uz,en)`, `E.fmt/E.fmtN` (русский текст со знаком ударения), `E.img(ключ)`, `E.preface()`.

## Лестница языков Л1–Л4

Правила — `docs/plans/rki-printsipy.md`, §0. В данных: `LESSON.LL = 0…4`. Метаязык (инструкции, пояснения) пишется через `E.MT(ru,uz,en)` / `I(uz,en,ru)` / `inl(ru,uz,en)`:
- `LL=0` (Л0): только родной язык (uz или en);
- `LL>=1`: перед родным текстом ставится русская строка (команда), родной остаётся;
- старшие ступени — русский впереди, родной по нажатию (`trF`, `yh`, `opH`).
Русский язык интерфейса (`ru`) показывает русскую строку.

## Как написать генератор

Файл `gen.js` регистрирует фабрику; движок вызывает её один раз, передав помощники `E`:

```js
RKI.gen(function(E){
  const {S,P,Y,esc,shuffle,WORDS,shR,pkR,mkO,rng,sample}=E;
  const buildTR=(E,seed)=>{ /* список вопросов тренажёра */ };
  const buildTE=(E,seed)=>{ /* список вопросов теста */ };
  return {
    trainer:{modes:[…],mixN:20,mixAll:false,build:buildTR /*,mix,resolve*/},
    test:{shuffle:true,modes:[{id:"lesson",label,build:buildTE}]},
    debug:{…}               // необязательно: попадёт в window.__rki
  };
});
```

Типы вопросов (поле `t`): `choice` (`o` варианты, `a` индекс верного или `a:null` + `right`), `many` (`a` — индексы), `order` (`w` слова, `a` верная строка; `pl`, `join`, `end`), `type` (`a` — допустимые ответы; `ns` — без подстановки ударений), `sort` (`items:[[слово,категория]]`). Вопрос, строящийся при показе (язык может смениться), задают `qf:()=>({…})`; свои типы урока — `trainer.resolve(q,E)`.
Вопросы бывают двух форматов: `q` + `qu/qe/qm` (по языкам) и `q` строкой/массивом с `I(uz,en,ru)`.
Помощники `E`: `S` (состояние), `P(слово)`, `shuffle`, `rng(seed)`, `shR/pkR/mkO(r,варианты,верный)` (случайный выбор и варианты с одним верным), `sample`, `findW/idxW`, `WORDS`, `SITS`, `Y/I/MT/BT`, `esc`, `plain`, `norm`, `cyr`, `hasLat`.
**Перед сдачей — 1000 прогонов** (`window.__rki.buildTR()`, `__rki.buildTE(режим)`): нет дублей вариантов, верный индекс в пределах, ровно один верный ответ.

## Иллюстрации

Файл — `img/<id-урока>/<ключ>.svg`, описание — запись в `img/index.json` (`file`, `alt:{uz,en,ru}`). В LESSON: `scenes:["klass","semya"]` (ключи) или `scenes:{ключ:"img/путь.svg"}`. В теории: `E.img("klass")` или блок `{img:"klass"}`. Движок вставляет `<img loading=lazy width=800 height=520>` и подставляет `alt` из `index.json` на текущем языке (запасной — en).
**Картинка-загадка** (alt выдал бы ответ задания): `E.img("ключ",{riddle:true})` — тогда `alt=""`.
**Тёмная тема:** цвета SVG меняются через `prefers-color-scheme` внутри самого SVG; в `<img>` тема следует за **системой**, а не за переключателем сайта (`data-theme`). Ограничение известно; обходной путь — оставлять картинки на нейтральном фоне.

## Новый урок: порядок

1. Скопировать `lessons/a1-1-1/` в `lessons/<id>/`, убрать лишнее.
2. Править `index.html`: `id`, `storageKey` (новый, уникальный), `title`, `sub`, `crumb`, `foot`, `links`, `scenes`.
3. Словарь — `data-vocab.js`; диалоги и тексты — `data-lesson.js`; `LL` по лестнице.
4. Упражнения — `ex-*.js` (`RKI.add`), новые номера `n`.
5. Теория — `theory.js` (функция или блоки).
6. Генераторы — `gen.js` (`RKI.gen`).
7. Картинки — в `img/<id>/` и `img/index.json`.
8. Добавить урок в `lessons/index.js` (одна запись).
9. Проверить: Playwright 390 и 1280 px, три языка, светлая/тёмная, нет ошибок в консоли, нет горизонтальной прокрутки; 1000 прогонов генераторов.
10. Три проверки (составитель, ученик, учитель-неноситель) — по `docs/plans/rki-printsipy.md`, §9.

# tools/illustr — собственная векторная графика для РКИ

Картинки рисует код (Python → SVG), стиль «бумажный»: тёплая палитра сайта, тонкие тёмные контуры, мягкие формы. Чужая графика не используется.

## Запуск
```bash
python3 tools/illustr/build.py            # все уроки → rki/img/<урок>/*.svg + rki/img/index.json
python3 tools/illustr/build.py a1-0-1     # один урок
python3 tools/illustr/check.py --shots    # проверки + скриншоты 360 px (светлая/тёмная) в /tmp/illustr-shots (нужен node + playwright)
python3 tools/illustr/demo.py             # лист предметов и людей → /tmp/illustr-demo.svg
```
Результат собирается повторяемо: SVG детерминированы.

## Файлы
- `kit.py` — палитра (`color(name, светлая, тёмная)`), примитивы `ln ell circ rect shadow shade hl line tx`, `put(fn, x, y, w)` (поставить предмет из бокса 100×100), `svg_file()` (сборка файла: `<title>`, `<desc>`, CSS-переменные, `@media (prefers-color-scheme: dark)`).
- `people.py` — `person(x, y, h, …)`; `qmark()` — знак вопроса контуром (путь, не текст).
- `props.py` — ≈ 55 предметов: класс, дом, город, животные, еда, вывески (`skates comet atom cocoa salmon`).
- `scenes_<урок>.py` — сцены урока; список `SCENES` (id, функция, title/desc на английском для `<title>/<desc>`, `scene{place, roles, props, mood}`, `alt{uz,en,ru}`).
- `build.py`, `check.py`, `shot.js`, `demo.py`.

## API человека
`person(x, y, h=200, age, skin, hair, style, beard, mustache, glasses, top, bottom, outfit, hat, hatc, pose, arms, expr, flip, holdL, holdR, deco)`
- `x, y` — точка между ступнями на полу; `h` — рост в пикселях сцены.
- `age`: `child | teen | adult | elder` (другие пропорции головы, плеч, длина рук).
- `skin`: 1–5 (светлая → тёмная); `hair`: `h_black h_brown h_chest h_blond h_red h_gray h_white`.
- `style`: `short long bob bun pony curly gray bald`; `beard='h_white'`, `mustache=True`, `glasses=True`.
- `outfit`: `None` (кофта+брюки: `top`, `bottom`), `dress` (платье цвета `top`), `atlas` (платье из атласа-икат), `chapan` (полосатый халат с поясом). `hat`: `doppi` (тюбетейка), `scarf` (платок цвета `hatc`), `cap`.
- `pose`: `stand | walk | sit` (сидя — ниже на 24 ед.; стул/диван рисуется сценой).
- `arms=(левая, правая)` (слева/справа на экране): `down wave point pointup hold table up hip chest out lap`.
- `expr`: `smile neutral surprise question sad open`.
- `holdL/holdR` — SVG в координатах кисти; `deco` — SVG поверх фигуры (в локальных координатах: плечи y≈−142, таз y≈−76, голова y≈−172; так сделаны бейджи).
Готовые: `teacher_f`, `teacher_m`.

## Предметы и сцены
`put(P.cat, x, y, ширина)` — предмет в боксе 100×100, толщина линии пересчитывается сама. Цвет — только имя из `PAL` (kit.py); новое имя: `color('name', '#светлый', '#тёмный')` (без тёмного — автоматически затемняется).
Надписи: `tx(текст, x, y, размер, цвет, подложка)` — подложка нужна проверке контраста.

## Темы
Внутри SVG: `:root` с переменными и `@media (prefers-color-scheme: dark)`. В `<img>` картинка следует системной теме устройства, а не ручному переключателю сайта (`data-theme`); если нужно именно по переключателю — вставлять SVG инлайном и добавить правило `:root[data-theme="dark"]{…}` (значения те же, `kit.PAL`).

## Подключение к урокам
```html
<img src="img/a1-1-1/semya.svg" width="800" height="520" alt="" loading="lazy" style="max-width:100%;height:auto">
```
`alt` подставлять из `img/index.json` по языку интерфейса (`images[i].alt.uz|en|ru`); при переключении языка менять `img.alt`. Для картинок-«загадок» (A1-1.1) alt не выдаёт ответ задания — если нужно, использовать `alt=""` и текст задания рядом.

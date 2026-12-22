# Переделка всего учебника по решениям 65–66 (с 17.12.2026)

Слово владельца 17.12.2026: «поставь в очередь сначала переделку всего учебника исходя из новых правил и нового курса». Образец — глава «Звуки и буквы» (PR #223). Каждая партия — своя ветка и черновой PR в `claude/zvuki-korotkie`; в `main` — только после слова владельца «сливай».

Задание агенту на главу — `brief.md`; счёт по урокам и уровням — `node tools/test/levels-count.js . <глава>`.

| № | Главы | Ветка | Итог (проще/обычный/углублённо) |
|---|---|---|---|
| 1 | slog, udar, proizn | claude/peredelka-01-fonetika | slog 51→93/60/57; udar 53→90/63/51; proizn 58→87/61/52 |
| 2 | leks, omon, fraz | claude/peredelka-02-leksika | сделана 17.12; проверена автоматикой 22.12 (check-chapter «Ошибок нет») |
| 3 | sostav, slovoobr, koren, soglas, pristavki | | |
| 4 | sush, pril, chisl, mest | | |
| 5 | glag, prichastie, narech | | |
| 6 | deeprich, sluzh, mezhdom | | |
| 7 | shipyashie, znaki, nn | | |
| 8 | ne, slitno, propisn | | |
| 9 | slovosoch, prostoe, glavn | | |
| 10 | vtor, odnosost, odnor | | |
| 11 | obos, obos2, vvod | | |
| 12 | slozhnoe, ssp, spp, spp2 | | |
| 13 | bsp, raznye, rech, znakisvod | | |
| 14 | tekst, tipy, stili | | |
| 15 | vyraz, normy, leknorm | | |

## Партия 1 — заметки
- Сняты номера: slog 36 (понятие «стык морфем» раньше темы); proizn 11, 26, 43, 58, 74 (две нормы или научная транскрипция). Отметки «выполнено» у этих номеров пропадут.
- Исправлены старые ключи: udar «со́рвал», убраны слова с двумя ударениями; proizn 301 [разгаво́р], 304 «праздник»; slog «грусть» (4 согласных), 306 «вол-ны» заменено.
- Выше нормы: slog урок 5 «Углублённо» 11, udar урок 5 обычный 12 и «Углублённо» 10.
- Проверки: check-chapter «Ошибок нет» во всех трёх, gsync согласован, build ок. Браузерные тесты не запускались (нет Playwright).

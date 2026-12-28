# Резервные копии кабинета — в закрытый репозиторий GitHub

Решение владельца 23.12.2026: копии хранятся в его закрытом репозитории (переименован из tandem.personal.data) `veracerkof-debug/electronniy.jurnal`, в отдельной ветке `kabinet-backup` (раньше планировался Google Диск — отменено). Другие ветки и файлы этого репозитория сценарий не трогает.

- **Еженедельно** (воскресенье, 02:41 по Самарканду): `weekly.sql.gz.gpg`, новая копия заменяет старую.
- **Ежемесячно** (2-го числа, 03:11): `monthly/ГГГГ-ММ.sql.gz.gpg`, хранятся 12 последних.
- Ветка `kabinet-backup` — всегда один коммит, он перезаписывается при каждом запуске, поэтому история не растёт.
- Копия — все таблицы кабинета (`public`), сжата и зашифрована пароль-фразой владельца (gpg, AES-256). Без фразы её не прочитать.
- Если репозиторий вдруг станет открытым, сценарий копию не положит и запуск упадёт с понятной ошибкой.
- Другой репозиторий — переменная `BACKUP_REPO` (Settings → Secrets and variables → Actions → Variables).
- Сценарий: `.github/workflows/kabinet-backup.yml` → `tools/kabinet/backup.sh`.

## Что сделать владельцу (один раз, ~5 минут, с компьютера)
Секреты никому не пересылать, в том числе Claude.

1. **Репозиторий закрытый.** github.com/veracerkof-debug/electronniy.jurnal → Settings → внизу Danger Zone: должно быть «This repository is currently private». Если открытый — Change visibility → Private.
2. **Адрес базы.** supabase.com → проект `kabinet` → Project Settings → Database → Reset database password (новый пароль сохраните у себя). Затем кнопка **Connect** вверху → «Session pooler» → скопируйте строку `postgresql://…` и вместо `[YOUR-PASSWORD]` вставьте этот пароль.
3. **Токен.** github.com → аватар → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token: имя `kabinet-backup`, срок — 1 год, Repository access → Only select repositories → `electronniy.jurnal`, Permissions → Contents → **Read and write**. Скопируйте токен.
4. **Три секрета.** github.com/veracerkof-debug/interactive.russian → Settings → Secrets and variables → Actions → New repository secret:
   - `BACKUP_DB_URL` — строка из шага 2;
   - `BACKUP_PASSPHRASE` — длинная фраза, придумайте и сохраните у себя (без неё копию не открыть никогда);
   - `BACKUP_REPO_TOKEN` — токен из шага 3.
5. **Проверка.** interactive.russian → Actions → «Кабинет — резервные копии» → Run workflow → Run. Через 2–3 минуты в `electronniy.jurnal` появится ветка `kabinet-backup` с файлом `weekly.sql.gz.gpg`. Ежемесячную можно проверить так же, выбрав `monthly`.

Через год токен истечёт: GitHub пришлёт письмо, нужно сделать новый и заменить секрет `BACKUP_REPO_TOKEN`.

## Как восстановить
```
git clone -b kabinet-backup https://github.com/veracerkof-debug/electronniy.jurnal kopii
gpg -d kopii/weekly.sql.gz.gpg | gunzip > kabinet.sql      # спросит пароль-фразу
psql "<адрес базы>" -f kabinet.sql                          # в пустую базу; сначала — разговор с Claude
```

## Ежедневная проверка
`.github/workflows/kabinet-health.yml` раз в сутки (06:17 по Самарканду) обращается к базе (`health_check`, `supabase/10_health.sql`): база не засыпает, проблемы (база больше 400 МБ из 500, 20+ ошибок за сутки) пишутся в журнал ошибок. Заодно сценарий заново включает расписание обоих сценариев, чтобы GitHub не отключил их через 60 дней без изменений в репозитории. Письма пока не отправляются: ждёт решения владельца.

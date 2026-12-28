#!/usr/bin/env bash
# Резервная копия базы кабинета → шифрование → закрытый репозиторий GitHub (по умолчанию veracerkof-debug/electronniy.jurnal),
# в отдельную ветку kabinet-backup; другие ветки и файлы этого репозитория не трогаются.
# Запускается из .github/workflows/kabinet-backup.yml. Секреты приходят через переменные окружения и нигде не печатаются.
# Ветка kabinet-backup состоит из ОДНОГО коммита: при каждом запуске он собирается заново и перезаписывает прежний,
# поэтому история не растёт (старые копии GitHub со временем удаляет сам).
#   weekly.sql.gz.gpg          — еженедельная, новая заменяет старую
#   monthly/YYYY-MM.sql.gz.gpg — ежемесячные, хранятся 12 последних
set -euo pipefail
for v in DB_URL PASSPHRASE REPO_TOKEN; do
  if [ -z "${!v:-}" ]; then echo "Резервные копии ещё не настроены (нет секрета BACKUP_$v). См. kabinet/uchitel/BACKUP.md"; exit 0; fi
done
REPO=${BACKUP_REPO:-veracerkof-debug/electronniy.jurnal}
BR=kabinet-backup
KIND=${KIND:-weekly}
[ "$KIND" = weekly ] || [ "$KIND" = monthly ] || { echo "KIND должен быть weekly или monthly"; exit 1; }

# pg_dump той же версии, что база (PostgreSQL 17)
sudo install -d /usr/share/postgresql-common/pgdg
sudo curl -fsSo /usr/share/postgresql-common/pgdg/apt.postgresql.org.asc https://www.postgresql.org/media/keys/ACCC4CF8.asc
echo "deb [signed-by=/usr/share/postgresql-common/pgdg/apt.postgresql.org.asc] https://apt.postgresql.org/pub/repos/apt $(lsb_release -cs)-pgdg main" | sudo tee /etc/apt/sources.list.d/pgdg.list >/dev/null
sudo apt-get -qq update >/dev/null && sudo apt-get -qq install -y postgresql-client-17 >/dev/null

W=$(mktemp -d); trap 'rm -rf "$W"' EXIT
/usr/lib/postgresql/17/bin/pg_dump "$DB_URL" --schema=public --no-owner --no-privileges --format=plain 2>"$W/err" | gzip -9 > "$W/dump.sql.gz" || { echo "pg_dump не сработал:"; sed 's/postgres\(ql\)\?:\/\/[^ ]*/[адрес скрыт]/g' "$W/err" | head -5; exit 1; }
[ "$(gzip -dc "$W/dump.sql.gz" | head -c 100000 | grep -c 'CREATE TABLE')" -gt 5 ] || { echo "Копия подозрительно маленькая"; exit 1; }
printf '%s' "$PASSPHRASE" | gpg --batch --yes --pinentry-mode loopback --passphrase-fd 0 --symmetric --cipher-algo AES256 -o "$W/dump.sql.gz.gpg" "$W/dump.sql.gz"
echo "Копия готова: $(du -h "$W/dump.sql.gz.gpg" | cut -f1)"

# забрать текущие копии из ветки kabinet-backup (если ветки ещё нет — начать с пустой)
REPO_TOKEN=$(printf '%s' "$REPO_TOKEN" | tr -d '[:space:]')
echo "::add-mask::$REPO_TOKEN"
# копии кладутся ТОЛЬКО в закрытый репозиторий
HC=$(curl -sS -o "$W/repo.json" -w '%{http_code}' -H "Authorization: Bearer $(printf '%s' "$REPO_TOKEN" | tr -d '[:space:]')" -H "Accept: application/vnd.github+json" "https://api.github.com/repos/$REPO" || true)
if [ "$HC" != 200 ]; then
  echo "Нет доступа к репозиторию $REPO (ответ GitHub $HC: $(jq -r '.message // empty' "$W/repo.json" 2>/dev/null))."
  case "$HC" in 401) echo "Токен не принят: он неверный, просрочен или скопирован не целиком.";; 404) echo "Токену не виден этот репозиторий: в токене не выбран $REPO или имя репозитория другое.";; 403) echo "Токену не хватает прав: нужен доступ Contents — Read and write.";; esac
  exit 1
fi
PRIV=$(jq -r .private "$W/repo.json")
[ "$PRIV" = true ] || { echo "Репозиторий $REPO открытый — копию туда не кладу. Сделайте его закрытым (Settings → Danger Zone → Change visibility)."; exit 1; }
R="$W/repo"; mkdir -p "$R"
git -C "$R" init -q -b "$BR"
# токен — через заголовок, а не в адресе; чужие настройки git (checkout) не подмешиваются
B64=$(printf 'x-access-token:%s' "$REPO_TOKEN" | base64 -w0); echo "::add-mask::$B64"
G() { GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1 git -C "$R" -c credential.helper= -c http.extraHeader="Authorization: Basic $B64" "$@"; }
RU="https://github.com/${REPO}.git"
if ! G ls-remote "$RU" >"$W/ls" 2>"$W/gerr"; then echo "git не получил доступ к $REPO:"; sed "s/$B64/[скрыто]/g" "$W/gerr" | head -5; exit 1; fi
if grep -q "refs/heads/$BR$" "$W/ls"; then G fetch -q --depth 1 "$RU" "$BR" && G checkout -q FETCH_HEAD -- . ; fi

if [ "$KIND" = weekly ]; then
  NAME=weekly.sql.gz.gpg; cp "$W/dump.sql.gz.gpg" "$R/$NAME"
else
  mkdir -p "$R/monthly"; NAME="monthly/$(date -u +%Y-%m).sql.gz.gpg"; cp "$W/dump.sql.gz.gpg" "$R/$NAME"
  ls "$R/monthly" | sort -r | tail -n +13 | while read -r f; do rm -f "$R/monthly/$f"; echo "Удалена старая ежемесячная копия $f"; done
fi
cat > "$R/README.md" <<'MD'
# Резервные копии кабинета учителя

Зашифрованные копии базы (gpg, AES-256). Без пароль-фразы владельца их не прочитать.
Как восстановить — kabinet/uchitel/BACKUP.md в репозитории interactive.russian.
Репозиторий должен оставаться ЗАКРЫТЫМ.
MD

# один коммит без истории → перезаписать только ветку kabinet-backup
G checkout -q --orphan fresh
G add -A
G -c user.name="kabinet-backup" -c user.email="kabinet-backup@users.noreply.github.com" commit -q -m "Копии на $(date -u +%Y-%m-%d)"
G push -q --force "$RU" "fresh:refs/heads/$BR" 2>"$W/gerr" || { echo "Не удалось отправить копию в $REPO:"; sed "s/$B64/[скрыто]/g" "$W/gerr" | head -5; exit 1; }
echo "Готово: $NAME → $REPO, ветка $BR"

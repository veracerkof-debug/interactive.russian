#!/bin/sh
# Бот кабинета целиком, без сети: настоящая схема на временной местной базе, поддельный Telegram, выдуманные ученики. bash tools/test/kabinet-tg.sh
cd "$(dirname "$0")/../.."; node tools/tg_sborka.js --check || exit 1
[ -f kabinet/tg/spravka.json ] || { node tools/kabinet_zadaniya.js >/dev/null && node tools/kabinet_spravka.js >/dev/null; }
. tools/test/kabinet-tg-baza.sh; trap tgstop EXIT; node tools/test/kabinet-tg.mjs "$@"

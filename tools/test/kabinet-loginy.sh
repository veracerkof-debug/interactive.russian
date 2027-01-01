#!/bin/sh
# Проверка базы входа (или личных заданий: … lichnye) на временной местной PostgreSQL (16+): схема из kabinet/uchitel/supabase, выдуманные ученики. В настоящую базу не ходит.
set -e
cd "$(dirname "$0")/../.."
B=${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin | tail -1)}; D=$(mktemp -d); U=""; [ "$(id -u)" = 0 ] && { chown postgres "$D"; U="su postgres -c"; }
run() { if [ -n "$U" ]; then su postgres -c "$1"; else sh -c "$1"; fi; }
trap 'run "$B/pg_ctl -D $D/d -m immediate stop" >/dev/null 2>&1; rm -rf "$D"' EXIT
run "$B/initdb -D $D/d -U postgres -A trust" >/dev/null; run "$B/pg_ctl -D $D/d -o '-p 5498 -k $D -h \"\"' -l $D/log -w start" >/dev/null
P="psql -h $D -p 5498 -U postgres -v ON_ERROR_STOP=1 -q"
$P >/dev/null <<'SQL'
create role anon; create role authenticated; create role service_role;
create schema auth; create schema extensions; create extension pgcrypto schema extensions;
create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('t.uid',true),'')::uuid $$;
grant usage on schema auth, extensions, public to anon, authenticated;
alter default privileges in schema public grant execute on functions to anon, authenticated;
SQL
for f in kabinet/uchitel/supabase/0*.sql kabinet/uchitel/supabase/1[0-3]*.sql; do $P -f "$f" >/dev/null 2>&1 || { echo "не встал $f"; exit 1; }; done
$P -t -f tools/test/kabinet-${1:-loginy}.sql 2>&1 | grep -o 'ok: .*\|ОШИБКА.*\|ERROR.*\|время.*' | tee "$D/out"
! grep -q 'ОШИБКА\|ERROR' "$D/out" && grep -q 'за одно время' "$D/out" && echo "${1:-loginy}: всё в порядке"

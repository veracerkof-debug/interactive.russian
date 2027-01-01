#!/bin/sh
# Поднять временную местную базу с кабинетом и ботом: . tools/test/kabinet-tg-baza.sh → $TGDB (папка сокета), порт 5497. В настоящую базу не ходит.
B=${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin | tail -1)}; TGDB=$(mktemp -d); U=""; [ "$(id -u)" = 0 ] && { chown postgres "$TGDB"; U=1; }
run() { if [ -n "$U" ]; then su postgres -c "$1"; else sh -c "$1"; fi; }
run "$B/initdb -D $TGDB/d -U postgres -A trust" >/dev/null; run "$B/pg_ctl -D $TGDB/d -o '-p ${TGPORT:-5497} -k $TGDB -h \"\"' -l $TGDB/log -w start" >/dev/null
P="psql -h $TGDB -p ${TGPORT:-5497} -U postgres -v ON_ERROR_STOP=1 -q"
$P >/dev/null <<'SQL'
create role anon; create role authenticated; create role service_role bypassrls;
create schema auth; create schema extensions; create extension pgcrypto schema extensions;
create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('t.uid',true),'')::uuid $$;
grant usage on schema auth, extensions, public to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
SQL
for f in kabinet/uchitel/supabase/0*.sql kabinet/uchitel/supabase/1*.sql kabinet/uchitel/supabase/20_telegram.sql; do $P -f "$f" >"$TGDB/out" 2>&1 || { echo "не встал $f"; cat "$TGDB/out"; exit 1; }; done
export TGDB; tgstop() { run "$B/pg_ctl -D $TGDB/d -m immediate stop" >/dev/null 2>&1; rm -rf "$TGDB"; }

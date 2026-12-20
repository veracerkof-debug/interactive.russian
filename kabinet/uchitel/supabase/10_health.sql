-- Кабинет учителя: ежедневная проверка базы (вызывает .github/workflows/kabinet-health.yml).
-- Заодно не даёт бесплатному проекту Supabase «уснуть». Без входа функция отвечает только 'ok' или 'problems';
-- подробности — в health_runs (видит администратор) и в errors (source = 'health'). Не чаще раза в 20 часов.
create table public.health_runs (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  db_bytes bigint, errors_24h int, teachers int, students int, problems jsonb not null default '[]');
alter table public.health_runs enable row level security;
create policy health_read on public.health_runs for select to authenticated using ((select public.is_admin()));

create or replace function public.health_check() returns text
language plpgsql security definer set search_path = public as $$
declare sz bigint; e24 int; p jsonb := '[]';
begin
  if exists (select 1 from public.health_runs where at > now() - interval '20 hours') then return 'ok'; end if;
  sz := pg_database_size(current_database());
  select count(*) into e24 from public.errors where at > now() - interval '1 day' and source <> 'health';
  if sz > 400 * 1024 * 1024 then p := p || jsonb_build_array('База занимает ' || pg_size_pretty(sz) || ' из 500 МБ бесплатного тарифа'); end if;
  if e24 >= 20 then p := p || jsonb_build_array('За сутки ' || e24 || ' ошибок'); end if;
  insert into public.health_runs (db_bytes, errors_24h, teachers, students, problems)
  values (sz, e24, (select count(*) from public.teachers), (select count(*) from public.students), p);
  if jsonb_array_length(p) > 0 then
    insert into public.errors (source, message, detail)
    values ('health', 'Ежедневная проверка: ' || (select string_agg(x, '; ') from jsonb_array_elements_text(p) x), jsonb_build_object('db_bytes', sz, 'errors_24h', e24));
    return 'problems';
  end if;
  return 'ok';
end $$;
revoke all on function public.health_check() from public;
grant execute on function public.health_check() to anon, authenticated;

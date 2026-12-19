-- «Natija»: права доступа (Row Level Security). Выполнить ВТОРЫМ, после schema.sql.
-- Ученик (браузер с публичным anon-ключом) НЕ читает таблицы напрямую вообще. Он может только вызвать пять функций:
--   get_assignment(code) — прочитать одно задание по коду;  group_students(name) — список имён группы;
--   attempt_used(code, name) — была ли уже попытка;       sync_run(json) — записать/дополнить свою попытку и события.
-- Читает и правит всё только учитель: пользователь Supabase Auth, чей e-mail занесён в таблицу teachers.

alter table public.teachers    enable row level security;
alter table public.groups      enable row level security;
alter table public.students    enable row level security;
alter table public.assignments enable row level security;
alter table public.attempts    enable row level security;
alter table public.events      enable row level security;

create or replace function public.is_teacher() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.teachers t where lower(t.email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

do $$ declare t text; begin
  foreach t in array array['teachers','groups','students','assignments','attempts','events'] loop
    execute format('drop policy if exists teacher_all on public.%I', t);
    execute format('create policy teacher_all on public.%I for all to authenticated using (public.is_teacher()) with check (public.is_teacher())', t);
  end loop;
end $$;

-- ───────── функции для учеников (anon) ─────────
create or replace function public.get_assignment(c text) returns jsonb
language sql stable security definer set search_path = public as $$
  select to_jsonb(a) - 'created_by' from public.assignments a where a.code = c;
$$;

create or replace function public.group_students(gname text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(s.name order by s.name), '[]'::jsonb)
  from public.students s join public.groups g on g.id = s.group_id where g.name = gname;
$$;

create or replace function public.attempt_used(c text, n text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.attempts
  where assignment_code = c and lower(student_name) = lower(n) and status in ('test','done','aborted','ended_by_rule');
$$;

-- p = {attempt:{id, code, name, status, score, max, grade, time_ms, answers, violations, steps, started_at, finished_at}, events:[{type,q,data,at}]}
-- Законченный тест (done / aborted / ended_by_rule) потом не перезаписывается.
create or replace function public.sync_run(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare a jsonb := p -> 'attempt'; cur text; e jsonb;
begin
  if a is null or coalesce(a ->> 'id','') = '' or length(a ->> 'id') > 64 then raise exception 'bad attempt'; end if;
  if not exists (select 1 from public.assignments where code = a ->> 'code') then raise exception 'no assignment'; end if;
  select status into cur from public.attempts where id = a ->> 'id';
  if cur is null then
    insert into public.attempts (id, assignment_code, student_name, started_at, status, steps)
    values (a ->> 'id', a ->> 'code', left(a ->> 'name', 120), coalesce((a ->> 'started_at')::timestamptz, now()), coalesce(a ->> 'status','started'), coalesce(a -> 'steps','{}'));
    cur := 'started';
  end if;
  if cur in ('done','aborted','ended_by_rule') then return; end if;
  update public.attempts set
    status = coalesce(a ->> 'status', status),
    score = (a ->> 'score')::numeric, max_score = (a ->> 'max')::numeric, grade = (a ->> 'grade')::int,
    time_ms = (a ->> 'time_ms')::bigint,
    answers = coalesce(a -> 'answers', answers), violations = coalesce(a -> 'violations', violations), steps = coalesce(a -> 'steps', steps),
    finished_at = (a ->> 'finished_at')::timestamptz, updated_at = now()
  where id = a ->> 'id';
  for e in select * from jsonb_array_elements(coalesce(p -> 'events','[]'::jsonb)) loop
    insert into public.events (attempt_id, at, type, q, data)
    values (a ->> 'id', coalesce((e ->> 'at')::timestamptz, now()), left(e ->> 'type', 40), (e ->> 'q')::int, coalesce(e -> 'data','{}'));
  end loop;
end $$;

revoke all on function public.get_assignment(text), public.group_students(text), public.attempt_used(text,text), public.sync_run(jsonb) from public;
grant execute on function public.get_assignment(text), public.group_students(text), public.attempt_used(text,text), public.sync_run(jsonb) to anon, authenticated;

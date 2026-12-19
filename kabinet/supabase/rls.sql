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

-- ───────── функции для учителя (панель «Статистика») ─────────
-- Все проверяют is_teacher() внутри и выдаются только роли authenticated (anon, то есть ученик, их вызвать не может).
-- Ключ service_role не нужен.

create or replace function public.teacher_assignments(g text default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_agg(to_jsonb(a) - 'created_by' || jsonb_build_object('n_attempts', (select count(*) from public.attempts t where t.assignment_code = a.code)) order by a.created_at)
                   from public.assignments a where g is null or a.group_name = g), '[]'::jsonb);
end $$;

-- попытки (с журналом событий) по заданию и/или группе; формат как у страницы ученика
create or replace function public.teacher_results(c text default null, g text default null, since timestamptz default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
        'id', t.id, 'code', t.assignment_code, 'name', t.student_name, 'status', t.status, 'score', t.score, 'max', t.max_score,
        'grade', t.grade, 'time_ms', t.time_ms, 'answers', t.answers, 'violations', t.violations, 'steps', t.steps,
        'started_at', t.started_at, 'finished_at', t.finished_at,
        'ev', coalesce((select jsonb_agg(jsonb_build_object('type', e.type, 'q', e.q, 'data', e.data, 'at', e.at) order by e.at)
                        from (select * from public.events e0 where e0.attempt_id = t.id order by e0.at limit 300) e), '[]'::jsonb)
      ) order by t.started_at)
    from public.attempts t join public.assignments a on a.code = t.assignment_code
    where (c is null or t.assignment_code = c) and (g is null or a.group_name = g) and (since is null or t.updated_at >= since)
  ), '[]'::jsonb);
end $$;

-- разбор по вопросам: для каждого «шаблона» вопроса (урок + номер в банке теста) — сколько ответов, доля верных, частые неверные ответы
drop function if exists public.teacher_question_stats(text);
create or replace function public.teacher_question_stats(acode text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  return coalesce((
    with ans as (
      select (e ->> 'l')::int l, (e ->> 'sl')::int sl, e ->> 'q' q, e ->> 'c' ca, coalesce((e ->> 'ok')::numeric, 0) okv, e -> 'a' a
      from public.attempts t, jsonb_array_elements(t.answers) e
      where t.assignment_code = acode and (e ? 'sl' or e ? 'q')
    ), base as (
      select l, sl, max(q) q, max(ca) ca, count(*) n, sum(okv) ok, count(*) filter (where a is null or a = 'null'::jsonb) nothing from ans group by l, sl
    ), wr as (
      select l, sl, a #>> '{}' as ans, count(*) k from ans where okv < 1 and a is not null and jsonb_typeof(a) = 'string' group by l, sl, a #>> '{}'
    )
    select jsonb_agg(jsonb_build_object('l', b.l, 'sl', b.sl, 'q', b.q, 'right', b.ca, 'n', b.n, 'ok', b.ok, 'pct', round(100 * b.ok / b.n), 'none', b.nothing,
        'wrong', coalesce((select jsonb_agg(jsonb_build_array(w.ans, w.k) order by w.k desc) from (select * from wr w0 where w0.l is not distinct from b.l and w0.sl is not distinct from b.sl order by w0.k desc limit 3) w), '[]'::jsonb))
      order by b.ok / b.n, b.n desc)
    from base b
  ), '[]'::jsonb);
end $$;

create or replace function public.teacher_groups() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', g.id, 'name', g.name,
      'students', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'name', s.name) order by s.name) from public.students s where s.group_id = g.id), '[]'::jsonb)) order by g.name)
    from public.groups g), '[]'::jsonb);
end $$;

create or replace function public.teacher_upsert_student(g text, n text) returns bigint
language plpgsql security definer set search_path = public as $$
declare gid bigint; sid bigint;
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  if coalesce(trim(n), '') = '' or length(n) > 80 then raise exception 'bad name'; end if;
  insert into public.groups (name) values (g) on conflict (name) do nothing;
  select id into gid from public.groups where name = g;
  insert into public.students (name, group_id) values (trim(n), gid) on conflict (name, group_id) do nothing;
  select id into sid from public.students where name = trim(n) and group_id = gid;
  return sid;
end $$;

create or replace function public.teacher_rename_student(sid bigint, n text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  if coalesce(trim(n), '') = '' or length(n) > 80 then raise exception 'bad name'; end if;
  update public.students set name = trim(n) where id = sid;
end $$;

create or replace function public.teacher_move_student(sid bigint, g text) returns void
language plpgsql security definer set search_path = public as $$
declare gid bigint;
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  insert into public.groups (name) values (g) on conflict (name) do nothing;
  select id into gid from public.groups where name = g;
  update public.students set group_id = gid where id = sid;
end $$;

create or replace function public.teacher_delete_student(sid bigint) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_teacher() then raise exception 'not teacher'; end if;
  delete from public.students where id = sid;      -- попытки остаются (в них имя записано текстом)
end $$;

revoke all on function public.teacher_assignments(text), public.teacher_results(text, text, timestamptz), public.teacher_question_stats(text), public.teacher_groups(),
  public.teacher_upsert_student(text, text), public.teacher_rename_student(bigint, text), public.teacher_move_student(bigint, text), public.teacher_delete_student(bigint) from public, anon;
grant execute on function public.teacher_assignments(text), public.teacher_results(text, text, timestamptz), public.teacher_question_stats(text), public.teacher_groups(),
  public.teacher_upsert_student(text, text), public.teacher_rename_student(bigint, text), public.teacher_move_student(bigint, text), public.teacher_delete_student(bigint) to authenticated;

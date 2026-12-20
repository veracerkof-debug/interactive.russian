-- Кабинет учителя: задания по ссылке (перенесены из «Natija»).
-- Учитель выдаёт задание своей группе, ученик открывает …/kabinet/zadanie/#КОД без входа, выбирает себя из списка группы,
-- проходит теорию, тренировку и тест; попытка и журнал античита пишутся в базу. Учитель видит только задания своих групп.

create table public.assignments (
  code       text primary key check (code ~ '^[A-Za-z0-9]{6,8}$'),
  teacher_id uuid not null references public.teachers(id) on delete cascade,
  group_id   uuid references public.groups(id) on delete set null,
  title      text not null check (length(title) <= 200),
  chapter    text not null check (chapter ~ '^[a-z0-9_]{1,40}$'),
  lessons    int[] not null default '{}',
  steps      jsonb not null default '{"theory":true,"train":true,"test":true}',
  rules      jsonb not null default '{}',
  due        date,
  created_at timestamptz not null default now()
);
create index assignments_teacher_idx on public.assignments (teacher_id, created_at desc);
create index assignments_group_idx on public.assignments (group_id);

create table public.attempts (
  id              text primary key check (length(id) between 8 and 64),
  assignment_code text not null references public.assignments(code) on delete cascade,
  student_name    text not null,
  started_at      timestamptz not null default now(),
  finished_at     timestamptz,
  status          text not null default 'started',
  score numeric, max_score numeric, grade int, time_ms bigint,
  answers    jsonb not null default '[]',
  violations jsonb not null default '[]',
  steps      jsonb not null default '{}',
  updated_at timestamptz not null default now()
);
create index attempts_assignment_idx on public.attempts (assignment_code, student_name);

create table public.events (
  id         bigint generated always as identity primary key,
  attempt_id text not null references public.attempts(id) on delete cascade,
  at         timestamptz not null default now(),
  type       text not null,
  q          int,
  data       jsonb not null default '{}'
);
create index events_attempt_idx on public.events (attempt_id, at);

alter table public.assignments enable row level security;
alter table public.attempts    enable row level security;
alter table public.events      enable row level security;
create policy asg_own on public.assignments for all to authenticated
  using (teacher_id = (select public.me()) or (select public.is_admin()))
  with check (teacher_id = (select public.me()) or (select public.is_admin()));
create policy att_read on public.attempts for select to authenticated
  using (exists (select 1 from public.assignments a where a.code = assignment_code and (a.teacher_id = (select public.me()) or (select public.is_admin()))));
create policy ev_read on public.events for select to authenticated
  using (exists (select 1 from public.attempts t join public.assignments a on a.code = t.assignment_code
                 where t.id = attempt_id and (a.teacher_id = (select public.me()) or (select public.is_admin()))));

create trigger audit_ins_del after insert or delete on public.assignments for each row execute function public.audit_trg();
create trigger audit_upd after update on public.assignments for each row when (old.* is distinct from new.*) execute function public.audit_trg();

-- ───────── ученик (без входа) ─────────
-- задание по коду + имена учеников группы (только имена, только этой группы)
create or replace function public.get_assignment(c text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('code', a.code, 'title', a.title, 'chapter', a.chapter, 'lessons', to_jsonb(a.lessons), 'steps', a.steps,
           'rules', a.rules, 'due', a.due, 'group_name', g.short,
           'students', coalesce((select jsonb_agg(s.name order by s.sort, s.name) from public.students s where s.group_id = a.group_id), '[]'::jsonb))
  from public.assignments a left join public.groups g on g.id = a.group_id where a.code = c;
$$;

-- старая страница спрашивала список по имени группы; теперь список приходит с заданием
create or replace function public.group_students(gname text) returns jsonb
language sql stable set search_path = public as $$ select '[]'::jsonb $$;

create or replace function public.attempt_used(c text, n text) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from public.attempts
  where assignment_code = c and lower(student_name) = lower(n) and status in ('test','done','aborted','ended_by_rule');
$$;

-- записать или дополнить свою попытку; законченная попытка не перезаписывается
create or replace function public.sync_run(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare a jsonb := p -> 'attempt'; cur text; e jsonb; n int := 0;
begin
  if a is null or coalesce(a ->> 'id','') = '' or length(a ->> 'id') > 64 or length(a ->> 'id') < 8 then raise exception 'bad attempt'; end if;
  if not exists (select 1 from public.assignments where code = a ->> 'code') then raise exception 'no assignment'; end if;
  if octet_length(p::text) > 300000 then raise exception 'too large'; end if;
  if jsonb_typeof(coalesce(p -> 'events','[]')) <> 'array' or jsonb_typeof(coalesce(a -> 'answers','[]')) <> 'array'
     or jsonb_typeof(coalesce(a -> 'violations','[]')) <> 'array' or jsonb_typeof(coalesce(a -> 'steps','{}')) <> 'object' then raise exception 'bad attempt'; end if;
  select status into cur from public.attempts where id = a ->> 'id';
  if cur is null then
    if (select count(*) from public.attempts where assignment_code = a ->> 'code') >= 200 then raise exception 'too many attempts'; end if;
    insert into public.attempts (id, assignment_code, student_name, started_at, status, steps)
    values (a ->> 'id', a ->> 'code', left(coalesce(a ->> 'name','?'), 120), coalesce((a ->> 'started_at')::timestamptz, now()),
            left(coalesce(a ->> 'status','started'), 20), coalesce(a -> 'steps','{}'));
    cur := 'started';
  elsif (select assignment_code from public.attempts where id = a ->> 'id') <> a ->> 'code' then raise exception 'bad attempt';
  end if;
  if cur in ('done','aborted','ended_by_rule') then return; end if;
  update public.attempts set
    status = left(coalesce(a ->> 'status', status), 20),
    score = (a ->> 'score')::numeric, max_score = (a ->> 'max')::numeric, grade = (a ->> 'grade')::int,
    time_ms = (a ->> 'time_ms')::bigint,
    answers = coalesce(a -> 'answers', answers), violations = coalesce(a -> 'violations', violations), steps = coalesce(a -> 'steps', steps),
    finished_at = (a ->> 'finished_at')::timestamptz, updated_at = now()
  where id = a ->> 'id';
  for e in select * from jsonb_array_elements(coalesce(p -> 'events','[]'::jsonb)) loop
    n := n + 1; exit when n > 300;
    insert into public.events (attempt_id, at, type, q, data)
    values (a ->> 'id', coalesce((e ->> 'at')::timestamptz, now()), left(e ->> 'type', 40), (e ->> 'q')::int,
            case when octet_length(coalesce(e -> 'data','{}')::text) <= 2000 then coalesce(e -> 'data','{}') else '{}'::jsonb end);
  end loop;
end $$;

-- ───────── учитель ─────────
create or replace function public.kab_create_assignment(gkey text, a jsonb) returns text
language plpgsql security definer set search_path = public as $$
declare tid uuid := public.me(); gid uuid; c text; alpha text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  if tid is null then raise exception 'not teacher'; end if;
  select id into gid from public.groups where teacher_id = tid and key = gkey;
  if gid is null then raise exception 'no group'; end if;
  loop
    c := ''; for i in 1..7 loop c := c || substr(alpha, 1 + floor(random() * 32)::int, 1); end loop;
    exit when not exists (select 1 from public.assignments where code = c);
  end loop;
  insert into public.assignments (code, teacher_id, group_id, title, chapter, lessons, steps, rules, due)
  values (c, tid, gid, left(coalesce(nullif(trim(a ->> 'title'),''), 'Задание'), 200), a ->> 'chapter',
          (select coalesce(array_agg(x::int), '{}') from jsonb_array_elements_text(coalesce(a -> 'lessons','[]')) x where x ~ '^\d{1,3}$'),
          coalesce(a -> 'steps', '{"theory":true,"train":true,"test":true}'), coalesce(a -> 'rules','{}'),
          case when a ->> 'due' ~ '^\d{4}-\d{2}-\d{2}$' then (a ->> 'due')::date end);
  return c;
end $$;

create or replace function public.kab_delete_assignment(c text) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from public.assignments where code = c and (teacher_id = public.me() or public.is_admin());
end $$;

-- задания группы с результатами (без журнала событий; журнал — по одной попытке)
create or replace function public.kab_assignments(gkey text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare tid uuid := public.me();
begin
  if tid is null then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('code', a.code, 'title', a.title, 'chapter', a.chapter, 'lessons', to_jsonb(a.lessons),
      'steps', a.steps, 'rules', a.rules, 'due', a.due, 'created_at', a.created_at,
      'attempts', coalesce((select jsonb_agg(jsonb_build_object('id', t.id, 'name', t.student_name, 'status', t.status, 'score', t.score,
            'max', t.max_score, 'grade', t.grade, 'time_ms', t.time_ms, 'violations', jsonb_array_length(t.violations), 'steps', t.steps,
            'started_at', t.started_at, 'finished_at', t.finished_at) order by t.started_at)
          from public.attempts t where t.assignment_code = a.code), '[]'::jsonb)) order by a.created_at desc)
    from public.assignments a join public.groups g on g.id = a.group_id
    where a.teacher_id = tid and g.key = gkey), '[]'::jsonb);
end $$;

create or replace function public.kab_attempt(aid text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  return (select to_jsonb(t) || jsonb_build_object('ev', coalesce((select jsonb_agg(jsonb_build_object('type', e.type, 'q', e.q, 'at', e.at) order by e.at)
                                                                   from (select * from public.events e0 where e0.attempt_id = t.id order by e0.at limit 300) e), '[]'::jsonb))
          from public.attempts t join public.assignments a on a.code = t.assignment_code
          where t.id = aid and (a.teacher_id = public.me() or public.is_admin()));
end $$;

revoke all on function public.get_assignment(text), public.group_students(text), public.attempt_used(text, text), public.sync_run(jsonb),
  public.kab_create_assignment(text, jsonb), public.kab_delete_assignment(text), public.kab_assignments(text), public.kab_attempt(text) from public, anon;
grant execute on function public.get_assignment(text), public.group_students(text), public.attempt_used(text, text), public.sync_run(jsonb) to anon, authenticated;
grant execute on function public.kab_create_assignment(text, jsonb), public.kab_delete_assignment(text), public.kab_assignments(text), public.kab_attempt(text) to authenticated;

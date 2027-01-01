-- Личные дополнительные задания одному ученику (слово владельца 01.01.2027): за поведение — с обязательной причиной, которую ученик видит,
-- и по слабой теме. Видят только учитель этой группы и сам ученик; на средний балл не влияет. Запускать после 14_loginy.sql, можно повторно.
create table if not exists public.personal_tasks (
  id          uuid primary key default gen_random_uuid(),
  teacher_id  uuid not null references public.teachers(id) on delete cascade,
  student_id  uuid not null references public.students(id) on delete cascade,
  kind        text not null check (kind in ('behavior','weak')),
  reason      text check (reason is null or length(reason) <= 200),   -- что произошло; обязательна у kind = behavior, ученик её видит
  title       text not null check (length(trim(title)) between 1 and 200),
  what        text not null check (what in ('tr','te','ex','txt')),     -- тренажёр, тест, упражнения учебника, своими словами
  ref         jsonb not null default '{}' check (octet_length(ref::text) <= 2000),   -- куда открывается учебник: {ch, lid, ex, th}
  due         date,
  note        text check (note is null or length(note) <= 500),         -- заметка учителя, ученику не отдаётся
  result      jsonb,                                                    -- {ok, n} тренажёра или теста
  done_at     timestamptz,
  created_at  timestamptz not null default now(),
  notified_at timestamptz,                                              -- для бота: null — ученику ещё не сообщали; бот ставит время после отправки
  constraint behavior_needs_reason check ((kind = 'behavior') = (coalesce(trim(reason), '') <> ''))
);
comment on table public.personal_tasks is 'Личные задания. Читают учитель группы (kab_extra_*), сам ученик (student_view) и бот (service_role, по notified_at is null; только в личный чат этого ученика). В группу и другим ученикам не отдавать. note ученику не показывать.';
create index if not exists personal_tasks_student on public.personal_tasks (student_id, created_at desc);
create index if not exists personal_tasks_notice on public.personal_tasks (created_at) where notified_at is null;
-- без audit-журнала намеренно: запись о поведении не должна оставаться в истории после удаления
alter table public.personal_tasks enable row level security;
revoke all on public.personal_tasks from anon, authenticated;   -- только через функции ниже

-- группа учителя по ключу; чужая — null
create or replace function public._my_student(gkey text, skey text) returns uuid
language sql stable security definer set search_path = public as $$
  select s.id from public.students s join public.groups g on g.id = s.group_id
  where g.key = gkey and s.key = skey and g.teacher_id = public.me();
$$;

create or replace function public.kab_extra_add(gkey text, skey text, x jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare sid uuid := public._my_student(gkey, skey); r uuid; k text := x ->> 'kind';
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  if sid is null then raise exception 'no student'; end if;
  if k = 'behavior' and coalesce(trim(x ->> 'reason'), '') = '' then raise exception 'no reason'; end if;
  if (select count(*) from public.personal_tasks where student_id = sid and done_at is null) >= 30 then raise exception 'too many'; end if;
  insert into public.personal_tasks (teacher_id, student_id, kind, reason, title, what, ref, due, note)
  values (public.me(), sid, k, case when k = 'behavior' then left(trim(x ->> 'reason'), 200) end, left(trim(x ->> 'title'), 200), x ->> 'what',
          coalesce(x -> 'ref', '{}'), case when x ->> 'due' ~ '^\d{4}-\d{2}-\d{2}$' then (x ->> 'due')::date end, nullif(left(trim(x ->> 'note'), 500), ''))
  returning id into r;
  return r;
end $$;

-- задания группы: открытые и сделанные за последние 30 дней; счёта «нарушений» намеренно нет
create or replace function public.kab_extra(gkey text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_agg(jsonb_build_object('id', p.id, 's', s.key, 'kind', p.kind, 'reason', p.reason, 'title', p.title, 'what', p.what,
      'ref', p.ref, 'due', p.due, 'note', p.note, 'res', p.result, 'done', p.done_at, 'at', p.created_at) order by p.created_at desc)
    from public.personal_tasks p join public.students s on s.id = p.student_id join public.groups g on g.id = s.group_id
    where g.key = gkey and g.teacher_id = public.me() and (p.done_at is null or p.done_at > now() - interval '30 days')), '[]');
end $$;

-- op: done — принято учителем, open — вернуть, del — убрать совсем
create or replace function public.kab_extra_set(pid uuid, op text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  if not exists (select 1 from public.personal_tasks p join public.students s on s.id = p.student_id join public.groups g on g.id = s.group_id
                 where p.id = pid and g.teacher_id = public.me()) then raise exception 'no task'; end if;
  if op = 'del' then delete from public.personal_tasks where id = pid;
  elsif op = 'done' then update public.personal_tasks set done_at = coalesce(done_at, now()) where id = pid;
  elsif op = 'open' then update public.personal_tasks set done_at = null, result = null where id = pid;
  else raise exception 'bad op'; end if;
end $$;

-- ученик прошёл тренажёр или тест своего задания; упражнения в тетради отмечает учитель
create or replace function public.student_extra_done(c text, pid uuid, ok int, n int) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if c is null or c !~ '^[a-z2-9]{12}$' or ok is null or n is null or n not between 1 and 50 or ok not between 0 and n then return false; end if;
  update public.personal_tasks p set result = jsonb_build_object('ok', ok, 'n', n), done_at = now()
  from public.student_codes sc where sc.code = c and p.student_id = sc.student_id and p.id = pid and p.what in ('tr','te') and p.done_at is null;
  return found;
end $$;

-- свои личные задания ученика: открытые и сделанные за две недели; заметку учителя не отдаём
create or replace function public.student_extra(c text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'kind', p.kind, 'reason', p.reason, 'title', p.title, 'what', p.what, 'ref', p.ref,
           'due', p.due, 'res', p.result, 'done', p.done_at is not null) order by p.created_at desc), '[]')
  from public.personal_tasks p join public.student_codes sc on sc.student_id = p.student_id
  where c ~ '^[a-z2-9]{12}$' and sc.code = c and (p.done_at is null or p.done_at > now() - interval '14 days');
$$;

revoke all on function public._my_student(text, text), public.kab_extra_add(text, text, jsonb), public.kab_extra(text), public.kab_extra_set(uuid, text),
  public.student_extra_done(text, uuid, int, int), public.student_extra(text) from public, anon, authenticated;
grant execute on function public.kab_extra_add(text, text, jsonb), public.kab_extra(text), public.kab_extra_set(uuid, text) to authenticated;
grant execute on function public.student_extra_done(text, uuid, int, int), public.student_extra(text) to anon, authenticated;

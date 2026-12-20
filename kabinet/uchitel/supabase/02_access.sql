-- Кабинет учителя: права доступа (RLS) и журнал изменений.
-- Каждый учитель видит и правит только свои группы (и всё, что в них). Суперадмин (teachers.is_admin) видит всё.
-- Ученики входа пока не имеют. Ключ anon сам по себе ничего не читает.

-- кто я (id учителя по входу в Supabase Auth)
create or replace function public.me() returns uuid
language sql stable security definer set search_path = public as $$
  select id from public.teachers where user_id = (select auth.uid());
$$;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.teachers where user_id = (select auth.uid())), false);
$$;

create or replace function public.owns_group(gid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.groups g join public.teachers t on t.id = g.teacher_id
                 where g.id = gid and t.user_id = (select auth.uid()))
      or public.is_admin();
$$;

create or replace function public.owns_lesson(lid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select public.owns_group((select group_id from public.lessons where id = lid));
$$;

alter table public.teachers        enable row level security;
alter table public.subjects        enable row level security;
alter table public.groups          enable row level security;
alter table public.students        enable row level security;
alter table public.plan_topics     enable row level security;
alter table public.lessons         enable row level security;
alter table public.marks           enable row level security;
alter table public.homework_status enable row level security;
alter table public.audit_log       enable row level security;
alter table public.errors          enable row level security;

create policy teachers_read  on public.teachers for select to authenticated using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy teachers_admin on public.teachers for all    to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy subjects_read  on public.subjects for select to authenticated using (true);
create policy subjects_admin on public.subjects for all    to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy groups_own on public.groups for all to authenticated
  using (teacher_id = (select public.me()) or (select public.is_admin()))
  with check (teacher_id = (select public.me()) or (select public.is_admin()));

create policy students_own on public.students    for all to authenticated using (public.owns_group(group_id)) with check (public.owns_group(group_id));
create policy plan_own     on public.plan_topics for all to authenticated using (public.owns_group(group_id)) with check (public.owns_group(group_id));
create policy lessons_own  on public.lessons     for all to authenticated using (public.owns_group(group_id)) with check (public.owns_group(group_id));
create policy marks_own    on public.marks           for all to authenticated using (public.owns_lesson(lesson_id)) with check (public.owns_lesson(lesson_id));
create policy hw_own       on public.homework_status for all to authenticated using (public.owns_lesson(lesson_id)) with check (public.owns_lesson(lesson_id));

-- журнал изменений и ошибки только читаются; пишут в них триггеры и функции
create policy audit_read  on public.audit_log for select to authenticated using (teacher_id = (select public.me()) or (select public.is_admin()));
create policy errors_read on public.errors    for select to authenticated using (teacher_id = (select public.me()) or (select public.is_admin()));

-- ───────── журнал изменений: каждая правка — кто, когда, было/стало ─────────
create or replace function public.audit_trg() returns trigger
language plpgsql security definer set search_path = public as $$
declare r jsonb := to_jsonb(coalesce(new, old)); tid uuid; gid uuid; rid text;
begin
  if tg_table_name = 'teachers' then tid := (r ->> 'id')::uuid;
  elsif tg_table_name = 'groups' then tid := (r ->> 'teacher_id')::uuid;
  elsif tg_table_name in ('marks','homework_status') then
    select l.group_id into gid from public.lessons l where l.id = (r ->> 'lesson_id')::uuid;
  elsif r ? 'group_id' then gid := (r ->> 'group_id')::uuid;
  end if;
  if tid is null and gid is not null then select teacher_id into tid from public.groups where id = gid; end if;
  rid := coalesce(r ->> 'id', concat_ws('/', r ->> 'lesson_id', r ->> 'student_id'));
  insert into public.audit_log (actor, teacher_id, tbl, row_id, op, old, new)
  values ((select auth.uid()), tid, tg_table_name, rid, tg_op,
          case when tg_op <> 'INSERT' then to_jsonb(old) end,
          case when tg_op <> 'DELETE' then to_jsonb(new) end);
  return null;
end $$;

do $$ declare t text; begin
  foreach t in array array['teachers','subjects','groups','students','plan_topics','lessons','marks','homework_status'] loop
    execute format('create trigger audit_ins_del after insert or delete on public.%I for each row execute function public.audit_trg()', t);
    execute format('create trigger audit_upd after update on public.%I for each row when (old.* is distinct from new.*) execute function public.audit_trg()', t);
  end loop;
end $$;

revoke all on function public.audit_trg() from public, anon, authenticated;

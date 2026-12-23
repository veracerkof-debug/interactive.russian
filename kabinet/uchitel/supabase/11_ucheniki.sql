-- Кабинет учителя: личная страница ученика (слово владельца 23.12.2026: «запустить реальную базу и выдать ученикам доступ»).
-- У каждого ученика — своя ссылка …/kabinet/uchenik/#КОД (12 случайных знаков). По коду страница видит только этого ученика:
-- его отметки, пропуски, домашку и задания его группы. Списка учеников и чужих отметок по коду не получить.
-- Коды выдаёт и меняет только учитель этой группы (kab_student_links, kab_new_code). Данные ученика — только имя и группа.

create table public.student_codes (
  student_id uuid primary key references public.students(id) on delete cascade,
  code       text not null unique check (code ~ '^[a-z2-9]{12}$'),
  created_at timestamptz not null default now()
);
alter table public.student_codes enable row level security;   -- прямого доступа нет ни у кого; только через функции ниже
revoke all on public.student_codes from anon, authenticated;

create or replace function public._new_code() returns text
language sql volatile set search_path = public, extensions as $$
  select string_agg(substr('abcdefghjkmnpqrstuvwxyz23456789', 1 + (get_byte(b, i) % 31), 1), '')
  from (select extensions.gen_random_bytes(12) b) x, generate_series(0, 11) i
$$;

-- учитель: ссылки-коды всех учеников группы (недостающие создаются)
create or replace function public.kab_student_links(gkey text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare gid uuid; r record;
begin
  select id into gid from public.groups where key = gkey and teacher_id = public.me();
  if gid is null then raise exception 'no group'; end if;
  for r in select s.id from public.students s left join public.student_codes c on c.student_id = s.id where s.group_id = gid and c.code is null loop
    insert into public.student_codes (student_id, code) values (r.id, public._new_code());
  end loop;
  return coalesce((select jsonb_object_agg(s.key, c.code) from public.students s join public.student_codes c on c.student_id = s.id where s.group_id = gid), '{}');
end $$;

-- учитель: новый код ученику (если ссылка попала не тому человеку; старая ссылка перестаёт работать)
create or replace function public.kab_new_code(gkey text, skey text) returns text
language plpgsql security definer set search_path = public as $$
declare sid uuid; c text := public._new_code();
begin
  select s.id into sid from public.students s join public.groups g on g.id = s.group_id where g.key = gkey and g.teacher_id = public.me() and s.key = skey;
  if sid is null then raise exception 'no student'; end if;
  insert into public.student_codes (student_id, code) values (sid, c) on conflict (student_id) do update set code = excluded.code, created_at = now();
  return c;
end $$;

-- ученик (без входа): всё о себе по коду
create or replace function public.student_view(c text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare s record;
begin
  if c is null or c !~ '^[a-z2-9]{12}$' then return null; end if;
  select st.id, st.name, st.group_id, g.name gname into s
  from public.student_codes sc join public.students st on st.id = sc.student_id join public.groups g on g.id = st.group_id
  where sc.code = c and not g.archived;
  if s.id is null then return null; end if;
  return jsonb_build_object(
    'name', s.name, 'group', s.gname,
    'agreed', exists (select 1 from public.agreements a where a.student_id = s.id),
    'lessons', coalesce((select jsonb_agg(jsonb_build_object('d', l.date, 'wt', l.work_type, 'hw', nullif(l.hw, ''),
                 'm', m.mark, 'ab', coalesce(m.absent, false), 'done', h.done) order by l.date)
               from public.lessons l
               left join public.marks m on m.lesson_id = l.id and m.student_id = s.id
               left join public.homework_status h on h.lesson_id = l.id and h.student_id = s.id
               where l.group_id = s.group_id and l.date <= current_date + 1
                 and not coalesce((l.extra ->> 'sample')::boolean, false)), '[]'),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('code', a.code, 'title', a.title, 'due', a.due,
                 'grade', (select max(t.grade) from public.attempts t where t.assignment_code = a.code and t.student_name = s.name),
                 'done', exists (select 1 from public.attempts t where t.assignment_code = a.code and t.student_name = s.name and t.finished_at is not null))
                 order by a.created_at desc)
               from public.assignments a where a.group_id = s.group_id), '[]'));
end $$;

-- ученик (без входа): родитель поставил галочку согласия
create or replace function public.student_accept(c text, ver text) returns void
language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  if ver is null or ver !~ '^[a-z0-9.-]{1,40}$' then return; end if;
  select student_id into sid from public.student_codes where code = c;
  if sid is null then return; end if;
  insert into public.agreements (kind, student_id, version) values ('student', sid, ver) on conflict do nothing;
end $$;

revoke all on function public._new_code(), public.kab_student_links(text), public.kab_new_code(text, text), public.student_view(text), public.student_accept(text, text) from public, anon;
grant execute on function public.student_view(text), public.student_accept(text, text) to anon, authenticated;
grant execute on function public.kab_student_links(text), public.kab_new_code(text, text) to authenticated;

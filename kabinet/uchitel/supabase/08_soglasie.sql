-- Кабинет учителя: согласие с документами (положение об обработке данных и пользовательское соглашение).
-- Слово владельца 20.12.2026: одно окно со ссылками на документы, галочка «согласен» — и всё.
-- Окно показывается ученику при первом открытии задания и учителю при первом входе; снова — только при новой версии текста.
-- В базу пишется: кто (ученик или учитель), когда и какую версию текста принял.

create table public.agreements (
  id         bigint generated always as identity primary key,
  kind       text not null check (kind in ('student','teacher')),
  student_id uuid references public.students(id) on delete cascade,
  teacher_id uuid references public.teachers(id) on delete cascade,
  version    text not null check (version ~ '^[a-z0-9.-]{1,40}$'),
  at         timestamptz not null default now(),
  check ((kind = 'student') = (student_id is not null)),
  check ((kind = 'teacher') = (teacher_id is not null))
);
create unique index agreements_student_ver on public.agreements (student_id, version) where student_id is not null;
create unique index agreements_teacher_ver on public.agreements (teacher_id, version) where teacher_id is not null;
create index agreements_teacher_idx on public.agreements (teacher_id);

alter table public.agreements enable row level security;
create policy agreements_read on public.agreements for select to authenticated
  using (teacher_id = (select public.me()) or (select public.is_admin())
         or (student_id is not null and public.owns_group((select s.group_id from public.students s where s.id = student_id))));

-- ученик (без входа): принял документы; находим его по заданию (группа) и имени из списка
create or replace function public.consent_accept(c text, n text, ver text) returns void
language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  select s.id into sid from public.assignments a join public.students s on s.group_id = a.group_id
  where a.code = c and lower(s.name) = lower(trim(n)) limit 1;
  if sid is null or ver !~ '^[a-z0-9.-]{1,40}$' then return; end if;   -- имя не из списка: не записываем
  insert into public.agreements (kind, student_id, version) values ('student', sid, ver) on conflict do nothing;
end $$;

-- учитель: принял документы
create or replace function public.kab_accept(ver text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  insert into public.agreements (kind, teacher_id, version) values ('teacher', public.me(), ver) on conflict do nothing;
end $$;

-- учитель: какую версию принял он сам
create or replace function public.kab_agreed() returns text
language sql stable security definer set search_path = public as $$
  select version from public.agreements where teacher_id = public.me() order by at desc limit 1;
$$;

-- учитель: кто из учеников группы принял документы { ключ ученика: {version, at} }
create or replace function public.kab_consents(gkey text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  return coalesce((select jsonb_object_agg(s.key, jsonb_build_object('version', x.version, 'at', x.at))
    from public.students s join public.groups g on g.id = s.group_id
    join lateral (select version, at from public.agreements a where a.student_id = s.id order by at desc limit 1) x on true
    where g.teacher_id = public.me() and g.key = gkey), '{}'::jsonb);
end $$;

revoke all on function public.consent_accept(text, text, text), public.kab_accept(text), public.kab_agreed(), public.kab_consents(text) from public, anon;
grant execute on function public.consent_accept(text, text, text) to anon, authenticated;
grant execute on function public.kab_accept(text), public.kab_agreed(), public.kab_consents(text) to authenticated;

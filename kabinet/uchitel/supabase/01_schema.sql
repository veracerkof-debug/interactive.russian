-- Кабинет учителя: схема базы (Supabase / PostgreSQL).
-- Учитель, предмет и группа есть с первого дня, чтобы потом можно было добавить всю школу.
-- Данные учеников — только имя (и заметки учителя). В репозитории — только эта схема, без данных.

create extension if not exists pgcrypto;

-- ───────── справочники ─────────
create table public.teachers (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid unique references auth.users(id) on delete set null,  -- привязывается при первом входе по e-mail
  email      text unique,
  name       text not null,
  is_admin   boolean not null default false,                         -- суперадмин: добавляет учителей, восстанавливает данные
  created_at timestamptz not null default now()
);

create table public.subjects (
  id   bigint generated always as identity primary key,
  name text not null unique
);

-- ───────── группы и ученики ─────────
create table public.groups (
  id         uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.teachers(id) on delete restrict,
  subject_id bigint references public.subjects(id) on delete set null,
  key        text not null,                -- короткий ключ в кабинете: B, C …
  short      text not null,                -- «B», «C» (по нему находит группу страница заданий)
  name       text not null,                -- «Группа Б»
  color      text,
  days       smallint[] not null default '{}',   -- дни недели уроков (0 — вс … 6 — сб)
  time       text,                          -- время урока «08:30»
  sort       int not null default 0,
  archived   boolean not null default false,
  extra      jsonb not null default '{}',     -- прочие поля кабинета (чтобы ничего не терялось)
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (teacher_id, key),
  check (time is null or time ~ '^\d{2}:\d{2}$')
);

create table public.students (
  id         uuid primary key default gen_random_uuid(),
  group_id   uuid not null references public.groups(id) on delete cascade,
  key        text not null,                -- id ученика в кабинете
  name       text not null check (length(name) between 1 and 120),
  notes      jsonb not null default '[]',
  sort       int not null default 0,
  extra      jsonb not null default '{}',
  created_at timestamptz not null default now(),
  unique (group_id, key)
);

-- ───────── план (темы) ─────────
create table public.plan_topics (
  id        uuid primary key default gen_random_uuid(),
  group_id  uuid not null references public.groups(id) on delete cascade,
  key       text not null,
  title     text not null,
  n_lessons int not null default 1 check (n_lessons between 0 and 100),
  status    text not null default 'next' check (status in ('done','now','next')),
  book      jsonb,                          -- ссылка на главу/урок учебника
  sort      int not null default 0,
  extra     jsonb not null default '{}',
  unique (group_id, key)
);

-- ───────── уроки, отметки, домашка ─────────
create table public.lessons (
  id         uuid primary key default gen_random_uuid(),
  group_id   uuid not null references public.groups(id) on delete cascade,
  date       date not null,
  topic_key  text,                          -- plan_topics.key
  work_type  text not null default 'u',     -- u — урок, остальные — СР, КР, Т, Д, С, З (коды кабинета)
  steps      jsonb not null default '[]',
  hw         text not null default '',
  hw_items   jsonb not null default '[]',
  note       text not null default '',
  finished   boolean not null default false,
  extra      jsonb not null default '{}',
  updated_at timestamptz not null default now(),
  unique (group_id, date)
);

create table public.marks (                 -- одна клетка журнала: отметка, «н», «спросить»
  lesson_id  uuid not null references public.lessons(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  mark       smallint check (mark between 2 and 5),
  absent     boolean not null default false,
  ask        boolean not null default false,
  primary key (lesson_id, student_id)
);

create table public.homework_status (       -- сдал / не сдал домашку, заданную на этом уроке
  lesson_id  uuid not null references public.lessons(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  done       boolean not null,
  primary key (lesson_id, student_id)
);

-- ───────── журнал изменений и ошибки ─────────
create table public.audit_log (
  id         bigint generated always as identity primary key,
  at         timestamptz not null default now(),
  actor      uuid,                          -- auth.uid() того, кто менял (null — служебные действия)
  teacher_id uuid,                          -- чьи это данные
  tbl        text not null,
  row_id     text,
  op         text not null check (op in ('INSERT','UPDATE','DELETE')),
  old        jsonb,
  new        jsonb
);

create table public.errors (
  id         bigint generated always as identity primary key,
  at         timestamptz not null default now(),
  source     text not null,                 -- kabinet, zadanie, server …
  message    text not null,
  detail     jsonb not null default '{}',
  url        text,
  user_agent text,
  actor      uuid,
  teacher_id uuid
);

-- индексы для внешних ключей и частых запросов
create index groups_teacher_idx    on public.groups (teacher_id);
create index groups_subject_idx    on public.groups (subject_id);
create index students_group_idx    on public.students (group_id);
create index plan_group_idx        on public.plan_topics (group_id);
create index lessons_group_idx     on public.lessons (group_id, date);
create index marks_student_idx     on public.marks (student_id);
create index hw_student_idx        on public.homework_status (student_id);
create index audit_teacher_idx     on public.audit_log (teacher_id, at desc);
create index audit_at_idx          on public.audit_log (at desc);
create index errors_at_idx         on public.errors (at desc);
create index errors_teacher_idx    on public.errors (teacher_id);

insert into public.subjects (name) values ('Русский язык'), ('Литература');

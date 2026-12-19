-- «Natija»: схема базы (Supabase / PostgreSQL). Выполнить ПЕРВЫМ (SQL Editor → New query → Run), затем rls.sql.
-- Персональные данные детей — только имя и группа. Больше ничего не хранится.

create table if not exists public.teachers (            -- кто может читать и править всё (e-mail владельца из Supabase Auth)
  email text primary key
);

create table if not exists public.groups (
  id         bigint generated always as identity primary key,
  name       text not null unique,                      -- «Б», «Ц»
  created_at timestamptz not null default now()
);

create table if not exists public.students (
  id         bigint generated always as identity primary key,
  name       text not null,                             -- имя (и фамилия) — так, как ученик увидит в списке
  group_id   bigint references public.groups(id) on delete set null,
  created_at timestamptz not null default now(),
  unique (name, group_id)
);

create table if not exists public.assignments (
  code       text primary key check (code ~ '^[A-Za-z0-9]{6,8}$'),   -- то, что стоит в ссылке после #
  title      text not null,
  chapter    text not null,                             -- id главы учебника, например zvuki
  lessons    int[] not null default '{}',               -- номера уроков
  steps      jsonb not null default '{"theory":true,"train":true,"test":true}',
  rules      jsonb not null default '{}',               -- таймер на вопрос, общее время, античит, число вопросов…
  due        date,                                      -- срок
  group_name text,                                      -- «Б» / «Ц» (null — без группы, имя вводится свободно)
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.attempts (
  id              text primary key,                     -- случайный идентификатор попытки (создаёт страница ученика)
  assignment_code text not null references public.assignments(code) on delete cascade,
  student_name    text not null,
  started_at      timestamptz not null default now(),
  finished_at     timestamptz,
  status          text not null default 'started',      -- started / test / done / aborted / ended_by_rule
  score           numeric,                              -- набрано баллов в тесте
  max_score       numeric,
  grade           int,                                  -- 2–5 (по порогам 50/75/90 %)
  time_ms         bigint,                               -- время теста
  answers         jsonb not null default '[]',          -- ответы теста: вопрос, ответ, верно, время
  violations      jsonb not null default '[]',          -- нарушения античита (тип, время, номер вопроса)
  steps           jsonb not null default '{}',          -- теория прочитана, тренажёр: верных/всего
  updated_at      timestamptz not null default now()
);
create index if not exists attempts_assignment_idx on public.attempts (assignment_code, student_name);

create table if not exists public.events (               -- журнал
  id         bigint generated always as identity primary key,
  attempt_id text not null references public.attempts(id) on delete cascade,
  at         timestamptz not null default now(),
  type       text not null,                              -- leave, blur, copy, timeout, step_done …
  q          int,                                         -- номер вопроса
  data       jsonb not null default '{}'
);
create index if not exists events_attempt_idx on public.events (attempt_id, at);

-- индексы для панели статистики
create index if not exists attempts_started_idx   on public.attempts (started_at desc);
create index if not exists attempts_status_idx    on public.attempts (assignment_code, status);
create index if not exists assignments_group_idx  on public.assignments (group_name, created_at desc);
create index if not exists students_group_idx     on public.students (group_id);

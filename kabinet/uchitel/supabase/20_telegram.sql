-- Кабинет учителя: бот в Telegram (слово владельца 01.01.2027: «инструмент и рассылки, и сам кабинет, и личный помощник для учеников»).
-- Кабинет — kab_20_telegram. Ставится после 15_lichnye.sql. Страниц и прежних функций не меняет.
-- * Все таблицы закрыты: ни anon, ни учитель, ни ученик их не читают. Работает с ними только функция tg (supabase/functions/tg) служебным ключом.
-- * Хранится меньше всего: номер человека в Telegram, номер чата группы, настройки. Имён, фото, телефонов и переписки из Telegram здесь нет.
-- * Ключа бота здесь нет: он лежит в секретах функции. Ключи вызова (hook_key, tick_key) база придумывает сама.
-- * Очередь: одно сообщение — одна строка с неповторяющимся ключом (dedup). Строка сначала помечается «отправляется» и только потом уходит,
--   поэтому дважды ничего не уйдёт. Если связь оборвалась посреди отправки, строка остаётся «не ясно» и сама не повторяется.
-- * Новый пароль ученика (меняется student_codes.code) отвязывает его Telegram.
-- * До команды владельца бот выключен (tg_bots.is_on = false), расписание ставит отдельный файл 21_telegram_chasy.sql.

create table public.tg_bots (
  id text primary key check (id in ('test','main')),        -- пробный и настоящий
  username text check (username ~ '^[A-Za-z0-9_]{5,32}$'),
  hook_key text not null default encode(extensions.gen_random_bytes(24), 'hex'),
  tick_key text not null default encode(extensions.gen_random_bytes(24), 'hex'),
  teacher_id uuid references public.teachers(id) on delete set null,   -- пробный бот видит только этого (выдуманного) учителя
  is_on boolean not null default false
);
insert into public.tg_bots (id) values ('test'), ('main');

create table public.tg_people (                               -- чей это Telegram; один человек может быть и учителем, и учеником (для проверки)
  bot text not null references public.tg_bots(id) on delete cascade,
  tg_id bigint not null,
  role text not null check (role in ('student','teacher')),
  student_id uuid references public.students(id) on delete cascade,
  teacher_id uuid references public.teachers(id) on delete cascade,
  prefs jsonb not null default '{}',                          -- {"day":false,"rem":false,"rep":false} — что ученик выключил
  blocked boolean not null default false,                     -- остановил бота
  linked_at timestamptz not null default now(),
  primary key (bot, tg_id, role),
  check ((role = 'student') = (student_id is not null)), check ((role = 'teacher') = (teacher_id is not null))
);
create index tg_people_student on public.tg_people (student_id);
create index tg_people_teacher on public.tg_people (teacher_id);

create table public.tg_chats (                                -- чат группы
  bot text not null references public.tg_bots(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  chat_id bigint not null,
  gone boolean not null default false,                        -- бота удалили из чата
  bound_at timestamptz not null default now(),
  primary key (bot, group_id), unique (bot, chat_id)
);
create table public.tg_rules (                                -- ask — показать учителю и ждать; auto — сразу; off — не присылать
  group_id uuid not null references public.groups(id) on delete cascade,
  kind text not null check (kind in ('hw','day')),
  mode text not null check (mode in ('ask','auto','off')),
  primary key (group_id, kind)
);
create table public.tg_times (                                -- когда итоги дня; позже 20:30 нельзя
  teacher_id uuid primary key references public.teachers(id) on delete cascade,
  day_at time not null default '19:00' check (day_at between '12:00' and '20:30')
);
create table public.tg_codes (                                -- одноразовый код: «этот чат — группа B»
  code text primary key check (code ~ '^g_[a-z2-9]{16}$'),
  bot text not null references public.tg_bots(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  until timestamptz not null default now() + interval '15 minutes'
);
create table public.tg_queue (
  id bigint generated always as identity primary key,
  bot text not null references public.tg_bots(id) on delete cascade,
  chat_id bigint not null,
  kind text not null,                                         -- hw, day — группе; me, rem, rep, ex — ученику; pre, note — учителю
  dedup text not null,
  sig text not null default '',                               -- отпечаток текста: изменилась домашка — изменится и он
  body jsonb not null,                                        -- {t: текст, b: кнопки}; личное стирается сразу после отправки, групповое — через неделю
  state text not null default 'wait' check (state in ('ask','wait','sending','sent','unsure','failed','skip')),
  ref bigint references public.tg_queue(id) on delete cascade, -- у предпросмотра: какое сообщение он показывает
  edit_mid bigint,                                            -- не новое сообщение, а правка этого
  group_id uuid references public.groups(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  due_at timestamptz not null default now(),
  until timestamptz,                                          -- позже уже незачем
  tries int not null default 0,
  message_id bigint, err text, at timestamptz not null default now(), sent_at timestamptz,
  unique (bot, dedup)
);
create index tg_queue_due on public.tg_queue (bot, due_at) where state = 'wait';
create table public.tg_seen (bot text not null, update_id bigint not null, at timestamptz not null default now(), primary key (bot, update_id));
create table public.tg_hits (bot text not null, who bigint not null, what text not null, n int not null default 1, since timestamptz not null default now(), primary key (bot, who, what));

do $$ declare t text; begin
  foreach t in array array['tg_bots','tg_people','tg_chats','tg_rules','tg_times','tg_codes','tg_queue','tg_seen','tg_hits'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
  end loop;
end $$;

-- ───────── чьи группы обслуживает бот ─────────
create or replace function public._tg_serves(b text, tid uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select case when b = 'test' then tid = (select teacher_id from tg_bots where id = 'test')
              else tid is distinct from (select teacher_id from tg_bots where id = 'test') end
$$;

create or replace function public.tg_boot(b text) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('hook', hook_key, 'tick', tick_key, 'user', username, 'on', is_on) from tg_bots where id = b
$$;
create or replace function public.tg_named(b text, u text) returns void
language sql security definer set search_path = public as $$ update tg_bots set username = u where id = b $$;

-- Telegram может прислать одно и то же дважды: второй раз — false
create or replace function public.tg_new(b text, u bigint) returns boolean
language plpgsql security definer set search_path = public as $$
begin insert into tg_seen (bot, update_id) values (b, u) on conflict do nothing; return found; end $$;

-- не чаще lim раз за mins минут
create or replace function public.tg_hit(b text, w bigint, k text, lim int, mins int) returns boolean
language plpgsql security definer set search_path = public as $$
declare c int;
begin
  insert into tg_hits as h (bot, who, what) values (b, w, k)
  on conflict (bot, who, what) do update set n = case when h.since < now() - make_interval(mins => mins) then 1 else h.n + 1 end,
    since = case when h.since < now() - make_interval(mins => mins) then now() else h.since end
  returning n into c;
  return c <= lim;
end $$;

-- ───────── люди ─────────
create or replace function public.tg_who(b text, t bigint) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare s record; te record; c text; v jsonb;
begin
  select p.*, x.name into te from tg_people p join teachers x on x.id = p.teacher_id where p.bot = b and p.tg_id = t and p.role = 'teacher' and _tg_serves(b, p.teacher_id);
  select p.*, g.id gid into s from tg_people p join students st on st.id = p.student_id join groups g on g.id = st.group_id
    where p.bot = b and p.tg_id = t and p.role = 'student' and not g.archived and _tg_serves(b, g.teacher_id);
  if s.student_id is not null then select code into c from student_codes where student_id = s.student_id; v := student_view(c); end if;
  return jsonb_build_object('teacher', case when te.teacher_id is not null then jsonb_build_object('name', te.name) end,
    'student', case when v is not null then jsonb_build_object('code', c, 'prefs', s.prefs, 'view', v,
      'extras', (select coalesce(jsonb_agg(x - 'sid' - 'reason'), '[]') from jsonb_array_elements(_tg_extras(s.gid)) x where (x ->> 'sid')::uuid = s.student_id and x ->> 'done' is null)) end);
end $$;

-- имя по коду входа: чтобы спросить «это ты?» до привязки
create or replace function public.tg_peek(b text, c text) returns text
language sql stable security definer set search_path = public as $$
  select s.name from student_codes sc join students s on s.id = sc.student_id join groups g on g.id = s.group_id
  where sc.code = c and not g.archived and _tg_serves(b, g.teacher_id)
$$;

-- привязать: код входа страница получает только после логина и пароля. Согласие с работой бота пишется туда же, где остальные
create or replace function public.tg_link_student(b text, t bigint, c text, ver text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare sid uuid; n text;
begin
  if c is null or c !~ '^[a-z2-9]{12}$' or ver is null or ver !~ '^tg-[a-z0-9.-]{1,37}$' then return jsonb_build_object('err', 'bad'); end if;
  select s.id, s.name into sid, n from student_codes sc join students s on s.id = sc.student_id join groups g on g.id = s.group_id
    where sc.code = c and not g.archived and _tg_serves(b, g.teacher_id) for update of sc;
  if sid is null then return jsonb_build_object('err', 'bad'); end if;
  if (select count(*) from tg_people where bot = b and student_id = sid and tg_id <> t) >= 3 then return jsonb_build_object('err', 'many'); end if;
  insert into agreements (kind, student_id, version) values ('student', sid, ver) on conflict do nothing;
  insert into tg_people (bot, tg_id, role, student_id) values (b, t, 'student', sid)
  on conflict (bot, tg_id, role) do update set student_id = excluded.student_id, prefs = '{}', blocked = false, linked_at = now();
  return jsonb_build_object('name', n);
end $$;

-- учитель: uid приходит из проверенного входа в кабинет
create or replace function public.tg_link_teacher(b text, t bigint, uid uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare x record;
begin
  select id, name into x from teachers where user_id = uid and _tg_serves(b, id);
  if x.id is null then return jsonb_build_object('err', 'bad'); end if;
  insert into tg_people (bot, tg_id, role, teacher_id) values (b, t, 'teacher', x.id)
  on conflict (bot, tg_id, role) do update set teacher_id = excluded.teacher_id, blocked = false, linked_at = now();
  insert into tg_times (teacher_id) values (x.id) on conflict do nothing;
  return jsonb_build_object('name', x.name);
end $$;

create or replace function public.tg_unlink(b text, t bigint, r text) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from tg_people where bot = b and tg_id = t and role = r;
  if not exists (select 1 from tg_people where bot = b and tg_id = t) then delete from tg_queue where bot = b and chat_id = t; delete from tg_hits where bot = b and who = t;
  elsif r = 'student' then delete from tg_queue where bot = b and chat_id = t and student_id is not null; end if;
end $$;

create or replace function public.tg_pref(b text, t bigint, k text, v boolean) returns jsonb
language sql security definer set search_path = public as $$
  update tg_people set prefs = prefs || jsonb_build_object(k, v) where bot = b and tg_id = t and role = 'student' and k in ('day','rem','rep') returning prefs
$$;
create or replace function public.tg_block(b text, t bigint, v boolean) returns void
language sql security definer set search_path = public as $$ update tg_people set blocked = v where bot = b and tg_id = t $$;

create or replace function public._tg_code_changed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  delete from tg_queue where student_id = new.student_id and state in ('wait','ask');
  delete from tg_people where student_id = new.student_id;
  return null;
end $$;
create trigger tg_code_changed after update of code on public.student_codes for each row when (old.code is distinct from new.code) execute function public._tg_code_changed();

-- ───────── группы ─────────
create or replace function public._tg_group(b text, t bigint, gkey text) returns uuid   -- группа этого учителя
language sql stable security definer set search_path = public as $$
  select g.id from tg_people p join groups g on g.teacher_id = p.teacher_id
  where p.bot = b and p.tg_id = t and p.role = 'teacher' and g.key = gkey and not g.archived and _tg_serves(b, g.teacher_id)
$$;
create or replace function public.tg_group_code(b text, t bigint, gkey text) returns text
language plpgsql security definer set search_path = public as $$
declare gid uuid := _tg_group(b, t, gkey); c text;
begin
  if gid is null then return null; end if;
  delete from tg_codes where until < now() or (bot = b and group_id = gid);
  c := 'g_' || _new_code() || left(_new_code(), 4);
  insert into tg_codes (code, bot, group_id) values (c, b, gid);
  return c;
end $$;
create or replace function public.tg_bind(b text, chat bigint, c text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare gid uuid; r record;
begin
  delete from tg_codes where code = c and bot = b and until > now() returning group_id into gid;   -- код срабатывает один раз
  if gid is null then return jsonb_build_object('err', 'code'); end if;
  delete from tg_chats where bot = b and (chat_id = chat or group_id = gid);
  insert into tg_chats (bot, group_id, chat_id) values (b, gid, chat);
  select g.name, (select tg_id from tg_people p where p.bot = b and p.teacher_id = g.teacher_id and p.role = 'teacher' order by linked_at desc limit 1) tg into r from groups g where g.id = gid;
  return jsonb_build_object('group', r.name, 'teacher', r.tg);
end $$;
-- бота удалили из чата: сказать учителю, ожидающее не слать
create or replace function public.tg_gone(b text, chat bigint) returns jsonb
language plpgsql security definer set search_path = public as $$
declare r record;
begin
  update tg_chats c set gone = true from groups g where g.id = c.group_id and c.bot = b and c.chat_id = chat and not c.gone
    returning g.name, g.teacher_id, c.group_id into r;
  if r.group_id is null then return null; end if;
  update tg_queue set state = 'skip', err = 'бота нет в чате' where bot = b and chat_id = chat and state in ('wait','ask');
  return jsonb_build_object('group', r.name, 'teacher', (select tg_id from tg_people p where p.bot = b and p.teacher_id = r.teacher_id and p.role = 'teacher' order by linked_at desc limit 1));
end $$;
create or replace function public.tg_moved(b text, was bigint, now_ bigint) returns void   -- обычная группа стала супергруппой: номер чата другой
language plpgsql security definer set search_path = public as $$
begin
  if exists (select 1 from tg_chats where bot = b and chat_id = now_) then return; end if;
  update tg_chats set chat_id = now_ where bot = b and chat_id = was;
  update tg_queue set chat_id = now_ where bot = b and chat_id = was and state in ('wait','ask','sending');
end $$;
create or replace function public.tg_rule(b text, t bigint, gkey text, k text, m text) returns boolean
language plpgsql security definer set search_path = public as $$
declare gid uuid := _tg_group(b, t, gkey);
begin
  if gid is null then return false; end if;
  insert into tg_rules (group_id, kind, mode) values (gid, k, m) on conflict (group_id, kind) do update set mode = excluded.mode;
  if m = 'off' then update tg_queue set state = 'skip', err = 'выключено' where group_id = gid and kind = k and state in ('ask','wait'); end if;
  return true;
end $$;
create or replace function public.tg_time(b text, t bigint, v time) returns void
language sql security definer set search_path = public as $$
  insert into tg_times (teacher_id, day_at) select teacher_id, v from tg_people where bot = b and tg_id = t and role = 'teacher'
  on conflict (teacher_id) do update set day_at = excluded.day_at
$$;
-- что видит учитель в боте
create or replace function public.tg_panel(b text, t bigint) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('name', x.name, 'day_at', to_char(coalesce(tt.day_at, '19:00'), 'HH24:MI'),
    'groups', coalesce((select jsonb_agg(jsonb_build_object('key', g.key, 'name', g.name,
        'chat', (select case when c.gone then 'gone' else 'on' end from tg_chats c where c.bot = b and c.group_id = g.id),
        'hw', coalesce((select mode from tg_rules r where r.group_id = g.id and r.kind = 'hw'), 'ask'),
        'day', coalesce((select mode from tg_rules r where r.group_id = g.id and r.kind = 'day'), 'ask'),
        'size', (select count(*) from students s where s.group_id = g.id),
        'out', coalesce((select jsonb_agg(s.name order by s.name) from students s where s.group_id = g.id
                 and not exists (select 1 from tg_people q where q.bot = b and q.student_id = s.id and not q.blocked)), '[]')) order by g.sort, g.created_at)
      from groups g where g.teacher_id = x.id and not g.archived), '[]'))
  from tg_people p join teachers x on x.id = p.teacher_id left join tg_times tt on tt.teacher_id = x.id
  where p.bot = b and p.tg_id = t and p.role = 'teacher' and _tg_serves(b, x.id)
$$;

-- ───────── личные дополнительные задания (personal_tasks) ─────────
-- Заметка учителя (note) отсюда не выходит никогда; причина — только у заданий за поведение и только в личное сообщение этому ученику.
create or replace function public._tg_extras(g uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'sid', t.student_id, 'kind', t.kind, 'reason', case when t.kind = 'behavior' then t.reason end,
      'title', t.title, 'what', t.what, 'due', t.due, 'at', t.created_at, 'told', t.notified_at is not null, 'done', t.done_at, 'res', t.result) order by t.created_at), '[]')
  from personal_tasks t join students s on s.id = t.student_id
  where s.group_id = g and (t.created_at > now() - interval '7 days' or t.due >= current_date - 1 or t.done_at > now() - interval '2 days')
$$;
-- учитель убрал задание — от него ничего не остаётся и в очереди
create or replace function public._tg_extra_gone() returns trigger
language plpgsql security definer set search_path = public as $$
begin delete from tg_queue where dedup like 'ex%:' || old.id || '%'; return null; end $$;
create trigger tg_extra_gone after delete on public.personal_tasks for each row execute function public._tg_extra_gone();

-- Точно ли это задание всей группы. Личные задания могут однажды появиться и в assignments, поэтому правило обратное: объявляется
-- только строка, где заполнены лишь известные столбцы. Всё непонятное в группу не идёт и в её счёт не входит (число таких — unclear в tg_snapshot, функция пишет его в журнал ошибок).
create or replace function public._tg_common(a public.assignments) returns boolean
language sql stable security definer set search_path = public as $$
  select a.group_id is not null and not exists (
    select 1 from jsonb_each(jsonb_strip_nulls(to_jsonb(a) - array['code','teacher_id','group_id','title','chapter','lessons','steps','rules','due','created_at'])) x
    where x.value not in ('false'::jsonb, '[]'::jsonb, '{}'::jsonb, '""'::jsonb))
$$;

-- ───────── всё, из чего функция составляет сообщения ─────────
create or replace function public.tg_snapshot(b text, at timestamptz default now()) returns jsonb
language sql stable security definer set search_path = public as $$
  with d as (select (at at time zone 'Asia/Tashkent')::date as today)
  select coalesce(jsonb_agg(jsonb_build_object(
    'id', g.id, 'key', g.key, 'name', g.name, 'days', to_jsonb(g.days), 'back', g.extra ->> 'back',
    'chat', (select case when not c.gone then jsonb_build_object('id', c.chat_id, 'at', c.bound_at) end from tg_chats c where c.bot = b and c.group_id = g.id),
    'teacher', (select p.tg_id from tg_people p where p.bot = b and p.teacher_id = g.teacher_id and p.role = 'teacher' and not p.blocked order by p.linked_at desc limit 1),
    'hw', coalesce((select mode from tg_rules r where r.group_id = g.id and r.kind = 'hw'), 'ask'),
    'day', coalesce((select mode from tg_rules r where r.group_id = g.id and r.kind = 'day'), 'ask'),
    'day_at', to_char(coalesce((select day_at from tg_times x where x.teacher_id = g.teacher_id), '19:00'), 'HH24:MI'),
    'size', (select count(*) from students s where s.group_id = g.id),
    -- два последних урока: сегодняшний и предыдущий (на нём задана домашка, которую сегодня проверяли)
    'lessons', coalesce((select jsonb_agg(jsonb_build_object('d', l.date, 'topic', (select title from plan_topics p where p.group_id = g.id and p.key = l.topic_key),
          'hw', l.hw, 'items', l.hw_items, 'fin', l.finished, 'at', l.updated_at, 'wt', l.work_type,
          'yes', (select count(*) from homework_status h where h.lesson_id = l.id and h.done), 'no', (select count(*) from homework_status h where h.lesson_id = l.id and not h.done),
          'any', exists (select 1 from marks m where m.lesson_id = l.id)) order by l.date desc)
        from (select * from lessons l0, d where l0.group_id = g.id and l0.date <= d.today and not coalesce((l0.extra ->> 'sample')::boolean, false) order by l0.date desc limit 2) l), '[]'),
    'tasks', coalesce((select jsonb_agg(jsonb_build_object('code', a.code, 'title', a.title, 'due', a.due, 'at', a.created_at, 'steps', a.steps,
          'done', (select count(distinct s.id) from students s join attempts t on t.student_name = s.name and t.assignment_code = a.code and t.finished_at is not null where s.group_id = g.id)) order by a.created_at)
        from assignments a, d where a.group_id = g.id and _tg_common(a) and (a.created_at > at - interval '2 days' or a.due >= d.today)), '[]'),
    'unclear', (select count(*) from assignments a where a.group_id = g.id and not _tg_common(a) and a.created_at > at - interval '2 days'),
    'extras', _tg_extras(g.id),
    'topics', coalesce((select jsonb_agg(jsonb_build_object('t', p.title, 'ch', p.book ->> 'ch') order by p.sort) from plan_topics p where p.group_id = g.id and p.status = 'done'), '[]'),
    'people', coalesce((select jsonb_agg(jsonb_build_object('tg', p.tg_id, 'sid', s.id, 'name', s.name, 'prefs', p.prefs,
          'today', (select jsonb_build_object('m', m.mark, 'ab', m.absent) from lessons l join marks m on m.lesson_id = l.id, d where l.group_id = g.id and l.date = d.today and m.student_id = s.id),
          'prev', (select h.done from homework_status h where h.student_id = s.id and h.lesson_id = (select l.id from lessons l, d where l.group_id = g.id and l.date < d.today order by l.date desc limit 1)),
          'left', coalesce((select jsonb_agg(a.code) from assignments a, d where a.group_id = g.id and _tg_common(a) and a.due >= d.today
                    and not exists (select 1 from attempts t where t.assignment_code = a.code and t.student_name = s.name and t.finished_at is not null)), '[]')))
        from tg_people p join students s on s.id = p.student_id where p.bot = b and p.role = 'student' and not p.blocked and s.group_id = g.id), '[]'),
    'names', (select jsonb_object_agg(s.id, s.name) from students s where s.group_id = g.id),
    -- что уже стоит в очереди по этой группе: чтобы заметить изменённую домашку
    'queue', coalesce((select jsonb_object_agg(q.dedup, jsonb_build_object('s', q.state, 'sig', q.sig, 'mid', q.message_id)) from tg_queue q where q.bot = b and q.group_id = g.id and q.kind in ('hw','day') and q.at > at - interval '4 days'), '{}')
  )), '[]')
  from groups g where not g.archived and _tg_serves(b, g.teacher_id)
$$;

-- ───────── очередь ─────────
-- [{kind, dedup, chat, sig, body, state, gid, sid, due, until, edit, pre:{chat, body}}] — новые строки; повтор ключа не добавляет ничего.
-- Если текст того, что ещё не ушло, изменился, строка обновляется, а учителю уходит новый предпросмотр.
create or replace function public.tg_put(b text, items jsonb) returns int
language plpgsql security definer set search_path = public as $$
declare i jsonb; qid bigint; n int := 0; was text;
begin
  for i in select * from jsonb_array_elements(items) loop
    qid := null; was := null;
    insert into tg_queue (bot, chat_id, kind, dedup, sig, body, state, edit_mid, group_id, student_id, due_at, until)
    values (b, (i ->> 'chat')::bigint, i ->> 'kind', i ->> 'dedup', coalesce(i ->> 'sig', ''), i -> 'body', coalesce(i ->> 'state', 'wait'), (i ->> 'edit')::bigint,
            (i ->> 'gid')::uuid, (i ->> 'sid')::uuid, coalesce((i ->> 'due')::timestamptz, now()), (i ->> 'until')::timestamptz)
    on conflict (bot, dedup) do nothing returning id into qid;
    if qid is null then
      update tg_queue set body = i -> 'body', sig = i ->> 'sig' where bot = b and dedup = i ->> 'dedup' and state in ('ask','wait') and sig <> coalesce(i ->> 'sig', '') returning id, state into qid, was;
      if qid is null then continue; end if;
    end if;
    n := n + 1;
    if i ? 'pre' and coalesce(was, 'ask') = 'ask' then
      insert into tg_queue (bot, chat_id, kind, dedup, body, ref, group_id, until, due_at)
      values (b, (i -> 'pre' ->> 'chat')::bigint, 'pre', 'pre:' || (i ->> 'dedup') || ':' || (i ->> 'sig'), i -> 'pre' -> 'body', qid, (i ->> 'gid')::uuid, (i ->> 'until')::timestamptz, coalesce((i ->> 'due')::timestamptz, now()))
      on conflict do nothing;
    end if;
  end loop;
  return n;
end $$;

-- взять к отправке: строка помечается до отправки. Сначала — кому уже незачем: отвязался, выключил, бота нет в чате, время прошло
create or replace function public.tg_take(b text, lim int default 20, tm timestamptz default now()) returns jsonb
language plpgsql security definer set search_path = public as $$
declare out jsonb;
begin
  if not (select is_on from tg_bots where id = b) then return '[]'; end if;
  update tg_queue set state = 'skip', err = 'поздно' where bot = b and state in ('wait','ask') and until < tm;
  update tg_queue q set state = 'skip', err = 'не подключён' where q.bot = b and q.state = 'wait' and q.student_id is not null and q.kind in ('me','rem','rep','ex')
    and not exists (select 1 from tg_people p where p.bot = b and p.tg_id = q.chat_id and p.student_id = q.student_id and not p.blocked
                    and coalesce((p.prefs ->> case q.kind when 'me' then 'day' else q.kind end)::boolean, true));
  update tg_queue set state = 'unsure', err = 'связь оборвалась' where bot = b and state = 'sending' and at < now() - interval '5 minutes';
  with t as (select id from tg_queue where bot = b and state = 'wait' and due_at <= tm order by due_at, id limit lim for update skip locked),
    u as (update tg_queue q set state = 'sending', tries = tries + 1, at = now() from t where q.id = t.id returning q.*)
    select jsonb_agg(jsonb_build_object('id', id, 'chat', chat_id, 'kind', kind, 'body', body, 'edit', edit_mid, 'ref', ref,
      'sig', (select sig from tg_queue r where r.id = u.ref), 'tries', tries, 'gid', group_id) order by id) into out from u;
  return coalesce(out, '[]');
end $$;

create or replace function public.tg_done(qid bigint, st text, mid bigint default null, e text default null, again int default null) returns void
language plpgsql security definer set search_path = public as $$
declare q record;
begin
  update tg_queue set state = st, message_id = coalesce(mid, message_id), err = left(e, 80), sent_at = case when st = 'sent' then now() else sent_at end,
    due_at = case when st = 'wait' then now() + make_interval(secs => coalesce(again, 30)) else due_at end
  where id = qid and state = 'sending' returning kind, dedup, state into q;
  if q.state <> 'sent' then return; end if;
  if q.kind = 'ex' then update personal_tasks set notified_at = now() where id = split_part(q.dedup, ':', 2)::uuid and notified_at is null; end if;
  if q.kind in ('me','rem','ex','note','pre') then update tg_queue set body = '{}' where id = qid; end if;   -- личное в базе не остаётся
end $$;

-- учитель нажал под предпросмотром: send, skip или auto. Срабатывает один раз; старый вариант текста не отправить
create or replace function public.tg_decide(b text, t bigint, qid bigint, s text, act text, tm timestamptz default now()) returns text
language plpgsql security definer set search_path = public as $$
declare q record;
begin
  select q0.* into q from tg_queue q0 join groups g on g.id = q0.group_id join tg_people p on p.teacher_id = g.teacher_id and p.bot = b and p.tg_id = t and p.role = 'teacher'
    where q0.id = qid and q0.bot = b for update of q0;
  if q.id is null then return 'none'; end if;
  if q.state <> 'ask' then return case when q.state in ('wait','sending','sent') then 'already' else q.state end; end if;
  if q.sig <> s then return 'old'; end if;
  if q.until < tm then update tg_queue set state = 'skip', err = 'поздно' where id = qid; return 'late'; end if;
  if act = 'auto' then insert into tg_rules (group_id, kind, mode) values (q.group_id, q.kind, 'auto') on conflict (group_id, kind) do update set mode = 'auto'; end if;
  update tg_queue set state = case when act = 'skip' then 'skip' else 'wait' end, due_at = greatest(due_at, now()) where id = qid;
  return act;
end $$;

-- уборка: тексты группам — неделя (личные стёрты сразу после отправки), строки — два месяца, остальное — дни
create or replace function public.tg_clean() returns void
language sql security definer set search_path = public as $$
  update tg_queue set body = '{}' where state not in ('ask','wait','sending') and at < now() - interval '7 days' and body <> '{}';
  delete from tg_queue where at < now() - interval '60 days';
  delete from tg_seen where at < now() - interval '3 days';
  delete from tg_hits where since < now() - interval '2 days';
  delete from tg_codes where until < now();
$$;

-- есть ли работа прямо сейчас (чтобы зря не будить функцию)
create or replace function public.tg_busy(b text) returns boolean
language sql stable security definer set search_path = public as $$
  select (select is_on from tg_bots where id = b) and (extract(minute from now())::int % 5 = 0
    or exists (select 1 from tg_queue where bot = b and state = 'wait' and due_at <= now())
    or exists (select 1 from assignments where created_at > now() - interval '2 minutes'))
$$;

do $$ declare f record; begin
  for f in select p.oid::regprocedure sg from pg_proc p where p.pronamespace = 'public'::regnamespace and (p.proname like 'tg\_%' or p.proname like '\_tg\_%') loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sg);
    execute format('grant execute on function %s to service_role', f.sg);
  end loop;
end $$;

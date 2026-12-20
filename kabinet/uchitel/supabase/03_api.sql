-- Кабинет учителя: функции, через которые работает страница кабинета.
-- Кабинет хранит группу одним документом (как в localStorage); база раскладывает его по таблицам
-- (группа, ученики, темы плана, уроки, отметки, домашка) и обратно. Меняются только строки, которые правда изменились,
-- поэтому в журнал изменений попадают только настоящие правки.

-- ───────── документ группы → таблицы ─────────
create or replace function public._save_group(tid uuid, gkey text, doc jsonb, gsort int default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare gid uuid; r record; L jsonb; lid uuid; dd date;
  skeys text[] := '{}'; tkeys text[] := '{}'; dates date[] := '{}';
begin
  if tid is null then raise exception 'not teacher'; end if;
  if gkey is null or gkey !~ '^[A-Za-z0-9_-]{1,32}$' then raise exception 'bad group key'; end if;
  if jsonb_typeof(doc -> 'students') is distinct from 'array' or jsonb_typeof(doc -> 'topics') is distinct from 'array'
     or jsonb_typeof(doc -> 'lessons') is distinct from 'object' then raise exception 'bad group document'; end if;

  insert into public.groups (teacher_id, subject_id, key, short, name, color, days, time, sort, extra)
  values (tid, (select id from public.subjects where name = 'Русский язык'), gkey,
          left(coalesce(nullif(doc ->> 'short',''), regexp_replace(coalesce(doc ->> 'name', gkey), '^Группа\s+', '')), 40),
          left(coalesce(nullif(doc ->> 'name',''), gkey), 120), left(doc ->> 'color', 20),
          (select coalesce(array_agg(x::smallint), '{}') from jsonb_array_elements_text(coalesce(doc -> 'days','[]')) x where x ~ '^[0-6]$'),
          case when doc ->> 'time' ~ '^\d{2}:\d{2}$' then doc ->> 'time' end,
          coalesce(gsort, 0),
          doc - array['id','short','name','color','days','time','topics','students','lessons'])
  on conflict (teacher_id, key) do update set
    short = excluded.short, name = excluded.name, color = excluded.color, days = excluded.days, time = excluded.time,
    sort = coalesce(gsort, public.groups.sort), extra = excluded.extra, archived = false, updated_at = now()
  where (public.groups.short, public.groups.name, public.groups.color, public.groups.days, public.groups.time, public.groups.extra, public.groups.archived, public.groups.sort)
        is distinct from (excluded.short, excluded.name, excluded.color, excluded.days, excluded.time, excluded.extra, false, coalesce(gsort, public.groups.sort));
  select id into gid from public.groups where teacher_id = tid and key = gkey;

  -- ученики
  for r in select value v, ordinality n from jsonb_array_elements(doc -> 'students') with ordinality loop
    if coalesce(r.v ->> 'id','') = '' or coalesce(trim(r.v ->> 'name'),'') = '' then continue; end if;
    skeys := skeys || (r.v ->> 'id');
    insert into public.students (group_id, key, name, notes, sort, extra)
    values (gid, left(r.v ->> 'id', 64), left(trim(r.v ->> 'name'), 120), coalesce(r.v -> 'notes','[]'), r.n, r.v - array['id','name','notes'])
    on conflict (group_id, key) do update set name = excluded.name, notes = excluded.notes, sort = excluded.sort, extra = excluded.extra
    where (public.students.name, public.students.notes, public.students.sort, public.students.extra)
          is distinct from (excluded.name, excluded.notes, excluded.sort, excluded.extra);
  end loop;
  delete from public.students where group_id = gid and key <> all (skeys);

  -- темы плана
  for r in select value v, ordinality n from jsonb_array_elements(doc -> 'topics') with ordinality loop
    if coalesce(r.v ->> 'id','') = '' then continue; end if;
    tkeys := tkeys || (r.v ->> 'id');
    insert into public.plan_topics (group_id, key, title, n_lessons, status, book, sort, extra)
    values (gid, left(r.v ->> 'id', 64), left(coalesce(r.v ->> 'title',''), 300),
            case when r.v ->> 'n' ~ '^\d{1,2}$' then (r.v ->> 'n')::int else 1 end,
            case when r.v ->> 'status' in ('done','now','next') then r.v ->> 'status' else 'next' end,
            r.v -> 'book', r.n, r.v - array['id','title','n','status','book'])
    on conflict (group_id, key) do update set title = excluded.title, n_lessons = excluded.n_lessons, status = excluded.status,
      book = excluded.book, sort = excluded.sort, extra = excluded.extra
    where (public.plan_topics.title, public.plan_topics.n_lessons, public.plan_topics.status, public.plan_topics.book, public.plan_topics.sort, public.plan_topics.extra)
          is distinct from (excluded.title, excluded.n_lessons, excluded.status, excluded.book, excluded.sort, excluded.extra);
  end loop;
  delete from public.plan_topics where group_id = gid and key <> all (tkeys);

  -- уроки, отметки, домашка
  for r in select key k, value v from jsonb_each(doc -> 'lessons') loop
    if r.k !~ '^\d{4}-\d{2}-\d{2}$' or jsonb_typeof(r.v) <> 'object' then continue; end if;
    dd := r.k::date; L := r.v; dates := dates || dd;
    insert into public.lessons (group_id, date, topic_key, work_type, steps, hw, hw_items, note, finished, extra)
    values (gid, dd, left(L ->> 'topicId', 64), left(coalesce(nullif(L ->> 'wt',''), 'u'), 8), coalesce(L -> 'steps','[]'),
            left(coalesce(L ->> 'hw',''), 4000), coalesce(L -> 'hwItems','[]'), left(coalesce(L ->> 'note',''), 4000),
            coalesce((L ->> 'fin')::boolean, false),
            L - array['topicId','wt','steps','hw','hwItems','note','fin','marks','absent','dots','done'])
    on conflict (group_id, date) do update set topic_key = excluded.topic_key, work_type = excluded.work_type, steps = excluded.steps,
      hw = excluded.hw, hw_items = excluded.hw_items, note = excluded.note, finished = excluded.finished, extra = excluded.extra, updated_at = now()
    where (public.lessons.topic_key, public.lessons.work_type, public.lessons.steps, public.lessons.hw, public.lessons.hw_items, public.lessons.note, public.lessons.finished, public.lessons.extra)
          is distinct from (excluded.topic_key, excluded.work_type, excluded.steps, excluded.hw, excluded.hw_items, excluded.note, excluded.finished, excluded.extra);
    select id into lid from public.lessons where group_id = gid and date = dd;

    insert into public.marks (lesson_id, student_id, mark, absent, ask)
    select lid, st.id,
           case when (L -> 'marks' ->> st.key) ~ '^[2-5]$' then (L -> 'marks' ->> st.key)::smallint end,
           coalesce(L -> 'absent','[]') ? st.key, coalesce(L -> 'dots','[]') ? st.key
    from public.students st
    where st.group_id = gid and ((L -> 'marks' ->> st.key) ~ '^[2-5]$' or coalesce(L -> 'absent','[]') ? st.key or coalesce(L -> 'dots','[]') ? st.key)
    on conflict (lesson_id, student_id) do update set mark = excluded.mark, absent = excluded.absent, ask = excluded.ask
    where (public.marks.mark, public.marks.absent, public.marks.ask) is distinct from (excluded.mark, excluded.absent, excluded.ask);
    delete from public.marks m using public.students st
    where m.lesson_id = lid and st.id = m.student_id
      and not ((L -> 'marks' ->> st.key) ~ '^[2-5]$' or coalesce(L -> 'absent','[]') ? st.key or coalesce(L -> 'dots','[]') ? st.key);

    insert into public.homework_status (lesson_id, student_id, done)
    select lid, st.id, (L -> 'done' ->> st.key)::boolean
    from public.students st
    where st.group_id = gid and jsonb_typeof(L -> 'done' -> st.key) = 'boolean'
    on conflict (lesson_id, student_id) do update set done = excluded.done
    where public.homework_status.done is distinct from excluded.done;
    delete from public.homework_status h using public.students st
    where h.lesson_id = lid and st.id = h.student_id and jsonb_typeof(L -> 'done' -> st.key) is distinct from 'boolean';
  end loop;
  delete from public.lessons where group_id = gid and date <> all (dates);
  return gid;
end $$;

-- ───────── таблицы → документ группы ─────────
create or replace function public._group_doc(gid uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select g.extra || jsonb_build_object(
    'id', g.key, 'short', g.short, 'name', g.name, 'color', g.color, 'days', to_jsonb(g.days), 'time', g.time,
    'topics', coalesce((select jsonb_agg(t.extra || jsonb_build_object('id', t.key, 'title', t.title, 'n', t.n_lessons, 'status', t.status)
                                 || case when t.book is not null then jsonb_build_object('book', t.book) else '{}'::jsonb end order by t.sort)
                        from public.plan_topics t where t.group_id = g.id), '[]'::jsonb),
    'students', coalesce((select jsonb_agg(s.extra || jsonb_build_object('id', s.key, 'name', s.name, 'notes', s.notes) order by s.sort)
                          from public.students s where s.group_id = g.id), '[]'::jsonb),
    'lessons', coalesce((select jsonb_object_agg(l.date::text, l.extra || jsonb_build_object(
          'topicId', l.topic_key, 'wt', l.work_type, 'steps', l.steps, 'hw', l.hw, 'hwItems', l.hw_items, 'note', l.note, 'fin', l.finished,
          'marks',  coalesce((select jsonb_object_agg(st.key, m.mark) from public.marks m join public.students st on st.id = m.student_id where m.lesson_id = l.id and m.mark is not null), '{}'::jsonb),
          'absent', coalesce((select jsonb_agg(st.key) from public.marks m join public.students st on st.id = m.student_id where m.lesson_id = l.id and m.absent), '[]'::jsonb),
          'dots',   coalesce((select jsonb_agg(st.key) from public.marks m join public.students st on st.id = m.student_id where m.lesson_id = l.id and m.ask), '[]'::jsonb),
          'done',   coalesce((select jsonb_object_agg(st.key, h.done) from public.homework_status h join public.students st on st.id = h.student_id where h.lesson_id = l.id), '{}'::jsonb)))
        from public.lessons l where l.group_id = g.id), '{}'::jsonb))
  from public.groups g where g.id = gid;
$$;

-- ───────── что вызывает кабинет ─────────
-- после входа: привязать учётную запись к учителю по подтверждённому e-mail
create or replace function public.kab_claim() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := (select auth.uid()); em text;
begin
  if uid is null then raise exception 'not signed in'; end if;
  if not exists (select 1 from public.teachers where user_id = uid) then
    select lower(email) into em from auth.users where id = uid and email_confirmed_at is not null;
    if em is not null then update public.teachers set user_id = uid where lower(email) = em and user_id is null; end if;
  end if;
  return (select jsonb_build_object('name', name, 'is_admin', is_admin) from public.teachers where user_id = uid);
end $$;

create or replace function public.kab_load() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare tid uuid := public.me();
begin
  if tid is null then return jsonb_build_object('teacher', null); end if;
  return jsonb_build_object(
    'teacher', (select jsonb_build_object('name', name, 'is_admin', is_admin) from public.teachers where id = tid),
    'order',   coalesce((select jsonb_agg(key order by sort, created_at) from public.groups where teacher_id = tid and not archived), '[]'::jsonb),
    'groups',  coalesce((select jsonb_object_agg(key, public._group_doc(id)) from public.groups where teacher_id = tid and not archived), '{}'::jsonb));
end $$;

create or replace function public.kab_save_group(gkey text, doc jsonb, gsort int default null) returns timestamptz
language plpgsql security definer set search_path = public as $$
begin
  if public.me() is null then raise exception 'not teacher'; end if;
  if octet_length(doc::text) > 2000000 then raise exception 'document too large'; end if;
  perform public._save_group(public.me(), gkey, doc, gsort);
  return now();
end $$;

-- суперадмин: добавить учителя (вход — по этому e-mail)
create or replace function public.admin_add_teacher(em text, nm text, admin boolean default false) returns uuid
language plpgsql security definer set search_path = public as $$
declare tid uuid;
begin
  if not public.is_admin() then raise exception 'not admin'; end if;
  insert into public.teachers (email, name, is_admin) values (lower(trim(em)), trim(nm), admin)
  on conflict (email) do update set name = excluded.name returning id into tid;
  return tid;
end $$;

-- ошибки: пишет и кабинет, и страница заданий (без входа); не больше 20 в минуту и 2000 в сутки
create or replace function public.log_error(src text, msg text, detail jsonb default '{}', page text default null, ua text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if (select count(*) from public.errors where at > now() - interval '1 minute') >= 20 then return; end if;
  if (select count(*) from public.errors where at > now() - interval '1 day') >= 2000 then return; end if;
  insert into public.errors (source, message, detail, url, user_agent, actor, teacher_id)
  values (left(coalesce(src,'?'), 40), left(coalesce(msg,'?'), 1000),
          case when octet_length(coalesce(detail,'{}')::text) <= 4000 then coalesce(detail,'{}') else '{}'::jsonb end,
          left(page, 300), left(ua, 200), (select auth.uid()), public.me());
end $$;

-- права на функции: anon — только запись ошибок; учитель — свои функции; служебные — никому
revoke all on function public._save_group(uuid, text, jsonb, int), public._group_doc(uuid) from public, anon, authenticated;
revoke all on function public.me(), public.is_admin(), public.owns_group(uuid), public.owns_lesson(uuid),
  public.kab_claim(), public.kab_load(), public.kab_save_group(text, jsonb, int), public.admin_add_teacher(text, text, boolean),
  public.log_error(text, text, jsonb, text, text) from public, anon;
grant execute on function public.me(), public.is_admin(), public.owns_group(uuid), public.owns_lesson(uuid),
  public.kab_claim(), public.kab_load(), public.kab_save_group(text, jsonb, int), public.admin_add_teacher(text, text, boolean) to authenticated;
grant execute on function public.log_error(text, text, jsonb, text, text) to anon, authenticated;

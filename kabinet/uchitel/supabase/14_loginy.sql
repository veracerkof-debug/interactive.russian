-- Кабинет учителя: личный логин и пароль каждому ученику (слово владельца 01.01.2027: «Каждому ученику я скину их личный пароль
-- и логин, но те кто зарегался уже пусть остаются»). Кабинет — kab_14_loginy.
-- * Логин и пароль создаёт только учитель своей группы, кнопкой в кабинете (kab_issue). В базе — только хеш; пароль виден один раз, в ответе.
-- * Вход ученика — два поля (student_enter). Неверный логин и неверный пароль отвечают одинаково и за одно время; после 5 ошибок подряд
--   этот логин закрыт на 15 минут, и несуществующий тоже: по ответу нельзя узнать, есть ли такой логин. Имён ответ не содержит.
-- * Кто зарегистрировался сам (login is null), входит как раньше: код группы → имя → свой пароль. Их строки, входы и ссылки миграция не трогает.
-- * Самостоятельная регистрация по коду группы закрыта; список по коду группы показывает только тех, кто входит по-старому.
-- Порядок выкладки: сначала эта миграция, сразу за ней страницы. Старые страницы с новой базой: вошедшие входят как раньше.
-- Назад: функции из 11_ucheniki.sql, 12_vhod.sql, 13_imena.sql; столбцы и таблица никому не мешают.

alter table public.student_auth add column if not exists login text unique check (login ~ '^[a-z]{3,8}[2-9]{3}$');
alter table public.student_auth add column if not exists issued_at timestamptz;   -- когда учитель выдал пароль; null — ученик придумал сам

-- счётчик неверных попыток: по набранному логину, есть он или нет
create table if not exists public.entry_guard (
  login text primary key check (length(login) between 1 and 40),
  fails int not null default 0, locked_until timestamptz, at timestamptz not null default now()
);
alter table public.entry_guard enable row level security;
revoke all on public.entry_guard from anon, authenticated;

-- как набрали → как храним: регистр, пробелы и дефисы не важны, русская раскладка читается по звучанию (гора482 = gora482)
create or replace function public._entry_norm(t text) returns text
language sql immutable set search_path = public as $$
  select regexp_replace(translate(lower(coalesce(t, '')), 'абвгдезкмнопрсту', 'abvgdezkmnoprstu'), '[^a-z0-9]', '', 'g')
$$;
-- 64 спокойных слова: только буквы, которые по-русски и латиницей читаются одинаково
create or replace function public._entry_word() returns text
language sql volatile set search_path = public, extensions as $$
  select (string_to_array('voda gora rosa vesna sosna bereg veter ozero potok port parus most gorod zavod zamok zakat zvuk znak zont zerno katok kater kompas kosmos karta kedr sneg nebo more reka tuman grom sad dom doroga metro moneta motor okno ostrov otpusk paket pesok parom poezd povorot radar raduga raketa teatr stakan strana sumka urok utro uzor zabor marka mart avgust korona nota gamma kubok', ' '))
         [1 + get_byte(extensions.gen_random_bytes(1), 0) % 64]
$$;
create or replace function public._entry_digits(n int) returns text   -- без 0 и 1: их путают с o и l
language sql volatile set search_path = public, extensions as $$
  select string_agg((2 + get_byte(b, i) % 8)::text, '') from (select extensions.gen_random_bytes(n) b) x, generate_series(0, n - 1) i
$$;

-- ───────── ученик: вход ─────────
create or replace function public.student_enter(login text, pw text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare l text := left(public._entry_norm(login), 40); g record; a record; good boolean;
begin
  if l = '' then return jsonb_build_object('err', 'bad'); end if;
  delete from public.entry_guard e where e.at < now() - interval '1 day';
  delete from public.entry_guard e where e.login in (select x.login from public.entry_guard x order by x.at desc offset 5000);
  insert into public.entry_guard (login) values (l) on conflict do nothing;
  select * into g from public.entry_guard e where e.login = l for update;
  if g.locked_until > now() then return jsonb_build_object('err', 'locked'); end if;
  select sa.student_id, sa.pw_hash into a from public.student_auth sa join public.students s on s.id = sa.student_id join public.groups gr on gr.id = s.group_id
    where sa.login = l and not gr.archived;
  -- хеш считается и тогда, когда логина нет: ответ приходит за то же время
  good := extensions.crypt(left(public._entry_norm(pw), 72), coalesce(a.pw_hash, '$2a$10$7EqJtq98hPqEX7fNZaFWoOhi5Bx3J6gk0f5u4n4QHkE0DkK9m5z5e')) = a.pw_hash;
  if not coalesce(good, false) then
    update public.entry_guard e set at = now(),
      fails = case when g.fails + 1 >= 5 then 0 else g.fails + 1 end,
      locked_until = case when g.fails + 1 >= 5 then now() + interval '15 minutes' end
    where e.login = l;
    return jsonb_build_object('err', 'bad');
  end if;
  delete from public.entry_guard e where e.login = l;
  update public.student_auth sa set last_login = now() where sa.student_id = a.student_id;
  return jsonb_build_object('code', public._student_code(a.student_id), 'login', l);
end $$;

-- прежний вход по своему паролю — только для тех, кто зарегистрировался сам
create or replace function public.student_login(gshort text, skey text, pw text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; a record;
begin
  select s.id into sid from public.students s where s.group_id = public._group_by_short(gshort) and s.key = skey;
  if sid is null then return jsonb_build_object('err', 'name'); end if;
  select * into a from public.student_auth where student_id = sid for update;
  if a.student_id is null or a.login is not null then return jsonb_build_object('err', 'noreg'); end if;
  if a.locked_until > now() then return jsonb_build_object('err', 'locked', 'until', a.locked_until); end if;
  if a.pw_hash <> extensions.crypt(coalesce(pw, ''), a.pw_hash) then
    update public.student_auth set fails = fails + 1, locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' end where student_id = sid;
    return jsonb_build_object('err', 'pw', 'left', greatest(0, 4 - a.fails));
  end if;
  update public.student_auth set fails = 0, locked_until = null, last_login = now() where student_id = sid;
  return jsonb_build_object('code', public._student_code(sid));
end $$;

-- по коду группы видны только те, кто входит по-старому
create or replace function public.student_open(gshort text, gcode text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare gid uuid := public._group_by_short(gshort); g record;
begin
  if gid is null then return jsonb_build_object('err', 'group'); end if;
  select * into g from public.group_codes where group_id = gid for update;
  if g.group_id is null then return jsonb_build_object('err', 'nocode'); end if;
  if g.locked_until > now() then return jsonb_build_object('err', 'locked', 'until', g.locked_until); end if;
  if coalesce(trim(gcode), '') <> g.code then
    update public.group_codes set fails = fails + 1, locked_until = case when fails + 1 >= 20 then now() + interval '15 minutes' end where group_id = gid;
    return jsonb_build_object('err', 'code');
  end if;
  update public.group_codes set fails = 0, locked_until = null where group_id = gid and fails > 0;
  return jsonb_build_object('list', coalesce((select jsonb_agg(jsonb_build_object('k', s.key, 'n', s.name, 'reg', true) order by s.name)
    from public.students s join public.student_auth a on a.student_id = s.id where s.group_id = gid and a.login is null), '[]'));
end $$;

-- самостоятельная регистрация закрыта
create or replace function public.student_register(gshort text, skey text, gcode text, pw text) returns jsonb
language sql immutable set search_path = public as $$ select jsonb_build_object('err', 'closed') $$;

-- ───────── учитель ─────────
-- Выдать логин и пароль. Без renew — только тем, у кого входа ещё нет: остальные пропускаются, даже если их прислали.
-- renew — ровно одному: новый пароль (логин прежний), прежние входы и личная ссылка этого ученика перестают работать.
create or replace function public.kab_issue(gkey text, skeys text[], renew boolean default false) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare gid uuid; s record; a record; l text; p text; had boolean; out jsonb := '{}';
begin
  select id into gid from public.groups where key = gkey and teacher_id = public.me();
  if gid is null then raise exception 'no group'; end if;
  if renew and coalesce(array_length(skeys, 1), 0) <> 1 then raise exception 'renew is for one student'; end if;
  if coalesce(array_length(skeys, 1), 0) > 60 then raise exception 'too many'; end if;
  for s in select st.id, st.key from public.students st where st.group_id = gid and st.key = any (skeys) order by st.sort for update loop
    select * into a from public.student_auth where student_id = s.id for update;
    had := found;
    if had and not renew then continue; end if;
    l := a.login;
    while l is null loop
      l := public._entry_word() || public._entry_digits(3);
      if exists (select 1 from public.student_auth where login = l) then l := null; end if;
    end loop;
    p := public._entry_word() || '-' || public._entry_word() || '-' || public._entry_digits(4);
    insert into public.student_auth (student_id, login, pw_hash, issued_at)
    values (s.id, l, extensions.crypt(public._entry_norm(p), extensions.gen_salt('bf', 10)), now())
    on conflict (student_id) do update set login = excluded.login, pw_hash = excluded.pw_hash, issued_at = now(), fails = 0, locked_until = null, last_login = null;
    if had then update public.student_codes set code = public._new_code(), created_at = now() where student_id = s.id; end if;
    delete from public.entry_guard e where e.login = l;
    out := out || jsonb_build_object(s.key, jsonb_build_object('login', l, 'pw', p));
  end loop;
  return out;
end $$;

-- у кого какой вход: login пуст — зарегистрировался сам
create or replace function public.kab_student_auth(gkey text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(s.key, jsonb_build_object('at', coalesce(a.issued_at, a.created_at), 'last', a.last_login, 'login', a.login,
           'locked', coalesce(a.locked_until, e.locked_until) > now())), '{}')
  from public.groups g join public.students s on s.group_id = g.id join public.student_auth a on a.student_id = s.id
  left join public.entry_guard e on e.login = a.login
  where g.key = gkey and g.teacher_id = public.me()
$$;

-- «сбросить пароль» больше не вызывается: после него ученик не смог бы войти. Вместо него — новый пароль (kab_issue … renew)
revoke execute on function public.kab_reset_password(text, text) from authenticated;

-- ───────── страница ученика: расписание группы и первый день после каникул (groups.extra.back, если учитель его задал) ─────────
create or replace function public.student_view(c text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare s record;
begin
  if c is null or c !~ '^[a-z2-9]{12}$' then return null; end if;
  select st.id, st.name, st.group_id, g.name gname, g.days, g.time, g.extra ->> 'back' back into s
  from public.student_codes sc join public.students st on st.id = sc.student_id join public.groups g on g.id = st.group_id
  where sc.code = c and not g.archived;
  if s.id is null then return null; end if;
  return jsonb_build_object(
    'name', s.name, 'group', s.gname, 'days', to_jsonb(s.days), 'time', s.time, 'back', s.back,
    'agreed', exists (select 1 from public.agreements a where a.student_id = s.id),
    -- пройденные темы: из них страница ученика предлагает повторение на каникулах
    'topics', coalesce((select jsonb_agg(jsonb_build_object('t', p.title, 'ch', p.book ->> 'ch') order by p.sort)
               from public.plan_topics p where p.group_id = s.group_id and p.status = 'done'), '[]'),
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

revoke all on function public._entry_norm(text), public._entry_word(), public._entry_digits(int), public.student_enter(text, text), public.kab_issue(text, text[], boolean) from public, anon, authenticated;
grant execute on function public.student_enter(text, text) to anon, authenticated;
grant execute on function public.kab_issue(text, text[], boolean) to authenticated;

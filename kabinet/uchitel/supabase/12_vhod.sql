-- Кабинет учителя: вход учеников без почты, телефона и Google (слово владельца 23.12.2026: «дать возможность ребятам
-- регаться под их именами и входить в систему. Но без аккаунтов гугл», «без личной ссылки»).
-- Одна общая страница …/kabinet/uchenik/. Первый раз: группа → своё имя → код группы (учитель говорит его на уроке) → пароль.
-- Дальше: группа → имя → пароль. Имя, уже занятое кем-то, второй раз не занять; сбросить пароль может только учитель.
-- В базе — только хеш пароля (bcrypt). Неверные пароли: после 5 подряд вход для этого ученика закрыт на 15 минут;
-- неверный код группы: после 20 подряд регистрация в группе закрыта на 15 минут.
-- После входа страница получает код ученика (student_codes) и дальше работает через student_view, как раньше.

create table public.group_codes (
  group_id uuid primary key references public.groups(id) on delete cascade,
  code text not null check (code ~ '^[0-9]{6}$'),
  fails int not null default 0, locked_until timestamptz
);
create table public.student_auth (
  student_id uuid primary key references public.students(id) on delete cascade,
  pw_hash text not null,
  fails int not null default 0, locked_until timestamptz,
  created_at timestamptz not null default now(), last_login timestamptz
);
alter table public.group_codes enable row level security;
alter table public.student_auth enable row level security;
revoke all on public.group_codes, public.student_auth from anon, authenticated;

create or replace function public._group_by_short(gshort text) returns uuid
language sql stable security definer set search_path = public as $$
  select id from public.groups where upper(short) = upper(trim(gshort)) and not archived order by created_at limit 1
$$;

create or replace function public._student_code(sid uuid) returns text
language plpgsql security definer set search_path = public as $$
declare c text;
begin
  select code into c from public.student_codes where student_id = sid;
  if c is null then c := public._new_code(); insert into public.student_codes (student_id, code) values (sid, c); end if;
  return c;
end $$;

-- ученик: список имён группы и кто уже зарегистрирован
create or replace function public.student_roster(gshort text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('k', s.key, 'n', s.name, 'reg', a.student_id is not null) order by s.name), '[]')
  from public.students s left join public.student_auth a on a.student_id = s.id
  where s.group_id = public._group_by_short(gshort)
$$;

-- ученик: первый вход (регистрация)
create or replace function public.student_register(gshort text, skey text, gcode text, pw text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare gid uuid := public._group_by_short(gshort); g record; sid uuid;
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
  if pw is null or length(pw) < 6 or length(pw) > 72 then return jsonb_build_object('err', 'pw'); end if;
  select id into sid from public.students where group_id = gid and key = skey;
  if sid is null then return jsonb_build_object('err', 'name'); end if;
  if exists (select 1 from public.student_auth where student_id = sid) then return jsonb_build_object('err', 'taken'); end if;
  insert into public.student_auth (student_id, pw_hash, last_login) values (sid, extensions.crypt(pw, extensions.gen_salt('bf', 10)), now());
  return jsonb_build_object('code', public._student_code(sid));
end $$;

-- ученик: вход
create or replace function public.student_login(gshort text, skey text, pw text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare sid uuid; a record;
begin
  select s.id into sid from public.students s where s.group_id = public._group_by_short(gshort) and s.key = skey;
  if sid is null then return jsonb_build_object('err', 'name'); end if;
  select * into a from public.student_auth where student_id = sid for update;
  if a.student_id is null then return jsonb_build_object('err', 'noreg'); end if;
  if a.locked_until > now() then return jsonb_build_object('err', 'locked', 'until', a.locked_until); end if;
  if a.pw_hash <> extensions.crypt(coalesce(pw, ''), a.pw_hash) then
    update public.student_auth set fails = fails + 1, locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' end where student_id = sid;
    return jsonb_build_object('err', 'pw', 'left', greatest(0, 4 - a.fails));
  end if;
  update public.student_auth set fails = 0, locked_until = null, last_login = now() where student_id = sid;
  return jsonb_build_object('code', public._student_code(sid));
end $$;

-- учитель: код группы (создаётся при первом запросе) и новый код
create or replace function public.kab_group_code(gkey text, renew boolean default false) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare gid uuid; c text := lpad((('x' || encode(extensions.gen_random_bytes(4), 'hex'))::bit(32)::bigint % 1000000)::text, 6, '0');
begin
  select id into gid from public.groups where key = gkey and teacher_id = public.me();
  if gid is null then raise exception 'no group'; end if;
  if renew then
    insert into public.group_codes (group_id, code) values (gid, c) on conflict (group_id) do update set code = excluded.code, fails = 0, locked_until = null;
  else
    insert into public.group_codes (group_id, code) values (gid, c) on conflict (group_id) do nothing;
  end if;
  return (select code from public.group_codes where group_id = gid);
end $$;

-- учитель: кто из группы уже зарегистрирован
create or replace function public.kab_student_auth(gkey text) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_object_agg(s.key, jsonb_build_object('at', a.created_at, 'last', a.last_login, 'locked', a.locked_until > now())), '{}')
  from public.groups g join public.students s on s.group_id = g.id join public.student_auth a on a.student_id = s.id
  where g.key = gkey and g.teacher_id = public.me()
$$;

-- учитель: сбросить пароль ученика (ученик снова проходит первый вход с кодом группы; старый вход на его телефоне перестаёт работать)
create or replace function public.kab_reset_password(gkey text, skey text) returns void
language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  select s.id into sid from public.students s join public.groups g on g.id = s.group_id where g.key = gkey and g.teacher_id = public.me() and s.key = skey;
  if sid is null then raise exception 'no student'; end if;
  delete from public.student_auth where student_id = sid;
  update public.student_codes set code = public._new_code(), created_at = now() where student_id = sid;
end $$;


revoke all on function public._group_by_short(text), public._student_code(uuid), public.student_roster(text), public.student_register(text, text, text, text),
  public.student_login(text, text, text), public.kab_group_code(text, boolean), public.kab_student_auth(text), public.kab_reset_password(text, text) from public, anon;
grant execute on function public.student_roster(text), public.student_register(text, text, text, text), public.student_login(text, text, text) to anon, authenticated;
grant execute on function public.kab_group_code(text, boolean), public.kab_student_auth(text), public.kab_reset_password(text, text) to authenticated;

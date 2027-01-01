-- Кабинет учителя: список имён группы закрыт кодом группы (слово владельца 01.01.2027: «Да, закрой имена»).
-- Без верного кода группы база больше не отдаёт имена учеников никому без входа:
--   student_open(gshort, gcode) — имена группы только при верном коде; неверный код считается как попытка
--     (20 подряд — вход в группу закрыт на 15 минут, тот же счётчик, что у первого входа);
--   student_roster(gshort) — удалена (отдавала имена без кода);
--   get_assignment(c, s) — задание по коду; имя отдаёт только одно — самого ученика, если передан его код входа s.
-- Уже зарегистрированные ученики входят по своему паролю, как раньше (student_login не менялась).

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
  return jsonb_build_object('list', coalesce((select jsonb_agg(jsonb_build_object('k', s.key, 'n', s.name, 'reg', a.student_id is not null) order by s.name)
    from public.students s left join public.student_auth a on a.student_id = s.id where s.group_id = gid), '[]'));
end $$;

drop function if exists public.student_roster(text);
drop function if exists public.get_assignment(text);

create or replace function public.get_assignment(c text, s text default null) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object('code', a.code, 'title', a.title, 'chapter', a.chapter, 'lessons', to_jsonb(a.lessons), 'steps', a.steps,
           'rules', a.rules, 'due', a.due, 'group_name', g.short,
           'students', coalesce((select jsonb_agg(st.name) from public.student_codes sc join public.students st on st.id = sc.student_id
                                 where sc.code = s and st.group_id = a.group_id), '[]'::jsonb))
  from public.assignments a left join public.groups g on g.id = a.group_id where a.code = c;
$$;

revoke all on function public.student_open(text, text), public.get_assignment(text, text) from public, anon;
grant execute on function public.student_open(text, text), public.get_assignment(text, text) to anon, authenticated;

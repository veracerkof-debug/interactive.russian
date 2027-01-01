-- Шаг 2: владелец уже написал пробному боту. Сделать его Telegram учительским для выдуманного учителя.
-- Отказ, если боту писал кто-то ещё: чужого учителем не сделать.
do $$
declare t bigint; k int;
begin
  select count(distinct who), min(who) into k, t from public.tg_hits where bot = 'test' and who > 0;
  if k <> 1 then raise exception 'боту писали % человек, нужен ровно один', k; end if;
  insert into public.tg_people (bot, tg_id, role, teacher_id) select 'test', t, 'teacher', teacher_id from public.tg_bots where id = 'test' on conflict (bot, tg_id, role) do nothing;
  insert into public.tg_times (teacher_id, day_at) select teacher_id, '12:00' from public.tg_bots where id = 'test' on conflict (teacher_id) do update set day_at = '12:00';
end $$;
select count(*) from public.tg_people where bot = 'test' and role = 'teacher';

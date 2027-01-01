-- Убрать проверку целиком: выдуманные учитель, группа, ученики, номера Telegram и очередь пробного бота. Настоящих данных не касается.
do $$
declare tid uuid;
begin
  select teacher_id into tid from public.tg_bots where id = 'test';
  if tid is null or (select user_id is not null or email is not null or name <> 'Проверка бота' from public.teachers where id = tid) then raise exception 'это не выдуманный учитель'; end if;
  update public.tg_bots set is_on = false, teacher_id = null where id = 'test';
  delete from public.tg_people where bot = 'test'; delete from public.tg_chats where bot = 'test'; delete from public.tg_codes where bot = 'test';
  delete from public.tg_queue where bot = 'test'; delete from public.tg_hits where bot = 'test'; delete from public.tg_seen where bot = 'test';
  delete from public.attempts where assignment_code in (select code from public.assignments where teacher_id = tid);
  delete from public.assignments where teacher_id = tid;
  delete from public.groups where teacher_id = tid;
  delete from public.teachers where id = tid;
end $$;
select count(*) as ostalos from public.teachers where name = 'Проверка бота';

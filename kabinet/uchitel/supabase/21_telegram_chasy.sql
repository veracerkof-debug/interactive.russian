-- Кабинет учителя: расписание бота. Кабинет — kab_21_telegram_chasy. Ставится последним, когда функция tg уже выложена.
-- Раз в минуту база смотрит, есть ли работа, и только тогда будит функцию: ~9 тысяч вызовов в месяц из 500 тысяч бесплатных.
create extension if not exists pg_cron;
create extension if not exists pg_net with schema extensions;

create or replace function public.tg_wake() returns void
language plpgsql security definer set search_path = public, extensions as $$
declare b record;
begin
  for b in select id, tick_key from public.tg_bots where is_on loop
    if public.tg_busy(b.id) then
      perform net.http_post(url := 'https://eutdwaqjgtvusyshenqo.supabase.co/functions/v1/tg/' || b.id || '/tick',
        headers := jsonb_build_object('Content-Type', 'application/json', 'x-tick', b.tick_key), body := '{}'::jsonb, timeout_milliseconds := 60000);
    end if;
  end loop;
end $$;
revoke all on function public.tg_wake() from public, anon, authenticated;

select cron.schedule('tg-minute', '* * * * *', 'select public.tg_wake()');
select cron.schedule('tg-clean', '17 22 * * *', 'select public.tg_clean()');   -- 03:17 по Самарканду

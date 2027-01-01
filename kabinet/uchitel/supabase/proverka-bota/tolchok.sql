-- Разбудить пробного бота сейчас, не дожидаясь минуты. Вместо tick — setup: первая настройка после ввода ключа.
select net.http_post(url := 'https://eutdwaqjgtvusyshenqo.supabase.co/functions/v1/tg/test/tick',
  headers := jsonb_build_object('Content-Type', 'application/json', 'x-tick', tick_key), body := '{}'::jsonb, timeout_milliseconds := 60000)
from public.tg_bots where id = 'test';
-- ответ: select status_code, content from net._http_response order by id desc limit 1;

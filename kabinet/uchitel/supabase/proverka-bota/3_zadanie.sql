-- Шаг 3: задание всей выдуманной группе. После расписания (или толчка tolchok.sql) владельцу приходит текст на проверку.
insert into public.assignments (code, teacher_id, group_id, title, chapter, lessons, due)
select 'PR' || upper(substr(public._new_code(), 1, 5)), g.teacher_id, g.id, 'Причастный оборот', 'prichastie', '{3}', (now() at time zone 'Asia/Tashkent')::date + 2
from public.groups g join public.tg_bots b on b.teacher_id = g.teacher_id and b.id = 'test' returning code;

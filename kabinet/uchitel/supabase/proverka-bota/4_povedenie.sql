-- Шаг 4: личное дополнительное задание за поведение — только выдуманной ученице, к чьему кабинету подключился владелец.
insert into public.personal_tasks (teacher_id, student_id, kind, reason, title, what, ref, due)
select g.teacher_id, s.id, 'behavior', 'разговаривал на уроке', 'Причастие: признаки', 'tr', '{"ch":"prichastie"}', (now() at time zone 'Asia/Tashkent')::date + 2
from public.students s join public.groups g on g.id = s.group_id join public.tg_bots b on b.teacher_id = g.teacher_id and b.id = 'test' where s.key = 'p1' returning id;

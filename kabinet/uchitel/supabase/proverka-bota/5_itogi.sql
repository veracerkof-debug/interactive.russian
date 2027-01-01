-- Шаг 5: сегодняшний урок проведён. Группе — итоги дня (сначала на проверку), ученице — её отметка лично.
with g as (select g.id from public.groups g join public.tg_bots b on b.teacher_id = g.teacher_id and b.id = 'test'),
  l as (insert into public.lessons (group_id, date, topic_key, hw, finished) select id, (now() at time zone 'Asia/Tashkent')::date, 't2', 'Повторить причастный оборот', true from g returning id, group_id)
insert into public.marks (lesson_id, student_id, mark) select l.id, s.id, 5 from l join public.students s on s.group_id = l.group_id and s.key = 'p1' returning mark;

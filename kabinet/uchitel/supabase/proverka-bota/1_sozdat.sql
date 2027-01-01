-- Живая проверка пробного бота, шаг 1: выдуманный учитель, группа «Проверка» и три выдуманных ученика. Настоящих групп не касается:
-- пробный бот видит только этого учителя (tg_bots.teacher_id), а настоящий бот его не видит. Отдаёт логин и пароль выдуманного ученика.
-- Ставится после kab_20_telegram. Убрать всё — 9_ubrat.sql.
do $$
declare tid uuid; gid uuid; sid uuid; l1 uuid; d date := (now() at time zone 'Asia/Tashkent')::date; n int := 0; x text;
begin
  if exists (select 1 from public.tg_bots where id = 'test' and teacher_id is not null) then raise exception 'проверка уже создана'; end if;
  insert into public.teachers (name) values ('Проверка бота') returning id into tid;
  insert into public.groups (teacher_id, key, short, name, days, time, sort, extra)
    values (tid, 'proverka', 'Проверка', 'Группа «Проверка»', '{0,1,2,3,4,5,6}', '08:30', 99, jsonb_build_object('back', d)) returning id into gid;
  foreach x in array array['Пробная Мадина','Пробный Артём','Пробный Тимур'] loop n := n + 1;
    insert into public.students (group_id, key, name, sort) values (gid, 'p' || n, x, n) returning id into sid;
    insert into public.student_codes (student_id, code) values (sid, public._new_code());
  end loop;
  insert into public.plan_topics (group_id, key, title, status, sort) values (gid, 't1', 'Причастие', 'done', 1), (gid, 't2', 'Причастный оборот', 'now', 2);
  insert into public.lessons (group_id, date, topic_key, hw, finished) values (gid, d - 1, 't1', 'Выучить признаки причастия', true) returning id into l1;
  insert into public.marks (lesson_id, student_id, mark) select l1, id, 4 from public.students where group_id = gid and key in ('p1','p2');
  insert into public.homework_status (lesson_id, student_id, done) select l1, id, key <> 'p3' from public.students where group_id = gid;
  update public.tg_bots set teacher_id = tid, is_on = true where id = 'test';
end $$;
with s as (select st.id from public.students st join public.groups g on g.id = st.group_id join public.tg_bots b on b.teacher_id = g.teacher_id and b.id = 'test' where st.key = 'p1'),
  n as materialized (select s.id, public._entry_word() || public._entry_digits(3) l, public._entry_word() || '-' || public._entry_word() || '-' || public._entry_digits(4) p from s),
  i as (insert into public.student_auth (student_id, login, pw_hash, issued_at) select id, l, extensions.crypt(public._entry_norm(p), extensions.gen_salt('bf', 10)), now() from n returning 1)
select l as login, p as parol from n, i;

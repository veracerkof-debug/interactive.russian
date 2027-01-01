-- Проверка личных заданий (kabinet/uchitel/supabase/15_lichnye.sql). Запуск: sh tools/test/kabinet-loginy.sh lichnye
\set ON_ERROR_STOP 1
insert into auth.users values ('00000000-0000-0000-0000-000000000001','t1@example.invalid',now()),('00000000-0000-0000-0000-000000000002','t2@example.invalid',now());
insert into teachers(user_id,email,name) values ('00000000-0000-0000-0000-000000000001','t1@example.invalid','Т1'),('00000000-0000-0000-0000-000000000002','t2@example.invalid','Т2');
insert into groups(teacher_id,key,short,name,days,time) select id,'B','B','Группа B','{1,3,5}','08:30' from teachers where name='Т1';
insert into groups(teacher_id,key,short,name,days,time) select id,'B','B','Чужая B','{1,3,5}','08:30' from teachers where name='Т2';
insert into students(group_id,key,name,sort) select g.id,k,n,1 from (values ('Группа B','s1','Первый'),('Группа B','s2','Второй'),('Чужая B','z1','Третий')) v(gn,k,n) join groups g on g.name=gn;
insert into student_codes(student_id,code) select id, case key when 's1' then 'aaaaaaaaaa22' when 's2' then 'bbbbbbbbbb22' else 'cccccccccc22' end from students on conflict (student_id) do update set code=excluded.code;
\i kabinet/uchitel/supabase/14_loginy.sql
\i kabinet/uchitel/supabase/15_lichnye.sql
\i kabinet/uchitel/supabase/15_lichnye.sql
create function t_ok(b boolean, m text) returns void language plpgsql as $$ begin if b is not true then raise exception 'ОШИБКА: %', m; end if; raise notice 'ok: %', m; end $$;
create function t_no(q text, m text) returns void language plpgsql as $$ begin begin execute q; exception when others then raise notice 'ok: % (%)', m, sqlerrm; return; end; raise exception 'ОШИБКА: %', m; end $$;
create table ids(k text, id uuid); grant all on ids to anon, authenticated;
set role authenticated; select set_config('t.uid','00000000-0000-0000-0000-000000000001',false);
select t_no($q$select kab_extra_add('B','s1','{"kind":"behavior","title":"Упр. 12","what":"ex"}')$q$,'за поведение без причины нельзя');
select t_no($q$select kab_extra_add('B','s1','{"kind":"behavior","reason":"   ","title":"Упр. 12","what":"ex"}')$q$,'пустая причина не годится');
insert into ids select 'b',kab_extra_add('B','s1','{"kind":"behavior","reason":"Телефон на уроке","title":"Упр. 12","what":"ex","ref":{"ch":"glag","lid":"gl1","ex":[12]},"due":"2027-01-20","note":"поговорить"}');
insert into ids select 'w',kab_extra_add('B','s1','{"kind":"weak","reason":"лишнее","title":"Причастие: тренажёр","what":"tr","ref":{"ch":"prichastie"}}');
select t_ok(jsonb_array_length(kab_extra('B'))=2,'учитель видит свои задания');
select t_ok((select bool_and(x->>'reason' is null) from jsonb_array_elements(kab_extra('B')) x where x->>'kind'='weak'),'у слабой темы причины нет');
select t_no($q$select kab_extra_add('B','z1','{"kind":"weak","title":"т","what":"tr"}')$q$,'чужому ученику не задать');
select t_no($q$select * from personal_tasks$q$,'таблица учителю напрямую закрыта');
select set_config('t.uid','00000000-0000-0000-0000-000000000002',false);
select t_ok(kab_extra('B')='[]','другой учитель с такой же группой «B» чужих заданий не видит');
select t_no(format('select kab_extra_set(%L,''del'')',(select id from ids where k='b')),'и убрать не может');
select set_config('t.uid','',false); reset role; set role anon;
select t_no($q$select kab_extra('B')$q$,'без входа список закрыт');
select t_no($q$select * from personal_tasks$q$,'без входа таблица закрыта');
select t_ok(jsonb_array_length(student_extra('aaaaaaaaaa22'))=2,'ученик видит свои задания');
select t_ok(student_extra('aaaaaaaaaa22')::text like '%Телефон на уроке%','причину ученик видит');
select t_ok(student_extra('aaaaaaaaaa22')::text not like '%поговорить%','заметку учителя ученик не видит');
select t_ok(student_extra('bbbbbbbbbb22')='[]' and student_extra('cccccccccc22')='[]','другие ученики не видят ничего');
select t_ok(student_view('bbbbbbbbbb22')::text not like '%Телефон%' ,'и на общей странице тоже');
select t_ok(student_extra('zzzzzzzzzzzz')='[]' and student_extra(null)='[]','по чужому коду пусто');
select t_ok(not student_extra_done('bbbbbbbbbb22',(select id from ids where k='w'),9,10),'чужое задание не закрыть');
select t_ok(not student_extra_done('aaaaaaaaaa22',(select id from ids where k='b'),1,1),'упражнение в тетради закрывает учитель, а не ученик');
select t_ok(not student_extra_done('aaaaaaaaaa22',(select id from ids where k='w'),11,10),'невозможный результат не принят');
select t_ok(student_extra_done('aaaaaaaaaa22',(select id from ids where k='w'),7,10),'тренажёр пройден');
select t_ok(not student_extra_done('aaaaaaaaaa22',(select id from ids where k='w'),10,10),'второй раз результат не переписать');
reset role; set role authenticated; select set_config('t.uid','00000000-0000-0000-0000-000000000001',false);
select t_ok((select x->'res'='{"ok":7,"n":10}' and x->>'done' is not null from jsonb_array_elements(kab_extra('B')) x where x->>'kind'='weak'),'учитель видит результат');
select kab_extra_set((select id from ids where k='b'),'done');select t_ok((select count(*)=2 from jsonb_array_elements(kab_extra('B')) x where x->>'done' is not null),'учитель принял упражнение');
select kab_extra_set((select id from ids where k='b'),'del');select t_ok(jsonb_array_length(kab_extra('B'))=1,'убрано');
reset role;
select t_ok(not exists(select 1 from audit_log where to_jsonb(audit_log)::text like '%Телефон на уроке%'),'после удаления причина нигде не осталась');
select t_ok((select count(*)=1 from personal_tasks where notified_at is null),'бот видит, кому ещё не сообщали');
delete from students where key='s1';select t_ok((select count(*)=0 from personal_tasks),'ученика убрали: его задания тоже');
select 'время: конец — за одно время';

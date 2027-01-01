-- Проверка входа по логину и паролю (kabinet/uchitel/supabase/14_loginy.sql) на местной пустой базе с выдуманными учениками.
-- Запуск: tools/test/kabinet-loginy.sh. Печатает «ok» или останавливается с ошибкой.
\set ON_ERROR_STOP 1
-- двое «зарегистрировались сами» до миграции, у одного открыт вход; остальные не входили
insert into auth.users values ('00000000-0000-0000-0000-000000000001','t1@example.invalid',now()),('00000000-0000-0000-0000-000000000002','t2@example.invalid',now());
insert into teachers(user_id,email,name) values ('00000000-0000-0000-0000-000000000001','t1@example.invalid','Т1'),('00000000-0000-0000-0000-000000000002','t2@example.invalid','Т2');
insert into groups(teacher_id,key,short,name,days,time) select id,'B','B','Группа B','{1,3,5}','08:30' from teachers where name='Т1';
insert into groups(teacher_id,key,short,name,days,time) select id,'Z','Z','Группа Z','{1,3,5}','08:30' from teachers where name='Т2';
insert into students(group_id,key,name,sort) select g.id,'s'||i,'Ученик '||i,i from groups g, generate_series(1,6) i where g.key='B';
insert into students(group_id,key,name,sort) select g.id,'z1','Чужой',1 from groups g where g.key='Z';
insert into group_codes(group_id,code) select id,'123456' from groups where key='B';
do $$ begin
  assert (student_register('B','s1','123456','parol-odin')->>'code') is not null;
  assert (student_register('B','s2','123456','Свой Пароль 2')->>'code') is not null; end $$;
create table public.t_keep as select a.*, c.code, s.key from student_auth a join student_codes c using (student_id) join students s on s.id=a.student_id;
\i kabinet/uchitel/supabase/14_loginy.sql
\i kabinet/uchitel/supabase/14_loginy.sql
grant select on public.t_keep to anon, authenticated;
create function public.t_ok(b boolean, m text) returns void language plpgsql as $$ begin if b is not true then raise exception 'ОШИБКА: %', m; end if; raise notice 'ok: %', m; end $$;

-- ── вошедшие раньше ──
select t_ok((select count(*)=2 from t_keep k join student_auth a using(student_id) join student_codes c using(student_id) where a.pw_hash=k.pw_hash and a.login is null and c.code=k.code),'миграция не тронула пароли и входы вошедших');
set role anon;
select t_ok(student_view((select code from t_keep limit 1))->>'name' like 'Ученик%','открытый вход и личная ссылка работают');
select t_ok(student_login('B','s1','parol-odin')->>'code'=(select code from t_keep where key='s1'),'прежний вход: тот же пароль, тот же код');
select t_ok(student_login('B','s2','Свой Пароль 2')->>'code' is not null,'прежний вход: пароль с пробелом и буквами разного размера');
select t_ok(student_login('B','s1','нет')->>'err'='pw','прежний вход: неверный пароль');
select t_ok((select count(*)=2 from jsonb_array_elements(student_open('B','123456')->'list')),'по коду группы видны только двое вошедших');
select t_ok(student_open('B','000000')->>'err'='code','неверный код группы');
select t_ok(student_register('B','s3','123456','parol123')->>'err'='closed','самостоятельная регистрация закрыта');

-- ── учитель выдаёт ──
reset role; set role authenticated; set t.uid='00000000-0000-0000-0000-000000000001';
create temp table iss as select * from jsonb_each(kab_issue('B',array['s1','s2','s3','s4','s5','s6','z1']));
select t_ok((select array_agg(key order by key)=array['s3','s4','s5','s6'] from iss),'выдано только тем, у кого входа не было');
select t_ok((select bool_and(value->>'login' ~ '^[a-z]{3,8}[2-9]{3}$' and value->>'pw' ~ '^[a-z]+-[a-z]+-[2-9]{4}$') from iss),'вид логина и пароля');
select t_ok(kab_issue('B',array['s3','s4'])='{}','повторная выдача никого не меняет');
do $$ begin perform kab_issue('B',array['s3','s4'],true); raise exception 'ОШИБКА: renew двоим'; exception when others then if sqlerrm like 'ОШИБКА%' then raise; end if; end $$;
do $$ begin perform kab_reset_password('B','s1'); raise exception 'ОШИБКА: старый сброс'; exception when insufficient_privilege then null; end $$;
select t_ok(kab_student_auth('B')->'s1'->>'login' is null and kab_student_auth('B')->'s3'->>'login' is not null and kab_student_auth('B')->'s3'->>'last' is null,'учитель видит, кто с логином и кто ещё не входил');
set t.uid='00000000-0000-0000-0000-000000000002';
do $$ begin perform kab_issue('B',array['s3'],true); raise exception 'ОШИБКА: чужая группа'; exception when others then if sqlerrm like 'ОШИБКА%' then raise; end if; end $$;
select t_ok(kab_student_auth('B')='{}','чужой учитель не видит входов');
reset role; grant select on iss to anon;
select t_ok(not exists(select 1 from student_auth a, iss where a.pw_hash like '%'||(value->>'pw')||'%'),'в базе нет самого пароля');

-- ── вход ученика ──
set role anon;
do $$ begin perform kab_issue('B',array['s3']); raise exception 'ОШИБКА: anon'; exception when insufficient_privilege then null; end $$;
do $$ begin perform * from entry_guard; raise exception 'ОШИБКА: anon'; exception when insufficient_privilege then null; end $$;
do $$ begin perform * from student_auth; raise exception 'ОШИБКА: anon'; exception when insufficient_privilege then null; end $$;
create temp table e1 as select student_enter(value->>'login',value->>'pw') v from iss where key='s3';
select t_ok(student_view(v->>'code')->>'name'='Ученик 3','вход по логину и паролю') from e1;
select t_ok(student_enter(' '||initcap(value->>'login')||' ',upper(replace(value->>'pw','-',' ')))->>'code' is not null,'большие буквы, пробелы вместо дефисов') from iss where key='s3';
select t_ok(student_enter(translate(value->>'login','abvgdezkmnoprstu','абвгдезкмнопрсту'),translate(value->>'pw','abvgdezkmnoprstu','абвгдезкмнопрсту'))->>'code' is not null,'набрано русскими буквами') from iss where key='s3';
select t_ok(student_enter('','')->>'err'='bad' and student_enter(null,null)->>'err'='bad','пусто');
select t_ok(student_login('B','s3',(select replace(value->>'pw','-','') from iss where key='s3'))->>'err'='noreg','по-старому с выданным паролем не войти');
-- одинаковые ответы: есть логин или нет
create temp table r(k text, i int, v jsonb);
insert into r select 'есть',i,student_enter((select value->>'login' from iss where key='s4'),'x'||i) from generate_series(1,7) i;
insert into r select 'нет',i,student_enter('gora000','x'||i) from generate_series(1,7) i;
select t_ok((select array_agg(v order by i) from r where k='есть')=(select array_agg(v order by i) from r where k='нет'),'ответы для существующего и несуществующего логина одинаковы, и при блокировке');
select t_ok((select v->>'err' from r where k='есть' and i=5)='bad' and (select v->>'err' from r where k='есть' and i=6)='locked','после пяти ошибок закрыто');
select t_ok(student_enter(value->>'login',value->>'pw')->>'err'='locked','верный пароль при блокировке тоже ждёт') from iss where key='s4';
select t_ok(student_enter(value->>'login',value->>'pw')->>'code' is not null,'остальных блокировка не касается') from iss where key='s5';
reset role; update entry_guard set locked_until=now()-interval '1 second'; set role anon;
select t_ok(student_enter(value->>'login',value->>'pw')->>'code' is not null,'через 15 минут снова открыто') from iss where key='s4';
-- ── новый пароль ──
reset role; create temp table old as select c.code, s.key from student_codes c join students s on s.id=c.student_id; grant select on old to anon;
set role authenticated; set t.uid='00000000-0000-0000-0000-000000000001';
create temp table re as select * from jsonb_each(kab_issue('B',array['s3'],true)) union all select * from jsonb_each(kab_issue('B',array['s1'],true)); grant select on re to anon;
set role anon;
select t_ok((select re.value->>'login'=iss.value->>'login' and re.value->>'pw'<>iss.value->>'pw' from re join iss using(key)),'новый пароль, логин прежний');
select t_ok(student_enter(value->>'login',value->>'pw')->>'err'='bad','прежний пароль не подходит') from iss where key='s3';
select t_ok(student_view((select code from old where key='s3')) is null,'прежний вход на телефоне закрыт');
select t_ok(student_enter(value->>'login',value->>'pw')->>'code' is not null,'новый подходит') from re where key='s3';
select t_ok(student_enter(value->>'login',value->>'pw')->>'code' is not null and student_login('B','s1','parol-odin')->>'err'='noreg','вошедшему раньше выдан логин, по-старому он больше не входит') from re where key='s1';
select t_ok(student_login('B','s2','Свой Пароль 2')->>'code' is not null,'второй вошедший не затронут');
-- ── страница ученика: расписание и каникулы ──
reset role; update groups set extra='{"back":"2027-01-18"}' where key='B'; set role anon;
reset role;
insert into plan_topics(group_id,key,title,status,sort) select g.id,v.* from (select s.group_id id from students s where s.key='s2' limit 1) g,(values ('pv1','Глагол','done',1),('pv2','Наречие','done',2),('pv3','Бессоюзное','next',3)) v(k,t,st,n);
insert into plan_topics(group_id,key,title,status,sort) select id,'pvx','Чужая тема','done',1 from groups where id<>(select group_id from students where key='s2' limit 1) limit 1;
select t_ok((select string_agg(x->>'t',',' order by o) from jsonb_array_elements(v->'topics') with ordinality e(x,o))='Глагол,Наречие','ученик видит пройденные темы только своей группы') from (select student_view(c.code) v from student_codes c join students s on s.id=c.student_id where s.key='s2') x;
select t_ok(v->>'back'='2027-01-18' and v->'days'='[1,3,5]' and v->>'time'='08:30','страница ученика знает расписание и первый день') from (select student_view(c.code) v from student_codes c join students s on s.id=c.student_id where s.key='s2') x;
-- ── время ответа ──
do $$ declare t timestamptz; a interval:='0'; b interval:='0'; l text:=(select value->>'login' from iss where key='s6'); begin
  for i in 1..12 loop delete from entry_guard; t:=clock_timestamp(); perform student_enter(l,'neverno'); a:=a+(clock_timestamp()-t); delete from entry_guard; t:=clock_timestamp(); perform student_enter('gora000','neverno'); b:=b+(clock_timestamp()-t); end loop;
  raise notice 'время: есть %, нет %', a/12, b/12; perform t_ok(extract(epoch from a)/extract(epoch from b) between .8 and 1.25,'за одно время'); end $$;

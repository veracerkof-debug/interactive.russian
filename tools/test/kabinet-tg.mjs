// Сценарии бота. Запускает kabinet-tg.sh. С ключом --dump <файл> складывает разговоры для картинок (tools/tg_snimki.mjs).
import fs from 'fs';import crypto from 'crypto';import {spawnSync} from 'child_process';
import {make} from '../../supabase/functions/tg/app.js';
const SQL=q=>{const r=spawnSync('psql',['-h',process.env.TGDB,'-p','5497','-U','postgres','-v','ON_ERROR_STOP=1','-qAt'],{input:q,encoding:'utf8'});if(r.status)throw Error(r.stderr+'\n'+q.slice(0,300));return r.stdout.trim()};
const lit=v=>v==null?'null':typeof v==='number'||typeof v==='boolean'?String(v):"'"+(typeof v==='object'?JSON.stringify(v):String(v)).replace(/'/g,"''")+"'"+(typeof v==='object'?'::jsonb':'');
let ok=0,bad=0;const t=(c,m)=>{if(c)ok++;else{bad++;console.log('ОШИБКА:',m)}};
const TOKEN='1:TEST',UID='00000000-0000-0000-0000-00000000000a',UID2='00000000-0000-0000-0000-00000000000b';
let clock=Date.parse('2027-01-16T05:00Z'),sent=[],fail={},mid=100,chats={};   // суббота, последние дни каникул
const note=(chat,who,m)=>(chats[chat]=chats[chat]||[]).push({who,at:clock,...m});
async function net(u,o){const J=(b,s=200)=>({ok:s<300,status:s,json:async()=>b,text:async()=>b==null?'':JSON.stringify(b)}),b=o&&o.body?JSON.parse(o.body):{};
  if(u.includes('/rest/v1/rpc/')){const f=u.split('/').pop();if(o.headers.apikey!=='SERVICE')return J({},401);
    const r=SQL(`set role service_role;select to_jsonb(public.${f}(${Object.entries(b).map(([k,v])=>k+' => '+lit(v)).join(',')}));`);return J(r?JSON.parse(r):null)}
  if(u.includes('/auth/v1/user')){const k=o.headers.Authorization;return k==='Bearer T1'?J({id:UID}):k==='Bearer T2'?J({id:UID2}):J({},401)}
  if(u.endsWith('spravka.json'))return J(JSON.parse(fs.readFileSync(new URL('../../kabinet/tg/spravka.json',import.meta.url))));
  if(u.startsWith('https://api.telegram.org/bot'+TOKEN+'/')){const m=u.split('/').pop();if(m==='getMe')return J({ok:true,result:{username:'kabinet_probny_bot',has_main_web_app:true,can_join_groups:true}});
    const f=fail[b.chat_id];if(f&&/^(send|edit)/.test(m)){const x=f.shift();if(!f.length)delete fail[b.chat_id];if(x==='net')throw Error('обрыв');return J({ok:false,error_code:x.c,description:x.d||'',parameters:x.p})}
    sent.push({m,...b});if(m==='sendMessage'){note(b.chat_id,'bot',{id:++mid,text:b.text,kb:b.reply_markup});return J({ok:true,result:{message_id:mid}})}
    if(m==='editMessageText'){const x=(chats[b.chat_id]||[]).find(x=>x.id===b.message_id);if(x){x.text=b.text;x.kb=b.reply_markup;x.ent=b.entities}}return J({ok:true,result:{message_id:b.message_id}})}
  throw Error('чужой адрес '+u)}
const bot=make({url:'https://db',key:'SERVICE',tokens:{test:TOKEN,main:''},base:'https://site/kabinet/tg/',fn:'https://db/functions/v1/tg',fetch:net,now:()=>clock,sleep:async()=>{},quick:process.argv[2]==='--proverka'});
const H=h=>({get:k=>h[k]}),boot=JSON.parse(SQL("select tg_boot('test')"));let upd=1;
const hook=(u,key=boot.hook,id=upd++)=>bot('test',{headers:H({'x-telegram-bot-api-secret-token':key}),json:async()=>({update_id:id,...u})},'hook');
const strip=s=>String(s).replace(/<[^>]+>/g,''),last=c=>{const a=(chats[c]||[]).filter(x=>x.who==='bot');return a.length?a[a.length-1]:{text:''}};
const write=(id,text)=>{note(id,'me',{text});return hook({message:{chat:{id,type:'private'},from:{id},text}})};
const tap=async(id,re,chat=id)=>{const m=[...(chats[chat]||[])].reverse().find(x=>x.kb&&x.kb.inline_keyboard&&x.kb.inline_keyboard.flat().some(b=>re.test(b.text)&&b.callback_data)),b=m.kb.inline_keyboard.flat().find(b=>re.test(b.text)&&b.callback_data);return hook({callback_query:{id:'c',from:{id},data:b.callback_data,message:{message_id:m.id,chat:{id:chat},text:strip(m.text),entities:[],reply_markup:m.kb}}})};
const tick=(k=boot.tick)=>bot('test',{headers:H({'x-tick':k})},'tick'),app=b=>bot('test',{headers:H({}),json:async()=>b},'app').then(r=>r.body);
const init=(id,age=5,start='',tok=TOKEN)=>{const p={auth_date:String(Math.floor(clock/1e3)-age),query_id:'Q',user:JSON.stringify({id,first_name:'X'}),...(start?{start_param:start}:{})},s=Object.entries(p).map(([k,v])=>k+'='+v).sort().join('\n'),k=crypto.createHmac('sha256','WebAppData').update(tok).digest();return new URLSearchParams({...p,hash:crypto.createHmac('sha256',k).update(s).digest('hex')}).toString()};
const since=f=>{const n=sent.length;return f().then(()=>sent.slice(n).filter(x=>/^(send|edit)Mess/.test(x.m)))};
const go=s=>{clock=Date.parse(s+':00+05:00')};

// --proverka: репетиция живой проверки (kabinet/uchitel/supabase/proverka-bota/), поздним вечером, один человек и за учителя, и за ученика
if(process.argv[2]==='--proverka'){const Y=70001,GR=-100900,F=n=>{const r=SQL(fs.readFileSync(new URL('../../kabinet/uchitel/supabase/proverka-bota/'+n+'.sql',import.meta.url),'utf8'));return r};
  clock=Date.parse(new Date(Date.now()+5*36e5).toISOString().slice(0,10)+'T22:15:00+05:00');
  SQL("insert into teachers(name) values('Настоящий учитель');insert into groups(teacher_id,key,short,name) select id,'B','B','Группа B' from teachers");
  const [lg,pw]=F('1_sozdat').split('|');t(/^[a-z]+\d{3}$/.test(lg)&&pw.length>8,'логин и пароль выданы');
  const ent=JSON.parse(SQL(`select student_enter('${lg}','${pw}')`));t(ent.code&&!ent.err,'вход по ним работает');
  await write(Y,'/start');let r=await app({a:'link',init:init(Y),code:ent.code,ver:'tg-v1-2027-01'});t(r.student&&r.student.name==='Пробная Мадина','ученица подключена');
  t(F('2_uchitel')==='1','и учитель тоже');await write(Y,'/start');const P=(chats[Y]||[]).filter(x=>x.who==='bot').find(x=>/Группа «Проверка»/.test(x.text));t(P,'панель учителя');
  await tap(Y,/Группа «Проверка»/);const c=/startgroup=(g_\w+)/.exec(JSON.stringify(chats[Y]))[1];await hook({message:{chat:{id:GR,type:'group'},from:{id:Y},text:'/start@kabinet_probny_bot '+c}});t(/чат подключён/.test(last(GR).text),'чат подключён');
  F('3_zadanie');let s=await since(()=>tick());t(s.length===1&&s[0].chat_id===Y&&/Причастный оборот/.test(s[0].text),'задание сначала на проверку, хотя уже ночь');
  s=await since(()=>tap(Y,/^Отправить$/));t(s.some(x=>x.chat_id===GR&&/Новое задание/.test(x.text)),'и в группу');
  F('4_povedenie');s=await since(()=>tick());t(s.length===1&&s[0].chat_id===Y&&/Дополнительное задание/.test(s[0].text)&&/разговаривал на уроке/.test(s[0].text),'за поведение — только лично, с причиной');
  F('5_itogi');s=await since(()=>tick());t(s.some(x=>x.chat_id===Y&&/Отметка: <b>5/.test(x.text))&&s.some(x=>x.chat_id===Y&&/Итоги дня/.test(x.text)),'итоги на проверку и отметка лично');
  await tap(Y,/Отправить и дальше/);t((chats[GR]||[]).some(x=>/Тема: Причастный оборот/.test(x.text))&&!(chats[GR]||[]).some(x=>/Мадина|Артём|Тимур|поведен|разговар/.test(x.text)),'итоги в группе без имён и причин');
  s=await since(()=>tick());t(!s.length,'второй раз ничего не уходит');
  t(F('9_ubrat')==='0'&&SQL("select (select count(*) from groups)||'-'||(select count(*) from students)||'-'||(select count(*) from tg_people)||'-'||(select count(*) from tg_queue)")==='1-0-0-0','убрано всё, настоящее на месте');
  if(bad)console.log(JSON.stringify(chats,null,1).slice(0,4000));console.log(bad?'репетиция: провалено '+bad:'репетиция живой проверки: всё в порядке, проверок '+ok);process.exit(bad?1:0)}

// ───── выдуманная школа ─────
SQL(`insert into auth.users values ('${UID}','t1@example.invalid',now()),('${UID2}','t2@example.invalid',now());
insert into teachers(user_id,email,name) values ('${UID}','t1@example.invalid','Учитель Пробный'),('${UID2}','t2@example.invalid','Настоящий');
update tg_bots set teacher_id=(select id from teachers where user_id='${UID}'), is_on=true where id='test';
insert into groups(teacher_id,key,short,name,days,time,sort,extra) select id,'B','B','Группа B','{1,3,5}','08:30',1,'{"back":"2027-01-18"}'::jsonb from teachers where user_id='${UID}';
insert into groups(teacher_id,key,short,name,days,time,sort,extra) select id,'C','C','Группа C','{1,3,5}','10:00',2,'{"back":"2027-01-18"}'::jsonb from teachers where user_id='${UID}';
insert into groups(teacher_id,key,short,name,days,time) select id,'Z','Z','Группа Z','{1,3,5}','08:30' from teachers where user_id='${UID2}';
insert into students(group_id,key,name,sort) select g.id,'s'||n,nm,n from groups g,unnest(array['Азизов Тимур','Каримова Мадина','Петров Артём','Юсупова Севара','Ким Даниил']) with ordinality x(nm,n) where g.key='B';
insert into students(group_id,key,name,sort) select g.id,'c1','Волкова Полина',1 from groups g where g.key='C';
insert into students(group_id,key,name,sort) select g.id,'z1','Чужой Ученик',1 from groups g where g.key='Z';
insert into student_codes(student_id,code) select id,_new_code() from students;
insert into plan_topics(group_id,key,title,status,sort) select g.id,'t'||n,x,case when n<4 then 'done' else 'now' end,n from groups g,unnest(array['Причастие','Глагол','Вводные слова','Причастный оборот']) with ordinality y(x,n) where g.key in ('B','C');`);
const code=n=>SQL(`select code from student_codes c join students s on s.id=c.student_id where s.name='${n}'`),gid=k=>SQL(`select id from groups where key='${k}'`),sid=n=>SQL(`select id from students where name='${n}'`);
const [TE,M,A,V,X]=[9001,501,502,503,666],GB=-100200,GC=-100300;

// ───── двери ─────
t((await hook({message:{chat:{id:M,type:'private'},from:{id:M},text:'/start'}},'чужой')).status===403&&!sent.length,'чужой запрос без секрета отклонён');
t((await tick('нет')).status===403,'расписание без ключа отклонено');
t((await bot('main',{headers:H({}),json:async()=>({})},'hook')).status===404,'бот без ключа не отвечает');
t((await bot('test',{headers:H({'x-tick':boot.tick})},'setup')).body.ok===true,'первая настройка');
t((await app({a:'open',init:init(M,5,'','2:OTHER')})).err==='init','подпись чужого бота не годится');
t((await app({a:'open',init:init(M,4000)})).err==='init','старый запуск не годится');
t((await app({a:'open',init:init(M).replace('501','502')})).err==='init','подменённый человек не годится');

// ───── ученик подключается ─────
await write(M,'/start');t(/войди один раз/.test(last(M).text)&&last(M).kb.inline_keyboard[0][0].web_app.url==='https://site/kabinet/tg/?b=test','привет незнакомому, кабинет открывается внутри');
await write(M,'Мои отметки');t(/Сначала открой кабинет/.test(last(M).text),'без входа отметок нет');
t((await app({a:'open',init:init(M)})).student===null,'до входа страница не знает ученика');
t((await app({a:'peek',init:init(M),code:code('Каримова Мадина')})).name==='Каримова Мадина','спросить «это ты?»');
t((await app({a:'peek',init:init(M),code:code('Чужой Ученик')})).name===null,'пробный бот не видит учеников другого учителя');
t((await app({a:'link',init:init(M),code:'aaaaaaaaaaaa',ver:'tg-v1'})).err==='bad','неверный код входа');
t((await app({a:'link',init:init(M),code:code('Каримова Мадина'),ver:'v1'})).err==='bad','без согласия на бота не подключить');
let r=await app({a:'link',init:init(M),code:code('Каримова Мадина'),ver:'tg-v1-2027-01'});t(r.student&&r.student.name==='Каримова Мадина','подключение');t(/Мадина, готово/.test(last(M).text)&&last(M).kb.keyboard,'подтверждение и кнопки');
t(SQL("select count(*) from agreements where version='tg-v1-2027-01'")==='1','согласие записано');
r=await app({a:'open',init:init(M,5,'z_ABCDEFG')});t(r.student.code===code('Каримова Мадина')&&r.start==='z_ABCDEFG','второй раз — без входа, с нужным заданием');
await app({a:'link',init:init(A),code:code('Петров Артём'),ver:'tg-v1-2027-01'});
for(let i=0;i<12;i++)r=await app({a:'link',init:init(X),code:'bbbbbbbbbbbb',ver:'tg-v1'});t(r.err==='often','перебор кодов остановлен');

// ───── учитель и чаты групп ─────
t((await app({a:'teacher',init:init(TE),token:'плохой'})).err==='bad','учитель без входа в кабинет не подключится');
t((await app({a:'teacher',init:init(TE),token:'T2'})).err==='bad','пробный бот не пускает другого учителя');
r=await app({a:'teacher',init:init(TE),token:'T1'});t(r.teacher&&/чат не подключён, в боте 2 из 5/.test(last(TE).text),'учитель подключён, видит кто в боте');
await tap(TE,/Кто не подключился/);t(/Азизов Тимур/.test(last(TE).text)&&!/Каримова/.test(last(TE).text),'кто ещё не в боте');
await write(M,'/gruppy');t(!/Группа B/.test(last(M).text),'ученик панель учителя не увидит');
await hook({callback_query:{id:'c',from:{id:M},data:'p:w',message:{message_id:1,chat:{id:M},text:'x'}}});t(!/Азизов/.test(last(M).text),'и кнопкой тоже');
await write(TE,'/start');await tap(TE,/Группа B/);const link=u=>last(TE).kb.inline_keyboard[0][0].url.split('startgroup=')[1];let gc=link();t(/^g_[a-z2-9]{16}$/.test(gc),'одноразовый код чата');
const grp=(chat,text,from=TE)=>hook({message:{chat:{id:chat,type:'supergroup'},from:{id:from},text}});
t(!(await since(()=>grp(GB,'всем привет',777))).length,'в группе бот молчит');
t(!(await since(()=>grp(GB,'/start g_aaaaaaaaaaaaaaaa',777))).length,'неверный код от чужого — тишина');
await grp(GB,'/start@kabinet_probny_bot g_aaaaaaaaaaaaaaaa');t(/не подошёл/.test(last(TE).text)&&!chats[GB],'неверный код от учителя — ответ ему лично');
await grp(GB,'/start@kabinet_probny_bot '+gc);t(/Группа B: чат подключён/.test(strip(last(GB).text)),'чат подключён');
await grp(-555,'/start '+gc);t(!chats[-555],'код второй раз не сработал');
await write(TE,'/start');await tap(TE,/Группа C/);await grp(GC,'/start '+link());
SQL("update tg_chats set bound_at='2027-01-15T00:00Z'");

// ───── каникулы ─────
go('2027-01-15T12:05');let s=await since(()=>tick());t(s.length===2&&s.every(x=>x.chat_id>0&&/Повторение на каникулах/.test(x.text)),'каникулы, пятница: повторение двум подключённым, группам ничего');
s=await since(()=>tick());t(!s.length,'повторный вызов ничего не шлёт');
await tap(M,/Не присылать/);go('2027-01-15T19:10');t(!(await since(()=>tick())).length,'нет урока — нет итогов');
go('2027-01-16T12:05');t(!(await since(()=>tick())).length,'суббота — тихо');

// ───── задание всей группе ─────
const G=gid('B'),T1=SQL(`select id from teachers where user_id='${UID}'`);
const task=(c,title,due,at,g=G)=>SQL(`insert into assignments(code,teacher_id,group_id,title,chapter,lessons,due,created_at) values ('${c}','${T1}','${g}','${title}','prichastie','{3}','${due}','${at}')`);
go('2027-01-18T10:00');task('PRICH23','Причастный оборот','2027-01-21','2027-01-18T09:59+05');
s=await since(()=>tick());t(s.length===1&&s[0].chat_id===TE&&/Домашка для группы B\. Отправить\?/.test(s[0].text),'сначала предпросмотр учителю, в группу ничего');
await hook({callback_query:{id:'c',from:{id:M},data:s[0].reply_markup.inline_keyboard[0][0].callback_data,message:{message_id:1,chat:{id:M},text:'x'}}});t(last(GB).text.includes('подключён'),'ученик отправить не может');
s=await since(()=>tap(TE,/^Отправить$/));let g1=s.filter(x=>x.chat_id===GB);t(g1.length===1&&g1[0].reply_markup.inline_keyboard[0][0].url==='https://t.me/kabinet_probny_bot?startapp=z_PRICH23','ушло в группу B, ссылка на это задание');
t(!s.some(x=>x.chat_id===GC),'в группу C не ушло');
t(/^Отправлено\./.test(last(TE).text)&&!last(TE).kb,'предпросмотр отмечен');
const old=g1[0];s=await since(()=>hook({callback_query:{id:'c',from:{id:TE},data:sent.filter(x=>x.chat_id===TE&&x.reply_markup&&x.reply_markup.inline_keyboard[0][0].text==='Отправить').pop().reply_markup.inline_keyboard[0][0].callback_data,message:{message_id:1,chat:{id:TE},text:'x\ny'}}}));t(!s.some(x=>x.chat_id===GB),'второе нажатие не отправляет снова');

// ───── урок и домашка, которую дописывают ─────
const lesson=(d,x,g=G)=>SQL(`insert into lessons(group_id,date,topic_key,hw,hw_items,finished,work_type,updated_at) values ('${g}','${d}','t4',${lit(x.hw||'')},${lit(x.items||[])},${!!x.fin},'${x.wt||'u'}','${x.at}') on conflict (group_id,date) do update set hw=excluded.hw,hw_items=excluded.hw_items,finished=excluded.finished,updated_at=excluded.updated_at`);
const mark=(d,n,m,ab)=>SQL(`insert into marks(lesson_id,student_id,mark,absent) select l.id,'${sid(n)}',${m||'null'},${!!ab} from lessons l where l.group_id='${G}' and l.date='${d}'`),hw=(d,n,v)=>SQL(`insert into homework_status select l.id,'${sid(n)}',${v} from lessons l where l.group_id='${G}' and l.date='${d}'`);
lesson('2026-12-18',{hw:'Упр. 7',fin:true,at:'2026-12-18T10:00+05'});mark('2026-12-18','Каримова Мадина',4);hw('2026-12-18','Каримова Мадина',true);hw('2026-12-18','Петров Артём',false);hw('2026-12-18','Азизов Тимур',true);hw('2026-12-18','Юсупова Севара',true);
lesson('2027-01-18',{hw:'Выучить правило <b>',items:[{ch:'prichastie',lid:'pr2',th:true,ex:[14,17]}],at:'2027-01-18T10:08+05'});
go('2027-01-18T10:10');t(!(await since(()=>tick())).length,'домашку ещё дописывают: ждём');
go('2027-01-18T10:15');s=await since(()=>tick());t(s.length===1&&/ко? среде, 20 января/.test(s[0].text)&&/&lt;b&gt;/.test(s[0].text)&&/упр\. 14, 17/.test(s[0].text),'предпросмотр домашки, чужая разметка обезврежена');
lesson('2027-01-18',{hw:'Выучить правило',items:[{ch:'prichastie',lid:'pr2',th:true,ex:[14,17]}],at:'2027-01-18T10:16+05'});
go('2027-01-18T10:25');s=await since(()=>tick());t(s.length===1&&s[0].chat_id===TE,'текст изменился: новый предпросмотр');
const pre=sent.filter(x=>x.chat_id===TE&&/Отправить\?/.test(x.text));s=await since(()=>hook({callback_query:{id:'c',from:{id:TE},data:pre[pre.length-2].reply_markup.inline_keyboard[0][0].callback_data,message:{message_id:1,chat:{id:TE},text:'x\ny'}}}));t(!s.length,'старый вариант не отправить');
s=await since(()=>tap(TE,/дальше не спрашивать/));t(s.filter(x=>x.chat_id===GB).length===1,'отправлено и дальше без вопроса');
lesson('2027-01-18',{hw:'Выучить правило и примеры',items:[{ch:'prichastie',lid:'pr2',th:true,ex:[14,17]}],at:'2027-01-18T11:00+05'});go('2027-01-18T11:10');
s=await since(()=>tick());t(s.length===1&&s[0].m==='editMessageText'&&s[0].chat_id===GB,'после отправки домашка правится в том же сообщении');
t(!(await since(()=>tick())).length,'и только один раз');

// ───── итоги дня ─────
SQL(`update lessons set finished=true where group_id='${G}' and date='2027-01-18'`);mark('2027-01-18','Каримова Мадина',5);mark('2027-01-18','Петров Артём',0,true);mark('2027-01-18','Ким Даниил',2);
SQL(`insert into attempts(id,assignment_code,student_name,status,finished_at,grade) values ('att-00001','PRICH23','Каримова Мадина','done',now(),5)`);
go('2027-01-18T18:55');t(!(await since(()=>tick())).length,'до назначенного часа тихо');
go('2027-01-18T19:01');s=await since(()=>tick());const mine=s.find(x=>x.chat_id===M),his=s.find(x=>x.chat_id===A),day=s.find(x=>x.chat_id===TE);
t(mine&&/Отметка: <b>5<\/b>/.test(mine.text)&&!/Не сдано/.test(mine.text),'Мадине — её пятёрка');t(his&&/тебя не было/.test(his.text)&&/Не сдано/.test(his.text)&&/Причастный оборот/.test(his.text)&&!/Отметка/.test(his.text),'Артёму — пропуск и несданное');
t(day&&/Итоги дня/.test(day.text)&&!s.some(x=>x.chat_id===GB),'итоги группы сначала учителю');
s=await since(()=>tap(TE,/^Отправить$/));const sum=s.find(x=>x.chat_id===GB);t(sum&&/сдали 3 из 4/.test(sum.text)&&/сдали 1 из 5/.test(sum.text),'итоги в группе: счёт');
const names=SQL("select string_agg(split_part(name,' ',1)||'|'||split_part(name,' ',2),'|') from students");
t(sent.filter(x=>x.chat_id<0).every(x=>!new RegExp(names).test(x.text)&&!/Отметка|двойк|<b>[2-5]<\/b>/.test(x.text)),'ни одного имени и ни одной отметки ни в одном сообщении группам');
t(!(await since(()=>tick())).length,'итоги не повторяются');

// ───── не доходит ─────
go('2027-01-19T10:00');task('GLAGOL2','Вид глагола','2027-01-25','2027-01-19T09:58+05');fail[GB]=['net'];
s=await since(()=>tick());t(s.some(x=>x.chat_id===TE&&/не знаю, дошло ли/.test(x.text))||(await since(()=>tick())).some(x=>x.chat_id===TE&&/не знаю, дошло ли/.test(x.text)),'обрыв связи: учителю сказано');
t(!(await since(()=>tick())).some(x=>x.chat_id===GB),'после обрыва само не повторяется');
go('2027-01-19T11:00');task('NARECH2','Наречие','2027-01-25','2027-01-19T10:58+05');fail[GB]=[{c:429,p:{retry_after:0}}];s=await since(async()=>{await tick();await tick()});t(s.filter(x=>x.chat_id===GB).length===1,'«слишком часто»: подождал и отправил один раз');
go('2027-01-19T12:00');task('SOYUZ22','Союз','2027-01-25','2027-01-19T11:58+05');fail[GB]=[{c:400,p:{migrate_to_chat_id:-100777}}];s=await since(async()=>{await tick();await tick()});t(s.some(x=>x.chat_id===-100777),'чат переехал: нашёл новый номер');
go('2027-01-19T22:30');task('NOCH222','Ночное','2027-01-25','2027-01-19T22:28+05');t(!(await since(()=>tick())).length,'в 22:30 тихо');
go('2027-01-20T08:30');t(!(await since(()=>tick())).length,'в 8:30 тихо');go('2027-01-20T09:01');t((await since(()=>tick())).some(x=>/Ночное/.test(x.text)),'ночное ушло в 9:00');

// ───── учитель вписал имя ─────
go('2027-01-20T10:30');lesson('2027-01-20',{hw:'Артёму переписать упр. 5',at:'2027-01-20T10:20+05'});s=await since(()=>tick());t(s.length===1&&s[0].chat_id===TE&&/есть имя ученика: Петров Артём/.test(s[0].text),'имя в домашке: даже «сразу» сначала спрашивает');await tap(TE,/Не надо/);SQL("delete from lessons where date='2027-01-20'");

// ───── накануне срока и кто выключил ─────
go('2027-01-20T17:02');s=await since(()=>tick());t(s.some(x=>x.chat_id===A&&/Завтра последний день/.test(x.text))&&!s.some(x=>x.chat_id===M),'напоминание только тому, кто не сдал');

// ───── личные дополнительные задания ─────
const extra=(n,k,title,why,at)=>SQL(`insert into personal_tasks(teacher_id,student_id,kind,reason,title,what,ref,due,note,created_at) values ('${T1}','${sid(n)}','${k}',${lit(why)},'${title}','tr','{"ch":"prichastie","lid":"pr1"}','2027-01-22','СЕКРЕТ','${at}')`);
go('2027-01-20T18:00');extra('Петров Артём','behavior','Причастие, упр. 20','Разговоры на уроке','2027-01-20T17:58+05');extra('Каримова Мадина','weak','Вводные слова',null,'2027-01-20T17:58+05');extra('Азизов Тимур','weak','Причастие',null,'2027-01-20T17:58+05');
s=await since(()=>tick());const e1=s.find(x=>x.chat_id===A),e2=s.find(x=>x.chat_id===M);
t(e1&&/Причина: <tg-spoiler>Разговоры на уроке\.<\/tg-spoiler>/.test(e1.text)&&!/Разговоры/.test(e1.text.split('\n')[0]),'за поведение: причина есть, но не в первой строке');
t(e2&&/Потренируйся в теме «Вводные слова»/.test(e2.text)&&!/слаб|причина/i.test(e2.text),'слабая тема — словами помощи');
t(s.some(x=>x.chat_id===TE&&/не дошло/.test(x.text)&&/Азизов/.test(x.text)),'не в боте: учитель знает');
t(!s.some(x=>x.chat_id<0)&&!sent.some(x=>/СЕКРЕТ/.test(x.text||'')),'в группу ничего, заметка учителя не ушла');
t(SQL('select count(*) from personal_tasks where notified_at is not null')==='2','«сказано» отмечено у двоих');
SQL(`update personal_tasks set done_at='2027-01-20T18:30+05',result='{"ok":9,"n":10}' where student_id='${sid('Каримова Мадина')}'`);go('2027-01-20T18:35');s=await since(()=>tick());t(s.length===1&&/верно 9 из 10/.test(s[0].text)&&s[0].chat_id===TE,'сделано — учителю');
go('2027-01-21T17:05');s=await since(()=>tick());t(s.some(x=>x.chat_id===A&&/ещё не сделано/.test(x.text)),'накануне срока — напоминание');

t(SQL("select count(*) from tg_queue where kind in ('ex','me','rem','note','pre') and state='sent' and body<>'{}'")==='0','личные тексты в базе не остаются');
SQL(`delete from personal_tasks where kind='behavior'`);t(SQL("select count(*) from tg_queue where kind='ex'")==='1','учитель убрал задание: в очереди от него ничего');

// ───── непонятная строка в заданиях ─────
SQL('alter table assignments add column student_id uuid');go('2027-01-22T10:00');task('LICHN22','Тайное','2027-01-28','2027-01-22T09:58+05');SQL(`update assignments set student_id='${sid('Петров Артём')}' where code='LICHN22'`);
s=await since(()=>tick());t(!s.some(x=>/Тайное/.test(x.text))&&/unclear/.test(SQL("select string_agg(message,' ') from errors")),'незнакомый столбец заполнен: в группу не идёт, записано в журнал');

// ───── помощник ─────
await write(M,'как пишется не с глаголами');t(/НЕ с глаголами/.test(last(M).text)&&last(M).kb.inline_keyboard[0].length===3,'правило, тренажёр, тест');
await write(M,'сделай упр 12 причастный оборот');t(/Готовых ответов не даю/.test(last(M).text)&&/Причастный оборот/.test(last(M).text),'готовых ответов нет, правило есть');
await write(M,'какая завтра погода');t(/не нашёл/.test(last(M).text),'чего нет — честно нет');
await write(M,'Что задано');t(/Вид глагола|Наречие/.test(last(M).text),'что задано');await write(M,'Мои отметки');t(/18 декабря: 4/.test(last(M).text),'мои отметки');
await write(M,'/nastrojki');t(/Повторение на каникулах: выключено/.test(JSON.stringify(last(M).kb)),'настройки помнят выбор');
if(process.argv[2]==='--dump')fs.writeFileSync(process.argv[3],JSON.stringify({chats,TE,M,A,GB,GC,pre:{text:day.text,kb:day.reply_markup}}));

// --serve <порт>: показать страницы с этой же базой (для tools/tg_snimki.mjs); запросы к Supabase туда перенаправляет сам показ
if(process.argv[2]==='--serve'){const http=await import('http'),path=await import('path'),ROOT=path.resolve('.');clock=Date.now();
  const tp=['Фонетика','Имя существительное','Имя прилагательное'];for(let i=0,d=Date.parse('2026-11-11');d<Date.parse('2026-12-18');d+=864e5){if(![1,3,5].includes(new Date(d).getUTCDay()))continue;const D=new Date(d).toISOString().slice(0,10);lesson(D,{hw:'Упр. '+(10+i),fin:true,at:D+'T12:00+05',wt:i%5===3?'kr':'u'});for(const[j,n]of ['Каримова Мадина','Петров Артём','Ким Даниил','Азизов Тимур'].entries()){const m=[5,4,5,4,3,5,0][(i*3+j)%7];if(m)mark(D,n,m);hw(D,n,(i+j)%6!==0)}i++}
  const R=(f,b)=>SQL(`set role anon;select to_jsonb(public.${f}(${Object.entries(b).map(([k,v])=>k+' => '+lit(v)).join(',')}));`),TY={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',webp:'image/webp',woff2:'font/woff2',svg:'image/svg+xml',png:'image/png'};
  http.createServer(async(q,o)=>{const u=new URL(q.url,'http://x');let B='';for await(const c of q)B+=c;const J=(s,x)=>{o.writeHead(s,{'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'});o.end(x)};
    if(q.method==='OPTIONS')return J(200,'');try{
    if(u.pathname==='/init')return J(200,JSON.stringify({i:init(+u.searchParams.get('id'),5,u.searchParams.get('go')||'')}));
    if(u.pathname==='/extra')return J(200,JSON.stringify({id:SQL(`insert into personal_tasks(teacher_id,student_id,kind,title,what,ref) values ('${T1}','${sid('Петров Артём')}','weak','Причастие','tr','{"ch":"prichastie"}') returning id`)}));
    if(u.pathname==='/new'){SQL(`delete from tg_people where tg_id=${+u.searchParams.get('id')}`);const i=JSON.parse(SQL(`select kab from (select set_config('t.uid','${UID}',false)) x, lateral (select kab_issue('B',array['s4']) kab) y`));return J(200,JSON.stringify(i))}
    if(u.pathname.startsWith('/rest/v1/rpc/'))return J(200,R(u.pathname.split('/').pop(),B?JSON.parse(B):{}));
    if(u.pathname.startsWith('/functions/v1/tg/')){const[,b,w]=/tg\/(\w+)\/(\w+)$/.exec(u.pathname),r=await bot(b,{headers:H({}),json:async()=>JSON.parse(B)},w);return J(r.status||200,JSON.stringify(r.body||{}))}
    let f=path.join(ROOT,decodeURIComponent(u.pathname));if(!f.startsWith(ROOT))throw 0;if(fs.statSync(f).isDirectory())f+='/index.html';o.writeHead(200,{'Content-Type':TY[f.split('.').pop()]||'application/octet-stream'});o.end(fs.readFileSync(f))}catch(e){J(404,JSON.stringify({e:String(e).slice(0,300)}))}}).listen(+process.argv[3],()=>console.log('готово'));await new Promise(()=>{})}

// ───── повторы, лавина, уход ─────
const n0=sent.length;await hook({message:{chat:{id:M,type:'private'},from:{id:M},text:'причастие'}},boot.hook,5000);const n1=sent.length;await hook({message:{chat:{id:M,type:'private'},from:{id:M},text:'причастие'}},boot.hook,5000);t(n1>n0&&sent.length===n1,'то же обновление второй раз — без ответа');
for(let i=0;i<30;i++)await hook({message:{chat:{id:700,type:'private'},from:{id:700},text:'тире'}});t(sent.filter(x=>x.chat_id===700).length<=20,'лавина сообщений остановлена');
await hook({my_chat_member:{chat:{id:A,type:'private'},from:{id:A},new_chat_member:{status:'kicked'}}});go('2027-01-22T19:05');lesson('2027-01-22',{fin:true,at:'2027-01-22T10:00+05'});mark('2027-01-22','Петров Артём',4);s=await since(()=>tick());t(!s.some(x=>x.chat_id===A),'остановил бота — ему не пишем');
await hook({my_chat_member:{chat:{id:-100777,type:'supergroup'},from:{id:1},new_chat_member:{status:'kicked'}}});t(/Бота удалили из чата: Группа B/.test(last(TE).text),'удалили из чата — учитель знает');
go('2027-01-23T10:00');task('POSLE22','После','2027-01-28','2027-01-23T09:58+05');t(!(await since(()=>tick())).some(x=>x.chat_id<0),'в чат без бота не шлём');
SQL(`update student_codes set code=_new_code() where student_id='${sid('Каримова Мадина')}'`);t((await app({a:'open',init:init(M)})).student===null,'новый пароль: старый Telegram отключён');
await app({a:'link',init:init(M),code:code('Каримова Мадина'),ver:'tg-v1-2027-01'});await write(M,'/nastrojki');await tap(M,/Отключить этот/);await tap(M,/^Отключить$/);t(SQL(`select count(*) from tg_people where tg_id=${M}`)==='0'&&SQL(`select count(*) from tg_queue where chat_id=${M}`)==='0','отключился — его номера в базе больше нет');
SQL('select tg_clean()');for(const role of ['anon','authenticated']){let c=0;for(const q of ["select * from tg_people","select tg_boot('test')","select tg_snapshot('test')","select tg_link_teacher('test',1,'"+UID+"')"])try{SQL('set role '+role+';'+q)}catch(e){c++}t(c===4,role+': таблицы и функции бота закрыты')}
t(!/TEST|Мадина|Артём/.test(SQL("select coalesce(string_agg(message||detail::text,' '),'') from errors where source='tg'")),'в журнале ошибок нет ни ключа, ни имён');
const ids=sent.filter(x=>x.m==='sendMessage'&&x.chat_id<0).map(x=>x.chat_id+x.text);t(new Set(ids).size===ids.length,'ни одно сообщение группам не пришло дважды');
console.log(bad?`провалено ${bad}, прошло ${ok}`:`бот: всё в порядке, проверок ${ok}`);process.exit(bad?1:0);

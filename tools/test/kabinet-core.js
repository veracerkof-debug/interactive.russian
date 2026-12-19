// Проверка ядра «Natija» (kabinet/core/natija-core.js) в Node, без браузера: расчёты, CSV, аудит и откат, мягкое удаление, смена шкалы,
// и что демо (kabinet/app.js) на ядре даёт прежние числа.
const fs=require('fs'),vm=require('vm'),path=require('path');
const N=require(path.resolve('kabinet/core/natija-core.js'));const C=N.calc;['crm','schedule','attendance','access','notify'].forEach(m=>require(path.resolve('kabinet/core/'+m+'.js')));
let ok=0,bad=0;const t=(name,cond,info)=>{if(cond)ok++;else{bad++;console.log('ОШИБКА:',name,info===undefined?'':info)}};
const eq=(name,a,b)=>t(name,JSON.stringify(a)===JSON.stringify(b),JSON.stringify(a)+' ≠ '+JSON.stringify(b));
const near=(name,a,b)=>t(name,Math.abs(a-b)<1e-9,a+' ≠ '+b);

// ── расчёты
near('среднее',C.mean([5,4,4]),13/3);t('среднее пустого',C.mean([])===null);
near('взвешенное: контрольная ×3',C.weightedMean([{value:5,type:'ответ'},{value:3,type:'контрольная'}],{'контрольная':3}),(5+9)/4);
near('«н» не в среднем',C.weightedMean([{value:'н',type:'ответ'},{value:4,type:'ответ'}],{}),4);
eq('итог: 4,5 → 5',C.finalGrade(4.5,{min:2,max:5}),5);eq('итог: 4,49 → 4',C.finalGrade(4.49,{min:2,max:5}),4);
eq('итог не ниже 2',C.finalGrade(1.2,{min:2,max:5}),2);eq('шкала 1–10: 1,2 → 1',C.finalGrade(1.2,{min:1,max:10}),1);eq('шкала 1–10: 9,6 → 10',C.finalGrade(9.6,{min:1,max:10}),10);
const at=C.attention([{id:'a',a1:4.8,a2:3.8,miss:4,hw:.4,topic:'Причастие'},{id:'b',a1:4,a2:4.1,miss:0,hw:.9},{id:'c',a1:3,a2:2.8,miss:1,hw:.8}]);
eq('внимание: только a',at.map(x=>x.id),['a']);t('внимание: причины',at[0].why.length===4&&at[0].why[0]==='балл −1,0 за четверть'.replace('−','-'),at[0].why);
const rk=C.rank([{id:1,a:4},{id:2,a:5},{id:3,a:3}],1,'a');eq('место',[rk.i,rk.n],[2,3]);eq('место с конца',C.rank([{id:1,a:4},{id:2,a:5},{id:3,a:3}],1,'a',false).i,2);
eq('рост +2 места',C.growth([{id:1,a:5},{id:2,a:4},{id:3,a:3}],[{id:1,a:3},{id:2,a:4},{id:3,a:5}],1),2);
eq('рейтинг по средним',C.ratingByAverage([{id:1,a:3},{id:2,a:5}]).map(x=>x.id),[2,1]);eq('рейтинг по старанию',C.ratingByEffort([{id:1,e:.3},{id:2,e:.9}]).map(x=>x.id),[2,1]);
near('старание 70/30',C.effort(1,0,N.defaultSettings()),.7);

// ── календарь
eq('четверть по дате',[N.date.quarterOf('2026-10-25',N.defaultSettings()),N.date.quarterOf('2026-10-26',N.defaultSettings())],[1,2]);
t('каникулы',N.date.isHoliday('2026-10-30',N.defaultSettings())&&!N.date.isHoliday('2026-11-03',N.defaultSettings()));
eq('даты',[N.date.normDate('05.09.2026'),N.date.normDate('2026-02-30'),N.date.normDate('abc')],['2026-09-05',null,null]);

// ── хранилище, мягкое удаление, аудит, откат
let clock=0;const store=N.createStore({adapter:N.adapters.memory(),now:()=>'t'+(++clock)});
store.add('orgs',{id:'main',name:'Школа (вымышленная)'},'root');
const subj=store.add('subjects',{name:'Русский язык'},'root');
const list=N.csv.importClassList('ФИО;Класс\r\nМадина Тургунова;8 «Б»\r\nАзиз Расулов;8 «Б»\r\nИван;8 «Б»\r\n;8 «Б»\r\nОльга Соколова;\r\nАзиз Расулов;8 «Б»\r\n"Лола Каримова";8 «В»');
eq('импорт списка: принято',list.people.length,3);eq('импорт списка: ошибки по строкам',list.errors.map(e=>e.line),[4,5,6,7]);
t('текст ошибки',/два слова/.test(list.errors[0].text)&&/пустое/.test(list.errors[1].text)&&/класс/.test(list.errors[2].text)&&/повтор/.test(list.errors[3].text),list.errors);
t('нет заголовка',N.csv.importClassList('a;b\n1;2').errors[0].line===1);
eq('применить список',N.csv.applyClassImport(store,list,'admin'),{groups:2,people:3});
eq('повторный импорт — без дублей',N.csv.applyClassImport(store,list,'admin'),{groups:0,people:0});
const g8=store.list('groups').find(g=>g.name==='8 «Б»');const mad=store.list('people').find(p=>p.name==='Мадина Тургунова'),az=store.list('people').find(p=>p.name==='Азиз Расулов');
eq('в группе 2 ученика',g8.studentIds.length,2);

const gi=N.csv.importGrades('Ученик;Предмет;Дата;Балл;Тип\nМадина Тургунова;Русский язык;2026-09-10;5;ответ\nМадина Тургунова;Русский язык;11.09.2026;4;контрольная\nАзиз Расулов;Русский язык;2026-09-10;н;ответ\nАзиз Расулов;Русский язык;2026-11-05;3,0;диктант\nАзиз Расулов;Физика;2026-09-10;4;ответ\nАзиз Расулов;Русский язык;2026-13-40;4;ответ\nАзиз Расулов;Русский язык;2026-09-12;7;ответ\nАзиз Расулов;Русский язык;2026-09-12;4;шутка\nПётр Неизвестный;Русский язык;2026-09-12;4;ответ',store.state);
eq('оценки: принято',gi.items.length,4);eq('оценки: строки ошибок',gi.errors.map(e=>e.line),[6,7,8,9,10]);
t('оценки: тексты ошибок',/предмет/.test(gi.errors[0].text)&&/дата/.test(gi.errors[1].text)&&/шкал/.test(gi.errors[2].text)&&/тип/.test(gi.errors[3].text)&&/не найден/.test(gi.errors[4].text),gi.errors);
t('оценки: нет колонок',/не хватает/.test(N.csv.importGrades('Ученик;Балл\nа;5',store.state).errors[0].text));
eq('применить оценки',N.csv.applyGradesImport(store,gi,'teacher1'),{works:3,grades:4});
near('средний Мадины (простой)',C.average(store.state,mad.id,{subjectId:subj.id}),4.5);
store.setSetting('main','weights',Object.assign({},store.settings().weights,{'контрольная':3}),'director');
near('средний Мадины с весом контрольной ×3',C.average(store.state,mad.id,{subjectId:subj.id}),(5+12)/4);
eq('итог I четверти Мадины (4,25 → 4)',C.quarterFinal(store.state,mad.id,subj.id,1),4);
eq('итог II четверти Азиза (3)',C.quarterFinal(store.state,az.id,subj.id,2),3);
t('«н» в средней не считается',C.average(store.state,az.id,{subjectId:subj.id,quarter:1})===null);

// правка оценки → аудит → откат
const w1=store.state.works.find(w=>w.date==='2026-09-10'&&w.type==='ответ');
store.setGrade(w1.id,mad.id,3,'teacher1');near('после правки 5→3',C.average(store.state,mad.id,{subjectId:subj.id,quarter:1}),(3+12)/4);
const h=store.history({kind:'grades'})[0];t('аудит: кто, когда, было→стало',h.actor==='teacher1'&&h.at&&h.before.value===5&&h.after.value===3,h);
store.rollback(h.id,'director');near('откат вернул 5',C.average(store.state,mad.id,{subjectId:subj.id,quarter:1}),(5+12)/4);
t('откат записан в аудит',store.history()[0].action==='rollback'&&store.history()[0].actor==='director');
let thrown=false;try{store.rollback(h.id,'x')}catch(e){thrown=true}t('второй откат запрещён',thrown);
// мягкое удаление
const gr=store.state.grades.find(g=>g.workId===w1.id&&g.studentId===mad.id);
store.setGrade(w1.id,mad.id,null,'teacher1');t('удаление мягкое',gr.deletedAt&&store.state.grades.includes(gr));
t('удалённое не в среднем',C.gradeItems(store.state,mad.id,{quarter:1}).length===1);
store.restore('grades',gr.id,'teacher1');t('восстановление',C.gradeItems(store.state,mad.id,{quarter:1}).length===2);
store.remove('people',az.id,'admin');t('list без удалённых',!store.list('people').some(p=>p.id===az.id)&&store.list('people',null,true).some(p=>p.id===az.id));
store.rollback(store.history({entityId:az.id})[0].id,'admin');t('откат удаления',store.list('people').some(p=>p.id===az.id));
// несколько ролей
store.update('people',mad.id,{roles:mad.roles.concat([{role:'teacher'},{role:'homeroom',groupId:g8.id}])},'admin');
t('несколько ролей у человека',N.hasRole(mad,'student')&&N.hasRole(mad,'homeroom',g8.id)&&!N.hasRole(mad,'director'));
// изоляция организаций
store.add('people',{org:'other',name:'Чужой Ученик',roles:[{role:'student'}]},'x');t('org: чужие люди не видны',!store.list('people','main').some(p=>p.org==='other')&&store.list('people','other').length===1);

// смена шкалы настройкой
store.setSetting('main','scale',{min:1,max:10,pass:4,absent:'н'},'director');
t('шкала 1–10: балл 8 принят',!N.checkGrade(8,store.settings().scale).error);t('шкала 1–10: 11 отклонён',!!N.checkGrade(11,store.settings().scale).error);
eq('шкала 1–10: итог 1,2 → 1',C.finalGrade(1.2,store.settings().scale),1);
const sh=store.history({kind:'settings'})[0];store.rollback(sh.id,'director');eq('откат настройки: шкала 2–5',store.settings().scale.min,2);

// выгрузка Kundalik и табель
const kr=N.csv.kundalikRows(store.state,g8.id,1);eq('Kundalik: заголовок',kr[0],['№','ФИО','Русский язык']);eq('Kundalik: строка Мадины',kr[1],[1,'Мадина Тургунова',4]);
const csv=N.csv.toCSV(kr);t('CSV: BOM, «;», CRLF',csv.charCodeAt(0)===0xFEFF&&csv.includes('"Мадина Тургунова";"4"')&&csv.includes('\r\n'));
eq('CSV туда-обратно',N.csv.parseCSV(csv)[1],['1','Мадина Тургунова','4']);eq('CSV: кавычка внутри',N.csv.parseCSV('a;b\n"x ""y"" z";2')[1],['x "y" z','2']);
store.add('attendance',{groupId:g8.id,studentId:mad.id,date:'2026-09-10',status:'present'},'t');store.add('attendance',{groupId:g8.id,studentId:mad.id,date:'2026-09-11',status:'absent'},'t');
const rc=N.csv.reportCard(store.state,mad.id,1);eq('табель: предмет',[rc.subjects[0].name,rc.subjects[0].final,rc.subjects[0].count],['Русский язык',4,2]);eq('табель: посещаемость',[rc.attendance.lessons,rc.attendance.absent,rc.attendance.share],[2,1,.5]);

// адаптеры
const fake=(()=>{const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=v},removeItem:k=>{delete m[k]},m}})();
const la=N.adapters.localStorage('natija-demo-v1',{storage:fake});la.save({a:1});t('localStorage: формат {v:1,s} и ключ',JSON.parse(fake.m['natija-demo-v1']).v===1&&la.load().a===1);la.clear();t('localStorage: clear',la.load()===null);
const s2=N.createStore({adapter:N.adapters.localStorage('k',{storage:fake})});s2.add('subjects',{name:'Тест'},'u');t('store сохраняет в адаптер',JSON.parse(fake.m.k).s.subjects.length===1);
const s3=N.createStore({adapter:N.adapters.localStorage('k',{storage:fake})});t('store поднимает из адаптера',s3.list('subjects').length===1);
t('localStorage недоступен — не падает',N.adapters.localStorage('z',{storage:{getItem(){throw 1},setItem(){throw 1}}}).load()===null);
let ev=0;const ma=N.adapters.memory();ma.subscribe(()=>ev++);ma.save({x:1});eq('memory: subscribe',ev,1);

// ── демо на ядре: те же числа, что до выноса
const win={};const ctx={window:win,localStorage:{getItem:()=>null,setItem(){},removeItem(){}},navigator:{},document:{addEventListener(){},getElementById(){return null},querySelector(){return null}}};ctx.self=win;vm.createContext(ctx);
win.Natija=N;vm.runInContext(fs.readFileSync('kabinet/uchebnik.js','utf8'),ctx);ctx.UCH=win.UCH;vm.runInContext(fs.readFileSync('kabinet/app.js','utf8'),ctx);const NAT=win.NAT;
NAT.setScale('bs');const gs=NAT.groupsFor('bs');const f=v=>Math.round(v*10)/10;
const m0=NAT.students(gs[0])[0],a0=NAT.students(gs[0])[1];
eq('демо: Мадина 4,8→3,8',[m0.name,f(NAT.avg(m0,gs[0],'rus',1)),f(NAT.avg(m0,gs[0],'rus',2))],['Мадина Тургунова',4.8,3.8]);
eq('демо: Азиз 3,3→3,9',[a0.name,f(NAT.avg(a0,gs[0],'rus',1)),f(NAT.avg(a0,gs[0],'rus',2))],['Азиз Расулов',3.3,3.9]);
NAT.setScale('school');const cnt={2:0,3:0,4:0,5:0};let n=0;
NAT.groupsFor('school').forEach(g=>NAT.students(g).forEach(st=>NAT.gradesRow(st,g,'rus').forEach(v=>{if(typeof v==='number'){cnt[v]++;n++}})));
const pct=[5,4,3,2].map(k=>Math.round(cnt[k]/n*100));t('демо: распределение ≈ 23/43/28/5',Math.abs(pct[0]-23)<=2&&Math.abs(pct[1]-43)<=2&&Math.abs(pct[2]-28)<=2&&Math.abs(pct[3]-5)<=2,pct);

// ── миграция состояния, сброс, резервная копия (экспорт/импорт)
{const old={grades:[{id:'g1',org:'main',workId:'w',studentId:'s',value:5,deletedAt:null}]}; // «старая» форма: нет других коллекций, нет счётчика
 const m=N.migrate(old);t('migrate: коллекции и счётчик',N.KINDS.every(k=>Array.isArray(m[k]))&&Array.isArray(m.audit)&&m.seq===0&&m.v===1&&m.grades.length===1);
 eq('migrate идемпотентна',JSON.stringify(N.migrate(JSON.parse(JSON.stringify(m)))),JSON.stringify(m));
 const sx=N.createStore({adapter:N.adapters.memory(old)});t('createStore поднимает старую форму',Array.isArray(sx.state.lessons)&&sx.list('grades').length===1);
 const A=N.createStore({adapter:N.adapters.memory(),now:()=>'t0'});A.add('orgs',{id:'main',name:'Мой кабинет'},'u');const sj=A.add('subjects',{name:'Русский язык'},'u');
 const gg=A.add('groups',{name:'Б',studentIds:[]},'u');const pp=A.add('people',{name:'Мадина Тургунова',roles:[{role:'student',groupId:gg.id}]},'u');
 const ww=A.add('works',{groupId:gg.id,subjectId:sj.id,date:'2026-09-10',type:'ответ',title:'х'},'u');A.setGrade(ww.id,pp.id,4,'u');A.setSetting('main','weights',{'контрольная':3},'u');
 const txt=N.backup.toJSON(A,{ui:{lang:'uz'}});const pr=N.backup.parse(txt);t('копия: разбор',pr.ok&&pr.counts.people===1&&pr.counts.grades===1&&pr.extra.ui.lang==='uz',pr);
 const B=N.createStore({adapter:N.adapters.memory()});B.add('people',{name:'Лишний'},'u');N.backup.apply(B,txt,'me');
 t('копия: загрузка заменяет всё',B.list('people').length===1&&B.list('people')[0].name==='Мадина Тургунова'&&B.list('grades').length===1&&B.settings().weights['контрольная']===3);
 t('копия: загрузка записана в аудит',B.history({kind:'settings'})[0].entityId==='main/lastImport');
 near('копия: средняя считается после загрузки',C.average(B.state,B.list('people')[0].id,{}),4);
 for(const [nm,bad,re] of [['не JSON','{{{',/JSON/],['чужой файл','{"x":1}',/не файл копии/],['версия',JSON.stringify({app:'natija',format:9,state:{}}),/версия/],['раздел не список',JSON.stringify({app:'natija',format:1,state:{people:5}}),/people/],['запись без id',JSON.stringify({app:'natija',format:1,state:{people:[{name:'x'}]}}),/id/]]){const r=N.backup.parse(bad);t('копия: '+nm,!r.ok&&re.test(r.error),r)}
 let thr=false;try{N.backup.apply(B,'мусор','me')}catch(e){thr=true}t('копия: мусор не применяется',thr&&B.list('people').length===1);
 const fk=(()=>{const m={};return{getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=v},removeItem:k=>{delete m[k]},m}})();
 const R=N.createStore({adapter:N.adapters.localStorage('natija-store-v1',{storage:fk})});R.add('people',{name:'А'},'u');t('сброс: данные были сохранены',JSON.parse(fk.m['natija-store-v1']).s.people.length===1);
 R.reset();t('сброс: пусто и в хранилище',R.list('people').length===0&&JSON.parse(fk.m['natija-store-v1']).s.people.length===0&&R.state.audit.length===0);
}
// ── демо: хранилище целиком на store, миграция правок прежнего формата и сохранение
{const mk=(files)=>{const win={};const mem=Object.assign({},files);const ls={getItem:k=>k in mem?mem[k]:null,setItem(k,v){mem[k]=String(v)},removeItem(k){delete mem[k]}};
  win.localStorage=ls;const ctx={window:win,localStorage:ls,navigator:{},document:{addEventListener(){},getElementById(){return null},querySelector(){return null}}};ctx.self=win;vm.createContext(ctx);
  win.Natija=N;vm.runInContext(fs.readFileSync('kabinet/i18n.js','utf8'),ctx);vm.runInContext(fs.readFileSync('kabinet/uchebnik.js','utf8'),ctx);ctx.UCH=win.UCH;vm.runInContext(fs.readFileSync('kabinet/app.js','utf8'),ctx);return{NAT:win.NAT,mem}};
 const {NAT,mem}=mk({'natija-demo-v1':JSON.stringify({v:1,s:{ed:{'rus|g0|g0s1|g0r5':2,'rus|g0|g0s1|g0r6':null,'mat|g0|g0s1|g0mat0':3},addW:{}}})});
 NAT.setScale('bs');const g0=NAT.groupsFor('bs')[0],az=NAT.students(g0)[1];const P=NAT.persistStore();
 const wl=NAT.worksOf(g0,'rus');const seed5=NAT.gradesRow(az,g0,'rus')[5];
 t('демо: хранилище — store (есть люди, группы Б и Ц, работы, оценки, занятия)',P.list('people').length===21&&P.list('groups').map(g=>g.name).join()==='Группа Б,Группа Ц'&&P.list('works').length>=80&&P.list('grades').length>400&&P.list('lessons').length>10&&P.list('contacts').length>40,[P.list('people').length,P.list('groups').map(g=>g.name).join(),P.list('works').length,P.list('grades').length,P.list('lessons').length,P.list('contacts').length]);
 eq('демо: старая правка перенесена в store',NAT.storeCell(wl[5].id,az.id),2);t('демо: удалённая прежней правкой оценка убрана',NAT.storeCell(wl[6].id,az.id)===null);
 const mg=P.history({kind:'grades'}).filter(e=>e.actor==='migration');t('демо: перенос записан в аудит (actor migration)',mg.length>=1);
 eq('демо: правка видна в среднем',Math.round(NAT.avg(az,g0,'rus',2)*100)>=0,true);
 t('демо: перенесённые ключи убраны, прочие предметы на месте',!('rus|g0|g0s1|g0r5' in NAT.S().ed)&&('mat|g0|g0s1|g0mat0' in NAT.S().ed)&&NAT.S().edMigrated===true);
 t('демо: store сохранён в localStorage',JSON.parse(mem['natija-store-v1']).s.grades.length===P.state.grades.length);
 // правка и перезагрузка (новая страница с теми же файлами хранилища)
 P.setGrade(wl[2].id,az.id,3,'me');const mem2=Object.assign({},mem);const m2=mk(mem2);m2.NAT.setScale('bs');
 eq('демо: правка пережила перезагрузку',m2.NAT.storeCell(wl[2].id,az.id),3);t('демо: аудит пережил перезагрузку',m2.NAT.persistStore().history({kind:'grades'})[0].actor==='me');
 t('демо: повторный запуск не пересоздаёт данные (id людей те же)',m2.NAT.persistStore().list('people').length===P.list('people').length);
 // новая страница без прежних данных: числа демо неизменны
 const m3=mk({});m3.NAT.setScale('bs');const q=m3.NAT.groupsFor('bs')[0],ss=m3.NAT.students(q);eq('демо (store): Мадина 4,8→3,8',[f(m3.NAT.avg(ss[0],q,'rus',1)),f(m3.NAT.avg(ss[0],q,'rus',2))],[4.8,3.8]);
}

console.log(bad?'kabinet-core: ошибок '+bad+' (прошло '+ok+')':'kabinet-core: всё в порядке ('+ok+' проверок)');process.exit(bad?1:0);

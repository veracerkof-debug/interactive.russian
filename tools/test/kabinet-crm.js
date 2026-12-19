// Проверка модулей ядра «Natija» (kabinet/core): CRM, расписание, посещаемость, права по ролям, очередь уведомлений, флаги модулей. Node, без браузера.
const path=require('path');const N=require(path.resolve('kabinet/core/natija-core.js'));
['crm','schedule','attendance','access','notify'].forEach(m=>require(path.resolve('kabinet/core/'+m+'.js')));
const {crm,schedule:SC,attendance:AT,access:AC,notify:NF}=N;
let ok=0,bad=0;const t=(name,cond,info)=>{if(cond)ok++;else{bad++;console.log('ОШИБКА:',name,info===undefined?'':info)}};
const eq=(name,a,b)=>t(name,JSON.stringify(a)===JSON.stringify(b),JSON.stringify(a)+' ≠ '+JSON.stringify(b));
const throws=(name,f,re)=>{let m=null;try{f()}catch(e){m=e}t(name,!!m&&(!re||re.test(m.message)),m&&m.message)};

let clk=0;const store=N.createStore({adapter:N.adapters.memory(),now:()=>'2026-12-10T09:'+String(Math.floor(clk/60)%60).padStart(2,'0')+':'+String(clk++%60).padStart(2,'0')+'Z'});
const TODAY='2026-12-18';

// ── флаги модулей: по умолчанию всё выключено (личный режим одного учителя)
eq('модули по умолчанию выключены',store.settings().modules,{funnel:false,billing:false,access:false,notify:false,multiorg:false});
t('модуль включается настройкой (с аудитом)',N.modules.set(store,'access',true,'owner').access===true&&store.history({kind:'settings'})[0].actor==='owner');
throws('нет такого модуля',()=>N.modules.set(store,'magic',true,'o'),/Нет модуля/);
N.modules.set(store,'access',false,'owner');
t('access выключен — can разрешает всё (один пользователь)',AC.can({id:'x',roles:[{role:'student'}]},'delete','payments',null,store.state));
t('notify выключен — scan ничего не ставит',NF.scan(store,'2026-12-18','s').length===0);
['funnel','billing','access','notify','multiorg'].forEach(m=>N.modules.set(store,m,true,'owner')); // дальше проверяем сами модули

// ── мир: школа, ученики, родитель, учитель
store.add('orgs',{id:'main',name:'Школа (вымышленная)'},'root');
const subj=store.add('subjects',{name:'Русский язык'},'root');
const mad=store.add('people',{name:'Мадина Тургунова',roles:[{role:'student'}]},'root'),az=store.add('people',{name:'Азиз Расулов',roles:[{role:'student'}]},'root'),ol=store.add('people',{name:'Ольга Соколова',roles:[{role:'student'}]},'root');
const par=store.add('people',{name:'Гулнора Тургунова',lang:'uz',roles:[{role:'parent',childIds:[mad.id]}]},'root');
const tea=store.add('people',{name:'Л. Р. Каримова',roles:[{role:'teacher'}]},'root'),tea2=store.add('people',{name:'Е. С. Лим',roles:[{role:'teacher'}]},'root');
const dir=store.add('people',{name:'Директор',roles:[{role:'director'}]},'root'),own=store.add('people',{name:'Владелец',roles:[{role:'owner'}]},'root'),dep=store.add('people',{name:'Завуч',roles:[{role:'deputy'}]},'root');
const g1=store.add('groups',{name:'8 «Б»',grade:8,teacherId:tea.id,days:[1,3,5],studentIds:[mad.id,az.id]},'root'),g2=store.add('groups',{name:'9 «А»',grade:9,teacherId:tea2.id,days:[2,4],studentIds:[ol.id]},'root');
store.update('people',mad.id,{roles:[{role:'student',groupId:g1.id}]},'root');

// ═══ CRM
const C=crm;
t('воронка по умолчанию: 5 стадий',C.cfg(store.state).pipeline.length===5&&C.cfg(store.state).pipeline[0].id==='lead');
const lead=C.addContact(store,{name:'  Дилноза Каримова ',phone:'+998 90 123-45-67',source:'Instagram',stage:'lead',tags:['8 класс','8 класс',' пробное ']},'owner');
eq('контакт: имя, теги без повторов',[lead.name,lead.tags],['Дилноза Каримова',['8 класс','пробное']]);
t('при создании пишется событие «created»',C.feed(store.state,lead.id)[0].type==='created');
throws('контакт без имени',()=>C.addContact(store,{name:' '}),/нет имени/);throws('стадия не из воронки',()=>C.addContact(store,{name:'X',stage:'nope'}),/Нет стадии/);
throws('неизвестное пользовательское поле',()=>C.addContact(store,{name:'X',fields:{zzz:1}}),/пользовательского/);throws('поле select вне вариантов',()=>C.addContact(store,{name:'X',fields:{goal:'шахматы'}}),/нет варианта/);
const c2=C.addContact(store,{name:'Бекзод Юсупов',phone:'90 765 43 21',stage:'trial',source:'Рекомендация',fields:{goal:'школьная программа',age:'13'}},'owner');eq('поле number приведено',c2.fields,{goal:'школьная программа',age:13});
// ученик — частный случай контакта
const sMad=C.ensureStudentContact(store,mad.id,'owner'),sAz=C.ensureStudentContact(store,az.id,'owner');
t('ученик → контакт: стадия «ученик», класс, связь с people',sMad.stage==='student'&&sMad.cls==='8 «Б»'&&sMad.personId===mad.id&&C.contactForPerson(store.state,mad.id).id===sMad.id);
t('ensure повторно — тот же контакт',C.ensureStudentContact(store,mad.id,'owner').id===sMad.id&&store.list('contacts').filter(c=>c.personId===mad.id).length===1);
// связи
const mom=C.addContact(store,{name:'Гулнора Тургунова',phone:'+998 93 111-22-33',tags:['родитель']},'owner');
C.addLink(store,mom.id,'parent_of',sMad.id,'owner');const firm=C.addContact(store,{name:'ООО «Нур»',type:'org'},'owner');C.addLink(store,mom.id,'works_at',firm.id,'owner');
eq('родитель—ребёнок',[C.parentsOf(store.state,sMad.id).map(x=>x.name),C.childrenOf(store.state,mom.id).map(x=>x.name)],[['Гулнора Тургунова'],['Мадина Тургунова']]);
eq('работает в / сотрудники',[C.employerOf(store.state,mom.id).name,C.membersOf(store.state,firm.id).map(x=>x.name)],['ООО «Нур»',['Гулнора Тургунова']]);
throws('«работает в» — только организация',()=>C.addLink(store,mom.id,'works_at',sAz.id,'o'),/организация/);throws('связь с самим собой',()=>C.addLink(store,mom.id,'parent_of',mom.id,'o'),/самим собой/);
const n0=store.find('contacts',mom.id).links.length;C.addLink(store,mom.id,'parent_of',sMad.id,'o');t('повторная связь не дублируется',store.find('contacts',mom.id).links.length===n0);
// стадии, лента
const ev0=C.feed(store.state,lead.id).length;C.setStage(store,lead.id,'trial','owner','записали на пробное');
const fe=C.feed(store.state,lead.id)[0];t('смена стадии пишет событие',fe.type==='stage'&&/Лид → Пробное/.test(fe.text)&&/пробное/.test(fe.text)&&C.feed(store.state,lead.id).length===ev0+1&&store.find('contacts',lead.id).stage==='trial');
const evN=C.feed(store.state,lead.id).length;C.setStage(store,lead.id,'trial','owner');t('та же стадия — без события',C.feed(store.state,lead.id).length===evN);
C.updateContact(store,lead.id,{stage:'student',phone:'+998901234567'},'owner');t('updateContact со стадией идёт через setStage',C.feed(store.state,lead.id)[0].type==='stage'&&store.find('contacts',lead.id).phone==='+998901234567');
C.addTag(store,lead.id,'скидка','owner');C.removeTag(store,lead.id,'8 класс','owner');eq('теги: добавить/убрать',store.find('contacts',lead.id).tags,['пробное','скидка']);
// воронка как настройка
throws('нельзя убрать стадию с контактами',()=>C.setPipeline(store,[{id:'lead',name:'Лид'},{id:'student',name:'Ученик'}],'owner'),/убираемых/);
const pl=C.cfg(store.state).pipeline.concat([{id:'wait',name:'Лист ожидания'}]);C.setPipeline(store,pl,'owner');t('стадии можно менять (добавили «Лист ожидания»)',C.cfg(store.state).pipeline.length===6&&C.funnel(store.state,'main').length===6);
C.setStage(store,c2.id,'wait','owner');eq('воронка: число по стадиям',C.funnel(store.state,'main').map(x=>[x.stage.id,x.count]),[['lead',0],['trial',0],['student',3],['pause',0],['left',0],['wait',1]]);
const sh=store.history({kind:'settings'})[0];store.rollback(sh.id,'owner');t('настройка воронки откатывается через аудит',C.cfg(store.state).pipeline.length===5);
C.setStage(store,c2.id,'trial','owner');
// пользовательские поля
C.setCustomFields(store,C.cfg(store.state).customFields.concat([{id:'bday',name:'День рождения',type:'date'}]),'owner');
const c3=C.addContact(store,{name:'Зарина Хасанова',stage:'pause',fields:{bday:'05.09.2012'}},'owner');eq('поле date нормализуется',c3.fields.bday,'2012-09-05');
throws('поле: неверный тип',()=>C.setCustomFields(store,[{id:'a',name:'A',type:'wat'}],'o'),/тип/);
// сделки, платежи, долг
const dl=C.addDeal(store,{contactId:sMad.id,title:'Абонемент декабрь',amount:600000,from:'2026-12-01',to:'2026-12-31'},'owner');
eq('долг до оплаты',C.debt(store.state,sMad.id,TODAY).debt,600000);
const pm=C.addPayment(store,{dealId:dl.id,date:'2026-12-05',amount:250000,method:'card'},'owner');
eq('долг после частичной оплаты',[C.dealBalance(store.state,dl.id).paid,C.debt(store.state,sMad.id,TODAY).debt],[250000,350000]);
t('платёж пишет событие в ленту',C.feed(store.state,sMad.id).some(e=>e.type==='payment'&&/250/.test(e.text)));
throws('платёж: неверная сумма',()=>C.addPayment(store,{dealId:dl.id,date:'2026-12-05',amount:0},'o'),/> 0/);throws('платёж: способ не из списка',()=>C.addPayment(store,{dealId:dl.id,date:'2026-12-05',amount:1,method:'bitcoin'},'o'),/Способ/);
throws('сделка: период наоборот',()=>C.addDeal(store,{contactId:sMad.id,amount:1,from:'2026-12-10',to:'2026-12-01'},'o'),/Период/);
C.addPayment(store,{dealId:dl.id,date:'2026-12-12',amount:350000,method:'cash'},'owner');eq('оплатили полностью — долга нет',C.debt(store.state,sMad.id,TODAY).debt,0);
C.addPayment(store,{dealId:dl.id,date:'2026-12-13',amount:50000},'owner');eq('переплата не уходит в минус',[C.debt(store.state,sMad.id,TODAY).debt,C.dealBalance(store.state,dl.id).prepaid],[0,50000]);
const dl2=C.addDeal(store,{contactId:sAz.id,title:'Абонемент',amount:500000,from:'2026-12-01',to:'2026-12-31'},'owner');C.addPayment(store,{dealId:dl2.id,date:'2026-12-02',amount:100000},'owner');
C.addDeal(store,{contactId:sAz.id,title:'Январь (ещё не начался)',amount:500000,from:'2027-01-01',to:'2027-01-31'},'owner');C.addDeal(store,{contactId:sAz.id,title:'Предложение',amount:700000,from:'2026-12-01',to:'2026-12-31',status:'open'},'owner');
eq('долг: будущие и «открытые» сделки не считаются',C.debt(store.state,sAz.id,TODAY).debt,400000);
eq('должники',C.debtors(store.state,'main',TODAY).map(x=>[x.contact.name,x.debt]),[['Азиз Расулов',400000]]);
C.setDealStatus(store,dl2.id,'cancelled','owner');eq('отменённая сделка — не долг',C.debt(store.state,sAz.id,TODAY).debt,0);C.setDealStatus(store,dl2.id,'active','owner');
// задачи
const tk1=C.addTask(store,{contactId:sAz.id,title:'Позвонить про оплату',due:'2026-12-16',assignee:tea.id},'owner'),tk2=C.addTask(store,{contactId:c2.id,title:'Напомнить о пробном',due:TODAY,assignee:tea.id},'owner'),tk3=C.addTask(store,{title:'Сверить договоры',due:'2026-12-25',assignee:'owner'},'owner');
eq('просроченные',C.overdue(store.state,'main',TODAY).map(x=>x.title),['Позвонить про оплату']);eq('задачи на сегодня',C.tasks(store.state,'main',{status:'open',date:TODAY}).map(x=>x.title),['Напомнить о пробном']);
eq('задачи исполнителя',C.tasks(store.state,'main',{assignee:'owner'}).map(x=>x.title),['Сверить договоры']);
C.doneTask(store,tk1.id,'owner');t('выполнение задачи пишет событие и снимает просрочку',C.overdue(store.state,'main',TODAY).length===0&&C.feed(store.state,sAz.id)[0].type==='task'&&/выполнена/.test(C.feed(store.state,sAz.id)[0].text));
throws('задача без срока',()=>C.addTask(store,{title:'x'},'o'),/Срок/);
// лента: звонок, заметка
C.logEvent(store,sAz.id,'call','Звонил маме: обещала оплатить в понедельник','owner',{at:'2026-12-17T10:00:00Z'});C.logEvent(store,sAz.id,'note','Любит стихи','owner');throws('неизвестный тип события',()=>C.logEvent(store,sAz.id,'sms','x','o'),/Неизвестный/);
eq('лента: самое новое сверху',C.feed(store.state,sAz.id,{limit:2}).map(e=>e.type),['call','note']);t('lastContact — звонок, а не служебные события',C.lastContact(store.state,sAz.id)>='2026-12-17T10:00:00Z');
// поиск и сегменты
eq('поиск по имени (регистр, ё)',C.search(store.state,'main',{q:'АЗИЗ'},TODAY).map(c=>c.name),['Азиз Расулов']);
eq('поиск по телефону без форматирования',C.search(store.state,'main',{q:'765 43'},TODAY).map(c=>c.name),['Бекзод Юсупов']);eq('поиск по цифрам',C.search(store.state,'main',{q:'998901234'},TODAY).map(c=>c.name),['Дилноза Каримова']);
eq('фильтр: стадия',C.search(store.state,'main',{stage:'student'},TODAY).map(c=>c.name).sort(),['Азиз Расулов','Дилноза Каримова','Мадина Тургунова']);
eq('фильтр: класс',C.search(store.state,'main',{cls:'8 «Б»'},TODAY).map(c=>c.name),['Азиз Расулов','Мадина Тургунова']);eq('фильтр: теги (все)',C.search(store.state,'main',{tags:['пробное','скидка']},TODAY).map(c=>c.name),['Дилноза Каримова']);
eq('фильтр: долг',C.search(store.state,'main',{debt:true},TODAY).map(c=>c.name),['Азиз Расулов']);eq('фильтр: источник',C.search(store.state,'main',{source:'Рекомендация'},TODAY).map(c=>c.name),['Бекзод Юсупов']);
eq('фильтр: тип «организация»',C.search(store.state,'main',{type:'org'},TODAY).map(c=>c.name),['ООО «Нур»']);eq('фильтр: пользовательское поле',C.search(store.state,'main',{fields:{goal:'школьная программа'}},TODAY).map(c=>c.name),['Бекзод Юсупов']);
t('фильтр: давно не было контакта (≥ 14 дней)',C.search(store.state,'main',{noContactDays:15,stage:'student'},'2026-12-31').some(c=>c.id===sMad.id)&&!C.search(store.state,'main',{noContactDays:15,stage:'student'},'2026-12-31').some(c=>c.id===sAz.id));
eq('сегмент «Должники» из настроек',C.runSegment(store.state,'main','debtors',TODAY).map(x=>[x.contact.name,x.debt]),[['Азиз Расулов',400000]]);
// «кого пора позвать»
const wc=C.whoToCall(store.state,'main',TODAY);t('кого пора позвать: должник есть, организаций нет',wc.some(x=>x.contact.id===sAz.id&&x.why.some(w=>w.kind==='debt'))&&!wc.some(x=>x.contact.type==='org'));
const dr=C.addContact(store,{name:'Выбывший',stage:'left'},'owner');t('стадия «закрыта» — не зовём',!C.whoToCall(store.state,'main',TODAY).some(x=>x.contact.id===dr.id));
const fresh=C.addContact(store,{name:'Свежий лид',stage:'lead'},'owner');const wc2=C.whoToCall(store.state,'main','2026-12-30');t('лид без контактов > staleDays — в списке («никогда»)',wc2.some(x=>x.contact.id===fresh.id&&x.why[0].kind==='stale'&&x.why[0].never));
const ov=C.addTask(store,{contactId:fresh.id,title:'Просрочено',due:'2026-12-01',assignee:'owner'},'owner');t('просроченная задача повышает в списке',C.whoToCall(store.state,'main',TODAY).find(x=>x.contact.id===fresh.id).why.some(w=>w.kind==='overdue'));
// мягкое удаление, аудит, org
C.setTaskStatus(store,ov.id,'cancelled','owner');store.remove('contacts',dr.id,'owner');t('удалённый контакт не ищется',!C.search(store.state,'main',{},TODAY).some(c=>c.id===dr.id)&&store.list('contacts','main',true).some(c=>c.id===dr.id));
store.rollback(store.history({entityId:dr.id})[0].id,'owner');t('удаление контакта откатывается',C.search(store.state,'main',{q:'Выбывший'},TODAY).length===1);
C.addContact(store,{org:'other',name:'Чужой',stage:null},'x');t('org: чужие контакты не видны',!C.search(store.state,'main',{q:'Чужой'},TODAY).length&&C.search(store.state,'other',{q:'Чужой'},TODAY).length===1);
t('аудит: CRM-записи с актором и org',store.history({entityId:lead.id}).every(e=>e.actor&&e.org));
const rows=C.exportRows(store.state,'main');t('выгрузка контактов: заголовок + строки + долг',rows[0][0]==='Имя'&&rows[0].includes('Цель')&&rows.length>5&&rows.find(r=>r[0]==='Азиз Расулов').slice(-1)[0]===900000);

// ═══ Расписание
const sl1=SC.addSlot(store,{groupId:g1.id,dow:1,start:'15:00',end:'16:30',teacherId:tea.id,room:'12'},'admin');
throws('конфликт: учитель занят',()=>SC.addSlot(store,{groupId:g2.id,dow:1,start:'16:00',end:'17:00',teacherId:tea.id,room:'7'},'a'),/учитель/);
throws('конфликт: кабинет занят',()=>SC.addSlot(store,{groupId:g2.id,dow:1,start:'15:30',end:'16:00',teacherId:tea2.id,room:'12'},'a'),/кабинет/);
throws('конфликт: группа занята',()=>SC.addSlot(store,{groupId:g1.id,dow:1,start:'16:00',end:'17:00',teacherId:tea2.id,room:'3'},'a'),/группа/);
let ce=null;try{SC.addSlot(store,{groupId:g1.id,dow:1,start:'16:00',end:'17:00',teacherId:tea.id,room:'12'},'a')}catch(e){ce=e}t('исключение несёт список конфликтов',ce&&ce.conflicts.map(c=>c.kind).sort().join()==='group,room,teacher');
SC.addSlot(store,{groupId:g2.id,dow:1,start:'16:30',end:'17:30',teacherId:tea.id,room:'12'},'admin');t('встык (16:30) — не конфликт',store.list('slots').length===2);
throws('начало позже конца',()=>SC.addSlot(store,{groupId:g1.id,dow:2,start:'17:00',end:'16:00'},'a'),/раньше/);throws('неверное время',()=>SC.addSlot(store,{groupId:g1.id,dow:2,start:'25:00',end:'26:00'},'a'),/формат/);
const forced=SC.addSlot(store,{groupId:g1.id,dow:1,start:'16:00',end:'17:00',teacherId:tea.id,room:'12'},'a',{force:true});t('force — запись вопреки конфликту',store.list('slots').length===3);store.remove('slots',forced.id,'a');
const gen=SC.generateLessons(store,sl1.id,'2026-12-07','2027-01-12','admin');
eq('занятия по понедельникам (28.12 и 4.01 — каникулы)',gen.created.map(l=>l.date),['2026-12-07','2026-12-14','2026-12-21','2027-01-11']);
const gen2=SC.generateLessons(store,sl1.id,'2026-12-07','2026-12-21','admin');eq('повторная генерация — без дублей',[gen2.created.length,gen2.skipped.length],[0,3]);
const L14=gen.created[1],L21=gen.created[2];
// перенос
throws('перенос на праздник/каникулы',()=>SC.moveLesson(store,L21.id,{date:'2026-12-31'},'a'),/праздник/);
SC.addLesson(store,{groupId:g2.id,date:'2026-12-22',start:'15:00',end:'16:00',teacherId:tea2.id,room:'12'},'a');throws('перенос в занятый кабинет',()=>SC.moveLesson(store,L21.id,{date:'2026-12-22',start:'15:30',end:'16:30'},'a'),/кабинет/);
const mv=SC.moveLesson(store,L21.id,{date:'2026-12-23',start:'17:00',end:'18:30'},'teacher1');eq('перенос: новое время и movedFrom',[mv.date,mv.start,mv.movedFrom.date,mv.movedFrom.start],['2026-12-23','17:00','2026-12-21','15:00']);
t('перенос пишется в ленту контактов учеников',C.feed(store.state,sMad.id).some(e=>e.type==='lesson'&&/перенесено/.test(e.text)));
const sm=SC.moveLesson(store,L21.id,{room:'14'},'a');eq('повторный перенос сохраняет исходное время',sm.movedFrom.date,'2026-12-21');
SC.cancelLesson(store,gen.created[3].id,'болезнь учителя','a');t('отменённое не в расписании',!SC.timetable(store.state,'main',{groupId:g1.id}).some(l=>l.id===gen.created[3].id)&&SC.timetable(store.state,'main',{groupId:g1.id,cancelled:true}).some(l=>l.id===gen.created[3].id));
throws('отменённое нельзя переносить',()=>SC.moveLesson(store,gen.created[3].id,{date:'2027-01-12'},'a'),/отменено/);
eq('расписание группы по порядку',SC.timetable(store.state,'main',{groupId:g1.id}).map(l=>l.date),['2026-12-07','2026-12-14','2026-12-23']);

// ═══ Посещаемость
const L7=gen.created[0];
AT.mark(store,{lessonId:L7.id,studentId:mad.id,status:'present'},'teacher1');AT.mark(store,{lessonId:L7.id,studentId:az.id,status:'absent'},'teacher1');
t('отметка ставит занятию статус «проведено»',store.find('lessons',L7.id).status==='held');
t('занятие создало событие в ленте контакта',C.feed(store.state,sAz.id).some(e=>e.type==='lesson'&&/не был/.test(e.text)));
const evc=C.feed(store.state,sAz.id).length;AT.mark(store,{lessonId:L7.id,studentId:az.id,status:'excused'},'teacher1');
t('повторная отметка заменяет, а не дублирует (и ленту, и запись)',C.feed(store.state,sAz.id).length===evc&&C.feed(store.state,sAz.id).some(e=>e.type==='lesson'&&/по уважительной/.test(e.text))&&store.state.attendance.filter(a=>a.studentId===az.id&&!a.deletedAt).length===1);
AT.markLesson(store,L14.id,{[az.id]:'late'},'teacher1',{rest:'present'});
eq('отметка всех сразу (остальным present)',store.state.attendance.filter(a=>a.lessonId===L14.id).map(a=>[a.studentId===mad.id?'М':'А',a.status]).sort(),[['А','late'],['М','present']]);
throws('ученик не из группы',()=>AT.mark(store,{lessonId:L7.id,studentId:ol.id,status:'present'},'a'),/не из этой группы/);throws('неверный статус',()=>AT.mark(store,{lessonId:L7.id,studentId:az.id,status:'sick'},'a'),/Статус/);
throws('на отменённом занятии отметок нет',()=>AT.mark(store,{lessonId:gen.created[3].id,studentId:az.id,status:'present'},'a'),/отменено/);
AT.mark(store,{groupId:g1.id,date:'2026-12-16',studentId:az.id,status:'absent'},'teacher1',{feed:false});t('отметка без занятия — по группе и дате',store.state.attendance.some(a=>a.date==='2026-12-16'&&a.lessonId===null));
let s=AT.stats(store.state,az.id);eq('статистика Азиза: excused вне знаменателя, late — посетил',[s.total,s.present,s.late,s.absent,s.excused,s.pct],[3,0,1,1,1,0.5]);
s=AT.stats(store.state,az.id,{excused:'absent'});t('excused как пропуск → 1/3',Math.abs(s.pct-1/3)<1e-9,s.pct);
eq('статистика Мадины 100%',AT.stats(store.state,mad.id).pct,1);t('нет отметок → pct null',AT.stats(store.state,ol.id).pct===null);
eq('отчёт по группе: худшие сверху, порог',AT.groupReport(store.state,g1.id).map(r=>[r.name,r.low]),[['Азиз Расулов',true],['Мадина Тургунова',false]]);
eq('серия пропусков (16.12 — пропуск, 14.12 — опоздал)',AT.missStreak(store.state,az.id),1);AT.mark(store,{groupId:g1.id,date:'2026-12-17',studentId:az.id,status:'absent'},'t',{feed:false});AT.mark(store,{groupId:g1.id,date:'2026-12-18',studentId:az.id,status:'absent'},'t',{feed:false});eq('серия: три пропуска подряд',AT.missStreak(store.state,az.id),3);
eq('кого не отметили',AT.unmarked(store.state,L7.id),[]);

// ═══ Права
const U=id=>store.find('people',id);const can=(u,a,e,r)=>AC.can(U(u.id),a,e,r,store.state);
const gradeW=store.add('works',{groupId:g1.id,subjectId:subj.id,date:'2026-12-17',type:'контрольная',title:'Причастие'},'t');store.setGrade(gradeW.id,mad.id,2,'t');store.setGrade(gradeW.id,az.id,4,'t');
const gM=store.state.grades.find(g=>g.studentId===mad.id),gA=store.state.grades.find(g=>g.studentId===az.id);
const w2=store.add('works',{groupId:g2.id,subjectId:subj.id,date:'2026-12-17',type:'ответ',title:'Чужая группа'},'t');store.setGrade(w2.id,ol.id,5,'t');const gO=store.state.grades.find(g=>g.studentId===ol.id);
t('владелец и директор — всё в учёбе',can(own,'delete','grades',gM)&&can(dir,'write','people',U(az.id))&&can(dir,'read','contacts',sMad));
t('финансы — только владелец/админ',can(own,'read','payments',pm)&&can(own,'read','deals',dl)&&!can(dir,'read','payments',pm)&&!can(dir,'read','deals',dl)&&!can(dep,'read','deals',dl)&&!can(tea,'read','payments',pm)&&!can(par,'read','deals',dl));
const adm=store.add('people',{name:'Админ',roles:[{role:'admin'}]},'root');t('администратор видит финансы',can(adm,'read','payments',pm));
t('учитель: свои группы — да, чужие — нет',can(tea,'write','grades',gM)&&can(tea,'read','groups',g1)&&!can(tea,'read','groups',g2)&&!can(tea,'read','grades',gO));
t('учитель: люди и контакты только своих учеников',can(tea,'read','people',U(mad.id))&&!can(tea,'read','people',U(ol.id))&&can(tea,'read','contacts',sMad)&&!can(tea,'read','contacts',mom));
t('учитель: ленту видит только по своим контактам',can(tea,'read','events',C.feed(store.state,sMad.id)[0])&&!can(tea,'read','events',C.feed(store.state,c2.id)[0]));
t('учитель: свои задачи',can(tea,'write','tasks',tk2)&&!can(tea,'read','tasks',tk3));t('учитель не удаляет сущности школы и не меняет настройки',!can(tea,'delete','people',U(mad.id))&&!can(tea,'write','settings')&&!can(tea,'read','audit'));
t('родитель видит только своего ребёнка',can(par,'read','people',U(mad.id))&&!can(par,'read','people',U(az.id))&&can(par,'read','grades',gM)&&!can(par,'read','grades',gA)&&can(par,'read','attendance',store.state.attendance.find(a=>a.studentId===mad.id)));
t('родитель не правит и не видит CRM',!can(par,'write','grades',gM)&&!can(par,'read','contacts',sMad)&&!can(par,'read','events',C.feed(store.state,sMad.id)[0])&&can(par,'read','lessons',L7)&&!can(par,'read','lessons',store.list('lessons').find(l=>l.groupId===g2.id)));
t('ученик видит только себя',can(mad,'read','grades',gM)&&!can(mad,'read','grades',gA)&&can(mad,'read','people',U(mad.id))&&!can(mad,'read','people',U(az.id))&&!can(mad,'write','grades',gM));
t('записей не передали — «раздел доступен»',can(tea,'read','grades')&&can(par,'read','grades')&&!can(par,'read','payments')&&!can(mad,'read','contacts'));
t('несколько ролей: учитель + родитель',(()=>{const p=store.add('people',{name:'Учитель-папа',roles:[{role:'teacher',groupId:g2.id},{role:'parent',childIds:[az.id]}]},'root');return AC.can(p,'read','grades',gA,store.state)&&AC.can(p,'read','grades',gO,store.state)&&!AC.can(p,'read','grades',gM,store.state)})());
t('неизвестное действие — нет',!can(own,'burn','grades',gM)&&!AC.can(null,'read','grades'));
eq('filter: учитель видит оценки только своей группы',AC.filter(U(tea.id),'read','grades',store.state.grades,store.state).map(g=>g.id).sort(),[gM.id,gA.id].sort());
t('sections: родитель — без CRM и финансов',!AC.sections(U(par.id),store.state).includes('contacts')&&AC.sections(U(par.id),store.state).includes('grades')&&AC.sections(U(own.id),store.state).length===AC.ENTITIES.length);
t('таблица прав — в настройках, строки роль×сущность',AC.matrix(store.state).length===8*AC.ENTITIES.length&&AC.matrix(store.state).find(r=>r.role==='teacher'&&r.entity==='grades').write==='own');
AC.setAccess(store,'teacher','contacts','read',false,'owner');t('смена права: учитель больше не видит контакты',!can(tea,'read','contacts',sMad));
store.rollback(store.history({kind:'settings'})[0].id,'owner');t('откат права через аудит',can(tea,'read','contacts',sMad));
throws('setAccess: плохое значение',()=>AC.setAccess(store,'parent','grades','read','maybe','o'),/Значение/);

// ═══ Уведомления
const rr=NF.render('{child}: {grade} ({zzz})',{child:'Мадина',grade:2});eq('render: подставляет, неизвестное остаётся',[rr.text,rr.missing],['Мадина: 2 ({zzz})',['zzz']]);
eq('предпросмотр ru',NF.preview(store.state,'grade_low',{child:'Мадина Тургунова',subject:'Русский язык',grade:2,date:'17.12.2026'},'ru').text,'Мадина Тургунова: оценка 2 по предмету «Русский язык» (17.12.2026).');
t('предпросмотр uz',/baho/.test(NF.preview(store.state,'grade_low',{child:'M',subject:'S',grade:2,date:'d'},'uz').text));throws('нет такого шаблона',()=>NF.preview(store.state,'nope',{},'ru'),/шаблон/);
store.update('people',par.id,{phone:'+998931112233',telegram:'@gulnora'},'owner');
const q=NF.scan(store,TODAY,'system');
t('scan: оценка 2 → родителю Мадины (uz, telegram)',q.some(n=>n.ruleId==='grade_low'&&n.recipientId===par.id&&n.lang==='uz'&&n.channel==='telegram'&&n.to==='@gulnora'&&/baho/.test(n.text)));
t('scan: оценка 4 — без уведомления',!q.some(n=>n.ruleId==='grade_low'&&/Азиз/.test(n.text)));
t('scan: пропуск Азиза — только его родителю (Мадине-родитель не шлём)',q.filter(n=>n.ruleId==='absence').every(n=>n.recipientName==='Учитель-папа'));
t('scan: долг Азиза → его контакт, telegram',q.filter(n=>n.ruleId==='debt'&&n.recipientId===sAz.id).map(n=>n.channel).join()==='telegram');
const qd=NF.queue(store.state,'main').length;eq('scan повторно — без дублей',NF.scan(store,TODAY,'system').length,0);eq('очередь не выросла',NF.queue(store.state,'main').length,qd);
const p2=store.add('people',{name:'Родитель Азиза',roles:[{role:'parent',childIds:[az.id]}]},'root');const q2=NF.scan(store,TODAY,'system');t('появился родитель — пропуск Азиза ставится ему (без адреса)',q2.some(n=>n.ruleId==='absence'&&n.recipientId===p2.id&&n.to===null&&/не был/.test(n.text)));
const NFlesson=NF.scan(store,'2026-12-13','system');t('напоминание о занятии за день: 14.12 в 15:00',NFlesson.some(n=>n.ruleId==='lesson_reminder'&&/14\.12\.2026 в 15:00/.test(n.text)));
store.setSetting('main','notify',Object.assign({},store.settings().notify,{channels:{telegram:true,sms:true,email:false,push:false}}),'owner');NF.scan(store,'2026-12-25','system');t('включили SMS → по долгу появился канал sms',NF.queue(store.state,'main').some(n=>n.ruleId==='debt'&&n.channel==='sms'));
NF.setTemplate(store,'debt',{ru:'{name}: долг {amount} {currency}.'},'owner');t('шаблон правится данными',store.settings().notify.templates.debt.ru==='{name}: долг {amount} {currency}.'&&store.settings().notify.templates.debt.uz);
NF.setRule(store,{id:'grade_low',on:'grade_low',enabled:false,template:'grade_low',channels:['telegram'],audience:['parent'],params:{max:2,days:1}},'owner');const w3=store.add('works',{groupId:g1.id,subjectId:subj.id,date:TODAY,type:'ответ',title:'Новая'},'t');store.setGrade(w3.id,mad.id,2,'t');t('выключенное правило молчит',!NF.scan(store,TODAY,'s').some(n=>n.ruleId==='grade_low'));
throws('правило: неверный канал',()=>NF.setRule(store,{id:'x',on:'debt',template:'debt',channels:['pigeon']},'o'),/Каналы/);throws('правило: нет шаблона',()=>NF.setRule(store,{id:'x',on:'debt',template:'nope',channels:['sms']},'o'),/шаблон/);
// отправка — заглушки
const before=NF.queue(store.state,'main',{status:'queued'}).length;const stub=NF.stubChannels();const r=NF.dispatch(store,'system',stub);
t('dispatch: заглушки «отправили» без реальной отправки; без адреса — failed',r.sent+r.failed===before&&r.failed>=1&&r.sent>=1&&NF.queue(store.state,'main',{status:'sent'}).every(n=>n.simulated===true&&n.sentAt));
const failed=NF.queue(store.state,'main',{status:'failed'})[0];t('failed хранит причину',/нет адреса/.test(failed.error));NF.retry(store,failed.id,'owner');eq('повтор возвращает в очередь',store.find('notifications',failed.id).status,'queued');
NF.cancel(store,failed.id,'owner');eq('отмена',store.find('notifications',failed.id).status,'cancelled');throws('отменить отправленное нельзя',()=>NF.cancel(store,NF.queue(store.state,'main',{status:'sent'})[0].id,'o'),/в очереди/);
const hand=NF.dispatch(store,'system',{});t('dispatch без очереди — нули',hand.sent===0&&hand.failed===0);
NF.scan(store,'2027-01-10','system');NF.dispatch(store,'system',{telegram:()=>{throw new Error('сеть недоступна')},sms:()=>({ok:true}),email:()=>({ok:true}),push:()=>({ok:true})});t('канал упал — failed с причиной',NF.queue(store.state,'main',{status:'failed'}).some(n=>/сеть недоступна/.test(n.error)));
t('очередь — видна по статусу и правилу',NF.queue(store.state,'main',{ruleId:'debt'}).every(n=>n.ruleId==='debt'));

console.log(bad?'kabinet-crm: ошибок '+bad+' (прошло '+ok+')':'kabinet-crm: всё в порядке ('+ok+' проверок)');process.exit(bad?1:0);

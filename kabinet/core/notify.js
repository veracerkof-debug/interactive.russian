/* «Natija» — очередь уведомлений: шаблоны сообщений (ru/uz), правила, очередь с каналами-заглушками.
 * Реальной отправки НЕТ: сообщения только встают в очередь, их можно посмотреть заранее (preview) и «отправить» заглушками
 * (они ничего не посылают, статус sent + simulated:true). Настоящий канал подключается позже — функцией send({channel,to,text,…}) → {ok,error?}.
 * Подключается после natija-core.js (crm.js, schedule.js — по желанию). В браузере — Natija.notify.
 *  notifications {id,org,ruleId,key,recipientKind:'person'|'contact',recipientId,recipientName,channel,to,lang,text,status:'queued'|'sent'|'failed'|'cancelled',queuedAt,sentAt?,error?,simulated?} */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./natija-core.js'));
  else factory(root.Natija);
})(typeof self!=='undefined'?self:this,function(N){
'use strict';
const need=(c,m)=>{if(!c)throw new Error(m)};
const CHANNELS=['telegram','sms','email','push'];
const LANGS=['ru','uz'];
const RULE_KINDS=['grade_low','absence','debt','lesson_reminder','task_due'];
const RULE_NAMES={grade_low:'низкая оценка',absence:'пропуск',debt:'долг',lesson_reminder:'напоминание о занятии',task_due:'срок задачи'};

N.registerDefaults(()=>({notify:{
  lang:'ru',
  channels:{telegram:true,sms:false,email:false,push:false},
  templates:{
    grade_low:{ru:'{child}: оценка {grade} по предмету «{subject}» ({date}).',uz:'{child}: «{subject}» fanidan {grade} baho ({date}).'},
    absence:{ru:'{child} не был(а) на занятии {date} ({group}).',uz:'{child} {date} kuni darsda qatnashmadi ({group}).'},
    debt:{ru:'{name}, напоминаем: задолженность {amount} {currency}. Просим оплатить.',uz:'{name}, eslatamiz: qarzdorlik {amount} {currency}. Iltimos, to‘lov qiling.'},
    lesson_reminder:{ru:'Напоминание: занятие {date} в {time} ({group}).',uz:'Eslatma: dars {date} kuni soat {time} da ({group}).'},
    task_due:{ru:'Задача «{title}» — срок {date}.',uz:'Vazifa «{title}» — muddati {date}.'}},
  rules:[
    {id:'grade_low',on:'grade_low',enabled:true,template:'grade_low',channels:['telegram'],audience:['parent'],params:{max:2,days:1}},
    {id:'absence',on:'absence',enabled:true,template:'absence',channels:['telegram'],audience:['parent'],params:{days:1}},
    {id:'debt',on:'debt',enabled:true,template:'debt',channels:['telegram','sms'],audience:['contact','parent'],params:{min:1,everyDays:7}},
    {id:'lesson_reminder',on:'lesson_reminder',enabled:true,template:'lesson_reminder',channels:['telegram'],audience:['student','parent'],params:{daysBefore:1}},
    {id:'task_due',on:'task_due',enabled:false,template:'task_due',channels:['push'],audience:['assignee'],params:{}}]
}}));

const cfg=(state,org)=>N.getSettings(state,org||'main').notify;
const dateRu=s=>s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4);
const fmtNum=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

/** Подставить {поля} в шаблон. Не найденное поле остаётся как есть (и попадает в missing). */
function render(tpl,vars){const missing=[];const text=String(tpl).replace(/\{(\w+)\}/g,(m,k)=>{if(vars[k]==null){missing.push(k);return m}return String(vars[k])});return{text,missing}}
const pick=(set,templateId,lang)=>{const t=set.templates[templateId];need(t,'Нет шаблона «'+templateId+'»');return t[lang]||t[set.lang]||t.ru};
/** Предпросмотр: текст по правилу/шаблону и данным; ничего не пишет. */
function preview(state,ruleOrTemplate,vars,lang,org){const set=cfg(state,org);const rule=set.rules.find(r=>r.id===ruleOrTemplate);const tid=rule?rule.template:ruleOrTemplate;
  return render(pick(set,tid,lang||set.lang),vars||{})}
function setTemplate(store,id,texts,actor,org){org=org||'main';const set=cfg(store.state,org);const t=Object.assign({},set.templates,{[id]:Object.assign({},set.templates[id],texts)});
  return store.setSetting(org,'notify',Object.assign({},set,{templates:t}),actor).notify}
function setRule(store,rule,actor,org){org=org||'main';need(RULE_KINDS.includes(rule.on),'Тип правила: '+RULE_KINDS.join(', '));const set=cfg(store.state,org);need(set.templates[rule.template],'Нет шаблона «'+rule.template+'»');
  need((rule.channels||[]).every(c=>CHANNELS.includes(c)),'Каналы: '+CHANNELS.join(', '));
  const rules=set.rules.filter(r=>r.id!==rule.id).concat([rule]);return store.setSetting(org,'notify',Object.assign({},set,{rules}),actor).notify}

/* ── адресаты ── */
const parentsOfStudent=(state,sid)=>state.people.filter(p=>!p.deletedAt&&(p.roles||[]).some(r=>r.role==='parent'&&(r.childIds||[]).includes(sid)));
function addressOf(state,kind,id){const o=kind==='contact'?state.contacts.find(c=>c.id===id):state.people.find(p=>p.id===id);
  const c=kind==='contact'?o:(state.contacts||[]).find(x=>!x.deletedAt&&x.personId===id);const src=Object.assign({},c||{},o||{});
  return{phone:src.phone||'',telegram:src.telegram||src.phone||'',email:src.email||'',lang:(o&&o.lang)||(c&&c.lang)||null}}
const recip=(state,kind,id)=>{const o=kind==='contact'?state.contacts.find(c=>c.id===id):state.people.find(p=>p.id===id);return o?{kind,id,name:o.name,addr:addressOf(state,kind,id)}:null};
function audienceOf(state,rule,studentId,own){const out=[];const add=r=>{if(r&&!out.some(x=>x.kind===r.kind&&x.id===r.id))out.push(r)};
  for(const a of rule.audience||[]){
    if(a==='student'&&studentId)add(recip(state,'person',studentId));
    else if(a==='parent'&&studentId){parentsOfStudent(state,studentId).forEach(p=>add(recip(state,'person',p.id)));
      const sc=state.contacts.find(c=>!c.deletedAt&&c.personId===studentId);if(sc&&N.crm)N.crm.parentsOf(state,sc.id).forEach(p=>add(recip(state,'contact',p.id)))}
    else if(a==='contact'&&own&&own.contactId)add(recip(state,'contact',own.contactId));
    else if(a==='assignee'&&own&&own.assignee)add(recip(state,'person',own.assignee))}
  return out}

/* ── очередь ── */
function enqueue(store,rule,r,vars,key,actor){const set=cfg(store.state,r.org||'main');const lang=r.addr.lang||set.lang;const {text}=render(pick(set,rule.template,lang),vars);const out=[];
  for(const ch of rule.channels){if(!set.channels[ch])continue;
    if(store.state.notifications.some(n=>!n.deletedAt&&n.ruleId===rule.id&&n.key===key&&n.recipientId===r.id&&n.channel===ch))continue; // уже в очереди — не дублируем
    const to=ch==='sms'?r.addr.phone:ch==='telegram'?r.addr.telegram:ch==='email'?r.addr.email:r.id;
    out.push(store.add('notifications',{org:r.org||'main',ruleId:rule.id,key,recipientKind:r.kind,recipientId:r.id,recipientName:r.name,channel:ch,to:to||null,lang,text,status:'queued',queuedAt:store.now()},actor))}
  return out}
/** Просмотреть данные на дату today и поставить в очередь уведомления по включённым правилам. → список созданных записей. */
function scan(store,today,actor,org){org=org||'main';if(!N.modules.enabled(store.state,org,'notify'))return[]; // модуль выключен — очередь не наполняется
  const st=store.state,set=cfg(st,org),made=[];const addDays=N.date.addDays;
  for(const rule of set.rules){if(!rule.enabled)continue;const P=rule.params||{};
    if(rule.on==='grade_low'){const from=addDays(today,-(P.days==null?1:P.days));
      for(const g of st.grades){if(g.deletedAt||g.org!==org||typeof g.value!=='number'||g.value>P.max)continue;const w=st.works.find(x=>x.id===g.workId&&!x.deletedAt);if(!w||w.date<from||w.date>today)continue;
        const stu=st.people.find(p=>p.id===g.studentId),sub=st.subjects.find(s=>s.id===w.subjectId);
        for(const r of audienceOf(st,rule,g.studentId))made.push(...enqueue(store,rule,Object.assign(r,{org}),{child:stu.name,subject:sub?sub.name:'',grade:g.value,date:dateRu(w.date)},g.id,actor))}}
    else if(rule.on==='absence'){const from=addDays(today,-(P.days==null?1:P.days));
      for(const a of st.attendance){if(a.deletedAt||a.org!==org||a.status!=='absent'||a.date<from||a.date>today)continue;const stu=st.people.find(p=>p.id===a.studentId),g=st.groups.find(x=>x.id===a.groupId);
        for(const r of audienceOf(st,rule,a.studentId))made.push(...enqueue(store,rule,Object.assign(r,{org}),{child:stu.name,group:g?g.name:'',date:dateRu(a.date)},a.id,actor))}}
    else if(rule.on==='debt'&&N.crm){const wk=Math.floor(Date.parse(today+'T00:00:00Z')/864e5/(P.everyDays||7));
      for(const d of N.crm.debtors(st,org,today)){if(d.debt<(P.min||1))continue;const c=d.contact;const vars={name:c.name,amount:fmtNum(d.debt),currency:N.crm.cfg(st,org).currency};
        for(const r of audienceOf(st,rule,c.personId,{contactId:c.id}))made.push(...enqueue(store,rule,Object.assign(r,{org}),Object.assign({},vars,r.kind==='contact'&&r.id!==c.id?{name:c.name}:{}),c.id+':'+wk,actor))}}
    else if(rule.on==='lesson_reminder'){const d=addDays(today,P.daysBefore==null?1:P.daysBefore);
      for(const l of st.lessons){if(l.deletedAt||l.org!==org||l.date!==d||l.status==='cancelled')continue;const g=st.groups.find(x=>x.id===l.groupId);if(!g)continue;
        for(const sid of g.studentIds||[])for(const r of audienceOf(st,rule,sid))made.push(...enqueue(store,rule,Object.assign(r,{org}),{group:g.name,date:dateRu(l.date),time:l.start},l.id,actor))}}
    else if(rule.on==='task_due'){for(const t of st.tasks){if(t.deletedAt||t.org!==org||t.status!=='open'||t.due!==today)continue;
      for(const r of audienceOf(st,rule,null,{assignee:t.assignee}))made.push(...enqueue(store,rule,Object.assign(r,{org}),{title:t.title,date:dateRu(t.due)},t.id,actor))}}}
  return made}
/** Каналы-заглушки: ничего не отправляют; log копит «отправленное» для проверки. */
function stubChannels(){const log=[];const mk=ch=>msg=>{if(!msg.to)return{ok:false,error:'нет адреса для канала «'+ch+'»'};log.push({channel:ch,to:msg.to,text:msg.text});return{ok:true,simulated:true}};
  return{telegram:mk('telegram'),sms:mk('sms'),email:mk('email'),push:mk('push'),log}}
/** Обработать очередь: каждое queued-сообщение отдаётся каналу (по умолчанию — заглушка). */
function dispatch(store,actor,channels){channels=channels||stubChannels();const res={sent:0,failed:0};
  for(const n of store.state.notifications.filter(x=>!x.deletedAt&&x.status==='queued')){const send=channels[n.channel];let r;
    try{r=send?send(n):{ok:false,error:'канал «'+n.channel+'» не подключён'}}catch(e){r={ok:false,error:String(e.message||e)}}
    if(r.ok){store.update('notifications',n.id,{status:'sent',sentAt:store.now(),simulated:!!r.simulated,error:null},actor);res.sent++}
    else{store.update('notifications',n.id,{status:'failed',error:r.error||'ошибка'},actor);res.failed++}}
  res.log=channels.log;return res}
function cancel(store,id,actor){const n=store.find('notifications',id);need(n&&n.status==='queued','Отменить можно только сообщение в очереди');return store.update('notifications',id,{status:'cancelled'},actor)}
function retry(store,id,actor){const n=store.find('notifications',id);need(n&&n.status==='failed','Повторить можно только неудавшееся');return store.update('notifications',id,{status:'queued',error:null},actor)}
const queue=(state,org,f)=>{f=f||{};return state.notifications.filter(n=>!n.deletedAt&&(org==null||n.org===org)&&(!f.status||n.status===f.status)&&(!f.channel||n.channel===f.channel)&&(!f.ruleId||n.ruleId===f.ruleId))};

const api={CHANNELS,LANGS,RULE_KINDS,RULE_NAMES,render,preview,setTemplate,setRule,scan,enqueue,dispatch,stubChannels,cancel,retry,queue,parentsOfStudent};
N.notify=api;return api});

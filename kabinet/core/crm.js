/* «Natija» — CRM: контакты, воронка, сделки/абонементы, платежи, задачи, лента событий, поиск и сегменты.
 * Подключается после natija-core.js (в браузере добавляет Natija.crm, в Node: require('./crm.js')).
 * «Ученик» — частный случай контакта: contact.personId указывает на запись people (учёба — модуль поверх CRM).
 * Данные только в хранилище владельца (store), сети нет. Все записи — с org, мягким удалением и аудитом ядра.
 *
 *  contacts {id,org,type:'person'|'org',name,phone,email,telegram,source,stage,tags:[],cls,fields:{},links:[{type,to}],personId?,owner?,note?}
 *    links: {type:'parent_of',to:ребёнок} (этот контакт — родитель ребёнка) · {type:'works_at',to:организация}
 *  deals    {id,org,contactId,title,amount,currency,from,to,status:'open'|'active'|'closed'|'cancelled'}  — сделка/абонемент
 *  payments {id,org,dealId,contactId,date,amount,method}
 *  tasks    {id,org,contactId?,title,due,assignee,status:'open'|'done'|'cancelled'}
 *  events   {id,org,contactId,type,at,text,actor,data?}  — лента: call|message|meeting|note|lesson|payment|stage|task|created */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./natija-core.js'));
  else factory(root.Natija);
})(typeof self!=='undefined'?self:this,function(N){
'use strict';
const EVENT_TYPES=['call','message','meeting','note','lesson','payment','stage','task','created'];
const EVENT_NAMES={call:'звонок',message:'сообщение',meeting:'встреча',note:'заметка',lesson:'занятие',payment:'оплата',stage:'смена стадии',task:'задача',created:'создан'};
const DEAL_STATUS=['open','active','closed','cancelled'];
const DEAL_NAMES={open:'предложение',active:'действует',closed:'закрыт',cancelled:'отменён'};
const TASK_STATUS=['open','done','cancelled'];

N.registerDefaults(()=>({crm:{
  pipeline:[{id:'lead',name:'Лид'},{id:'trial',name:'Пробное'},{id:'student',name:'Ученик'},{id:'pause',name:'Пауза'},{id:'left',name:'Выбыл',closed:true}], // стадии — настройка
  sources:['Рекомендация','Instagram','Telegram','Сайт','Объявление','Школа'],
  customFields:[{id:'goal',name:'Цель',type:'select',options:['школьная программа','подготовка к поступлению','разговорный язык']},{id:'age',name:'Возраст',type:'number'}], // пользовательские поля контактов
  paymentMethods:[{id:'cash',name:'наличные'},{id:'card',name:'карта'},{id:'transfer',name:'перевод'},{id:'payme',name:'Payme'},{id:'click',name:'Click'}],
  currency:'UZS',
  staleDays:14,                                                    // «пора позвать»: нет контакта столько дней
  contactEventTypes:['call','message','meeting','lesson','note'],  // что считается «контактом» с человеком
  segments:[{id:'debtors',name:'Должники',filter:{debt:true}},{id:'cold',name:'Давно не звонили',filter:{noContactDays:14,notStage:['left']}},{id:'leads',name:'Новые лиды',filter:{stage:'lead'}}]
}}));

const cfg=(state,org)=>N.getSettings(state,org||'main').crm;
const day=s=>String(s||'').slice(0,10);
const daysBetween=(a,b)=>Math.round((Date.parse(day(b)+'T00:00:00Z')-Date.parse(day(a)+'T00:00:00Z'))/864e5);
const norm=s=>String(s==null?'':s).toLowerCase().replace(/ё/g,'е').trim();
const digits=s=>String(s==null?'':s).replace(/\D/g,'');
const uniq=a=>[...new Set(a)];
const need=(c,msg)=>{if(!c)throw new Error(msg)};
const live=(store,kind,id)=>{const o=store.find(kind,id);need(o&&!o.deletedAt,'Нет '+kind+' '+id);return o};
const stageOf=(state,org,id)=>cfg(state,org).pipeline.find(s=>s.id===id);

/* ── контакты ── */
function cleanFields(state,org,fields){const out={},defs=cfg(state,org).customFields||[];
  for(const k in (fields||{})){const d=defs.find(x=>x.id===k);need(d,'Нет пользовательского поля «'+k+'»');const v=fields[k];
    if(v==null||v===''){continue}
    if(d.type==='number'){const n=Number(String(v).replace(',','.'));need(isFinite(n),'Поле «'+d.name+'»: не число');out[k]=n}
    else if(d.type==='date'){const n=N.date.normDate(v);need(n,'Поле «'+d.name+'»: неверная дата');out[k]=n}
    else if(d.type==='select'){need((d.options||[]).includes(v),'Поле «'+d.name+'»: нет варианта «'+v+'»');out[k]=v}
    else out[k]=String(v)}
  return out}
const cleanTags=t=>uniq((t||[]).map(x=>String(x).trim()).filter(Boolean));

function addContact(store,f,actor){f=f||{};need(f.name&&String(f.name).trim(),'У контакта нет имени');
  const org=f.org||'main',type=f.type||'person';need(type==='person'||type==='org','Тип контакта: person или org');
  const stage=f.stage==null?null:f.stage;if(stage!=null)need(stageOf(store.state,org,stage),'Нет стадии «'+stage+'»');
  const c=store.add('contacts',{org,type,name:String(f.name).trim(),phone:f.phone||'',email:f.email||'',telegram:f.telegram||'',source:f.source||'',stage,
    tags:cleanTags(f.tags),cls:f.cls||'',fields:cleanFields(store.state,org,f.fields),links:[],personId:f.personId||null,owner:f.owner||null,note:f.note||''},actor);
  logEvent(store,c.id,'created','Контакт создан'+(stage?' · стадия «'+stageOf(store.state,org,stage).name+'»':'')+(f.source?' · источник: '+f.source:''),actor,{at:f.createdAt});
  (f.links||[]).forEach(l=>addLink(store,c.id,l.type,l.to,actor));
  return store.find('contacts',c.id)}
function updateContact(store,id,patch,actor){const c=live(store,'contacts',id);patch=Object.assign({},patch);
  if('stage' in patch){const st=patch.stage;delete patch.stage;if(st!==c.stage)setStage(store,id,st,actor)}
  if('tags' in patch)patch.tags=cleanTags(patch.tags);if('fields' in patch)patch.fields=cleanFields(store.state,c.org,Object.assign({},c.fields,patch.fields));
  delete patch.links;return store.update('contacts',id,patch,actor)}
function setStage(store,id,stage,actor,note){const c=live(store,'contacts',id);const to=stage==null?null:stageOf(store.state,c.org,stage);
  if(stage!=null)need(to,'Нет стадии «'+stage+'»');if(c.stage===stage)return c;
  const from=c.stage?stageOf(store.state,c.org,c.stage):null;
  store.update('contacts',id,{stage},actor);
  logEvent(store,id,'stage','Стадия: '+(from?from.name:'—')+' → '+(to?to.name:'—')+(note?' ('+note+')':''),actor,{data:{from:c.stage,to:stage}});
  return store.find('contacts',id)}
function addTag(store,id,tag,actor){const c=live(store,'contacts',id);return store.update('contacts',id,{tags:cleanTags(c.tags.concat([tag]))},actor)}
function removeTag(store,id,tag,actor){const c=live(store,'contacts',id);return store.update('contacts',id,{tags:c.tags.filter(t=>t!==tag)},actor)}
function addLink(store,fromId,type,toId,actor){const a=live(store,'contacts',fromId),b=live(store,'contacts',toId);
  need(type==='parent_of'||type==='works_at','Тип связи: parent_of или works_at');need(fromId!==toId,'Связь контакта с самим собой');
  if(type==='works_at')need(b.type==='org','«Работает в» — только организация');
  if(a.links.some(l=>l.type===type&&l.to===toId))return a;
  store.update('contacts',fromId,{links:a.links.concat([{type,to:toId}])},actor);
  logEvent(store,fromId,'note',type==='parent_of'?'Связь: родитель — '+b.name:'Связь: работает в «'+b.name+'»',actor);
  return store.find('contacts',fromId)}
function removeLink(store,fromId,type,toId,actor){const a=live(store,'contacts',fromId);return store.update('contacts',fromId,{links:a.links.filter(l=>!(l.type===type&&l.to===toId))},actor)}
const byId=(state,id)=>state.contacts.find(c=>c.id===id&&!c.deletedAt);
const parentsOf=(state,childId)=>state.contacts.filter(c=>!c.deletedAt&&c.links.some(l=>l.type==='parent_of'&&l.to===childId));
const childrenOf=(state,parentId)=>{const p=byId(state,parentId);return p?p.links.filter(l=>l.type==='parent_of').map(l=>byId(state,l.to)).filter(Boolean):[]};
const employerOf=(state,id)=>{const c=byId(state,id),l=c&&c.links.find(x=>x.type==='works_at');return l?byId(state,l.to):null};
const membersOf=(state,orgId)=>state.contacts.filter(c=>!c.deletedAt&&c.links.some(l=>l.type==='works_at'&&l.to===orgId));
/* ученик — частный случай контакта */
const contactForPerson=(state,personId)=>state.contacts.find(c=>!c.deletedAt&&c.personId===personId)||null;
function ensureStudentContact(store,personId,actor){const ex=contactForPerson(store.state,personId);if(ex)return ex;
  const p=store.find('people',personId);need(p&&!p.deletedAt,'Нет человека '+personId);
  const g=store.state.groups.find(x=>!x.deletedAt&&(x.studentIds||[]).includes(personId));
  return addContact(store,{org:p.org,name:p.name,stage:'student',cls:g?g.name:'',personId,tags:['ученик']},actor)}

/* ── лента событий ── */
function logEvent(store,contactId,type,text,actor,opt){opt=opt||{};need(EVENT_TYPES.includes(type),'Неизвестный тип события «'+type+'»');
  const c=live(store,'contacts',contactId);
  return store.add('events',{org:c.org,contactId,type,at:opt.at||store.now(),text:String(text||''),actor:actor||'system',data:opt.data||null},actor)}
function feed(state,contactId,opt){opt=opt||{};const idx=new Map();state.events.forEach((e,i)=>idx.set(e.id,i));
  let l=state.events.filter(e=>!e.deletedAt&&e.contactId===contactId&&(!opt.types||opt.types.includes(e.type)));
  l=l.sort((a,b)=>a.at<b.at?1:a.at>b.at?-1:idx.get(b.id)-idx.get(a.id));return opt.limit?l.slice(0,opt.limit):l}
function lastContact(state,contactId,org){const types=cfg(state,org).contactEventTypes;let m=null;
  for(const e of state.events)if(!e.deletedAt&&e.contactId===contactId&&types.includes(e.type)&&(!m||e.at>m))m=e.at;return m}

/* ── сделки, платежи, долг ── */
function addDeal(store,f,actor){const c=live(store,'contacts',f.contactId);const amount=Number(f.amount);need(isFinite(amount)&&amount>=0,'Сумма сделки: число ≥ 0');
  const from=N.date.normDate(f.from),to=N.date.normDate(f.to||f.from);need(from&&to&&to>=from,'Период сделки: даты «с» и «по»');
  const status=f.status||'active';need(DEAL_STATUS.includes(status),'Статус сделки: '+DEAL_STATUS.join(', '));
  return store.add('deals',{org:c.org,contactId:c.id,title:f.title||'Абонемент',amount,currency:f.currency||cfg(store.state,c.org).currency,from,to,status},actor)}
function setDealStatus(store,id,status,actor){live(store,'deals',id);need(DEAL_STATUS.includes(status),'Статус сделки: '+DEAL_STATUS.join(', '));return store.update('deals',id,{status},actor)}
function addPayment(store,f,actor){const d=live(store,'deals',f.dealId);const amount=Number(f.amount);need(isFinite(amount)&&amount>0,'Сумма платежа: число > 0');
  const date=N.date.normDate(f.date);need(date,'Дата платежа');const methods=cfg(store.state,d.org).paymentMethods.map(m=>m.id);
  const method=f.method||methods[0];need(methods.includes(method),'Способ оплаты: '+methods.join(', '));
  const p=store.add('payments',{org:d.org,dealId:d.id,contactId:d.contactId,date,amount,method},actor);
  const mn=cfg(store.state,d.org).paymentMethods.find(m=>m.id===method).name;
  logEvent(store,d.contactId,'payment','Оплата '+amount.toLocaleString('ru-RU').replace(/\u00a0/g,' ')+' '+d.currency+' ('+mn+') · «'+d.title+'»',actor,{at:date+'T12:00:00Z',data:{dealId:d.id,amount}});
  return p}
function dealBalance(state,dealId){const d=state.deals.find(x=>x.id===dealId&&!x.deletedAt);if(!d)return null;
  const paid=state.payments.filter(p=>!p.deletedAt&&p.dealId===dealId).reduce((s,p)=>s+p.amount,0);return{charged:d.amount,paid,debt:Math.max(0,d.amount-paid),prepaid:Math.max(0,paid-d.amount)}}
/** Долг контакта на дату asOf: сделки со статусом active/closed, начавшиеся не позже asOf, минус платежи по ним. */
function debt(state,contactId,asOf){let charged=0,paid=0;
  for(const d of state.deals){if(d.deletedAt||d.contactId!==contactId||!(d.status==='active'||d.status==='closed'))continue;if(asOf&&d.from>asOf)continue;
    const b=dealBalance(state,d.id);charged+=b.charged;paid+=Math.min(b.paid,b.charged)}
  return{charged,paid,debt:charged-paid}}
function debtors(state,org,asOf){return state.contacts.filter(c=>!c.deletedAt&&(org==null||c.org===org)).map(c=>({contact:c,debt:debt(state,c.id,asOf).debt})).filter(x=>x.debt>0).sort((a,b)=>b.debt-a.debt)}

/* ── задачи и напоминания ── */
function addTask(store,f,actor){need(f.title&&String(f.title).trim(),'У задачи нет текста');const due=N.date.normDate(f.due);need(due,'Срок задачи: дата');
  let org=f.org||'main';if(f.contactId){org=live(store,'contacts',f.contactId).org}
  const t=store.add('tasks',{org,contactId:f.contactId||null,title:String(f.title).trim(),due,assignee:f.assignee||actor||null,status:'open'},actor);
  if(t.contactId)logEvent(store,t.contactId,'task','Задача: «'+t.title+'» — срок '+due,actor,{data:{taskId:t.id}});return t}
function setTaskStatus(store,id,status,actor){const t=live(store,'tasks',id);need(TASK_STATUS.includes(status),'Статус задачи: '+TASK_STATUS.join(', '));if(t.status===status)return t;
  store.update('tasks',id,{status},actor);if(t.contactId&&status!=='open')logEvent(store,t.contactId,'task','Задача «'+t.title+'»: '+(status==='done'?'выполнена':'отменена'),actor,{data:{taskId:id}});return store.find('tasks',id)}
const doneTask=(store,id,actor)=>setTaskStatus(store,id,'done',actor);
function tasks(state,org,f){f=f||{};return state.tasks.filter(t=>!t.deletedAt&&(org==null||t.org===org)&&(!f.assignee||t.assignee===f.assignee)&&(!f.status||t.status===f.status)&&(!f.contactId||t.contactId===f.contactId)&&(!f.date||t.due===f.date)&&(!f.before||t.due<f.before)).sort((a,b)=>a.due<b.due?-1:a.due>b.due?1:0)}
const overdue=(state,org,today,assignee)=>tasks(state,org,{status:'open',before:today,assignee});

/* ── поиск, сегменты, «кого пора позвать» ── */
function summary(state,c,today){const dbt=debt(state,c.id,today).debt,lc=lastContact(state,c.id,c.org),ov=state.tasks.filter(t=>!t.deletedAt&&t.contactId===c.id&&t.status==='open'&&t.due<today).length;
  return{contact:c,debt:dbt,lastContactAt:lc,daysSince:lc?daysBetween(lc,today):null,overdue:ov}}
/** Фильтр: q (имя/телефон/почта/теги), type, stage, notStage[], tags[] (все), tagsAny[], source, cls, debt:true, noContactDays:N, hasOverdue:true, fields:{id:значение}. */
function matches(state,c,f,today){
  if(f.type&&c.type!==f.type)return false;
  if(f.stage!=null&&f.stage!==''&&c.stage!==f.stage)return false;if(f.notStage&&f.notStage.includes(c.stage))return false;
  if(f.source&&c.source!==f.source)return false;if(f.cls&&c.cls!==f.cls)return false;
  if(f.tags&&!f.tags.every(t=>c.tags.includes(t)))return false;if(f.tagsAny&&f.tagsAny.length&&!f.tagsAny.some(t=>c.tags.includes(t)))return false;
  if(f.fields)for(const k in f.fields)if(String(c.fields[k])!==String(f.fields[k]))return false;
  if(f.q){const q=norm(f.q),dq=digits(f.q);const hay=norm([c.name,c.email,c.telegram,c.note,c.cls,c.source,c.tags.join(' ')].join(' '));
    if(!(hay.includes(q)||(dq.length>=3&&digits(c.phone).includes(dq))))return false}
  if(f.debt||f.hasOverdue||f.noContactDays!=null){const s=summary(state,c,today);
    if(f.debt&&!(s.debt>0))return false;if(f.hasOverdue&&!s.overdue)return false;
    if(f.noContactDays!=null&&!(s.daysSince==null?daysBetween(day(firstAt(state,c)),today)>=f.noContactDays:s.daysSince>=f.noContactDays))return false}
  return true}
const firstAt=(state,c)=>{const e=state.events.find(x=>x.contactId===c.id&&x.type==='created');return e?e.at:'1970-01-01'};
function search(state,org,f,today){f=f||{};return state.contacts.filter(c=>!c.deletedAt&&(org==null||c.org===org)&&matches(state,c,f,today)).sort((a,b)=>a.name.localeCompare(b.name,'ru'))}
const segment=(state,org,f,today)=>search(state,org,f,today).map(c=>summary(state,c,today));
function runSegment(state,org,id,today){const s=(cfg(state,org).segments||[]).find(x=>x.id===id);need(s,'Нет сегмента «'+id+'»');return segment(state,org,s.filter,today)}
/** Кого пора позвать: нет контакта N дней (staleDays, у стадии можно свой), просроченные задачи, долг. */
function whoToCall(state,org,today){const set=cfg(state,org),out=[];
  for(const c of state.contacts){if(c.deletedAt||c.org!==org||!c.stage||c.type!=='person')continue;const st=stageOf(state,org,c.stage);if(!st||st.closed)continue;
    const s=summary(state,c,today),why=[];const lim=st.staleDays||set.staleDays;
    const since=s.daysSince!=null?s.daysSince:daysBetween(day(firstAt(state,c)),today);
    if(since>=lim)why.push({kind:'stale',days:since,never:s.daysSince==null});if(s.overdue)why.push({kind:'overdue',count:s.overdue});if(s.debt>0)why.push({kind:'debt',amount:s.debt});
    if(why.length)out.push({contact:c,why,score:(why.some(w=>w.kind==='debt')?3:0)+s.overdue*2+Math.min(since,60)/20})}
  return out.sort((a,b)=>b.score-a.score)}
function funnel(state,org){const set=cfg(state,org);const cs=state.contacts.filter(c=>!c.deletedAt&&c.org===org&&c.stage);
  return set.pipeline.map(s=>({stage:s,count:cs.filter(c=>c.stage===s.id).length,ids:cs.filter(c=>c.stage===s.id).map(c=>c.id)}))}

/* ── настройки: воронка, поля ── */
function setPipeline(store,stages,actor,org){org=org||'main';need(Array.isArray(stages)&&stages.length,'Воронка не может быть пустой');
  const ids=stages.map(s=>s.id);need(ids.every(Boolean)&&uniq(ids).length===ids.length,'У стадий должны быть уникальные id');need(stages.every(s=>s.name),'У каждой стадии нужно название');
  const used=uniq(store.list('contacts',org).map(c=>c.stage).filter(Boolean)).filter(id=>!ids.includes(id));
  need(!used.length,'Есть контакты в убираемых стадиях: '+used.join(', ')+' — сначала переведите их');
  const cur=cfg(store.state,org);return store.setSetting(org,'crm',Object.assign({},cur,{pipeline:stages.map(s=>Object.assign({},s))}),actor).crm}
function setCustomFields(store,fields,actor,org){org=org||'main';const ids=fields.map(f=>f.id);need(ids.every(Boolean)&&uniq(ids).length===ids.length,'У полей должны быть уникальные id');
  fields.forEach(f=>need(['text','number','date','select'].includes(f.type)&&f.name,'Поле «'+(f.name||f.id)+'»: тип text|number|date|select и название'));
  return store.setSetting(org,'crm',Object.assign({},cfg(store.state,org),{customFields:fields}),actor).crm}
function setCrmSetting(store,key,value,actor,org){org=org||'main';return store.setSetting(org,'crm',Object.assign({},cfg(store.state,org),{[key]:value}),actor).crm}

/* ── выгрузка ── */
function exportRows(state,org){const set=cfg(state,org);const head=['Имя','Тип','Телефон','Почта','Telegram','Источник','Стадия','Класс','Теги'].concat(set.customFields.map(f=>f.name),['Долг']);
  const rows=state.contacts.filter(c=>!c.deletedAt&&c.org===org).map(c=>{const st=stageOf(state,org,c.stage);
    return[c.name,c.type==='org'?'организация':'человек',c.phone,c.email,c.telegram,c.source,st?st.name:'',c.cls,c.tags.join(', ')].concat(set.customFields.map(f=>c.fields[f.id]==null?'':c.fields[f.id]),[debt(state,c.id).debt])});
  return[head].concat(rows)}

const crm={EVENT_TYPES,EVENT_NAMES,DEAL_STATUS,DEAL_NAMES,TASK_STATUS,cfg,daysBetween,
  addContact,updateContact,setStage,addTag,removeTag,addLink,removeLink,parentsOf,childrenOf,employerOf,membersOf,contactForPerson,ensureStudentContact,
  logEvent,feed,lastContact,addDeal,setDealStatus,addPayment,dealBalance,debt,debtors,
  addTask,setTaskStatus,doneTask,tasks,overdue,summary,search,segment,runSegment,whoToCall,funnel,
  setPipeline,setCustomFields,setCrmSetting,exportRows};
N.crm=crm;return crm});

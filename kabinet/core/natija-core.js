/* «Natija» — ядро кабинета: данные, правила, расчёты, импорт/экспорт, хранилище.
 * Чистый JS: без DOM, без зависимостей, без сети. Работает в браузере (window.Natija) и в Node (require).
 * Разделы: 1 Роли и настройки · 2 Календарь · 3 Модель и хранилище данных (store) · 4 Аудит и откат
 *          · 5 Расчёты (calc) · 6 CSV (импорт, экспорт, табель) · 7 Адаптеры хранилища.
 * Все данные в примерах вымышленные. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else root.Natija=factory();
})(typeof self!=='undefined'?self:this,function(){
'use strict';

/* ═════ 1. Роли и настройки ═════ */
const ROLES=['student','parent','teacher','homeroom','deputy','director','admin','owner'];
const ROLE_NAMES={student:'ученик',parent:'родитель',teacher:'учитель',homeroom:'классный руководитель',deputy:'завуч',director:'директор',admin:'администратор',owner:'владелец'};
const KINDS=['orgs','people','groups','subjects','works','grades','attendance', // учёба
  'contacts','deals','payments','tasks','events',                                  // CRM (crm.js)
  'slots','lessons',                                                               // расписание (schedule.js)
  'notifications'];                                                                // очередь уведомлений (notify.js)
const ABSENT='н'; // отметка «не был» в ячейке оценки

// Модули (crm.js, access.js, notify.js…) добавляют свои настройки по умолчанию через registerDefaults(fn): fn() → объект.
const defaultExt=[];
function registerDefaults(fn){if(!defaultExt.includes(fn))defaultExt.push(fn)}
// Настройки — это данные, а не код. Хранятся по организациям: state.settings[orgId] (отсутствующее берётся отсюда).
function defaultSettings(){const s=baseSettings();defaultExt.forEach(f=>Object.assign(s,f()));return s}
// Отключаемые модули (по умолчанию ВСЕ выключены — кабинет работает как личный инструмент одного учителя). Включаются в настройках:
// store.setSetting('main','modules',{funnel:true,…}) или Natija.modules.set(store,'billing',true,actor).
const MODULES={funnel:'Воронка лидов и стадии',billing:'Абонементы, платежи, долги',access:'Права по ролям',notify:'Очередь уведомлений',multiorg:'Несколько школ и групп (масштабы)'};
const modules={NAMES:MODULES,
  enabled(state,org,name){return!!getSettings(state,org||'main').modules[name]},
  set(store,name,on,actor,org){org=org||'main';if(!MODULES[name])throw new Error('Нет модуля «'+name+'»');return store.setSetting(org,'modules',Object.assign({},store.settings(org).modules,{[name]:!!on}),actor).modules}};
function baseSettings(){return{
  modules:{funnel:false,billing:false,access:false,notify:false,multiorg:false},
  scale:{min:2,max:5,pass:3,absent:ABSENT},                       // шкала оценок; 1–10, 1–100 — сменой чисел
  weights:{'ответ':1,'самостоятельная':1,'контрольная':1,'диктант':1,'тест':1,'сочинение':1,'диагностика':1}, // вес типа работы; по умолчанию 1 = простое среднее
  quarters:[{n:1,from:'2026-09-01',to:'2026-10-25'},{n:2,from:'2026-10-26',to:'2026-12-27'},{n:3,from:'2026-12-28',to:'2027-03-14'},{n:4,from:'2027-03-15',to:'2027-05-31'}],
  breaks:[['2026-10-26','2026-11-01'],['2026-12-28','2027-01-10'],['2027-03-15','2027-03-21']], // каникулы
  holidays:['2026-10-01','2026-12-08','2026-12-31','2027-03-08','2027-03-21','2027-03-22'],   // праздничные дни
  attention:{minScore:2.3,dropWeight:2,missWeight:.4,lowHwShare:.5,lowHwPoints:1.2,lowAvg:3,lowAvgPoints:1,dropShow:-.5,missShow:3,lastLessons:8}, // правила «списка внимания»
  effort:{hw:.7,attendance:.3}                                       // доли в «старании»
}}
function merge(a,b){ // глубокое слияние простых объектов (массивы заменяются целиком)
  if(b==null)return a;const o=Array.isArray(a)?a.slice():Object.assign({},a);
  if(Array.isArray(b)||typeof b!=='object')return b;
  for(const k in b)o[k]=(a&&typeof a[k]==='object'&&!Array.isArray(a[k])&&typeof b[k]==='object'&&b[k]&&!Array.isArray(b[k]))?merge(a[k],b[k]):b[k];
  return o}
function getSettings(state,org){return merge(defaultSettings(),(state.settings||{})[org||'main'])}

/* ═════ 2. Календарь (даты — строки ГГГГ-ММ-ДД, всё в UTC, чтобы не зависеть от часового пояса) ═════ */
const D=s=>new Date(s+'T00:00:00Z'),iso=d=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=D(s);d.setUTCDate(d.getUTCDate()+n);return iso(d)};
const dow=s=>D(s).getUTCDay(); // 0 — воскресенье
function isHoliday(date,set){return(set.holidays||[]).includes(date)||(set.breaks||[]).some(([a,b])=>date>=a&&date<=b)}
function quarterOf(date,set){const q=set.quarters;if(!q||!q.length)return 1;
  for(const x of q)if(date>=x.from&&date<=x.to)return x.n;
  return date<q[0].from?q[0].n:q[q.length-1].n}
function lessonDates(days,from,to,set){const o=[];for(let d=from;d<=to;d=addDays(d,1))if(days.includes(dow(d))&&!isHoliday(d,set||{}))o.push(d);return o}
function normDate(s){s=String(s||'').trim();let m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);if(!m)m=(x=>x&&[x[0],x[3],x[2],x[1]])(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/.exec(s));
  if(!m)return null;const r=m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');const d=D(r);return isNaN(d)||iso(d)!==r?null:r}

/* ═════ 3. Модель данных и хранилище ═════
 * Каждая сущность: {id, org, deletedAt:null|время, …поля}. Коллекции — массивы в state.
 *  orgs     {id,name}
 *  people   {id,org,name,roles:[{role,groupId?,childIds?}]}  — у человека может быть несколько ролей
 *  groups   {id,org,name,grade,teacherId,days:[1..6],studentIds:[]}  — класс или группа
 *  subjects {id,org,name}
 *  works    {id,org,groupId,subjectId,date,type,title,title2?}  — работа/урок (тип → вес в настройках)
 *  grades   {id,org,workId,studentId,value}  — value: число, 'н' или пусто (пустое не хранится)
 *  attendance {id,org,groupId,studentId,date,status,lessonId?}  — status: present | absent | late | excused
 * Модули поверх ядра (отдельные файлы, подключаются после natija-core.js; описание — README.md):
 *  contacts/deals/payments/tasks/events — CRM (crm.js) · slots/lessons — расписание (schedule.js)
 *  отметки посещаемости — attendance.js · права по ролям — access.js · notifications — очередь уведомлений (notify.js) */
function emptyState(){return{v:1,seq:0,settings:{},audit:[],orgs:[],people:[],groups:[],subjects:[],works:[],grades:[],attendance:[],contacts:[],deals:[],payments:[],tasks:[],events:[],slots:[],lessons:[],notifications:[]}}
const clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
/** Миграция состояния к текущему формату: недостающие коллекции, счётчик, версия. Идемпотентна; ничего не удаляет. */
function migrate(state){state=state||emptyState();KINDS.forEach(k=>{if(!Array.isArray(state[k]))state[k]=[]});
  if(!Array.isArray(state.audit))state.audit=[];if(!state.settings||typeof state.settings!=='object')state.settings={};
  state.seq=state.seq||0;state.v=1;return state}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const hasRole=(p,role,groupId)=>(p.roles||[]).some(r=>r.role===role&&(groupId==null||r.groupId==null||r.groupId===groupId));

function createStore(opts){
  opts=opts||{};const adapter=opts.adapter||memoryAdapter();const now=opts.now||(()=>new Date().toISOString());
  let state=null;const subs=new Set();
  const loaded=adapter.load();state=migrate(loaded&&loaded.seq!=null?loaded:Object.assign(emptyState(),loaded||{}));
  let saving=false;const emit=()=>{saving=true;try{adapter.save(state)}finally{saving=false}subs.forEach(f=>{try{f(state)}catch(e){}})};
  if(adapter.subscribe)adapter.subscribe(s=>{if(s&&!saving){state=s;subs.forEach(f=>f(state))}}); // чужое изменение (другая вкладка) подхватываем, своё — нет
  const nextId=p=>p+(++state.seq).toString(36);
  const find=(kind,id)=>state[kind].find(x=>x.id===id);
  function log(actor,kind,entityId,action,before,after,org,note){const e={id:nextId('a'),at:now(),actor:actor||'system',org:org||null,kind,entityId,action,before:clone(before),after:clone(after)};if(note)e.note=note;state.audit.push(e);return e}
  const api={
    get state(){return state},
    subscribe(f){subs.add(f);return()=>subs.delete(f)},
    nextId,find,now,
    /** Список живых сущностей организации (includeDeleted — вместе с удалёнными). */
    list(kind,org,includeDeleted){return state[kind].filter(x=>(org==null||x.org===org)&&(includeDeleted||!x.deletedAt))},
    settings(org){return getSettings(state,org)},
    /** Создать сущность. Возвращает её. */
    add(kind,obj,actor){const o=Object.assign({},clone(obj),{deletedAt:null});o.id=o.id||nextId(kind[0]);o.org=o.org||'main';
      if(find(kind,o.id))throw new Error('Уже есть '+kind+' '+o.id);state[kind].push(o);log(actor,kind,o.id,'create',null,o,o.org);emit();return o},
    /** Изменить поля сущности (patch — частичный объект). */
    update(kind,id,patch,actor){const o=find(kind,id);if(!o)throw new Error('Нет '+kind+' '+id);
      const before={},after={};for(const k in patch){if(k==='id'||k==='org')continue;if(!same(o[k],patch[k])){before[k]=clone(o[k]);after[k]=clone(patch[k]);o[k]=clone(patch[k])}}
      if(Object.keys(after).length){log(actor,kind,id,'update',before,after,o.org);emit()}return o},
    /** Мягкое удаление: запись остаётся, deletedAt ставится. */
    remove(kind,id,actor){const o=find(kind,id);if(!o)throw new Error('Нет '+kind+' '+id);if(o.deletedAt)return o;
      o.deletedAt=now();log(actor,kind,id,'delete',{deletedAt:null},{deletedAt:o.deletedAt},o.org);emit();return o},
    restore(kind,id,actor){const o=find(kind,id);if(!o||!o.deletedAt)return o;const was=o.deletedAt;o.deletedAt=null;log(actor,kind,id,'restore',{deletedAt:was},{deletedAt:null},o.org);emit();return o},
    /** Поставить/сменить/убрать оценку ученику за работу. value: число, 'н' или null (убрать). */
    setGrade(workId,studentId,value,actor){const w=find('works',workId);if(!w)throw new Error('Нет работы '+workId);
      const set=getSettings(state,w.org);const v=checkGrade(value,set.scale);if(v.error)throw new Error(v.error);
      const g=state.grades.find(x=>x.workId===workId&&x.studentId===studentId&&!x.deletedAt);
      if(value==null||value===''){if(g)api.remove('grades',g.id,actor);return null}
      if(g){api.update('grades',g.id,{value:v.value},actor);return g}
      return api.add('grades',{org:w.org,workId,studentId,value:v.value},actor)},
    /** Сменить настройку по пути: setSetting('main','scale',{min:1,max:10}) — запись в аудите. */
    setSetting(org,key,value,actor){org=org||'main';const cur=state.settings[org]||(state.settings[org]={});const before=clone(cur[key]);
      cur[key]=clone(value);log(actor,'settings',org+'/'+key,'update',{[key]:before},{[key]:clone(value)},org);emit();return getSettings(state,org)},
    /** Откат правки по номеру записи аудита. Сам откат тоже пишется в аудит (его можно откатить). */
    rollback(auditId,actor){const e=state.audit.find(x=>x.id===auditId);if(!e)throw new Error('Нет записи аудита '+auditId);
      if(e.rolledBack)throw new Error('Правка уже откатана');
      if(e.kind==='settings'){const [org,key]=e.entityId.split('/');const cur=state.settings[org]||(state.settings[org]={});
        const was=clone(cur[key]);if(e.before[key]===undefined)delete cur[key];else cur[key]=clone(e.before[key]);
        e.rolledBack=true;log(actor,'settings',e.entityId,'rollback',{[key]:was},{[key]:clone(e.before[key])},org,auditId);emit();return}
      const o=find(e.kind,e.entityId);if(!o)throw new Error('Сущность уже не найдена');
      let before={},after={};
      if(e.action==='create'){before={deletedAt:o.deletedAt};o.deletedAt=now();after={deletedAt:o.deletedAt}}
      else if(e.action==='delete'){before={deletedAt:o.deletedAt};o.deletedAt=null;after={deletedAt:null}}
      else if(e.action==='restore'){before={deletedAt:o.deletedAt};o.deletedAt=e.before.deletedAt;after={deletedAt:o.deletedAt}}
      else if(e.action==='update'){for(const k in e.before){before[k]=clone(o[k]);o[k]=clone(e.before[k]);after[k]=clone(e.before[k])}}
      else throw new Error('Эту запись откатить нельзя');
      e.rolledBack=true;log(actor,e.kind,e.entityId,'rollback',before,after,o.org,auditId);emit()},
    /** История правок: по сущности или всей организации (новые — сверху). */
    history(filter){filter=filter||{};return state.audit.filter(e=>(!filter.kind||e.kind===filter.kind)&&(!filter.entityId||e.entityId===filter.entityId)&&(!filter.org||e.org===filter.org)&&(!filter.actor||e.actor===filter.actor)).slice().reverse()},
    save(){emit()},
    replace(s){state=migrate(s);emit()},
    /** Сброс: пустое состояние (адаптер получает его же). Используйте для «начать заново»; демо после этого заполняет свои данные. */
    reset(){state=emptyState();emit();return state}
  };
  return api}

function checkGrade(v,scale){ // проверка значения оценки по шкале: {value} или {error}
  if(v==null||v==='')return{value:null};
  if(v===scale.absent||v==='н'||v==='Н')return{value:scale.absent};
  const n=typeof v==='number'?v:Number(String(v).replace(',','.'));
  if(!isFinite(n)||String(v).trim()==='')return{error:'не число: «'+v+'»'};
  if(n<scale.min||n>scale.max)return{error:'вне шкалы '+scale.min+'–'+scale.max+': '+v};
  return{value:n}}

/* ═════ 5. Расчёты — чистые функции, без обращения к хранилищу ═════ */
const f1=v=>v==null||isNaN(v)?'—':(Math.round(v*10)/10).toFixed(1).replace('.',',');
const isNum=v=>typeof v==='number'&&isFinite(v);
const calc={
  f1,isNum,
  /** Простое среднее чисел; пустой список → null. */
  mean(a){return a.length?a.reduce((x,y)=>x+y,0)/a.length:null},
  /** Взвешенное среднее: items=[{value,type}], weights={тип:вес}; неизвестный тип — вес 1. Не числа («н») пропускаются. */
  weightedMean(items,weights){weights=weights||{};let s=0,w=0;
    for(const it of items){if(!isNum(it.value))continue;const k=weights[it.type];const x=k==null?1:k;s+=it.value*x;w+=x}
    return w?s/w:null},
  /** Итог за период по среднему: округление «от .5 вверх», не ниже минимума шкалы и не выше максимума. */
  finalGrade(avg,scale){if(avg==null)return null;scale=scale||{min:2,max:5};return Math.min(scale.max,Math.max(scale.min,Math.round(avg+0.0001)))},
  /** Оценки ученика (из state) → [{value,type,date,quarter,workId}]; фильтры: subjectId, groupId, quarter, from, to. */
  gradeItems(state,studentId,f){f=f||{};const set=getSettings(state,f.org);const ws=new Map(state.works.filter(w=>!w.deletedAt).map(w=>[w.id,w]));const o=[];
    for(const g of state.grades){if(g.deletedAt||g.studentId!==studentId)continue;const w=ws.get(g.workId);if(!w)continue;
      if(f.subjectId&&w.subjectId!==f.subjectId)continue;if(f.groupId&&w.groupId!==f.groupId)continue;
      const q=quarterOf(w.date,set);if(f.quarter&&q!==f.quarter)continue;if(f.from&&w.date<f.from)continue;if(f.to&&w.date>f.to)continue;
      o.push({value:g.value,type:w.type,date:w.date,quarter:q,workId:w.id})}
    return o.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0)},
  /** Средний балл ученика с учётом весов и шкалы из настроек. */
  average(state,studentId,f){const set=getSettings(state,(f||{}).org);return calc.weightedMean(calc.gradeItems(state,studentId,f),set.weights)},
  /** Итог за четверть. */
  quarterFinal(state,studentId,subjectId,quarter,org){const set=getSettings(state,org);return calc.finalGrade(calc.average(state,studentId,{subjectId,quarter,org}),set.scale)},
  /** Доля посещённых занятий (late и excused — не пропуск по умолчанию считается только absent). */
  attendanceShare(state,studentId,groupId){const a=state.attendance.filter(x=>!x.deletedAt&&x.studentId===studentId&&(!groupId||x.groupId===groupId));
    return a.length?1-a.filter(x=>x.status==='absent').length/a.length:null},
  /** Старание: доля сданной домашки и посещаемость по весам из настроек. */
  effort(hw,att,set){const e=(set||defaultSettings()).effort;return hw*e.hw+att*e.attendance},
  /** Список внимания. entries=[{id,a1,a2,miss,hw,topic?}] → отсортированный список {id,score,d,why[],a2}.
   *  Формула как в демо: балл падает (×2), пропуски (×0,4), ДЗ меньше доли, средний ниже порога; в список — при score ≥ minScore. */
  attention(entries,set){const A=(set||defaultSettings()).attention;
    return entries.map(x=>{const d=x.a1!=null&&x.a2!=null?x.a2-x.a1:0;
      const score=Math.max(0,-d)*A.dropWeight+x.miss*A.missWeight+(x.hw<A.lowHwShare?A.lowHwPoints:0)+(x.a2!=null&&x.a2<A.lowAvg?A.lowAvgPoints:0);
      const why=[];if(d<=A.dropShow)why.push('балл '+f1(d)+' за четверть');
      if(x.miss>=A.missShow)why.push('пропущено '+x.miss+' из последних '+A.lastLessons+' занятий');
      if(x.hw<A.lowHwShare)why.push('ДЗ сдано '+Math.round(x.hw*100)+'%');
      if(x.topic)why.push('просадка по теме «'+x.topic+'»');
      return Object.assign({},x,{score,d,why})}).filter(x=>x.why.length&&x.score>=A.minScore).sort((x,y)=>y.score-x.score)},
  /** Место в списке по ключу. list=[{id,…}] → {i (с 1), n, s (отсортированный)}; desc=false — с конца. */
  rank(list,id,key,desc){desc=desc!==false;const s=[...list].sort((x,y)=>desc?y[key]-x[key]:x[key]-y[key]);return{i:s.findIndex(x=>x.id===id)+1,n:s.length,s}},
  /** Рейтинг «по средним» (оценки): list=[{id,a}] → отсортированный по убыванию. */
  ratingByAverage(list){return calc.rank(list,null,'a',true).s},
  /** Рейтинг «по старанию/динамике»: list=[{id,e}] → по убыванию e (старание = ДЗ и посещаемость; динамика — через growth). */
  ratingByEffort(list){return calc.rank(list,null,'e',true).s},
  /** Рост в местах за период: место было − место стало (плюс — поднялся). nowList, oldList=[{id,a}]. */
  growth(nowList,oldList,id){const now=calc.rank(nowList,id,'a').i,was=calc.rank(oldList,id,'a').i;return was-now}
};

/* ═════ 6. CSV: разбор, импорт, экспорт, табель ═════ */
function parseCSV(text){ // → строки (массивы). Разделитель определяется по первой строке: ; , или табуляция. Кавычки "…" с удвоением.
  text=String(text).replace(/^\uFEFF/,'');const first=text.split(/\r?\n/)[0]||'';
  const sep=[';','\t',','].map(c=>[c,first.split(c).length]).sort((a,b)=>b[1]-a[1])[0][0];
  const rows=[];let row=[],cell='',q=false;
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;
    else if(c===sep){row.push(cell);cell=''}
    else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell=''}
    else cell+=c}
  if(cell!==''||row.length){row.push(cell);rows.push(row)}
  return rows.filter(r=>r.some(c=>String(c).trim()!==''))}
function toCSV(rows,o){o=o||{};const sep=o.sep||';';return(o.bom===false?'':'\uFEFF')+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(sep)).join('\r\n')}
const HEAD={fio:['фио','имя','ученик','фамилия имя','фамилия и имя','name'],cls:['класс','группа','class','group'],
  subj:['предмет','subject'],date:['дата','date'],val:['балл','оценка','grade','score'],type:['тип','вид работы','type']};
function headMap(row,names){const low=row.map(c=>String(c).trim().toLowerCase().replace(/ё/g,'е')),m={};
  for(const k of names){const i=low.findIndex(c=>HEAD[k].includes(c));if(i>=0)m[k]=i}return m}
const cmpName=s=>String(s).trim().replace(/\s+/g,' ').toLowerCase().replace(/ё/g,'е');

/** Импорт списка класса. Колонки: ФИО, класс (заголовок обязателен). Ничего не пишет — возвращает разбор:
 *  {people:[{name,groupName}], groups:[имена], errors:[{line,text}], rows:N}. Применить: applyClassImport(store,result,actor). */
function importClassList(text){const rows=parseCSV(text),res={people:[],groups:[],errors:[],rows:0};
  if(!rows.length){res.errors.push({line:1,text:'пустой файл'});return res}
  const h=headMap(rows[0],['fio','cls']);
  if(h.fio==null||h.cls==null){res.errors.push({line:1,text:'в заголовке нужны колонки «ФИО» и «Класс»'});return res}
  const seen=new Set();
  rows.slice(1).forEach((r,i)=>{const line=i+2;res.rows++;const name=String(r[h.fio]||'').trim().replace(/\s+/g,' '),cls=String(r[h.cls]||'').trim();
    if(!name){res.errors.push({line,text:'пустое ФИО'});return}
    if(name.split(' ').length<2){res.errors.push({line,text:'в ФИО нужно минимум два слова: «'+name+'»'});return}
    if(!cls){res.errors.push({line,text:'не указан класс для «'+name+'»'});return}
    const key=cmpName(name)+'|'+cmpName(cls);if(seen.has(key)){res.errors.push({line,text:'повтор: «'+name+'», '+cls});return}seen.add(key);
    res.people.push({name,groupName:cls});if(!res.groups.includes(cls))res.groups.push(cls)});
  return res}
function applyClassImport(store,res,actor,org){org=org||'main';const added={groups:0,people:0};
  const gm=new Map(store.list('groups',org).map(g=>[cmpName(g.name),g]));
  for(const n of res.groups){if(!gm.has(cmpName(n))){gm.set(cmpName(n),store.add('groups',{org,name:n,studentIds:[],days:[1,3,5]},actor));added.groups++}}
  for(const p of res.people){const g=gm.get(cmpName(p.groupName));
    const ex=store.list('people',org).find(x=>cmpName(x.name)===cmpName(p.name)&&hasRole(x,'student',g.id));
    if(ex)continue;const per=store.add('people',{org,name:p.name,roles:[{role:'student',groupId:g.id}]},actor);
    store.update('groups',g.id,{studentIds:g.studentIds.concat(per.id)},actor);added.people++}
  return added}

/** Импорт оценок. Колонки: Ученик, Предмет, Дата, Балл, Тип (+ необязательно Класс — для одноимённых учеников).
 *  Проверки: ученик и предмет найдены в state, дата, балл по шкале организации, тип известен (есть в весах). */
function importGrades(text,state,org){org=org||'main';const set=getSettings(state,org),rows=parseCSV(text),res={items:[],errors:[],rows:0};
  if(!rows.length){res.errors.push({line:1,text:'пустой файл'});return res}
  const h=headMap(rows[0],['fio','subj','date','val','type','cls']);
  const need=['fio','subj','date','val','type'].filter(k=>h[k]==null);
  if(need.length){res.errors.push({line:1,text:'в заголовке не хватает колонок: '+need.map(k=>HEAD[k][0]).join(', ')});return res}
  const stu=state.people.filter(p=>p.org===org&&!p.deletedAt&&hasRole(p,'student')),subs=state.subjects.filter(s=>s.org===org&&!s.deletedAt);
  rows.slice(1).forEach((r,i)=>{const line=i+2;res.rows++;const errs=[];
    const nm=cmpName(r[h.fio]||''),cl=h.cls!=null?cmpName(r[h.cls]||''):null;
    let cand=stu.filter(p=>cmpName(p.name)===nm);
    if(cl&&cand.length>1)cand=cand.filter(p=>(p.roles||[]).some(x=>x.role==='student'&&(state.groups.find(g=>g.id===x.groupId)||{name:''}).name&&cmpName(state.groups.find(g=>g.id===x.groupId).name)===cl));
    if(!cand.length)errs.push('ученик не найден: «'+String(r[h.fio]||'').trim()+'»');else if(cand.length>1)errs.push('несколько учеников «'+String(r[h.fio]).trim()+'» — добавьте колонку «Класс»');
    const sn=cmpName(r[h.subj]||'');const sj=subs.find(s=>cmpName(s.name)===sn||s.id===String(r[h.subj]).trim());if(!sj)errs.push('предмет не найден: «'+String(r[h.subj]||'').trim()+'»');
    const date=normDate(r[h.date]);if(!date)errs.push('неверная дата: «'+String(r[h.date]||'').trim()+'» (нужно ГГГГ-ММ-ДД или ДД.ММ.ГГГГ)');
    const gv=checkGrade(String(r[h.val]||'').trim(),set.scale);if(gv.error||gv.value==null)errs.push('балл: '+(gv.error||'пусто'));
    const type=String(r[h.type]||'').trim().toLowerCase();if(!(type in set.weights))errs.push('неизвестный тип работы: «'+type+'» (есть: '+Object.keys(set.weights).join(', ')+')');
    if(errs.length)res.errors.push({line,text:errs.join('; ')});
    else res.items.push({studentId:cand[0].id,subjectId:sj.id,date,value:gv.value,type,line})});
  return res}
/** Записать разобранные оценки: работа (группа+предмет+дата+тип) создаётся при необходимости. */
function applyGradesImport(store,res,actor,org){org=org||'main';const st=store.state;let works=0,grades=0;
  for(const it of res.items){const stud=store.find('people',it.studentId);const gr=(stud.roles.find(r=>r.role==='student')||{}).groupId;
    let w=st.works.find(x=>!x.deletedAt&&x.org===org&&x.groupId===gr&&x.subjectId===it.subjectId&&x.date===it.date&&x.type===it.type);
    if(!w){w=store.add('works',{org,groupId:gr,subjectId:it.subjectId,date:it.date,type:it.type,title:'Импорт'},actor);works++}
    store.setGrade(w.id,it.studentId,it.value,actor);grades++}
  return{works,grades}}

/** Таблица итоговых оценок четверти для вставки в Kundalik: заголовок + строки [№, ФИО, предмет1, …]. */
function kundalikRows(state,groupId,quarter,org){org=org||'main';const set=getSettings(state,org);
  const g=state.groups.find(x=>x.id===groupId);if(!g)throw new Error('Нет группы '+groupId);
  const subs=state.subjects.filter(s=>s.org===org&&!s.deletedAt);
  const stu=g.studentIds.map(id=>state.people.find(p=>p.id===id)).filter(p=>p&&!p.deletedAt);
  return[['№','ФИО',...subs.map(s=>s.name)],...stu.map((p,i)=>[i+1,p.name,...subs.map(s=>{const f=calc.quarterFinal(state,p.id,s.id,quarter,org);return f==null?'':f})])]}
/** Табель ученика (структура данных; печать — позже): итоги по предметам за четверть и посещаемость. */
function reportCard(state,studentId,quarter,org){org=org||'main';const set=getSettings(state,org);
  const p=state.people.find(x=>x.id===studentId);if(!p)throw new Error('Нет ученика '+studentId);
  const gid=((p.roles||[]).find(r=>r.role==='student')||{}).groupId,g=state.groups.find(x=>x.id===gid);
  const subjects=state.subjects.filter(s=>s.org===org&&!s.deletedAt).map(s=>{
    const items=calc.gradeItems(state,studentId,{subjectId:s.id,quarter,org});const avg=calc.weightedMean(items,set.weights);
    return{subjectId:s.id,name:s.name,count:items.filter(i=>isNum(i.value)).length,average:avg,final:calc.finalGrade(avg,set.scale)}});
  const att=state.attendance.filter(a=>!a.deletedAt&&a.studentId===studentId&&quarterOf(a.date,set)===quarter);
  const lessons=att.length,absent=att.filter(a=>a.status==='absent').length;
  return{student:{id:p.id,name:p.name},group:g?{id:g.id,name:g.name}:null,quarter,subjects,attendance:{lessons,absent,share:lessons?1-absent/lessons:null}}}

/* ═════ 7. Адаптеры хранилища ═════
 * Контракт: {load()→state|null, save(state), subscribe?(cb)→отписка}. Синхронный load/save; для сервера (http) — см. README. */
function memoryAdapter(initial){let s=initial?clone(initial):null;const subs=new Set();
  return{kind:'memory',load(){return s?clone(s):null},save(x){s=clone(x);subs.forEach(f=>f(clone(s)))},subscribe(f){subs.add(f);return()=>subs.delete(f)}}}
/** localStorage: хранит {v:1,s:состояние} под ключом (для демо — 'natija-demo-v1'). opts.storage — подмена (в тестах). Недоступное хранилище не ломает работу. */
function localStorageAdapter(key,opts){opts=opts||{};key=key||'natija-demo-v1';
  const st=()=>{try{return opts.storage||(typeof localStorage!=='undefined'?localStorage:null)}catch(e){return null}};
  return{kind:'localStorage',key,
    load(){try{const x=JSON.parse(st().getItem(key)||'null');return x&&x.v===1?x.s:null}catch(e){return null}},
    save(s){try{st().setItem(key,JSON.stringify({v:1,s}))}catch(e){}},
    clear(){try{st().removeItem(key)}catch(e){}},
    subscribe(f){if(typeof window==='undefined'||!window.addEventListener)return()=>{};
      const h=e=>{if(e.key===key)f(this.load())};window.addEventListener('storage',h);return()=>window.removeEventListener('storage',h)}}}
/* http — заготовка (волна 3+): тот же контракт, но через сервер.
 *   GET  {base}/state  → 200 {state, rev}        load() (асинхронный вариант: loadAsync)
 *   PUT  {base}/state  {state, rev} → 200 {rev} | 409 (конфликт: сервер вернёт свежее состояние)
 *   GET  {base}/events (SSE)                      subscribe()
 * Авторизация — заголовок Authorization; в ядре сетевых запросов нет. */
function httpAdapter(){throw new Error('http-адаптер пока описан только контрактом (см. README)')}

/* ═════ 8. Резервная копия: всё состояние одним файлом JSON ═════
 * {app:'natija', format:1, at, state, extra}. extra — любые данные оболочки (язык, вид экранов); ядро их не читает. */
const backup={
  toJSON(store,extra){return JSON.stringify({app:'natija',format:1,at:store.now(),state:store.state,extra:extra==null?null:extra})},
  /** Проверить файл, ничего не меняя: {ok:true,state,extra,at,counts}|{ok:false,error}. */
  parse(text){let o;try{o=JSON.parse(String(text))}catch(e){return{ok:false,error:'Это не файл копии «Natija»: не удалось прочитать JSON.'}}
    if(!o||o.app!=='natija'||!o.state||typeof o.state!=='object')return{ok:false,error:'Это не файл копии «Natija» (нет метки app).'};
    if(o.format!==1)return{ok:false,error:'Неизвестная версия формата копии: '+o.format+'.'};
    const st=o.state;for(const k of KINDS.concat(['audit'])){if(st[k]!==undefined&&!Array.isArray(st[k]))return{ok:false,error:'Повреждён раздел «'+k+'» (ожидался список).'};
      for(const e of st[k]||[])if(!e||typeof e!=='object'||e.id==null)return{ok:false,error:'Повреждена запись в разделе «'+k+'» (нет id).'}}
    const state=migrate(clone(st));const counts={};KINDS.forEach(k=>{counts[k]=state[k].filter(x=>!x.deletedAt).length});
    return{ok:true,state,extra:o.extra==null?null:o.extra,at:o.at||null,counts}},
  /** Загрузить копию в хранилище (всё прежнее заменяется) и записать в аудит. */
  apply(store,text,actor){const r=backup.parse(text);if(!r.ok)throw new Error(r.error);store.replace(r.state);store.setSetting('main','lastImport',r.at||store.now(),actor||'user');return r}};

const api={ROLES,ROLE_NAMES,KINDS,ABSENT,defaultSettings,getSettings,merge,registerDefaults,modules,migrate,backup,
  date:{addDays,dow,isHoliday,quarterOf,lessonDates,normDate},
  createStore,emptyState,hasRole,checkGrade,calc,
  csv:{parseCSV,toCSV,importClassList,applyClassImport,importGrades,applyGradesImport,kundalikRows,reportCard},
  adapters:{memory:memoryAdapter,localStorage:localStorageAdapter,http:httpAdapter}};
return api;
});

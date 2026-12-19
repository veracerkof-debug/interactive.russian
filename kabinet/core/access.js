/* «Natija» — права по ролям: таблица «роль × сущность × действие» как данные в настройках + can(user, action, entity, record, state).
 * Модуль «access» (настройки.modules.access) по умолчанию ВЫКЛЮЧЕН: пока он не включён, can(…, state) разрешает всё. Подключается после natija-core.js. В браузере — Natija.access.
 * Значение в таблице: 'all' — любые записи, 'own' — только «свои» (см. ownRecord), false/нет — нельзя.
 * user — запись people ({id, roles:[{role, groupId?, childIds?}]}); у человека может быть несколько ролей — действует самая широкая.
 * Финансы (deals, payments) — только владелец и администратор. Родитель видит только своих детей, ученик — себя, учитель — свои группы. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./natija-core.js'));
  else factory(root.Natija);
})(typeof self!=='undefined'?self:this,function(N){
'use strict';
const ACTIONS=['read','write','delete'];
const ENTITIES=['people','groups','subjects','works','grades','attendance','slots','lessons','contacts','events','tasks','deals','payments','notifications','settings','audit'];
const ENTITY_NAMES={people:'люди',groups:'классы и группы',subjects:'предметы',works:'работы и уроки',grades:'оценки',attendance:'посещаемость',slots:'расписание (слоты)',lessons:'занятия',contacts:'контакты CRM',events:'лента контактов',tasks:'задачи',deals:'сделки и абонементы',payments:'платежи',notifications:'уведомления',settings:'настройки школы',audit:'журнал правок'};
const RW=(r,w,d)=>({read:r,write:w,delete:d});
const ALL=RW('all','all','all');
const NONE=RW(false,false,false);

function defaultAccess(){
  const full={};ENTITIES.forEach(e=>full[e]=ALL);
  const director=Object.assign({},full,{deals:NONE,payments:NONE}); // финансы — не директору
  const deputy=Object.assign({},NONE_ALL(),{people:RW('all','all',false),groups:RW('all','all',false),subjects:RW('all',false,false),works:RW('all','all',false),grades:RW('all','all',false),attendance:RW('all','all',false),slots:RW('all','all',false),lessons:RW('all','all',false),
    contacts:RW('all',false,false),events:RW('all',false,false),tasks:RW('own','own','own'),notifications:RW('all',false,false),settings:RW('all',false,false)});
  const teacher=Object.assign({},NONE_ALL(),{people:RW('own',false,false),groups:RW('own',false,false),subjects:RW('all',false,false),works:RW('own','own','own'),grades:RW('own','own','own'),attendance:RW('own','own',false),slots:RW('own',false,false),lessons:RW('own','own',false),
    contacts:RW('own','own',false),events:RW('own','own',false),tasks:RW('own','own','own')});
  const homeroom=Object.assign({},NONE_ALL(),{people:RW('own',false,false),groups:RW('own',false,false),subjects:RW('all',false,false),works:RW('own',false,false),grades:RW('own',false,false),attendance:RW('own','own',false),slots:RW('own',false,false),lessons:RW('own',false,false),contacts:RW('own',false,false),events:RW('own',false,false),tasks:RW('own','own','own')});
  const kid={people:RW('own',false,false),groups:RW('own',false,false),subjects:RW('all',false,false),works:RW('own',false,false),grades:RW('own',false,false),attendance:RW('own',false,false),slots:RW('own',false,false),lessons:RW('own',false,false),notifications:RW('own',false,false)};
  return{owner:full,admin:full,director,deputy,teacher,homeroom,parent:Object.assign({},NONE_ALL(),kid),student:Object.assign({},NONE_ALL(),kid)}}
function NONE_ALL(){const o={};ENTITIES.forEach(e=>o[e]=NONE);return o}
N.registerDefaults(()=>({access:defaultAccess()}));

const rank=v=>v==='all'?2:v==='own'?1:0;
const roleNames=u=>(u.roles||[]).map(r=>r.role);
const groupsOfUser=(user,role,state)=>{const ids=new Set();
  for(const r of user.roles||[]){if(r.role!==role)continue;if(r.groupId)ids.add(r.groupId)}
  if(role==='teacher'||role==='homeroom')for(const g of (state&&state.groups)||[])if(!g.deletedAt&&g.teacherId===user.id&&role==='teacher')ids.add(g.id);
  return ids};
const kidsOf=user=>{const s=new Set();(user.roles||[]).forEach(r=>{if(r.role==='parent')(r.childIds||[]).forEach(c=>s.add(c))});return s};
const groupOf=(state,id)=>state&&state.groups.find(g=>g.id===id);
const studentsOfGroups=(state,gids)=>{const s=new Set();if(state)for(const id of gids){const g=groupOf(state,id);if(g)(g.studentIds||[]).forEach(x=>s.add(x))}return s};
const groupsWithStudents=(state,ids)=>{const s=new Set();if(state)for(const g of state.groups)if((g.studentIds||[]).some(x=>ids.has(x)))s.add(g.id);return s};

/** Своя ли запись для роли role. Без state ограничиваемся полями самой записи. */
function ownRecord(user,role,entity,r,state){if(!r)return true; // без записи «свои» = раздел доступен
  const self=user.id;
  if(role==='student'||role==='parent'){const ids=role==='student'?new Set([self]):kidsOf(user);const gids=groupsWithStudents(state,ids);
    switch(entity){
      case 'people':return ids.has(r.id)||(role==='parent'&&r.id===self);
      case 'grades':case 'attendance':return ids.has(r.studentId);
      case 'groups':return gids.has(r.id);
      case 'works':case 'lessons':case 'slots':return gids.has(r.groupId);
      case 'notifications':return r.recipientId===self;
      default:return false}}
  if(role==='teacher'||role==='homeroom'){const gids=groupsOfUser(user,role,state);const sts=studentsOfGroups(state,gids);
    switch(entity){
      case 'groups':return gids.has(r.id);
      case 'people':return r.id===self||sts.has(r.id);
      case 'works':case 'attendance':case 'slots':return gids.has(r.groupId)||(entity==='slots'&&r.teacherId===self);
      case 'lessons':return gids.has(r.groupId)||r.teacherId===self;
      case 'grades':{const w=state&&state.works.find(x=>x.id===r.workId);return!!w&&gids.has(w.groupId)}
      case 'contacts':return(r.personId&&sts.has(r.personId))||r.owner===self;
      case 'events':{const c=state&&state.contacts.find(x=>x.id===r.contactId);return!!c&&(!!(c.personId&&sts.has(c.personId))||c.owner===self)}
      case 'tasks':return r.assignee===self;
      default:return false}}
  if(role==='deputy'&&entity==='tasks')return r.assignee===self;
  return false}

/** Можно ли user сделать action над сущностью entity (и записью record, если она есть). Возвращает true/false. */
function can(user,action,entity,record,state){if(!user||!ACTIONS.includes(action))return false;
  const org=(record&&record.org)||user.org||'main';
  if(state&&!N.modules.enabled(state,org,'access'))return true; // модуль выключен — один пользователь, ограничений нет
  const table=state?N.getSettings(state,org).access:N.defaultSettings().access;let best=0,bestRole=null;
  for(const role of roleNames(user)){const v=(table[role]&&table[role][entity]&&table[role][entity][action])||false;
    if(v==='all')return true;
    if(v==='own'&&ownRecord(user,role,entity,record,state)){best=1;bestRole=role}}
  return best>0}
/** Отфильтровать список записей по праву. */
const filter=(user,action,entity,list,state)=>list.filter(r=>can(user,action,entity,r,state));
/** Разделы, к которым у пользователя есть доступ на чтение. */
const sections=(user,state)=>ENTITIES.filter(e=>can(user,'read',e,null,state));
/** Таблица для экрана настроек: [{role, entity, read, write, delete}]. */
function matrix(state,org){const t=N.getSettings(state,org||'main').access,rows=[];
  for(const role of Object.keys(t))for(const e of ENTITIES)rows.push(Object.assign({role,entity:e},{read:t[role][e].read,write:t[role][e].write,delete:t[role][e].delete}));return rows}
/** Поменять право (с записью в аудит и откатом). */
function setAccess(store,role,entity,action,value,actor,org){org=org||'main';need(ACTIONS.includes(action)&&ENTITIES.includes(entity),'Неизвестное действие или сущность');
  need(value===false||value==='own'||value==='all','Значение: all, own или false');
  const cur=JSON.parse(JSON.stringify(store.settings(org).access));cur[role]=cur[role]||{};cur[role][entity]=Object.assign({read:false,write:false,delete:false},cur[role][entity],{[action]:value});
  return store.setSetting(org,'access',cur,actor).access}
function need(c,m){if(!c)throw new Error(m)}

const api={ACTIONS,ENTITIES,ENTITY_NAMES,defaultAccess,can,filter,sections,matrix,setAccess,ownRecord};
N.access=api;return api});

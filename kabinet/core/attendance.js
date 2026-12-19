/* «Natija» — посещаемость: отметки на занятиях, процент, отчёт по группе.
 * Хранится в коллекции ядра attendance {id,org,groupId,studentId,date,status,lessonId?,eventId?}. Подключается после natija-core.js
 * (crm.js — по желанию: тогда отметка пишет событие «занятие» в ленту контакта ученика). В браузере — Natija.attendance. */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./natija-core.js'));
  else factory(root.Natija);
})(typeof self!=='undefined'?self:this,function(N){
'use strict';
const STATUS=['present','absent','late','excused'];
const STATUS_NAMES={present:'был',absent:'не был',late:'опоздал',excused:'по уважительной'};
const need=(c,m)=>{if(!c)throw new Error(m)};

N.registerDefaults(()=>({attendanceRules:{low:.8,excused:'exclude',lateCounts:true}})); // excused: exclude — не в знаменателе; absent — как пропуск

/** Отметить ученика на занятии. Повторная отметка заменяет прежнюю. opt.feed=false — не писать в ленту контакта. */
function mark(store,f,actor,opt){opt=opt||{};need(STATUS.includes(f.status),'Статус: '+STATUS.join(', '));
  const l=f.lessonId?store.find('lessons',f.lessonId):null;if(f.lessonId)need(l&&!l.deletedAt,'Нет занятия '+f.lessonId);
  const groupId=l?l.groupId:f.groupId,date=l?l.date:N.date.normDate(f.date);need(groupId&&date,'Нужно занятие или группа и дата');
  const g=store.find('groups',groupId);need(g&&!g.deletedAt,'Нет группы '+groupId);need((g.studentIds||[]).includes(f.studentId),'Ученик не из этой группы');
  if(l&&l.status==='cancelled')throw new Error('Занятие отменено');
  let a=store.state.attendance.find(x=>!x.deletedAt&&x.studentId===f.studentId&&x.groupId===groupId&&x.date===date&&(x.lessonId||null)===(f.lessonId||null));
  if(a){if(a.status!==f.status)store.update('attendance',a.id,{status:f.status},actor)}
  else a=store.add('attendance',{org:g.org,groupId,studentId:f.studentId,date,status:f.status,lessonId:f.lessonId||null,eventId:null},actor);
  if(l&&l.status==='planned')store.update('lessons',l.id,{status:'held'},actor);
  if(opt.feed!==false&&N.crm){const c=N.crm.contactForPerson(store.state,f.studentId);
    if(c){const text='Занятие '+date+' ('+g.name+'): '+STATUS_NAMES[f.status];const ev=a.eventId&&store.find('events',a.eventId);
      if(ev&&!ev.deletedAt)store.update('events',ev.id,{text},actor);
      else{const e=N.crm.logEvent(store,c.id,'lesson',text,actor,{at:date+'T'+((l&&l.start)||'12:00')+':00Z',data:{lessonId:f.lessonId||null,status:f.status}});store.update('attendance',a.id,{eventId:e.id},actor)}}}
  return store.find('attendance',a.id)}
/** Отметить занятие сразу: marks={studentId:status}; rest — статус остальным ('present'), по умолчанию остальные не отмечаются. */
function markLesson(store,lessonId,marks,actor,opt){opt=opt||{};const l=store.find('lessons',lessonId);need(l,'Нет занятия '+lessonId);const g=store.find('groups',l.groupId);
  const ids=opt.rest?g.studentIds:Object.keys(marks);return ids.map(id=>mark(store,{lessonId,studentId:id,status:marks[id]||opt.rest},actor,opt))}
/** Статистика ученика: {total,present,late,absent,excused,pct}. f: {groupId,from,to,excused:'exclude'|'absent'}. pct — доля посещённых (опоздавшие — посетили). */
function stats(state,studentId,f){f=f||{};const org=f.org||'main';const R=N.getSettings(state,org).attendanceRules;const exMode=f.excused||R.excused;
  const l=state.attendance.filter(a=>!a.deletedAt&&a.studentId===studentId&&(!f.groupId||a.groupId===f.groupId)&&(!f.from||a.date>=f.from)&&(!f.to||a.date<=f.to));
  const c=s=>l.filter(a=>a.status===s).length;const r={total:l.length,present:c('present'),late:c('late'),absent:c('absent'),excused:c('excused')};
  const den=r.total-(exMode==='exclude'?r.excused:0);const num=r.present+(R.lateCounts?r.late:0);r.pct=den>0?num/den:null;return r}
/** Отчёт по группе: по ученикам, от худшей посещаемости; low — ниже порога настроек. */
function groupReport(state,groupId,f){f=f||{};const g=state.groups.find(x=>x.id===groupId);need(g,'Нет группы');const R=N.getSettings(state,g.org).attendanceRules;
  const rows=(g.studentIds||[]).map(id=>{const p=state.people.find(x=>x.id===id);const s=stats(state,id,Object.assign({},f,{groupId,org:g.org}));return Object.assign({studentId:id,name:p?p.name:id,low:s.pct!=null&&s.pct<R.low},s)});
  return rows.sort((a,b)=>(a.pct==null)-(b.pct==null)||a.pct-b.pct)}
/** Сколько занятий подряд (с последнего) ученик не был. */
function missStreak(state,studentId,groupId){const l=state.attendance.filter(a=>!a.deletedAt&&a.studentId===studentId&&(!groupId||a.groupId===groupId)).sort((a,b)=>a.date<b.date?1:-1);let n=0;
  for(const a of l){if(a.status==='absent')n++;else if(a.status==='excused')continue;else break}return n}
/** Ученики, которых не отметили на занятии (для напоминания учителю). */
const unmarked=(state,lessonId)=>{const l=state.lessons.find(x=>x.id===lessonId);if(!l)return[];const g=state.groups.find(x=>x.id===l.groupId);
  return(g.studentIds||[]).filter(id=>!state.attendance.some(a=>!a.deletedAt&&a.studentId===id&&a.lessonId===lessonId))};

const api={STATUS,STATUS_NAMES,mark,markLesson,stats,groupReport,missStreak,unmarked};
N.attendance=api;return api});

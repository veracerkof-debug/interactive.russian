/* «Natija» — расписание: слоты (шаблон недели), занятия на дату, конфликты, перенос.
 * Подключается после natija-core.js (и crm.js, если нужны события в ленте контактов). В браузере — Natija.schedule.
 *  slots   {id,org,groupId,dow(0–6, 0 — воскресенье),start:'15:00',end:'16:30',teacherId,room}
 *  lessons {id,org,slotId?,groupId,date,start,end,teacherId,room,status:'planned'|'held'|'cancelled',movedFrom?:{date,start,end,room,teacherId},reason?} */
(function(root,factory){
  if(typeof module==='object'&&module.exports)module.exports=factory(require('./natija-core.js'));
  else factory(root.Natija);
})(typeof self!=='undefined'?self:this,function(N){
'use strict';
const need=(c,m)=>{if(!c)throw new Error(m)};
const toMin=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(String(t));need(m&&+m[1]<24&&+m[2]<60,'Время «'+t+'» — формат ЧЧ:ММ');return +m[1]*60+ +m[2]};
const overlap=(a,b)=>toMin(a.start)<toMin(b.end)&&toMin(b.start)<toMin(a.end);
const DOW=['вс','пн','вт','ср','чт','пт','сб'];
const live=(store,kind,id)=>{const o=store.find(kind,id);need(o&&!o.deletedAt,'Нет '+kind+' '+id);return o};

function checkTimes(x){need(toMin(x.start)<toMin(x.end),'Начало занятия должно быть раньше конца')}
/** Пересечения по времени: учитель, кабинет, группа заняты. others — слоты или занятия; sameDay — функция проверки дня. */
function clash(x,others,same){const out=[];
  for(const o of others){if(o.deletedAt||o.id===x.id||!same(o)||!overlap(x,o))continue;
    if(x.teacherId&&o.teacherId===x.teacherId)out.push({kind:'teacher',with:o});
    if(x.room&&o.room===x.room)out.push({kind:'room',with:o});
    if(x.groupId&&o.groupId===x.groupId)out.push({kind:'group',with:o})}
  return out}
const slotConflicts=(state,slot)=>clash(slot,state.slots.filter(s=>s.org===(slot.org||'main')),o=>o.dow===slot.dow);
const lessonConflicts=(state,l)=>clash(l,state.lessons.filter(o=>o.org===(l.org||'main')&&o.status!=='cancelled'),o=>o.date===l.date);
function fail(msg,conflicts){const e=new Error(msg+': '+conflicts.map(c=>({teacher:'учитель',room:'кабинет',group:'группа'}[c.kind])).filter((v,i,a)=>a.indexOf(v)===i).join(', ')+' заняты');e.conflicts=conflicts;return e}

function addSlot(store,f,actor,opt){opt=opt||{};live(store,'groups',f.groupId);need(Number.isInteger(f.dow)&&f.dow>=0&&f.dow<=6,'День недели 0–6');checkTimes(f);
  const s={org:f.org||store.find('groups',f.groupId).org,groupId:f.groupId,dow:f.dow,start:f.start,end:f.end,teacherId:f.teacherId||store.find('groups',f.groupId).teacherId||null,room:f.room||''};
  const c=slotConflicts(store.state,s);if(c.length&&!opt.force)throw fail('Конфликт расписания',c);
  return store.add('slots',s,actor)}
function updateSlot(store,id,patch,actor,opt){opt=opt||{};const cur=live(store,'slots',id);const n=Object.assign({},cur,patch);checkTimes(n);
  const c=slotConflicts(store.state,n);if(c.length&&!opt.force)throw fail('Конфликт расписания',c);return store.update('slots',id,patch,actor)}
/** Занятия по слоту на промежуток дат (праздники и каникулы пропускаются; существующие не дублируются). → {created, skipped:[{date,reason}]} */
function generateLessons(store,slotId,from,to,actor){const s=live(store,'slots',slotId);const set=store.settings(s.org);
  const dates=N.date.lessonDates([s.dow],from,to,set),created=[],skipped=[];
  for(const date of dates){if(store.state.lessons.some(l=>!l.deletedAt&&l.slotId===slotId&&l.date===date)){skipped.push({date,reason:'уже есть'});continue}
    const l={org:s.org,slotId,groupId:s.groupId,date,start:s.start,end:s.end,teacherId:s.teacherId,room:s.room,status:'planned'};
    const c=lessonConflicts(store.state,l);if(c.length){skipped.push({date,reason:'конфликт',conflicts:c});continue}
    created.push(store.add('lessons',l,actor))}
  return{created,skipped}}
function addLesson(store,f,actor,opt){opt=opt||{};const g=live(store,'groups',f.groupId);const date=N.date.normDate(f.date);need(date,'Дата занятия');checkTimes(f);
  const l={org:g.org,slotId:f.slotId||null,groupId:g.id,date,start:f.start,end:f.end,teacherId:f.teacherId||g.teacherId||null,room:f.room||'',status:'planned'};
  const c=lessonConflicts(store.state,l);if(c.length&&!opt.force)throw fail('Конфликт расписания',c);return store.add('lessons',l,actor)}
function cancelLesson(store,id,reason,actor){const l=live(store,'lessons',id);if(l.status==='cancelled')return l;store.update('lessons',id,{status:'cancelled',reason:reason||''},actor);feed(store,l,'Занятие '+l.date+' отменено'+(reason?': '+reason:''),actor);return store.find('lessons',id)}
/** Перенос занятия: to={date?,start?,end?,room?,teacherId?}. Проверяет конфликты и праздники; прежнее время остаётся в movedFrom. */
function moveLesson(store,id,to,actor,opt){opt=opt||{};const l=live(store,'lessons',id);need(l.status!=='cancelled','Занятие отменено');
  const n=Object.assign({},l,to);if(to.date)n.date=N.date.normDate(to.date);need(n.date,'Дата переноса');checkTimes(n);
  if(N.date.isHoliday(n.date,store.settings(l.org))&&!opt.force)throw new Error('Дата '+n.date+' — праздник или каникулы');
  const c=lessonConflicts(store.state,n);if(c.length&&!opt.force)throw fail('Конфликт расписания',c);
  const was={date:l.date,start:l.start,end:l.end,room:l.room,teacherId:l.teacherId};
  store.update('lessons',id,{date:n.date,start:n.start,end:n.end,room:n.room,teacherId:n.teacherId,movedFrom:l.movedFrom||was},actor);
  feed(store,l,'Занятие перенесено: '+was.date+' '+was.start+' → '+n.date+' '+n.start,actor);return store.find('lessons',id)}
/** Событие в ленте контактов учеников группы (если подключён crm.js и у ученика есть контакт). */
function feed(store,lesson,text,actor){if(!N.crm)return;const g=store.find('groups',lesson.groupId);if(!g)return;
  for(const pid of g.studentIds||[]){const c=N.crm.contactForPerson(store.state,pid);if(c)N.crm.logEvent(store,c.id,'lesson',text+' ('+g.name+')',actor,{data:{lessonId:lesson.id}})}}
/** Занятия за период с фильтром {groupId,teacherId,room}; отсортированы по дате и времени. */
function timetable(state,org,f){f=f||{};return state.lessons.filter(l=>!l.deletedAt&&l.org===org&&(!f.groupId||l.groupId===f.groupId)&&(!f.teacherId||l.teacherId===f.teacherId)&&(!f.room||l.room===f.room)&&(!f.from||l.date>=f.from)&&(!f.to||l.date<=f.to)&&(f.cancelled||l.status!=='cancelled'))
  .sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:a.start<b.start?-1:a.start>b.start?1:0)}

const api={DOW,toMin,overlap,slotConflicts,lessonConflicts,addSlot,updateSlot,generateLessons,addLesson,cancelLesson,moveLesson,timetable};
N.schedule=api;return api});

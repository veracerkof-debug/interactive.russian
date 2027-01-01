// Что и когда отправить. Чистая функция: снимок базы (tg_snapshot) + время → строки очереди (tg_put). Повторный вызов ничего не удваивает: ключи те же.
import * as T from './text.js';
import {KabCal} from './kalendar.js';
const TZ=5*36e5;   // Самарканд: UTC+5, без перевода часов
export const local=t=>new Date(+new Date(t)+TZ).toISOString(),at=(d,hm)=>new Date(Date.parse(d+'T'+hm+':00Z')-TZ);
const plus=(d,n)=>new Date(Date.parse(d+'T12:00Z')+n*864e5).toISOString().slice(0,10);
// с 21:00 до 9:00 бот молчит: позднее уйдёт утром
export function calm(t){const l=local(t),h=+l.slice(11,13);return h>=21?at(plus(l.slice(0,10),1),'09:00'):h<9?at(l.slice(0,10),'09:00'):new Date(t)}
export const sig=o=>{let h=2166136261;for(const c of JSON.stringify(o)){h^=c.codePointAt(0);h=Math.imul(h,16777619)>>>0}return h.toString(36)};
// имя или фамилия кого-то из группы в тексте (учитель мог вписать их в домашку)
const named=(g,t)=>{for(const n of Object.values(g.names||{}))for(const w of n.split(/\s+/))if(w.length>2&&new RegExp('(^|[^А-Яа-яЁё])'+w.slice(0,Math.max(3,w.length-1)).replace(/[^А-Яа-яЁёA-Za-z-]/g,'')+'[а-яё]{0,3}(?![А-Яа-яЁё])').test(t))return n;return ''};
// test — пробный бот: там только выдуманная группа, поэтому без тихих часов и без пяти минут ожидания, иначе вечером его не проверить
export function plan(I,snap,now,test){const out=[],L=local(now),D=L.slice(0,10),hm=L.slice(11,16),END=test?'23:59':'20:59',LATE=test?'24:00':'21:00';now=new Date(now);
  for(const g of snap){KabCal.set(g.back);const hol=KabCal.hol(D),next=d=>KabCal.first(g.days,plus(d,1)),[l0,l1]=g.lessons,today=l0&&l0.d===D?l0:null,prev=today?l1:l0;
    const put=(kind,dedup,chat,body,x={})=>out.push({kind,dedup,chat,body,sig:sig(body),gid:g.id,due:(test?now:calm(now)).toISOString(),...x});
    // группе: по правилу — сразу, с показом учителю или никогда
    const toGroup=(kind,dedup,body,until)=>{const nm=named(g,body.t),mode=nm&&g[kind]==='auto'?'ask':g[kind],was=g.queue[dedup];   // имя в тексте — всегда сначала учителю
      if(!g.chat||mode==='off')return;const s=sig(body);let k=dedup,edit=null;
      if(was&&was.s==='sent'){if(was.sig===s||kind!=='hw'||!was.mid)return;k=dedup+':e:'+s;edit=was.mid;if(g.queue[k])return}   // домашку исправили: правится то же сообщение
      else if(was&&!(['ask','wait'].includes(was.s)&&was.sig!==s))return;
      if(mode==='ask'&&!g.teacher)return;
      put(kind,k,g.chat.id,body,{state:mode==='auto'?'wait':'ask',until:until.toISOString(),edit,...(mode==='ask'?{pre:{chat:g.teacher,body:T.tPre(g,kind,body,edit,nm)}}:{})})};
    // 1. новое задание всей группе: только выданное после подключения чата
    for(const t of g.tasks)if(g.chat&&t.at>g.chat.at&&now-new Date(t.at)<2*864e5&&(!t.due||t.due>=D))toGroup('hw','hw:a:'+t.code,T.grTask(t),at(t.due||plus(D,1),END));
    // 2. домашка урока: через пять минут тишины, чтобы не отправить недописанное
    for(const l of g.lessons)if((l.hw||l.items.length)&&l.d>=plus(D,-1)&&now-new Date(l.at)>(test?0:3e5)&&g.chat&&new Date(l.at)>new Date(g.chat.at))toGroup('hw','hw:l:'+g.id+':'+l.d,T.grHw(I,l,next(l.d)),at(next(l.d)||plus(l.d,2),'08:00'));
    // 3. итоги дня: только если урок был
    const held=today&&(today.fin||today.any||today.hw||today.items.length),evening=hm>=g.day_at&&hm<LATE,open=g.tasks.filter(t=>t.due&&t.due>=D);
    if(held&&evening){toGroup('day','day:'+g.id+':'+D,T.grDay(I,g,today,prev,open,next(D),(g.queue['hw:l:'+g.id+':'+D]||{}).s==='sent'),at(D,END));
      for(const p of g.people){const left=open.filter(t=>p.left.includes(t.code));if(p.prefs.day===false||!(p.today||p.prev!=null||today.fin))continue;
        put('me','me:'+p.sid+':'+p.tg+':'+D,p.tg,T.meDay(I,g,today,prev,p,left,next(D)),{sid:p.sid,until:at(D,END).toISOString()})}}
    // 4. накануне срока в 17:00 — тем, кто не сдал; выданное сегодня не напоминается
    if(hm>='17:00'&&hm<LATE){for(const t of g.tasks)if(t.due===plus(D,1)&&local(t.at).slice(0,10)<D)for(const p of g.people)if(p.left.includes(t.code)&&p.prefs.rem!==false)put('rem','rem:'+t.code+':'+p.tg,p.tg,T.meRem(t),{sid:p.sid,until:at(D,END).toISOString()});
      for(const x of g.extras)if(!x.done&&x.due===plus(D,1)&&local(x.at).slice(0,10)<D)for(const p of g.people)if(p.sid===x.sid&&p.prefs.rem!==false)put('rem','exr:'+x.id+':'+p.tg,p.tg,T.meExtraRem(x),{sid:p.sid,until:at(D,END).toISOString()})}
    // 5. каникулы: понедельник, среда, пятница в полдень — одна пройденная тема
    if(hol&&hm>='12:00'&&hm<'15:00'&&[1,3,5].includes(new Date(D+'T12:00Z').getUTCDay())){const was={},ts=g.topics.map(x=>({t:x.t,ch:x.ch||I.chap(x.t)})).filter(x=>x.ch&&I.S.ch[x.ch]&&!was[x.ch]&&(was[x.ch]=1)),n=Math.round(Date.parse(D+'T12:00Z')/864e5);
      if(ts.length)for(const p of g.people)if(p.prefs.rep!==false){const x=ts[n%ts.length];put('rep','rep:'+p.tg+':'+D,p.tg,T.meRep(x.t,x.ch),{sid:p.sid,until:at(D,END).toISOString()})}}
    // 6. личные дополнительные задания: только самому ученику; не дошло или сделано — учителю
    for(const x of g.extras){const ps=g.people.filter(p=>p.sid===x.sid),n=g.names[x.sid];
      if(!x.done&&!x.told&&now-new Date(x.at)>(test?0:6e4)&&now-new Date(x.at)<3*864e5&&!(x.due&&x.due<D)){for(const p of ps)put('ex','ex:'+x.id+':'+p.tg,p.tg,T.meExtra(x),{sid:x.sid});if(!ps.length&&g.teacher)put('note','exn:'+x.id,g.teacher,T.tExtraOut(n,x))}
      if(x.done&&now-new Date(x.done)<2*864e5&&g.teacher)put('note','exd:'+x.id,g.teacher,T.tExtraDone(n,x))}
  }
  return out}

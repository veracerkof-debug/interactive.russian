// «Natija» — демонстрационные данные для статистики: вымышленные ученики групп Б и Ц, 6 заданий, реалистичные результаты.
// Детерминированно (seed): при каждом открытии одни и те же. Настоящих детей здесь нет. Вопросы — короткий банк на три главы учебника.
(function(root){
'use strict';
const hs=s=>{s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const rng=seed=>{let a=hs(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const gradeOf=p=>p>=90?5:p>=75?4:p>=50?3:2;
// банк: [урок, вопрос, верный ответ, [неверные], трудность]
const BANK={
 koren:[[1,'Какое слово проверяется ударением?','трава',['корова','собака'],.0],[1,'Выберите верное написание','лесной',['лисной','лэсной'],.0],[2,'Выберите верное написание','растение',['ростение','растиние'],.12],[2,'Выберите верное написание','коснуться',['каснуться','коснутся'],.35],[2,'Выберите верное написание','выбирать',['выберать','вибирать'],.2]],
 pristavki:[[2,'Выберите верное написание','безвкусный',['бесвкусный','безфкусный'],.05],[2,'Выберите верное написание','бесполезный',['безполезный','бисполезный'],.2],[2,'Выберите верное написание','расчёт',['разчёт','росчёт'],.3],[3,'Выберите верное написание: «…морский город» (рядом с морем)','приморский',['преморский','прымурский'],.25],[3,'Где ПРЕ- значит «очень»?','премилый',['прилететь','приклеить'],.1],[3,'Выберите верное написание: «…красный» (очень красивый)','прекрасный',['прикрасный','прекраный'],.4]],
 prichastie:[[1,'Какое слово — причастие?','написанный',['написание','писатель'],.0],[1,'Какое слово обозначает признак по действию и отвечает на вопрос «какой?»','читающий',['чтение','читать'],.1],[2,'Время причастия «прочитавший»','прошедшее',['настоящее','будущее'],.2],[2,'Какое причастие страдательное?','любимый',['любящий','любивший'],.3],[3,'Где причастный оборот?','книга, прочитанная мной за лето',['книга, которую я прочитал за лето','книга о лете'],.35],[3,'Где верно расставлены запятые?','Лес, покрытый снегом, спал.',['Лес покрытый снегом спал.','Лес, покрытый снегом спал.'],.45]]};
const PLAN=[['koren','Гласные в корне',[1,2],'2026-11-24'],['pristavki','Приставки',[2,3],'2026-12-03'],['prichastie','Причастие: основы',[1,2,3],'2026-12-14']];
const VT=['blur','hidden','copy','fs_exit','pagehide'];

function build(o){ // o: {students:[{id,name,group,ab,eff}], today, chapterTitle(c)}
 const today=o.today||'2026-12-18',names=['Б','Ц'];
 const groups=names.map(g=>({name:g,students:o.students.filter(s=>s.group===g).map(s=>({id:s.id,name:s.name}))}));
 const assignments=[],attempts=[];
 names.forEach((g,gi)=>PLAN.forEach(([ch,title,les,d0],pi)=>{
  const code='DEMO'+g.charCodeAt(0).toString(16).toUpperCase()+pi+'AB';
  const d=new Date(Date.parse(d0)+gi*864e5).toISOString().slice(0,10);
  const asg={code,title,chapter:ch,chapterTitle:o.chapterTitle?o.chapterTitle(ch):ch,lessons:les,steps:{theory:true,train:true,test:true},group_name:g,due:new Date(Date.parse(d)+3*864e5).toISOString().slice(0,10),created:d+'T07:30:00Z',demo:true,
   rules:{qSec:45,nTest:BANK[ch].filter(b=>les.includes(b[0])).length,cheat:'warn',maxWarn:2}};
  assignments.push(asg);
  const qs=BANK[ch].map((b,sl)=>({b,sl})).filter(x=>les.includes(x.b[0]));
  o.students.filter(s=>s.group===g).forEach(s=>{
   const r=rng('att'+code+s.id),ageDays=Math.floor((Date.parse(today)-Date.parse(d))/864e5);
   let popen=clamp(.62+.45*(s.eff==null?.8:s.eff)-(ageDays<5?.18:0),.15,.99);
   if(s.id==='g0s0'&&pi===2)popen=0;          // «Мадина»: пропала с 7 декабря
   if(s.id==='g0s1'&&pi===0)popen=0;          // один — не открывал первое
   if(r()>popen)return;
   const open=new Date(Date.parse(d)+(Math.floor(r()*Math.min(ageDays,3)))*864e5+(8+Math.floor(r()*12))*36e5);
   const st={theory:{done:true},train:{ok:0,tot:0,done:true}};const tot=4+Math.floor(r()*4);st.train.tot=tot;st.train.ok=Math.round(tot*clamp(.45+.5*s.ab+(r()-.5)*.3,.2,1));
   if(r()<.1){ // открыл, прочитал, дальше не пошёл
    attempts.push({id:'d'+hs(code+s.id).toString(16),code,name:s.name,status:'started',score:null,max:null,grade:null,time_ms:null,answers:[],violations:[],steps:{theory:{done:true},train:{ok:0,tot:0,done:false}},started_at:open.toISOString(),finished_at:null,ev:[]});return}
   const slope=(s.slope||0)*.05*pi,topicW=(hs(s.id+ch)%100/100-.5)*.28;
   // нарушители: низкая «собранность» (eff) и пара «случайных» детей
   const cheater=(hs('ch'+s.id)%100)<(s.eff<.7?34:8)&&pi>0;
   let t=open.getTime()+20*60000;const ev=[{type:'theory_done',q:null,data:{t:0},at:new Date(open.getTime()+6*60000).toISOString()},{type:'train_done',q:null,data:{ok:st.train.ok,tot},at:new Date(open.getTime()+15*60000).toISOString()},{type:'test_start',q:0,data:{t:0},at:new Date(t).toISOString()}];
   const answers=[],vio=[];let ended=false,sumMs=0;
   qs.forEach(({b,sl},i)=>{
    const ms=Math.round((9+r()*(s.ab>.6?14:28))*1000);
    if(ended){answers.push({i,a:null,ok:0,ms:0,to:false,l:b[0],sl,k:'one',q:b[1],c:b[2]});return}
    let k=0;if(cheater&&r()<.55){k=1+(r()<.4?1:0)+(r()<.15?1:0)}
    for(let j=0;j<k&&!ended;j++){const ty=VT[Math.floor(r()*VT.length)];const at=new Date(t+sumMs+ms*(j+1)/(k+1)).toISOString();
     vio.push({type:ty,q:i,t:sumMs+Math.round(ms*(j+1)/(k+1)),at});ev.push({type:ty,q:i,data:{t:sumMs+Math.round(ms*(j+1)/(k+1))},at});
     if(['blur','hidden','pagehide'].includes(ty))ev.push({type:'return',q:i,data:{t:sumMs+Math.round(ms*(j+1)/(k+1))+4000},at:new Date(Date.parse(at)+4000).toISOString()});
     if(vio.length>asg.rules.maxWarn)ended=true}
    const p=clamp(.46+.68*s.ab+slope+topicW-.5*b[4]+(cheater?.06:0),.05,.97);
    const good=r()<p;const to=!good&&r()<.07;
    answers.push({i,a:good?b[2]:to?null:b[3][Math.floor(r()*b[3].length)],ok:good?1:0,ms,to,l:b[0],sl,k:'one',q:b[1],c:b[2]});sumMs+=ms});
   const score=answers.reduce((x,a)=>x+a.ok,0),max=answers.length,pct=Math.round(100*score/max);
   const fin=new Date(t+sumMs);ev.push({type:'test_end',q:max,data:{t:sumMs},at:fin.toISOString()});
   attempts.push({id:'d'+hs(code+s.id).toString(16),code,name:s.name,status:ended?'ended_by_rule':'done',score,max,grade:gradeOf(pct),time_ms:sumMs,answers,violations:vio,steps:st,started_at:open.toISOString(),finished_at:fin.toISOString(),ev})})}));
 return {today,groups,assignments,attempts,demo:true}}
const api={build,BANK,PLAN};
root.NatijaDemo=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof self!=='undefined'?self:this);

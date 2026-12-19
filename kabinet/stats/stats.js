// «Natija» — аналитика результатов заданий (чистые функции, без DOM и сети; работает в браузере и в Node).
// Вход — «набор данных» ds: {today:'ГГГГ-ММ-ДД', groups:[{name,students:[{id,name}]}], assignments:[{code,title,chapter,lessons,steps,group_name,due,created}],
//   attempts:[{id,code,name,status,score,max,grade,time_ms,answers[],violations[],steps,started_at,finished_at,ev?[]}]}.
// Попытки — те же, что отправляет страница ученика (zstore.summary). Старые попытки (без полей l, sl, q в answers) не ломают расчёты:
// у них просто нет разбора по вопросам и по урокам.
(function(root){
'use strict';
const nname=s=>String(s||'').trim().toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
const gradeOf=pct=>pct==null?null:pct>=90?5:pct>=75?4:pct>=50?3:2;
const FIN=['done','ended_by_rule','aborted'];
const num=x=>x==null||x===''||isNaN(+x)?null:+x;
const mean=a=>a.length?a.reduce((s,x)=>s+x,0)/a.length:null;
const r1=x=>x==null?null:Math.round(x*10)/10;
const dayDiff=(today,iso)=>{const a=Date.parse(String(today).slice(0,10)),b=Date.parse(String(iso).slice(0,10));return isNaN(a)||isNaN(b)?null:Math.floor((a-b)/864e5)};
const ts=a=>a?String(a.finished_at||a.started_at||''):'';
const rank=a=>(FIN.includes(a.status)?2:a.status==='test'?1:0);

function prep(ds){
 const today=ds.today||new Date().toISOString().slice(0,10);
 const students=[],byKey=new Map();
 (ds.groups||[]).forEach(g=>(g.students||[]).forEach(s=>{const k=nname(s.name);if(!k||byKey.has(k))return;const o={key:k,id:s.id==null?null:s.id,name:s.name,group:g.name,extra:false};students.push(o);byKey.set(k,o)}));
 const asg=(ds.assignments||[]).slice().sort((x,y)=>String(x.created||'').localeCompare(String(y.created||'')));
 const byCode={};asg.forEach(a=>{byCode[a.code]=a});
 const att=new Map();
 (ds.attempts||[]).forEach(a=>{const g=byCode[a.code];if(!g)return;const k=nname(a.name);if(!k)return;let s=byKey.get(k);
  if(!s){s={key:k,id:null,name:a.name,group:g.group_name||'',extra:true};students.push(s);byKey.set(k,s)}
  const kk=a.code+'|'+k,p=att.get(kk);if(!p||rank(a)>rank(p)||(rank(a)===rank(p)&&ts(a)>=ts(p)))att.set(kk,a)});
 return {today,students,byKey,asg,byCode,att,groups:(ds.groups||[]).map(g=>g.name)};
}
const groupNames=D=>{const s=new Set(D.groups);D.asg.forEach(a=>{if(a.group_name)s.add(a.group_name)});return [...s]};
function assigned(D,asg){return D.students.filter(s=>asg.group_name?s.group===asg.group_name:D.att.has(asg.code+'|'+s.key))}
function submitted(a,asg){if(!a)return false;if(FIN.includes(a.status))return true;
 const need=(asg&&asg.steps)||{theory:true,train:true,test:true};if(need.test!==false)return false;
 const st=a.steps||{};return (!need.theory||(st.theory&&st.theory.done))&&(!need.train||(st.train&&st.train.done))&&(need.theory||need.train)}
function pctOf(a){return a&&a.max?Math.round(100*(num(a.score)||0)/a.max):null}
function cell(D,asg,s){const a=D.att.get(asg.code+'|'+s.key)||null;const done=submitted(a,asg);const pct=a&&FIN.includes(a.status)?pctOf(a):null;
 const vio=a?(a.violations||[]):[];
 return {s,a,state:!a?'none':done?'done':'started',pct,grade:a&&FIN.includes(a.status)?(a.grade!=null?a.grade:gradeOf(pct)):null,time_ms:a?a.time_ms||null:null,viol:vio.length,vioTypes:vio.map(v=>v.type),
  tested:!!a&&(a.status!=='started'||(a.answers||[]).length>0),ended:!!a&&a.status==='ended_by_rule'}}
const asgOf=(D,grp)=>D.asg.filter(a=>!grp||a.group_name===grp);

function overview(D,grp){
 const A=asgOf(D,grp);let pairs=0,opened=0,done=0,tested=0,withViol=0;const pcts=[],grades=[],dist={5:0,4:0,3:0,2:0};
 A.forEach(asg=>assigned(D,asg).forEach(s=>{const c=cell(D,asg,s);pairs++;if(c.a)opened++;if(c.state==='done')done++;
  if(c.tested){tested++;if(c.viol)withViol++}
  if(c.pct!=null){pcts.push(c.pct);if(c.grade)grades.push(c.grade);if(c.grade)dist[c.grade]++}}));
 const avg=mean(pcts);
 return {nAsg:A.length,pairs,opened,done,avgPct:avg==null?null:Math.round(avg),avgGrade:grades.length?r1(mean(grades)):null,cheat:{n:withViol,of:tested},dist,nStu:D.students.filter(s=>!grp||s.group===grp).length}}

function topics(D,s,asgFilter){ // слабые темы ученика: {ch,l,ok,n,pct}
 const m={};D.asg.forEach(asg=>{if(asgFilter&&!asgFilter(asg))return;const a=D.att.get(asg.code+'|'+s.key);if(!a)return;
  (a.answers||[]).forEach(x=>{if(x.l==null)return;const k=asg.chapter+'|'+x.l,o=m[k]||(m[k]={ch:asg.chapter,l:x.l,ok:0,n:0});o.n++;o.ok+=num(x.ok)||0})});
 return Object.values(m).map(o=>Object.assign(o,{pct:Math.round(100*o.ok/o.n)}))}

function studentCard(D,key){const s=D.byKey.get(key);if(!s)return null;
 const rows=[];D.asg.forEach(asg=>{if(assigned(D,asg).includes(s)){rows.push(Object.assign(cell(D,asg,s),{asg}))}});
 const fin=rows.filter(r=>r.pct!=null);
 const stamps=rows.map(r=>r.a&&ts(r.a)).filter(Boolean).sort();const last=stamps.length?stamps[stamps.length-1]:null;
 const lastDays=last?dayDiff(D.today,last):null;
 const weak=topics(D,s).filter(t=>t.n>=2&&t.pct<60).sort((a,b)=>a.pct-b.pct||b.n-a.n);
 const miss=rows.filter(r=>r.state!=='done'&&dayDiff(D.today,r.asg.created||D.today)>=2).length;
 const flags=[];
 if(rows.some(r=>r.viol>=2||r.ended))flags.push({k:'cheat'});
 const avg=mean(fin.map(r=>r.pct));if(avg!=null&&avg<50)flags.push({k:'low'});
 if(miss)flags.push({k:'miss',n:miss});
 if(rows.length&&(lastDays==null||lastDays>=3)&&rows.some(r=>r.state==='none'&&dayDiff(D.today,r.asg.created||D.today)>=2))flags.push({k:'idle',n:lastDays==null?null:lastDays});
 return {s,rows,avgPct:avg==null?null:Math.round(avg),grade:avg==null?null:gradeOf(avg),trend:fin.map(r=>r.pct),weak,lastDays,last,flags,
  nDone:rows.filter(r=>r.state==='done').length,nRows:rows.length,viol:rows.reduce((t,r)=>t+r.viol,0)}}
function studentList(D,grp){return D.students.filter(s=>!grp||s.group===grp).map(s=>studentCard(D,s.key)).sort((a,b)=>a.s.name.localeCompare(b.s.name,'ru'))}

const fmtAns=a=>a==null?null:Array.isArray(a)?a.filter(x=>x!=null&&x!=='').join('; '):String(a);
function questions(D,asg){ // разбор по вопросам: по «шаблону» вопроса (урок + номер в банке теста)
 const m={};let old=0,total=0;
 D.students.forEach(s=>{const a=D.att.get(asg.code+'|'+s.key);if(!a)return;
  (a.answers||[]).forEach(x=>{total++;if(x.sl==null&&x.q==null){old++;return}
   const k=x.sl!=null?x.l+'|'+x.sl:x.l+'|q:'+String(x.q).slice(0,60);
   const o=m[k]||(m[k]={key:k,l:x.l,sl:x.sl==null?null:x.sl,q:x.q||'',right:x.c||'',n:0,ok:0,none:0,wrong:{}});
   o.n++;o.ok+=num(x.ok)||0;if(x.q)o.q=x.q;if(x.c)o.right=x.c;
   if(x.a==null||fmtAns(x.a)==='')o.none++;
   else if((num(x.ok)||0)<1&&x.k!=='sort'){const f=fmtAns(x.a);o.wrong[f]=(o.wrong[f]||0)+1}})});
 const list=Object.values(m).map(o=>Object.assign(o,{pct:Math.round(100*o.ok/o.n),wrongList:Object.entries(o.wrong).sort((a,b)=>b[1]-a[1]).slice(0,3)}));
 list.sort((a,b)=>a.pct-b.pct||b.n-a.n);
 return {list,old,total}}
function assignmentCard(D,code){const asg=D.byCode[code];if(!asg)return null;
 const rows=assigned(D,asg).map(s=>cell(D,asg,s));
 return {asg,rows,notOpened:rows.filter(r=>r.state==='none').map(r=>r.s),opened:rows.filter(r=>r.state!=='none'),done:rows.filter(r=>r.state==='done'),q:questions(D,asg),
  avgPct:(()=>{const a=mean(rows.filter(r=>r.pct!=null).map(r=>r.pct));return a==null?null:Math.round(a)})()}}

function weakMap(D,grp){ // ученик × (глава, урок): доля верных ответов
 const A=asgOf(D,grp),cols=[],seen=new Set();
 A.forEach(asg=>{const ls=new Set();assigned(D,asg).forEach(s=>{const a=D.att.get(asg.code+'|'+s.key);(a&&a.answers||[]).forEach(x=>{if(x.l!=null)ls.add(x.l)})});
  [...ls].sort((a,b)=>a-b).forEach(l=>{const k=asg.chapter+'|'+l;if(!seen.has(k)){seen.add(k);cols.push({key:k,ch:asg.chapter,l})}})});
 const studs=D.students.filter(s=>!grp||s.group===grp).sort((a,b)=>a.group.localeCompare(b.group,'ru')||a.name.localeCompare(b.name,'ru'));
 const rows=studs.map(s=>{const t=topics(D,s,asg=>!grp||asg.group_name===grp),by={};t.forEach(o=>{by[o.ch+'|'+o.l]=o});
  return {s,cells:cols.map(c=>by[c.key]?{ok:by[c.key].ok,n:by[c.key].n,pct:by[c.key].pct}:null)}});
 const avg=cols.map((c,i)=>{let ok=0,n=0;rows.forEach(r=>{const x=r.cells[i];if(x){ok+=x.ok;n+=x.n}});return n?{ok,n,pct:Math.round(100*ok/n)}:null});
 const worst=cols.map((c,i)=>Object.assign({},c,{avg:avg[i]})).filter(c=>c.avg&&c.avg.n>=3).sort((a,b)=>a.avg.pct-b.avg.pct).slice(0,3);
 return {cols,rows,avg,worst}}

function violationLog(D,grp,onlyViol){ // журнал: попытки с событиями
 const out=[];D.asg.forEach(asg=>{if(grp&&asg.group_name!==grp)return;D.students.forEach(s=>{const a=D.att.get(asg.code+'|'+s.key);if(!a)return;
  const vio=a.violations||[];if(onlyViol!==false&&!vio.length)return;
  const ev=(a.ev&&a.ev.length?a.ev:vio.map(v=>({type:v.type,q:v.q,at:v.at,data:{t:v.t}}))).filter(e=>!(e.data&&e.data.dup));
  out.push({s,asg,a,vio,ev,ended:a.status==='ended_by_rule'})})});
 return out.sort((x,y)=>y.vio.length-x.vio.length||String(ts(y.a)).localeCompare(ts(x.a)))}

// ── экспорт ──
const q=v=>{v=v==null?'':String(v);return /[";\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function csv(D,grp){
 const head=['Группа','Ученик','Задание','Глава','Выдано','Статус','Баллы','Из','Процент','Оценка','Время, с','Нарушений','Типы нарушений'];
 const rows=[head];
 D.asg.forEach(asg=>{if(grp&&asg.group_name!==grp)return;assigned(D,asg).forEach(s=>{const c=cell(D,asg,s);
  const st=c.state==='none'?'не открыл':c.state==='started'?'в процессе':c.a.status==='ended_by_rule'?'завершён по правилам':c.a.status==='aborted'?'прервал':'сдал';
  rows.push([s.group,s.name,asg.title,asg.chapterTitle||asg.chapter,String(asg.created||'').slice(0,10),st,c.a&&c.a.score!=null?c.a.score:'',c.a&&c.a.max!=null?c.a.max:'',c.pct==null?'':c.pct,c.grade||'',c.time_ms?Math.round(c.time_ms/1000):'',c.viol,[...new Set(c.vioTypes)].join(', ')])})});
 return '\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n')+'\r\n'}
// краткий текст для чата с родителями или директором: без имён и оценок отдельных детей
function summaryText(D,o){o=o||{};const L=o.label||(x=>x);const lines=['Сводка по заданиям · '+String(D.today).split('-').reverse().join('.')];
 groupNames(D).forEach(g=>{const v=overview(D,g);if(!v.nAsg)return;
  lines.push('Группа '+g+': заданий выдано '+v.nAsg+', сдали '+v.done+' из '+v.pairs+(v.avgPct!=null?', средний результат '+v.avgPct+' %':'')+(v.avgGrade!=null?' (оценка '+String(v.avgGrade).replace('.',',')+')':'')+(v.cheat.of?'; уходили со страницы во время теста: '+v.cheat.n+' из '+v.cheat.of:'')+'.');
  const w=weakMap(D,g).worst;if(w.length)lines.push('  Стоит повторить: '+w.map(c=>L(c.ch,c.l)+' ('+c.avg.pct+' % верно)').join('; ')+'.')});
 if(lines.length===1)lines.push('Пока нет результатов.');return lines.join('\n')}

const api={nname,gradeOf,prep,groupNames,assigned,submitted,cell,overview,topics,studentCard,studentList,questions,assignmentCard,weakMap,violationLog,csv,summaryText,dayDiff,FIN};
if(typeof module==='object'&&module.exports)module.exports=api;else{root.Natija=root.Natija||{};root.Natija.stats=api}
})(typeof self!=='undefined'?self:this);

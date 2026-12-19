// «Natija» — экраны «Статистика» и «Состав» личного режима. Подключается после app.js (регистрируется в VIEWS через window.NATAPP).
// Источник данных — тот же, что у вкладки «Задания»: база (если подключена и вы вошли) + результаты этого устройства + вставленные коды.
// Пока настоящих результатов нет, по умолчанию показываются вымышленные демо-данные (переключатель «Демо-данные»).
(function(){
'use strict';
const A=window.NATAPP,SX=window.Natija&&window.Natija.stats,RO=window.NatijaRoster,DEMO=window.NatijaDemo,ZS=window.ZS;
if(!A||!SX||!RO||!DEMO)return;
const T=A.T,esc=A.esc,VIEWS=A.VIEWS;
const st=()=>{const s=A.S();s.st=Object.assign({sec:'over',demo:null,grp:'',stu:null,asg:null,onlyViol:true,ro:{paste:null,edit:null},copy:''},s.st||{});return s.st};
const REM={asg:[],res:[],loaded:false,loading:false};
let demoCache=null;
// ── названия ──
const chT=c=>{const u=A.UCH&&A.UCH[c];if(u)return u.t;const x=(A.AZ.idx||[]).find(k=>k.id===c);return x?x.t:c};
const lbl=(c,l)=>chT(c)+' · '+T('st.lesson',{n:l});
const lesT=(c,l)=>{const u=A.UCH&&A.UCH[c],r=u&&u.les.find(x=>x[0]===l);return r?r[1]:''};
// ── данные ──
const todayReal=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function realDs(){
 const groups=RO.all().map(g=>({name:g.name,students:g.students.map(s=>({id:s.id,name:s.name}))}));
 const local=ZS.listAsg(),codes=new Set(local.map(a=>a.code));
 const assignments=local.map(a=>Object.assign({},a,{chapterTitle:chT(a.chapter)}));
 REM.asg.forEach(a=>{if(!codes.has(a.code)){codes.add(a.code);assignments.push(Object.assign({},a,{created:a.created||a.created_at,chapterTitle:chT(a.chapter)}))}});
 const m=new Map();
 assignments.forEach(a=>ZS.localResults(a.code).forEach(o=>m.set(o.a.id,Object.assign({},o.a,{ev:o.ev||[]}))));
 Object.values(A.AZ.remote||{}).forEach(arr=>arr.forEach(o=>{if(!m.has(o.a.id))m.set(o.a.id,Object.assign({},o.a,{ev:o.ev||[]}))}));
 REM.res.forEach(o=>{const old=m.get(o.a.id);m.set(o.a.id,Object.assign({},o.a,{ev:o.ev&&o.ev.length?o.ev:(old&&old.ev)||[]}))});
 return {today:todayReal(),groups,assignments,attempts:[...m.values()],demo:false}}
function demoDs(){return demoCache||(demoCache=DEMO.build({students:A.demoStudents(),today:A.TODAY,chapterTitle:chT}))}
const demoOn=()=>{const s=st();if(s.demo!=null)return !!s.demo;return realDs().attempts.length===0};
const dataset=()=>demoOn()?demoDs():realDs();
async function refresh(){if(!ZS.remoteOn()||!ZS.teacher.session())return;REM.loading=true;REM.loaded=true;
 try{REM.asg=(await ZS.teacher.listAssignments()).map(a=>Object.assign(a,{created:a.created_at}));REM.res=await ZS.teacher.listResults();A.toast(T('st.refreshed'))}catch(e){A.toast(String(e.message||e).slice(0,120))}
 REM.loading=false;if(A.S().role==='me'&&A.S().tab.me==='stats')A.render()}
// ── мелочи оформления ──
const hc=p=>p==null?'h0':p>=85?'h5':p>=70?'h4':p>=50?'h3':'h2';
const gchip=g=>g?`<span class="gc gc${g}">${g}</span>`:'<span class="mut">—</span>';
const mmss=ms=>{if(!ms)return '—';const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hhmmss=iso=>{try{return new Date(iso).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){return ''}};
const dmy=iso=>{const x=String(iso||'').slice(0,10).split('-');return x.length===3?x[2]+'.'+x[1]:''};
const lastTx=d=>d==null?T('st.last.never'):d<=0?T('st.last.today'):T('st.last.days',{n:d});
const flagTx=f=>f.k==='idle'&&f.n==null?T('st.flag.never'):T('st.flag.'+f.k,{n:f.n});
const flags=c=>c.flags.map(f=>`<span class="chip w">${esc(flagTx(f))}</span>`).join(' ');
function spark(v){if(v.length<2)return '';const w=170,h=46,p=v.map((x,i)=>(i/(v.length-1)*(w-12)+6).toFixed(1)+','+((100-x)/100*(h-12)+6).toFixed(1));
 return `<svg class="spk" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(v.join(' → '))}"><polyline fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round" points="${p.join(' ')}"/>${v.map((x,i)=>`<circle cx="${p[i].split(',')[0]}" cy="${p[i].split(',')[1]}" r="3" fill="var(--acc)"/>`).join('')}</svg>`}
function kpi(v){const g=v.avgGrade;
 return `<div class="grid g5">${[[T('st.k.asg'),v.nAsg,''],[T('st.k.opened'),v.pairs?T('st.k.of',{a:v.opened,b:v.pairs}):'—',''],[T('st.k.done'),v.pairs?T('st.k.of',{a:v.done,b:v.pairs}):'—',''],[T('st.k.avg'),v.avgPct==null?'—':v.avgPct+' %',g?T('st.k.grade',{g:String(g).replace('.',',')}):''],[T('st.k.cheat'),v.cheat.of?T('st.k.of',{a:v.cheat.n,b:v.cheat.of}):'—','']]
  .map(([k,x,sub])=>`<div class="kpi"><span>${esc(k)}</span><b>${esc(x)}</b>${sub?`<span>${esc(sub)}</span>`:''}</div>`).join('')}</div>`}
function dist(v){const t=v.dist[5]+v.dist[4]+v.dist[3]+v.dist[2];if(!t)return '';
 return `<div class="dist" role="img" aria-label="5:${v.dist[5]} 4:${v.dist[4]} 3:${v.dist[3]} 2:${v.dist[2]}">${[5,4,3,2].filter(g=>v.dist[g]).map(g=>`<i class="gc${g}" style="flex:${v.dist[g]}">${g} · ${v.dist[g]}</i>`).join('')}</div>`}
const empty=(txt,btns)=>`<div class="card empty"><p>${esc(txt)}</p><div class="sp">${btns||''}</div></div>`;
const giveBtns=()=>RO.GROUPS.map(g=>`<button class="btn big" data-st="give" data-v="${g}">${esc(T('st.give',{g}))}</button>`).join('');
const heads=D=>{const s=st();return `<div class="sp stbar"><div class="seg" role="group">${['over','stu','asg','map','cheat'].map(k=>`<button data-st="sec" data-v="${k}" aria-pressed="${s.sec===k}">${T('st.sec.'+k)}</button>`).join('')}</div>
 <label class="sw right"><input type="checkbox" data-stc="demo" ${demoOn()?'checked':''}> ${T('st.demo')}</label></div>
 ${demoOn()?`<p class="demo-note">${esc(T('st.demo.note'))}</p>`:''}`};
const grpBar=D=>{const s=st(),gs=SX.groupNames(D);return `<div class="seg gb" role="group" aria-label="${esc(T('asg.group'))}">${[''].concat(gs).map(g=>`<button data-st="grp" data-v="${esc(g)}" aria-pressed="${s.grp===g}">${g?esc(T('st.group',{g})):T('st.all')}</button>`).join('')}</div>`};
// ── обзор ──
function over(D){const gs=SX.groupNames(D),tot=SX.overview(D,''),demo=demoOn();
 const noStu=!D.students.length,noAsg=!D.asg.length;
 let h='';
 if(!demo&&noStu&&noAsg)h+=empty(T('st.noroster'),`<button class="btn big" data-tab="roster">${T('st.toroster')}</button>`);
 else if(!demo&&noAsg)h+=empty(T('st.noasg'),giveBtns());
 else if(!demo&&!D.attempts_n)h+=empty(T('st.noresults'),giveBtns());
 h+=`<div class="sp acts">${giveBtns()}</div>`;
 h+=kpi(tot);
 h+=`<div class="grid g2">${gs.map(g=>{const v=SX.overview(D,g),L=SX.studentList(D,g).filter(c=>c.flags.length).sort((a,b)=>b.flags.length-a.flags.length).slice(0,6),w=SX.weakMap(D,g).worst;
  return `<div class="card"><div class="sp"><h3 style="margin:0">${esc(T('st.group',{g}))}</h3><span class="chip">${esc(T('ro.count',{n:v.nStu}))}</span></div>
  <div class="kpi-mini">${[[T('st.k.done'),v.pairs?T('st.k.of',{a:v.done,b:v.pairs}):'—'],[T('st.k.avg'),v.avgPct==null?'—':v.avgPct+' %'],[T('st.k.cheat'),v.cheat.of?T('st.k.of',{a:v.cheat.n,b:v.cheat.of}):'—']].map(([k,x])=>`<div><span>${esc(k)}</span><b>${esc(x)}</b></div>`).join('')}</div>${dist(v)}
  <h4>${T('st.attn')}</h4>${L.length?`<div class="attn">${L.map(c=>`<button class="at" data-st="stu" data-v="${esc(c.s.key)}"><b>${esc(c.s.name)}</b><span>${flags(c)}</span></button>`).join('')}</div>`:`<p class="mut small">${T('st.attn.none')}</p>`}
  ${w.length?`<h4>${T('st.repeat.h')}</h4><div class="sp">${w.map(c=>`<button class="chip btnchip ${hc(c.avg.pct)}" data-st="topic" data-v="${esc(g)}" title="${esc(lesT(c.ch,c.l))}">${esc(lbl(c.ch,c.l))} · ${c.avg.pct} %</button>`).join('')}</div>`:''}</div>`}).join('')}</div>`;
 const recent=D.asg.slice().reverse().slice(0,6);
 if(recent.length)h+=`<div class="card"><h3>${T('st.sec.asg')}</h3><div class="scroll"><table><thead><tr><th>${T('asg.title')}</th><th>${T('st.th.group')}</th><th>${T('st.th.done')}</th><th>${T('st.th.avg')}</th></tr></thead><tbody>${recent.map(a=>{const c=SX.assignmentCard(D,a.code);return `<tr><td><button class="lnk" data-st="asg" data-v="${esc(a.code)}">${esc(a.title)}</button><div class="small mut">${esc(a.chapterTitle||chT(a.chapter))} · ${dmy(a.created)}</div></td><td>${esc(a.group_name||'—')}</td><td>${c.done.length}/${c.rows.length}</td><td>${c.avgPct==null?'—':`<span class="pc ${hc(c.avgPct)}">${c.avgPct}</span>`}</td></tr>`}).join('')}</tbody></table></div></div>`;
 h+=`<div class="sp acts"><button class="btn sec" data-st="csv">${T('st.csv')}</button><button class="btn sec" data-st="copy">${T('st.copy')}</button>${ZS.remoteOn()&&ZS.teacher.session()?`<button class="btn sec" data-st="refresh">${T('st.refresh')}</button>`:ZS.remoteOn()?`<span class="small mut">${T('st.needlogin')}</span>`:''}</div>
 ${st().copy?`<textarea class="copyta" readonly aria-label="${esc(T('st.copy'))}">${esc(st().copy)}</textarea>`:''}`;
 return h}
// ── ученики ──
function stuCard(D,key){const c=SX.studentCard(D,key);if(!c)return '';const s=c.s,pid=s.id&&A.hasPerson(s.id);
 return `<button class="btn sec" data-st="back">${T('st.back')}</button>
 <div class="card"><div class="sp"><h2 style="margin:0">${esc(s.name)}</h2><span class="chip">${esc(T('st.group',{g:s.group}))}</span>${flags(c)}${pid?`<button class="btn sec right" data-st="person" data-v="${esc(s.id)}">${T('st.card.people')}</button>`:''}</div>
 <div class="grid g4" style="margin-top:12px"><div class="kpi"><span>${T('st.th.done')}</span><b>${c.nDone}/${c.nRows}</b></div><div class="kpi"><span>${T('st.th.avg')}</span><b>${c.avgPct==null?'—':c.avgPct+' %'}</b></div><div class="kpi"><span>${T('st.th.viol')}</span><b>${c.viol}</b></div><div class="kpi"><span>${T('st.th.last')}</span><b style="font-size:19px">${esc(lastTx(c.lastDays))}</b></div></div></div>
 ${c.trend.length>1?`<div class="card"><h3>${T('st.card.dyn')}</h3>${spark(c.trend)}<span class="small mut"> ${c.trend.map(x=>x+'%').join(' → ')}</span></div>`:''}
 <div class="card"><h3>${T('st.card.weak')}</h3>${c.weak.length?`<div class="sp">${c.weak.slice(0,5).map(t=>`<span class="chip ${hc(t.pct)}" title="${esc(lesT(t.ch,t.l))}">${esc(lbl(t.ch,t.l))} · ${t.pct} % (${t.ok}/${t.n})</span>`).join('')}</div>`:`<p class="mut small">${T('st.card.weak.none')}</p>`}</div>
 <div class="card"><h3>${T('st.card.hist')}</h3><div class="scroll"><table><thead><tr><th>${T('asg.title')}</th><th>${T('asg.st')}</th><th>${T('asg.col.res')}</th><th>%</th><th>${T('asg.col.gr')}</th><th>${T('asg.col.time')}</th><th>${T('asg.col.viol')}</th></tr></thead><tbody>
 ${c.rows.slice().reverse().map(r=>{const stx=r.state==='none'?T('st.st.none'):stTx(r.a);return `<tr><td><button class="lnk" data-st="asg" data-v="${esc(r.asg.code)}">${esc(r.asg.title)}</button><div class="small mut">${dmy(r.asg.created)}</div></td><td><span class="chip ${r.state==='done'&&!r.ended?'ok':r.state==='none'?'w':''}">${esc(stx)}</span></td><td>${r.a&&r.a.score!=null?r.a.score+'/'+r.a.max:'—'}</td><td>${r.pct==null?'—':`<span class="pc ${hc(r.pct)}">${r.pct}</span>`}</td><td>${gchip(r.grade)}</td><td>${mmss(r.time_ms)}</td><td>${viol(r)}</td></tr>`}).join('')}</tbody></table></div></div>`}
function stTx(a){if(!a)return '—';if(a.status==='done')return T('asg.st.done');if(a.status==='ended_by_rule')return T('asg.st.ended');if(a.status==='aborted')return T('asg.st.aborted');if(a.status==='test')return T('asg.st.test');return T('asg.st.started')}
function viol(r){if(!r.viol)return '0';const m={};r.vioTypes.forEach(t=>m[t]=(m[t]||0)+1);return `<span class="chip w" title="${esc(Object.entries(m).map(([k,n])=>T('ev.'+k)+'×'+n).join(', '))}">${r.viol}</span>`}
function stu(D){const s=st();if(s.stu&&D.byKey.get(s.stu))return stuCard(D,s.stu);
 const L=SX.studentList(D,s.grp);if(!L.length)return empty(T('st.noroster'),`<button class="btn big" data-tab="roster">${T('st.toroster')}</button>`);
 return grpBar(D)+`<div class="card"><div class="scroll"><table class="stt"><thead><tr><th>${T('st.th.name')}</th><th>${T('st.th.done')}</th><th>${T('st.th.avg')}</th><th>${T('st.th.viol')}</th><th>${T('st.th.last')}</th></tr></thead><tbody>${L.map(c=>`<tr><td><button class="lnk" data-st="stu" data-v="${esc(c.s.key)}">${esc(c.s.name)}</button><div class="small mut">${esc(T('st.group',{g:c.s.group}))}</div>${c.flags.length?`<div>${flags(c)}</div>`:''}</td><td>${c.nDone}/${c.nRows}</td><td>${c.avgPct==null?'—':`<span class="pc ${hc(c.avgPct)}">${c.avgPct}</span> ${gchip(c.grade)}`}</td><td>${c.viol||0}</td><td class="small">${esc(lastTx(c.lastDays))}</td></tr>`).join('')}</tbody></table></div></div>`}
// ── задания ──
function asgView(D){const s=st(),list=D.asg.filter(a=>!s.grp||a.group_name===s.grp).slice().reverse();
 let h=grpBar(D);if(!list.length)return h+empty(T('st.asg.none'),giveBtns());
 if(!list.some(a=>a.code===s.asg))s.asg=list[0].code;
 h+=`<div class="chips">${list.map(a=>`<button class="chip btnchip ${a.code===s.asg?'sel':''}" data-st="asg" data-v="${esc(a.code)}" aria-pressed="${a.code===s.asg}">${esc(a.title)}${a.group_name?' · '+esc(a.group_name):''} · ${dmy(a.created)}</button>`).join('')}</div>`;
 const c=SX.assignmentCard(D,s.asg);if(!c)return h;
 h+=`<div class="card"><div class="sp"><h2 style="margin:0">${esc(c.asg.title)}</h2><span class="chip">${esc(c.asg.chapterTitle||chT(c.asg.chapter))}</span>${c.asg.group_name?`<span class="chip">${esc(T('st.group',{g:c.asg.group_name}))}</span>`:''}${c.asg.due?`<span class="chip">${esc(T('asg.due'))}: ${esc(c.asg.due)}</span>`:''}</div>
 <div class="grid g4" style="margin-top:12px"><div class="kpi"><span>${T('st.k.opened')}</span><b>${c.opened.length}/${c.rows.length}</b></div><div class="kpi"><span>${T('st.k.done')}</span><b>${c.done.length}/${c.rows.length}</b></div><div class="kpi"><span>${T('st.k.avg')}</span><b>${c.avgPct==null?'—':c.avgPct+' %'}</b></div><div class="kpi"><span>${T('st.k.cheat')}</span><b>${c.rows.filter(r=>r.viol).length}</b></div></div></div>`;
 const rows=c.rows.filter(r=>!s.vfilt||r.viol);
 h+=`<div class="card"><div class="sp"><h3 style="margin:0">${T('st.sec.stu')}</h3><label class="sw right"><input type="checkbox" data-stc="vfilt" ${s.vfilt?'checked':''}> ${T('st.only.viol')}</label></div><div class="scroll"><table class="stt"><thead><tr><th>${T('st.th.name')}</th><th>${T('asg.st')}</th><th>${T('asg.col.res')}</th><th>%</th><th>${T('asg.col.gr')}</th><th>${T('asg.col.time')}</th><th>${T('asg.col.viol')}</th></tr></thead><tbody>
 ${rows.map(r=>`<tr><td><button class="lnk" data-st="stu" data-v="${esc(r.s.key)}">${esc(r.s.name)}</button></td><td><span class="chip ${r.state==='done'&&!r.ended?'ok':r.state==='none'?'w':''}">${esc(r.state==='none'?T('st.st.none'):stTx(r.a))}</span></td><td>${r.a&&r.a.score!=null?r.a.score+'/'+r.a.max:'—'}</td><td>${r.pct==null?'—':`<span class="pc ${hc(r.pct)}">${r.pct}</span>`}</td><td>${gchip(r.grade)}</td><td>${mmss(r.time_ms)}</td><td>${viol(r)}</td></tr>`).join('')||`<tr><td colspan="7" class="mut">—</td></tr>`}</tbody></table></div>
 ${c.notOpened.length?`<p class="small" style="margin-top:8px"><b>${T('st.asg.notopened')}:</b> ${c.notOpened.map(x=>esc(x.name)).join(', ')}</p>`:''}</div>`;
 const q=c.q;h+=`<div class="card"><h3>${T('st.asg.q')}</h3>`;
 if(!q.list.length)h+=`<p class="mut small">${q.old?T('st.asg.q.old'):T('st.noresults')}</p>`;
 else{h+=`<p class="small mut">${T('st.asg.q.hard')}</p>${q.list.map((o,i)=>`<div class="qrow"><div class="sp"><span class="pc ${hc(o.pct)}">${o.pct} %</span><span class="small mut">${T('st.asg.q.n',{n:o.n})} · ${esc(lbl(c.asg.chapter,o.l))}</span></div>
  <div class="qt">${esc(o.q||'—')}</div><div class="bar"><i style="width:${o.pct}%"></i></div>${o.right?`<div class="small"><b>${T('st.asg.q.right')}:</b> ${esc(o.right)}</div>`:''}${o.wrongList.length?`<div class="small mut">${T('st.asg.q.wrong')}: ${o.wrongList.map(([a,n])=>esc(a)+' ×'+n).join('; ')}</div>`:''}</div>`).join('')}`;
  if(q.old)h+=`<p class="small mut">${T('st.asg.q.old')}</p>`}
 return h+'</div>'}
// ── карта слабых тем ──
function mapView(D){const s=st(),M=SX.weakMap(D,s.grp);let h=grpBar(D);
 if(!M.cols.length)return h+empty(T('st.map.none'),giveBtns());
 h+=`<p class="small mut">${T('st.map.hint')}</p><div class="card"><div class="scroll hmw"><table class="hm"><thead><tr><th class="hmn">${T('st.th.name')}</th>${M.cols.map(c=>`<th class="hmh" title="${esc(lbl(c.ch,c.l)+' — '+lesT(c.ch,c.l))}"><span>${esc(chT(c.ch).split(' ')[0].slice(0,10))}</span><b>${c.l}</b></th>`).join('')}</tr></thead><tbody>
 ${M.rows.map(r=>`<tr><th class="hmn" scope="row"><button class="lnk" data-st="stu" data-v="${esc(r.s.key)}">${esc(r.s.name)}</button></th>${r.cells.map(x=>x?`<td class="hmc ${hc(x.pct)}" title="${x.ok}/${x.n}">${x.pct}</td>`:`<td class="hmc h0">·</td>`).join('')}</tr>`).join('')}
 <tr class="hmt"><th class="hmn" scope="row">${T('st.map.avg')}</th>${M.avg.map(x=>x?`<td class="hmc ${hc(x.pct)}"><b>${x.pct}</b></td>`:`<td class="hmc h0">·</td>`).join('')}</tr></tbody></table></div></div>`;
 if(M.worst.length)h+=`<div class="card"><h3>${T('st.repeat.h')}</h3><ul class="wl">${M.worst.map(c=>`<li><b>${esc(lbl(c.ch,c.l))}</b>${lesT(c.ch,c.l)?' — '+esc(lesT(c.ch,c.l)):''} <span class="pc ${hc(c.avg.pct)}">${c.avg.pct} %</span></li>`).join('')}</ul></div>`;
 return h}
// ── нарушения ──
function cheatView(D){const s=st(),L=SX.violationLog(D,s.grp,s.onlyViol);let h=grpBar(D)+`<div class="sp"><label class="sw"><input type="checkbox" data-stc="onlyViol" ${s.onlyViol?'checked':''}> ${T('st.only.viol')}</label></div><p class="small mut">${T('st.cheat.note')}</p>`;
 if(!L.length)return h+empty(T('st.cheat.none'),'');
 return h+L.map(x=>{const m={};x.vio.forEach(v=>m[v.type]=(m[v.type]||0)+1);
  return `<details class="card ev"><summary><b>${esc(x.s.name)}</b> <span class="small mut">${esc(x.asg.title)} · ${dmy(x.asg.created)}</span> ${x.vio.length?`<span class="chip w">${x.vio.length}</span>`:`<span class="chip ok">0</span>`}${x.ended?` <span class="chip w">${T('asg.st.ended')}</span>`:''}<div class="small mut">${Object.entries(m).map(([k,n])=>esc(T('ev.'+k))+' ×'+n).join(' · ')}</div></summary>
   <ol class="evl">${x.ev.map(e=>`<li class="${['test_start','test_end','theory_done','train_done','return'].includes(e.type)?'mut':''}"><span class="evt">${esc(hhmmss(e.at))}</span> ${esc(T('ev.'+e.type))}${e.q!=null&&!['theory_done','train_done'].includes(e.type)?` <span class="small mut">(${T('st.q.n',{n:e.q+1})})</span>`:''}</li>`).join('')||`<li class="mut">—</li>`}</ol></details>`}).join('')}
// ── экран «Статистика» ──
VIEWS['me.stats']=function(){const s=st();
 if(ZS.remoteOn()&&ZS.teacher.session()&&!REM.loaded&&!REM.loading)refresh();
 const ds=dataset();const D=SX.prep(ds);D.attempts_n=ds.attempts.length;
 const body=s.sec==='stu'?stu(D):s.sec==='asg'?asgView(D):s.sec==='map'?mapView(D):s.sec==='cheat'?cheatView(D):over(D);
 return `<h2>${T('tab.stats')}</h2>${heads(D)}<div id="st-body">${body}</div>`};
// ── экран «Состав» ──
function rosterView(){const s=st(),R=s.ro,demo=demoOn();
 const col=g=>{const L=RO.students(g);return `<div class="card ro"><div class="sp"><h3 style="margin:0">${esc(T('st.group',{g}))}</h3><span class="chip">${esc(T('ro.count',{n:L.length}))}</span></div>
  <div class="roadd"><input type="text" id="ro-n-${g}" data-roin="${g}" placeholder="${esc(T('ro.ph'))}" maxlength="80" autocomplete="off" aria-label="${esc(T('ro.ph'))}"><button class="btn" data-st="radd" data-g="${g}">${T('ro.add')}</button></div>
  <button class="btn sec slim" data-st="rpaste" data-g="${g}" aria-expanded="${R.paste===g}">${T('ro.paste')}</button>
  ${R.paste===g?`<textarea id="ro-t-${g}" class="copyta" placeholder="${esc(T('ro.paste.ph'))}" aria-label="${esc(T('ro.paste.ph'))}"></textarea><button class="btn" data-st="rpastego" data-g="${g}">${T('ro.paste.btn')}</button>`:''}
  ${L.length?`<ul class="rl">${L.map(p=>R.edit===p.id?`<li><input type="text" id="ro-e-${p.id}" value="${esc(p.name)}" maxlength="80" aria-label="${esc(T('ro.rename.p'))}"><button class="btn" data-st="rsave" data-id="${p.id}">${T('btn.save')}</button><button class="btn sec" data-st="rcancel" aria-label="${esc(T('btn.close'))}">✕</button></li>`
   :`<li><span class="rn">${esc(p.name)}</span><span class="ra"><button class="ib" data-st="redit" data-id="${p.id}" title="${esc(T('ro.rename'))}" aria-label="${esc(T('ro.rename'))}: ${esc(p.name)}">✎</button><button class="ib" data-st="rmove" data-id="${p.id}" data-g="${RO.GROUPS.find(x=>x!==g)}" title="${esc(T('ro.move',{g:RO.GROUPS.find(x=>x!==g)}))}" aria-label="${esc(T('ro.move',{g:RO.GROUPS.find(x=>x!==g)}))}: ${esc(p.name)}">⇄ ${RO.GROUPS.find(x=>x!==g)}</button><button class="ib" data-st="rdel" data-id="${p.id}" title="${esc(T('ro.del'))}" aria-label="${esc(T('ro.del'))}: ${esc(p.name)}">✕</button></span></li>`).join('')}</ul>`:`<p class="mut small">${T('ro.empty')}</p>`}</div>`};
 const dl=RO.deleted(),remote=ZS.remoteOn()&&ZS.teacher.session();
 return `<h2>${T('ro.h')}</h2><p class="small mut">${T('ro.hint')}</p>${demo?`<p class="demo-note">${T('ro.demo')}</p>`:''}
 <div class="grid g2">${RO.GROUPS.map(col).join('')}</div>
 ${dl.length?`<div class="card"><h3>${T('ro.deleted')}</h3><ul class="rl">${dl.map(p=>`<li><span class="rn">${esc(p.name)} <span class="small mut">${esc(p.group)}</span></span><span class="ra"><button class="ib" data-st="rrestore" data-id="${p.id}">${T('ro.restore')}</button></span></li>`).join('')}</ul></div>`:''}
 ${remote?`<div class="sp"><button class="btn sec" data-st="rup">${T('ro.sync.up')}</button><button class="btn sec" data-st="rdown">${T('ro.sync.down')}</button></div>`:''}`}
VIEWS['me.roster']=rosterView;
// ── события ──
function download(name,text,type){const b=new Blob([text],{type:type||'text/csv;charset=utf-8'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},800)}
const val=id=>{const e=document.getElementById(id);return e?e.value:''};
document.addEventListener('click',async e=>{const el=e.target.closest('[data-st]');if(!el)return;const a=el.dataset.st,s=st(),v=el.dataset.v,g=el.dataset.g,id=el.dataset.id;
 const rr=()=>A.render();
 if(a==='sec'){s.sec=v;s.stu=null;rr();return}
 if(a==='grp'){s.grp=v;s.stu=null;rr();return}
 if(a==='stu'){s.sec='stu';s.stu=v;rr();window.scrollTo(0,0);return}
 if(a==='back'){s.stu=null;rr();return}
 if(a==='asg'){s.sec='asg';s.asg=v;s.stu=null;rr();window.scrollTo(0,0);return}
 if(a==='topic'){s.sec='map';s.grp=v;rr();window.scrollTo(0,0);return}
 if(a==='give'){A.go('asg',{grp:v});return}
 if(a==='person'){A.openPerson(v);return}
 if(a==='csv'){const D=SX.prep(dataset());download('natija-'+(demoOn()?'demo-':'')+D.today+'.csv',SX.csv(D,s.grp));return}
 if(a==='copy'){const D=SX.prep(dataset()),t=SX.summaryText(D,{label:lbl});s.copy='';
  try{await navigator.clipboard.writeText(t);A.toast(T('st.copied'))}catch(x){s.copy=t;rr()}return}
 if(a==='refresh'){refresh();return}
 // состав групп
 const R=s.ro;
 if(a==='radd'){const n=val('ro-n-'+g);if(n.trim()){RO.add(g,n)}rr();setTimeout(()=>{const i=document.getElementById('ro-n-'+g);i&&i.focus()},0);return}
 if(a==='rpaste'){R.paste=R.paste===g?null:g;rr();return}
 if(a==='rpastego'){const r=RO.addMany(g,val('ro-t-'+g));R.paste=null;rr();A.toast(T('ro.pasted',{n:r.added,d:r.dup}));return}
 if(a==='redit'){R.edit=id;rr();setTimeout(()=>{const i=document.getElementById('ro-e-'+id);i&&i.focus()},0);return}
 if(a==='rsave'){RO.rename(id,val('ro-e-'+id));R.edit=null;rr();return}
 if(a==='rcancel'){R.edit=null;rr();return}
 if(a==='rmove'){RO.move(id,g);rr();return}
 if(a==='rdel'){const p=RO.open().find('people',id);if(p&&confirm(T('ro.delc',{n:p.name}))){RO.remove(id);rr()}return}
 if(a==='rrestore'){RO.restore(id);rr();return}
 if(a==='rup'){try{const n=await ZS.teacher.pushRoster(RO.all());A.toast(T('ro.synced')+' ('+n+')')}catch(x){A.toast(String(x.message||x).slice(0,120))}return}
 if(a==='rdown'){try{const n=RO.merge(await ZS.teacher.listGroups());rr();A.toast(T('ro.loaded',{n}))}catch(x){A.toast(String(x.message||x).slice(0,120))}return}
});
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.stc)return;const s=st();
 if(t.dataset.stc==='demo')s.demo=t.checked;else s[t.dataset.stc]=t.checked;A.render()});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||!t.dataset)return;
 if(t.dataset.roin){e.preventDefault();const b=document.querySelector('[data-st=radd][data-g="'+t.dataset.roin+'"]');b&&b.click()}
 else if(t.id&&t.id.indexOf('ro-e-')===0){e.preventDefault();const b=document.querySelector('[data-st=rsave]');b&&b.click()}});
window.NATSTATS={dataset,demoOn,refresh,REM};
A.render();
})();

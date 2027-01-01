// «Natija» — страница ученика: задание по ссылке (теория → тренировка → тест). Подробности и ограничения — README.md в этой папке.
(function(){
'use strict';
const I=window.NatijaI18n,ZS=window.ZS;
try{const l=localStorage.getItem('natija-zad-lang');if(l)I.setLang(l)}catch(e){}
const T=(k,p)=>I.t(k,p),PEN=window.KabGraf?KabGraf.pen:()=>'';
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=id=>document.getElementById(id);
const app=$('app');
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const tNorm=s=>String(s==null?'':s).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim();
const gap=s=>String(s).replace(/_/g,'…');
const gapH=s=>esc(s).replace(/_/g,'<span class="slot">&nbsp;</span>');
let A=null,D=null,L=null,run=null,view=null,tick=null,AC=null,qDeadline=0,qStart=0,cur={},fsWanted=false;

// ── язык ──
function langBar(){document.documentElement.lang=I.lang()==='uz'?'uz':'ru';[...$('lang').querySelectorAll('button')].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.l===I.lang())))}
$('lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;I.setLang(b.dataset.l);try{localStorage.setItem('natija-zad-lang',b.dataset.l)}catch(x){}langBar();if(!(run&&run.test&&run.test.state==='running'))draw()});
langBar();

// ── запуск ──
async function init(){
 if(window.KabAgree&&KabAgree.need())await KabAgree.ask('student');   // согласие с документами (один раз на устройстве)
 const p=ZS.parseHash(location.hash);
 if(!p||p.bad){app.innerHTML=`<div class="card"><p>${esc(T('z.nf'))}</p></div>`;return}
 try{A=await ZS.getAssignment(p)}catch(e){app.innerHTML=`<div class="card"><p>${esc(T('z.nonet'))}</p></div>`;return}
 if(!A){app.innerHTML=`<div class="card"><p>${esc(T('z.nf'))}</p></div>`;return}
 try{const r=await fetch('data/'+encodeURIComponent(A.chapter)+'.json');if(!r.ok)throw 0;D=await r.json()}catch(e){app.innerHTML=`<div class="card"><p>${esc(T('z.nonet'))}</p></div>`;return}
 const set=new Set((A.lessons&&A.lessons.length?A.lessons:D.les.map(l=>l.n)).map(Number));L=set;
 $('sub').textContent=D.t;document.title='Natija — '+A.title;
 const ln=ZS.lastName(A.code);if(ln){const r=ZS.getRun(A.code,ln);if(r){run=r;recoverRun()}}
 view=run?'hub':'start';draw();
}
// страница была закрыта/перезагружена во время теста → попытка использована
function recoverRun(){if(run.test&&run.test.state==='running'){addEv('reload',run.test.i);finishRun('aborted')}}

// ── события и сохранение ──
function addEv(type,q,data){const t=run.test&&run.test.started?Date.now()-run.test.started:0;run.events=run.events||[];run.events.push({type,q:q==null?null:q,data:Object.assign({t},data||{}),at:new Date().toISOString()});ZS.saveRun(run)}
function save(){ZS.saveRun(run)}

// ── экраны ──
function draw(){langBar();
 if(view==='start')return drawStart();
 if(view==='hub')return drawHub();
 if(view==='theory')return drawTheory();
 if(view==='train')return drawTrain();
 if(view==='intro')return drawIntro();
 if(view==='test')return drawQuestion();
 if(view==='result')return drawResult();
}
function rulesList(){const r=A.rules,n=Math.min(r.nTest,D.tests.filter(s=>L.has(s.l)).length);
 const li=[];if(A.steps.theory)li.push(T('z.r.theory'));if(A.steps.train)li.push(T('z.r.train'));
 if(A.steps.test){li.push(T('z.r.test',{n,s:r.qSec,t:r.totalMin?T('z.r.total',{m:r.totalMin}):''}));li.push(r.cheat==='end'?T('z.r.end'):r.cheat==='log'?T('z.r.log'):T('z.r.warn',{n:r.maxWarn}))}
 return `<ul class="rules">${li.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`}
function drawStart(){const st=A.students||[],last=ZS.lastName(A.code);
 const nameBox=st.length?`<label class="f" for="nm">${esc(T('z.name'))}</label><select id="nm"><option value="">${esc(T('z.pick'))}</option>${st.map(n=>`<option ${n===last?'selected':''}>${esc(n)}</option>`).join('')}<option value="__o">${esc(T('z.other'))}</option></select><input type="text" id="nm2" class="hidden" style="display:none;margin-top:8px" placeholder="${esc(T('z.nameph'))}" maxlength="80" autocomplete="off">`
  :`<label class="f" for="nm2">${esc(T('z.name'))}</label><input type="text" id="nm2" placeholder="${esc(T('z.nameph'))}" maxlength="80" autocomplete="name" value="${esc(last)}">`;
 app.innerHTML=`<div class="card"><p class="mut small">${esc(T('z.hello'))}</p><h1>${esc(A.title)}</h1>${A.due?`<p class="small mut">${esc(T('z.due',{d:A.due}))}</p>`:''}
 <details class="how" open><summary>${esc(T('z.how'))}</summary><ol><li>${esc(T('z.how1'))}</li><li>${esc(T('z.how2'))}</li><li>${esc(T('z.how3'))}</li></ol></details>
 <h3>${esc(T('z.rules'))}</h3>${rulesList()}${nameBox}<p id="err" class="small" style="color:var(--bad);min-height:1.4em"></p><button class="btn wide" id="go">${esc(T('z.start'))}</button></div>`;
 const sel=$('nm');if(sel)sel.addEventListener('change',()=>{$('nm2').style.display=sel.value==='__o'?'block':'none'});
 $('go').onclick=async()=>{let n=sel&&sel.value&&sel.value!=='__o'?sel.value:($('nm2').value||'');n=n.trim().replace(/\s+/g,' ');if(!n){$('err').textContent=T('z.needname');return}
  const old=ZS.getRun(A.code,n);if(old){run=old;recoverRun()}else{run=await newRun(n)}
  ZS.setLastName(A.code,n);view='hub';ZS.sync(run);draw();
  if(window.KabAgree&&ZS.remoteOn())ZS.rpc('consent_accept',{c:A.code,n,ver:KabAgree.VER}).catch(()=>{})}}
async function newRun(n){const r={id:ZS.newId(),code:A.code,name:n,started_at:new Date().toISOString(),status:'started',steps:{theory:{done:false},train:{ok:0,tot:0,done:false}},test:{state:'none'},events:[],evSynced:0};
 if(ZS.remoteOn()){try{const u=await ZS.rpc('attempt_used',{c:A.code,n});if(u>0){r.test={state:'aborted',blocked:true};r.status='aborted'}}catch(e){}}
 ZS.saveRun(r);return r}
function stepDone(k){if(k==='theory')return !!run.steps.theory.done;if(k==='train')return !!run.steps.train.done;return ['done','aborted','ended'].includes(run.test.state)}
function drawHub(){let own=false;try{own=!!localStorage.getItem('kab_student')}catch(e){}   // вошёл на своей странице — есть куда вернуться
 const ks=['theory','train','test'].filter(k=>A.steps[k]);let prev=true;
 const rows=ks.map((k,i)=>{const dn=stepDone(k),open=prev||dn;prev=prev&&dn;if(k==='test'&&run.test.state!=='none')prev=true;
  const ch=k==='test'&&dn?`<span class="chip ${run.test.state==='done'?'ok':'w'}">${esc(run.test.state==='done'?T('z.res.pts',{s:fmtN(run.test.score),m:run.test.max}):T('z.te.used'))}</span>`:dn?`<span class="chip ok">${esc(T('z.done'))}</span>`:!open?`<span class="chip">${esc(T('z.locked'))}</span>`:'';
  return `<div class="step ${dn?'ok':''}"><div class="n">${dn?'✓':i+1}</div><div class="t"><b>${esc(T('z.s.'+k))}</b>${ch}</div><button class="btn ${dn?'sec':''}" data-go="${k}" ${open?'':'disabled'}>${esc(k==='test'&&dn?T('z.res.h'):T('z.open'))}</button></div>`}).join('');
 app.innerHTML=`<div class="card"><h1>${esc(A.title)}</h1><p class="small mut">${esc(run.name)}${A.due?' · '+esc(T('z.due',{d:A.due})):''}</p></div><h3>${esc(T('z.steps'))}</h3>${rows}${own?`<p style="margin-top:24px"><a href="../uchenik/">${esc(T('z.own'))}</a></p>`:''}`;
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const k=b.dataset.go;if(k==='theory'){view='theory';cur={i:0}}else if(k==='train'){view='train';startTrain()}else if(run.test.state==='none'){view='intro'}else view='result';draw()})}
const fmtN=x=>String(Math.round(x*100)/100).replace('.',',');

// ── теория ──
function drawTheory(){const les=D.les.filter(l=>L.has(l.n));const i=cur.i,l=les[i];
 app.innerHTML=`<div class="row sb"><button class="btn sec" id="bk">${esc(T('z.back'))}</button><span class="chip">${i+1} / ${les.length}</span></div>
 <div class="card theory" style="margin-top:12px"><h2>${esc(T('z.lesson',{n:l.n}))}. ${esc(l.t)}</h2>${l.hint?`<p class="mut">${esc(l.hint)}</p>`:''}${l.h}</div>
 <div class="row sb"><button class="btn sec" id="pv" ${i?'':'disabled'}>${esc(T('z.prev'))}</button>${i<les.length-1?`<button class="btn" id="nx">${esc(T('z.next'))}</button>`:`<button class="btn" id="fin">${esc(T('z.read'))}</button>`}</div>`;
 window.scrollTo(0,0);
 $('bk').onclick=()=>{view='hub';draw()};$('pv').onclick=()=>{cur.i--;drawTheory()};
 if($('nx'))$('nx').onclick=()=>{cur.i++;drawTheory()};
 if($('fin'))$('fin').onclick=()=>{if(!run.steps.theory.done){run.steps.theory.done=true;addEv('theory_done');ZS.sync(run)}view='hub';draw()}}

// ── тренировка (без таймеров и античита) ──
function startTrain(){const pool=D.train.filter(b=>L.has(b.l));cur={pool:shuffle(pool),k:0,q:null,ans:null};nextTrain()}
function nextTrain(){if(!cur.pool.length){cur.q=null;return drawTrain()}const b=cur.pool[cur.k%cur.pool.length];cur.k++;cur.q=Object.assign({},b,{o:shuffle(b.o)});cur.ans=null;drawTrain()}
function drawTrain(){
 if(!cur.pool||!cur.pool.length){if(!run.steps.train.done){run.steps.train.done=true;addEv('train_done',null,{empty:1});ZS.sync(run)}
  app.innerHTML=`<div class="card"><p>${esc(T('z.tr.empty'))}</p></div><button class="btn" id="bk">${esc(T('z.back'))}</button>`;$('bk').onclick=()=>{view='hub';draw()};return}
 const q=cur.q,tr=run.steps.train,need=Math.min(A.rules.nTrain,cur.pool.length),answered=cur.ans!=null;
 app.innerHTML=`<div class="row sb"><button class="btn sec" id="bk">${esc(T('z.back'))}</button><span class="chip">${esc(T('z.tr.score',{k:tr.ok,n:tr.tot}))}</span></div>
 <div class="card" style="margin-top:12px"><p class="small mut">${esc(T('z.tr.of',{i:Math.min(tr.tot+(answered?0:1),Math.max(need,tr.tot+1)),n:Math.max(need,tr.tot+(answered?0:1))}))}${q.q?' · '+esc(q.q):''}</p>
 <div class="dom-q">${gapH(q.w)}</div>${q.o.map((o,j)=>`<button class="opt ${answered?(o===q.a?'good':o===cur.ans?'wrong':''):''}" data-o="${j}" ${answered?'disabled':''}>${answered?(o===q.a?PEN('y'):o===cur.ans?PEN('n'):''):''}${gapH(o)}</button>`).join('')}
 ${answered?`<div class="fb ${cur.ans===q.a?'ok':'bad'}"><b>${esc(cur.ans===q.a?T('z.tr.ok'):T('z.tr.bad',{a:q.a}))}</b>${q.why?'<br>'+esc(q.why):''}</div>`:''}</div>
 ${answered?`<div class="row">${tr.tot>=need?`<button class="btn" id="fn">${esc(T('z.tr.finish'))}</button>`:''}<button class="btn${tr.tot>=need?' sec':''}" id="nx">${esc(T('z.tr.more'))}</button></div>`:''}`;
 $('bk').onclick=()=>{view='hub';draw()};
 app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{cur.ans=q.o[+b.dataset.o];tr.tot++;if(cur.ans===q.a)tr.ok++;save();drawTrain()});
 if($('nx'))$('nx').onclick=nextTrain;
 if($('fn'))$('fn').onclick=()=>{if(!tr.done){tr.done=true;addEv('train_done',null,{ok:tr.ok,tot:tr.tot});ZS.sync(run)}view='hub';draw()}}

// ── тест: сборка вопросов ──
function build(s){
 if(s.k==='sort'){const items=shuffle(s.items).slice(0,s.n||6);return {k:'sort',l:s.l,sl:D.tests.indexOf(s),text:pick(s.q),cats:s.cats,items,a:null,why:''}}
 let it=s.items?pick(s.items):{a:s.a,why:s.why,o:s.o};if(Array.isArray(it))it={w:it[0],a:it[1],why:it[2]};
 const q=pick(s.q),inl=q.indexOf('{w}')>=0;
 const B={k:s.k,l:s.l,sl:D.tests.indexOf(s),text:q.replace('{w}',it.w||'').replace('{x}',it.x||''),w:inl?null:(it.w||null),a:it.a,why:it.why||s.why||''};
 if(s.k==='one'){const all=it.o||s.o||[],n=s.n||all.length;B.opts=shuffle([B.a,...shuffle(all.filter(x=>x!==B.a)).slice(0,n-1)])}
 if(s.k==='many')B.opts=shuffle(it.o||s.o||[]);
 return B}
function pickSlots(){const n=A.rules.nTest,by={};D.tests.filter(s=>L.has(s.l)).forEach(s=>(by[s.l]=by[s.l]||[]).push(s));
 const lists=Object.keys(by).map(k=>shuffle(by[k])),out=[];let i=0;
 while(out.length<n&&lists.some(l=>l.length)){const l=lists[i%lists.length];if(l.length)out.push(l.shift());i++}
 return shuffle(out)}
function score(B,a){if(a==null)return 0;
 if(B.k==='one')return a===B.a?1:0;
 if(B.k==='many'){const x=[...a].sort().join('|'),y=[...B.a].sort().join('|');return x===y?1:0}
 if(B.k==='type'){const ok=Array.isArray(B.a)?B.a:[B.a];return ok.some(v=>tNorm(v)===tNorm(a))?1:0}
 if(B.k==='sort')return B.items.filter((it,i)=>a[i]===it[1]).length/B.items.length;return 0}
function fmtA(B,a){if(a==null||(Array.isArray(a)&&!a.some(x=>x!=null&&x!=='')))return T('z.noans');
 if(B.k==='sort')return B.items.map((it,i)=>`${it[0]} — ${a[i]!=null?a[i]:'?'}`).join('; ');if(B.k==='many')return a.join('; ');return String(a)}
const qShort=B=>(B.text+(B.w?' '+B.w:'')).replace(/\s+/g,' ').slice(0,140); // текст вопроса для разбора у учителя (вопросы выпадают случайно, поэтому храним сам текст)
function fmtR(B){if(B.k==='sort')return B.items.map(it=>`${it[0]} — ${it[1]}`).join('; ');if(B.k==='many')return B.a.join('; ');return Array.isArray(B.a)?B.a.join(' / '):String(B.a)}

// ── тест: вход ──
function drawIntro(){
 app.innerHTML=`<div class="card"><h1>${esc(T('z.te.intro'))}</h1>${rulesList()}<p class="banner">${esc(T('z.te.once'))}</p><div class="row"><button class="btn" id="bt">${esc(T('z.te.begin'))}</button><button class="btn sec" id="bk">${esc(T('z.back'))}</button></div></div>`;
 $('bk').onclick=()=>{view='hub';draw()};
 $('bt').onclick=async()=>{await startTest()}}
async function startTest(){
 if(run.test.state!=='none')return;
 const slots=pickSlots();if(!slots.length){view='hub';draw();return}
 const qs=slots.map(build);
 run.test={state:'running',qs,answers:[],violations:[],i:0,started:Date.now(),max:qs.length,score:0};run.status='test';
 addEv('test_start',0);save();ZS.sync(run);
 fsWanted=false;if(A.rules.fs&&document.fullscreenEnabled&&document.documentElement.requestFullscreen){try{await document.documentElement.requestFullscreen();fsWanted=true}catch(e){}}
 installAC();view='test';cur={sel:null,txt:''};nextQ(true)}

// ── античит ──
const LEAVE=['blur','hidden','pagehide','freeze','fs_exit'];let lastLeave=0,lastSel=0;
function installAC(){
 const h={};
 h.vis=()=>vio(document.hidden?'hidden':'return');
 h.blur=()=>vio('blur');h.hide=()=>vio('pagehide');h.frz=()=>vio('freeze');
 h.fs=()=>{if(fsWanted&&!document.fullscreenElement)vio('fs_exit')};
 const stop=e=>{if(e.cancelable)e.preventDefault()};
 h.copy=e=>{stop(e);vio('copy')};h.cut=e=>{stop(e);vio('cut')};h.paste=e=>{stop(e);vio('paste')};h.ctx=e=>{stop(e);vio('contextmenu')};h.drag=e=>{stop(e);vio('dragstart')};
 h.sel=e=>{const t=e.target;if(t&&t.closest&&t.closest('input'))return;stop(e);const now=Date.now();if(now-lastSel>2000){lastSel=now;addEv('selectstart',run.test.i)}};
 document.addEventListener('visibilitychange',h.vis);window.addEventListener('blur',h.blur);window.addEventListener('pagehide',h.hide);document.addEventListener('freeze',h.frz);document.addEventListener('fullscreenchange',h.fs);
 document.addEventListener('copy',h.copy);document.addEventListener('cut',h.cut);document.addEventListener('paste',h.paste);document.addEventListener('contextmenu',h.ctx);document.addEventListener('dragstart',h.drag);document.addEventListener('selectstart',h.sel);
 AC=h;lastLeave=0;document.body.classList.add('nosel')}
function removeAC(){if(!AC)return;const h=AC;document.removeEventListener('visibilitychange',h.vis);window.removeEventListener('blur',h.blur);window.removeEventListener('pagehide',h.hide);document.removeEventListener('freeze',h.frz);document.removeEventListener('fullscreenchange',h.fs);
 document.removeEventListener('copy',h.copy);document.removeEventListener('cut',h.cut);document.removeEventListener('paste',h.paste);document.removeEventListener('contextmenu',h.ctx);document.removeEventListener('dragstart',h.drag);document.removeEventListener('selectstart',h.sel);
 AC=null;document.body.classList.remove('nosel')}
function vio(type){if(!run||!run.test||run.test.state!=='running')return;
 const t=run.test,q=t.i;
 if(type==='return'){addEv('return',q);return}
 if(LEAVE.includes(type)){const now=Date.now();if(now-lastLeave<1500){addEv(type,q,{dup:1});return}lastLeave=now}
 addEv(type,q);
 t.violations.push({type,q,t:Date.now()-t.started,at:new Date().toISOString()});save();ZS.sync(run);
 const r=A.rules,k=t.violations.length;
 if(r.cheat==='log')return;
 if(r.cheat==='end'||k>r.maxWarn){finishRun('ended_by_rule');view='result';draw();return}
 const b=$('ban');if(b)b.innerHTML=`<div class="banner bad">${esc(T('z.te.warn1',{k,n:r.maxWarn}))}</div>`;cur.banner=T('z.te.warn1',{k,n:r.maxWarn})}

// ── тест: вопросы (canvas) ──
function nextQ(first){const t=run.test;if(t.i>=t.max)return finishDone();
 cur={sel:null,txt:cur.banner&&!first?'':'',banner:cur.banner};
 const B=t.qs[t.i];cur.sel=B.k==='many'?[]:B.k==='sort'?B.items.map(()=>null):null;
 qStart=Date.now();qDeadline=qStart+A.rules.qSec*1000;view='test';drawQuestion();startTick()}
function startTick(){clearInterval(tick);tick=setInterval(()=>{if(!run||!run.test||run.test.state!=='running'){clearInterval(tick);return}
 const now=Date.now(),t=run.test;
 if(A.rules.totalMin&&now>=t.started+A.rules.totalMin*60000){clearInterval(tick);addEv('total_timeout',t.i);finishRun('done',T('z.te.timeup'));view='result';draw();return}
 const left=Math.max(0,qDeadline-now),f=left/(A.rules.qSec*1000);const bar=document.querySelector('#tbar i'),tx=$('ttx');
 if(bar){bar.style.width=(f*100)+'%';bar.parentNode.classList.toggle('low',f<.25)}if(tx)tx.textContent=T('z.te.time',{s:Math.ceil(left/1000)});
 if(left<=0){commit(true)}},200)}
function drawQuestion(){const t=run.test,B=t.qs[t.i],acc=!!A.rules.accessible;
 app.innerHTML=`<div class="row sb"><span class="chip">${esc(T('z.te.q',{i:t.i+1,n:t.max}))}</span><span class="small mut" id="ttx"></span></div><div class="bar" id="tbar" style="margin:8px 0 12px"><i></i></div>
 <div id="ban">${cur.banner&&t.violations.length?`<div class="banner bad">${esc(cur.banner)}</div>`:''}</div>
 <div class="card"><div class="qwrap" id="qw">${acc?'':'<canvas id="cv" aria-label="" role="img"></canvas>'}</div>
 ${B.k==='type'?`<form id="tf" autocomplete="off"><input type="text" id="ti" value="${esc(cur.txt||'')}" placeholder="${esc(T('z.te.type'))}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(T('z.te.type'))}"></form>`:''}</div>
 <button class="btn wide stick" id="nx"></button>`;
 nxt();$('nx').onclick=()=>commit(false);
 if(B.k==='type'){const ti=$('ti');ti.oninput=()=>{cur.txt=ti.value;nxt()};$('tf').onsubmit=e=>{e.preventDefault();commit(false)}}
 paintQ();
 const tx=$('ttx'),left=Math.max(0,qDeadline-Date.now());tx.textContent=T('z.te.time',{s:Math.ceil(left/1000)});}
function paintQ(){const t=run.test,B=t.qs[t.i],wrap=$('qw');if(!wrap)return;
 if(A.rules.accessible){wrap.innerHTML=domQ(B);wrap.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>pickHit(b.dataset.h));return}
 const cv=$('cv'),W=Math.max(240,Math.floor(wrap.clientWidth)),css=getComputedStyle(wrap);
 const rc=v=>{wrap.style.color='var('+v+')';const c=css.color;wrap.style.color='';return c};   // canvas не понимает light-dark(): берём уже вычисленный цвет
 const col={ink:rc('--ink'),card:rc('--soft'),acc:rc('--acc'),sel:rc('--sel'),on:rc('--on-pri'),mut:rc('--mut')};
 const lay=layout(B,W,col),dpr=window.devicePixelRatio||1;cv.width=Math.floor(W*dpr);cv.height=Math.floor(lay.h*dpr);cv.style.height=lay.h+'px';
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,lay.h);lay.ops.forEach(o=>o(c));
 [...wrap.querySelectorAll('.hit')].forEach(x=>x.remove());
 lay.hits.forEach(h=>{const b=document.createElement('button');b.type='button';b.className='hit';b.dataset.h=h.id;b.setAttribute('aria-label','');b.style.cssText=`left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px`;b.onclick=()=>pickHit(h.id);wrap.appendChild(b)})}
let rzT=0;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(view==='test'&&run&&run.test&&run.test.state==='running')paintQ()},120)});
// пока ответа нет, кнопка честно говорит «Пропустить»: вернуться к вопросу нельзя
function nxt(){const b=$('nx'),B=run.test.qs[run.test.i],s=cur.sel,on=B.k==='type'?!!(cur.txt||'').trim():B.k==='many'?s.length>0:B.k==='sort'?s.every(x=>x!=null):s!=null;if(b){b.textContent=T(on?'z.next':'z.skip');b.classList.toggle('sec',!on)}}
function pickHit(id){const t=run.test,B=t.qs[t.i];
 if(id[0]==='o'){const o=B.opts[+id.slice(1)];if(B.k==='one')cur.sel=o;else{const s=new Set(cur.sel);s.has(o)?s.delete(o):s.add(o);cur.sel=[...s]}}
 else if(id[0]==='s'){const [i,j]=id.slice(1).split('_').map(Number);cur.sel[i]=B.cats[j]}
 paintQ();nxt()}
// раскладка canvas: возвращает высоту, список рисующих функций и «горячие» прямоугольники для кнопок поверх
function layout(B,W,col){const P=2,gapY=8,m=document.createElement('canvas').getContext('2d'),ops=[],hits=[];let y=P;
 const F=(sz,w)=>`${w||400} ${sz}px "Golos Text",system-ui,-apple-system,Segoe UI,Roboto,sans-serif`;
 const wrap=(s,font,maxW)=>{m.font=font;const out=[];String(s).split('\n').forEach(par=>{let ln='';par.split(/\s+/).forEach(w=>{const tr=ln?ln+' '+w:w;if(m.measureText(tr).width>maxW&&ln){out.push(ln);ln=w}else ln=tr});out.push(ln)});return out};
 const text=(s,font,lh,x,w,color)=>{const ls=wrap(s,font,w),y0=y;ops.push(c=>{c.font=font;c.fillStyle=color;c.textBaseline='top';ls.forEach((l,i)=>c.fillText(l,x,y0+i*lh+(lh-parseInt(font.split(' ')[1]))/2))});y+=ls.length*lh;return ls.length};
 const rr=(c,x,y,w,h,r)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h)};
 const kindTxt={one:'1',many:'+',type:'…',sort:'⇅'}[B.k];void kindTxt;
 text(gap(B.text),F(19,600),27,P,W-2*P,col.ink);y+=6;
 if(B.w){text(gap(B.w),F(28,700),38,P,W-2*P,col.ink);y+=6}
 y+=4;
 if(B.k==='one'||B.k==='many'){B.opts.forEach((o,j)=>{const on=B.k==='one'?cur.sel===o:cur.sel.includes(o),bx=B.k==='many'?30:0,tw=W-2*P-24-bx,ls=wrap(gap(o),F(18),tw),h=Math.max(48,ls.length*25+22),y0=y;
  ops.push(c=>{rr(c,P,y0,W-2*P,h,12);c.fillStyle=on?col.sel:col.card;c.fill();if(on){c.lineWidth=2.5;c.strokeStyle=col.acc;c.stroke()}
   if(B.k==='many'){c.strokeStyle=on?col.acc:col.mut;c.lineWidth=2;c.strokeRect(P+12,y0+h/2-9,18,18);if(on){c.fillStyle=col.acc;c.fillRect(P+15,y0+h/2-6,12,12)}}
   c.font=F(18);c.fillStyle=col.ink;c.textBaseline='middle';const mid=y0+(h-ls.length*25)/2+13;ls.forEach((l,i)=>c.fillText(l,P+14+bx,mid+i*25))});
  hits.push({id:'o'+j,x:P,y:y0,w:W-2*P,h});y+=h+gapY})}
 if(B.k==='sort'){B.items.forEach((it,i)=>{text(gap(it[0]),F(20,700),28,P,W-2*P,col.ink);let x=P,cy=y;const rowHits=[];
  B.cats.forEach((ct,j)=>{m.font=F(16);const w=Math.ceil(m.measureText(gap(ct)).width)+26;if(x+w>W-P&&x>P){x=P;cy+=48}rowHits.push({j,ct,x,y:cy,w});x+=w+8});
  const rowTop=y;rowHits.forEach(r=>{const on=cur.sel[i]===r.ct;ops.push(c=>{rr(c,r.x,r.y,r.w,40,10);c.fillStyle=on?col.acc:col.card;c.fill();c.font=F(16);c.fillStyle=on?col.on:col.ink;c.textBaseline='middle';c.fillText(gap(r.ct),r.x+13,r.y+21)});hits.push({id:'s'+i+'_'+r.j,x:r.x,y:r.y,w:r.w,h:40})});
  y=cy+40+14;void rowTop})}
 return {h:Math.max(y+P-gapY,60),ops,hits}}
function domQ(B){let h=`<div class="dom-q">${gapH(B.text)}</div>${B.w?`<div class="dom-w">${gapH(B.w)}</div>`:''}`;
 if(B.k==='one'||B.k==='many')h+=B.opts.map((o,j)=>{const on=B.k==='one'?cur.sel===o:cur.sel.includes(o);return `<button class="opt" data-h="o${j}" aria-pressed="${on}" style="${on?'background:var(--sel)':''}">${B.k==='many'?(on?'☑ ':'☐ '):''}${gapH(o)}</button>`}).join('');
 if(B.k==='sort')h+=B.items.map((it,i)=>`<div class="sortrow"><b>${gapH(it[0])}</b><div class="chips">${B.cats.map((c,j)=>`<button data-h="s${i}_${j}" aria-pressed="${cur.sel[i]===c}">${gapH(c)}</button>`).join('')}</div></div>`).join('');
 return h}
function commit(timeout){const t=run.test;if(!t||t.state!=='running')return;const B=t.qs[t.i];
 let a=null;
 if(!timeout){if(B.k==='type'){const v=($('ti')&&$('ti').value||'').trim();a=v||null}else if(B.k==='many')a=cur.sel.length?cur.sel:null;else if(B.k==='sort')a=cur.sel.some(x=>x!=null)?cur.sel:null;else a=cur.sel}
 else addEv('timeout',t.i);
 const ok=score(B,a);t.answers.push({i:t.i,a,ok,ms:Date.now()-qStart,to:!!timeout,l:B.l,sl:B.sl,k:B.k,q:qShort(B),c:fmtR(B).slice(0,100)});t.i++;save();ZS.sync(run);
 if(timeout){cur.banner=cur.banner||'';}
 nextQ(false)}
function finishDone(){finishRun('done');view='result';draw()}
// завершение (без DOM): оставшиеся вопросы — «нет ответа» (неверно)
function finishRun(status,note){clearInterval(tick);removeAC();const t=run.test;
 while(t.answers.length<t.max)t.answers.push({i:t.answers.length,a:null,ok:0,ms:0,to:false,skip:true});
 t.score=Math.round(t.answers.reduce((s,x)=>s+x.ok,0)*100)/100;t.grade=ZS.gradeOf(t.score,t.max);t.time_ms=Date.now()-t.started;t.finished_at=new Date().toISOString();
 t.state=status==='done'?'done':status==='ended_by_rule'?'ended':'aborted';t.note=note||'';run.status=status;
 addEv('test_end',t.i,{status});save();
 if(document.fullscreenElement&&document.exitFullscreen){try{document.exitFullscreen()}catch(e){}}fsWanted=false;
 lastSync=ZS.sync(run)}
let lastSync=null;

// ── результат ──
function drawResult(){const t=run.test;
 const why=t.state==='ended'?T('z.te.ended'):t.state==='aborted'?T('z.te.aborted'):t.note||'';
 if(t.blocked){app.innerHTML=`<div class="card"><p>${esc(T('z.te.used'))}</p></div><button class="btn" id="bk">${esc(T('z.back'))}</button>`;$('bk').onclick=()=>{view='hub';draw()};return}
 const errs=t.qs.map((B,i)=>({B,x:t.answers[i]||{ok:0,a:null}})).filter(o=>o.x.ok<1);
 app.innerHTML=`<div class="card thanks" id="thx"><div class="tick" aria-hidden="true">✓</div><div><h2 id="thxh">${esc(T('z.thx'))}</h2><p class="small mut" id="thxp">${esc(T(ZS.remoteOn()?'z.thx.wait':'z.thx.local'))}</p></div></div>
 <div class="card"><h2>${esc(T('z.res.h'))}</h2>${why?`<p class="banner bad">${esc(why)}</p>`:''}<div class="big">${esc(T('z.res.pts',{s:fmtN(t.score),m:t.max}))}</div>${t.grade?`<p><b>${esc(T('z.res.grade',{g:t.grade}))}</b></p>`:''}
 ${t.violations.length?`<p class="small mut">${esc(T('z.viol',{n:t.violations.length}))}</p>`:''}<div id="snd" class="small"></div></div>
 <div class="card"><h3>${esc(T('z.res.err'))}</h3>${errs.length?errs.map(o=>`<div class="errq"><b>${gapH(o.B.text)}${o.B.w?' '+gapH(o.B.w):''}</b><div class="small mut">${esc(T('z.res.your'))}: ${esc(fmtA(o.B,o.x.a))}</div><div class="small" style="color:var(--ok)">${esc(T('z.res.right'))}: ${esc(fmtR(o.B))}</div>${o.B.why?`<div class="small mut">${esc(o.B.why)}</div>`:''}</div>`).join(''):`<p>${esc(T('z.res.none'))}</p>`}</div>
 <div class="row"><button class="btn sec" id="cp">${esc(T('z.res.copy'))}</button><button class="btn" id="bk">${esc(T('z.back'))}</button></div><textarea class="code" id="cd" readonly style="display:none;margin-top:10px" aria-label="${esc(T('z.res.code'))}"></textarea>`;
 $('bk').onclick=()=>{view='hub';draw()};
 $('cp').onclick=async()=>{const s=ZS.pack(run);const ta=$('cd');ta.style.display='block';ta.value=s;ta.select();try{await navigator.clipboard.writeText(s);$('cp').textContent=T('z.res.copied')}catch(e){}};
 showSend()}
async function showSend(){const el=$('snd');if(!el)return;
 const thx=(ok,msg)=>{const c=$('thx');if(!c)return;c.classList.toggle('bad',ok===false);c.querySelector('.tick').textContent=ok===false?'!':'✓';$('thxh').textContent=T(ok===false?'z.thx.err':'z.thx');$('thxp').textContent=msg};
 if(!ZS.remoteOn()){el.innerHTML=esc(T('z.res.local'));thx(true,T('z.thx.local'));return}
 el.textContent='…';const r=await (lastSync||ZS.sync(run));if(!$('snd'))return;
 if(r&&r.ok){$('snd').innerHTML=`<span class="chip ok">${esc(T('z.res.sent'))}</span>`;thx(true,T('z.thx.sent'))}
 else{thx(false,T('z.thx.errp'));$('snd').innerHTML=`${esc(T('z.res.nosend'))} <button class="btn sec" id="rt" style="padding:6px 12px;min-height:44px">${esc(T('z.res.retry'))}</button>`;$('rt').onclick=()=>{lastSync=ZS.sync(run);showSend()}}}

window.addEventListener('hashchange',()=>location.reload());
if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)navigator.serviceWorker.register('../sw.js').catch(()=>{});
init();
})();

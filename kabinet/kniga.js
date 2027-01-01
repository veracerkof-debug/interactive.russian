// Учебник настоящей книгой: содержание, титул главы, правило и упражнения урока на страницах, номера страниц, листание, ляссе.
// Тексты собирает tools/kabinet_kniga.js из тех же исходников, что и сайт (kabinet/kniga/). Ответов к упражнениям в них нет.
// Номер страницы один и тот же на любом экране; маленький экран показывает страницу в несколько приёмов («214», затем «214, дальше»).
// KabBook.open(obk, {go, pick, picked, left}) — obk: место книги; go: урок, «@глава» или номер страницы; pick(урок, 'th'|номер) — учитель выбирает, что задать.
(function(){'use strict';
const src=(document.currentScript&&document.currentScript.src||'').replace(/kniga\.js.*$/,''),DIR=src+'kniga/',SITE='https://veracerkof-debug.github.io/interactive.russian/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const MODE=[['1','Обычно'],['2','Проще'],['4','Углублённо']],GAP=40;
let IX=null,ord=[],where={},E=null,O={},C={},pos=null,mode=LS.g('kab_kn_m')||'1',rib=null,pag={},W=0,H=0,two=false,busy=0;
const json=u=>C[u]||(C[u]=fetch(DIR+u+'.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).catch(e=>{delete C[u];throw e}));
function index(x){IX=x;ord=['toc'];x.parts.forEach(p=>p.ch.forEach(c=>{ord.push('@'+c.id);where['@'+c.id]={p:c.p,c};c.les.forEach((l,i)=>{ord.push(l[0]);where[l[0]]={p:l[2],c,l,i}})}))}
const line=(go,n,t,p,cl='')=>`<button class="kln_ ${cl}" data-kgo="${go}"><span class="n">${n}</span><span class="t">${esc(t)}</span><i></i><b>${p}</b></button>`;
function toc(){return `<div class="kh"><h2>Содержание</h2></div><form class="ksr" role="search"><input type="search" id="kq" placeholder="Тема или страница" aria-label="Найти тему или страницу" autocomplete="off" enterkeyhint="go"></form>`+IX.parts.map(p=>`<h3 class="kpt">${esc(p.t)}</h3>`+p.ch.map(c=>line('@'+c.id,c.n,c.t,c.p)).join('')).join('')}
function title(c){return `<div class="ktt"><p>Глава ${c.n}</p><h2>${esc(c.t)}</h2><p class="kts">${esc(c.s)}</p></div>`+c.les.map((l,i)=>line(l[0],/_r$/.test(l[0])?'':i+1,l[1],l[2])+(l[3]&&l[3]!==l[2]?line(l[0]+'~ex','',l[4]+' упр.',l[3],'sub'):'')).join('')+`<p class="bsrc">По книгам: ${esc(c.src)}</p>`}
const star=n=>`<span class="stars" role="img" aria-label="Сложность ${n} из 5">${'★'.repeat(n)}<span>${'★'.repeat(5-n)}</span></span>`;
const pk=(l,k,t)=>O.pick?`<button class="kpk" data-kpk="${l}|${k}" aria-pressed="false">${t}</button>`:'';
function lesson(d){const{c}=where[d.id],m=+mode,th=m===2&&d.lite?d.lite:d.h,x=d.ex.filter(e=>e.m&m);let g='',r=/_r$/.test(d.id),h=`<div class="kh" data-p="${d.p}"><p class="kk">${esc(c.t)}${r?'':', урок '+d.i}</p><h2>${esc(d.t)}</h2>${r?'':pk(d.id,'th','Задать правило')}</div>${th}${m===4&&d.adv?`<div class="bins advbox"><div class="h">Углублённо</div>${d.adv}</div>`:''}
  ${d.easy?`<div class="bins btip"><div class="h">Проще</div><p>${d.easy}</p></div>`:''}${d.fix?`<div class="bins btip"><div class="h">Если не получается</div><p>${d.fix}</p></div>`:''}${d.deep&&m!==2?`<h4>Тонкости</h4><div class="kdeep">${d.deep}</div>`:''}`;
  if(x.length)h+=`<div class="kh kex" id="kex" data-p="${d.pe}"><h2>Упражнения</h2></div>`+x.map(e=>{const f=g;return `${e.g&&e.g!==g?(g=e.g,`<h4 class="clsub">${esc(e.g)}</h4>`):''}<section class="clex${e.g&&e.g===f?'':' ff'}" data-p="${e.p}" data-n="${e.n}"><div class="clh"><span class="cln">Упражнение ${e.n}</span>${star(e.st)}${e.cx?'<span class="clcx">комплексное</span>':''}${e.os?`<span class="clos">${esc(e.os)}</span>`:''}${pk(d.id,e.n,'Задать')}</div><p class="task">${e.t}</p>${e.o?`<div class="obr"><b>Образец.</b> ${e.o}</div>`:''}<div class="cbody">${e.b}</div></section>`}).join('');
  return h+`<div class="kend"><a href="${SITE}#ch-${d.c}${r?'':'/theory/'+d.id}" target="_blank" rel="noopener">Тренажёр и тесты ${r?'главы':'этого урока'} на сайте</a></div>`}
async function make(id){if(!IX)index(await json('index'));if(id==='toc')return toc();if(id[0]==='@')return title(where[id].c);return lesson(await json(id))}
// мерка лежит вне книги: пока книга раскрывается, она увеличена и наклонена, и размеры внутри неё неверны
// разложить текст урока по страницам: колонки браузера, потом каждая страница собирается только из своих кусков
function lay(id,html){const k=[id,mode,W,H].join();if(pag[k])return pag[k];const m=document.createElement('div');m.className='kn kmeas';m.style.cssText=`width:${W}px;height:${H}px;column-width:${W}px;column-gap:${GAP}px`;m.innerHTML=html;const box=document.createElement('div');box.className='kbk kbox';box.style.font=getComputedStyle(slots()[0]).font;box.appendChild(m);document.body.appendChild(box);
  m.querySelectorAll('table').forEach(t=>{const mx=e=>Math.max(0,...[...e.getClientRects()].map(r=>r.width)),w=mx(t),p=mx(t.parentNode);if(w<=p+2)return;const th=[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim());if((p-1)/w<.88&&th.length>2&&!t.querySelector('[colspan],[rowspan]')){t.classList.add('stkd');t.querySelectorAll('tbody tr').forEach(r=>[...r.children].forEach((d,i)=>{if(i&&th[i])d.dataset.l=th[i]+': '}));return}t.style.zoom=Math.max(.62,(p-1)/w).toFixed(3)});
  const M=m.getBoundingClientRect(),S=W+GAP,col=x=>Math.max(0,Math.floor((x-M.left+2)/S)),B=[...m.children].map(e=>{const r=e.getClientRects(),a=r[0]||{left:M.left,top:M.top},z=r[r.length-1]||a;return{e,c:col(a.left),d:col(z.left),y:a.top-M.top}}),n=Math.max(1,...B.map(b=>b.d+1)),num=Array.from({length:n},()=>[]),L={id,n,num,B,html,at:{}};
  m.querySelectorAll('[data-p]').forEach(e=>{const r=e.getClientRects()[0];if(r){const c=col(r.left);num[c]&&num[c].push(+e.dataset.p);if(e.dataset.n)L.at['n'+e.dataset.n]=c;if(!(e.dataset.p in L.at))L.at[e.dataset.p]=c}});const x=m.querySelector('#kex');if(x)L.at.ex=col(x.getClientRects()[0].left);m.querySelectorAll('h4').forEach((e,i)=>{const r=e.getClientRects()[0];if(r)L.at['h'+i]=col(r.left)});
  box.remove();const ks=Object.keys(pag);if(ks.length>8)delete pag[ks[0]];return pag[k]=L}
const get=async id=>lay(id,await make(id));
function label(L,k){if(L.id==='toc')return '';let a=L.num[k];if(a.length){const x=Math.min(...a),y=Math.max(...a);return x===y?''+x:x+'–'+y}for(let i=k;i>=0;i--)if(L.num[i].length)return Math.max(...L.num[i])+', дальше';return ''+(where[L.id]?where[L.id].p+(k?', дальше':''):'')}
function page(L,k,side){const p=document.createElement('div');p.className='kpage '+side;if(!L||k<0||k>=L.n)return p;const w=where[L.id],hd=L.id==='toc'?'':L.id[0]==='@'?IX.parts.find(x=>x.ch.includes(w.c)).t:side==='l'?w.c.n+' '+w.c.t:w.l[1];
  p.innerHTML=`<div class="khd">${k||side==='l'?esc(hd):''}</div><div class="kn kwin" style="width:${W}px;height:${H}px"><div class="kcol" style="width:${W}px;height:${H}px;column-width:${W}px;column-gap:${GAP}px"></div></div><div class="kft">${label(L,k)}</div>`;
  const q=p.querySelector('.kcol'),B=L.B.filter(b=>b.c<=k&&b.d>=k),f=B[0];if(f){if(f.c<k||f.y>3){const s=document.createElement('div');s.style.height=f.y+'px';s.className='ksp';q.appendChild(s)}B.forEach(b=>q.appendChild(b.e.cloneNode(true)));q.style.transform=`translateX(${-(k-f.c)*(W+GAP)}px)`}
  if(O.picked)mark(p);return p}
const mark=e=>e.querySelectorAll('[data-kpk]').forEach(b=>{const[l,k]=b.dataset.kpk.split('|'),on=O.picked(l,k);b.setAttribute('aria-pressed',on);b.textContent=(on?'Задаю':k==='th'?'Задать правило':'Задать')});
// два разворота подряд: что лежит на страницах в месте {id,k}
const slots=()=>[...E.querySelectorAll('.pg')];
async function view(q){const L=await get(q.id);const k=two?q.k-q.k%2:q.k;return{L,k,f:()=>two?[page(L,k,'l'),page(L,k+1,'r')]:[page(L,k,'r')]}}
async function step(d){const L=await get(pos.id),k=pos.k+d*(two?2:1);if(k>=0&&k<L.n)return{id:pos.id,k};const i=ord.indexOf(pos.id)+d;if(i<0||i>=ord.length)return null;const id=ord[i],N=await get(id);return{id,k:d>0?0:two?(N.n-1)-(N.n-1)%2:N.n-1}}
function put(v){slots().forEach((s,i)=>s.replaceChildren(v[i]));E.dataset.sec=pos.id==='toc'&&!pos.k?'toc':'';const t=E.querySelector('.ktn');if(t)t.disabled=false}
function rect(e){const a=e.getBoundingClientRect(),b=E.getBoundingClientRect();return{x:a.left-b.left,y:a.top-b.top,w:a.width,h:a.height}}
// перевернуть: dir 1 вперёд, -1 назад; hand — лист ведёт палец
function flip(to,dir,v,hand){const s=slots(),old=s.map(x=>x.firstChild),was=pos,L=window.KabLeaf,nu=v.f(),cl=e=>{const c=e.cloneNode(true);c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));return c};pos=to;
  const i=two?dir>0?1:0:0,j=1-i,o={host:E,dir,single:!two,r:rect(s[i]),hand,done(ok){if(ok===false){pos=was;put(old)}else{save();if(O.turned)O.turned(pos)}ahead()}};
  if(two){o.A=old[i].cloneNode(true);o.B=cl(nu[j]);o.stat=old[j].cloneNode(true);o.sr=rect(s[j])}else if(dir>0)o.A=old[0].cloneNode(true);else{o.A=cl(nu[0]);o.stat=old[0].cloneNode(true)}
  put(nu);return L.turn(o)}
async function turn(d){if(!pos||busy)return;busy=1;try{const t=await step(d);if(t)flip(t,d,await view(t))}catch(e){fail(e)}busy=0}
let next={};async function ahead(){next={};try{for(const d of[1,-1]){const t=await step(d);if(t)next[d]={t,v:await view(t)}}}catch(e){}}
function save(){if(pos&&where[pos.id]&&pos.id[0]!=='@'){rib={id:pos.id,f:pos.k/Math.max(1,(pag[[pos.id,mode,W,H].join()]||{n:1}).n),p:label(pag[[pos.id,mode,W,H].join()],pos.k)};LS.s('kab_kn',JSON.stringify(rib))}}
function fail(e){const s=slots()[two?1:0];if(s)s.innerHTML='<div class="kpage"><p class="kno">Страница не загрузилась. Проверь интернет.</p><button class="kre" data-kre>Открыть ещё раз</button>'+(window.PREVIEW&&e?'<p class="kno">'+esc(e.stack)+'</p>':'')+'</div>'}
// открыть место: урок, «@глава», «урок~ex», «урок~n12», номер страницы
async function go(w,quick){try{if(!IX)index(await json('index'));let id=String(w||'toc'),at='';if(/^\d+$/.test(id)){const n=Math.min(IX.total,Math.max(1,+id));let b='toc';for(const o of ord)if(where[o]&&where[o].p<=n)b=o;id=b;at=''+n}else[id,at='']=id.split('~');if(!where[id]&&id!=='toc')id='toc';
    const L=await get(id);let k=0;if(at==='rib')k=Math.round(rib.f*L.n);else if(at in L.at)k=L.at[at];else if(/^\d+$/.test(at)){for(const x in L.at)if(+x<=+at)k=Math.max(k,L.at[x])}k=Math.min(L.n-1,k);if(two)k-=k%2;const to={id,k},v=await view({id,k});
    if(pos&&!quick&&(pos.id!==id||pos.k!==k))flip(to,ord.indexOf(id)>ord.indexOf(pos.id)||id===pos.id&&k>pos.k?1:-1,v);else{pos=to;put(v.f());if(id!=='toc')save();ahead()}if(O.turned)O.turned(pos)}catch(e){fail(e)}}
function size(){const s=slots()[0];if(!s||!s.clientWidth)return false;const c=getComputedStyle(s),w=Math.floor(s.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)),h=Math.floor(s.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom)-58);if(w===W&&h===H)return false;W=w;H=h;pag={};return true}
function term(b){const d=E.querySelector('.kfn');if(d)d.remove();const id=b.dataset.kt;json(pos.id).then(x=>{const g=x.gl[id];if(!g)return;const n=document.createElement('div');n.className='kfn';n.setAttribute('role','note');n.innerHTML=`<button data-kfx aria-label="Закрыть">✕</button><b>${esc(g[0])}</b><p>${esc(g[1])}</p>${g[2]?`<p class="ex">${esc(g[2])}</p>`:''}`;E.appendChild(n)})}
function find(v){const r=E.querySelector('.kres'),q=v.trim().toLowerCase();if(!q){if(r)r.remove();return}let h='';if(/^\d+$/.test(q))h=line(q,'','Открыть страницу '+q,q);else{IX.parts.forEach(p=>p.ch.forEach(c=>{const a=(c.t+' '+c.s).toLowerCase().includes(q),l=c.les.filter(l=>l[1].toLowerCase().includes(q));if(a||l.length)h+=line('@'+c.id,c.n,c.t,c.p)+l.map(x=>line(x[0],'',x[1],x[2],'sub')).join('')}))}
  const e=r||document.createElement('div');e.className='kn kres';e.innerHTML=h||'<p class="kno">Такой темы в книге нет.</p>';if(!r){const f=E.querySelector('.ksr');f.parentNode.appendChild(e);e.style.top=f.offsetTop+f.offsetHeight+8+'px'}}
const K={
html:()=>{two=!!(window.KabDesk&&KabDesk.wide());return `${two?'<div class="bk l"><div class="pg"></div></div>':''}<div class="bk r"><div class="pg"></div></div><button class="ktn pv" data-kturn="-1" aria-label="Предыдущая страница"></button><button class="ktn nx" data-kturn="1" aria-label="Следующая страница"></button>`},
modes:()=>MODE.map(([k,t])=>`<button data-kmode="${k}" aria-pressed="${mode===k}">${t}</button>`).join(''),
open(e,o){E=e;O=o||{};pos=null;W=H=0;try{rib=JSON.parse(LS.g('kab_kn')||'null')}catch(_){}size();window.KabLeaf.swipe(e,(d)=>{if(busy||!next[d])return null;const n=next[d];next={};return flip(n.t,d,n.v,true)},v=>!v.target.closest('.kres,.kfn'));return go(O.go||'toc',true)},
go,turn,rib(){if(!rib)try{rib=JSON.parse(LS.g('kab_kn')||'null')}catch(_){}return rib},pos:()=>pos,sync(){if(E)mark(E)},
resize(){if(E&&E.isConnected&&size()&&pos){const f=pos;go(f.id+(f.id==='toc'?'':'~'+(parseInt((E.querySelector('.kft')||{}).textContent)||'')),true)}},
// тема плана → урок книги: по связи с учебником или по совпадению названия
match(t){if(!IX||!t)return '';const n=s=>s.toLowerCase().replace(/[^а-яё ]/g,' ').replace(/\s+/g,' ').trim(),q=n(t);let b='';for(const o of ord){const w=where[o];if(!w)continue;const x=n(w.l?w.l[1]:w.c.t);if(x===q)return o;if(!b&&x.length>5&&q.includes(x))b=o}return b},
ready:()=>json('index').then(x=>{if(!IX)index(x);return K}),page:id=>where[id]&&where[id].p,name:id=>{const w=where[id];return w?w.l?w.l[1]:w.c.t:''}};
document.addEventListener('click',e=>{if(!E||!e.target.closest)return;const b=e.target.closest('button,[data-kgo]');if(!b||!E.parentNode||!E.parentNode.contains(b))return;const D=b.dataset;
  if(D.kgo)go(D.kgo);else if(D.kturn)turn(+D.kturn);else if('kfx' in D)b.parentNode.remove();else if('krib' in D&&rib)go(rib.id+'~rib');else if('kre' in D){const p=pos;pos=null;go(p?p.id:O.go||'toc',true)}
  else if(D.kpk){const[l,k]=D.kpk.split('|');O.pick(l,k);mark(E)}
  else if(D.kmode){mode=D.kmode;LS.s('kab_kn_m',mode);b.parentNode.querySelectorAll('[data-kmode]').forEach(x=>x.setAttribute('aria-pressed',x===b));const p=pos;if(p&&where[p.id])go(p.id,true)}
  else if(D.kv!==undefined){const l=b.closest('.klab');l.querySelectorAll('[data-kv]').forEach(x=>x.setAttribute('aria-pressed',x===b));l.querySelectorAll('.klx>table').forEach((x,i)=>x.classList.toggle('on',i==D.kv))}
  else if(D.ka){const it=b.closest('.kit');b.classList.add(D.ka==='1'?'yes':'no');if(D.ka==='1'){b.parentNode.classList.add('ok');if([...it.querySelectorAll('.klv')].every(x=>x.classList.contains('ok')))it.classList.add('done')}}
  else if(D.kn){const l=b.closest('.klab'),a=[...l.querySelectorAll('.kit')],i=(a.findIndex(x=>x.classList.contains('on'))+(+D.kn)+a.length)%a.length;a.forEach((x,j)=>x.classList.toggle('on',j===i));l.querySelector('.klf span').textContent=i+1+' из '+a.length}});
// слово-термин: нажать и подержать (как на сайте), правая кнопка мыши или Enter
let hold=0;const held=e=>{const t=E&&e.target.closest&&e.target.closest('.bterm');return t&&E.contains(t)?t:null};
document.addEventListener('pointerdown',e=>{const f=E&&E.querySelector('.kfn');if(f&&!f.contains(e.target))f.remove();const t=held(e);clearTimeout(hold);if(t){const x=e.clientX,y=e.clientY;held.p=[x,y];hold=setTimeout(()=>{term(t);navigator.vibrate&&navigator.vibrate(8)},430)}});
document.addEventListener('pointermove',e=>{if(hold&&held.p&&Math.hypot(e.clientX-held.p[0],e.clientY-held.p[1])>9){clearTimeout(hold);hold=0}});for(const k of['pointerup','pointercancel'])document.addEventListener(k,()=>{clearTimeout(hold);hold=0});
document.addEventListener('contextmenu',e=>{const t=held(e);if(t){e.preventDefault();clearTimeout(hold);term(t)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('.xref')){e.preventDefault();e.target.click()}});
document.addEventListener('input',e=>{if(e.target.id==='kq')find(e.target.value)});
document.addEventListener('submit',e=>{if(!e.target.classList.contains('ksr'))return;e.preventDefault();const b=E.querySelector('.kres button');if(b){document.activeElement.blur();b.click()}});
document.addEventListener('keydown',e=>{if(!E||!E.isConnected||!E.offsetParent&&!E.clientWidth||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const d={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[e.key];if(d){e.preventDefault();turn(d)}});
window.KabBook=K})();

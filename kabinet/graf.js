// Графика данных кабинета: один язык форм для учителя и ученика.
//   столбик — отметка (высота = отметка), круг — человек или доля, корешок книги — тема.
//   Квадрат и бронза всегда значат «обрати внимание» (не сдал, ниже 3); смысл держится и на форме, не только на цвете.
// Точное значение — в data-tip: нажатие, наведение или фокус пишет его в ближайшую строку [data-tipout].
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ini=n=>String(n||'').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase();
const P=(a,r)=>{const t=(a-90)*Math.PI/180;return (120+r*Math.cos(t)).toFixed(2)+' '+(120+r*Math.sin(t)).toFixed(2)};
const arc=(a,b,r)=>`M${P(a,r)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${P(b,r)}`;
// циферблат: бронзовая дуга — время, которое осталось до урока; точка — начало урока
function dial(o){const[h,m]=String(o.t||'0:0').split(':').map(Number),st=(h*60+(m||0))%720*.5,left=o.left,on=left>0&&left<720,a=st-(on?left*.5:0);
  let tk='';for(let i=0;i<60;i++)tk+=`<path d="M${P(i*6,i%5?93:91)}L${P(i*6,i%5?96:98)}" class="${i%5?'tm':'th'}"/>`;
  return `<svg class="dial" viewBox="0 0 240 240" role="img" aria-label="${esc(o.label||o.t)}"><circle cx="120" cy="120" r="109" class="rg"/>${tk}${on?`<path d="${arc(a,st,109)}" class="wd" pathLength="1"/><circle cx="${P(a,109).replace(' ','" cy="')}" r="5" class="nw"/>`:''}<circle cx="${P(st,109).replace(' ','" cy="')}" r="11" class="sd"/><text x="120" y="126" class="dt">${esc(o.t)}</text><text x="120" y="154" class="dc">${esc(o.cap||'')}</text></svg>`}
// люди: y сдал — тёмный круг, n не сдал — бронзовый квадрат, a не был — одни инициалы, p начал — кольцо, '' нет данных — светлый круг
const tok=p=>`<button type="button" class="tok ${p.s||'z'}" data-tip="${esc(p.tip||p.n)}" aria-label="${esc(p.tip||p.n)}"${p.st?` style="${p.st}"`:''}>${esc(ini(p.n))}</button>`;
const people=(a,label)=>`<div class="toks" role="group" aria-label="${esc(label||'')}">${a.map(tok).join('')}</div>`;
// стопки людей над отметкой: видно и сколько, и кто
const piles=(c,label)=>`<div class="piles" role="group" aria-label="${esc(label||'')}">${c.map(x=>`<div class="pile"><div class="pt">${x.a.map(tok).join('')}</div><b class="${x.w?'mut':''}">${esc(x.k)}</b></div>`).join('')}</div>`;
// группа на шкале среднего балла от 2 до 5
function swarm(a,label){const lv=[];const s=a.slice().sort((x,y)=>x.v-y.v).map(p=>{const x=(Math.max(2,Math.min(5,p.v))-2)/3*100;let l=0;while(lv[l]!=null&&x-lv[l]<10.5)l++;lv[l]=x;return Object.assign({},p,{st:`left:${x.toFixed(1)}%;bottom:${l*32}px`})});
  return `<div class="swarm" role="group" aria-label="${esc(label||'')}" style="--l:${Math.max(1,lv.length)}"><div class="sw">${s.map(tok).join('')}</div><div class="ax" aria-hidden="true"><span>2</span><span>3</span><span>4</span><span>5</span></div></div>`}
// ритм четверти: колонка — урок. m отметка, ab не был, hw 'y'/'n', w — контрольная, диктант и другая проверочная (столбик шире)
function rhythm(c,o){o=o||{};const big=o.big;let mon='';
  return `<div class="rh${big?' big':''}"${big?` role="group" aria-label="${esc(o.label||'')}"`:' aria-hidden="true"'}>${c.map((x,i)=>{const nm=x.mon!==mon&&x.mon?(mon=x.mon):'';
    const bar=x.ab?'<i class="ab"></i>':x.m?`${big?`<em>${x.m}</em>`:''}<i class="br${x.m<=2?' lo':''}${x.w?' w':''}" style="--m:${(x.m-1)/4};--i:${i}"></i>`:'<i class="no"></i>';
    return big?`<button type="button" data-tip="${esc(x.tip)}" aria-label="${esc(x.tip)}"><span class="ba">${bar}</span><span class="hw">${x.hw?`<i class="${x.hw}"></i>`:''}</span><small>${nm}</small></button>`:`<span class="ba">${bar}</span>`}).join('')}</div>`}
const months=c=>{let mon='';return `<div class="rh mo" aria-hidden="true">${c.map(x=>{const nm=x.mon!==mon?(mon=x.mon):'';return `<small>${nm}</small>`}).join('')}</div>`};
// доля кольцом; mark — засечка для сравнения (среднее группы)
function ring(o){const r=42,l=2*Math.PI*r,f=Math.max(0,Math.min(1,o.v||0)),a=o.mark!=null?o.mark*360:null;
  return `<div class="ring${o.low?' low':''}"><div><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}"/>${f?`<circle cx="50" cy="50" r="${r}" class="v" style="--l:${l.toFixed(1)};stroke-dasharray:${(l*f).toFixed(1)} ${l.toFixed(1)}"/>`:''}${a!=null?`<path d="M50 1V15" transform="rotate(${a.toFixed(1)} 50 50)" class="mk1"/>`:''}</svg><b${String(o.t).length>4?' class="lg"':''}>${esc(o.t)}</b></div><small>${esc(o.cap)}</small></div>`}
// полка: корешок — тема, ширина — сколько на неё уроков; пройденные тёмные, текущая выдвинута, впереди светлые
const shelf=(a,label)=>`<div class="shelf" role="group" aria-label="${esc(label||'')}">${a.map((t,i)=>`<button type="button" class="${t.status}" style="--n:${t.n||1};--i:${i}" data-tip="${esc(t.tip)}" aria-label="${esc(t.tip)}"></button>`).join('')}</div>`;
// подсказка: одно место на блок [data-graf]
function tip(e){const b=e.target.closest&&e.target.closest('[data-tip]');if(!b)return;const g=b.closest('[data-graf]'),o=g&&g.querySelector('[data-tipout]');if(!o)return;
  if(e.type==='pointerover'&&e.pointerType!=='mouse')return;
  g.querySelectorAll('.cur').forEach(x=>x.classList.remove('cur'));b.classList.add('cur');o.textContent=b.dataset.tip;o.classList.add('on')}
['click','focusin','pointerover'].forEach(t=>document.addEventListener(t,tip));
window.KabGraf={dial,people,piles,swarm,rhythm,months,ring,shelf,ini};
})();

// Объёмный предмет на входах: раскрытая книга без библиотек (CSS 3D). Страница собрана из шести полос, поэтому изогнута;
// на ней авторское предложение с настоящими школьными подчёркиваниями членов предложения.
// KabScene.html({rise}) — строка разметки. Книгу можно слегка повернуть пальцем или мышью, потом она возвращается.
(function(){
const N=6,W=150,H=204;
const ln=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" class="kbg"/>`;
const wave=(x,y,w)=>{let d=`M${x} ${y}`;for(let i=0;i<w/8;i++)d+=`q2 -4 4 0t4 0`;return `<path class="kbu" d="${d}"/>`};
// левая страница — крупная буква и строки; правая — разбор предложения
const SH=[[0,.3],[.09,.2],[.2,.1],[.36,.035],[.6,.01],[1,.045]],grad=(id,r)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${r?W:0}" x2="${r?0:W}" y1="0" y2="0">${SH.map(([o,a])=>`<stop offset="${o}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const DEF=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${grad('kbsR')}${grad('kbsL',1)}
<g id="kbL"><text x="20" y="94" class="kbt kbl">Ёё</text>${ln(20,118,104)}${ln(20,134,112)}${ln(20,150,92)}${ln(20,166,70)}</g>
<g id="kbR"><g transform="translate(4 5) scale(.86)"><text class="kbt" x="26" y="44">Тихий снег</text><text class="kbt" x="26" y="84">мягко падает</text><text class="kbt" x="26" y="124">на город.</text>
<g>${wave(26,52,43)}<path class="kbu" d="M78 51h42"/><path class="kbu" d="M26 91h9m4 0h2m4 0h9m4 0h2m4 0h7"/><path class="kbu" d="M84 90h52M84 94h52"/><path class="kbu" d="M26 131h8m4 0h8m4 0h8m4 0h8m4 0h8"/></g></g>${ln(26,152,100)}${ln(26,168,76)}</g></defs></svg>`;
const ANG=[-46,26,15,9,6,4];
function half(side,face,k){let s='';for(let i=N-1;i>=0;i--){const a=side==='R'?ANG[i]:-ANG[i],vx=side==='R'?i*W/N:(N-1-i)*W/N;
  s=`<div class="sp" style="--a:${a}deg"><svg viewBox="${vx-1} 0 ${W/N+2} ${H}" preserveAspectRatio="none"><rect x="0" y="0" width="${W}" height="${H}" class="p${k}"/>${face?`<use href="#kb${side}"/>`:''}<rect x="0" y="0" width="${W}" height="${H}" fill="url(#kbs${side})"/></svg>${s}</div>`}
  return `<div class="hf ${side}${face?' top':''}" style="--k:${k}">${s}</div>`}
function html(o){o=o||{};let h='';for(let k=3;k>=0;k--)h+=half('L',!k,k)+half('R',!k,k);
  return `<div class="scene${o.rise?' rise':''}${o.small?' sm':''}" role="img" aria-label="Раскрытая книга">${DEF}<div class="pl"><div class="cv"></div>${h}<div class="hf R fl" style="--k:0">${half('R',false,0).replace(/^<div[^>]*>|<\/div>$/g,'')}</div></div></div>`}
let d=null;
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('.scene');if(s)d={s,x:e.clientX,y:e.clientY}});
const turn=(s,x,y)=>{const p=s.querySelector('.pl');p.style.setProperty('--tx',x);p.style.setProperty('--ty',y)};
document.addEventListener('pointermove',e=>{
  const s=d?d.s:e.pointerType==='mouse'&&e.target.closest&&e.target.closest('.scene');if(!s)return;
  const r=s.getBoundingClientRect(),k=d?60:16;
  const x=d?(e.clientX-d.x)/r.width:(e.clientX-r.left)/r.width-.5,y=d?(e.clientY-d.y)/r.height:(e.clientY-r.top)/r.height-.5;
  s.classList.toggle('drag',!!d);turn(s,(-x*k).toFixed(1),(-y*k/3).toFixed(1))});
const back=()=>{const s=d?d.s:null;d=null;if(s){s.classList.remove('drag');turn(s,0,0)}};
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,back));
window.KabScene={html};
})();

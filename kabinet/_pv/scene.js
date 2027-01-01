// Объёмная сцена кабинета без библиотек: блоки на плоскости (CSS 3D). Каждый блок — ученик или отметка.
// KabScene.html([{v:0…1 высота, on:бронза, gone:не был, t:подпись}], {label, cols, rise}) — строка разметки.
// Сцену можно слегка повернуть пальцем или мышью; после этого она возвращается.
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function html(a,o){o=o||{};const n=a.length;if(!n)return '';
  const cols=o.cols||Math.max(2,Math.ceil(Math.sqrt(n*1.35))),rows=Math.ceil(n/cols);
  return `<div class="scene${o.rise?' rise':''}" role="img" aria-label="${esc(o.label||'')}"><div class="pl" style="--cols:${cols};--rows:${rows};--k:${((cols+rows)*.7071).toFixed(3)}">${a.map((b,i)=>`<div class="b${b.on?' on':''}${b.gone?' gone':''}" style="--x:${i%cols};--y:${Math.floor(i/cols)};--v:${Math.max(.05,b.v).toFixed(2)};--i:${i}"${b.t?` title="${esc(b.t)}"`:''}><i></i><i></i><i></i></div>`).join('')}</div></div>`}
// поле отметок для входа: высота — отметка от 2 до 5, одна бронзовая
const FIELD=[3,4,3,5,4,2,4,5,3,4,4,3,5,4,3,4,3,4,5,4].map((m,i)=>({v:(m-1)/3.6,on:i===12}));
let d=null;
document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('.scene');if(s)d={s,x:e.clientX,y:e.clientY}});
document.addEventListener('pointermove',e=>{
  const s=d?d.s:e.pointerType==='mouse'&&e.target.closest&&e.target.closest('.scene');if(!s)return;
  const r=s.getBoundingClientRect(),p=s.firstElementChild,k=d?60:16;
  const x=d?(e.clientX-d.x)/r.width:(e.clientX-r.left)/r.width-.5,y=d?(e.clientY-d.y)/r.height:(e.clientY-r.top)/r.height-.5;
  s.classList.toggle('drag',!!d);p.style.setProperty('--tx',(-x*k).toFixed(1));p.style.setProperty('--ty',(-y*k/3).toFixed(1))});
const back=e=>{const s=d?d.s:null;d=null;if(s){s.classList.remove('drag');s.firstElementChild.style.setProperty('--tx',0);s.firstElementChild.style.setProperty('--ty',0)}};
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,back));
window.KabScene={html,FIELD};
})();

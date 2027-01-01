// Перетаскивание вещей пальцем, мышью и пером: тетради, упражнения, темы.
// KabDrag.add({from, hold, ghost, zones, start, drop, end}) — from: что берут (селектор); zones(el): места, куда можно положить; drop(el, место, где сейчас вещь).
// Пальцем вещь берётся сразу, если страница не прокручивается, иначе коротким удержанием: листание и прокрутка остаются прежними. Всё, что делает перетаскивание, делается и нажатием.
(()=>{const D={on:false},S=[];let c=null,quiet=0;
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}},calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// что прокручивается под пальцем
const scr=e=>{for(let n=e;n&&n!==document.body&&n.nodeType===1;n=n.parentElement)if(n.scrollHeight>n.clientHeight+3&&/auto|scroll/.test(getComputedStyle(n).overflowY))return n;return null};
D.add=s=>S.push(s);
const off=()=>{if(!c)return;clearTimeout(c.t);c=null};
function take(){const{s,el,x,y}=c,r=el.getBoundingClientRect(),g=document.createElement('div');D.on=true;c.r=r;getSelection&&getSelection().removeAllRanges();
  const k=s.ghost?s.ghost(el):null;if(k!=null){g.innerHTML=k;g.className='dgh slipg'}else{const n=el.cloneNode(true);n.removeAttribute('id');g.className='dgh';n.style.cssText+=';transform:none;translate:none;left:0;top:0;margin:0;width:'+el.offsetWidth+'px;height:'+el.offsetHeight+'px';g.appendChild(n)}
  g.setAttribute('aria-hidden','true');document.body.appendChild(g);const w=g.offsetWidth,h=g.offsetHeight;c.g=g;c.w=w;c.h=h;c.dx=k!=null?-w/2:r.left-x+(r.width-w)/2;c.dy=k!=null?-h-14:r.top-y+(r.height-h)/2-(c.touch?16:4);
  el.classList.add('drg');c.z=[...(s.zones(el)||[])];c.z.forEach(z=>z.classList.add('dz'));document.documentElement.classList.add('dgg');if(s.start)s.start(el);buzz(12);move()}
function move(){const{g,X,Y,dx,dy}=c,v=Math.max(-7,Math.min(7,(X-(c.px??X))*.7));c.px=X;c.a=(c.a||0)*.8+v*.2;g.style.transform=`translate(${X+dx}px,${Y+dy}px) rotate(${(c.a*(calm()?0:1)).toFixed(2)}deg)`;
  let b=null,m=1e9;c.z.forEach(z=>{const r=z.getBoundingClientRect(),p=18;if(X<r.left-p||X>r.right+p||Y+Math.min(0,dy/2)<r.top-p||Y+Math.min(0,dy/2)>r.bottom+p)return;const d=Math.hypot(X-r.left-r.width/2,Y-r.top-r.height/2);if(d<m){m=d;b=z}});
  if(b!==c.o){if(c.o)c.o.classList.remove('dzo');if(b){b.classList.add('dzo');buzz(6)}c.o=b}}
// у края экрана список едет сам
function edge(){if(!D.on||!c)return;const s=c.sc;if(s&&c.z.some(z=>s.contains(z))){const r=s.getBoundingClientRect(),d=c.Y<r.top+56?-1:c.Y>r.bottom-56?1:0;if(d){s.scrollTop+=d*7;move()}}requestAnimationFrame(edge)}
function put(z,ok){const k=c,{g,el,s}=k,tap=ok&&!z&&Math.hypot(k.X-k.x,k.Y-k.y)<9;off();D.on=false;quiet=Date.now()+350;setTimeout(()=>D.idle&&D.idle());k.z.forEach(x=>x.classList.remove('dz','dzo'));document.documentElement.classList.remove('dgg');const r=g.getBoundingClientRect(),done=()=>{g.remove();el.classList.remove('drg');if(s.end)s.end(el)};
  if(z){buzz(15);done();s.drop(el,z,r);return}
  if(tap){done();const b=k.tgt.closest('button,a');if(b)b.click();return}   // просто долго держали палец: это обычное нажатие
  if(!g.animate||calm()){done();return}
  const a=g.animate([{transform:g.style.transform},{transform:`translate(${k.r.left+(k.r.width-k.w)/2}px,${k.r.top+(k.r.height-k.h)/2}px)`,opacity:g.classList.contains('slipg')?0:1}],{duration:260,easing:'cubic-bezier(.3,.8,.3,1)'});a.onfinish=a.oncancel=done}
document.addEventListener('pointerdown',e=>{if(D.on||e.button||!e.isPrimary)return;off();for(const s of S){const el=e.target.closest&&e.target.closest(s.from);if(!el||s.can&&!s.can(el,e))continue;const touch=e.pointerType==='touch',sc=scr(el),hold=touch&&(s.hold||sc);
  c={s,el,tgt:e.target,touch,sc,hold,id:e.pointerId,x:e.clientX,y:e.clientY,X:e.clientX,Y:e.clientY};if(hold)c.t=setTimeout(()=>{if(c){take();edge()}},s.hold||210);return}});
document.addEventListener('pointermove',e=>{if(!c||e.pointerId!==c.id)return;c.X=e.clientX;c.Y=e.clientY;if(D.on){move();return}const d=Math.hypot(c.X-c.x,c.Y-c.y);if(c.hold){if(d>9)off()}else if(d>7){take();edge()}});
document.addEventListener('pointerup',e=>{if(!c||e.pointerId!==c.id)return;D.on?put(c.o,1):off()});
document.addEventListener('pointercancel',e=>{if(c&&e.pointerId===c.id)D.on?put(null):off()});
document.addEventListener('touchmove',e=>{if(D.on||c&&!c.hold)e.cancelable&&e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>{if(c&&c.touch)e.preventDefault()});
document.addEventListener('dragstart',e=>{if(c)e.preventDefault()});
addEventListener('click',e=>{if(e.isTrusted&&Date.now()<quiet){quiet=0;e.stopPropagation();e.preventDefault()}},true);
addEventListener('keydown',e=>{if(D.on&&e.key==='Escape'){e.stopPropagation();e.preventDefault();put(null)}},true);
// вещи переехали: каждая плавно едет со старого места на новое; from — откуда отпустили (по ключу)
D.flip=(sel,key,act,from)=>{const at=()=>{const m={};document.querySelectorAll(sel).forEach(x=>m[x.dataset[key]]=x);return m},a=at(),r={};for(const k in a)r[k]=a[k].getBoundingClientRect();Object.assign(r,from);act();if(calm())return;const b=at();
  for(const k in b){const p=r[k],q=b[k].getBoundingClientRect();if(!p||!b[k].animate)continue;const x=p.left-q.left,y=p.top-q.top;if(Math.abs(x)+Math.abs(y)<1)continue;const f=from&&from[k];
    b[k].animate(f?[{transform:`translate(${x}px,${y}px) scale(1.06)`,zIndex:3},{transform:`translate(${-x*.03}px,${Math.min(5,Math.abs(y)*.05)}px) scale(.985)`,offset:.62,zIndex:3},{transform:'translate(0,-2px) scale(1.01)',offset:.82},{transform:'none'}]:[{transform:`translate(${x}px,${y}px)`},{transform:'none'}],{duration:f?380:300,easing:'cubic-bezier(.3,.7,.3,1)'})}};
window.KabDrag=D})();

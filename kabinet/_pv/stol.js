// Рабочий стол: общая картинка со всеми предметами, подвижные вещи кусками и живой текст в перспективе.
// Экран «Сегодня» (p телефон, w широкий), стол ученика (sp, sw), вход (e учитель, u ученик). Кадры и матрицы — stol/geo.js, картинки — stol/<вид>-<l|d>.webp и <вид>s-<l|d>.webp.
(function(){'use strict';
const R=document.documentElement,mm=q=>typeof matchMedia==='function'&&matchMedia(q).matches,base=(document.currentScript&&document.currentScript.src||'').replace(/stol\.js.*$/,'stol/');
const K={
T:v=>window.STOL[v],
wide:()=>mm('(min-width:960px) and (min-aspect-ratio:5/4)'),
calm:()=>mm('(prefers-reduced-motion: reduce)'),
dark:()=>{const t=R&&R.dataset&&R.dataset.theme;return t?t==='dark':mm('(prefers-color-scheme: dark)')},
on3:(m,w,h)=>`width:${w}px;height:${h}px;transform:matrix3d(${m})`,
hit:b=>`left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px`,
// поверхность предмета: класс и место
sf:(T,k,c='')=>`class="sf ${c}" style="${K.on3(T.s[k],...T.z[k])}"`,
spr:(T,q,x=0,y=0)=>`<span class="im" style="left:${q.f[0]-x}px;top:${q.f[1]-y}px;width:${q.f[2]}px;height:${q.f[3]}px;background-size:${T.a[0]}px ${T.a[1]}px;background-position:0 ${-q.y}px"></span>`,
// подвижная вещь: кнопка по рамке картинки, подпись лежит на самой вещи
thing(T,k,cls,at,txt,fs=''){const q=T.q[k],c=at?'button':'div';return `<${c} class="${cls}" ${at} style="${K.hit(q.f)}">${K.spr(T,q,q.f[0],q.f[1])}<span class="on" style="${K.on3(q.m,...q.z)};left:${-q.f[0]}px;top:${-q.f[1]}px;${fs}">${txt}</span></${c}>`},
lamp(T){const d=K.dark();return `<button class="lmp" data-lamp aria-pressed="${d}" aria-label="Лампа: ${d?'включить светлую тему':'включить тёмную тему'}" style="${K.hit(T.box.lamp)}"><svg viewBox="0 0 24 24" aria-hidden="true">${d?'<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>':'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor"/>'}</svg></button>`},
// циферблат; t — минута суток, к которой идёт отсчёт: тёмная метка у обода и серый сектор
dial(t){const n=new Date(),m=n.getHours()*60+n.getMinutes(),pt=(a,r)=>[(75+r*Math.sin(a*Math.PI/360)).toFixed(1),(75-r*Math.cos(a*Math.PI/360)).toFixed(1)],left=t-m;let s='';
  if(t!=null){if(left>0&&left<720)s+=`<path d="M75 75L${pt(m,48)}A48 48 0 ${left>360?1:0} 1 ${pt(t,48)}Z" fill="#18181A" opacity=".16"/>`;const[x,y]=pt(t,42);s+=`<circle cx="${x}" cy="${y}" r="6.5" fill="#18181A" stroke="#F4F3F0" stroke-width="2"/>`}
  const H=(a,d,w)=>`<path d="${d}" stroke-width="${w}" transform="rotate(${a} 75 75)"/>`,A=m/2,B=m%60*6,hh='M75 82V43',mm='M75 84V29';   // под стрелками тень на циферблате
  return `${s}<g stroke="#18181A" stroke-linecap="round"><g opacity=".2" transform="translate(2.5 4)">${H(A,hh,6.5)}${H(B,mm,4.5)}</g>${H(A,hh,6.5)}${H(B,mm,4.5)}</g><path class="sec" style="transform-origin:75px 75px;animation-delay:-${n.getSeconds()}s" d="M75 88V28" stroke="#8C877C" stroke-width="1.6"/><circle cx="75" cy="75" r="5" fill="#18181A"/>`},
clock:(T,t)=>`<div ${K.sf(T,'dial','dl')}><svg viewBox="0 0 150 150" class="dial" aria-hidden="true">${K.dial(t)}</svg></div>${K.spr(T,T.glass)}`,
page(d){const D=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'],M=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];return `<span>${D[d.getDay()]}</span><b>${d.getDate()}</b><span>${M[d.getMonth()]}</span>`},
html:(v,inner,label,cls='')=>{const T=K.T(v);return `<section class="dsk ${v} ${cls}" data-v="${v}" aria-label="${label}"><div class="stg" style="width:${T.w}px;height:${T.h}px"><div class="bas" style="${K.hit(T.img)}"></div>${inner}</div></section>`},
// картинки вида: обещание выполняется, когда обе можно показать
pics:{},
pic(v,dark){const k=v+(dark?'d':'l');return K.pics[k]||(K.pics[k]=Promise.all(['','s'].map(n=>{const i=new Image();i.src=base+v+n+'-'+(dark?'d':'l')+'.webp';return i.decode()})).then(()=>{K.pics[k].ok=1}))},
show(e){if(!e||typeof Image==='undefined')return;const v=e.dataset.v,n=v+K.dark();e.style.setProperty('--bas',`url(${base}${v}-${K.dark()?'d':'l'}.webp)`);e.style.setProperty('--spr',`url(${base}${v}s-${K.dark()?'d':'l'}.webp)`);
  const p=K.pic(v,K.dark());if(p.ok)return;e.classList.add('wait');const t=setTimeout(()=>e.classList.replace('wait','raw'),4000);p.then(()=>{clearTimeout(t);e.classList.remove('wait','raw')},()=>{clearTimeout(t);e.classList.replace('wait','raw')})},
// стол целиком на экране: единица макета = u точек
fit(e){if(!e||!e.clientWidth||K.near.el)return;const T=K.T(e.dataset.v),w=e.clientWidth;e.style.height='';
  const h=e.clientHeight;let u=Math.min(w/T.w,Math.max(.84,h/T.h));e.style.height=Math.max(h,T.h*u)+'px';
  if(T.w<T.h&&T.img[2]>1000)u=Math.max(u,Math.min(w/(T.img[2]*.88),h/570));   // вход на широком экране: картинка до краёв, низ стола можно срезать
  const oy=Math.max(0,(h-T.h*u)*.45);K.v=[u,(w-T.w*u)/2,oy];e.firstElementChild.style.transform=`translate(${K.v[1]}px,${oy}px) scale(${u})`},
// свет меняется, когда картинка для него уже пришла
light(v,f){let n=0;const go=()=>{if(!n++)document.startViewTransition&&!K.calm()?document.startViewTransition(f):f()};setTimeout(go,2000);K.pic(v,!K.dark()).then(go,go)},
// лист, на котором пишут, подъезжает к глазам и ложится ровно, потом возвращается на место
near:{el:null,m:'',t:0,id:''},
come(ta){const N=K.near,el=ta.parentNode,D=ta.closest('.dsk');if(!D||N.el===el||!K.v)return;const[u,ox,oy]=K.v,r=D.getBoundingClientRect(),vv=window.visualViewport,W=r.width,H=(vv?vv.height:innerHeight),w=el.offsetWidth,h=el.offsetHeight,wide=D.dataset.v==='w',b=el.getBoundingClientRect();
  const z=Math.min((W-32)/w,(H-120)*(wide?.5:.62)/h,wide?2.6:2.2),x=wide?Math.min(W-w*z-24,Math.max(24,b.left-r.left+b.width/2-w*z/2)):(W-w*z)/2,y=(wide?Math.max(24,b.top+b.height/2-h*z/2):64)-r.top;
  N.el=el;N.id=ta.id;N.m=`matrix3d(${z/u},0,0,0,0,${z/u},0,0,0,0,1,0,${(x-ox)/u},${(y-oy)/u},0,1)`;N.own=el.style.transform;el.style.transform=N.m;el.classList.add('near');D.classList.add('wr')},
gone(){const N=K.near,el=N.el;if(!el)return;el.style.transform=N.own;el.classList.remove('near');N.el=null;N.t=Date.now();const D=el.closest('.dsk');if(D)D.classList.remove('wr')},
// стол перерисовали, пока лист ехал обратно, — доезжает уже новый
land(){const N=K.near,a=Date.now()-N.t,e=a<300&&document.getElementById(N.id),p=e&&e.parentNode;if(p&&p.animate&&!K.calm()){const k=p.animate([{transform:N.m,background:'var(--pp)'},{transform:p.style.transform,background:'transparent'}],{duration:320,easing:'cubic-bezier(.3,.7,.2,1)'});k.currentTime=a}}};
const N=K.near;
document.addEventListener('pointerdown',()=>{N.dn=1});for(const k of['pointerup','pointercancel'])document.addEventListener(k,()=>{N.dn=0;if(N.w){const t=N.w;N.w=null;if(document.activeElement===t)K.come(t)}});
document.addEventListener('focusin',e=>{const t=e.target;if(!t.closest||!t.closest('.pap')||t.tagName!=='TEXTAREA')return;N.dn?N.w=t:K.come(t)});
document.addEventListener('focusout',e=>{if(N.el&&N.el.contains(e.target))K.gone()});
window.KabDesk=K})();

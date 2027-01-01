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
sf:(T,k,c='')=>`class="sf ${c}" data-s="${k}" style="${K.on3(T.s[k],...T.z[k])}"`,
spr:(T,q,x=0,y=0)=>`<span class="im" style="left:${q.f[0]-x}px;top:${q.f[1]-y}px;width:${q.f[2]}px;height:${q.f[3]}px;background-size:${T.a[0]}px ${T.a[1]}px;background-position:0 ${-q.y}px"></span>`,
// подвижная вещь: кнопка по рамке картинки, подпись лежит на самой вещи
thing(T,k,cls,at,txt,fs=''){const q=T.q[k],c=at?'button':'div';return `<${c} class="${cls}" data-s="${k}" ${at} style="${K.hit(q.f)}">${K.spr(T,q,q.f[0],q.f[1])}<span class="on" style="${K.on3(q.m,...q.z)};left:${-q.f[0]}px;top:${-q.f[1]}px;${fs}">${txt}</span></${c}>`},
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
  // vy — полоса макета [верх, высота], где лежат все предметы: на ноутбуке она целиком входит в экран
  const h=e.clientHeight,[y0,H]=T.vy||[0,T.h];let u=Math.min(w/T.w,Math.max(T.vy?.74:.84,h/H));e.style.height=Math.max(h,H*u)+'px';
  if(T.w<T.h&&T.img[2]>1000)u=Math.max(u,Math.min(w/(T.img[2]*.88),h/570));   // вход на широком экране: картинка до краёв, низ стола можно срезать
  const oy=Math.max(0,(h-H*u)*.45)-y0*u;K.v=[u,(w-T.w*u)/2,oy];e.firstElementChild.style.transform=`translate(${K.v[1]}px,${oy}px) scale(${u})`},
// свет меняется, когда картинка для него уже пришла
light(v,f){let n=0;const go=()=>{if(!n++)document.startViewTransition&&!K.calm()?document.startViewTransition(f):f()};setTimeout(go,2000);K.pic(v,!K.dark()).then(go,go)},
// камера подъезжает к вещи: стол выпрямляется под ней, а раскрытая страница проступает ровно на том же месте
ap:(m,x,y)=>{const w=m[3]*x+m[7]*y+m[15];return[(m[0]*x+m[4]*y+m[12])/w,(m[1]*x+m[5]*y+m[13])/w]},
h3(q){const[a,b,c,d]=q,x1=b[0]-c[0],y1=b[1]-c[1],x2=d[0]-c[0],y2=d[1]-c[1],sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],D=x1*y2-x2*y1,g=(sx*y2-x2*sy)/D,k=(x1*sy-sx*y1)/D;return[b[0]-a[0]+g*b[0],d[0]-a[0]+k*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+k*d[1],a[1],g,k,1]},
mul:(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return o},
inv(m){const[a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,D=a*A+b*B+c*C;return[A,c*h-b*i,b*f-c*e,B,a*i-c*g,c*d-a*f,C,b*g-a*h,a*e-b*d].map(x=>x/D)},
m4:h=>{const n=h.map(x=>(x/h[8]).toPrecision(9));return`matrix3d(${n[0]},${n[3]},0,${n[6]},${n[1]},${n[4]},0,${n[7]},0,0,1,0,${n[2]},${n[5]},0,1)`},
// где вещь лежит на столе: углы в единицах макета
quad:(T,k)=>{if(k[0]==='@'){const[x,y,w,h]=T.box[k.slice(1)];return[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}if(!T.s[k]){const q=T.q[k],[w,h]=q.z;return[[0,0],[w,0],[w,h],[0,h]].map(p=>K.ap(q.m,...p))}const[w,h]=T.z[k];return[[0,0],[w,0],[w,h],[0,h]].map(p=>K.ap(T.s[k],...p))},
// Правило входа: камера едет туда, где коснулись, и вещь поднимается оттуда же; обратно — на то же место.
// tap — последнее касание стола: k — тронутая поверхность (@имя — рамка из T.box), at — что на ней было (data-at). Пока вещь раскрыта, не меняется
tap:null,
touch(e){const t=e.target,D=t&&t.closest&&t.closest('.dsk'),el=D&&t.closest('button,a');if(document.querySelector('.dsk.op'))return;K.tap=null;if(!el)return;
  const s=el.closest('[data-s]'),B=K.T(D.dataset.v).box,x=el.offsetLeft+el.offsetWidth/2,y=el.offsetTop+el.offsetHeight/2,b=!s&&Object.keys(B).find(k=>Math.hypot(B[k][0]+B[k][2]/2-x,B[k][1]+B[k][3]/2-y)<4);
  if(s||b)K.tap={k:s?s.dataset.s:'@'+b,at:el.dataset.at||''}},
// какая страница раскрыта на телефоне: та, которой коснулись
side:()=>!K.wide()&&K.tap&&K.tap.k==='ja'?'l':'r',
// откуда поднимается вещь k: тронутая поверхность, если она есть на столе; вещи с крышкой — всегда сами
org(e,k){const T=K.T(e.dataset.v),t=K.tap&&K.tap.k,has=q=>!!e.querySelector(`[data-s="${q}"]`);if(!K.LIFT[k]&&t&&(t[0]==='@'?T.box[t.slice(1)]:(T.s[t]||T.q[t])&&has(t)))return t;return k==='stack'?has('stack')?k:'slip':k==='les'?'go':k},
// четыре угла этого места. Журнал: на широком экране разворот, на телефоне одна страница
aim(e,k){const T=K.T(e.dataset.v),t=K.org(e,k);if(k==='jou'&&/^j/.test(t)){const W=T.w>T.h,a=W?'ja':K.side()==='l'?'ja':'jb',b=W?'jb':a,[w,h]=T.z[a],z=T.z[b];return[K.ap(T.s[a],0,0),K.ap(T.s[b],z[0],0),K.ap(T.s[b],...z),K.ap(T.s[a],0,h)]}return K.quad(T,K.LIFT[k]?K.LIFT[k].c:T.s[t]||T.q[t]||t[0]==='@'?t:'jb')},
// Переход стол ⇄ вещь — одно движение. Со стола поднимается сама вещь: её верх вырезан из той же картинки (крышка .cv), поэтому в первом кадре она лежит точно там, где лежала;
// камера подъезжает, крышка откидывается на корешке, под ней уже настоящие страницы. Обратно — тот же путь. Любой миг можно повернуть назад, касание доигрывает сразу.
LIFT:{tb:{c:'tbc',t:'.tbk'},plan:{c:'plc',t:'.pln'},zad:{c:'zad',t:'.zdn',in:1}},
run:null,
ease(x){const s=x*x*(3-2*x);return 1-Math.pow(1-s,1.9)},
// место взятой вещи на столе: голая столешница (кадр без неё), пока вещь в руках
gap(e,k,on){const T=K.T(e.dataset.v),Q=K.LIFT[k],f=(T.no||{})[k],t=Q&&e.querySelector(Q.t),g=e.querySelector('.gap');if(g)g.remove();if(t)t.style.visibility=on?'hidden':'';if(!on||!f)return;
  const n=document.createElement('div');n.className='gap';n.style.cssText=K.hit(f)+`;background-image:url(${base}${e.dataset.v}-no-${k}-${K.dark()?'d':'l'}.webp)`;const b=e.querySelector('.bas');b.parentNode.insertBefore(n,b.nextSibling)},
// onopen — страница может прокрутить раскрываемую вещь к тронутому; вернёт кнопку, которую нажать, когда вещь раскрыта
onopen:null,
// o — раскрытая вещь, её страница (.obk) встаёт на место вещи k; back — обратный путь; возвращает пульт с onfinish
dive(e,o,k,back,quick){const x=!back&&!quick&&K.onopen&&K.onopen(o,k),A=K.move(e,o,k,back,quick);if(x)x.click();return A},
move(e,o,k,back,quick){if(!e||!e.clientWidth||!K.v)return null;const st=e.firstElementChild,T=K.T(e.dataset.v),b=o.querySelector('.obk'),D=e.getBoundingClientRect(),[u,ox,oy]=K.v,own=`translate(${ox}px,${oy}px) scale(${u})`;if(b.classList.contains('pls'))return K.deal(e,o,back,quick);
  let p0=null;if(K.run){const R=K.run;if(R.o===o&&R.k===k&&R.back!==!!back)p0=1-R.at();R.stop()}
  const Q=T.s[(K.LIFT[k]||{}).c]&&K.LIFT[k],J=k==='jou',jou=J&&/^j/.test(K.org(e,k)),far=jou?1:.34,ow=o.offsetWidth,bx=[b.offsetLeft,b.offsetTop],m=b.querySelector('.bk:not(.l)'),s=K.aim(e,k);
  // куда встаёт вещь, в точках экрана: крышка ложится на правую (или единственную) страницу вместе с её краем
  const p=J?T.w>T.h?[54,24,54,46]:K.side()==='l'?[36,12,0,32]:[0,12,36,32]:[14,14,14,14],r=Q?[bx[0]+m.offsetLeft+(Q.in?10:m.classList.contains('r')?0:10),bx[1]+m.offsetTop+(Q.in?16:m.classList.contains('r')?2:12),m.offsetWidth-(Q.in?24:m.classList.contains('r')?17:20),m.offsetHeight-(Q.in?28:m.classList.contains('r')?16:24)]:[bx[0]+p[0],bx[1]+p[1],b.offsetWidth-p[0]-p[2],b.offsetHeight-p[1]-p[3]],
    R4=([x,y,w,h])=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],q1=R4(r),q0=s.map(a=>[a[0]*u+ox+D.left,a[1]*u+oy+D.top]),si=K.inv(K.h3(s)),oi=K.inv(K.h3(q1)),
    lerp=(t,dx,dy)=>K.h3(q0.map((a,i)=>[a[0]+(q1[i][0]-a[0])*t-dx,a[1]+(q1[i][1]-a[1])*t-dy])),desk=t=>K.m4(K.mul(lerp(t,D.left,D.top),si)),item=t=>K.m4(K.mul(lerp(t,0,0),oi));
  e.classList.toggle('op',!back);st.style.transform=back?own:desk(far);
  if(quick||K.calm()||!st.animate){if(Q)K.gap(e,k,!back);return null}
  const ms=(back?520:640)*(jou||!Q?.82:1),N=26,zs=[...Array(N+1)].map((_,i)=>i/N),A=[],add=(x,f)=>{const a=x.animate((back?zs.slice().reverse():zs).map(f),{duration:ms,easing:'linear',fill:'both'});A.push(a);return a},cl=x=>Math.min(1,Math.max(0,x)),land=Q?.74:1;
  o.style.transformOrigin='0 0';let cv=null,sh=null;
  if(Q){cv=document.createElement('div');cv.className='cv';cv.setAttribute('aria-hidden','true');cv.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`;const t=e.querySelector(Q.t);
    cv.innerHTML=`<div class="cvi" style="transform:${K.m4(K.mul(K.h3(R4([0,0,r[2],r[3]])),si))}"><div class="bas" style="${K.hit(T.img)};background-image:${getComputedStyle(e).getPropertyValue('--bas')}"></div></div>`;if(t){const c=t.cloneNode(true);c.removeAttribute('id');c.style.visibility='';cv.firstChild.appendChild(c)}K.gap(e,k,true);
    sh=document.createElement('div');sh.className='cvs';sh.style.cssText=cv.style.cssText;o.prepend(sh);o.appendChild(cv)}
  const main=add(o,z=>{const v=K.ease(cl(z/land));return{transform:item(v),opacity:Q?1:cl((z-.03)/.15)}});if(jou)e.querySelectorAll('.jp').forEach(x=>add(x,z=>({opacity:1-cl(z/.1)})));add(st,z=>({transform:desk(K.ease(cl(z/land))*far)}));
  if(Q){const wide=b.querySelector('.bk.l'),an=z=>{const x=cl((z-.36)/.64);return(1-Math.cos(Math.PI*x))/2*(wide?180:112)};
    add(cv,z=>({transform:`perspective(${Math.round(ow*3+900)}px) rotateY(${-an(z)}deg)`}));add(sh,z=>({opacity:cl(z*3)*.9}));
    if(wide){wide.style.transformOrigin='100% 50%';wide.style.backfaceVisibility='hidden';add(wide,z=>({transform:`perspective(${Math.round(ow*3+900)}px) rotateY(${180-an(z)}deg)`}))}}
  o.querySelectorAll('.otop,.oqs,.kdv,.clp,.ktn,.pickbar').forEach(x=>add(x,z=>{const y=cl((z-.62)/.38);return{opacity:y,translate:`0 ${((1-y)*(x.matches('.otop')?10:-10)).toFixed(1)}px`}}));
  return K.play(o,k,back,A,main,ms,p0,()=>{if(cv)cv.remove();if(sh)sh.remove();if(back&&Q)K.gap(e,k,false);const w=b.querySelector('.bk.l');if(w)w.style.transformOrigin=w.style.backfaceVisibility=''})},
// пульт идущего движения: at — сколько пройдено, stop — убрать, end — доиграть сразу
play(o,k,back,A,main,ms,p0,clean){const h={onfinish:null};let over=0;const R=K.run={o,k,back:!!back,at:()=>(main.currentTime||0)/ms,stop(){if(over)return;over=1;A.forEach(a=>{a.onfinish=null;a.cancel()});clean();if(K.run===R)K.run=null},end(){A.forEach(a=>a.finish())}};
  main.onfinish=()=>{R.stop();if(h.onfinish)h.onfinish()};if(p0)A.forEach(a=>{a.currentTime=p0*ms});if(window.DIVE_AT!=null)A.forEach(a=>{a.pause();a.currentTime=window.DIVE_AT*ms});return h},
// стопка тетрадей раскладывается по столу: камера опускается к ней, тетради разлетаются по своим местам
deal(e,o,back,quick){const st=e.firstElementChild,T=K.T(e.dataset.v),[u,ox,oy]=K.v,own=`translate(${ox}px,${oy}px) scale(${u})`,s4=K.quad(T,K.org(e,'stack')),D=e.getBoundingClientRect(),c=[s4.reduce((a,p)=>a+p[0]/4,0)*u+ox,s4.reduce((a,p)=>a+p[1]/4,0)*u+oy],W=e.clientWidth,H=innerHeight;let p0=null;if(K.run){if(K.run.o===o&&K.run.back!==!!back)p0=1-K.run.at();K.run.stop()}
  const zm=z=>{const v=K.ease(z),k=1+.9*v;return`translate(${ox*k+(1-k)*c[0]+(W/2-c[0])*.55*v}px,${oy*k+(1-k)*c[1]+(H/2-c[1])*.55*v}px) scale(${u*k})`};e.classList.toggle('op',!back);st.style.transform=back?own:zm(1);if(quick||K.calm()||!st.animate)return null;
  const ms=back?460:620,N=18,zs=[...Array(N+1)].map((_,i)=>i/N),A=[],add=(x,g)=>{const a=x.animate((back?zs.slice().reverse():zs).map(g),{duration:ms,easing:'linear',fill:'both'});A.push(a);return a},cl=x=>Math.min(1,Math.max(0,x)),main=add(st,z=>({transform:zm(z)})),n=[...o.querySelectorAll('[data-nb]')];
  n.forEach((x,i)=>{const r=x.getBoundingClientRect(),dx=c[0]+D.left-r.left-r.width/2,dy=c[1]+D.top-r.top-r.height/2,d=i/Math.max(1,n.length)*.34,a=(i*37%17-8);add(x,z=>{const v=K.ease(cl((z-d)/.66)),w=1-v;return{transform:`translate(${(dx*w).toFixed(1)}px,${(dy*w-Math.sin(Math.PI*v)*26).toFixed(1)}px) rotate(${(a*w).toFixed(1)}deg) scale(${(1-.25*w).toFixed(3)})`,opacity:cl((z-d)*9)}})});
  o.querySelectorAll('.otop,.plz>h3,.plf').forEach(x=>add(x,z=>({opacity:cl((z-.45)/.4)})));o.querySelectorAll('.dsb').forEach(x=>add(x,z=>({opacity:K.ease(cl(z/.62)),scale:String(1.18-.18*K.ease(z))})));o.querySelectorAll('.plz').forEach(x=>add(x,z=>({backgroundColor:`rgb(24 14 6/${(.5*cl((z-.3)/.45)).toFixed(3)})`,boxShadow:`inset 0 1px 5px rgb(10 5 1/${(.45*cl((z-.3)/.45)).toFixed(3)})`})));o.querySelectorAll('.plh').forEach(x=>add(x,z=>({opacity:cl((z-.15)/.5)})));
  return K.play(o,'stack',back,A,main,ms,p0,()=>{})},
// лист, на котором пишут, подъезжает к глазам и ложится ровно, потом возвращается на место
near:{el:null,m:'',t:0,id:''},
come(ta){const N=K.near,el=ta.parentNode,D=ta.closest('.dsk');if(!D||N.el===el||!K.v)return;const[u,ox,oy]=K.v,r=D.getBoundingClientRect(),vv=window.visualViewport,W=r.width,H=(vv?vv.height:innerHeight),w=el.offsetWidth,h=el.offsetHeight,wide=D.dataset.v==='w',b=el.getBoundingClientRect();
  const z=Math.min((W-32)/w,(H-120)*(wide?.5:.62)/h,wide?2.6:2.2),x=wide?Math.min(W-w*z-24,Math.max(24,b.left-r.left+b.width/2-w*z/2)):(W-w*z)/2,y=(wide?Math.max(24,b.top+b.height/2-h*z/2):64)-r.top;
  N.el=el;N.id=ta.id;N.m=`matrix3d(${z/u},0,0,0,0,${z/u},0,0,0,0,1,0,${(x-ox)/u},${(y-oy)/u},0,1)`;N.own=el.style.transform;el.style.transform=N.m;el.classList.add('near');D.classList.add('wr')},
gone(){const N=K.near,el=N.el;if(!el)return;el.style.transform=N.own;el.classList.remove('near');N.el=null;N.t=Date.now();const D=el.closest('.dsk');if(D)D.classList.remove('wr')},
// стол перерисовали, пока лист ехал обратно, — доезжает уже новый
land(){const N=K.near,a=Date.now()-N.t,e=a<300&&document.getElementById(N.id),p=e&&e.parentNode;if(p&&p.animate&&!K.calm()){const k=p.animate([{transform:N.m,background:'var(--pp)'},{transform:p.style.transform,background:'transparent'}],{duration:320,easing:'cubic-bezier(.3,.7,.2,1)'});k.currentTime=a}}};
const N=K.near;
document.addEventListener('click',K.touch,true);
document.addEventListener('pointerdown',()=>{N.dn=1});for(const k of['pointerup','pointercancel'])document.addEventListener(k,()=>{N.dn=0;if(N.w){const t=N.w;N.w=null;if(document.activeElement===t)K.come(t)}});
document.addEventListener('focusin',e=>{const t=e.target;if(!t.closest||!t.closest('.pap')||t.tagName!=='TEXTAREA')return;N.dn?N.w=t:K.come(t)});
document.addEventListener('focusout',e=>{if(N.el&&N.el.contains(e.target))K.gone()});
document.addEventListener('pointerdown',()=>{if(K.run&&window.DIVE_AT==null)K.run.end()},true);
window.KabDesk=K})();

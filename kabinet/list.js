// Листание: лист бумаги отгибается за угол, видна его изнанка, под ним уже лежит следующая страница.
// KabLeaf.turn({host, r, A, B, stat, sr, dir, single}) — r: место страницы в host, A: то, что было видно на листе, B: что на обороте (нет — чистая бумага),
// stat: неподвижная старая страница рядом (sr — её место). Возвращает пульт {to(x,y) вести за пальцем, end(ok), fin()}. Касание во время листания завершает его сразу.
(function(){'use strict';
const calm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=null;
const cutp=(P,M,n,k)=>{const o=[],f=p=>((p[0]-M[0])*n[0]+(p[1]-M[1])*n[1])*k;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],u=f(a),v=f(b);if(u<=0)o.push(a);if(u<0&&v>0||u>0&&v<0){const t=u/(u-v);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return o};
const poly=P=>P.length<3?'polygon(0 0,0 0,0 0)':'polygon('+P.map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join(',')+')',F=x=>x.toFixed(4);
function el(c,x,y,w,h,p){const e=document.createElement('div');e.className=c;e.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;p.appendChild(e);return e}
function turn(o){
  if(cur)cur.fin();if(calm()||!o.host||!o.r.w||typeof requestAnimationFrame!=='function'){if(o.done)o.done();return null}
  const{x,y,w,h}=o.r,back=o.single&&(o.left?o.dir>0:o.dir<0),s=o.single?o.left?-1:1:o.dir,sp=s>0?0:w,box=el('lf',0,0,o.host.offsetWidth,o.host.offsetHeight,o.host);box.setAttribute('aria-hidden','true');box.inert=true;
  if(o.stat){const q=o.sr||o.r,e=el('lfp',q.x,q.y,q.w,q.h,box);e.appendChild(o.stat)}
  const un=el('lfc',x,y,w,h,box),us=el('lfs u',0,0,90,h*3,un),A=el('lfp',x,y,w,h,box),cs=el('lfc',o.single?o.left?x:x-8:Math.min(x,o.sr?o.sr.x:x),y,o.single?w+8:w+(o.sr?o.sr.w:0)+2,h,box),t1=el('lfs t',0,0,26,10,cs),t2=el('lfs t',0,0,26,10,cs),B=el('lfp bk_',x,y,w,h,box);A.appendChild(o.A);if(o.B)B.appendChild(o.B);else B.classList.add('bl');const bs=el('lfs b',0,0,130,h*3,B);
  const R=[[0,0],[w,0],[w,h],[0,h]],C=[s>0?w:0,h];let P=C.slice(),raf=0,over=0;
  // P — куда ушёл угол. Бумага не рвётся: до корешка не дальше ширины листа
  function put(px,py){let dx=px-sp,dy=py-h,d=Math.hypot(dx,dy);if(d>w){dx*=w/d;dy*=w/d}const D=Math.hypot(w,h);let ex=sp+dx,ey=h+dy;const q=Math.hypot(ex-sp,ey);if(q>D){ex=sp+(ex-sp)*D/q;ey*=D/q}P=[ex,ey];
    const L=Math.hypot(C[0]-ex,C[1]-ey);if(L<1.5){A.style.clipPath='none';B.style.visibility=us.style.visibility=cs.style.visibility='hidden';return}B.style.visibility=us.style.visibility=cs.style.visibility='';
    const n=[(C[0]-ex)/L,(C[1]-ey)/L],M=[(C[0]+ex)/2,(C[1]+ey)/2],k=2*(M[0]*n[0]+M[1]*n[1]),a=1-2*n[0]*n[0],b=-2*n[0]*n[1],e=1-2*n[1]*n[1];
    A.style.clipPath=poly(cutp(R,M,n,1));B.style.transform=`matrix(${F(-a)},${F(-b)},${F(b)},${F(e)},${F(a*w+k*n[0])},${F(b*w+k*n[1])})`;B.style.clipPath=poly(cutp(R,M,n,-1).map(p=>[w-p[0],p[1]]));
    const at=(z,m,v,ox,oy)=>{z.style.transform=`translate(${F(m[0]-ox)}px,${F(m[1]-oy)}px) rotate(${F(Math.atan2(v[1],v[0]))}rad) translate(0,${-h*1.5}px)`},up=Math.min(1,L/(w*.5),(2*w-Math.abs(C[0]-ex))/(w*.35)+.15);
    at(bs,[w-M[0],M[1]],[-n[0],n[1]],0,0);at(us,M,n,0,0);us.style.opacity=up;cs.style.opacity=up;
    // тень падает от двух свободных краёв листа
    const gone=cutp(R,M,n,-1),q0=gone.map(p=>{const z=2*((p[0]-M[0])*n[0]+(p[1]-M[1])*n[1]);return[p[0]-z*n[0],p[1]-z*n[1]]}),i=q0.reduce((m,p,j)=>Math.hypot(p[0]-ex,p[1]-ey)<Math.hypot(q0[m][0]-ex,q0[m][1]-ey)?j:m,0),ox=(o.single?o.left?x:x-8:Math.min(x,o.sr?o.sr.x:x))-x;
    [[t1,q0[(i+1)%q0.length]],[t2,q0[(i+q0.length-1)%q0.length]]].forEach(([z,e])=>{let d=[e[0]-ex,e[1]-ey],l=Math.hypot(...d)||1,g=[d[1]/l,-d[0]/l],p=[ex,ey];if((M[0]-ex)*g[0]+(M[1]-ey)*g[1]>0){g=[-g[0],-g[1]];p=e}z.style.height=l+'px';const a=Math.atan2(g[1],g[0]),v=[-Math.sin(a),Math.cos(a)],w0=(d[0]*v[0]+d[1]*v[1])>0?[ex,ey]:e;z.style.transform=`translate(${F(w0[0]-ox)}px,${F(w0[1])}px) rotate(${F(a)}rad)`})}
  const arc=t=>[sp+s*w*Math.cos(Math.PI*t),h-Math.sin(Math.PI*t)*Math.min(w*.3,h*.24)];
  const T={fin(){if(over)return;over=1;cancelAnimationFrame(raf);box.remove();if(cur===T)cur=null;if(o.done)o.done(T.ok!==false)},
    to(px,py){if(over)return;cancelAnimationFrame(raf);put(px-x,Math.min(h,py-y))},
    // доиграть: ok — страница перевёрнута, иначе лист возвращается
    end(ok){if(over)return;T.ok=ok;const q=back?!ok:ok,p0=P.slice(),p1=q?[sp-s*w,h]:C.slice(),t0=performance.now(),ms=Math.max(160,420*Math.min(1,Math.abs(p1[0]-p0[0])/(w*1.4))),lift=Math.min(w*.16,h*.14);
      const f=now=>{const t=Math.min(1,(now-t0)/ms),v=1-Math.pow(1-t,2.4);put(p0[0]+(p1[0]-p0[0])*v,p0[1]+(p1[1]-p0[1])*v-Math.sin(Math.PI*v)*lift);if(t<1)raf=requestAnimationFrame(f);else T.fin()};raf=requestAnimationFrame(f)},
    play(){const ms=window.LEAF_MS||o.ms||480,t0=performance.now(),f=now=>{const t=Math.min(1,(now-t0)/ms),v=t<.5?2*t*t:1-Math.pow(2-2*t,2)/2;put(...arc(back?1-v:v));if(t<1)raf=requestAnimationFrame(f);else T.fin()};put(...arc(back?1:0));raf=requestAnimationFrame(f)}};
  T.back=back;put(...arc(back?1:0));cur=T;if(!o.hand)T.play();return T}
// left — одиночная левая страница: корешок у неё справа
// касание и сдвиг вбок: start(dir) возвращает пульт листа; края экрана оставлены системному жесту «назад»
function swipe(e,start,ok){let d=null;
  e.addEventListener('pointerdown',v=>{if(v.button||d||ok&&!ok(v))return;if(v.pointerType!=='mouse'&&(v.clientX<22||v.clientX>innerWidth-22))return;if(v.target.closest('input,textarea,select,.qo,.qs')||v.pointerType==='mouse'&&v.target.closest('.clh')&&v.target.closest('.clh').querySelector('[data-kpk]'))return;d={id:v.pointerId,x:v.clientX,y:v.clientY,t:0,lx:v.clientX,lt:v.timeStamp,v:0}});
  const mv=v=>{if(!d||v.pointerId!==d.id)return;if(window.KabDrag&&KabDrag.on){if(d.T)d.T.end(false);d=null;return}const dx=v.clientX-d.x,dy=v.clientY-d.y;if(!d.T){if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){d=null;return}if(Math.abs(dx)<12||Math.abs(dx)<Math.abs(dy)*1.4)return;d.dir=dx<0?1:-1;d.T=start(d.dir,v);if(!d.T){d=null;return}try{e.setPointerCapture(d.id)}catch(_){}getSelection&&getSelection().removeAllRanges()}
    v.preventDefault();const k=v.timeStamp-d.lt;if(k>0)d.v=(v.clientX-d.lx)/k;d.lx=v.clientX;d.lt=v.timeStamp;const r=d.T.host.getBoundingClientRect();d.T.to(v.clientX-r.left,v.clientY-r.top)},
  up=v=>{if(!d||v.pointerId!==d.id)return;const q=d;d=null;if(!q.T)return;const far=(v.clientX-q.x)*-q.dir,fl=q.v*-q.dir;q.T.end(v.type==='pointerup'&&(fl>.35||far>70&&fl>-.2));const st=c=>{c.stopPropagation();c.preventDefault()};e.addEventListener('click',st,{capture:true,once:true});setTimeout(()=>e.removeEventListener('click',st,true),60)};
  e.addEventListener('pointermove',mv,{passive:false});e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)}
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('pointerdown',()=>{if(cur)cur.fin()},true);
// раскрытая вещь перерисована, а старая страница ещё переворачивается поверх новой: snap до, over после
const pgs=o=>[...o.querySelectorAll('.obk .pg')],snap=e=>{const c=e.cloneNode(true),s=getComputedStyle(e);c.style.padding=s.padding;c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));const S=x=>[x.scrollLeft,x.scrollTop],g=e.querySelector('.jgrid'),a=S(e),b=g?S(g):null;c.back=()=>{[c.scrollLeft,c.scrollTop]=a;const q=c.querySelector('.jgrid');if(q&&b)[q.scrollLeft,q.scrollTop]=b};return c};
function leafOver(o,old,dir){const h=o.querySelector('.obk'),P=pgs(o),L={turn:window.KabLeaf.turn};if(!h||P.length!==old.length)return;const H=h.getBoundingClientRect(),R=e=>{const a=e.getBoundingClientRect();return{x:a.left-H.left,y:a.top-H.top,w:a.width,h:a.height}},two=P.length>1,left=!two&&!!P[0].closest('.bk.l'),fw=dir>0!==left,i=two&&dir>0?1:0,j=1-i,q={host:h,dir,single:!two,left,r:R(P[i]),ms:440},nu=two?snap(P[j]):fw?null:snap(P[0]);
  if(two){q.A=old[i];q.B=nu;q.stat=old[j];q.sr=R(P[j])}else if(fw)q.A=old[0];else{q.A=nu;q.stat=old[0]}if(L.turn(q))[...old,nu].forEach(x=>x&&x.back())}
// откуда взяли лист: там он и начинает подниматься
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const t=e.target&&e.target.closest&&e.target.closest('#sheet'),S=document.documentElement.style;if(t||!S)return;const k=e.detail&&e.clientX;S.setProperty('--ox',k?Math.round(e.clientX-innerWidth/2)+'px':'0px');S.setProperty('--oy',k?Math.round(e.clientY-innerHeight/2)+'px':'40px');S.setProperty('--os',k?.24:1);S.setProperty('--or',k?'-4deg':'0deg')},true);
window.KabLeaf={snap:o=>typeof getComputedStyle==='function'?pgs(o).map(snap):null,over:leafOver,turn:o=>{const T=turn(o);if(T)T.host=o.host;return T},swipe,calm}})();

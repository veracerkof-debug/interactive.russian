// Объёмная сцена на входах: маленькое рабочее место в духе шестидесятых. Без библиотек и картинок: предметы собраны из формул, свет считает WebGL2.
// Мягкие тени и полутени получаются накоплением: кадр складывается из десятков проходов с чуть разным светом (окно, небо, лампа).
// KabScene.html({v}) — строка разметки: v = 'a' стол учителя целиком, 'b' то, что на столе, крупно, 's' парта ученика.
// Сцену можно повернуть пальцем или мышью; нажатие включает и гасит лампу. Часы на столе показывают настоящее время.
// Нет WebGL2 — сцены просто нет, вход работает как обычно.
(function(){
'use strict';
const PI=Math.PI,sin=Math.sin,cos=Math.cos,max=Math.max,min=Math.min,hyp=Math.hypot;
/* --- матрицы 4×4 по столбцам --- */
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
const mul=(a,b)=>{const o=[];for(let c=0;c<4;c++)for(let r=0;r<4;r++)o.push(a[r]*b[c*4]+a[r+4]*b[c*4+1]+a[r+8]*b[c*4+2]+a[r+12]*b[c*4+3]);return o};
const at=(x,y,z)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1];
const rx=d=>{const a=d*PI/180,c=cos(a),s=sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]};
const ry=d=>{const a=d*PI/180,c=cos(a),s=sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]};
const rz=d=>{const a=d*PI/180,c=cos(a),s=sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]};
const M=(...a)=>a.reduce(mul);
const pt=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]);
const dr=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]);
const nz=v=>{const l=hyp(...v)||1;return v.map(x=>x/l)},sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* --- краски: одна бронза, остальное дерево, слоновая кость, графит --- */
const hex=h=>[1,3,5].map(i=>{const v=parseInt(h.slice(i,i+2),16)/255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});
const C={wood:'#CDB596',wood2:'#BFA585',ivory:'#EFEBE3',paper:'#F8F6F1',graph:'#2E2E31',dark:'#1D1D1F',grey:'#A9A7A2',mid:'#77757A',bronze:'#A5763F',inner:'#F3E3C6',bulb:'#FFF3DC'};
for(const k in C)C[k]=hex(C[k]);
// вид поверхности: 0 матовая, 1 полуматовая, 2 металл, 3 дерево, 4 глобус, 5 лампочка, 6 страница журнала, 7 тетрадь в линейку, 8 изнанка абажура, 9 лист из машинки
/* --- сборка сетки --- */
let V,F,L;   // вершины, грани, лампа
const vert=(m,p,n,c,k)=>{const a=pt(m,p),b=nz(dr(m,n));V.push(...a,...b,...c,k,...p);return V.length/13-1};
function grid(nu,nv,f,m,c,k){const b=V.length/13;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const [p,n]=f(i/nu,j/nv,i,j);vert(m,p,n,c,k)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i;F.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}}
// коробка со скруглёнными рёбрами; g — гнёт её (функция точки), q — делений по длинным сторонам
function box(w,h,d,r,m,c,k=0,g=0,q=1){const H=[w/2,h/2,d/2];r=min(r,...H);const K=r>1?5:3;
  const ts=a=>{const o=[],s=H[a],e=s-r;for(let i=0;i<=K;i++)o.push(-e-r*Math.tan((1-i/K)*PI/4));const n=e>.01?(g?q:1):0;for(let i=1;i<n;i++)o.push(-e+2*e*i/n);for(let i=0;i<=K;i++)o.push(e+r*Math.tan(i/K*PI/4));return o};
  const S=[ts(0),ts(1),ts(2)];
  for(let a=0;a<3;a++)for(const s of[-1,1]){const u=(a+1)%3,v=(a+2)%3;
    grid(S[u].length-1,S[v].length-1,(x,y,i,j)=>{const p=[];p[a]=s*H[a];p[u]=S[u][i];p[v]=S[v][j];
      const q0=p.map((t,l)=>max(-(H[l]-r),min(H[l]-r,t))),n=nz(sub(p,q0));let o=add(q0,n,r);
      if(!g)return[o,n];
      const t1=nz(Math.abs(n[1])<.9?X(n,[0,1,0]):X(n,[1,0,0])),t2=X(n,t1),e=.02,P=g(o),A=sub(g(add(o,t1,e)),P),B=sub(g(add(o,t2,e)),P);return[P,nz(X(A,B))]},m,c,k)}}
// ломаная [[x,y,скругление]] → точки с нормалями; справа по ходу — наружу
function prof(a){const o=[];a=a.map(p=>[p[0],p[1],p[2]||0]);const put=(p,t)=>o.push([p[0],p[1],t[1],-t[0]]);
  const dir=(p,q)=>{const x=q[0]-p[0],y=q[1]-p[1],l=hyp(x,y)||1;return[x/l,y/l,l]};
  a.forEach((p,i)=>{const A=i&&dir(a[i-1],p),B=i<a.length-1&&dir(p,a[i+1]);if(!A)return put(p,B);if(!B)return put(p,A);
    const r=p[2],cs=A[0]*B[0]+A[1]*B[1];if(!r||cs>.999){put(p,A);put(p,B);return}
    const th=Math.acos(max(-1,min(1,cs))),cut=min(r*Math.tan(th/2),A[2]*.499,B[2]*.499),R=cut/Math.tan(th/2),sg=A[0]*B[1]-A[1]*B[0]>0?1:-1;
    const s=[p[0]-A[0]*cut,p[1]-A[1]*cut],ce=[s[0]-A[1]*R*sg,s[1]+A[0]*R*sg],n=max(3,Math.ceil(th*5));
    for(let j=0;j<=n;j++){const g=th*j/n*sg,t=[A[0]*cos(g)-A[1]*sin(g),A[0]*sin(g)+A[1]*cos(g)];put([ce[0]+t[1]*R*sg,ce[1]-t[0]*R*sg],t)}});return o}
// тело вращения вокруг оси y
function lathe(a,m,c,k=0,n=40){const P=prof(a);grid(n,P.length-1,(u,v,i,j)=>{const t=i/n*2*PI,[r,y,nx,ny]=P[j];return[[r*cos(t),y,r*sin(t)],[nx*cos(t),ny,nx*sin(t)]]},m,c,k)}
const cyl=(r,h,f,m,c,k,n)=>lathe([[0,0],[r,0,f],[r,h,f],[0,h]],m,c,k,n);
const ball=(r,m,c,k,n=28)=>grid(n,n>>1,(u,v)=>{const t=u*2*PI,a=v*PI,d=[sin(a)*cos(t),cos(a),sin(a)*sin(t)];return[d.map(x=>x*r),d]},m,c,k);
// трубка по плавной кривой с круглыми концами
function tube(p,r,m,c,k=0,s=8){const q=[];for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],d=p[i+1],e=p[i+2]||d;for(let j=0;j<(p.length>2?s:1);j++){const t=j/s;q.push(b.map((_,l)=>.5*(2*b[l]+(d[l]-a[l])*t+(2*a[l]-5*b[l]+4*d[l]-e[l])*t*t+(3*b[l]-a[l]-3*d[l]+e[l])*t*t*t)))}}q.push(p[p.length-1]);
  const R=[],E=5;let u=null;q.forEach((o,i)=>{const t=nz(sub(q[min(i+1,q.length-1)],q[max(i-1,0)]));u=nz(u?sub(u,t.map(x=>x*dot(u,t))):X(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0]));const w=X(t,u),rr=typeof r==='function'?r(i/(q.length-1)):r;
    if(!i)for(let j=0;j<E;j++){const g=(1-j/E)*PI/2;R.push([add(o,t,-rr*sin(g)),u,w,t,rr*cos(g),-sin(g)])}
    R.push([o,u,w,t,rr,0]);
    if(i===q.length-1)for(let j=1;j<=E;j++){const g=j/E*PI/2;R.push([add(o,t,rr*sin(g)),u,w,t,rr*cos(g),sin(g)])}});
  grid(14,R.length-1,(x,y,i,j)=>{const [o,u,w,t,rr,s]=R[j],g=i/14*2*PI,n=add(u.map(z=>z*cos(g)),w,sin(g)),e=Math.sqrt(1-s*s);return[add(o,n,rr),add(n.map(z=>z*e),t,s)]},m,c,k)}
const leg=(a,b,r1,r2,m,c,k)=>tube([a,add(a,sub(b,a),.33),add(a,sub(b,a),.66),b],t=>r1+(r2-r1)*t,m,c,k,3);
/* --- предметы --- */
// абажур: снаружи бронза, изнутри светлая эмаль; bulb — где лампочка, axis — куда светит
function shade(out,inn,m,bulb,fov){lathe(out,m,C.bronze,2,56);lathe(inn,m,C.inner,8,56);L={p:pt(m,bulb),d:nz(dr(m,[0,-1,0])),fov,ball:[m,bulb]}}
function lampArc(m,s=1){const S=[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1];m=mul(m,S);
  lathe([[0,0],[9,0,.6],[9,1.8,.8],[2,2.6,1.6],[1.3,5]],m,C.bronze,2,48);
  tube([[0,2,0],[0,16,0],[1,29,0],[7,38,0],[16,40,0],[21,36.5,0]],.75,m,C.bronze,2);
  const h=M(m,at(21.6,35.6,0),rz(17));
  shade([[11.6,-11.5],[11.9,-11.2],[10.2,-5,5],[4.2,-.6,2.5],[2.2,1.6,.8],[0,1.9]],[[0,-1.2],[3.6,-1.4,2.5],[9.7,-5.3,5],[11.3,-11.3],[11.6,-11.5]],h,[0,-6.2,0],150)}
function lampDome(m){   // «грибок»: купол на расширенной ножке
  lathe([[0,0],[9.5,0,.5],[9.5,1,.5],[4,3.2,6],[1.9,11,8],[1.7,24]],m,C.bronze,2,56);
  const h=mul(m,at(0,22,0));
  shade([[17,0],[17.35,.25],[16.2,6.5,8],[9.5,11.4,9],[0,12.9]],[[0,12.2],[9.3,10.8,9],[15.6,6.3,8],[16.7,.2],[17,0]],h,[0,5,0],158)}
function notes(m,n,pen){const col=[C.grey,C.ivory,C.graph,C.ivory,C.mid,C.ivory,C.graph],a=[3,-5,2,7,-3,4,-2];for(let i=0;i<n;i++)box(17,.95,21,.35,M(m,at((i*7%3-1)*.4,.5+i,(i*5%3-1)*.4),ry(a[i%7])),col[(i+7-n)%7],0);
  const t=M(m,at(0,n,0),ry(a[(n-1)%7]));box(8,.12,4.2,.06,M(t,at(0,.06,-4)),C.paper,0);
  if(pen)pencil(M(t,at(1.5,.55,3.5),ry(62)),15)}
function pencil(m,l,c=C.bronze){lathe([[0,0],[.42,0,.1],[.42,l-2.2],[.12,l-.3],[0,l]],M(m,at(-l/2,0,0),rz(-90)),c,1,6)}
function cup(m){lathe([[0,0],[3.7,0,.8],[4,10],[3.6,10.1],[3.4,1],[0,1]],m,C.ivory,1,36);[[1.2,.4,8,0],[-1.4,1,-9,70],[.2,-1.6,11,200],[-.6,-.8,-6,300]].forEach(([x,z,t,r],i)=>lathe([[0,0],[.42,0],[.42,12+i],[.1,14+i],[0,14.2+i]],M(m,at(x,1.2,z),ry(r),rz(t)),[C.graph,C.grey,C.bronze,C.mid][i],1,6))}
function journal(m,w=15,d=21.5,k=6){box(2*w+1.6,.6,d+1.4,.28,M(m,at(0,.3,0)),C.graph,0);const H=.7;
  for(const s of[-1,1])box(w,2*H,d,.18,M(m,at(s*w/2,.6+H,0)),C.paper,k,p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=max(0,x)/2.6;return[p[0],-H+t*(1+1.5*e*Math.exp(1-e)-.02*x),p[2]]},18)}
function globe(m){lathe([[0,0],[7,0,.5],[7,1.2,.6],[1.6,2.4,2],[1,5.4],[0,5.4]],m,C.graph,1,40);const b=M(m,at(0,16.6,0),rz(23)),a=[];for(let i=0;i<=12;i++){const t=-PI/2-.12-i/12*(PI-.1)+PI;a.push([11.3*cos(t),11.3*sin(t),0])}
  tube(a,.5,b,C.graph,1,3);leg([0,-11.6,0],[0,11.6,0],.35,.35,b,C.graph,1);ball(10,b,C.ivory,4,44)}
function clock(m){   // будильник: две чашки, ручка, ножки; стрелки идут по-настоящему
  const f=M(m,at(0,10.4,0),rx(90));cyl(8.6,5.6,1.2,M(f,at(0,-2.8,0)),C.graph,1,52);lathe([[7,2.7],[8,2.7,.3],[8,3.3,.3],[7,3.3,.1],[6.9,2.9]],f,C.grey,2,52);lathe([[0,2.86],[7.05,2.86]].reverse().map(([r,y])=>[r,y]),f,C.paper,0,48);
  const F2=mul(m,at(0,10.4,2.95));for(let i=0;i<12;i++){const q=i%3===0;box(q?.75:.4,q?1.7:1,.14,.06,M(F2,rz(-i*30),at(0,q?5.5:5.9,0)),C.dark,0)}
  const t=new Date(),mn=t.getMinutes(),hr=t.getHours()%12+mn/60;
  box(.95,4.2,.2,.09,M(F2,at(0,0,.16),rz(-hr*30),at(0,1.6,0)),C.dark,0);box(.6,6,.2,.09,M(F2,at(0,0,.4),rz(-mn*6),at(0,2.4,0)),C.dark,0);cyl(.7,.5,.15,M(F2,at(0,0,.1),rx(90)),C.bronze,2,20);
  for(const s of[-1,1]){const b=M(m,at(s*4.9,18.3,0),rz(-s*30));lathe([[3.4,0],[3.5,.2],[3,1.9,2],[0,3]],b,C.grey,2,36);lathe([[0,.05],[3.4,0]],b,C.graph,0,36);cyl(.35,1.6,.1,M(b,at(0,-1.4,0)),C.graph,1,12);ball(.5,M(b,at(0,3,0)),C.graph,1,14);leg([s*5,3.6,0],[s*6.9,.5,.3],.75,.5,m,C.graph,1)}
  tube([[-3.2,20.6,0],[-2.6,23.4,0],[0,24.6,0],[2.6,23.4,0],[3.2,20.6,0]],.38,m,C.grey,2)}
function typewriter(m){
  box(33,4.2,31,1.9,M(m,at(0,2.9,1)),C.ivory,1);
  box(33,8.6,15,2.6,M(m,at(0,7.4,-6.6)),C.ivory,1,p=>[p[0],p[1],p[2]-(p[1]+4.3)*.16],6);
  box(27,1,13.4,.45,M(m,at(0,5,8.6),rx(10)),C.graph,0);
  for(let j=0;j<4;j++)for(let i=0;i<10;i++){const x=(i-4.5)*2.5+(j%2?.6:-.6),z=12.4-j*3,y=5.3+j*.95;cyl(.25,1.2,0,M(m,at(x,y-1,z)),C.grey,2,8);lathe([[0,0],[1.02,0,.2],[1.02,.65,.25],[0,.5]],M(m,at(x,y,z),rx(6)),C.graph,1,20)}
  box(13,.8,1.7,.38,M(m,at(0,5,15.2)),C.graph,1);
  box(12,1.1,.5,.2,M(m,at(0,8.6,.2),rx(-9)),C.bronze,2);
  box(37,2.2,7,1,M(m,at(0,12.2,-8.4)),C.grey,1);cyl(2.3,35,.3,M(m,at(-17.5,14.4,-8.4),rz(-90)),C.graph,1,32);
  for(const s of[-1,1])cyl(1.9,2.2,.5,M(m,at(s*18.9+(s<0?-1.1:-1.1),14.4,-8.4),rz(-90)),C.dark,1,28);
  tube([[-18,13,-6.4],[-20,13.6,-3.5],[-20.6,15.4,-.6],[-20.4,17,1]],.42,m,C.grey,2);
  box(21,25,.16,.07,M(m,at(0,27,-9.8)),C.paper,9,p=>{const t=(p[1]+12.5)/25;return[p[0],p[1]-t*t*1.6,p[2]-t*t*7+.5]},14);
  leg([-11,17.2,-6.6],[11,17.2,-6.6],.3,.3,m,C.grey,2)}
/* --- сцены --- */
const SC={
a(){   // стол учителя целиком
  box(134,3.6,64,1.7,at(0,74,0),C.wood,3);
  for(const x of[-1,1])for(const z of[-1,1])leg([x*53,72,z*22],[x*61,1,z*27],2.7,1.35,I(),C.wood2,3);
  box(44,15,52,1.2,at(38,64.6,2),C.ivory,0);for(let i=0;i<2;i++){box(41,6.2,1.4,.5,at(38,68.1-i*7,28.3),C.ivory,1);ball(1.05,at(38,68.1-i*7,30),C.graph,1,18)}
  lampArc(M(at(-50,75.8,-16),ry(-22)),1.25);journal(M(at(-10,75.8,6),ry(4)),16,23);
  globe(M(at(46,75.8,-12),ry(-30)));notes(M(at(37,75.8,15),ry(-12)),5,true);
  const c=M(at(-16,0,56),ry(-152));   // стул: гнутая фанера на тонких ножках
  box(43,2,41,.95,M(c,at(0,45,0)),C.graph,1,p=>[p[0],p[1]+(p[0]/21)**2*2.2+max(0,-p[2]-10)**2*.006-max(0,p[2]-13)**2*.03,p[2]],10);
  box(42,21,2,.95,M(c,at(0,72,-21),rx(-10)),C.graph,1,p=>[p[0]*(1-(p[1]/30)**2*.25),p[1],p[2]+(p[0]/21)**2*5],12);
  for(const x of[-1,1]){tube([[x*9,44,-12],[x*9,46,-19],[x*9,56,-20.5],[x*9,70,-22.5]],.95,c,C.grey,2);for(const z of[-1,1])leg([x*13,44,z*12],[x*20,.9,z*19],1.5,.9,c,C.wood2,3)}
  return{az:-30,el:24,key:[-.55,1,.5]}},
b(){   // то же место крупно: машинка, лампа, будильник, тетради
  box(104,2.6,58,1.2,at(0,1.3,0),C.wood,3);
  typewriter(M(at(-9,2.6,-1),ry(9)));lampDome(at(33,2.6,-12));clock(M(at(37,2.6,16),ry(-16)));notes(M(at(-41,2.6,8),ry(14)),5,true);
  return{az:-14,el:27,key:[-.7,1,.55]}},
s(){   // школьная парта со скамьёй
  const w=74;for(const x of[-1,1]){box(5,4.5,92,1.6,at(x*31,2.25,4),C.wood2,3);box(4.4,64,21,1.6,at(x*31,35,-21),C.wood2,3);box(4.4,38,19,1.6,at(x*31,22,33),C.wood2,3);box(4.4,37,4,1.5,M(at(x*31,57,45),rx(7)),C.wood2,3)}
  box(w,3,11,1.2,at(0,71,-33.5),C.wood,3);const t=M(at(0,67,-7.6),rx(11));box(w,3,43,1.2,t,C.graph,1);box(58,2,25,.8,at(0,55,-20),C.wood2,3);box(58,26,2,.8,at(0,54,-30),C.wood2,3);
  box(w,3,25,1.3,at(0,42.5,32),C.wood,3);box(w,11,2.6,1.2,M(at(0,71,46.9),rx(7)),C.wood,3);
  journal(M(t,at(-4,1.5,2),ry(-3)),14,20,7);pencil(M(t,at(20,2,3),ry(72)),16);
  lampArc(M(at(-27,72.5,-34),ry(-38)),1);
  const b=M(at(60,0,16),ry(64),rx(-7));box(40,29,11,2.6,M(b,at(0,14.6,0)),C.mid,0);box(41,17,3,1.4,M(b,at(0,21.5,5)),C.graph,0);for(const x of[-1,1]){box(2.6,9,1,.4,M(b,at(x*11,13.5,6.6)),C.graph,0);box(3.4,2.6,.9,.3,M(b,at(x*11,11.4,7.2)),C.bronze,2)}
  tube([[-6,29,0],[-5.4,33,0],[0,34.2,0],[5.4,33,0],[6,29,0]],.9,b,C.graph,1);
  return{az:-56,el:24,key:[-.9,1,.15]}}};
function build(v){V=[];F=[];L=null;const s=SC[v]();const n=F.length;const [m,b]=L.ball;ball(v==='b'?3.2:2.9,mul(m,at(...b)),C.bulb,5,20);
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<V.length;i+=13)for(let j=0;j<3;j++){lo[j]=min(lo[j],V[i+j]);hi[j]=max(hi[j],V[i+j])}
  const c=lo.map((x,i)=>(x+hi[i])/2);return{...s,L,v:new Float32Array(V),f:new Uint32Array(F),solid:n,c,R:hyp(...sub(hi,c)),lo,hi}}
/* --- шейдеры --- */
const H=`#version 300 es
precision highp float;precision highp sampler2DShadow;`;
const VS=H+`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 c;layout(location=3)in vec3 l;uniform mat4 VP;out vec3 P,N,Q;out vec4 K;void main(){P=p;N=n;K=c;Q=l;gl_Position=VP*vec4(p,1.);}`;
const SVS=H+`layout(location=0)in vec3 p;uniform mat4 VP;void main(){gl_Position=VP*vec4(p,1.);}`,SFS=H+`void main(){}`;
const FS=H+`in vec3 P,N,Q;in vec4 K;out vec4 o;uniform mat4 SM;uniform sampler2DShadow S;uniform vec3 Lp,W,Eye,Bg,Glow,Amb;uniform float Pt,Key,Gr,Lit,Inv;uniform vec2 Res;uniform vec4 Cn;
float h1(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float ln(float x,float w){float f=fwidth(x)+1e-4;return 1.-smoothstep(w,w+f*1.2,abs(x));}
float vis(vec3 n,float k){vec4 q=SM*vec4(P+n*Cn.w,1.);if(q.w<.5)return k>7.5&&k<8.5?1.:0.;vec3 s=q.xyz/q.w*.5+.5;if(any(lessThan(s.xy,vec2(0)))||any(greaterThan(s.xy,vec2(1))))return Pt>.5?(k>7.5&&k<8.5?1.:0.):1.;return texture(S,vec3(s.xy,s.z-.0006));}
void main(){vec3 n=normalize(N);float k=K.a;vec3 a=K.rgb;vec3 d=Lp;float at=1.;if(Pt>.5){d=Lp-P;float r=dot(d,d);at=Glow.x/(r+Glow.y);}d=normalize(d);
 if(Gr>.5){vec2 u=gl_FragCoord.xy/Res;float e=smoothstep(0.,.16,min(min(u.x,1.-u.x),min(u.y,(1.-u.y)*.6)));float nl=max(d.y,0.),v=vis(vec3(0,1,0),0.);
  float far=1.-smoothstep(Cn.z*.9,Cn.z*1.9,length(P.xz-Cn.xy));
  vec3 g=Pt>.5?(Bg*.55+.05)*W*nl*at*v*far*e:Bg*W.g*nl*Inv*mix(1.,v,.82*e);o=vec4(g,1.);return;}
 float nl=dot(n,d),gl=0.;
 if(k<.5){}
 else if(k<1.5)gl=.25;else if(k<2.5)gl=.9;
 else if(k<3.5){vec3 q=Q;float g=ns(vec3(q.x*.05,q.y*.9,q.z*.55)+K.r*9.);float f=sin((q.z+g*7.)*1.7+q.y*1.3)*.5+.5;a*=.9+.13*f*ns(vec3(q.x*.3,q.y*5.,q.z*5.))+.05*g;gl=.12;}
 else if(k<4.5){vec3 q=normalize(Q);float c=ns(q*2.1+3.7)*.62+ns(q*4.6+1.3)*.27+ns(q*10.)*.11;float w=smoothstep(.5,.5+fwidth(c)*1.5+.004,c)*step(-.86,q.y);a=mix(a,vec3(.16,.155,.15),w);float la=asin(clamp(q.y,-1.,1.))*57.3;a*=1.-.16*(1.-w)*ln(mod(la+15.,30.)-15.,.25);gl=.3;}
 else if(k<5.5){o=vec4(mix(a*.55*W.g*.5,vec3(1.,.93,.78)*1.3*Cn.z,0.)*0.+mix(a*.7,vec3(1.25,1.12,.88),Lit)*Amb.z,1.);return;}
 else if(k<6.5&&N.y>.35){vec2 q=Q.xz;float y=q.y+10.;float x=abs(q.x+.0);vec2 g=vec2(q.x+7.5,q.y+9.);float s=step(0.,g.x)*step(0.,g.y)*step(g.x,15.)*step(g.y,18.);
  float r=floor(g.y/1.5),c=floor((g.x-4.6)/1.3);float L1=max(ln(mod(g.y+.75,1.5)-.75,.05),g.x>4.?ln(mod(g.x-4.6+.65,1.3)-.65,.05):0.)*s;a=mix(a,vec3(.5),L1*.6);
  vec2 m=vec2(mod(g.x-4.6,1.3)-.65,mod(g.y,1.5)-.75);float e=h1(vec3(r,c,2.)+.37);float t=step(4.6,g.x)*step(g.x,14.)*step(.62,e)*s*(1.-smoothstep(.3,.42,max(abs(m.x),abs(m.y))));a=mix(a,e>.94?vec3(.38,.18,.05):vec3(.1),t*.9);
  float nm=s*step(.5,g.x)*step(g.x,1.4+2.6*h1(vec3(r,3.,5.)+.2))*(1.-smoothstep(.16,.28,abs(mod(g.y,1.5)-.75)));a=mix(a,vec3(.12),nm*.85);}
 else if(k<7.5&&N.y>.35){vec2 q=Q.xz;float s=step(abs(q.y),8.8);a=mix(a,vec3(.42,.43,.46),ln(mod(q.y+.8,1.6)-.8,.05)*s*.75);a=mix(a,vec3(.38,.18,.05),ln(q.x+5.2,.05)*.6);
  float r=floor((q.y+9.6)/1.6);float w=step(r,7.5)*step(1.5,r)*step(-4.6,q.x)*step(q.x,5.8-4.*h1(vec3(r,1.,1.)+.3)*step(.6,h1(vec3(r,7.,1.)+.3)));float z=abs(mod(q.y+9.6,1.6)-1.15+.28*sin(q.x*5.+r)*sin(q.x*1.3+r*2.));a=mix(a,vec3(.09,.09,.11),w*(1.-smoothstep(.06,.2,z))*.85);}
 else if(k<8.5&&k>7.5){a=K.rgb;nl=Pt>.5?abs(nl)*.6+.4:nl;}
 else if(k>8.5&&N.z>.2){float y=10.-Q.y;float r=floor(y/1.5);float s=step(0.,r)*step(r,8.5);float w=step(-7.5+(mod(r,4.)<.5?2.:0.),Q.x)*step(Q.x,7.5-6.*h1(vec3(r,2.,3.)+.4)*step(.55,h1(vec3(r,5.,1.)+.1)));float q=step(.16,h1(vec3(floor(Q.x/.62),r,3.)+.23));a=mix(a,vec3(.13),s*w*q*(1.-smoothstep(.16,.28,abs(mod(y,1.5)-.75)))*.8);}
 float v=nl>0.?vis(n,k):0.;vec3 e=normalize(Eye-P),col=a*W*max(nl,0.)*at*v;
 float fr=pow(1.-max(dot(n,e),0.),4.);
 if(gl>0.){vec3 h=normalize(d+e);float pw=k>1.5&&k<2.5?38.:60.;vec3 sc=k>1.5&&k<2.5?a*2.2:vec3(1);col+=sc*W*pow(max(dot(n,h),0.),pw)*gl*at*v*step(0.,nl)*(Key>.5||Pt>.5?1.:.5);
  if(Key<.5&&Pt<.5)col+=sc*W*v*max(nl,0.)*fr*gl*.6;}
 col+=a*Amb.x*(.62-.38*n.y);
 if(k>7.5&&k<8.5)col+=a*vec3(1.,.8,.52)*Lit*Amb.y;
 o=vec4(col,1.);}`;
const RVS=H+`void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}`;
const RFS=H+`uniform sampler2D T;out vec4 o;void main(){vec3 c=texelFetch(T,ivec2(gl_FragCoord.xy),0).rgb;c=mix(c,1.-.2*exp(-(c-.8)/.2),step(.8,c)*step(1.002,max(c.r,max(c.g,c.b))));c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));float d=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5;o=vec4(c+d/255.,1.);}`;
/* --- рисование --- */
let G=null;
function init(){if(G!==null)return G;G=false;const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true});
  if(!gl||!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))return G;
  const prog=(v,f)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return{p,u}};
  const A=prog(VS,FS),B=prog(SVS,SFS),R=prog(RVS,RFS),Z=1024,st=gl.createTexture(),sf=gl.createFramebuffer();
  gl.bindTexture(gl.TEXTURE_2D,st);gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,Z,Z);for(const [k,v] of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE'],['COMPARE_MODE','COMPARE_REF_TO_TEXTURE'],['COMPARE_FUNC','LEQUAL']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v]);
  gl.bindFramebuffer(gl.FRAMEBUFFER,sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,st,0);
  const af=gl.createFramebuffer(),mesh={};let at_=null,db=null,W=0,H_=0;
  const size=(w,h)=>{if(w===W&&h===H_)return;W=cv.width=w;H_=cv.height=h;if(at_)gl.deleteTexture(at_);if(db)gl.deleteRenderbuffer(db);at_=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,at_);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    db=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,db);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.bindFramebuffer(gl.FRAMEBUFFER,af);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,at_,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,db);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('fbo')};
  const load=(v,key)=>{if(mesh.key===key)return mesh;if(mesh.va){gl.deleteVertexArray(mesh.va);mesh.b.forEach(b=>gl.deleteBuffer(b))}const s=build(v),va=gl.createVertexArray();gl.bindVertexArray(va);const b=[gl.createBuffer(),gl.createBuffer(),gl.createBuffer()];
    const r=2.6*s.R,c=s.c,g=[];for(const [x,z] of[[-r,-r],[r,-r],[-r,r],[r,r]])g.push(c[0]+x,0,c[2]+z,0,1,0,1,1,1,0,0,0,0);
    const all=new Float32Array(s.v.length+g.length);all.set(s.v);all.set(g,s.v.length);const o=s.v.length/13,idx=new Uint32Array(s.f.length+6);idx.set(s.f);idx.set([o,o+1,o+2,o+1,o+3,o+2],s.f.length);
    gl.bindBuffer(gl.ARRAY_BUFFER,b[0]);gl.bufferData(gl.ARRAY_BUFFER,all,gl.STATIC_DRAW);[[0,3,0],[1,3,12],[2,4,24],[3,3,40]].forEach(([i,n,f])=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,n,gl.FLOAT,false,52,f)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b[1]);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.STATIC_DRAW);gl.bindVertexArray(null);
    return Object.assign(mesh,s,{key,va,b,fit:0})};
  return G={cv,gl,A,B,R,Z,sf,af,size,load,get W(){return W},get H(){return H_}}}
const look=(e,c,u)=>{const z=nz(sub(e,c)),x=nz(X(u,z)),y=X(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1]};
const persp=(f,a,n,r)=>{const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]};
const ortho=(s,n,r)=>[1/s,0,0,0,0,1/s,0,0,0,0,-2/(r-n),0,0,0,-(r+n)/(r-n),1];
// камера: предмет сам вписывается в поле любой формы
function camera(s,tx,ty,asp,jx,jy){const d=s.R*6.5,f=.36,eye=(x,y)=>{const a=(s.az+x)*PI/180,e=max(4,min(70,s.el+y))*PI/180;return add(s.c,[sin(a)*cos(e)*d,sin(e)*d,cos(a)*cos(e)*d])};
  if(s.fit!==asp){const m=mul(persp(f,1,d-s.R*2.5,d+s.R*4),look(eye(0,0),s.c,[0,1,0]));let a=[9,9],b=[-9,-9];for(let i=0;i<s.v.length;i+=39){const x=s.v[i],y=s.v[i+1],z=s.v[i+2],w=m[3]*x+m[7]*y+m[11]*z+m[15];for(let j=0;j<2;j++){const q=(m[j]*x+m[j+4]*y+m[j+8]*z+m[j+12])/w;a[j]=min(a[j],q);b[j]=max(b[j],q)}}
    const k=min(1.84*asp/(b[0]-a[0]),1.78/(b[1]-a[1]));s.fitv=[k,-(a[0]+b[0])/2*k,-(a[1]+b[1])/2*k+.015];s.fit=asp}
  const [k,ox,oy]=s.fitv,e=eye(tx,ty),P=persp(f,1,d-s.R*2.5,d+s.R*4);
  return{e,m:M([k/asp,0,0,0,0,k,0,0,0,0,1,0,ox/asp+jx,oy+jy,0,1],P,look(e,s.c,[0,1,0]))}}
const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=i/b|0}return r};
// очередь проходов: свет из окна, рассеянный свет, лампа
function plan(s,n,dark,lit){const o=[],nk=Math.round(n*.3),np=lit>.01?Math.round(n*.26):0,nd=n-nk-np,K=dark?[.34,.36,.42]:[2.05,1.98,1.86],D=dark?[.13,.14,.165]:[.86,.89,.94],k0=nz(s.key),kx=nz(X(k0,[0,1,0])),ky=X(k0,kx);
  for(let i=0;i<nk;i++){const r=Math.sqrt(hal(i+1,2))*.3,t=hal(i+1,3)*2*PI,d=nz(add(add(k0,kx,r*cos(t)),ky,r*sin(t)));o.push({t:'k',d,w:K.map(x=>x/nk*.5)})}
  for(let i=0;i<nd;i++){const y=.09+.91*(i+.5)/nd,t=i*2.39996,r=Math.sqrt(1-y*y);o.push({t:'d',d:[r*cos(t),y,r*sin(t)],w:D.map(x=>x*2/nd*.62)})}
  let g=0;o.forEach(p=>g+=p.w[1]*max(0,p.d[1]));o.inv=1/g;
  const lw=(dark?[1.5,1.05,.6]:[.75,.55,.34]).map(x=>x*lit);
  for(let i=0;i<np;i++){const r=1.7*Math.cbrt(hal(i+1,5)),y=1-2*hal(i+1,2),t=hal(i+1,3)*2*PI,q=Math.sqrt(1-y*y);o.push({t:'p',p:add(s.L.p,[r*q*cos(t),r*y*.5,r*q*sin(t)]),w:lw.map(x=>x/np)})}
  for(let i=o.length-1,a=7;i>0;i--){a=(a*16807)%2147483647;const j=a%(i+1);[o[i],o[j]]=[o[j],o[i]]}
  return o}
function pass(g,s,p,o,i,st){const{gl,A,B,Z}=g,inv=o.inv,n=o.length;let SMx;
  if(p.t==='p'){const c=add(p.p,s.L.d,10);SMx=mul(persp(s.L.fov*PI/180,1,2.2,s.R*3),look(p.p,c,Math.abs(s.L.d[1])>.9?[0,0,1]:[0,1,0]))}
  else SMx=mul(ortho(s.R*1.01,0,s.R*4),look(add(s.c,p.d,s.R*2),s.c,Math.abs(p.d[1])>.95?[0,0,1]:[0,1,0]));
  gl.bindVertexArray(s.va);gl.bindFramebuffer(gl.FRAMEBUFFER,g.sf);gl.viewport(0,0,Z,Z);gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(B.p);gl.uniformMatrix4fv(B.u.VP,false,SMx);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,2);gl.drawElements(gl.TRIANGLES,s.solid,gl.UNSIGNED_INT,0);gl.disable(gl.POLYGON_OFFSET_FILL);
  const cam=camera(s,st.x,st.y,g.W/g.H,(hal(i+1,2)-.5)*2.2/g.W,(hal(i+1,3)-.5)*2.2/g.H);
  gl.bindFramebuffer(gl.FRAMEBUFFER,g.af);gl.viewport(0,0,g.W,g.H);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(A.p);const u=A.u,v3=(k,a)=>u[k]&&gl.uniform3fv(u[k],a),f=(k,x)=>u[k]&&gl.uniform1f(u[k],x);
  gl.uniformMatrix4fv(u.VP,false,cam.m);gl.uniformMatrix4fv(u.SM,false,SMx);gl.uniform1i(u.S,0);v3('Lp',p.t==='p'?p.p:p.d);v3('W',p.w);v3('Eye',cam.e);v3('Bg',st.bg);v3('Glow',[s.R*s.R*.22,s.R*s.R*.045,0]);v3('Amb',[(st.dark?.035:.17)/n,(st.dark?.5:.28)/n,1/n]);f('Pt',p.t==='p'?1:0);f('Key',p.t==='k'?1:0);f('Inv',inv);f('Lit',st.lit);gl.uniform2f(u.Res,g.W,g.H);gl.uniform4f(u.Cn,s.c[0],s.c[2],s.R,.35*s.R/90);
  f('Gr',0);gl.drawElements(gl.TRIANGLES,s.f.length,gl.UNSIGNED_INT,0);f('Gr',1);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_INT,s.f.length*4);gl.bindVertexArray(null)}
const wipe=g=>{const gl=g.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,g.af);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT)};
const show=g=>{const gl=g.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,g.W,g.H);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.useProgram(g.R.p);gl.uniform1i(g.R.u.T,1);gl.drawArrays(gl.TRIANGLES,0,3)};
/* --- элемент страницы --- */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
class Desk extends HTMLElement{
  connectedCallback(){let g;try{g=init()}catch(e){console.warn('scene',e);G=g=false}if(!g){const s=this.closest('.scene');if(s)s.remove();return}
    this.g=g;g.cv.style.cssText='display:block;width:100%;height:100%';this.append(g.cv);this.x=this.y=0;this.v=this.getAttribute('v')||'a';this.on=1;this.lit=calm()?1:0;
    this.ro=new ResizeObserver(()=>this.fit());this.ro.observe(this);this.mq=matchMedia('(prefers-color-scheme:dark)');this.re=()=>this.go();this.mq.addEventListener('change',this.re);this.mo=new MutationObserver(this.re);this.mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    this.tm=setInterval(()=>{if(this.v==='b'&&this.key()!==this.k)this.go()},5000);
    let d=null;this.onpointerdown=e=>{d={x:e.clientX,y:e.clientY,ax:this.x,ay:this.y,m:0};this.setPointerCapture(e.pointerId)};
    this.onpointermove=e=>{if(!d)return;const r=this.getBoundingClientRect(),a=e.clientX-d.x,b=e.clientY-d.y;if(!d.m&&hyp(a,b)<6)return;d.m=1;this.x=d.ax-a/r.width*80;this.y=max(-14,min(26,d.ay+b/r.height*40));this.back=0;this.go()};
    this.onpointerup=this.onpointercancel=e=>{if(!d)return;const m=d.m;d=null;if(m){this.back=1;this.go()}else if(e.type==='pointerup'){this.on=1-this.on;if(calm())this.lit=this.on;this.go()}}}
  disconnectedCallback(){if(!this.g)return;this.ro.disconnect();this.mo.disconnect();this.mq.removeEventListener('change',this.re);clearInterval(this.tm);cancelAnimationFrame(this.r);this.r=0}
  key(){const t=new Date();return this.v+(this.v==='b'?t.getHours()*60+t.getMinutes():'')}
  fit(){const r=this.getBoundingClientRect(),q=min(devicePixelRatio||1,2),k=min(1,1500/max(1,r.width*q));const w=Math.round(r.width*q*k),h=Math.round(r.height*q*k);if(w<8||h<8)return;try{this.g.size(w,h)}catch(e){console.warn('scene',e);G=false;const s=this.closest('.scene');s&&s.remove();return}this.go()}
  go(){this.q=null;if(!this.r)this.r=requestAnimationFrame(t=>this.step(t))}
  step(t){this.r=0;const g=this.g;if(!g.W||!this.isConnected)return;const still=this.lit===this.on&&!(this.back&&(this.x||this.y));
    if(!still){const k=min(.05,(t-(this.t||t-16))/1e3);this.lit=this.on>this.lit?min(this.on,this.lit+k*2.2):max(this.on,this.lit-k*3);if(this.back){const e=Math.exp(-k*7);this.x*=e;this.y*=e;if(hyp(this.x,this.y)<.15)this.x=this.y=this.back=0}}
    this.t=t;
    if(!this.q){this.k=this.key();this.s=g.load(this.v,this.k);const bg=getComputedStyle(this).color.match(/[\d.]+/g).slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}),dark=bg[1]<.2;
      this.st={bg,dark,x:this.x,y:this.y,lit:this.lit};this.q=plan(this.s,still&&this.shown?120:16,dark,this.lit);this.i=0;wipe(g)}
    const n=min(this.q.length,this.i+(this.q.length>20?10:16));while(this.i<n){pass(g,this.s,this.q[this.i],this.q,this.i,this.st);this.i++}
    if(this.i<this.q.length){this.r=requestAnimationFrame(t=>this.step(t));return}
    show(g);if(!this.shown){this.shown=1;this.classList.add('on')}
    if(!still||this.q.length<20){this.q=null;this.r=requestAnimationFrame(t=>this.step(t))}else this.toggleAttribute('done',true)}
}
if(window.customElements&&!customElements.get('kab-desk'))customElements.define('kab-desk',Desk);
const NAME={a:'Рабочий стол учителя: лампа, журнал, глобус и стул',b:'Рабочее место: пишущая машинка, лампа, будильник и тетради',s:'Школьная парта: тетрадь, лампа и портфель'};
window.KabScene={html(o){const v=o&&o.v||'a';return `<div class="scene" role="img" aria-label="${NAME[v]}"><kab-desk v="${v}"></kab-desk></div>`}};
window.KabScene._=build;
})();

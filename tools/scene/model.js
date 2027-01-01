// Модели для входов кабинета: предметы собраны из формул, здесь же камера. Картинки считает trace.c, собирает build.py.
// node tools/scene/model.js <a|b|s> <поворот в градусах> <ширина> <высота> <файл.bin>
'use strict';
const fs=require('fs');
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
// вид поверхности: 0 матовая, 1 полуматовая, 2 металл, 3 дерево (10 — волокно вверх), 4 глобус, 5 лампочка, 6 страница журнала, 7 тетрадь в линейку, 8 изнанка абажура, 9 лист из машинки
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
function lampArc(m,s=1,tilt=-36){const S=[s,0,0,0,0,s,0,0,0,0,s,0,0,0,0,1];m=mul(m,S);
  lathe([[0,0],[9,0,.6],[9,1.8,.8],[2,2.6,1.6],[1.3,5]],m,C.bronze,2,48);
  tube([[0,2,0],[0,16,0],[1,29,0],[7,38,0],[16,40,0],[21,36.5,0]],.75,m,C.bronze,2);
  const h=M(m,at(21.4,35.9,0),rz(tilt));
  shade([[12.6,-10.6],[12.95,-10.3],[11.6,-1.2,9],[2.6,-.9,1.2],[2.2,1.4,.7],[0,1.5]],[[0,-1.7],[11,-1.8,8.4],[12.3,-10.4],[12.6,-10.6]],h,[0,-6.4,0],150)}
function lampDome(m){   // «грибок»: бронзовая ножка и купол из молочного стекла, светится целиком
  lathe([[0,0],[9.5,0,.5],[9.5,1,.5],[4,3.2,6],[2,11,8],[1.9,21]],m,C.bronze,2,56);
  const h=mul(m,at(0,20,0));lathe([[0,0],[16.2,0,1.6],[17.5,3.4,3],[14.6,13.6,9],[0,14.6]],h,C.bulb,5,64);L={p:pt(h,[0,5,0]),r:7}}
function notes(m,n,pen){const col=[C.grey,C.ivory,C.graph,C.ivory,C.mid,C.ivory,C.graph],a=[3,-5,2,7,-3,4,-2];for(let i=0;i<n;i++)box(17,.95,21,.35,M(m,at((i*7%3-1)*.4,.5+i,(i*5%3-1)*.4),ry(a[i%7])),col[(i+7-n)%7],0);
  const t=M(m,at(0,n,0),ry(a[(n-1)%7]));box(8,.12,4.2,.06,M(t,at(0,.06,-4)),C.paper,0);
  if(pen)pencil(M(t,at(1.5,.55,3.5),ry(62)),15)}
function pencil(m,l,c=C.bronze){lathe([[0,0],[.42,0,.1],[.42,l-2.2],[.12,l-.3],[0,l]],M(m,at(-l/2,0,0),rz(-90)),c,1,6)}
function cup(m){lathe([[0,0],[3.7,0,.8],[4,10],[3.6,10.1],[3.4,1],[0,1]],m,C.ivory,1,36);[[1.2,.4,8,0],[-1.4,1,-9,70],[.2,-1.6,11,200],[-.6,-.8,-6,300]].forEach(([x,z,t,r],i)=>lathe([[0,0],[.42,0],[.42,12+i],[.1,14+i],[0,14.2+i]],M(m,at(x,1.2,z),ry(r),rz(t)),[C.graph,C.grey,C.bronze,C.mid][i],1,6))}
function journal(m,w=15,d=21.5,k=6){box(2*w+1.6,.6,d+1.4,.28,M(m,at(0,.3,0)),C.graph,0);const H=.7;
  for(const s of[-1,1])box(w,2*H,d,.18,M(m,at(s*w/2,.6+H,0)),C.paper,k,p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=max(0,x)/2.6;return[p[0],-H+t*(1+1.5*e*Math.exp(1-e)-.02*x),p[2]]},18)}
function globe(m){lathe([[0,0],[7,0,.5],[7,1.2,.6],[1.6,2.4,2],[1,5.4],[0,5.4]],m,C.graph,1,40);const b=M(m,at(0,16.6,0),rz(23)),a=[];for(let i=0;i<=12;i++){const t=-PI/2-.12-i/12*(PI-.1)+PI;a.push([11.3*cos(t),11.3*sin(t),0])}
  tube(a,.5,b,C.graph,1,3);leg([0,-11.6,0],[0,11.6,0],.35,.35,b,C.graph,1);ball(10,b,C.ivory,4,44)}
function clock(m,bare){   // будильник: две чашки, ручка, ножки
  const f=M(m,at(0,10.4,0),rx(90));cyl(8.6,5.6,1.2,M(f,at(0,-2.8,0)),C.graph,1,52);lathe([[7,2.7],[8,2.7,.3],[8,3.3,.3],[7,3.3,.1],[6.9,2.9]],f,C.grey,2,52);lathe([[0,2.86],[7.05,2.86]].reverse().map(([r,y])=>[r,y]),f,C.paper,0,48);
  const F2=mul(m,at(0,10.4,2.95));for(let i=0;i<12;i++){const q=i%3===0;box(q?.75:.4,q?1.7:1,.14,.06,M(F2,rz(-i*30),at(0,q?5.5:5.9,0)),C.dark,0)}
  const mn=9,hr=10+mn/60;
  if(!bare){box(.95,4.2,.2,.09,M(F2,at(0,0,.16),rz(-hr*30),at(0,1.6,0)),C.dark,0);box(.6,6,.2,.09,M(F2,at(0,0,.4),rz(-mn*6),at(0,2.4,0)),C.dark,0);cyl(.7,.5,.15,M(F2,at(0,0,.1),rx(90)),C.bronze,2,20);}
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
  for(const x of[-1,1])for(const z of[-1,1])leg([x*53,72,z*22],[x*61,1,z*27],2.7,1.35,I(),C.wood2,10);
  box(44,15,52,1.2,at(38,64.6,2),C.ivory,0);for(let i=0;i<2;i++){box(41,6.2,1.4,.5,at(38,68.1-i*7,28.3),C.ivory,1);ball(1.05,at(38,68.1-i*7,30),C.graph,1,18)}
  lampArc(M(at(54,75.8,-17),ry(190)),1.22,-24);journal(M(at(-2,75.8,7),ry(5)),17,24);
  globe(M(at(-44,75.8,-10),ry(-20),[1.15,0,0,0,0,1.15,0,0,0,0,1.15,0,0,0,0,1]));notes(M(at(45,75.8,14),ry(-14)),5,true);
  const c=M(at(-16,0,56),ry(-152));   // стул: гнутая фанера на тонких ножках
  box(43,2,41,.95,M(c,at(0,45,0)),C.graph,1,p=>[p[0]*(1-.22*(p[2]/20.5)**4),p[1]+(p[0]/21)**2*2.2+max(0,-p[2]-10)**2*.006-max(0,p[2]-13)**2*.03,p[2]],10);
  box(42,21,2,.95,M(c,at(0,72,-21),rx(-10)),C.graph,1,p=>[p[0]*(1-.3*(p[1]/10.5)**4),p[1]*(1-.16*(p[0]/21)**4),p[2]+(p[0]/21)**2*5],12);
  for(const x of[-1,1]){tube([[x*9,44,-12],[x*9,46,-19],[x*9,56,-20.5],[x*9,70,-22.5]],.95,c,C.grey,2);for(const z of[-1,1])leg([x*13,44,z*12],[x*20,.9,z*19],1.5,.9,c,C.wood2,10)}
  return{az:-30,el:24,key:[-.55,1,.5]}},
b(){   // то же место крупно: машинка, лампа, будильник, тетради
  box(92,2.8,54,1.3,at(0,1.4,0),C.wood,3);
  typewriter(M(at(-7,2.8,-4),ry(10)));lampDome(M(at(25,2.8,-10),[1.12,0,0,0,0,1.12,0,0,0,0,1.12,0,0,0,0,1]));clock(M(at(36.5,2.8,14),ry(-20),[.94,0,0,0,0,.94,0,0,0,0,.94,0,0,0,0,1]));notes(M(at(-33,2.8,13),ry(16)),6,true);
  return{az:-14,el:22,key:[-.7,1,.55]}},
s(){   // школьная парта со скамьёй
  const w=74;for(const x of[-1,1]){box(5,4.5,92,1.6,at(x*31,2.25,4),C.wood2,3);box(4.4,64,21,1.6,at(x*31,35,-21),C.wood2,10);box(4.4,38,19,1.6,at(x*31,22,33),C.wood2,10);box(4.4,37,4,1.5,M(at(x*31,57,45),rx(7)),C.wood2,10)}
  box(w,3,11,1.2,at(0,71,-33.5),C.wood,3);const t=M(at(0,67,-7.6),rx(11));box(w,3,43,1.2,t,C.graph,1);box(58,2,25,.8,at(0,55,-20),C.wood2,3);box(58,26,2,.8,at(0,54,-30),C.wood2,3);
  box(w,3,25,1.3,at(0,42.5,32),C.wood,3);box(w,11,2.6,1.2,M(at(0,71,46.9),rx(7)),C.wood,3);
  journal(M(t,at(-4,1.5,2),ry(-3)),14,20,7);pencil(M(t,at(20,2,3),ry(72)),16);
  lampArc(M(at(-27,72.5,-33),ry(-46)),1.05,-22);
  const b=M(at(-43.5,0,35),ry(-90),rx(-7));box(40,29,11,2.6,M(b,at(0,14.6,0)),C.mid,0);box(41,17,3,1.4,M(b,at(0,21.5,5)),C.graph,0);for(const x of[-1,1]){box(2.6,9,1,.4,M(b,at(x*11,13.5,6.6)),C.graph,0);box(3.4,2.6,.9,.3,M(b,at(x*11,11.4,7.2)),C.bronze,2)}
  tube([[-6,29,0],[-5.4,33,0],[0,34.2,0],[5.4,33,0],[6,29,0]],.9,b,C.graph,1);
  return{az:-56,el:24,key:[-.9,1,.15]}}};

/* --- предметы сверху, для стола «Сегодня»: 1 единица = 1 точка макета; кадр [ширина, высота] --- */
const sc3=(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],none={p:[0,-900,0]};
const sheet=(w,d,t,m,c,k,g,q=14)=>box(w,t,d,min(.9,t/2),m,c,k,g,q);
const TOPS={
clock:[[150,196],()=>{const m=M(at(0,0,91),sc3(7.6,4.4,7.6),rx(-90),at(0,-.2+.0,0));clock(m,true)}],
lamp:[[240,240],()=>{const m=at(0,0,0);tube([[-80,40,-80],[-50,62,-50],[-18,70,-18]],5,m,C.graph,1);
  lathe([[66,26],[69,27,1],[69,30,1],[63,50,24],[30,70,14],[27,73,2],[26,80,3],[0,81]],m,C.graph,1,96);lathe([[0,81],[22,81,0],[22,82.5,1],[0,82.5]],m,C.ivory,1,64);lathe([[0,70],[56,50],[61,27],[62,26]],m,C.inner,0,48)}],
calendar:[[112,120],()=>{box(104,10,112,8,at(0,5,0),C.graph,1);sheet(92,88,3,at(0,11.5,8),C.paper,0,p=>[p[0],p[1]+Math.max(0,p[2]-26)**2*.006,p[2]]);sheet(90,86,2,M(at(0,10,8),ry(1)),C.ivory,0);
  box(92,7,13,3,at(0,13,-41),C.grey,1);for(const s of[-1,1])tube([[s*24,10,-50],[s*24,24,-46],[s*24,25,-37],[s*24,13,-30]],2.6,I(),C.dark,1)}],
machine:[[224,194],()=>{const b=C.ivory;
  box(206,20,76,13,at(0,12,52),b,1,p=>[p[0]*(1-Math.max(0,p[2])*.0012),p[1],p[2]]);box(206,30,30,11,at(0,18,13),b,1);
  box(160,5,48,5,at(0,22,57),C.graph,0);
  for(let j=0;j<3;j++)for(let i=0;i<10;i++){const x=(i-4.5)*15.2+(j-1)*4,z=42+j*14.6;lathe([[0,0],[5.9,0,1],[5.9,5,1.6],[0,4]],at(x,25,z),C.graph,1,24)}
  box(70,5,6.5,2.5,at(0,25,84),C.graph,1);
  sheet(184,118,1.2,at(0,26,-36),C.paper,0,p=>[p[0],p[1]-Math.max(0,-p[2]-10)**2*.006,p[2]],18);
  box(214,12,15,5,at(0,22,-2),C.grey,1);lathe([[0,0],[9,0,2],[9,196,2],[0,196]],M(at(-98,31,6),rz(-90)),C.graph,1,36);
  for(const s of[-1,1])lathe([[0,0],[8,0,2],[8,9,2],[0,9]],M(at(s*103.5-4.5,31,6),rz(-90)),C.dark,1,28);
  leg([-76,39,-3],[76,39,-3],1.5,1.5,I(),C.grey,2);for(const s of[-1,1])lathe([[0,0],[4,0,1],[4,8,1],[0,8]],M(at(s*48-4,39,-3),rz(-90)),C.dark,1,20);
  tube([[-98,30,-6],[-106,33,-22],[-104,36,-34]],2.6,I(),C.grey,2)}],
journal:[[348,196],()=>{const w=165,d=180;box(2*w+10,5,d+10,2.2,at(0,2.5,0),C.graph,0);const H=5.5;
  for(const s of[-1,1]){const g=p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=Math.max(0,x)/15;return[p[0],-H+t*(9+9*e*Math.exp(1-e)-.02*x),p[2]]};
    for(let i=0;i<3;i++)box(w-i*1.6,2*H-i*.01,d-i*1.4,.8,at(s*(w/2-.4-i*.2),5+H-i*.9+1.8,0),i?C.ivory:C.paper,0,g,26)}}],
stack:[[112,96],()=>{const col=[C.grey,C.ivory,C.graph,C.ivory,C.mid,C.ivory,C.graph,C.ivory],a=[3,-6,2,7,-4,5,-2,1.5];for(let i=0;i<8;i++)box(92,5,72,1.6,M(at((i*7%3-1)*2,2.6+i*5.1,(i*5%3-1)*2),ry(a[i])),col[i],0)}],
book:[[100,78],()=>{box(90,5,67,1.6,at(0,2.6,0),C.bronze,0);box(87,3.4,64,.8,at(1.6,2.4,1.4),C.paper,0);box(9,5.8,67.4,1.6,at(-40.6,2.7,0),C.graph,0);box(72,.7,38,.3,at(5,5.3,-4),C.paper,0)}],
note:[[128,160],()=>{sheet(114,146,1,at(0,1,0),hex('#F3E8CF'),0,p=>{const u=Math.max(0,p[0]+p[2]-78);return[p[0]-u*u*.0016,p[1]+u*u*.009,p[2]-u*u*.0016]},26)}],
pencil:[[132,18],()=>{lathe([[0,0],[3.6,0,.8],[3.6,7]],M(at(-62,3.6,0),rz(-90)),C.mid,0,16);lathe([[3.7,7],[3.7,12]],M(at(-62,3.6,0),rz(-90)),C.grey,2,16);lathe([[3.6,12],[3.6,104]],M(at(-62,3.6,0),rz(-90)),C.graph,1,6);lathe([[3.6,104],[1,119]],M(at(-62,3.6,0),rz(-90)),C.wood,0,16);lathe([[1,119],[0,124]],M(at(-62,3.6,0),rz(-90)),C.dark,0,12)}],
desk:[[760,760],()=>{for(let i=-3;i<=3;i++){box(900,20,149.2,1,at(i*37%50,-6,i*150+40),hex(['#DACFBC','#D4C8B3','#DDD3C1','#D7CBB7'][(i+8)%4]),11)}}]};
function build(v){V=[];F=[];L=null;const s=SC[v]();const n=F.length;if(L.ball){const [m,b]=L.ball;ball(2.9,mul(m,at(...b)),C.bulb,5,24)}
  let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<V.length;i+=13)for(let j=0;j<3;j++){lo[j]=min(lo[j],V[i+j]);hi[j]=max(hi[j],V[i+j])}
  const c=lo.map((x,i)=>(x+hi[i])/2);return{...s,L,v:new Float32Array(V),f:new Uint32Array(F),solid:n,c,R:hyp(...sub(hi,c)),lo,hi}}

const [,,v,turn,W,Hh,out]=process.argv;
if(v.startsWith('top:')){const [[w,h],f]=TOPS[v.slice(4)];V=[];F=[];L=none;f();const D=3000,P=new Float32Array([0,D,0, 1,0,0, 0,0,-1, 0,-1,0, h/2/D,1,0,0,w/h, ...nz([-.62,1,-.5]), 0,-900,0, 60,2.6,1,0]);
  fs.writeFileSync(out,Buffer.concat([new Uint32Array([V.length/13,F.length/3,+W,+Hh]),P,new Float32Array(V),new Uint32Array(F)].map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))));process.exit()}
const look=(e,c,u)=>{const z=nz(sub(e,c)),x=nz(X(u,z));return[x,X(z,x),z.map(v=>-v)]};
// камера: сцена сама вписывается в кадр; подгонка — по прямому виду, при повороте кадр не прыгает
const S=build(v),asp=W/Hh,tf=Math.tan(.18),d=S.R*6.5;
const eye=x=>{const a=(S.az+x)*PI/180,e=S.el*PI/180;return add(S.c,[sin(a)*cos(e)*d,sin(e)*d,cos(a)*cos(e)*d])};
let A=[9e9,9e9],B=[-9e9,-9e9];for(const g of[0,-14,14]){const e=eye(g),[r,u,f]=look(e,S.c,[0,1,0]),k=g?.93:1;for(let i=0;i<S.v.length;i+=39){const p=sub(S.v.slice(i,i+3),e),z=dot(p,f)*tf;[dot(p,r)/z*k,dot(p,u)/z*k].forEach((q,j)=>{A[j]=min(A[j],q);B[j]=max(B[j],q)})}}
const k=min(1.86*asp/(B[0]-A[0]),1.8/(B[1]-A[1])),ox=-(A[0]+B[0])/2*k,oy=-(A[1]+B[1])/2*k+.03,e=eye(+turn),[r,u,f]=look(e,S.c,[0,1,0]);
const key=nz(S.key),P=new Float32Array([...e,...r,...u,...f,tf,k,ox,oy,asp,...key,...S.L.p,S.R,S.L.r||2.6,0,0]);
const n=new Uint32Array([S.v.length/13,S.f.length/3,+W,+Hh]);
fs.writeFileSync(out,Buffer.concat([n,P,S.v,S.f].map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))));

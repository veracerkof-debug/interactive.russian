// Основа моделей стола: фигуры из формул, материалы и будильник. Сам стол собирает stol.js, картинки считает trace.c.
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
// вид поверхности: 0 матовая, 1 полуматовая, 2 металл, 3 дерево (10 — волокно вверх), 4 глобус, 5 лампочка, 6 страница журнала, 7 тетрадь в линейку, 8 изнанка абажура, 9 лист из машинки
/* --- сборка сетки --- */
let V=[],F=[];   // вершины и грани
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
function clock(m,bare){   // будильник: две чашки, ручка, ножки
  const f=M(m,at(0,10.4,0),rx(90));cyl(8.6,5.6,1.2,M(f,at(0,-2.8,0)),C.graph,1,52);lathe([[7,2.7],[8,2.7,.3],[8,3.3,.3],[7,3.3,.1],[6.9,2.9]],f,C.grey,2,52);lathe([[0,2.86],[7.05,2.86]].reverse().map(([r,y])=>[r,y]),f,C.paper,0,48);
  const F2=mul(m,at(0,10.4,2.95));for(let i=0;i<12;i++){const q=i%3===0;box(q?.75:.4,q?1.7:1,.14,.06,M(F2,rz(-i*30),at(0,q?5.5:5.9,0)),C.dark,0)}
  const mn=9,hr=10+mn/60;
  if(!bare){box(.95,4.2,.2,.09,M(F2,at(0,0,.16),rz(-hr*30),at(0,1.6,0)),C.dark,0);box(.6,6,.2,.09,M(F2,at(0,0,.4),rz(-mn*6),at(0,2.4,0)),C.dark,0);cyl(.7,.5,.15,M(F2,at(0,0,.1),rx(90)),C.bronze,2,20);}
  for(const s of[-1,1]){const b=M(m,at(s*4.9,18.3,0),rz(-s*30));lathe([[3.4,0],[3.5,.2],[3,1.9,2],[0,3]],b,C.grey,2,36);lathe([[0,.05],[3.4,0]],b,C.graph,0,36);cyl(.35,1.6,.1,M(b,at(0,-1.4,0)),C.graph,1,12);ball(.5,M(b,at(0,3,0)),C.graph,1,14);leg([s*5,3.6,0],[s*6.9,.5,.3],.75,.5,m,C.graph,1)}
  tube([[-3.2,20.6,0],[-2.6,23.4,0],[0,24.6,0],[2.6,23.4,0],[3.2,20.6,0]],.38,m,C.grey,2)}
module.exports={C,hex,I,M,at,rx,ry,rz,pt,nz,sub,add,dot,X,box,lathe,cyl,ball,tube,leg,clock,reset(){V=[];F=[]},tag(a,k){for(let i=a;i<V.length;i+=13)V[i+9]=k},mesh:()=>({v:new Float32Array(V),f:new Uint32Array(F)})};

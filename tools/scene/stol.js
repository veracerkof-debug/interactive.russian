// Стол «Сегодня» глазами сидящего за ним: предметы, камера и места для живого текста.
// node tools/scene/stol.js <p|w> <что: base|glass|book0…5|stack|slip|tab0…2> <точек на единицу> <файл.bin> → печатает JSON кадра
// node tools/scene/stol.js geo → kabinet/stol/geo.js (матрицы поверхностей для живого слоя)
'use strict';
const fs=require('fs'),path=require('path'),G=require('./model.js');
const {C,hex,I,M,at,rx,ry,rz,pt,nz,sub,add,dot,X,box,lathe,cyl,ball,tube,leg,clock}=G;
const sc=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],max=Math.max,min=Math.min,PI=Math.PI;
const note=hex('#F3E8CF'),card=hex('#B9AF9C'),WOOD=['#80664A','#775B40','#896E51','#7B6047'].map(hex);
// виды поверхности сверх model.js: 11 доска под лаком, 12 стекло, 13 глянцевый бакелит и эмаль, 14 сатиновая краска
const sheet=(w,d,t,m,c,k,g,q=16)=>box(w,t,d,min(.9,t/2),m,c,k,g,q);
/* --- раскладка: x вправо, z к сидящему, y вверх; стол — плоскость y=0 --- */
const LAY={
p:{k:2.5,w:360,h:762,img:[-84,-110,528,912],cam:{el:54,az:7,d:1150,at:[2,0,20],f:1060,dy:-56},
  tb:[-53,426,3],tbs:.84,fold:[50,428,-1.5],fs:.84,tray:[155,426,-4],ts_:.84,
  lamp:[-134,-330,0],head:[4,330,250],hl:[20,-20],clock:[-34,-330,9],cs:.96,plate:[109,-206,-4],ps:.9,cal:[108,-318,-6],mach:[-57,-64,4],ms:.96,note:[127,-66,-3],ns:.92,pen:[120,-157,-7],jour:[14,156,0],js:.93,jd:208,stack:[-85,312,3],slip:[46,312],
  book:i=>[-6+i%3*77,i>2?324:292],book1:i=>[-6+i%3*77,310],bs:.76},
w:{k:1.5,w:1160,h:765,vy:[22,794],img:[-130,-150,1420,1060],cam:{el:52,az:7,d:1900,at:[0,0,0],f:1845,dy:-48.5},
  tb:[-96,398,4],tbs:1.42,fold:[112,404,-2],fs:1.42,tray:[324,402,-4],ts_:1.42,
  lamp:[-236,-420,0],head:[60,350,400],hl:[6,-16],ls:1.1,clock:[16,-222,6],cs:1.25,plate:[196,-206,-2],ps:1.1,cal:[378,-218,-7],ks:1.25,mach:[-386,40,5],ms:1.42,note:[-122,60,-4],ns:1.15,pen:[-112,176,-16],jour:[304,24,-2],js:1.42,jd:194,stack:[-416,262,4],slip:[-170,268],
  book:i=>[-290+i*113,268],book1:i=>[-290+i*113,268],bs:1.12},
// стол ученика: лист с заданием вместо машинки, дневник вместо журнала
sp:{like:'p',h:650,img:[-84,-110,528,820],cam:{el:54,az:7,d:1150,at:[2,0,20],f:1060},tb:[154,322,-4],tbs:.74,fold:null,tray:null,task:[-56,-112,1],ts:.98,bar:[-50,-4,0],cup:[132,-66,0],pen:null},
sw:{like:'w',h:640,vy:[22,682],img:[-130,-150,1420,1000],cam:{el:52,az:7,d:1900,at:[0,0,0],f:1845,dy:14},tb:[190,276,4],tbs:1.3,fold:null,tray:null,task:[-384,-44,1],ts:1.5,bar:[-372,118,0],cup:[-118,36,0],pen:[-116,150,-16]},
// вход: лист прямо перед глазами — в машинке у учителя, на планшете у ученика
e:{k:2,w:360,h:650,img:[-420,-110,1200,820],cam:{el:40,az:4,d:1150,at:[0,233,-155],f:1060},wall:1,R:460,
  lamp:[-380,-560,0],head:[200,486,420],hl:[16,-10],ls:1.25,clock:[-30,-740,0],cs:1.4,cal:[142,-740,-6],ks:1.4,mach:[0,0,0],ms:1.62,stack:[-395,60,8],bs:1.5,cup:[330,-180,0],note:[350,120,-8],ns:1.5},
u:{k:2,w:360,h:650,img:[-420,-110,1200,820],cam:{el:40,az:4,d:1150,at:[0,200,-144],f:1060},wall:1,R:460,
  lamp:[-380,-540,0],head:[200,452,440],hl:[16,-10],ls:1.25,clock:[-30,-740,0],cs:1.4,cal:[142,-740,-6],ks:1.4,board:[0,0,0],pen:[30,112,-3],ns:1.3,globe:[390,-330,0],stack:[-395,40,8],bs:1.5,cup:[330,20,0]}};
for(const v in LAY)if(LAY[v].like)LAY[v]={...LAY[LAY[v].like],mach:null,note:null,...LAY[v]};
/* --- предметы --- */
function desk(wall){if(wall){box(5200,1500,40,2,at(0,720,-905),hex('#C6BBA8'),0);box(5200,52,14,4,at(0,20,-880),hex('#5E4936'),14);box(470,11,170,3,at(52,113,-740),WOOD[1],11);for(const s of[-1,1])box(11,108,160,2,at(52+s*222,54,-740),WOOD[3],11)}for(let i=wall?-7:-9;i<=9;i++)box(4200,30,119.4,1.1,at(i*137%90,-15,i*120+36),WOOD[(i+20)%4],11)}
function lamp(m,L,hl){   // складная лампа: графитовая эмаль, стальные тяги
  lathe([[0,0],[46,0,2],[46,7,3],[14,12,5],[10,22,2],[0,23]],m,C.graph,13,64);
  const a=[0,20,0],b=[-20,L[1]*.62,-30],c=L;tube([a,b],4.2,m,C.grey,2);tube([[7,24,4],[-13,L[1]*.62,-26]],2,m,C.grey,2);ball(8.5,M(m,at(...b)),C.graph,13,24);
  tube([b,[c[0]-6,c[1]+30,c[2]-4]],4,m,C.grey,2);
  const h=M(m,at(...c),rz(hl[0]),rx(hl[1]));
  lathe([[58,0],[61,1,1],[60,6,2],[46,38,26],[22,54,8],[20,72,4],[13,76,3],[0,77]],h,C.graph,13,80);lathe([[0,50],[22,48],[44,34,20],[57,4],[58,0]],h,C.inner,8,64);cyl(7,7,2,M(h,at(0,76,0)),C.grey,2,28);
  ball(15,M(h,at(0,6,0)),C.bulb,5,24);return pt(h,[0,6,0])}
function calendar(m){   // перекидной, стоит домиком
  const t=M(m,at(0,0,0),rx(-27));box(112,120,5,2,M(t,at(0,60,0)),C.graph,13);box(112,112,5,2,M(m,at(0,0,-104),rx(24),at(0,56,0)),C.graph,13);box(120,7,112,3,M(m,at(0,3.5,-48)),C.graph,13);
  for(let i=0;i<4;i++)box(98,98,1.3,.5,M(t,at(0,56-i*.5,4-i*.1+(4-i)*1.1)),i<3?C.ivory:C.paper,0);box(98,98,1,.4,M(t,at(0,57,8.6)),C.paper,0,p=>[p[0],p[1],p[2]+max(0,-p[1]-22)**2*.0035],12);
  for(const s of[-1,1])for(const e of[-5,5])lathe([[7.6,-1.1],[9.4,-1.1,1],[9.4,1.1,1],[7.6,1.1,.5]],M(t,at(s*26+e,112,3),rz(90)),C.grey,2,28);
  return M(t,at(-49,106,9.4))}   // верхний левый угол листа, y вниз
function machine(m,sh=112){const b=C.ivory,gl=13;
  box(212,20,150,10,M(m,at(0,14,34)),b,gl,p=>[p[0]*(1-max(0,p[2])*.0006),p[1],p[2]]);
  box(212,30,62,13,M(m,at(0,33,-14)),b,gl,p=>[p[0],p[1],p[2]-max(0,p[1])*.3],4);
  const kb=M(m,at(0,24,66),rx(9));box(168,5,66,4,kb,C.graph,14);
  for(let j=0;j<3;j++)for(let i=0;i<10;i++){const q=M(kb,at((i-4.5)*15.8+(j-1)*4,6,-18+j*17));cyl(1.6,8,0,M(q,at(0,-6,0)),C.grey,2,8);lathe([[0,0],[6.6,0,.6],[6.9,2.6,.8],[5.9,3.6,.4]],q,C.grey,2,28);lathe([[6,2.8],[5.6,3.5,.5],[0,2.9]],q,C.dark,13,28)}
  box(84,4,8,3,M(kb,at(0,6,33)),C.graph,13);box(64,6,2,.8,M(m,at(0,39,16.5),rx(-18)),C.grey,2);
  box(226,13,34,5,M(m,at(0,52,-26)),C.grey,2);lathe([[0,0],[12,0,2],[12,204,2],[0,204]],M(m,at(-102,64,-26),rz(-90)),C.dark,14,44);
  for(const s of[-1,1]){lathe([[0,0],[12.5,0,2],[13.5,7,2],[12.5,14,3],[0,14]],M(m,at(s*111-7,64,-26),rz(-90)),C.graph,13,36);cyl(4,18,1,M(m,at(s*111-9,64,-26),rz(-90)),C.grey,2,20)}
  tube([[-104,60,-14],[-116,64,2],[-120,76,14],[-118,84,20]],2.6,m,C.grey,2);ball(4.4,M(m,at(-118,85,21)),C.dark,13,18);
  const t=M(m,at(0,68,-38),rx(-31)),g=p=>{const u=max(0,p[1]-sh*.27);return[p[0],p[1],p[2]-u*u*(sh>150?.0007:.006)]};box(184,sh,.9,.4,M(t,at(0,sh/2-12,0)),C.paper,0,g,18);
  tube([[-90,16,2.4],[90,16,2.4]],1.5,M(t),C.grey,2);for(const x of[-46,46])cyl(4.2,9,1,M(t,at(x-4.5,16,3.5),rz(-90)),C.dark,14,24);
  return M(t,at(-92,sh-12,.6))}
function paper(m,w=118,d=150,c=note){const g=p=>{const u=max(0,p[0]+p[2]-(w+d)/2+52),a=max(0,-p[0]-p[2]-(w+d)/2+40);return[p[0]-u*u*.002,p[1]+u*u*.0125+a*a*.006,p[2]-u*u*.002]};for(let i=0;i<4;i++)sheet(w,d,.7,M(m,at(i*.5-1,.5+i*.75,i*.3-.6),ry(i*.35-.9)),i<3?C.ivory:c,0,i<3?0:g,30);return M(m,at(-w/2,3.3,-d/2))}
function pencil(m){const a=M(m,at(-62,4,0),rz(-90));lathe([[0,0],[3.8,0,.8],[3.8,8]],a,hex('#8E5A4A'),14,20);lathe([[4,8],[4,15]],a,C.grey,2,20);lathe([[4,15],[4,106]],a,C.graph,13,6);lathe([[4,106],[1.2,121]],a,hex('#E2C79C'),14,20);lathe([[1.2,121],[0,126]],a,C.dark,1,14)}
function journal(m,d){const w=166,Z=d/2;box(2*w+12,4,d+12,1.8,M(m,at(0,2,0)),C.graph,14);const H=6.5,pg=s=>p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=max(0,x)/17;return[p[0],-H+t*(2*H-2+7*e*Math.exp(1-e)-.022*x),p[2]]};
  for(const s of[-1,1]){const n=7;for(let i=0;i<n;i++)box(w-i*1.1,2*H-i*.02,d-i*.9,.5,M(m,at(s*(w/2-.3-i*.25),4+H-i*1.5,0)),i%2?C.ivory:C.paper,0,pg(s),26)}
  tube([[4,19,-Z+2],[2,15,-20],[2,15,60],[6,12,Z+4],[14,1.6,Z+26]],1.5,m,C.graph,14);
  // места для строк: страницы почти плоские за сгибом
  const q=(s,x,z)=>pt(m,[s*x,4+H+(-H+(2*H-2+7*(x/17)*Math.exp(1-x/17)-.022*x))+.3,z]);
  const e=Z-6;return{a:[q(-1,160,-e),q(-1,13,-e),q(-1,13,e),q(-1,160,e)],b:[q(1,13,-e),q(1,160,-e),q(1,160,e),q(1,13,e)]}}
function tab(m,w,h,c,k,Z){box(w,1.6,h+10,.7,M(m,at(w/2,9.5,-Z-5-h/2)),c,k,p=>{const u=max(0,Math.abs(p[0])-w/2+7),v=max(0,-p[2]-h/2-5+9);return[p[0],p[1],p[2]+(v>0?u*u*.05*v/9:0)]},14);return M(m,at(0,10.6,-Z-5-h))}
function plate(m){const t=M(m,rx(-38));box(158,46,7,3,M(t,at(0,24,0)),C.graph,13);box(150,5,34,2,M(m,at(0,2.5,-14)),C.graph,13);box(152,40,1,.4,M(t,at(0,24,3.6)),C.dark,14);return M(t,at(-79,47,4.4))}
function book(m,c=C.bronze){box(92,1.5,68,.7,M(m,at(0,.8,0)),c,14);for(let i=0;i<4;i++)box(88-i*.3,1.1,65,.4,M(m,at(1.2,2.1+i*1.1,0)),i%2?C.ivory:C.paper,0);box(92,1.5,68,.7,M(m,at(0,7,0)),c,14,p=>[p[0],p[1]+max(0,p[0]-6)**2*.0016,p[2]],10);box(11,8,68.6,2.4,M(m,at(-41.5,4,0)),C.graph,14);box(68,.5,37,.2,M(m,at(5,8.1,-4)),C.paper,0,p=>[p[0],p[1]+max(0,p[0]+5-6)**2*.0016,p[2]],10);return M(m,at(-29,8.9,-22.5))}
function stack(m){const c=[C.grey,C.ivory,C.graph,C.ivory,C.mid,C.ivory,C.graph],a=[4,-7,3,8,-5,4,-1.5];for(let i=0;i<7;i++){const q=M(m,at((i*7%3-1)*2.4,i*7,(i*5%3-1)*2.4),ry(a[i]));box(94,1.5,72,.7,M(q,at(0,.8,0)),c[i],14);for(let j=0;j<4;j++)box(90,1.1,69,.4,M(q,at(1.2,2.1+j*1.1,0)),j%2?C.ivory:C.paper,0);box(94,1.5,72,.7,M(q,at(0,7-.3,0)),i===6?C.paper:c[i],i===6?0:14);box(7,6.8,72.4,2.4,M(q,at(-44,3.9,0)),i===6?C.graph:c[i],14)}return M(m,at(2.4,42,0),ry(-1.5),at(-37,7.9,-33))}
function cup(m){lathe([[0,0],[21,0,4],[23,57],[20.5,57.5],[19.5,6],[0,6]],m,C.ivory,13,56);[[7,2,8,0,C.graph],[-8,6,-9,70,C.grey],[1,-9,11,200,hex('#8E5A4A')],[-3,-5,-6,300,C.mid]].forEach(([x,z,t,r,c],i)=>{const a=M(m,at(x,7,z),ry(r),rz(t)),h=72+i*6;lathe([[0,0],[3.4,0],[3.4,h],[1,h+12]],a,c,13,6);lathe([[1.1,h+11.6],[0,h+15]],a,C.dark,1,10)})}
function bar(m){const t=M(m,rx(12));box(150,11,38,4,M(t,at(0,6,0)),C.graph,13);return M(t,at(-75,11.6,-19))}
function board(m){const t=M(m,rx(-31));box(330,452,7,3,M(t,at(0,226,0)),C.graph,14);for(let i=0;i<3;i++)box(306-i,416,1.1,.4,M(t,at(i-1,213-i*.6,4.2+i*1.1),rz(i*.25-.25)),i<2?C.ivory:C.paper,0);
  box(96,20,7,3,M(t,at(0,436,8)),C.grey,2);lathe([[0,0],[5,0,1],[5,96,1],[0,96]],M(t,at(-48,426,11),rz(-90)),C.grey,2,24);box(40,9,12,3,M(t,at(0,448,14),rx(20)),C.grey,2);return M(t,at(-150,418,7.1))}
// учебник в тканевом переплёте, папка плана, лоток с заданиями: лежат ближе всех
const CLOTH=hex('#3C4A40'),CARD=hex('#A58C66');
function tbook(m){box(92,2.6,112,1.2,M(m,at(0,1.3,0)),CLOTH,14);for(let i=0;i<9;i++)box(87-i%2*.5,1.7,107-i%3*.4,.3,M(m,at(1.6,3.5+i*1.75,0)),i%2?C.ivory:C.paper,0);box(92,2.6,112,1.2,M(m,at(0,20.4,0)),CLOTH,14);box(6,20,112,2.8,M(m,at(-44.2,10.8,0)),CLOTH,14);
  box(1.2,.5,112,.2,M(m,at(-37,21.8,0)),hex('#2C3830'),14);tube([[16,20,50],[17,17,57],[18,8,64],[21,1.6,72],[20,1.4,84]],1.7,m,hex('#8E5A4A'),14);return M(m,at(-34,21.9,-52))}
function folder(m){box(118,1.6,88,.7,M(m,at(0,.8,0)),CARD,14);for(let i=0;i<4;i++)box(111-i,1.1,82,.3,M(m,at(i*.8-1,2.1+i*1.1,2+i*.7),ry(i*.5-.8)),i%2?C.ivory:C.paper,0);
  box(40,1.3,16,.6,M(m,at(-36,6.8,-48)),CARD,14);box(118,1.6,86,.7,M(m,at(0,7.2,0)),CARD,14,p=>[p[0],p[1]+max(0,p[2]-12)**2*.0022,p[2]],14);box(98,.6,58,.2,M(m,at(0,8.3,-9)),C.paper,0);return M(m,at(-49,8.8,-38))}
function tray(m){const w=118,d=92;box(w,3,d,1.2,M(m,at(0,1.5,0)),C.graph,13);for(const s of[-1,1])box(4,17,d,1.8,M(m,at(s*(w/2-2),8.5,0)),C.graph,13);box(w,17,4,1.8,M(m,at(0,8.5,-d/2+2)),C.graph,13);
  for(let i=0;i<7;i++)box(104,1,84,.3,M(m,at((i*5%3-1)*.9,3.6+i*1.25,2+(i*7%4)*.7),ry((i*3%5-2)*.5)),i%2?C.ivory:C.paper,0,i<6?0:p=>[p[0],p[1]+max(0,p[0]+p[2]-62)**2*.012,p[2]],22);return M(m,at(-52,13.1,-40))}
function globe(m){lathe([[0,0],[40,0,3],[40,7,4],[9,14,10],[6,31],[0,31]],m,C.graph,13,64);const b=M(m,at(0,95,0),rz(23)),a=[];for(let i=0;i<=18;i++){const t=-PI/2-.12-i/18*(PI-.1)+PI;a.push([65*Math.cos(t),65*Math.sin(t),0])}tube(a,2.6,b,C.grey,2,5);ball(57,b,C.ivory,4,64)}
/* --- сборка --- */
function cam(v){const c=LAY[v].cam,a=c.az*PI/180,e=c.el*PI/180,o=[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)],E=add(c.at,o,c.d),z=o,x=nz(X([0,1,0],z)),y=X(z,x),L=LAY[v];return{E,x,y,f:z.map(q=>-q),F:c.f,cx:L.w/2,cy:L.h/2+(c.dy||0)}}
const proj=(c,p)=>{const q=sub(p,c.E),z=dot(q,c.f)/c.F;return[c.cx+dot(q,c.x)/z,c.cy-dot(q,c.y)/z]};
const P0=(L,k,s=1)=>{const[x,z,r=0]=L[k];return M(at(x,0,z),ry(r),sc(s))};
const sfc=(m,w,h,up)=>[[0,0],[w,0],[w,h],[0,h]].map(([x,y])=>pt(m,up?[x,0,y]:[x,-y,0]));   // углы листа: up — лежит, иначе стоит
const hold=f=>{const a=G.mesh().v.length;f();G.tag(a,15)};
function scene(v,what){const L=LAY[v],S={};G.reset();let bulb;const B=S.box={},bx=(k,f)=>{const a=G.mesh().v.length,r=f(),q=G.mesh().v,c=cam(v);let m=[1e9,1e9,-1e9,-1e9];for(let i=a;i<q.length;i+=13){const[x,y]=proj(c,[q[i],q[i+1],q[i+2]]);m=[min(m[0],x),min(m[1],y),max(m[2],x),max(m[3],y)]}B[k]=[m[0],m[1],m[2]-m[0],m[3]-m[1]].map(Math.round);return r};
  const lm=P0(L,'lamp',L.ls||1),LH=L.head;
  const sb=L.board||L.ms===1.62;   // вход: лист крупный, надпись ровно 300 точек в ширину
  const no=/^no-(.+)/.exec(what)?.[1];   // no-tb: тот же стол без книги — место под вещью, когда её взяли
  if(what==='base'||what==='glass'||no){desk(L.wall);
    {const m=M(at(0,L.wall?119:0,0),P0(L,'clock',L.cs||1),rx(-17),sc(5.7));bx('clock',()=>clock(m,true));
      const f=M(m,at(0,10.4,0),rx(90));lathe([[7.1,3.2],[6.2,3.75,6],[3.6,4.15,6],[0,4.25]],f,C.paper,12,56);S.dial=[[-7.9,18.3],[7.9,18.3],[7.9,2.5],[-7.9,2.5]].map(([x,y])=>pt(m,[x,y,3.05]))}
    if(L.plate)S.plate=sfc(plate(P0(L,'plate',L.ps||1)),158,46);
    S.cal=sfc(calendar(M(at(0,L.wall?119:0,0),P0(L,'cal',(L.ks||1)*.94))),98,98);
    if(L.mach){const mm=P0(L,'mach',L.ms||1);if(sb)S.form=sfc(machine(mm,225),184,195);else{S.topic=sfc(bx('mach',()=>machine(mm)),184,80);const c=cam(v),kb=M(mm,at(0,24,66),rx(9));S.keys=[];for(let j=0;j<3;j++)for(let i=0;i<10;i++)S.keys.push(proj(c,pt(kb,[(i-4.5)*15.8+(j-1)*4,9.6,-18+j*17])).map(x=>+x.toFixed(1)))}}
    if(L.board)S.form=sfc(board(P0(L,'board')),300,404);
    if(L.globe)globe(P0(L,'globe',1.5));if(L.cup)cup(P0(L,'cup',(L.ns||1)*1.15));
    if(L.note){const q=sfc(paper(P0(L,'note',L.ns||1)),118,150,1);if(!sb)S.note=q}
    if(L.pen)pencil(P0(L,'pen',L.ns||1));if(L.wall)stack(P0(L,'stack',L.bs));
    if(L.task){S.task=sfc(paper(P0(L,'task',L.ts),236,140,C.paper),236,140,1);S.bar=sfc(bar(P0(L,'bar',L.ts)),150,38,1)}
    if(L.jour){const jm=P0(L,'jour',L.js||1),j=journal(jm,L.jd);S.ja=j.a;S.jb=j.b;if(!L.task)S.go=sfc(tab(M(jm,at(58,0,0)),112,36,C.graph,13,L.jd/2),112,38,1)}
    if(L.tb)S.tbc=sfc(M(P0(L,'tb',L.tbs),at(-46,21.9,-56)),92,112,1);if(L.fold)S.plc=sfc(M(P0(L,'fold',L.fs),at(-59,8.2,-43)),118,88,1);   // крышки книги и папки целиком: по ним вещь раскрывается
    if(L.tb&&no!=='tb')S.tb=sfc(bx('tb',()=>tbook(P0(L,'tb',L.tbs))),78,104,1);if(L.fold&&no!=='plan')S.plan=sfc(bx('plan',()=>folder(P0(L,'fold',L.fs))),98,58,1);if(L.tray&&no!=='zad')S.zad=sfc(bx('zad',()=>tray(P0(L,'tray',L.ts_))),104,80,1);
    bulb=bx('lamp',()=>lamp(lm,LH,L.hl))}
  else{const q=[];bulb=pt(M(lm,at(...LH),rz(L.hl[0]),rx(L.hl[1])),[0,6,0])}
  const bk=(i,one)=>{const[x,z]=(one?L.book1:L.book)(i);return M(at(x,i>2?.01:0,z),ry([2,-1.5,1,-2.5,1.6,-1][i]),sc(L.bs))};
  let m=/^(book|solo)(\d)/.exec(what);if(m)S.sf=sfc(book(bk(+m[2],m[1]==='solo')),68,37,1);
  if(what==='stack')S.sf=sfc(stack(P0(L,'stack',L.bs*1.02)),78,66,1);
  if(what==='slip'){const[x,z]=L.slip;S.sf=sfc(paper(M(at(x,0,z),ry(-2),sc(L.w>1000?1.2:1)),210,64,C.paper),210,64,1)}
  m=/^tab(\d)(o?)/.exec(what);if(m){const jm=P0(L,'jour',L.js||1);hold(()=>journal(jm,L.jd));S.sf=sfc(tab(M(jm,at(-160+m[1]*72,0,0)),68,m[2]?30:33,m[2]?card:C.paper,0,L.jd/2),68,m[2]?32:35,1)}
  m=/^qt(\d)(o?)/.exec(what);if(m){const jm=P0(L,'jour',L.js||1);hold(()=>journal(jm,L.jd));S.sf=sfc(tab(M(jm,at(-162+m[1]*41,0,0)),38,m[2]?30:33,m[2]?card:C.paper,0,L.jd/2),38,m[2]?32:35,1)}
  return{S,bulb}}
const NO=v=>[['tb','tb'],['plan','fold'],['zad','tray']].filter(x=>LAY[v][x[1]]).map(x=>x[0]);
const SPR=v=>LAY[v].wall?[]:LAY[v].task?['stack','qt0','qt1','qt2','qt3','qt0o','qt1o','qt2o','qt3o','solo0','solo1']:['stack','slip','tab0','tab1','tab2','tab0o','tab1o','tab2o',...[0,1,2,3,4,5].map(i=>'book'+i),...[0,1,2].map(i=>'solo'+i)];
// кадр куска: рамка по углам предмета с запасом на тень
function frame(v,what){const L=LAY[v],c=cam(v);if(what==='base')return L.img;{const n=/^no-(.+)/.exec(what);if(n){const[x,y,w,h]=scene(v,'base').S.box[n[1]],i=L.img,X=max(i[0],x-16),Y=max(i[1],y-16);return[X,Y,min(i[0]+i[2],x+w+44)-X,min(i[1]+i[3],y+h+30)-Y]}}scene(v,what);const q=G.mesh().v;let a=[1e9,1e9],b=[-1e9,-1e9];for(let i=0;i<q.length;i+=13){if(what==='glass'&&q[i+9]!==12||q[i+9]===15)continue;const s=proj(c,[q[i],q[i+1],q[i+2]]);a=a.map((x,j)=>min(x,s[j]));b=b.map((x,j)=>max(x,s[j]))}
  const g=what==='glass'?[2,2,2,2]:/tab|qt/.test(what)?[6,4,9,0]:[10,8,20,18];return[Math.floor(a[0]-g[0]),Math.floor(a[1]-g[1]),Math.ceil(b[0]-a[0]+g[0]+g[2]),Math.ceil(b[1]-a[1]+g[1]+g[3])]}
// плоскость w×h → экран: матрица для CSS
function homo(q,w,h){const[a,b,c,d]=q,dx1=b[0]-c[0],dy1=b[1]-c[1],dx2=d[0]-c[0],dy2=d[1]-c[1],sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D;
  const A=b[0]-a[0]+g*b[0],B=d[0]-a[0]+k*d[0],E=b[1]-a[1]+g*b[1],F=d[1]-a[1]+k*d[1],r=x=>+x.toPrecision(7);return[A/w,E/w,0,g/w,B/h,F/h,0,k/h,0,0,1,0,a[0],a[1],0,1].map(r)}
module.exports={NO,LAY,SPR,frame};
if(require.main===module){const[,,v,what,K,out]=process.argv;
  if(v==='geo'){const o={};for(const l in LAY){const L=LAY[l],c=cam(l),jh=Math.round((L.jd-12)*.86),sz={form:L.board?[300,404]:[300,318],task:[236,120],bar:[150,33],dial:[150,150],plate:[158,46],cal:[98,98],topic:[184,80],note:[118,129],ja:[147,jh],jb:[147,jh],go:[112,33],tb:[78,88],tbc:[92,112],plc:[118,88],plan:[98,49],zad:[104,68]}   /* лежащие листы сжаты по высоте: в перспективе буквы выходят обычных пропорций */,S=scene(l,'base').S,r={w:L.w,h:L.h,...(L.vy&&!L.board&&{vy:L.vy}),img:L.img,s:{},q:{},box:S.box,keys:S.keys,z:{}};delete S.box;delete S.keys;
      for(const k in S){r.z[k]=sz[k];r.s[k]=homo(S[k].map(p=>proj(c,p)),...sz[k])}r.glass={f:frame(l,'glass')};
      r.no={};for(const k of NO(l))r.no[k]=frame(l,'no-'+k);for(const k of SPR(l)){const s=scene(l,k).S.sf,z=/book|solo/.test(k)?[68,32]:k==='stack'?[78,57]:k==='slip'?[210,55]:[/^qt/.test(k)?38:68,/o$/.test(k)?28:30];r.q[k]={f:frame(l,k),z,m:homo(s.map(p=>proj(c,p)),...z)}}
      // место куска на общем листе: столбиком, зазор 2 точки (как в stol.py)
      let y=0,ww=0;for(const q of[r.glass,...Object.values(r.q)]){q.y=+(y/L.k).toFixed(3);y+=Math.round(q.f[3]*L.k)+2;ww=max(ww,Math.round(q.f[2]*L.k))}r.a=[+(ww/L.k).toFixed(3),+(y/L.k).toFixed(3)];o[l]=r}
    fs.writeFileSync(path.join(__dirname,'../../kabinet/stol/geo.js'),'// делает tools/scene/stol.js: кадры картинок и матрицы поверхностей стола\nwindow.STOL='+JSON.stringify(o)+';\n');process.exit()}
  const L=LAY[v],c=cam(v),[x0,y0,w,h]=frame(v,what),{bulb}=scene(v,what),{v:vv,f}=G.mesh(),W=Math.round(w*K),H=Math.round(h*K);
  const P=new Float32Array([...c.E,...c.x,...c.y,...c.f,h/2/c.F,1,-(x0+w/2-c.cx)/(h/2),-(c.cy-y0-h/2)/(h/2),w/h,...nz(L.wall?[-.8,1,.34]:[-.8,1,-.28]),...bulb,L.R||(L.w>1000?430:360),15,what==='glass'?2:what==='base'||/^no-/.test(what)?1:.5,0]);
  fs.writeFileSync(out,Buffer.concat([new Uint32Array([vv.length/13,f.length/3,W,H]),P,vv,f].map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))));console.log(JSON.stringify([x0,y0,w,h]))}

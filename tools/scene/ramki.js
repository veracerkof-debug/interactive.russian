// Рамки раскрытых предметов: вещь под самыми глазами, камера строго сверху. Картинки тянутся по девяти частям (border-image), живой текст лежит внутри.
// python3 tools/scene/stol.py r (SJ=ramki.js) → kabinet/stol/r-<вещь>-<l|d>.webp; отдельно: node tools/scene/ramki.js r <вещь> <точек на единицу> <файл.bin>
'use strict';
const fs=require('fs'),G=require('./model.js'),{C,hex,M,at,rx,ry,rz,nz,box,lathe,cyl,tube}=G,max=Math.max,min=Math.min;
const LAY={r:{k:2,each:1}},D=1150;
// h — высота, на которой единица равна точке; r — кадр [x,y,ш,в]
const IT={
tr:{h:16,r:[0,-118,262,250],f(){book(CLOTH)}},tl:{h:16,r:[-262,-118,262,250],f(){book(CLOTH)}},
fo:{h:8,r:[-140,-134,280,264],f(){box(256,2,228,1,at(0,1,0),CARD,14);leaves(236,208,0,3,9)}},
ty:{h:12,r:[-140,-134,280,264],f(){box(256,3,232,1.4,at(0,1.5,0),C.graph,13);for(const s of[-1,1]){box(9,26,232,3,at(s*123.5,13,0),C.graph,13);box(256,26,9,3,at(0,13,s*111.5),C.graph,13)}leaves(234,210,0,4,13)}},
bo:{h:8,r:[-140,-134,280,264],f(){box(256,5,234,2.2,at(0,2.5,0),WOOD,11);leaves(236,208,3,5,8)}},
cl:{h:20,r:[-76,-34,152,66],f(){box(120,7,34,3,at(0,4,0),C.grey,2);lathe([[0,0],[7,0,1],[7,124,1],[0,124]],M(at(-62,10,9),rz(-90)),C.grey,2,32);box(46,10,20,4,at(0,10,-10),C.grey,2);box(112,2,5,1,at(0,8,12),C.dark,13)}},
jr:{h:16,r:[0,-118,262,250],f:book},jl:{h:16,r:[-262,-118,262,250],f:book},
ds:{h:0,r:[-215,-260,430,520],f(){for(let i=-4;i<=4;i++)box(1400,30,119.4,1.1,at(i*137%90,-15,i*120+36),DW[(i+20)%4],11)}},
nb:{h:8,r:[-50,-39,104,84],f(){nbook(C.bronze)}},ng:{h:8,r:[-50,-39,104,84],f(){nbook(C.graph)}},
key:{h:14,r:[-34,-34,68,72],f(){const q=at(0,0,0);lathe([[0,0],[24,0,2],[25,9,3],[21.5,13,1.6]],q,C.grey,2,72);lathe([[21.8,10.5],[20.6,12.6,2],[12,10.6],[0,10.2]],q,C.dark,13,72)}},
pan:{h:30,r:[-130,-74,260,148],f(){box(236,30,120,14,at(0,15,0),C.ivory,13);box(208,6,92,2.6,at(0,29,0),C.graph,14)}}};
const DW=['#80664A','#775B40','#896E51','#7B6047'].map(hex);
const CLOTH=hex('#3C4A40'),CARD=hex('#A58C66'),WOOD=hex('#6E5238');
// стопка листов: верхний ровный, нижние чуть выглядывают
function leaves(w,d,z,y,n){for(let i=0;i<n;i++)box(w-(i<n-1?1.5:3),1,d-(i<n-1?1.5:3),.3,M(at((i*5%3-1)*1.1,y+i*1.15,z+(i*7%4-1.5)*.9),ry((i*3%5-2)*(i<n-1?.16:0))),i%2?C.ivory:C.paper,0)}
// тетрадь сверху: обложка, корешок, белая наклейка
function nbook(c){box(92,7,68,1.2,at(0,3.5,0),c,14);box(11,8,68.6,2.4,at(-41.5,4,0),c===C.graph?C.dark:C.graph,14);box(72,.5,42,.2,at(5,7.3,0),C.paper,0)}
function book(cv=C.graph){const w=240,Z=110,H=7;box(2*w+12,4,2*Z+14,1.8,at(0,2,1),cv,14);
  const pg=s=>p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=max(0,x)/15;return[p[0],-H+t*(2*H-1+5*e*Math.exp(1-e)-.006*x),p[2]]};
  for(const s of[-1,1])for(let i=0;i<9;i++)box(w-11+i*1.3,2*H,2*Z-8+i*.95,.5,at(s*(w/2-5.5+i*.65),4+H-i*1.3,-2.5+i*.3),i%2?C.grey:C.paper,0,pg(s),40)}
function scene(what){G.reset();IT[what].f()}
const SPR=()=>Object.keys(IT);
module.exports={LAY,SPR};
if(require.main===module){const[,,,what,K,out]=process.argv,I=IT[what],[x0,y0,w,h]=I.r;scene(what);const{v,f}=G.mesh(),W=Math.round(w*K),H=Math.round(h*K),F=D-I.h;
  const B=[-1500,1900,-1300],R=Math.hypot(...B)*1.22;   // лампа слева сверху, далеко: свет по рамке почти ровный
  const P=new Float32Array([0,D,0, 1,0,0, 0,0,-1, 0,-1,0, h/2/F,1,-(x0+w/2)/(h/2),(y0+h/2)/(h/2),w/h,...nz([-.8,1,-.28]),...B,R,15,what==='ds'?1:.5,0]);
  fs.writeFileSync(out,Buffer.concat([new Uint32Array([v.length/13,f.length/3,W,H]),P,v,f].map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))));console.log(JSON.stringify(I.r))}

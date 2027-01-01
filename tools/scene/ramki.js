// Рамки раскрытых предметов: вещь под самыми глазами, камера строго сверху. Картинки тянутся по девяти частям (border-image), живой текст лежит внутри.
// python3 tools/scene/stol.py r (SJ=ramki.js) → kabinet/stol/r-<вещь>-<l|d>.webp; отдельно: node tools/scene/ramki.js r <вещь> <точек на единицу> <файл.bin>
'use strict';
const fs=require('fs'),G=require('./model.js'),{C,hex,M,at,rx,ry,rz,nz,box,lathe,cyl,tube}=G,max=Math.max,min=Math.min;
const LAY={r:{k:2,each:1}},D=1150;
// h — высота, на которой единица равна точке; r — кадр [x,y,ш,в]
const IT={
jr:{h:16,r:[0,-118,262,250],f:book},jl:{h:16,r:[-262,-118,262,250],f:book},
key:{h:14,r:[-34,-34,68,72],f(){const q=at(0,0,0);lathe([[0,0],[24,0,2],[25,9,3],[21.5,13,1.6]],q,C.grey,2,72);lathe([[21.8,10.5],[20.6,12.6,2],[12,10.6],[0,10.2]],q,C.dark,13,72)}},
pan:{h:30,r:[-130,-74,260,148],f(){box(236,30,120,14,at(0,15,0),C.ivory,13);box(208,6,92,2.6,at(0,29,0),C.graph,14)}}};
function book(){const w=240,Z=110,H=7;box(2*w+12,4,2*Z+14,1.8,at(0,2,1),C.graph,14);
  const pg=s=>p=>{const x=s*p[0]+w/2,t=(p[1]+H)/(2*H),e=max(0,x)/15;return[p[0],-H+t*(2*H-1+5*e*Math.exp(1-e)-.006*x),p[2]]};
  for(const s of[-1,1])for(let i=0;i<9;i++)box(w-11+i*1.3,2*H,2*Z-8+i*.95,.5,at(s*(w/2-5.5+i*.65),4+H-i*1.3,-2.5+i*.3),i%2?C.grey:C.paper,0,pg(s),40)}
function scene(what){G.reset();IT[what].f()}
const SPR=()=>Object.keys(IT);
module.exports={LAY,SPR};
if(require.main===module){const[,,,what,K,out]=process.argv,I=IT[what],[x0,y0,w,h]=I.r;scene(what);const{v,f}=G.mesh(),W=Math.round(w*K),H=Math.round(h*K),F=D-I.h;
  const B=[-1500,1900,-1300],R=Math.hypot(...B)*1.22;   // лампа слева сверху, далеко: свет по рамке почти ровный
  const P=new Float32Array([0,D,0, 1,0,0, 0,0,-1, 0,-1,0, h/2/F,1,-(x0+w/2)/(h/2),(y0+h/2)/(h/2),w/h,...nz([-.8,1,-.28]),...B,R,15,.5,0]);
  fs.writeFileSync(out,Buffer.concat([new Uint32Array([v.length/13,f.length/3,W,H]),P,v,f].map(a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength))));console.log(JSON.stringify(I.r))}

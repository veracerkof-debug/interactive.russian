// Учебник-книга кабинета (tools/kabinet_kniga.js → kabinet/kniga/): номера страниц, полнота, нет ответов. node tools/test/kabinet-kniga.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),D=path.join(R,'kabinet/kniga/');require('../kabinet_kniga.js');
let fail=0;const check=(c,t)=>{console.log((c?'ok: ':'ОШИБКА: ')+t);if(!c)fail++},ix=JSON.parse(fs.readFileSync(D+'index.json','utf8')),course=require('../lib/course.js').load();
let prev=0,rep=0,num=[],raw=[],ex=0,les=0,keys=0,low=[];
for(const p of ix.parts)for(const c of p.ch){if(c.p!==prev+1&&prev)num.push(c.id);prev=c.p;let n=0;for(const l of c.les){les++;if(/_r$/.test(l[0]))rep++;const t=fs.readFileSync(D+l[0]+'.json','utf8'),o=JSON.parse(t),a=[...o.h.matchAll(/data-p="(\d+)"/g)].map(x=>+x[1]).concat(o.pe?[o.pe]:[],o.ex.filter(e=>e.m&1).map(e=>e.p));
    if(a[0]!==l[2]||l[2]!==prev+1||(o.pe||0)!==l[3])num.push(l[0]);for(const x of a){if(x<prev||x>prev+1)num.push(l[0]+':'+x);prev=x}
    if(/\[\[|\{\{|undefined|¤/.test(t))raw.push(l[0]);if(/"key"\s*:|Ответы? \(для учителя/.test(t))keys++;n+=o.ex.length;if(!o.h&&!/_r$/.test(o.id)||!o.t)low.push(l[0])}
  // каждое упражнение главы есть в книге
  const s=f=>{const q=path.join(R,'src/chapters',c.id,f);return fs.existsSync(q)?(fs.readFileSync(q,'utf8').match(/^\s*\{n:\d+,l:/gm)||[]).length:0},w=s('classic.js')+s('adv.js');ex+=n;if(w&&n<w*.98)low.push(c.id+' '+n+' из '+w)}
check(!num.length,'номера страниц идут подряд и совпадают с содержанием'+(num.length?': '+num.slice(0,6):''));check(prev===ix.total,'последняя страница '+prev);check(!raw.length,'нет неразобранной разметки'+(raw.length?': '+raw.slice(0,6):''));
check(!keys,'ответов нет');check(!low.length,'уроков '+les+', упражнений '+ex+', ничего не пропало'+(low.length?': '+low.slice(0,6):''));check(les-rep===Object.keys(course.LES).length,'все уроки учебника на месте');process.exit(fail?1:0);

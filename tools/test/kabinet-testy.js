// Тренажёр и тест на страницах учебника-книги: во всех главах вопросы собираются целиком, верный ответ принимается. node tools/test/kabinet-testy.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../../kabinet/');
global.window=global;global.location={};global.localStorage={getItem:()=>null,setItem(){}};global.addEventListener=()=>{};global.document={addEventListener(){},querySelector:()=>null,currentScript:{src:'kabinet/kniga.js'},createElement:()=>({style:{}})};
global.fetch=async u=>{const f=R+String(u).replace(/^.*?kabinet\//,'');return fs.existsSync(f)?{ok:true,json:async()=>JSON.parse(fs.readFileSync(f))}:{ok:false,status:404}};
if(!fs.existsSync(R+'kniga/index.json'))require('../kabinet_kniga.js');
(0,eval)(fs.readFileSync(R+'kniga.js','utf8'));
(async()=>{const B=window.KabBook;await B.ready();const ix=JSON.parse(fs.readFileSync(R+'kniga/index.json'));let n=0,bad=[];
  for(const p of ix.parts)for(const c of p.ch)for(const l of c.les)for(const s of['tr','te']){const q=(await B._q.quiz(l[0]+':'+s)).q;if(!q.length)bad.push(l[0]+':'+s+' пусто');
    for(const x of q){n++;const id=l[0]+':'+s+' '+x.q.slice(0,40);if(/\{\w\}/.test(x.q+x.w))bad.push('подстановка: '+id);if(!B._q.right(x,Array.isArray(x.a)&&x.k==='type'?x.a[0]:x.a))bad.push('верный ответ не принят: '+id);if(x.k==='one'&&!x.o.includes(x.a))bad.push('нет верного варианта: '+id);if(x.k==='type'&&B._q.right(x,'#'))bad.push('принят любой ответ: '+id)}}
  console.log('вопросов проверено: '+n);bad.slice(0,20).forEach(x=>console.log('ОШИБКА '+x));process.exit(bad.length?1:0)})();

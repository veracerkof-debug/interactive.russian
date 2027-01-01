#!/usr/bin/env node
// Собирает из исходников учебника данные для заданий кабинета «Natija» (kabinet/zadanie/data/<глава>.json + index.json).
// Берёт ТОЛЬКО: теорию уроков (lessons[].h, hint), банк тренажёра (простые «выбери ответ») и тесты (tests.js).
// Ключей классических упражнений (key) и самих упражнений в данных нет. Запуск: node tools/kabinet_zadaniya.js
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'..'),CH=path.join(ROOT,'src/chapters'),OUT=path.join(ROOT,'kabinet/zadanie/data');
fs.mkdirSync(OUT,{recursive:true});
const ORDER=['lessons.js','bank.js','classic.js','tests.js','labs.js','index.js','workshop.js'];
const acc=s=>typeof s==='string'?s.replace(/¤/g,'\u0301'):Array.isArray(s)?s.map(acc):s&&typeof s==='object'?Object.fromEntries(Object.entries(s).map(([k,v])=>[k,acc(v)])):s;
// теория: убрать схемы-вставки, ссылки [[id|текст]] → текст, кнопки, обработчики и лишние атрибуты
function clean(h){return String(h||'').replace(/\{\{[^}]*\}\}/g,'').replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g,'$1').replace(/\[\[([^\]]*)\]\]/g,'$1')
 .replace(/<button[\s\S]*?<\/button>/g,'').replace(/<script[\s\S]*?<\/script>/g,'').replace(/\son\w+="[^"]*"/g,'').replace(/\sstyle="[^"]*"/g,'').replace(/\sdata-[\w-]+="[^"]*"/g,'')
 .replace(/<div class="h"[^>]*>\s*<\/div>/g,'').replace(/\n\s*\n/g,'\n').trim()}
function load(id){
 const dir=path.join(CH,id);if(!fs.existsSync(path.join(dir,'lessons.js'))||!fs.existsSync(path.join(dir,'tests.js')))return null;
 const ctx={CHAPTERS:{},console,shuffle:a=>a,esc:s=>s};vm.createContext(ctx);
 for(const f of ORDER){const p=path.join(dir,f);if(!fs.existsSync(p))continue;
  try{vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p})}catch(e){if(f==='lessons.js'||f==='tests.js'||f==='bank.js')throw new Error(id+'/'+f+': '+e.message)}}
 if(ctx.CHAPTERS[id])return ctx.CHAPTERS[id];
 try{return vm.runInContext('typeof '+id.toUpperCase()+'!=="undefined"?'+id.toUpperCase()+':null',ctx)}catch(e){return null}
}
const idx=[],skipped=[];
for(const id of fs.readdirSync(CH).sort()){
 let c;try{c=load(id)}catch(e){skipped.push(id+': '+e.message);continue}
 if(!c||!c.lessons||!c.tests){skipped.push(id+': нет данных');continue}
 const les=c.lessons.map((l,i)=>({n:i+1,t:l.t,hint:acc(l.hint||''),h:acc(clean(l.h))}));
 const bankN=(c.bank||[]).map(b=>b&&!b.opts&&id==='nn'?Object.assign({},b,{opts:['н','нн']}):Array.isArray(b)?{w:b[0],a:b[1],why:b[2],l:b[3],opts:b[4]||['н','нн'],q:b[5]||''}:b);
 const train=bankN.filter(b=>b&&typeof b.w==='string'&&typeof b.a==='string'&&Array.isArray(b.opts)&&b.opts.includes(b.a)&&b.opts.length>=2&&!b.mt)
  .map(b=>({l:b.l,q:b.q||'',w:acc(b.w),a:acc(b.a),o:acc(b.opts),why:acc(b.why||'')}));
 const tests=acc(c.tests).filter(s=>s&&['one','many','type','sort'].includes(s.k)).map(s=>{const o={l:s.l,k:s.k,q:s.q};
  for(const k of ['n','cats','o','a','why','items'])if(s[k]!==undefined)o[k]=s[k];return o});
 const data={id,t:c.t,les,train,tests};
 fs.writeFileSync(path.join(OUT,id+'.json'),JSON.stringify(data));
 idx.push({id,t:c.t,les:les.map(l=>[l.n,l.t]),nTrain:train.length,nTest:tests.length,
  tpl:les.map(l=>tests.filter(s=>s.l===l.n).length)});
}
fs.writeFileSync(path.join(OUT,'index.json'),JSON.stringify({v:1,chapters:idx}));
const sz=fs.readdirSync(OUT).reduce((a,f)=>a+fs.statSync(path.join(OUT,f)).size,0);
console.log('глав:',idx.length,'размер, КБ:',Math.round(sz/1024),skipped.length?'\nпропущено:\n'+skipped.join('\n'):'');
require('./kabinet_kniga.js');   // и учебник-книга для кабинета (kabinet/kniga/)

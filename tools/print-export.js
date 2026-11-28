#!/usr/bin/env node
// Рендер печатной книги в Chromium: PDF и/или дамп DOM для FB2.
//   node tools/print-export.js <книга.html> [--pdf out.pdf] [--dom out.html]
// Нужен playwright (в окружении есть). Книга — результат tools/print.py.
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
(async()=>{
 const a=process.argv.slice(2);const src=path.resolve(a[0]);
 const opt=n=>{const i=a.indexOf(n);return i>=0?path.resolve(a[i+1]):null};
 const pdf=opt('--pdf'),dom=opt('--dom');
 const b=await chromium.launch();const p=await b.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+src,{waitUntil:'load',timeout:300000});await p.waitForSelector('.prpart,.prch',{timeout:300000});
 if(errs.length){console.error('Ошибки страницы:',errs);process.exit(2)}
 if(dom){fs.writeFileSync(dom,await p.$eval('#app',e=>e.innerHTML));console.log('DOM →',dom)}
 if(pdf){await p.pdf({path:pdf,format:'A4',preferCSSPageSize:true,printBackground:true,timeout:0});console.log('PDF →',pdf)}
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});

// Постепенная загрузка: главная открывается без тяжёлых кусков, нужный кусок главы грузится срочно, остальные — в фоне, сбой не ломает сайт.
// Запуск: node tools/test/lazy.js   (после python3 tools/build.py; нужен playwright)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'../..');const T=path.join(ROOT,'dist','_lazy.html');const U='file://'+T;
const ok=[],fail=[];const check=(c,msg)=>(c?ok:fail).push(msg);
(async()=>{
 fs.writeFileSync(T,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+fs.readFileSync(path.join(ROOT,'dist/index.html'),'utf8')+'</body></html>');
 const b=await chromium.launch();const errs=[];
 const mk=async(opts={})=>{const ctx=await b.newContext({viewport:{width:400,height:900}});const q=await ctx.newPage();const reqs=[];
  q.on('pageerror',e=>errs.push(e.message));q.on('request',r=>{const m=r.url().match(/\/chunks\/([^/]+)\.js$/);if(m)reqs.push(m[1].replace(/\.[0-9a-f]{8}$/,''))});return {ctx,q,reqs}};
 // 1. главная: ни одного куска сразу
 {const {ctx,q,reqs}=await mk();
  await q.goto(U+'#home');await q.reload();await q.waitForSelector('.trail',{timeout:20000});
  check(reqs.length===0,'главная открывается без загрузки кусков (запрошено: '+reqs.length+')');
  check(!!await q.$('.trail'),'содержание нарисовано до фоновой загрузки');
  await q.waitForTimeout(2600);
  check(reqs.length>3,'после запуска куски подгружаются в фоне ('+reqs.length+')');
  check(reqs.slice(0,3).every(x=>x.endsWith('.classic')),'в фоне сначала упражнения глав');
  await ctx.close();}
 // 2. открытая глава: её упражнения — первыми; экран «загрузка» и затем упражнения (кусок задержан)
 {const {ctx,q,reqs}=await mk();
  await q.route('**/chunks/prichastie.classic.*.js',async r=>{await new Promise(x=>setTimeout(x,4000));r.continue()});
  await q.goto(U+'#ch-prichastie/classic',{waitUntil:'commit'});await q.waitForSelector('.kzload',{timeout:15000}).catch(()=>{});
  check(reqs[0]==='prichastie.classic','открытая глава запрашивает свои упражнения первыми ('+reqs[0]+')');
  check((await q.innerText('#app')).includes('загружаются'),'пока кусок идёт — экран «загружаются», а не пустота');
  check(!!await q.$('.kzload'),'у экрана загрузки есть оформление');
  await q.waitForSelector('[data-clg]',{timeout:20000});
  check((await q.$$('[data-clg]')).length>=4,'после загрузки меню подтем на экране');
  await ctx.close();}
 // 3. вкладка «Упражнения» есть и до загрузки (число упражнений известно из метаданных)
 {const {ctx,q}=await mk();
  await q.route('**/chunks/prichastie.classic.*.js',async r=>{await new Promise(x=>setTimeout(x,3000));r.continue()});
  await q.goto(U+'#ch-prichastie/theory',{waitUntil:'commit'});await q.waitForSelector('[data-tab]',{timeout:15000});
  check(!!await q.$('[data-tab="classic"]'),'вкладка «Упражнения» видна, пока упражнения не загружены');
  await ctx.close();}
 // 4. сбой загрузки: понятное сообщение и «Повторить»
 {const {ctx,q}=await mk();let n=0;
  await q.route('**/chunks/prichastie.classic.*.js',r=>{n++;if(n===1)r.abort();else r.continue()});
  await q.goto(U+'#ch-prichastie/classic');await q.waitForSelector('[data-kzretry]',{timeout:15000});
  check((await q.innerText('#app')).includes('Не получилось загрузить'),'сбой: сообщение «Не получилось загрузить»');
  await q.click('[data-kzretry]');await q.waitForSelector('[data-clg]',{timeout:15000});
  check(true,'«Повторить» догружает упражнения');
  await ctx.close();}
 // 5. поиск упражнения по номеру ждёт куски и затем находит
 {const {ctx,q}=await mk();
  await q.goto(U+'#toc');await q.reload();await q.fill('#q','5.6.12');
  await q.waitForSelector('[data-exgo="prichastie:12"]',{timeout:20000});
  check(true,'поиск упражнения по номеру находит после загрузки');
  await ctx.close();}
 // 6. «Углублённо»: включение запрашивает данные главы, до прихода — «загружается»
 {const {ctx,q,reqs}=await mk();
  await q.route('**/chunks/glag.adv.*.js',async r=>{await new Promise(x=>setTimeout(x,1500));r.continue()});
  await q.goto(U+'#ch-glag');await q.reload();await q.waitForSelector('[data-adv]');await q.click('[data-adv]');await q.evaluate(()=>{location.hash='#ch-glag/theory'});await q.waitForTimeout(300);
  check(reqs.includes('glag.adv'),'«Углублённо»: данные главы запрошены');
  check((await q.innerText('#app')).includes('загружается'),'«Углублённо»: пока идёт загрузка — понятная пометка');
  await q.waitForSelector('.advbox .h',{timeout:20000});
  check((await q.$$('.advbox')).length>0,'«Углублённо»: после загрузки блоки появляются');
  await ctx.close();}
 // 7. большой словарь грузится при открытии словаря
 {const {ctx,q,reqs}=await mk();
  await q.goto(U+'#dict');await q.reload();await q.waitForSelector('#bq',{timeout:20000});
  check(reqs.includes('big.big'),'словарь: большой словарь запрошен и загружен');
  await q.fill('#bq','кафтан');await q.waitForTimeout(150);
  check((await q.innerText('#blist')).replace(/\u0301/g,'').toLowerCase().includes('кафтан'),'словарь: поиск по большому словарю работает');
  await ctx.close();}
 errs.forEach(e=>fail.push('JS: '+e));
 ok.forEach(m=>console.log('  ✓ '+m));fail.forEach(m=>console.log('  ✗ '+m));
 console.log(fail.length?`Ошибок: ${fail.length}`:`Постепенная загрузка работает (${ok.length} проверок)`);
 fs.unlinkSync(T);await b.close();process.exit(fail.length?1:0);
})();

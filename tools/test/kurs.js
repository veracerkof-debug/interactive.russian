// Проверка «Курса» (python3 tools/build.py --variant kurs → dist/kurs.html): главная, уроки, три шага урока, тест, вёрстка при трёх ширинах.
// Запуск: node tools/test/kurs.js   (нужен playwright)
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ROOT=path.resolve(__dirname,'../..');const T=path.join(ROOT,'dist','_kurs.html');const U='file://'+T;
const ok=[],fail=[];const check=(c,msg)=>(c?ok:fail).push(msg);
(async()=>{
 fs.writeFileSync(T,'<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>'+fs.readFileSync(path.join(ROOT,'dist/kurs.html'),'utf8')+'</body></html>');
 const b=await chromium.launch();const errs=[];
 const ctx=await b.newContext({viewport:{width:400,height:900}});await ctx.addInitScript(()=>{window.__EAGER=1});const q=await ctx.newPage();q.on('pageerror',e=>errs.push(e.message));
 const hash=()=>q.evaluate(()=>location.hash);
 await q.goto(U+'#home');await q.reload();
 check((await q.title())==='Интерактивный курсъ','заголовок: «Интерактивный курсъ»');
 check(!!await q.$('.hmcont[data-kgo]')&&(await q.innerText('.hmcont')).includes('урок 1 из'),'главная: одна кнопка «Начать» с номером урока');
 check((await q.$$('#tabbar button')).length===4&&(await q.innerText('#tabbar')).includes('Уроки')&&(await q.innerText('#tabbar')).includes('Словарь'),'панель: Курс · Уроки · Словарь · Я');
 check((await q.innerText('.hbrand')).includes('курс')&&!!await q.$('.hmother'),'шапка: «Интерактивный курс», ссылка на «Интерактивный русский»');
 await q.click('.hmcont[data-kgo]');await q.waitForTimeout(150);
 check((await hash()).startsWith('#k-')&&!!await q.$('.kph')&&!!await q.$('.bktext .bkles.on'),'«Начать» открывает урок: шаги и теория');
 check(await q.evaluate(()=>[...document.querySelectorAll('.kph button')].map(b=>b.dataset.kph).join()==='read,train,check'),'три шага: читать, потренироваться, проверить себя');
 check((await q.$$('.kexd')).length>0,'урок: упражнения в тетрадь прямо в уроке');
 await q.click('.kexd summary >> nth=0');await q.click('.kexd[open] [data-cldone]');await q.waitForTimeout(100);
 check(!!await q.$('.kexd .exn.dn')&&!!await q.$('.kexd[open]'),'упражнение: отметка «сделано», упражнение остаётся раскрытым');
 check(!!await q.$('.kph button[aria-current="step"]'),'шаги урока: текущий шаг отмечен');
 check(await q.evaluate(()=>!/Ответ:|Ключ/.test(document.querySelector('.kex').innerText)),'упражнения урока: ответов нет');
 await q.click('.knext [data-kph="train"]');await q.waitForTimeout(150);
 check((await hash()).endsWith('/train')&&!!await q.$('#trainer .card'),'«Потренироваться»: задания этого урока, без анкеты');
 check(!(await q.$('[data-trgo]')),'тренажёр урока запущен сразу');
 await q.click('#trainer [data-trp]');await q.waitForTimeout(100);
 check(!!await q.$('#trainer .aa'),'ответ тренажёра: разбор');
 await q.click('.knext [data-kph="check"]');await q.waitForTimeout(150);
 check((await hash()).endsWith('/check')&&!!await q.$('#tests'),'«Проверить себя»: тест урока');
 await q.goto(U+'#home');await q.reload();await q.fill('#kq','ударен');await q.waitForTimeout(80);
 check((await q.$$('#kres button')).length>0,'главная: поиск урока');
 await q.goto(U+'#klist');await q.reload();
 check(!!await q.$('.klegend'),'«Уроки»: подпись уровней');
 check((await q.$$('.kstep')).length===14&&(await q.$$('.krow')).length>5,'«Уроки»: 14 ступеней, список уроков');
 await q.evaluate(()=>document.querySelectorAll('details.kstep').forEach(d=>d.open=true));
 check((await q.$$('.krow')).length>=300,'«Уроки»: все уроки курса в списке');
 await q.click('.krow >> nth=1');await q.waitForTimeout(150);
 check((await hash()).startsWith('#k-')&&!!await q.$('.kph'),'урок из списка открывается');
 await q.goto(U+'#k-zv1/check');await q.reload();
 check((await hash())==='#k-zv1/check'&&!!await q.$('.kph'),'адрес урока и шага открывается сразу');
 await q.goto(U+'#about');await q.reload();
 check(!!await q.$('.about'),'страница автора открывается');
 await ctx.close();
 for(const W of [360,768,1280]){
  const p=await b.newPage({viewport:{width:W,height:900}});await p.addInitScript(()=>{window.__EAGER=1});p.on('pageerror',e=>errs.push(W+' '+e.message));
  for(const h of ['home','klist','k-zv1','k-zv1/train','k-zv1/check','me','dict']){
   await p.goto(U+'#'+h);await p.reload();await p.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await p.waitForTimeout(40);
   const r=await p.evaluate(()=>{const vw=document.documentElement.clientWidth;const out=[];if(document.documentElement.scrollWidth>vw+1)out.push('page '+document.documentElement.scrollWidth);
    document.querySelectorAll('#app *').forEach(el=>{for(let e=el;e;e=e.parentElement){const o=getComputedStyle(e).overflowX;if(o==='auto'||o==='scroll')return}const x=el.getBoundingClientRect();if(x.width&&x.right>vw+1)out.push(el.tagName+'.'+el.className+' '+Math.round(x.right))});return [...new Set(out)].slice(0,4)});
   check(!r.length,`вёрстка ${W}px #${h}`+(r.length?': '+r.join('; '):''));
  }
  await p.close();
 }
 errs.forEach(e=>fail.push('JS: '+e));
 ok.forEach(m=>console.log('  ✓ '+m));fail.forEach(m=>console.log('  ✗ '+m));
 console.log(fail.length?`Ошибок: ${fail.length}`:`Курс работает (${ok.length} проверок)`);
 fs.unlinkSync(T);await b.close();process.exit(fail.length?1:0);
})();

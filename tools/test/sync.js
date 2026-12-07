// Синхронизация теории и упражнений по подтемам (решение 36): из третьего раздела урока 4 «Звуков и букв» — к подтеме «Буквы е, ё, ю, я»
// и обратно к первому разделу этой подтемы. Запуск: node tools/test/sync.js  (после python3 tools/build.py; нужен playwright)
const {chromium}=require('playwright');const path=require('path');const U='file://'+path.resolve(__dirname,'../../dist/index.html')+'?eager';
(async()=>{const b=await chromium.launch();const q=await(await b.newContext({viewport:{width:400,height:800}})).newPage();const errs=[],fail=[];q.on('pageerror',e=>errs.push(e.message));
 const chk=(c,m)=>{console.log((c?'  ✓ ':'  ✗ ')+m);if(!c)fail.push(m)};
 await q.goto(U+'#ch-zvuki/theory/zv4');await q.waitForTimeout(1500);
 await q.evaluate(()=>document.getElementById('zv4-s2').scrollIntoView());await q.waitForTimeout(300);
 await q.click('.tabbar [data-tab="classic"]');await q.waitForTimeout(800);
 const top=await q.evaluate(()=>{const hs=[...document.querySelectorAll('h4.clsub')];return hs.filter(h=>h.getBoundingClientRect().top>=-5).map(h=>h.textContent)[0]});
 chk(top==='Буквы е, ё, ю, я','из раздела «Двойная роль е, ё, ю, я» — к подтеме упражнений ('+top+')');
 const dup=await q.evaluate(()=>{const t=[...document.querySelectorAll('h4.clsub')].map(h=>h.textContent);return t.length-new Set(t).size});
 chk(dup===0,'заголовок подтемы не повторяется');
 await q.click('.tabbar [data-tab="theory"]');await q.waitForTimeout(800);
 const t2=await q.evaluate(()=>{const h=document.getElementById('zv4-s0');return Math.round(h.getBoundingClientRect().top)});
 chk(t2>=-5&&t2<200,'обратно в теорию — к первому разделу этой подтемы ('+t2+')');
 chk(!errs.length,'ошибок JS нет '+errs.join(';'));
 await b.close();console.log(fail.length?'Не прошло: '+fail.length:'Синхронизация работает');process.exit(fail.length?1:0)})();

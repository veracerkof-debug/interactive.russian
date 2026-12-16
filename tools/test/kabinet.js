// Проверка демо «Natija» (kabinet/): все роли и вкладки открываются без ошибок при трёх масштабах и трёх ширинах; ничего не вылезает за экран.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;
 for(const w of [360,768,1280]){const ctx=await b.newContext({viewport:{width:w,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+path.resolve('kabinet/index.html'));
  for(const sc of ['bs','center','school']){await p.selectOption('#scale',sc);
   for(const role of ['dir','tea','stu','par']){await p.click(`[data-role=${role}]`);
    const tabs=await p.$$eval('#tabs button',x=>x.map(e=>e.dataset.tab));
    for(const t of tabs){await p.click(`[data-tab=${t}]`);await p.waitForTimeout(30);
     const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
     if(ov>2){console.log('ПЕРЕПОЛНЕНИЕ',w,sc,role,t,ov);bad++}}}}
  if(errs.length){console.log('ОШИБКИ',w,[...new Set(errs)].slice(0,5));bad++}
  await ctx.close()}
 await b.close();console.log(bad?'есть замечания: '+bad:'kabinet: всё в порядке');process.exit(bad?1:0)})();

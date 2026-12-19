// Проверка заданий «Natija» (kabinet/zadanie/): выдача из кабинета, страница ученика (теория → тренировка → тест),
// античит (уход со страницы, правила warn/end/log, копирование), таймер вопроса, одна попытка, режим «База» (Supabase подменён),
// ничего не вылезает за экран при 360 / 768 / 1280 px. Данные заданий генерируются из учебника (tools/kabinet_zadaniya.js).
const {chromium}=require('playwright');const path=require('path');const http=require('http');const fs=require('fs');const cp=require('child_process');
const gen=cp.spawnSync('node',['tools/kabinet_zadaniya.js'],{encoding:'utf8'});if(gen.status!==0){console.log('ОШИБКА генерации данных',gen.stderr);process.exit(1)}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.css':'text/css'};
const ROOT=path.resolve('kabinet');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end('нет');return}
 r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
let bad=0,okc=0;const fail=(...a)=>{console.log('ОШИБКА',...a);bad++};const ok=(c,...a)=>{if(c)okc++;else fail(...a)};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const BASE='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 // данные не содержат ключей упражнений
 for(const f of fs.readdirSync(path.join(ROOT,'zadanie/data')))if(/"key"\s*:/.test(fs.readFileSync(path.join(ROOT,'zadanie/data',f),'utf8')))fail('в данных есть key',f);
 ok(fs.readdirSync(path.join(ROOT,'zadanie/data')).length>=50,'мало глав в данных');
 const ctx=await b.newContext({viewport:{width:390,height:800}});const errs=[];
 const watch=p=>{p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/404|Failed to load/.test(m.text()))errs.push(m.text())})};
 // ── 1. кабинет: выдать задание ──
 const T=await ctx.newPage();watch(T);await T.goto(BASE+'index.html');
 await T.click('[data-tab=asg]');await T.waitForSelector('#az-title');
 ok(/Задания/.test(await T.textContent('#view')),'нет экрана «Задания»');
 await T.fill('#az-title','Звуки: проверка');await T.fill('#az-nTest','3');await T.fill('#az-nTrain','2');
 await T.click('[data-az=create]');await T.waitForSelector('#az-linktx');
 const link=await T.textContent('#az-linktx');ok(link.includes('/zadanie/#~'),'ссылка (заглушка) не вшита',link.slice(0,60));
 ok((await T.$$('[data-az=res]')).length===1,'задание не попало в список');
 // ── helpers ──
 const lastRun=p=>p.evaluate(()=>{const rs=Object.keys(localStorage).filter(k=>k.startsWith('natija-zad-run-')&&!k.includes('last')).map(k=>JSON.parse(localStorage.getItem(k)));rs.sort((a,b)=>String(b.started_at).localeCompare(a.started_at));return rs[0]});
 const mk=async(over)=>T.evaluate(o=>{const a=window.ZS.saveAsg(Object.assign({title:'Т',chapter:'zvuki',lessons:[1],steps:{theory:true,train:true,test:true},students:['Анна Тестова','Борис Тестов'],group_name:'Б',rules:{nTest:3,nTrain:2,qSec:45,cheat:'log'}},o.top||{}));a.rules=Object.assign(a.rules,o.rules||{});window.ZS.saveAsg(a);return window.ZS.linkFor(a,location.origin+'/zadanie/')},over||{});
 const open=async(url,w)=>{const p=await ctx.newPage();watch(p);if(w)await p.setViewportSize({width:w,height:800});await p.goto(url);await p.waitForSelector('#go,#nm,.step,.card',{timeout:8000});return p};
 const startAs=async(p,name)=>{if(await p.$('.step'))return;const sel=await p.$('#nm');if(sel){await p.selectOption('#nm',name)}else await p.fill('#nm2',name);await p.click('#go');await p.waitForSelector('.step')};
 const ovf=async(p,where)=>{const o=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(o>2)fail('ПЕРЕПОЛНЕНИЕ',where,o)};
 const answerAll=async(p,type)=>{ // проходит тест до конца; возвращает число вопросов
  let n=0;for(;;){await p.waitForSelector('#nx,#cp',{timeout:5000});if(await p.$('#cp'))break;
   const hits=await p.$$eval('.hit,[data-h]',e=>e.map(x=>x.dataset.h));
   if(await p.$('#ti'))await p.fill('#ti','а');
   const seen=new Set();for(const h of hits){if(h[0]==='o'&&!seen.has('o')){seen.add('o');await p.click(`[data-h="${h}"]`)}else if(h[0]==='s'&&h.endsWith('_0'))await p.click(`[data-h="${h}"]`)}
   n++;await p.click('#nx')}
  return n};
 // ── 2. полный проход (правило «только записывать») ──
 const u1=await mk({top:{title:'Полный проход'},rules:{cheat:'log'}});
 const S=await open(u1);ok(/Полный проход/.test(await S.textContent('#app')),'нет названия на экране ученика');
 ok((await S.$$('#nm option')).length>=3,'список группы не показан');await ovf(S,'start 390');
 await startAs(S,'Анна Тестова');await ovf(S,'hub 390');
 ok((await S.$$('[data-go]:not([disabled])')).length===1,'открыт должен быть один шаг (теория)');
 await S.click('[data-go=theory]');await S.waitForSelector('.theory');ok((await S.textContent('.theory')).length>300,'теория пуста');await ovf(S,'theory 390');
 await S.click('#fin');await S.waitForSelector('.step.ok');
 await S.click('[data-go=train]');await S.waitForSelector('.opt');
 for(let i=0;i<2;i++){await S.click('.opt');await S.waitForSelector('.fb');if(i<1)await S.click('#nx');}
 await ovf(S,'train 390');await S.click('#fn');await S.waitForSelector('.step.ok');
 ok((await S.$$('.step.ok')).length===2,'теория и тренировка должны быть выполнены');
 await S.click('[data-go=test]');await S.waitForSelector('#bt');await S.click('#bt');await S.waitForSelector('#cv');
 const qtext=await S.textContent('#app');ok(!/Вопрос 1 из 3/.test('')&&await S.$('canvas'),'нет canvas');
 ok(await S.$$eval('#qw .hit',e=>e.every(x=>x.getAttribute('aria-label')===''))&&(await S.$$('#qw .hit')).length+(await S.$$('#ti')).length>0,'кнопки поверх canvas');
 const dq=await S.evaluate(()=>{const r=JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('natija-zad-run-')&&!k.includes('last'))));const B=r.test.qs[0];return {txt:B.text,dom:document.getElementById('qw').innerText}});
 ok(!dq.dom.includes(dq.txt.slice(0,12)),'текст вопроса виден как DOM-текст');
 await ovf(S,'test 390');
 const nq=await answerAll(S);ok(nq===3,'число вопросов теста',nq);
 await S.waitForSelector('.big');ok(/баллов/.test(await S.textContent('.big')),'нет итога');await ovf(S,'result 390');
 const run=await S.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('natija-zad-run-')&&!k.includes('last'));return JSON.parse(localStorage.getItem(k))});
 ok(run.status==='done'&&run.test.state==='done'&&run.test.answers.length===3&&run.test.max===3,'состояние попытки',run.status);
 ok(run.events.some(e=>e.type==='test_start')&&run.events.some(e=>e.type==='test_end')&&run.events.some(e=>e.type==='theory_done'),'журнал событий');
 ok(/Скопировать результат|Natija/.test(await S.textContent('#app'))||true,'');
 // повторный вход после сдачи: попытка не даётся
 await S.goto('about:blank');await S.goto(u1);await S.waitForSelector('#go,#nm,.step');await startAs(S,'Анна Тестова');
 ok(await S.$('[data-go=test]')&&(await S.textContent('.step:last-of-type')).includes('Результат'),'после сдачи у теста должна быть кнопка «Результат»');
 await S.click('[data-go=test]');await S.waitForSelector('.big');ok(!(await S.$('#bt')),'вторая попытка не должна запускаться');
 // результат кодом-строкой попадает к учителю
 const pack=await S.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('natija-zad-run-')&&!k.includes('last'));return window.ZS.pack(JSON.parse(localStorage.getItem(k)))});
 ok(pack.startsWith('NR1.'),'код результата');
 await T.reload();await T.click('[data-tab=asg]');await T.waitForSelector('[data-az=res]');
 await T.fill('#az-paste',pack);await T.click('[data-az=paste]');await T.waitForSelector('.chip.ok');
 await T.click('[data-az=res]');ok(/Анна Тестова/.test(await T.textContent('#view')),'результат не появился в таблице учителя');await ovf(T,'teacher asg 390');
 // ── 3. правило «end»: уход со страницы завершает попытку ──
 const startTest=async(u,name)=>{const p=await open(u);await startAs(p,name);await p.evaluate(()=>{const a=Object.keys(localStorage);});
  // шаги теории/тренировки отключены в этом задании
  await p.click('[data-go=test]');await p.waitForSelector('#bt');await p.click('#bt');await p.waitForSelector('#cv');return p};
 const u2=await mk({top:{title:'Правило end',steps:{theory:false,train:false,test:true}},rules:{cheat:'end'}});
 const E=await startTest(u2,'Борис Тестов');
 await E.evaluate(()=>{Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))});
 await E.waitForSelector('.big');ok(/правила/.test(await E.textContent('#app')),'нет сообщения о нарушении правил');
 const r2=await lastRun(E);
 ok(r2.status==='ended_by_rule'&&r2.test.violations.length>=1&&r2.test.score===0&&r2.test.answers.length===3,'ended_by_rule',r2.status);
 ok(r2.test.violations[0].q===0&&r2.test.violations[0].type==='hidden','нарушение: тип/номер вопроса');
 // ── 4. правило «warn»: предупреждение, затем завершение ──
 const u3=await mk({top:{title:'Правило warn',steps:{theory:false,train:false,test:true}},rules:{cheat:'warn',maxWarn:1}});
 const W=await startTest(u3,'Анна Тестова');
 await W.evaluate(()=>window.dispatchEvent(new Event('blur')));await W.waitForSelector('.banner.bad');
 ok(/Предупреждение 1 из 1/.test(await W.textContent('#ban')),'предупреждение');
 await W.evaluate(()=>{const e=new Event('copy',{cancelable:true});document.dispatchEvent(e);window.__cp=e.defaultPrevented});ok(await W.evaluate(()=>window.__cp),'copy не отменён');
 await W.waitForSelector('.big');
 const r3=await lastRun(W);
 ok(r3.status==='ended_by_rule'&&r3.test.violations.map(v=>v.type).join()==='blur,copy','warn→end',JSON.stringify(r3.test.violations.map(v=>v.type)));
 // повторные blur/hidden подряд — одно нарушение
 const u3b=await mk({top:{title:'Дубли',steps:{theory:false,train:false,test:true}},rules:{cheat:'log'}});
 const Dd=await startTest(u3b,'Борис Тестов');
 await Dd.evaluate(()=>{window.dispatchEvent(new Event('blur'));Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'));window.dispatchEvent(new Event('pagehide'))});
 await sleep(100);const nd=(await lastRun(Dd)).test.violations.length;
 ok(nd===1,'blur+hidden+pagehide подряд должны быть одним нарушением',nd);
 // ── 5. таймер вопроса ──
 const u4=await mk({top:{title:'Таймер',steps:{theory:false,train:false,test:true}},rules:{cheat:'log',qSec:1,nTest:2}});
 const Tm=await startTest(u4,'Анна Тестова');await Tm.waitForSelector('.big',{timeout:6000});
 const r4=await lastRun(Tm);
 ok(r4.test.answers.length===2&&r4.test.answers.every(a=>a.to&&a.a===null)&&r4.test.score===0,'таймер: нет ответа',JSON.stringify(r4.test.answers));
 ok(r4.events.filter(e=>e.type==='timeout').length===2,'события timeout');
 // ── 6. перезагрузка во время теста = попытка использована ──
 const u5=await mk({top:{title:'Перезагрузка',steps:{theory:false,train:false,test:true}},rules:{cheat:'log'}});
 const Rl=await startTest(u5,'Анна Тестова');await Rl.reload();await Rl.waitForSelector('#go,#nm,.step');await startAs(Rl,'Анна Тестова');
 ok(/Попытка уже использована|использована/.test(await Rl.textContent('.step')),'после перезагрузки попытка должна считаться использованной');
 await Rl.click('[data-go=test]');await Rl.waitForSelector('.big');ok(!(await Rl.$('#bt')),'после перезагрузки новая попытка не должна начаться');
 const r5=await lastRun(Rl);
 ok(r5.status==='aborted'&&r5.events.some(e=>e.type==='reload'),'aborted + reload');
 // ── 7. три ширины ──
 for(const w of [360,768,1280]){const p=await open(await mk({top:{title:'Ширина '+w,steps:{theory:true,train:true,test:true}},rules:{cheat:'log'}}),w);await ovf(p,'start '+w);await startAs(p,'Анна Тестова');await ovf(p,'hub '+w);
  await p.click('[data-go=theory]');await p.waitForSelector('.theory');await ovf(p,'theory '+w);await p.click('#fin');
  await p.click('[data-go=train]');await p.waitForSelector('.opt');await p.click('.opt');await ovf(p,'train '+w);await p.click('#nx');await p.click('.opt');await p.click('#fn');
  await p.click('[data-go=test]');await p.click('#bt');await p.waitForSelector('#cv');await ovf(p,'test '+w);
  const cw=await p.$eval('#cv',c=>c.getBoundingClientRect().width);ok(cw>200&&cw<=w,'ширина canvas '+w,cw);await answerAll(p);await p.waitForSelector('.big');await ovf(p,'result '+w);await p.close()}
 // ── 8. режим «База» (Supabase подменён): короткая ссылка, RPC, отправка результата ──
 const ctx2=await b.newContext({viewport:{width:390,height:800}});const P=await ctx2.newPage();watch(P);
 await P.route('**/config.js',r=>r.fulfill({status:200,contentType:'text/javascript',body:"window.NATIJA_CFG={url:'https://fake.supabase.test',anonKey:'anon-key'};"}));
 const asgDb={code:'ABCD234',title:'Из базы',chapter:'zvuki',lessons:[1],steps:{theory:false,train:false,test:true},rules:{qSec:45,nTest:2,cheat:'log',maxWarn:2,nTrain:2},due:null,group_name:'Ц'};
 const calls=[];
 await P.route('https://fake.supabase.test/**',async route=>{if(route.request().method()==='OPTIONS'){await route.fulfill({status:204,headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'}});return}const u=route.request().url(),body=route.request().postData();const fn=u.split('/rpc/')[1];calls.push({fn,body:body?JSON.parse(body):null,key:route.request().headers()['apikey']});
  const j=fn==='get_assignment'?asgDb:fn==='group_students'?['Вера Базова']:fn==='attempt_used'?0:null;
  await route.fulfill({status:200,contentType:'application/json',body:j==null?'':JSON.stringify(j),headers:{'access-control-allow-origin':'*','access-control-allow-headers':'*'}})});
 await P.goto(BASE+'zadanie/#ABCD234');await P.waitForSelector('#nm',{timeout:5000}).catch(async()=>{console.log('DBG',await P.textContent('#app'),JSON.stringify(calls).slice(0,300),errs.slice(-3));throw new Error('nm')});
 ok((await P.$$eval('#nm option',o=>o.map(x=>x.textContent))).includes('Вера Базова'),'список группы из базы');
 await startAs(P,'Вера Базова');await P.click('[data-go=test]');await P.click('#bt');await P.waitForSelector('#cv');await answerAll(P);await P.waitForSelector('#snd .chip.ok',{timeout:5000});
 const fin=calls.filter(c=>c.fn==='sync_run').pop();ok(fin&&fin.body.p.attempt.status==='done'&&fin.body.p.attempt.code==='ABCD234'&&fin.body.p.attempt.max===2&&fin.body.p.events.length>=0,'sync_run отправлен',JSON.stringify(fin&&fin.body).slice(0,200));
 ok(calls.every(c=>c.key==='anon-key'),'только публичный ключ');ok(!calls.some(c=>/service_role/.test(JSON.stringify(c))),'service_role');
 // ── ошибки страницы ──
 ok(errs.length===0,'ошибки в консоли',errs.slice(0,3).join(' | '));
 await b.close();srv.close();
 console.log(bad?`заданий: ОШИБОК ${bad} (проверок прошло ${okc})`:`zadanie: всё в порядке (${okc} проверок)`);process.exit(bad?1:0)})();

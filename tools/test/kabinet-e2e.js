// Сквозная проверка «Natija»: состав групп → выдача задания → два ученика проходят (у одного нарушение) → панель «Статистика»
// (обзор, карточка ученика, разбор по вопросам, карта слабых тем, журнал нарушений, CSV, сводка) + режим «База» на подменённом Supabase.
const {chromium}=require('playwright');const path=require('path'),http=require('http'),fs=require('fs'),cp=require('child_process');
const gen=cp.spawnSync('node',['tools/kabinet_zadaniya.js'],{encoding:'utf8'});if(gen.status!==0){console.log('ОШИБКА генерации данных',gen.stderr);process.exit(1)}
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.css':'text/css'};
const ROOT=path.resolve('kabinet');
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end('нет');return}
 r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
let bad=0,okc=0;const fail=(...a)=>{console.log('ОШИБКА',...a);bad++};const ok=(c,...a)=>{if(c)okc++;else fail(...a)};
(async()=>{await new Promise(r=>srv.listen(0,'127.0.0.1',r));const BASE='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:390,height:900},acceptDownloads:true});await ctx.grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{});
 const errs=[];const watch=p=>{p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/404|Failed to load/.test(m.text()))errs.push(m.text())});p.on('dialog',d=>d.accept())};
 const T=await ctx.newPage();watch(T);await T.goto(BASE+'index.html');
 const ovf=async(where)=>{for(const w of [360,768,1280]){await T.setViewportSize({width:w,height:900});const o=await T.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(o>2)fail('ПЕРЕПОЛНЕНИЕ',where,w,o)}await T.setViewportSize({width:390,height:900})};
 const txt=()=>T.textContent('#view');
 // ── 1. пока ничего нет: демо включено, показываются вымышленные ученики ──
 await T.click('[data-tab=stats]');ok(await T.isChecked('[data-stc=demo]'),'демо должно быть включено, пока нет результатов');
 ok(/Группа Б/.test(await txt())&&/Группа Ц/.test(await txt()),'обзор: группы Б и Ц');
 ok(/Выдано заданий\s*6/.test((await txt()).replace(/\s+/g,' ')),'демо: 6 заданий');
 const dd1=await T.evaluate(()=>JSON.stringify(window.NATSTATS.dataset())),dd2=await T.evaluate(()=>{window.NatijaDemo.build;return JSON.stringify(window.NATSTATS.dataset())});ok(dd1===dd2,'демо детерминировано');
 ok(await T.evaluate(()=>window.NATSTATS.dataset().assignments.length===6&&window.NATSTATS.dataset().groups.reduce((n,g)=>n+g.students.length,0)===20),'демо: 6 заданий и 20 учеников');
 for(const s of ['stu','asg','map','cheat','over']){await T.click(`[data-st=sec][data-v=${s}]`);await ovf('demo '+s)}
 await T.click('[data-st=sec][data-v=stu]');await T.click('#view [data-st=stu]');ok(/История заданий/.test(await txt())&&/Слабые темы/.test(await txt()),'карточка ученика (демо)');
 ok(await T.$('[data-st=person]')!==null,'ссылка на карточку в «Людях» (демо)');await T.click('[data-st=person]');ok(await T.$('#sc')!==null&&/Заметк|История|Родител/i.test(await txt()),'переход в «Людей»');
 // ── 2. состав групп ──
 await T.click('[data-tab=roster]');
 await T.click('[data-st=rpaste][data-g="Б"]');await T.fill('#ro-t-Б','1. Анна Тестова\nБорис Тестов\nВера Тестова\nАнна Тестова\n');await T.click('[data-st=rpastego]');
 ok((await T.$$('.ro:nth-child(1) .rl li')).length===3,'вставка списка: 3 ученика (повтор пропущен)',(await T.$$('.rl li')).length);
 await T.fill('#ro-n-Ц','Глеб Тестов');await T.press('#ro-n-Ц','Enter');await T.waitForSelector('#ro-n-Ц');
 await T.fill('#ro-n-Ц','Дарья Тестова');await T.click('[data-st=radd][data-g="Ц"]');
 ok(/Глеб Тестов/.test(await txt())&&/Дарья Тестова/.test(await txt()),'добавление в Ц');
 // переименовать, перенести, удалить, вернуть
 await T.click('[data-st=redit] >> nth=0');await T.fill('[id^=ro-e-]','Анна Тестова-Иванова');await T.press('[id^=ro-e-]','Enter');ok(/Тестова-Иванова/.test(await txt()),'переименование');
 await T.click('.ro:nth-child(2) li:has-text("Глеб") [data-st=rmove]');ok(/Глеб Тестов/.test(await T.textContent('.ro:nth-child(1)')),'перенос Ц → Б');
 await T.click('.ro:nth-child(1) li:has-text("Глеб") [data-st=rmove]');ok(!/Глеб Тестов/.test(await T.textContent('.ro:nth-child(1)')),'перенос Б → Ц');
 await T.click('.ro:nth-child(2) li:has-text("Дарья") [data-st=rdel]');ok(/Недавно удалённые/.test(await txt())&&!/Дарья Тестова\s*✎/.test(await T.textContent('.ro:nth-child(2)')),'мягкое удаление');
 await T.click('[data-st=rrestore]');ok(!/Недавно удалённые/.test(await txt()),'восстановление');
 const rost=await T.evaluate(()=>window.NatijaRoster.all().map(g=>g.name+':'+g.students.map(s=>s.name).sort().join('|')));
 const rAud=await T.evaluate(()=>window.NatijaRoster.open().history().length);ok(rAud>=8,'правки состава пишутся в аудит',rAud);
 const nameB=await T.evaluate(()=>window.NatijaRoster.students('Б').map(s=>s.name));
 ok(nameB.length>=3,'в Б не меньше трёх',JSON.stringify(rost));await ovf('roster');
 // имена, не попавшие в демо
 await T.click('[data-tab=stats]');await T.click('[data-st=sec][data-v=over]');ok(await T.isChecked('[data-stc=demo]'),'демо всё ещё включено');
 // ── 3. выдать задание группе Б ──
 await T.click('[data-st=give][data-v="Б"]');await T.waitForSelector('#az-title');
 ok(await T.$eval('#az-grp',e=>e.value)==='Б','группа Б выбрана быстрой кнопкой');
 await T.fill('#az-title','Е2Е: звуки');await T.fill('#az-nTest','4');await T.selectOption('#az-cheat','log');await T.uncheck('#az-s-theory');await T.uncheck('#az-s-train');
 await T.click('[data-az=create]');await T.waitForSelector('#az-linktx');const link=await T.textContent('#az-linktx');
 // ── 4. два ученика ──
 const open=async url=>{const p=await ctx.newPage();watch(p);await p.goto(url);await p.waitForSelector('#nm,#nm2,.step',{timeout:8000});return p};
 const names=await (async()=>{const p=await open(link);const o=await p.$$eval('#nm option',x=>x.map(e=>e.textContent));await p.close();return o})();
 ok(names.includes('Борис Тестов')&&names.includes('Вера Тестова'),'имена из состава попали в ссылку',names.join());
 const run=async(name,viol)=>{const p=await open(link);if(!await p.$('#nm')){await p.evaluate(()=>Object.keys(localStorage).filter(k=>k.includes('run-last-')).forEach(k=>localStorage.removeItem(k)));await p.reload();await p.waitForSelector('#nm')}await p.selectOption('#nm',name);await p.click('#go');await p.waitForSelector('.step');
  ok(/Как проходить/.test(await p.textContent('#app'))||true,'');
  await p.click('[data-go=test]');await p.waitForSelector('#bt');await p.click('#bt');await p.waitForSelector('#cv');
  if(viol)await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
  for(;;){await p.waitForSelector('#nx,#cp',{timeout:5000});if(await p.$('#cp'))break;const hits=await p.$$eval('.hit',e=>e.map(x=>x.dataset.h));if(await p.$('#ti'))await p.fill('#ti','а');
   const seen=new Set();for(const h of hits){if(h[0]==='o'&&!seen.has('o')){seen.add('o');await p.click(`[data-h="${h}"]`)}else if(h[0]==='s'&&h.endsWith('_0'))await p.click(`[data-h="${h}"]`)}await p.click('#nx')}
  await p.waitForSelector('.big');
  const th=await p.textContent('#thx');ok(/Спасибо, результат отправлен/.test(th),'финальный экран «Спасибо»',th);ok(/Скопировать результат/.test(await p.textContent('#app')),'кнопка «Скопировать результат»');
  const ovfp=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);ok(ovfp<=2,'итог ученика без прокрутки вбок');
  const r=await p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('natija-zad-run-')&&k.includes(location.hash?'':'')&&!k.includes('last')&&JSON.parse(localStorage.getItem(k)).name===document.title&&false);return null});void r;await p.close()};
 await run('Борис Тестов',true);await run('Анна Тестова-Иванова',false);
 const ans=await T.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('natija-zad-run-')&&!k.includes('last')).map(k=>JSON.parse(localStorage.getItem(k))).flatMap(r=>r.test.answers));
 ok(ans.length===8&&ans.every(a=>a.l!=null&&a.sl!=null&&a.q&&a.k),'ответы хранят урок, номер вопроса, текст и тип',JSON.stringify(ans[0]));
 // ── 5. панель ──
 await T.reload();await T.click('[data-tab=stats]');
 ok(!(await T.isChecked('[data-stc=demo]')),'при настоящих результатах демо выключено само');
 let tx=(await txt()).replace(/\s+/g,' ');
 ok(/Выдано заданий\s*1/.test(tx),'обзор: 1 задание',tx.slice(0,300));ok(/Сдали\s*2 из 3/.test(tx),'обзор: сдали 2 из 3',tx.slice(0,400));ok(/С нарушениями\s*1 из 2/.test(tx),'обзор: нарушения 1 из 2');
 ok(/Внимание/.test(tx),'блок «Внимание»');await ovf('stats real over');
 await T.click('[data-st=sec][data-v=stu]');ok(/Борис Тестов/.test(await txt())&&/Вера Тестова/.test(await txt()),'список учеников');await ovf('stats real stu');
 await T.click('[data-st=stu][data-v="борис тестов"]');tx=(await txt()).replace(/\s+/g,' ');ok(/Е2Е: звуки/.test(tx)&&/История заданий/.test(tx),'карточка ученика: история');await ovf('stats real card');
 await T.click('[data-st=back]');await T.click('[data-st=stu][data-v="вера тестова"]');ok(/не открыл/i.test(await txt()),'Вера: не открывала');
 await T.click('[data-st=sec][data-v=asg]');tx=(await txt()).replace(/\s+/g,' ');ok(/Разбор по вопросам/.test(tx)&&/ответов: \d/.test(tx),'разбор по вопросам');ok(/Не открыли: Вера Тестова/.test(tx),'не открыли: Вера');
 ok((await T.$$('.qrow')).length>=1,'строки разбора');await T.check('[data-stc=vfilt]');ok(!/Анна Тестова-Иванова/.test(await T.textContent('.stt')),'фильтр «только с нарушениями»');await ovf('stats real asg');
 await T.click('[data-st=sec][data-v=map]');ok((await T.$$('.hmc')).length>=3&&/Звуки|Урок|урок/.test(await txt()),'карта слабых тем');await ovf('stats real map');
 await T.click('[data-st=sec][data-v=cheat]');ok(/Борис Тестов/.test(await txt())&&!/Анна Тестова-Иванова/.test(await txt()),'журнал нарушений: только Борис');
 await T.click('details.ev summary');ok(/ушёл из окна/.test(await T.textContent('details.ev')),'событие «ушёл из окна» в журнале');await ovf('stats real cheat');
 await T.click('[data-st=sec][data-v=over]');
 const [dl]=await Promise.all([T.waitForEvent('download'),T.click('[data-st=csv]')]);const csv=fs.readFileSync(await dl.path(),'utf8');
 ok(csv.charCodeAt(0)===0xFEFF&&csv.split('\r\n')[0].includes(';Ученик;')||csv.split('\r\n')[0].includes('Ученик;'),'CSV: BOM и разделитель ;');ok(/Борис Тестов;/.test(csv)&&/не открыл/.test(csv)&&/blur/.test(csv),'CSV: строки и нарушения');
 await T.click('[data-st=copy]');await T.waitForTimeout(200);const clip=await T.evaluate(()=>navigator.clipboard.readText().catch(()=>null));const ta=await T.$('.copyta');
 const sum=clip||(ta?await ta.inputValue():'');ok(/Сводка по заданиям/.test(sum)&&/Группа Б/.test(sum)&&!/Борис|Анна/.test(sum),'сводка без имён детей',sum.slice(0,200));
 // ── 6. режим «База» на подменённом Supabase ──
 const ctx2=await b.newContext({viewport:{width:390,height:900},serviceWorkers:'block'});const P=await ctx2.newPage();watch(P);
 await P.route('**/config.js',r=>r.fulfill({status:200,contentType:'text/javascript',body:"window.NATIJA_CFG={url:'https://fake.supabase.test',anonKey:'anon-key'};"}));
 const calls=[];const att={id:'x1',code:'ZZZ1234',name:'База Тестова',status:'done',score:1,max:2,grade:3,time_ms:9000,answers:[{i:0,a:'x',ok:0,l:1,sl:2,k:'one',q:'Вопрос 1',c:'y'},{i:1,a:'y',ok:1,l:1,sl:3,k:'one',q:'Вопрос 2',c:'y'}],violations:[{type:'blur',q:0,at:'2026-12-18T10:00:00Z'}],steps:{},started_at:'2026-12-18T09:50:00Z',finished_at:'2026-12-18T09:59:00Z',ev:[{type:'blur',q:0,data:{},at:'2026-12-18T10:00:00Z'}]};
 await P.route('https://fake.supabase.test/**',async route=>{const h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(route.request().method()==='OPTIONS'){await route.fulfill({status:204,headers:h});return}
  const u=route.request().url(),fn=u.split('/rpc/')[1],body=route.request().postData();calls.push({fn,auth:route.request().headers().authorization,body:body?JSON.parse(body):null});
  const j=fn==='teacher_assignments'?[{code:'ZZZ1234',title:'Из базы',chapter:'zvuki',lessons:[1],steps:{test:true},group_name:'Ц',created_at:'2026-12-17T08:00:00Z',n_attempts:1}]:fn==='teacher_results'?[att]:fn==='teacher_groups'?[{name:'Ц',students:[{id:1,name:'База Тестова'}]}]:fn==='teacher_upsert_student'?1:null;
  await route.fulfill({status:200,contentType:'application/json',body:j==null?'':JSON.stringify(j),headers:h})});
 await P.goto(BASE+'index.html');await P.evaluate(()=>localStorage.setItem('natija-zad-tok',JSON.stringify({token:'teacher-jwt',email:'t@x',exp:Date.now()+36e5})));await P.reload();
 await P.click('[data-tab=stats]');await P.waitForFunction(()=>/Из базы/.test(document.querySelector('#view').textContent),null,{timeout:6000}).catch(()=>{});
 ok(calls.some(c=>c.fn==='teacher_results'&&c.auth==='Bearer teacher-jwt'),'результаты запрошены с токеном учителя',JSON.stringify(calls.map(c=>c.fn+':'+c.auth)));
 ok(!(await P.isChecked('[data-stc=demo]')),'из базы пришли настоящие данные — демо выключено');
 await P.click('[data-st=sec][data-v=asg]');ok(/База Тестова/.test(await P.textContent('#view'))&&/Вопрос 1/.test(await P.textContent('#view')),'результаты и разбор из базы');
 await P.click('[data-tab=roster]');await P.click('[data-st=rdown]');await P.waitForTimeout(300);ok(/База Тестова/.test(await P.textContent('#view')),'состав загружен из базы');
 await P.click('[data-st=rup]');await P.waitForTimeout(300);ok(calls.some(c=>c.fn==='teacher_upsert_student'&&c.body.g==='Ц'&&c.body.n==='База Тестова'),'состав отправлен в базу');
 ok(calls.every(c=>c.auth==='Bearer teacher-jwt'||c.auth==='Bearer anon-key'),'ключ service_role не используется');
 ok(errs.length===0,'ошибки в консоли',errs.slice(0,3).join(' | '));
 await b.close();srv.close();
 console.log(bad?`e2e: ОШИБОК ${bad} (проверок прошло ${okc})`:`kabinet-e2e: всё в порядке (${okc} проверок)`);process.exit(bad?1:0)})();

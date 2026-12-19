// Проверка демо «Natija» (kabinet/): личный режим (Сегодня, Мои группы, Люди, Настройки), все роли и вкладки при трёх масштабах и трёх ширинах;
// модули (воронка, деньги, права, уведомления, мультишкольность) выключены по умолчанию и включаются; вкладка CRM у директора; ничего не вылезает за экран.
const {chromium}=require('playwright');const path=require('path');const http=require('http');const fs=require('fs');
// статический сервер: service worker работает только по http(s), не с file://
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'};
const srv=http.createServer((q,r)=>{const f=path.join(path.resolve('kabinet'),decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 if(!f.startsWith(path.resolve('kabinet'))||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);r.end('нет');return}
 r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});r.end(fs.readFileSync(f))});
(async()=>{await new Promise(ok=>srv.listen(0,'127.0.0.1',ok));const BASE='http://127.0.0.1:'+srv.address().port+'/';const b=await chromium.launch();let bad=0;const fail=(...a)=>{console.log('ОШИБКА',...a);bad++};
 for(const w of [360,768,1280]){const ctx=await b.newContext({viewport:{width:w,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  p.on('dialog',d=>d.accept());await p.goto(BASE+'index.html');
  const ovf=async(where)=>{const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(ov>2)fail('ПЕРЕПОЛНЕНИЕ',w,where,ov)};
  // по умолчанию — личный режим, модули выключены
  if(await p.$eval('#roles [aria-pressed=true]',e=>e.dataset.role)!=='me')fail('роль по умолчанию — не «Мой кабинет»',w);
  if(await p.isVisible('#scale'))fail('переключатель масштаба виден при выключенной мультишкольности',w);
  const mt=await p.$$eval('#tabs button',x=>x.map(e=>e.dataset.tab));if(mt.join()!=='today,groups,asg,stats,roster,jour,people,set')fail('вкладки личного режима',mt);
  // «Сегодня»
  if(!(await p.$$('#view .card')).length||!/Занятия/.test(await p.textContent('#view')))fail('«Сегодня» пуст',w);
  const nLes=(await p.$$('[data-act=mark]')).length;if(nLes!==2)fail('занятий сегодня должно быть 2 (Б и Ц)',nLes);
  await p.click('[data-act=mark]');const chips=(await p.$$('[data-act=cyc2]')).length;if(chips!==10)fail('отметка: 10 учеников',chips);
  await p.click('[data-act=cyc2]');if(!/отмечено 1 из 10/.test(await p.textContent('#view')))fail('отметка посещаемости не сработала');
  await ovf('me.today');
  const t0=(await p.$$('[data-act=taskdone]')).length;if(t0<1)fail('нет задач на сегодня');await p.click('[data-act=taskdone]');if((await p.$$('[data-act=taskdone]')).length!==t0-1)fail('задача не закрылась');
  await p.fill('#tnew','Проверить диктанты');await p.click('[data-act=taskadd]');if(!/Проверить диктанты/.test(await p.textContent('#view')))fail('задача не добавилась');
  // «Мои группы»
  await p.click('[data-tab=groups]');if((await p.$$('[data-act=pgrp]')).length!==2)fail('должно быть 2 группы');await ovf('me.groups');
  await p.click('[data-act=pgrp]');if(!/План и темы/.test(await p.textContent('#view'))||!/Домашка из учебника/.test(await p.textContent('#view')))fail('страница группы');await ovf('me.group');
  await p.click('[data-act=pgrp0]');
  await p.click('[data-tab=jour]');if(!/Последние правки/.test(await p.textContent('#view')))fail('нет блока «Последние правки»');await ovf('me.jour');
  // «Люди» и карточка
  await p.click('[data-tab=people]');await ovf('me.people');const nPeople=(await p.$$('#view [data-act=pcard]')).length;if(nPeople<30||nPeople>45)fail('людей (ученики + родители): ',nPeople);
  if(/Стадия:/.test(await p.textContent('#view')))fail('стадии видны при выключенной воронке');
  await p.click('#view [data-act=pcard]');const feed0=(await p.$$('#sc .chip')).length;await p.fill('#nt','Договорились о допзанятии');await p.click('[data-act=addnote]');
  if(!/Договорились о допзанятии/.test(await p.textContent('#sc')))fail('заметка не попала в историю');await ovf('me.card');
  // «Настройки»: модули выключены → включаем по одному
  await p.click('[data-tab=set]');for(const h of ['Язык интерфейса','Школа и учебный год','Где хранятся данные'])if(!(await p.textContent('#view')).includes(h))fail('в «Настройках» нет блока «'+h+'»');const mods=await p.$$eval('[data-act=mod]',x=>x.map(e=>[e.dataset.m,e.checked]));if(mods.length!==5||mods.some(m=>m[1]))fail('модули должны быть выключены по умолчанию',mods);await ovf('me.set');
  for(const m of ['funnel','billing','access','notify','multiorg']){await p.click(`[data-act=mod][data-m=${m}]`)}
  if(!(await p.isVisible('#scale')))fail('мультишкольность не показала масштаб');
  await p.click('[data-act=scan]');await p.click('[data-act=dispatch]');if(!/отправлено \(заглушка\)/.test(await p.textContent('#view')))fail('очередь уведомлений: нет «отправлено (заглушка)»');await ovf('me.set.on');
  if(!/Права по ролям/.test(await p.textContent('#view')))fail('таблица прав не показана');
  // «Люди» с воронкой и деньгами
  await p.click('[data-tab=people]');if(!/Стадия: Лид/.test(await p.textContent('#view')))fail('нет фильтра по стадии');
  await p.click('#view [data-act=pcard]');if(!(await p.$('[data-sel=cstage]'))||!/Оплата|нет телефона|долг/.test(await p.textContent('#sc')))fail('в карточке нет стадии/оплат');await ovf('me.card.on');
  // директор: вкладка CRM
  await p.click('[data-role=dir]');const dt=await p.$$eval('#tabs button',x=>x.map(e=>e.dataset.tab));if(!dt.includes('crm'))fail('у директора нет вкладки CRM',dt);
  await p.click('[data-tab=crm]');const cols=(await p.$$('#view .grid > .card')).length;if(cols<5)fail('воронка: колонок',cols);await ovf('dir.crm.funnel');
  for(const k of ['list','tasks','debts','funnel']){await p.click(`[data-act=crmtab][data-k=${k}]`);await ovf('dir.crm.'+k)}
  await p.click('[data-act=crmtab][data-k=list]');await p.click('#view [data-act=pcard]');await ovf('dir.crm.card');
  // все роли, вкладки и масштабы
  for(const sc of ['bs','center','school']){await p.selectOption('#scale',sc);
   for(const role of ['me','dir','tea','stu','par']){await p.click(`[data-role=${role}]`);
    const tabs=await p.$$eval('#tabs button',x=>x.map(e=>e.dataset.tab));
    for(const t of tabs){await p.click(`[data-tab=${t}]`);await p.waitForTimeout(30);await ovf(sc+' '+role+' '+t)}}}
  if(errs.length)fail('ОШИБКИ',w,[...new Set(errs)].slice(0,5));
  await ctx.close()}
 // ── сохранение, аудит, язык, офлайн, копия файлом (один браузерный профиль, 1280 px)
 {const ctx=await b.newContext({viewport:{width:1280,height:800},acceptDownloads:true});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());
  await p.goto(BASE+'index.html');await p.click('[data-act=guide0]');await p.click('[data-tab=jour]');
  const cell0=async()=>(await p.textContent('#view [data-act=cyc]')).trim();
  const before=await cell0();await p.click('#view [data-act=cyc]');const after=await cell0();if(before===after)fail('оценка не изменилась после нажатия',before);
  let aud=await p.evaluate(()=>NAT.persistStore().history({kind:'grades'}).map(e=>[e.actor,e.action]));if(!aud.length||aud[0][0]!=='me')fail('правка оценки не попала в аудит',aud);
  await p.reload();await p.click('[data-tab=jour]');if(await cell0()!==after)fail('оценка не сохранилась после перезагрузки',[after,await cell0()]);
  if(!/Откатить/.test(await p.textContent('#view')))fail('нет кнопки «Откатить»');
  await p.click('[data-act=rollback]');if(await cell0()!==before)fail('откат не вернул оценку',[before,await cell0()]);
  await p.reload();await p.click('[data-tab=jour]');if(await cell0()!==before)fail('откат не сохранился после перезагрузки');
  // числа демо те же (Мадина 4,8 → 3,8; Азиз 3,3 → 3,9) — после загрузки из localStorage
  const nums=await p.evaluate(()=>{const g=NAT.groupsFor('bs')[0],ss=NAT.students(g),f=v=>Math.round(v*10)/10;return [ss[0].name,f(NAT.avg(ss[0],g,'rus',1)),f(NAT.avg(ss[0],g,'rus',2)),ss[1].name,f(NAT.avg(ss[1],g,'rus',1)),f(NAT.avg(ss[1],g,'rus',2))]});
  if(nums.join()!=='Мадина Тургунова,4.8,3.8,Азиз Расулов,3.3,3.9')fail('числа демо изменились',nums);
  // группы Б и Ц, 9 класс
  await p.click('[data-tab=groups]');const gt=await p.textContent('#view');if(!/Группа Б/.test(gt)||!/Группа Ц/.test(gt)||(gt.match(/9 класс/g)||[]).length!==2||!/09:00/.test(gt)||!/10:30/.test(gt))fail('группы Б и Ц, 9 класс, 09:00 и 10:30',gt.slice(0,200));
  // правило «оценка 2 → очередь уведомлений» (модуль включён)
  await p.click('[data-tab=set]');await p.click('[data-act=mod][data-m=notify]');await p.click('[data-tab=jour]');
  const lastCell=async()=>{const c=await p.$$('#view tbody tr:first-child [data-act=cyc]');return c[c.length-1]};
  for(let i=0;i<6&&(await (await lastCell()).textContent()).trim()!=='2';i++)await (await lastCell()).click();
  const nq1=await p.evaluate(()=>NAT.persistStore().state.notifications.filter(n=>/оценка 2/.test(n.text)).length);if(nq1<1)fail('оценка 2 не поставила уведомление в очередь',nq1);
  // настройки школы: название, неверная шкала, веса
  await p.click('[data-tab=set]');await p.fill('#s-org','Кабинет Ким');await p.click('[data-act=setsave][data-k=org]');
  if(!/Кабинет Ким/.test(await p.textContent('.logo')))fail('название организации не показано в шапке');
  await p.fill('#s-min','5');await p.fill('#s-max','2');await p.click('[data-act=setsave][data-k=scale]');
  if(await p.evaluate(()=>NAT.persistStore().settings().scale.max)!==5)fail('неверная шкала не должна сохраняться');
  await p.fill('#s-w-контрольная','3');await p.click('[data-act=setsave][data-k=weights]');
  if(await p.evaluate(()=>NAT.persistStore().settings().weights['контрольная'])!==3)fail('вес не сохранился');
  if(!(await p.evaluate(()=>NAT.persistStore().history({kind:'settings'}).length>=1)))fail('настройки не записаны в аудит');
  await p.reload();await p.click('[data-tab=set]');if(await p.inputValue('#s-org')!=='Кабинет Ким'||await p.inputValue('#s-w-контрольная')!=='3')fail('настройки школы не сохранились после перезагрузки');
  // напоминание о копии
  await p.click('[data-act=remind]');if(!await p.evaluate(()=>NAT.S().backup.remind))fail('напоминание о копии не включилось');
  // язык
  await p.click('[data-act=lang][data-l=uz]');if((await p.textContent('#tabs')).indexOf('Бугун')<0||(await p.textContent('#view')).indexOf('Интерфейс тили')<0)fail('интерфейс не переключился на узбекский');
  if(await p.evaluate(()=>document.documentElement.lang)!=='uz')fail('lang страницы не uz');
  await p.reload();if((await p.textContent('#tabs')).indexOf('Бугун')<0)fail('выбор языка не сохранился');
  for(const t of ['today','groups','jour','people','set']){await p.click('[data-tab='+t+']');if(/\{[a-z]\}/.test(await p.textContent('#view')))fail('необработанная подстановка в uz',t)}
  await p.click('[data-tab=set]');await p.click('[data-act=lang][data-l=ru]');if((await p.textContent('#tabs')).indexOf('Сегодня')<0)fail('возврат на русский');
  // выгрузка и загрузка файлом, сброс
  await p.click('[data-tab=jour]');const marked=await cell0();
  await p.click('[data-tab=set]');const [dl]=await Promise.all([p.waitForEvent('download'),p.click('[data-act=export]')]);const fp=await dl.path();const txt=fs.readFileSync(fp,'utf8');
  let js;try{js=JSON.parse(txt)}catch(e){fail('выгруженный файл — не JSON')}
  if(!js||js.app!=='natija'||!js.state||!js.state.grades.length||!js.state.audit.length)fail('в файле копии нет состояния',js&&Object.keys(js));
  await p.click('[data-act=reset]');await p.click('[data-tab=jour]');
  if(await p.evaluate(()=>NAT.persistStore().settings().weights['контрольная'])!==1)fail('сброс не вернул настройки');
  await p.click('[data-tab=set]');await p.setInputFiles('#impfile',fp);await p.waitForTimeout(300);
  if(await p.evaluate(()=>NAT.persistStore().settings().weights['контрольная'])!==3)fail('загрузка файла не вернула данные');
  await p.click('[data-tab=jour]');if(await cell0()!==marked)fail('оценки после загрузки копии не совпали');
  // неверный файл
  await p.click('[data-tab=set]');const badf=path.join(path.dirname(fp),'natija-bad.json');fs.writeFileSync(badf,'{"x":1}');await p.setInputFiles('#impfile',badf);await p.waitForTimeout(200);
  if(!/не файл копии/.test(await p.textContent('body')))fail('нет сообщения о неверном файле');
  if(errs.length)fail('ОШИБКИ (сохранение)',[...new Set(errs)].slice(0,5));
  await ctx.close()}
 // ── PWA: manifest, service worker, офлайн
 {const ctx=await b.newContext({viewport:{width:360,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto(BASE+'index.html');
  const mf=await p.evaluate(async()=>{const l=document.querySelector('link[rel=manifest]');if(!l)return null;const r=await fetch(l.href);return r.json()});
  if(!mf||!mf.name||mf.display!=='standalone'||!(mf.icons||[]).some(i=>i.sizes==='512x512')||!(mf.icons||[]).some(i=>i.sizes==='192x192'))fail('manifest неполный',mf);
  for(const ic of (mf?mf.icons:[])){const r=await p.evaluate(u=>fetch(u).then(x=>x.status),BASE+ic.src);if(r!==200)fail('иконка не отдаётся',ic.src)}
  const reg=await p.evaluate(()=>navigator.serviceWorker.ready.then(r=>!!r.active).catch(()=>false));if(!reg)fail('service worker не зарегистрирован');
  await p.reload();await p.waitForTimeout(300);
  const keys=await p.evaluate(()=>caches.keys());if(!keys.some(k=>/^natija-shell-v/.test(k)))fail('нет версионного кэша оболочки',keys);
  await ctx.setOffline(true);await p.reload();
  if(!(await p.$$('#view .card')).length)fail('офлайн: страница не открылась из кэша');
  if(!(await p.isVisible('#net')))fail('офлайн: индикатор «офлайн» не показан');
  await p.click('[data-tab=groups]');if(!/Группа Б/.test(await p.textContent('#view')))fail('офлайн: экран «Мои группы» не работает');
  await ctx.setOffline(false);
  if(errs.length)fail('ОШИБКИ (PWA)',[...new Set(errs)].slice(0,5));
  await ctx.close()}
 await b.close();srv.close();console.log(bad?'есть замечания: '+bad:'kabinet: всё в порядке');process.exit(bad?1:0)})();

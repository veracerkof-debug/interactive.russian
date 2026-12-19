// Проверка демо «Natija» (kabinet/): личный режим (Сегодня, Мои группы, Люди, Настройки), все роли и вкладки при трёх масштабах и трёх ширинах;
// модули (воронка, деньги, права, уведомления, мультишкольность) выключены по умолчанию и включаются; вкладка CRM у директора; ничего не вылезает за экран.
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();let bad=0;const fail=(...a)=>{console.log('ОШИБКА',...a);bad++};
 for(const w of [360,768,1280]){const ctx=await b.newContext({viewport:{width:w,height:800}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
  await p.goto('file://'+path.resolve('kabinet/index.html'));
  const ovf=async(where)=>{const ov=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);if(ov>2)fail('ПЕРЕПОЛНЕНИЕ',w,where,ov)};
  // по умолчанию — личный режим, модули выключены
  if(await p.$eval('#roles [aria-pressed=true]',e=>e.dataset.role)!=='me')fail('роль по умолчанию — не «Мой кабинет»',w);
  if(await p.isVisible('#scale'))fail('переключатель масштаба виден при выключенной мультишкольности',w);
  const mt=await p.$$eval('#tabs button',x=>x.map(e=>e.dataset.tab));if(mt.join()!=='today,groups,people,set')fail('вкладки личного режима',mt);
  // «Сегодня»
  if(!(await p.$$('#view .card')).length||!/Занятия/.test(await p.textContent('#view')))fail('«Сегодня» пуст',w);
  const nLes=(await p.$$('[data-act=mark]')).length;if(nLes!==2)fail('занятий сегодня должно быть 2 (Б и С)',nLes);
  await p.click('[data-act=mark]');const chips=(await p.$$('[data-act=cyc2]')).length;if(chips!==10)fail('отметка: 10 учеников',chips);
  await p.click('[data-act=cyc2]');if(!/отмечено 1 из 10/.test(await p.textContent('#view')))fail('отметка посещаемости не сработала');
  await ovf('me.today');
  const t0=(await p.$$('[data-act=taskdone]')).length;if(t0<1)fail('нет задач на сегодня');await p.click('[data-act=taskdone]');if((await p.$$('[data-act=taskdone]')).length!==t0-1)fail('задача не закрылась');
  await p.fill('#tnew','Проверить диктанты');await p.click('[data-act=taskadd]');if(!/Проверить диктанты/.test(await p.textContent('#view')))fail('задача не добавилась');
  // «Мои группы»
  await p.click('[data-tab=groups]');if((await p.$$('[data-act=pgrp]')).length!==2)fail('должно быть 2 группы');await ovf('me.groups');
  await p.click('[data-act=pgrp]');if(!/План и темы/.test(await p.textContent('#view'))||!/Домашка из учебника/.test(await p.textContent('#view')))fail('страница группы');await ovf('me.group');
  await p.click('[data-act=pgrp0]');
  // «Люди» и карточка
  await p.click('[data-tab=people]');await ovf('me.people');const nPeople=(await p.$$('#view [data-act=pcard]')).length;if(nPeople<30||nPeople>45)fail('людей (ученики + родители): ',nPeople);
  if(/Стадия:/.test(await p.textContent('#view')))fail('стадии видны при выключенной воронке');
  await p.click('#view [data-act=pcard]');const feed0=(await p.$$('#sc .chip')).length;await p.fill('#nt','Договорились о допзанятии');await p.click('[data-act=addnote]');
  if(!/Договорились о допзанятии/.test(await p.textContent('#sc')))fail('заметка не попала в историю');await ovf('me.card');
  // «Настройки»: модули выключены → включаем по одному
  await p.click('[data-tab=set]');const mods=await p.$$eval('[data-act=mod]',x=>x.map(e=>[e.dataset.m,e.checked]));if(mods.length!==5||mods.some(m=>m[1]))fail('модули должны быть выключены по умолчанию',mods);await ovf('me.set');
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
 await b.close();console.log(bad?'есть замечания: '+bad:'kabinet: всё в порядке');process.exit(bad?1:0)})();

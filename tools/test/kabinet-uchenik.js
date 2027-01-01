// Проверка страницы ученика (kabinet/uchenik/) без браузера: заглушки DOM и сети.
const fs=require('fs');const html=fs.readFileSync(__dirname+'/../../kabinet/uchenik/index.html','utf8');
const code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
let fail=0;const check=(c,m)=>{if(!c){fail++;console.log('ОШИБКА:',m)}else console.log('ok:',m)};
const els={};const el=id=>els[id]||(els[id]={dataset:{},querySelector:()=>({focus(){},querySelector(){return null}}),querySelectorAll:()=>[],id,value:'',textContent:'',innerHTML:'',style:{},classList:{add(){},remove(){}},focus(){},addEventListener(t,f){this.on=f}});
const app={innerHTML:'',querySelector(){return null},addEventListener(t,f){app.on=f}};
const store={};
const y=new Date().getFullYear(),m=new Date().getMonth(),y0=m>=7?y:y-1;
const VIEW={name:'Иванов Иван',group:'Группа B',agreed:false,lessons:[
  {d:y0+'-11-12',wt:'u',m:5,ab:false,hw:'упр. 1',done:true},{d:y0+'-11-14',wt:'kr',m:2,ab:false,hw:'упр. 2',done:false},{d:y0+'-11-17',wt:'u',m:null,ab:true,hw:null,done:null}],
  tasks:[{code:'ABCD234',title:'Звуки',due:null,grade:4,done:true}]};
let srv,XT=[];
function run(hash,hook){
  const calls=[];let asked=0;
  global.window=global;global.document={getElementById:id=>id==='app'?app:el(id),addEventListener(){}};global.addEventListener=()=>{};for(const f of['povtor.js','kalendar.js','graf.js','stol/geo.js','stol.js','list.js','kniga.js','drag.js'])(0,eval)(fs.readFileSync(__dirname+'/../../kabinet/'+f,'utf8'));
  global.location={hash,pathname:'/kabinet/uchenik/',search:'',reload(){}};global.history={replaceState(){}};
  global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
  global.addEventListener=()=>{};global.NATIJA_CFG={url:'https://x.supabase.co',anonKey:'k'};
  global.KabAgree={VER:'v1',ask:async()=>{asked++}};
  global.fetch=async(u,o)=>{const fn=u.split('/').pop(),b=JSON.parse(o.body);calls.push([fn,b]);const r=srv(fn,b);return {ok:true,text:async()=>JSON.stringify(r)}};
  app.innerHTML='';if(hook)hook();eval(code);return {calls,get asked(){return asked}};
}
const wait=()=>new Promise(r=>setTimeout(r,20));
const click=async ds=>{app.on({target:{closest:()=>({dataset:ds})}});await wait()};
const form=(vals)=>{for(const[k,v] of Object.entries(vals)){el(k).value=v;el(k)._real=true}el('lf')._real=true;el('lerr')._real=true;return els.lf};
(async()=>{
  srv=(fn,b)=>{if(/student_roster|student_register/.test(fn))throw new Error('старый вызов '+fn);
    if(fn==='student_enter')return b.login==='gora482'&&b.pw==='reka-mart-4827'?{code:'abcdefghjk23',login:'gora482'}:b.login==='zakryt'?{err:'locked'}:{err:'bad'};
    if(fn==='student_open')return b.gcode==='123456'?{list:[{k:'s2',n:'Петрова Анна',reg:true}]}:{err:'code'};
    if(fn==='student_login')return b.pw==='secret1'?{code:'abcdefghjk24'}:b.pw==='vydan'?{err:'noreg'}:{err:'pw',left:3};
    if(fn==='student_extra')return XT;if(fn==='student_extra_done')return true;
    if(fn==='student_view')return b.c==='abcdefghjk23'||b.c==='abcdefghjk24'?JSON.parse(JSON.stringify(VIEW)):null;return null};
  const sub=async v=>{form(v);await els.lf.onsubmit({preventDefault(){}});await wait()},isDesk=()=>app.innerHTML.includes('data-lift="q"')&&!app.innerHTML.includes('id="lf"');
  let r=run('');await wait();check(app.innerHTML.includes('id="lgn"')&&app.innerHTML.includes('id="lpw"')&&!app.innerHTML.includes('data-lg=')&&!r.calls.length,'без входа — логин и пароль, в сеть не ходит');
  await sub({lgn:'gora482',lpw:'ne-to'});const e1=els.lerr.textContent;await sub({lgn:'nettakogo',lpw:'ne-to'});check(e1===els.lerr.textContent&&/не подходят/.test(e1)&&!/попыт|парол[ья] невер|логина нет/i.test(e1),'неверный логин и неверный пароль: одно и то же сообщение');
  await sub({lgn:'zakryt',lpw:'x'});check(/15 минут/.test(els.lerr.textContent),'после многих ошибок — подождать');
  r.calls.length=0;await sub({lgn:' gora482 ',lpw:'reka-mart-4827'});
  check(JSON.parse(store.kab_student).code==='abcdefghjk23'&&r.asked===1&&r.calls.some(c=>c[0]==='student_accept')&&isDesk(),'вход по логину: запомнен, окно согласия, свой стол');
  check(!Object.values(store).some(v=>v.includes('reka-mart')),'пароль на устройстве не хранится');
  await click({q:'1'});let h2=app.innerHTML;await click({lift:'q'});h2+=els.obj.innerHTML;await click({lift:'t'});h2+=els.obj.innerHTML;
  check(h2.includes('Иванов Иван')&&h2.includes('3,5')&&h2.includes('сдано ')&&h2.includes('class="ow"')&&h2.includes('контрольная')&&h2.includes('../zadanie/#ABCD234')&&h2.includes('<b class="g">4</b>')&&h2.includes('Пропусков: 1')&&h2.includes('wv big'),'II четверть: средний, отметки, пропуски, домашка, задания');
  r=run('');await wait();check(isDesk(),'повторный заход — сразу свои отметки, без входа');
  r=run('#l=gora482');await wait();check(isDesk(),'та же ссылка из сообщения: уже вошёл, сразу стол');
  r=run('#l=reka222');await wait();check(app.innerHTML.includes('value="reka222"')&&!isDesk(),'ссылка с другим логином: вход с подставленным логином, чужой стол не открыт');
  r=run('');await wait();await click({lift:'m'});els.sheet.on({target:{closest:s=>s==='[data-out]'?{}:null}});await wait();check(!store.kab_student&&app.innerHTML.includes('value="gora482"'),'«Выйти» — снова вход, логин подставлен');
  // вошедшие раньше
  store.kab_last=JSON.stringify({g:'B',k:'s2',n:'Петрова Анна'});store.kab_student=JSON.stringify({code:'abcdefghjk24',g:'B',k:'s2'});r=run('');await wait();check(isDesk(),'вошедший раньше: открытый вход работает');
  delete store.kab_student;r=run('');await wait();check(app.innerHTML.includes('Войти как Петрова Анна')&&app.innerHTML.includes('id="lgn"'),'вошедший раньше на своём телефоне: «Войти как …»');
  await click({llast:''});check(app.innerHTML.includes('lpw')&&!app.innerHTML.includes('lgc')&&!app.innerHTML.includes('lgn'),'«Войти как …» — сразу пароль');
  await sub({lpw:'bad'});check(els.lerr.textContent.includes('Неверный пароль')&&els.lerr.textContent.includes('3'),'неверный пароль — сообщение и число попыток');
  r.calls.length=0;await sub({lpw:'secret1'});check(JSON.parse(store.kab_student).code==='abcdefghjk24'&&isDesk()&&!r.calls.some(c=>c[0]==='student_open'),'вход по своему паролю, как раньше');
  delete store.kab_student;delete store.kab_last;r=run('');await wait();await click({lold:''});check(app.innerHTML.includes('data-lg="B"')&&!r.calls.length,'на новом телефоне: «Я входил раньше» → выбор группы');
  await click({lg:'B'});el('lgc').value='000000';await els.lcf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('Неверный код')&&!app.innerHTML.includes('Петрова'),'неверный код группы — сообщение, имён нет');
  el('lgc').value='123456';await els.lcf.onsubmit({preventDefault(){}});await wait();check(app.innerHTML.includes('Петрова Анна'),'верный код — имена вошедших раньше');
  await click({ls:'s2'});await sub({lpw:'vydan'});check(/новый вход/.test(app.innerHTML)&&app.innerHTML.includes('id="lgn"')&&!app.innerHTML.includes('Войти как'),'учитель выдал логин вместо своего пароля — сказано об этом');
  store.kab_student=JSON.stringify({code:'zzzzzzzzzzzz'});r=run('');await wait();check(!store.kab_student&&/закрыт учителем/.test(app.innerHTML),'вход закрыт новым паролем — сказано об этом');
  r=run('#abcdefghjk23');await wait();check(isDesk(),'старая личная ссылка открывает свою страницу');
  // каникулы
  const C=KabCal;check(C.hol('2026-12-21')&&C.hol('2027-01-17')&&!C.hol('2026-12-20')&&!C.hol('2027-01-18')&&!C.hol('2027-01-01').sure,'каникулы с 21 декабря по 17 января, дата пока примерная');
  C.set('2027-01-13');check(!C.hol('2027-01-13')&&C.hol('2027-01-12').sure&&C.first([1,3,5],'2026-12-19')==='2027-01-13','дату назвал учитель: каникулы короче');C.set('2026-11-01');check(C.hol('2027-01-15'),'негодная дата не принимается');C.set('');
  check(C.first([1,3,5],'2027-01-01')==='2027-01-18'&&C.first([2,4],'2027-01-01')==='2027-01-19'&&C.first([],'2027-01-01')===null,'первый урок группы после каникул');
  // повторение на каникулах: включено, только пока каникулы (дата теста настоящая, поэтому каникулы задаются прямо)
  VIEW.topics=[{t:'Глагол',ch:null},{t:'Местоимение',ch:null},{t:'Итоговый тест',ch:null}];VIEW.tasks=VIEW.tasks.filter(t=>t.done);delete store.kab_rep;store.kab_student=JSON.stringify({code:'abcdefghjk23'});
  let opt=null;const KBt={Глагол:'glag',Местоимение:'mest'},hk=h=>()=>{KabCal.hol=()=>h;Object.assign(KabBook,{has:()=>true,ready:async()=>KabBook,chap:t=>KBt[t]||'',open:(e,o)=>{opt=o}})};
  r=run('',hk({from:'2026-12-20',back:'2027-01-18',sure:false}));await wait();const m=/data-rep="(glag|mest)_r:tr"/.exec(app.innerHTML);check(m&&/повторение, по желанию/.test(app.innerHTML)&&/Повторить/.test(app.innerHTML),'каникулы: на столе одна пройденная тема с тренажёром');
  await click({lift:'p'});check(/Все пройденные темы/.test(els.obj.innerHTML)&&/data-repc="glag"/.test(els.obj.innerHTML)&&/data-repc="mest"/.test(els.obj.innerHTML)&&!/Итоговый/.test(els.obj.innerHTML)&&/без отметок/.test(els.obj.innerHTML),'можно выбрать любую пройденную тему, темы без главы нет');
  els.obj.querySelector=()=>els.obj;await click({rep:m[1]+'_r:tr'});check(opt&&opt.go===m[1]+'_r:tr'&&/К тесту/.test(opt.after(m[1]+'_r:tr')),'«Повторить» открывает тренажёр темы, после него — тест');
  opt.done(m[1]+'_r:tr',7,10);check(/тренажёр 7 из 10/.test(app.innerHTML)&&app.innerHTML.includes(m[1]+'_r:te')&&!r.calls.some(c=>/log|save|attempt/.test(c[0])),'после тренажёра стол ведёт к тесту, в базу ничего не ушло');
  opt.done(m[1]+'_r:te',6,8);check(/тест 6 из 8, на сегодня всё/.test(app.innerHTML)&&/Другая тема/.test(app.innerHTML),'после теста — «на сегодня всё»');opt.done('gl1:tr',1,10);check(!/1 из 10/.test(app.innerHTML),'обычный тренажёр урока в повторение не попадает');
  r=run('',hk(null));await wait();check(!/data-rep|повторение, по желанию/.test(app.innerHTML),'каникулы кончились: повторение исчезло само');
  // личные задания
  XT=[{id:'x1',kind:'behavior',reason:'Телефон на уроке',title:'Глагол: упр. 12',what:'ex',ref:{ch:'glag',lid:'gl1',ex:[12]},due:'2027-01-02',res:null,done:false},{id:'x2',kind:'weak',reason:null,title:'Глагол: тренажёр',what:'tr',ref:{ch:'glag'},due:'2027-01-03',res:null,done:false}];
  r=run('',hk(null));await wait();check(/за поведение: телефон на уроке/.test(app.innerHTML)&&/data-xo="x1"/.test(app.innerHTML),'личное задание на столе ученика, причина видна');
  await click({lift:'t'});check(/Причина: Телефон на уроке/.test(els.obj.innerHTML)&&/Потренируйтесь в этой теме/.test(els.obj.innerHTML)&&/покажите учителю/.test(els.obj.innerHTML),'в списке: причина, тренировка, что делать с тетрадью');
  await click({xo:'x1'});check(opt.go==='gl1~n12','упражнение открывается в учебнике');
  r.calls.length=0;await click({xo:'x2'});check(opt.go==='glag_r:tr'&&/Готово/.test(opt.after('glag_r:tr')),'тренажёр по слабой теме');opt.done('glag_r:tr',8,10);await wait();const dn=r.calls.find(c=>c[0]==='student_extra_done');check(dn&&dn[1].pid==='x2'&&dn[1].ok===8&&dn[1].n===10&&!/data-xo="x2"/.test(app.innerHTML),'результат ушёл учителю, задание сделано');
  srv=(f=>(fn,b)=>{if(fn==='student_extra')throw new Error('404');return f(fn,b)})(srv);r=run('',hk(null));await wait();check(isDesk(),'база ещё без личных заданий: страница работает');
  process.exit(fail?1:0);
})();

// Проверка кабинета учителя (kabinet/uchitel/): вход, первая выгрузка в базу, загрузка из базы. Сеть подменена заглушкой.
// Запуск: node tools/test/kabinet-uchitel.js
const fs=require('fs'),path=require('path');const html=fs.readFileSync(path.join(__dirname,'../../kabinet/uchitel/index.html'),'utf8');
let code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));code=code.replace(/\}\s*$/,'global.__T={extraSheet,xLoad,xRows,xNums,weakOf,tgLink,tgSend,repNow,repSheet,vToday,cardsSheet,issue,issOf,entMsg,setBack,planDates,whenText,nextDate,vProg,moveNb,setHw,setTopic,topicDay,prevLessonDate,lessonDates,openJournal,putMark,up,desk,typeTopic,lesson,peopleSheet,closeSheet,vZad,vPeople,pasteNames,loadEntry,zJourSheet,zNewSheet,consSheet,ui,S,render,get dirty(){return dirty}};\n}');let fail=0;const check=(c,m)=>{if(!c){fail++;console.log('ОШИБКА:',m)}else console.log('ok:',m)};
const els={};const mk=id=>({id,innerHTML:'',textContent:'',style:{},dataset:{},hidden:false,value:'',children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},getAttribute(){return null},addEventListener(){},removeEventListener(){},querySelector:()=>mk('q'),querySelectorAll:()=>[],contains:()=>false,focus(){},scrollIntoView(){},closest:()=>null,reportValidity:()=>true,getBoundingClientRect:()=>({top:0,left:0,width:100,height:100})});
const store={};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
global.document={getElementById:id=>els[id]||(els[id]=mk(id)),querySelector:()=>mk('q'),querySelectorAll:()=>[],addEventListener(){},documentElement:mk('html'),body:mk('body'),createElement:()=>mk('c'),activeElement:null};
global.window=global;global.navigator={onLine:true,userAgent:'test',vibrate(){}};global.location={pathname:'/kabinet/uchitel/',hash:'',href:'https://example.github.io/interactive.russian/kabinet/uchitel/'};
global.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
global.requestAnimationFrame=f=>0;global.confirm=()=>true;
const calls=[];let server={teacher:{name:'Т',is_admin:true},groups:{}};
global.fetch=async(url,o)=>{const b=JSON.parse(o.body||'{}');calls.push(url.split('/').slice(-1)[0]);
  const ok=(j)=>({ok:true,status:200,json:async()=>j,text:async()=>JSON.stringify(j)});
  if(url.includes('/auth/v1/user'))return ok({email:'t@example.invalid'});
  if(url.includes('/auth/v1/signup')){server.signupUrl=url;return ok({id:'u1'})}
  if(url.includes('/auth/v1/token?grant_type=password'))return b.password==='goodpass1'?ok({access_token:'AT',refresh_token:'RT',expires_in:3600,user:{email:b.email}}):{ok:false,status:400,json:async()=>({error_description:'Invalid login credentials'}),text:async()=>''};
  if(url.endsWith('kab_claim'))return ok(server.teacher);
  if(url.endsWith('kab_load'))return ok({teacher:server.teacher,order:Object.keys(server.groups),groups:server.groups});
  if(url.endsWith('kab_save_group')){server.groups[b.gkey]=b.doc;return ok('2026')}
  if(url.endsWith('log_error'))return ok(null);
  if(url.endsWith('kab_consents'))return ok({s1:{version:'v1-test',at:'2026-12-20T10:00:00Z'},s2:{version:'v0',at:'2026-12-01T10:00:00Z'}});
  if(url.endsWith('kab_group_code')){server.renew=b.renew;return ok(b.renew?'654321':'123456')}
  if(url.endsWith('kab_student_auth'))return ok(server.auth=server.auth||{[server.groups.B.students[0].id]:{at:'2026-12-24T10:00:00Z',last:null,login:null}});
  if(url.endsWith('kab_issue')){const o={};b.skeys.forEach((k,i)=>{if(server.auth[k]&&!b.renew)return;const l=(server.auth[k]||{}).login||'gora'+(222+i);server.auth[k]={at:'2027-01-01T10:00:00Z',last:null,login:l};o[k]={login:l,pw:'reka-mart-'+(b.renew?'7777':4444+i)}});server.issued=b;return ok(o)}
  if(url.endsWith('kab_student_links')){server.linksFor=b.gkey;return ok(Object.fromEntries(server.groups[b.gkey].students.map((s,i)=>[s.id,'abcdefghjk'+(20+i)])))}
  if(url.endsWith('kab_agreed'))return ok(server.agreed||null);
  if(url.endsWith('kab_accept')){server.agreed=b.ver;return ok(null)}
  if(url.endsWith('kab_extra_add')){server.ex=b;return ok('id1')}if(url.endsWith('kab_extra'))return ok(server.xl||[]);
  if(url.endsWith('kab_create_assignment')){server.created=b;return ok('NEWCODE')}
  if(url.endsWith('kab_assignments'))return ok([{code:'ABCD234',title:'Звуки и буквы',chapter:'zvuki',lessons:[1,2],due:'2026-12-25',attempts:[{id:'at1abcdefgh',name:server.groups.B.students[1].name,status:'done',grade:5,score:8,max:8,violations:2},{id:'at2abcdefgh',name:'Кто-то Чужой',status:'started'}]}]);
  throw new Error('unexpected '+url)};
global.setInterval=()=>0;let asked=0;global.KabAgree={VER:'v1-test',need:()=>true,ask:async k=>{asked++;return 'v1-test'},docs:'../dokumenty/'};global.addEventListener=()=>{};
(0,eval)(fs.readFileSync(path.join(__dirname,'../../kabinet/graf.js'),'utf8'));(0,eval)(fs.readFileSync(path.join(__dirname,'../../kabinet/kalendar.js'),'utf8'));const ses={};global.sessionStorage={getItem:k=>ses[k]??null,setItem:(k,v)=>ses[k]=String(v),removeItem:k=>delete ses[k]};
(0,eval)(fs.readFileSync(path.join(__dirname,'../../kabinet/stol/geo.js'),'utf8'));
for(const f of ['stol.js','povtor.js','list.js','kniga.js','drag.js'])(0,eval)(fs.readFileSync(path.join(__dirname,'../../kabinet/'+f),'utf8'));
try{eval(code)}catch(e){console.log('EVAL ERR',e.stack);process.exit(1)}
(async()=>{
  await new Promise(r=>setTimeout(r,50));
  check(els.sync.textContent.includes('войти')&&!calls.length,'без входа — ничего не уходит в сеть');
  els.sync.onclick();check(els.sin.innerHTML.includes('acf'),'окно входа');
  document.getElementById('acem').value='t@example.invalid';document.getElementById('acpw').value='bad';await els.acf.onsubmit({preventDefault(){}});await new Promise(r=>setTimeout(r,20));
  check(els.acmsg.textContent.includes('Неверный'),'неверный пароль');
  els.acpw.value='goodpass1';await els.acf.onsubmit({preventDefault(){}});await new Promise(r=>setTimeout(r,50));
  check(els.sync.textContent==='сохранено'&&server.groups.B&&server.groups.C,'после входа обе группы выгружены в пустую базу');
  check(store.kab_synced==='1','после первой успешной выгрузки устройство помечено как сверенное с базой');
  // second start: server has data, local differs -> server wins
  server.groups.B.students[0].name='Серверный Ученик';
  calls.length=0;
  delete global.__x;eval(code);await new Promise(r=>setTimeout(r,50));
  check(JSON.parse(store.kab_v1).groups.B.students[0].name==='Серверный Ученик'&&!calls.includes('kab_save_group'),'при запуске берётся версия из базы');
  check(store.kab_dirty==='[]','несохранённых правок нет');
  const T=global.__T;T.ui.tab='zad';T.ui.gid='B';T.render();await new Promise(r=>setTimeout(r,30));T.render();
  const h=els.obj.innerHTML;check(h.includes('Звуки и буквы')&&h.includes('сдали 1 из 8'),'вкладка «Задания»: задание и счёт сдавших');
  T.ui.zopen='ABCD234';T.render();check(els.obj.innerHTML.includes('нет в группе')&&els.obj.innerHTML.includes('нарушений: 2'),'результаты: чужое имя и нарушения видны');
  T.zJourSheet('ABCD234');document.getElementById('zjd').value='2026-12-18';calls.length=0;els.zjgo.onclick();
  const sid=T.S.groups.B.students[1].id;check(T.S.groups.B.lessons['2026-12-18'].marks[sid]===5&&T.S.groups.B.lessons['2026-12-18'].wt==='t','оценка из теста поставлена в журнал, вид работы «Тест»');
  await new Promise(r=>setTimeout(r,900));check(calls.includes('kab_save_group'),'и ушла в базу');
  T.zNewSheet();check(els.sin.innerHTML.includes('Новое задание'),'окно нового задания');
  const g=id=>document.getElementById(id);g('zch').value='zvuki';g('zch').onchange();Object.assign(g('zth'),{checked:true});Object.assign(g('ztr'),{checked:true});Object.assign(g('zte'),{checked:true});
  g('znt').value='8';g('zqs').value='45';g('zcheat').value='warn';g('zdue').value='2026-12-25';g('ztitle').value='';
  await g('zgo').onclick();check(server.created&&server.created.gkey==='B'&&server.created.a.chapter==='zvuki'&&server.created.a.lessons.length===6&&els.sin.innerHTML.includes('#NEWCODE'),'задание создаётся, ссылка показана');
  await T.consSheet();check(els.sin.innerHTML.includes('1/8')&&els.sin.innerHTML.includes('старая версия')&&els.sin.innerHTML.includes('ещё нет'),'согласия: счёт и состояние по ученикам');
  check(asked===1&&server.agreed==='v1-test','учитель видит окно согласия один раз, согласие записано в базу');
  global.navigator.clipboard={writeText:async t=>{server.copied=t}};
  for(const tab of ['today','lesson','book','prog','journal','zad','hw']){T.ui.tab=tab;let ok=true;try{T.render()}catch(e){ok=false;console.log(e.stack)}check(ok&&(tab==='today'?els.app:els.obj).innerHTML.length>50,'вкладка '+tab+' рисуется');}
  T.ui.tab='today';T.render();check(!/Задать|band|tiles3/.test(els.app.innerHTML),'на «Сегодня» только главное');
  // стол: тема прошлых уроков не переписывается, открытое окно держит группу
  {const g=T.S.groups.B,gid=T.ui.gid;T.ui.dk='B';T.ui.dkA=T.desk().ak;T.render();const k=T.ui.gid,G=T.S.groups[k],d=T.ui.date,L=T.lesson(G,d,true),t0=G.topics.find(x=>x.id===L.topicId),past=Object.keys(G.lessons).filter(x=>x<d).pop();
    if(past&&t0){const was=G.lessons[past].topicId;G.lessons[past].topicId=t0.id;const name=t0.title,n=G.topics.length;els.dtopic=els.dtopic||{value:'',style:{setProperty(){}}};T.typeTopic('Контрольная работа');const H=T.S.groups[k];
      check(H.topics.find(x=>x.id===t0.id).title===name&&H.topics.length===n+1&&H.topics.find(x=>x.id===H.lessons[d].topicId).title==='Контрольная работа','новая тема на листе не переписывает прошлый урок');H.lessons[past].topicId=was}
    T.peopleSheet();const o=T.ORDER||['B','C'],other=o.find(x=>x!==k);T.ui.dk=other;T.ui.dkA=T.desk().ak;T.render();check(T.ui.gid===k,'пока открыто окно, стол не меняет группу');T.closeSheet();T.ui.dk=null;T.ui.gid=gid}
  {const k=T.ui.gid,G=()=>T.S.groups[k],ds=Object.keys(G().lessons).sort(),d=ds[ds.length-1],pv=T.prevLessonDate(G(),d),keep=T.ui.date;if(pv){T.ui.date=d;T.ui.tab='hw';const P=G().lessons[pv];P.hw=P.hw||'Упр. 1';const a=G().students.find(x=>!(P.absent||[]).includes(x.id));T.render();
    T.moveNb(a.id,'n');check(G().lessons[pv].done[a.id]===false&&/data-pile="n"[^]*data-nb="/.test(els.obj.innerHTML),'тетрадь переложена в «Не сдали»');T.moveNb(a.id,'y');check(G().lessons[pv].done[a.id]===true,'тетрадь переложена в «Сдали»');T.moveNb(a.id,'q');check(!(a.id in G().lessons[pv].done),'тетрадь снова не проверена')}
    const day=T.lessonDates(G())[0];T.setHw({ch:'zvuki',lid:'zv1',th:false,ex:[3]},day);check(/3/.test(G().lessons[day].hw)&&G().lessons[day].hwItems.length>0,'упражнение из учебника задано на дом');const t=G().topics[G().topics.length-1];T.setTopic(t.id);check(G().lessons[T.topicDay()].topicId===t.id,'тема из плана стала темой урока этой группы');T.ui.date=keep;T.ui.tab='today'}
  T.ui.tab='journal';T.render();check(/jgrid/.test(els.obj.innerHTML)&&/class="dsk/.test(els.app.innerHTML),'журнал раскрыт книгой, стол остаётся под ним');
  {const g=T.S.groups[T.ui.gid],st=g.students.slice().sort((a,b)=>a.name.localeCompare(b.name,'ru')),d=Object.keys(g.lessons).filter(x=>x<=new Date().toISOString().slice(0,10)).sort().pop();T.openJournal(st[0].id,d);
    check(/class="kpd"/.test(els.obj.innerHTML)&&T.ui.cell===st[0].id+'|'+d,'фамилия на столе открывает журнал на своей клетке');
    T.putMark('4');check(g.lessons[d].marks[st[0].id]===4&&T.ui.cell===st[1].id+'|'+d,'отметка в клетке, рамка у следующего');
    T.putMark('н');check(T.S.groups[T.ui.gid].lessons[d].absent.includes(st[1].id),'«н» в клетке');
    T.up();T.up();check(T.ui.tab==='today','шаг назад: клетка, потом стол')}
  // ученики: личные ссылки и вставка списка
  T.ui.gid='B';T.ui.tab='today';const nB=T.S.groups.B.students.length;
  T.ui.paste='1. Новиков Пётр\n\n'+T.S.groups.B.students[0].name+'\nНовиков Пётр\n  Орлова   Мария ';
  check(JSON.stringify(T.pasteNames())===JSON.stringify(['Новиков Пётр','Орлова Мария']),'вставка списка: номера, пустые строки, повторы и уже записанные убраны');
  check(T.vPeople(true).includes('pastestu'),'в «Учениках» есть вставка списка');
  T.vPeople(true);await new Promise(r=>setTimeout(r,60));const hp=T.vPeople(true),B=()=>T.S.groups.B.students;
  check(/Выдать логины: 7/.test(hp)&&hp.includes('со своим паролем: 1')&&hp.includes('123456')&&!hp.includes('data-pwreset')&&hp.includes('нет входа'),'«Ученики»: кому выдать логин, кто вошёл сам, код группы для них');
  T.ui.tab='today';T.ui.dk='B';T.ui.dkA=T.desk().ak;
  await T.issue(B().map(x=>x.id));check(server.issued.renew===false&&!T.issOf('B',B()[0].id)&&B().slice(1).every(x=>T.issOf('B',x.id)),'выдача всем: вошедший сам не затронут, даже если его прислали');
  T.cardsSheet(null);const cs=els.sin.innerHTML,c1=T.issOf('B',B()[1].id);check(cs.includes(c1.login)&&cs.includes(c1.pw)&&/Отправлено 0 из 7/.test(cs)&&cs.includes('Свой пароль с'),'карточки: логин, пароль, счёт отправленных');
  check((m=>m.includes('/kabinet/uchenik/#l='+c1.login)&&m.includes('Пароль: '+c1.pw)&&!m.includes(B()[1].name))(T.entMsg(c1).join('\n')),'сообщение ученику: ссылка с логином, логин, пароль');
  await T.issue([B()[1].id],true);check(T.issOf('B',B()[1].id).pw==='reka-mart-7777'&&T.issOf('B',B()[1].id).login===c1.login,'новый пароль одному, логин прежний');
  check(!Object.values(store).some(v=>/reka-mart/.test(v))&&/reka-mart/.test(ses.kab_iss),'пароли только в памяти вкладки, в постоянную память и в журнал не попадают');
  // Telegram: открывается приложение, а не сайт; пароль ни в один адрес сайта не попадает
  {const u=T.tgLink(T.entMsg(c1)),q=new URLSearchParams(u.split('?')[1]),grp=T.entMsg();check(/^tg:\/\/msg_url\?url=https%3A/.test(u)&&q.get('url').endsWith('#l='+c1.login)&&q.get('text').includes('\n\nЛогин: '+c1.login+'\nПароль: '+c1.pw)&&!q.get('url').includes(c1.pw),'ссылка Telegram: адрес, русский текст и переносы строк целы');
   check(grp[0].endsWith('/kabinet/uchenik/')&&!/Пароль:|reka|#l=/.test(grp.join()),'сообщение для группы: без логинов и паролей');
   const ev={};global.addEventListener=(k,f)=>{ev[k]=f};global.removeEventListener=k=>{delete ev[k]};document.removeEventListener=()=>{};let sent=0,url='';global.KAB_TG=x=>{url=x};calls.length=0;T.tgSend(T.entMsg(c1),()=>sent++);check(!sent&&url===u,'до ухода в Telegram ничего не отмечено');ev.blur();check(sent===1&&!ev.blur&&!calls.length,'ушёл в Telegram: отмечено один раз, в базу и в сеть ничего не ушло');global.addEventListener=()=>{}}
  // повторение на каникулах
  {const g=T.S.groups.B,h0=KabCal.hol,KBm={};g.topics.forEach((t,i)=>{t.status=i<2?'done':'next'});KBm[g.topics[0].title]='glag';KBm[g.topics[1].title]='mest';Object.assign(KabBook,{has:()=>true,chap:t=>KBm[t]||'',title:c=>({glag:'Глагол',mest:'Местоимение'})[c]});KabCal.hol=()=>({from:'2026-12-20',back:'2099-01-18',sure:true});
   let R=T.repNow(g,{list:[]});check(R&&R.x.ch==='glag'&&R.l.length===2&&!R.on,'учителю предложена пройденная тема');R=T.repNow(g,{list:[{chapter:'glag',title:'Глагол',due:'2098-01-01',created_at:'2026-12-30T10:00:00Z'}]});check(R.on&&R.x.ch==='mest','заданная тема второй раз не предлагается');check(T.repNow(g,{list:[]},0)&&T.repNow(g,null)===null,'пока задания не загружены, предложения нет');
   T.ui.gid='B';T.ui.zad={B:{list:[]}};T.repSheet();$e=id=>document.getElementById(id);$e('rpc').value='mest';const dd=new Date(Date.now()+3*864e5).toISOString().slice(0,10);$e('rpd').value=dd;server.created=null;await $e('rpgo').onclick();const a=server.created&&server.created.a;check(a&&a.chapter==='mest'&&a.due===dd&&a.rules.qSec===45&&a.steps.train&&a.steps.test&&a.lessons.length>4,'повторение задаётся обычным заданием с временем на вопрос');
   KabCal.hol=()=>null;check(T.repNow(g,{list:[]})===null,'каникулы кончились: предложения нет');KabCal.hol=h0}
  // личные задания
  {const g=T.S.groups.B,s1=g.students[1],E=id=>document.getElementById(id);T.ui.gid='B';KabBook.chap=t=>t===g.topics[0].title?'glag':'';KabBook.has=()=>true;
   T.ui.zad={B:{list:[{chapter:'mest',attempts:[{name:s1.name,status:'done',score:2,max:8}]}]}};const W=T.weakOf(g,s1.id);check(W.some(w=>w.ch==='mest'&&/2 из 8/.test(w.w)),'подсказка: где ученик чаще ошибается');
   check(JSON.stringify(T.xNums('12, 15–17; 15 abc'))==='[12,15,16,17]','номера упражнений: запятые, промежутки, повторы');
   server.ex=null;T.extraSheet({sid:s1.id,kind:'behavior',ch:'glag',what:'ex',ex:'12'});check(/Причина, ученик её увидит/.test(els.sin.innerHTML)&&/Телефон на уроке/.test(els.sin.innerHTML),'за поведение: поле причины и готовые варианты');
   E('xs').value=s1.id;E('xr').value='  ';E('xe').value='12';E('xd').value='2099-01-01';E('xn').value='для себя';await E('xgo').onclick();check(!server.ex&&/причину/.test(E('xm').textContent),'без причины задание за поведение не уходит');
   E('xr').value='Опоздание';await E('xgo').onclick();const a=server.ex;check(a&&a.gkey==='B'&&a.skey===s1.id&&a.x.reason==='Опоздание'&&/упр. 12|12/.test(a.x.title)&&a.x.ref.ex[0]===12&&!/для себя/.test(a.x.title),'задание ушло одному ученику, с причиной');
   T.extraSheet({sid:s1.id,ch:'glag'});check(!/Причина/.test(els.sin.innerHTML)&&/По слабой теме/.test(els.sin.innerHTML),'по слабой теме причины нет');E('xs').value=s1.id;E('xg').value='glag';E('xn').value='';await E('xgo').onclick();check(server.ex.x.kind==='weak'&&server.ex.x.reason===null&&server.ex.x.what==='tr','тренировка по слабой теме');
   const H=T.xRows(g,[{id:'1',s:s1.id,kind:'behavior',reason:'<b>x',title:'Упр',due:'2099-01-01'},{id:'2',s:'нет',kind:'weak',title:'т'}]);check(H.includes('&lt;b&gt;x')&&!H.includes('data-xset="done|2"'),'строки: причина без разметки, чужих учеников нет')}
  // каникулы
  {const g=T.S.groups.B,q=KabCal;check(T.nextDate({days:[1,3,5]},'2026-12-18')==='2027-01-18','после 18 декабря следующий урок 18 января');
   const P=T.planDates(g),left=g.topics.filter(t=>t.status!=='done');check(left.length&&left.every(t=>P[t.id]&&!/дек/.test(P[t.id]))&&Object.keys(P).length===left.length,'у оставшихся тем есть даты');
   const st=JSON.stringify(g.topics);T.setBack('2027-01-13');check(T.S.groups.B.back==='2027-01-13'&&T.S.groups.C.back==='2027-01-13'&&T.nextDate({days:[1,3,5]},'2026-12-18')==='2027-01-13'&&JSON.stringify(T.S.groups.B.topics)===st,'первый учебный день меняется одной датой у обеих групп, темы те же');
   await new Promise(r=>setTimeout(r,800));check(server.groups.B.back==='2027-01-13','дата сохранена в базе');q.set('')}
  // первый вход на новом устройстве с несохранёнными правками: берётся версия из базы, а не телефона
  delete store.kab_synced;const loc=JSON.parse(store.kab_v1);loc.groups.B.students=[{id:'fake1',name:'Вымышленный',notes:[]}];store.kab_v1=JSON.stringify(loc);store.kab_dirty='["B"]';
  server.groups.B.students=[{id:'real1',name:'Настоящий Ученик',notes:[]}];calls.length=0;
  eval(code);await new Promise(r=>setTimeout(r,60));
  check(JSON.parse(store.kab_v1).groups.B.students[0].name==='Настоящий Ученик'&&server.groups.B.students[0].name==='Настоящий Ученик','первый вход: список из базы не затирается старой копией с телефона');
  // вход по ссылке из письма: токены в адресе
  delete store.kab_auth;global.location.hash='#access_token=AT2&refresh_token=RT2&expires_in=3600&type=signup';global.history={replaceState(){global.location.hash=''}};
  eval(code);await new Promise(r=>setTimeout(r,60));
  check(JSON.parse(store.kab_auth||'{}').at==='AT2'&&global.location.hash===''&&els.sin.innerHTML.includes('подтверждён'),'ссылка из письма: вход по токенам из адреса, адрес очищен');
  process.exit(fail?1:0);
})();

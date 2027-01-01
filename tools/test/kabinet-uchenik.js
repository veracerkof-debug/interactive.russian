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
let srv;
function run(hash){
  const calls=[];let asked=0;
  global.window=global;global.document={getElementById:id=>id==='app'?app:el(id),addEventListener(){}};global.addEventListener=()=>{};for(const f of['graf.js','stol/geo.js','stol.js','list.js','kniga.js','drag.js'])(0,eval)(fs.readFileSync(__dirname+'/../../kabinet/'+f,'utf8'));
  global.location={hash,pathname:'/kabinet/uchenik/',reload(){}};global.history={replaceState(){}};
  global.localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}};
  global.addEventListener=()=>{};global.NATIJA_CFG={url:'https://x.supabase.co',anonKey:'k'};
  global.KabAgree={VER:'v1',ask:async()=>{asked++}};
  global.fetch=async(u,o)=>{const fn=u.split('/').pop(),b=JSON.parse(o.body);calls.push([fn,b]);const r=srv(fn,b);return {ok:true,text:async()=>JSON.stringify(r)}};
  app.innerHTML='';eval(code);return {calls,get asked(){return asked}};
}
const wait=()=>new Promise(r=>setTimeout(r,20));
const click=async ds=>{app.on({target:{closest:()=>({dataset:ds})}});await wait()};
const form=(vals)=>{for(const[k,v] of Object.entries(vals)){el(k).value=v;el(k)._real=true}el('lf')._real=true;el('lerr')._real=true;return els.lf};
(async()=>{
  srv=(fn,b)=>{if(fn==='student_roster')throw new Error('старый вызов');
    if(fn==='student_open')return b.gcode==='123456'?{list:[{k:'s1',n:'Иванов Иван',reg:false},{k:'s2',n:'Петрова Анна',reg:true}]}:{err:'code'};
    if(fn==='student_register')return b.gcode==='123456'?{code:'abcdefghjk23'}:{err:'code'};
    if(fn==='student_login')return b.pw==='secret1'?{code:'abcdefghjk24'}:{err:'pw',left:3};
    if(fn==='student_view')return b.c==='abcdefghjk23'||b.c==='abcdefghjk24'?JSON.parse(JSON.stringify(VIEW)):null;return null};
  let r=run('');await wait();check(app.innerHTML.includes('data-lg="B"')&&!r.calls.length,'без входа — выбор группы, в сеть не ходит');
  await click({lg:'B'});check(app.innerHTML.includes('lgc')&&!app.innerHTML.includes('Петрова')&&!r.calls.length,'после группы — только поле кода, имён нет и в сеть не ходит');
  el('lgc').value='000000';await els.lcf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('Неверный код')&&!app.innerHTML.includes('Петрова'),'неверный код группы — сообщение, имён нет');
  el('lgc').value='123456';await els.lcf.onsubmit({preventDefault(){}});await wait();check(app.innerHTML.includes('Петрова Анна')&&app.innerHTML.includes('первый вход'),'верный код — список имён группы');
  await click({ls:'s1'});check(app.innerHTML.includes('lpw2')&&!app.innerHTML.includes('lgc'),'первый вход: только пароль дважды');
  form({lpw:'secret1',lpw2:'secret2'});await els.lf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('не совпадают'),'пароли не совпадают — сообщение');
  r.calls.length=0;form({lpw:'secret1',lpw2:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();
  check(r.calls.some(c=>c[0]==='student_register'&&c[1].gcode==='123456'),'регистрация отправляет код группы, введённый раньше');
  check(JSON.parse(store.kab_student).code==='abcdefghjk23'&&r.asked===1&&r.calls.some(c=>c[0]==='student_accept'),'регистрация: вход запомнен, окно согласия, согласие в базу');
  await click({q:'1'});let h2=app.innerHTML;await click({lift:'q'});h2+=els.obj.innerHTML;await click({lift:'t'});h2+=els.obj.innerHTML;
  check(h2.includes('Иванов Иван')&&h2.includes('3,5')&&h2.includes('сдано ')&&h2.includes('class="ow"')&&h2.includes('контрольная')&&h2.includes('../zadanie/#ABCD234')&&h2.includes('<b class="g">4</b>')&&h2.includes('Пропусков: 1')&&h2.includes('wv big'),'II четверть: средний, отметки, пропуски, домашка, задания');
  r=run('');await wait();check(app.innerHTML.includes('Иванов Иван')&&!r.calls.some(c=>c[0]==='student_roster'),'повторный заход — сразу свои отметки, без входа');
  await click({lift:'m'});els.sheet.on({target:{closest:s=>s==='[data-out]'?{}:null}});await wait();check(!store.kab_student&&app.innerHTML.includes('data-lg'),'«Выйти» — снова экран входа');
  check(app.innerHTML.includes('data-llast')&&app.innerHTML.includes('Иванов Иван'),'на этом устройстве — «Войти как …» без кода группы');
  await click({lg:'B'});el('lgc').value='123456';await els.lcf.onsubmit({preventDefault(){}});await wait();await click({ls:'s2'});check(app.innerHTML.includes('lpw')&&!app.innerHTML.includes('lpw2'),'зарегистрированный — только пароль');
  form({lpw:'bad'});await els.lf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('Неверный пароль')&&els.lerr.textContent.includes('3'),'неверный пароль — сообщение и число попыток');
  form({lpw:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();check(JSON.parse(store.kab_student).code==='abcdefghjk24'&&app.innerHTML.includes('data-lift="q"')&&!app.innerHTML.includes('id="lf"'),'вход по паролю');
  store.kab_student=JSON.stringify({code:'zzzzzzzzzzzz'});r=run('');await wait();check(!store.kab_student&&app.innerHTML.includes('data-lg'),'пароль сброшен учителем — снова вход');
  check(!r.calls.some(c=>c[0]==='student_roster'),'старая функция списка без кода не вызывается');
  await click({llast:''});check(app.innerHTML.includes('lpw')&&!app.innerHTML.includes('lgc'),'«Войти как …» — сразу пароль');
  r.calls.length=0;form({lpw:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();check(r.calls.some(c=>c[0]==='student_login')&&!r.calls.some(c=>c[0]==='student_open')&&app.innerHTML.includes('data-lift="q"')&&!app.innerHTML.includes('id="lf"'),'вход по паролю без кода группы и без списка имён');
  process.exit(fail?1:0);
})();

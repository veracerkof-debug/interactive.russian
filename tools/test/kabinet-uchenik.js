// Проверка страницы ученика (kabinet/uchenik/) без браузера: заглушки DOM и сети.
const fs=require('fs');const html=fs.readFileSync(__dirname+'/../../kabinet/uchenik/index.html','utf8');
const code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
let fail=0;const check=(c,m)=>{if(!c){fail++;console.log('ОШИБКА:',m)}else console.log('ok:',m)};
const els={};const el=id=>els[id]||(els[id]={id,value:'',textContent:'',focus(){}});
const app={innerHTML:'',addEventListener(t,f){app.on=f}};
const store={};
const y=new Date().getFullYear(),m=new Date().getMonth(),y0=m>=7?y:y-1;
const VIEW={name:'Иванов Иван',group:'Группа B',agreed:false,lessons:[
  {d:y0+'-11-12',wt:'u',m:5,ab:false,hw:'упр. 1',done:true},{d:y0+'-11-14',wt:'kr',m:2,ab:false,hw:'упр. 2',done:false},{d:y0+'-11-17',wt:'u',m:null,ab:true,hw:null,done:null}],
  tasks:[{code:'ABCD234',title:'Звуки',due:null,grade:4,done:true}]};
let srv;
function run(hash){
  const calls=[];let asked=0;
  global.window=global;global.document={getElementById:id=>id==='app'?app:el(id)};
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
  srv=(fn,b)=>{if(fn==='student_roster')return [{k:'s1',n:'Иванов Иван',reg:false},{k:'s2',n:'Петрова Анна',reg:true}];
    if(fn==='student_register')return b.gcode==='123456'?{code:'abcdefghjk23'}:{err:'code'};
    if(fn==='student_login')return b.pw==='secret1'?{code:'abcdefghjk24'}:{err:'pw',left:3};
    if(fn==='student_view')return b.c==='abcdefghjk23'||b.c==='abcdefghjk24'?JSON.parse(JSON.stringify(VIEW)):null;return null};
  let r=run('');await wait();check(app.innerHTML.includes('data-lg="B"')&&!r.calls.length,'без входа — выбор группы, в сеть не ходит');
  await click({lg:'B'});check(app.innerHTML.includes('Петрова Анна')&&app.innerHTML.includes('первый вход'),'список имён группы, у незарегистрированных — «первый вход»');
  await click({ls:'s1'});check(app.innerHTML.includes('lcode')&&app.innerHTML.includes('lpw2'),'первый вход: код группы и пароль дважды');
  form({lcode:'000000',lpw:'secret1',lpw2:'secret2'});await els.lf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('не совпадают'),'пароли не совпадают — сообщение');
  form({lcode:'000000',lpw:'secret1',lpw2:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('Неверный код'),'неверный код группы — сообщение');
  form({lcode:'123456',lpw:'secret1',lpw2:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();
  check(JSON.parse(store.kab_student).code==='abcdefghjk23'&&r.asked===1&&r.calls.some(c=>c[0]==='student_accept'),'регистрация: вход запомнен, окно согласия, согласие в базу');
  await click({q:'1'});const h2=app.innerHTML;
  check(h2.includes('Иванов Иван')&&h2.includes('3.5')&&h2.includes('не сдал')&&h2.includes('контрольная')&&h2.includes('../zadanie/#ABCD234')&&h2.includes('оценка 4')&&/<b>1<\/b><span>пропусков/.test(h2),'II четверть: средний, отметки, пропуски, домашка, задания');
  r=run('');await wait();check(app.innerHTML.includes('Иванов Иван')&&!r.calls.some(c=>c[0]==='student_roster'),'повторный заход — сразу свои отметки, без входа');
  await click({out:''});check(!store.kab_student&&app.innerHTML.includes('data-lg'),'«Выйти» — снова экран входа');
  await click({lg:'B'});await click({ls:'s2'});check(app.innerHTML.includes('lpw')&&!app.innerHTML.includes('lcode'),'зарегистрированный — только пароль');
  form({lpw:'bad'});await els.lf.onsubmit({preventDefault(){}});await wait();check(els.lerr.textContent.includes('Неверный пароль')&&els.lerr.textContent.includes('3'),'неверный пароль — сообщение и число попыток');
  form({lpw:'secret1'});await els.lf.onsubmit({preventDefault(){}});await wait();check(JSON.parse(store.kab_student).code==='abcdefghjk24'&&app.innerHTML.includes('средний балл'),'вход по паролю');
  store.kab_student=JSON.stringify({code:'zzzzzzzzzzzz'});r=run('');await wait();check(!store.kab_student&&app.innerHTML.includes('data-lg'),'пароль сброшен учителем — снова вход');
  process.exit(fail?1:0);
})();

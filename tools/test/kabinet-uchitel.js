// Проверка кабинета учителя (kabinet/uchitel/): вход, первая выгрузка в базу, загрузка из базы. Сеть подменена заглушкой.
// Запуск: node tools/test/kabinet-uchitel.js
const fs=require('fs'),path=require('path');const html=fs.readFileSync(path.join(__dirname,'../../kabinet/uchitel/index.html'),'utf8');
const code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));let fail=0;const check=(c,m)=>{if(!c){fail++;console.log('ОШИБКА:',m)}else console.log('ok:',m)};
const els={};const mk=id=>({id,innerHTML:'',textContent:'',style:{},dataset:{},hidden:false,value:'',children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},setAttribute(){},getAttribute(){return null},addEventListener(){},removeEventListener(){},querySelector:()=>mk('q'),querySelectorAll:()=>[],contains:()=>false,focus(){},scrollIntoView(){},closest:()=>null,reportValidity:()=>true,getBoundingClientRect:()=>({top:0,left:0,width:100,height:100})});
const store={};
global.localStorage={getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]};
global.document={getElementById:id=>els[id]||(els[id]=mk(id)),querySelector:()=>mk('q'),querySelectorAll:()=>[],addEventListener(){},documentElement:mk('html'),body:mk('body'),createElement:()=>mk('c'),activeElement:null};
global.window=global;global.navigator={onLine:true,userAgent:'test',vibrate(){}};global.location={pathname:'/kabinet/uchitel/',hash:''};
global.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
global.requestAnimationFrame=f=>0;global.confirm=()=>true;
const calls=[];let server={teacher:{name:'Т',is_admin:true},groups:{}};
global.fetch=async(url,o)=>{const b=JSON.parse(o.body||'{}');calls.push(url.split('/').slice(-1)[0]);
  const ok=(j)=>({ok:true,status:200,json:async()=>j,text:async()=>JSON.stringify(j)});
  if(url.includes('/auth/v1/token?grant_type=password'))return b.password==='goodpass1'?ok({access_token:'AT',refresh_token:'RT',expires_in:3600,user:{email:b.email}}):{ok:false,status:400,json:async()=>({error_description:'Invalid login credentials'}),text:async()=>''};
  if(url.endsWith('kab_claim'))return ok(server.teacher);
  if(url.endsWith('kab_load'))return ok({teacher:server.teacher,order:Object.keys(server.groups),groups:server.groups});
  if(url.endsWith('kab_save_group')){server.groups[b.gkey]=b.doc;return ok('2026')}
  if(url.endsWith('log_error'))return ok(null);
  throw new Error('unexpected '+url)};
global.setInterval=()=>0;global.addEventListener=()=>{};
try{eval(code)}catch(e){console.log('EVAL ERR',e.stack);process.exit(1)}
(async()=>{
  await new Promise(r=>setTimeout(r,50));
  check(els.sync.textContent.includes('войти')&&!calls.length,'без входа — ничего не уходит в сеть');
  els.sync.onclick();check(els.sin.innerHTML.includes('acf'),'окно входа');
  document.getElementById('acem').value='t@example.invalid';document.getElementById('acpw').value='bad';await els.acf.onsubmit({preventDefault(){}});await new Promise(r=>setTimeout(r,20));
  check(els.acmsg.textContent.includes('Неверный'),'неверный пароль');
  els.acpw.value='goodpass1';await els.acf.onsubmit({preventDefault(){}});await new Promise(r=>setTimeout(r,50));
  check(els.sync.textContent==='сохранено'&&server.groups.B&&server.groups.C,'после входа обе группы выгружены в пустую базу');
  // second start: server has data, local differs -> server wins
  server.groups.B.students[0].name='Серверный Ученик';
  calls.length=0;
  delete global.__x;eval(code);await new Promise(r=>setTimeout(r,50));
  check(JSON.parse(store.kab_v1).groups.B.students[0].name==='Серверный Ученик'&&!calls.includes('kab_save_group'),'при запуске берётся версия из базы');
  check(store.kab_dirty==='[]','несохранённых правок нет');process.exit(fail?1:0);
})();

// Проверка личной страницы ученика (kabinet/uchenik/) без браузера: заглушки DOM и сети.
const fs=require('fs');const html=fs.readFileSync(__dirname+'/../../kabinet/uchenik/index.html','utf8');
const code=html.slice(html.lastIndexOf('<script>')+8,html.lastIndexOf('</script>'));
let fail=0;const check=(c,m)=>{if(!c){fail++;console.log('ОШИБКА:',m)}else console.log('ok:',m)};
const app={innerHTML:'',addEventListener(t,f){app.on=f}};
function run(hash,resp){
  const calls=[];let asked=0;
  global.window=global;global.document={getElementById:()=>app};global.location={hash,reload(){}};
  global.addEventListener=()=>{};
  global.NATIJA_CFG={url:'https://x.supabase.co',anonKey:'k'};
  global.KabAgree={VER:'v1',ask:async()=>{asked++}};
  global.fetch=async(u,o)=>{calls.push([u.split('/').pop(),JSON.parse(o.body)]);return {ok:true,text:async()=>JSON.stringify(u.endsWith('student_view')?resp:null)}};
  app.innerHTML='';eval(code);return new Promise(r=>setTimeout(()=>r({calls,asked}),30));
}
(async()=>{
  let r=await run('#bad',null);check(app.innerHTML.includes('личной ссылке')&&!r.calls.length,'без кода — подсказка, в сеть не ходит');
  r=await run('#abcdefghjk23',null);check(app.innerHTML.includes('не работает'),'неверный код — понятное сообщение');
  const y=new Date().getFullYear(),m=new Date().getMonth(),y0=m>=7?y:y-1;
  const D={name:'Иванов Иван',group:'Группа B',agreed:false,lessons:[
    {d:y0+'-11-12',wt:'u',m:5,ab:false,hw:'упр. 1',done:true},{d:y0+'-11-14',wt:'kr',m:2,ab:false,hw:'упр. 2',done:false},{d:y0+'-11-17',wt:'u',m:null,ab:true,hw:null,done:null}],
    tasks:[{code:'ABCD234',title:'Звуки',due:null,grade:4,done:true}]};
  r=await run('#abcdefghjk23',D);
  const h=app.innerHTML;
  check(r.asked===1&&r.calls.some(c=>c[0]==='student_accept'&&c[1].c==='abcdefghjk23'),'первый раз — окно согласия, согласие уходит в базу');
  app.on({target:{closest:()=>({dataset:{q:'1'}})}});const h2=app.innerHTML;
  check(h2.includes('Иванов Иван')&&h2.includes('3.5')&&h2.includes('не сдал')&&h2.includes('контрольная')&&h2.includes('../zadanie/#ABCD234')&&h2.includes('оценка 4'),'II четверть: средний, отметки, домашка, задания');
  check(/<b>1<\/b><span>пропусков/.test(h2),'пропуски считаются');
  D.agreed=true;r=await run('#abcdefghjk23',D);check(r.asked===0,'согласие уже есть — окна нет');
  process.exit(fail?1:0);
})();

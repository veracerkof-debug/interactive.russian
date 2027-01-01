// Предпросмотр кабинета с выдуманными данными (сеть подменена, в базу ничего не уходит).
// node tools/kabinet_preview.js <папка> — папку можно открыть или опубликовать отдельно от сайта.
const fs=require('fs'),path=require('path'),K=path.join(__dirname,'../kabinet'),out=process.argv[2];if(!out)throw 'папка?';
fs.mkdirSync(out,{recursive:true});
for(const f of ['kab.css','graf.css','graf.js','stol.css','stol.js','stol','list.js','drag.js','kniga.js','kniga.css','fonts','uchitel/uchitel.css','uchitel/agree.js','uchitel/sb.js','uchitel/index.html','uchenik/index.html','dokumenty','i18n.js','config.js','zadanie/index.html','zadanie/zadanie.css','zadanie/zadanie.js','zadanie/zstore.js','zadanie/data'])fs.cpSync(path.join(K,f),path.join(out,f),{recursive:true});
// учебник: уроки каждой главы одним файлом (в предпросмотре меньше файлов); --glavy a,b — только эти главы
{const G=path.join(K,'kniga'),D=path.join(out,'kniga'),only=(process.argv[3]||'').replace('--glavy=','').split(',').filter(Boolean);if(!fs.existsSync(G))require('./kabinet_kniga.js');fs.mkdirSync(D,{recursive:true});
 for(const f of fs.readdirSync(G))if(!/\.json$/.test(f)||f==='index.json')fs.copyFileSync(path.join(G,f),path.join(D,f));
 for(const p of JSON.parse(fs.readFileSync(path.join(G,'index.json'))).parts)for(const c of p.ch)if(!only.length||only.includes(c.id))fs.writeFileSync(path.join(D,'ch-'+c.id+'.json'),'['+c.les.map(l=>fs.readFileSync(path.join(G,l[0]+'.json'),'utf8')).join(',')+']')}
const stub=String(function(){
  try{localStorage.setItem('kab_probe','1');localStorage.removeItem('kab_probe')}catch(e){   // страница может открыться там, где память браузера закрыта
    const M={};['getItem','setItem','removeItem','clear'].forEach((k,i)=>Object.defineProperty(M,k,{value:[x=>Object.prototype.hasOwnProperty.call(M,x)?M[x]:null,(x,v)=>{M[x]=String(v)},x=>{delete M[x]},()=>{Object.keys(M).forEach(x=>delete M[x])}][i]}));
    Object.defineProperty(window,'localStorage',{value:M,configurable:true})}
  const q=new URLSearchParams(location.search),J=JSON,Q=s=>J.parse(J.stringify(s));
  const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
  const N=['Азизов Тимур','Каримова Мадина','Петров Артём','Юсупова Севара','Ким Даниил','Рахимов Бехзод','Смирнова Алина','Хасанова Нилуфар','Абдуллаев Сардор','Волкова Полина','Мирзаев Шахзод','Ли Виктория','Нурматова Дильноза','Соколов Максим'];
  const T=['Фонетика: звуки и буквы','Имя существительное','Имя прилагательное','Имя числительное','Местоимение','Глагол','Причастие','Деепричастие','Наречие','Предлог, союз, частица','Простое и сложное предложение','Сложносочинённое предложение','Сложноподчинённое предложение','Бессоюзное сложное предложение','Прямая речь и цитаты','Итоговый тест'];
  const H=['Упр. 12, выучить правило','Упр. 14 и 15','Сочинение, 8 предложений','Упр. 21 письменно'],ST=['Проверка домашнего задания','Повторение прошлой темы','Новая тема: объяснение','Закрепление: упражнения','Домашнее задание'];
  function group(name,n,off,now,time){const today=new Date(),td=today.getDay()||1,days=[1,3,5].includes(td)?[1,3,5]:td===0?[1,3,5]:[2,4,6],st=N.slice(off,off+n).map((x,i)=>({id:'s'+off+i,name:x,notes:[]})),L={};
    const tp=T.map((t,i)=>({id:'t'+i,title:t,n:i%5===4?2:1,status:i<now?'done':i===now?'now':'next'}));
    const d=new Date();for(let k=0;k<22;){d.setDate(d.getDate()-1);if(!days.includes(d.getDay()))continue;k++;
      const m={},dn={},ab=[];st.forEach((s,i)=>{const r=(i*7+k*5+i*k)%11;if(r===3)ab.push(s.id);else if(r<6)m[s.id]=off+i===2?[2,3,2,3,3][k%5]:[5,4,4,3,5,4,3][(i+k*3)%7];if(r!==3)dn[s.id]=(i*3+k)%5!==0});
      L[ymd(d)]={topicId:'t'+Math.max(0,now-Math.ceil(k/2)),steps:ST.map(t=>({t,done:true})),absent:ab,marks:m,dots:[],hw:H[k%4],done:dn,note:'',fin:true,wt:k%7===2?'kr':k%7===5?'d':'u'}}
    return{name,color:'',days,time,topics:tp,students:st,lessons:L}}
  const now=new Date(Date.now()+84*6e4),tm=now.getDate()===new Date().getDate()?pad(now.getHours())+':'+pad(now.getMinutes()-now.getMinutes()%5):'23:50';
  const DB={B:group('Группа B',14,0,10,tm),C:group('Группа C',6,8,8,'18:00')};
  // ?who=one — в группе один ученик; ?who=long — длинные имена и одинаковые инициалы
  if(q.get('who')==='one')Object.values(DB).forEach(g=>g.students.splice(1));
  if(q.get('who')==='long')Object.values(DB).forEach(g=>g.students.forEach((s,i)=>s.name=['Абдурахмонова-Константинопольская Мухлисахон','Каримова Мадина','Ким Максим','Курбанов Мирзохид','Кузнецова Мария','Ли Ян'][i]||s.name));
  if(q.get('empty'))Object.values(DB).forEach(g=>g.lessons={});   // так выглядит начало работы: отметок ещё нет
  const AS=g=>[{code:'DEMO234',title:'Причастный оборот',chapter:'prichastie',lessons:[3,4],due:ymd(new Date(Date.now()+2*864e5)),attempts:DB[g].students.slice(0,Math.ceil(DB[g].students.length*.7)).map((s,i)=>({id:'a'+i,name:s.name,status:i===3?'started':'done',grade:i===3?null:[5,4,3,5,4][i%5],score:i===3?null:[8,7,5,8,7][i%5],max:8,violations:i===2?2:0}))},
    {code:'DEMO567',title:'Деепричастие: итог',chapter:'deeprich',lessons:[1,2,3],due:ymd(new Date(Date.now()-3*864e5)),attempts:DB[g].students.slice(1).map((s,i)=>({id:'b'+i,name:s.name,status:'done',grade:[4,5,5,3][i%4],score:[6,8,8,5][i%4],max:8,violations:0}))}];
  const view=()=>{const g=DB.B,s=g.students[1];return{name:s.name,group:g.name,agreed:true,lessons:Object.keys(g.lessons).sort().map(d=>{const L=g.lessons[d];return{d,wt:L.wt,m:L.marks[s.id]||null,ab:L.absent.includes(s.id),hw:L.hw,done:L.done[s.id]??null}}),tasks:[{code:'DEMO234',title:'Причастный оборот',due:ymd(new Date(Date.now()+2*864e5)),grade:null,done:false},{code:'DEMO567',title:'Деепричастие: итог',due:null,grade:5,done:true}]}};
  const F=window.fetch.bind(window);window.fetch=async(u,o)=>{u=String(u);const kn=/^(.*\/kniga\/)(\w+)\.json$/.exec(u);if(kn&&kn[2]!=='index'){const ix=await(await F(kn[1]+'index.json')).json(),ch=ix.parts.flatMap(p=>p.ch).find(c=>c.les.some(l=>l[0]===kn[2])),L=(await(await F(kn[1]+'ch-'+ch.id+'.json')).json()).find(l=>l.id===kn[2]);return{ok:true,status:200,json:async()=>L}}if(!/supabase/.test(u))return F(u,o);const b=o&&o.body?J.parse(o.body):{},f=u.split('/').pop().split('?')[0];let r=null;
    if(f==='token')r={access_token:'x',refresh_token:'x',expires_in:9e5,user:{email:b.email||'demo@example.com'}};
    if(f==='kab_claim')r={name:'Учитель (пример)',is_admin:true};if(f==='kab_agreed')r=window.KabAgree&&KabAgree.VER;
    if(f==='kab_load')r={order:['B','C'],groups:DB};if(f==='kab_assignments')r=AS(b.gkey);if(f==='kab_group_code')r='482 615'.replace(' ','');
    if(f==='kab_student_auth')r={};if(f==='kab_consents')r=Object.fromEntries(DB[b.gkey].students.slice(2).map(s=>[s.id,{version:KabAgree.VER,at:'2026-12-21'}]));
    if(f==='student_open')r={list:DB[b.gshort].students.map((s,i)=>({k:s.id,n:s.name,reg:i%3===1}))};if(f==='student_login'||f==='student_register')r={code:'abcdefghjk23'};if(f==='student_view')r=view();if(f==='get_assignment')r={code:'DEMO234',title:'Причастный оборот',chapter:'prichastie',lessons:[1],due:'',group_name:'',students:[DB.B.students[1].name],steps:{theory:!q.get('test'),train:!q.get('test'),test:true},rules:{qSec:+(q.get('sec')||45),nTest:5,nTrain:4,cheat:'log'}};
    return{ok:true,status:200,json:async()=>Q(r),text:async()=>J.stringify(r)}};
  try{['kab_theme','kab_v1','kab_dirty','kab_synced','kab_auth','kab_hello','kab_jv','kab_student','kab_last','kab_kn','kab_kn_m','kab_nb'].forEach(k=>localStorage.removeItem(k));
    if(q.get('jv'))localStorage.setItem('kab_jv',q.get('jv'));if(q.get('in'))localStorage.setItem('kab_auth',J.stringify({at:'x',rt:'x',exp:Date.now()+9e9,email:'demo@example.com'}));
    if(q.get('new'))Object.keys(localStorage).filter(k=>/^natija/.test(k)).forEach(k=>localStorage.removeItem(k));
    if(!q.get('consent'))localStorage.setItem('kab_agree','v1-2026-12-20');   // окно согласия в предпросмотре: ?consent=1
    else localStorage.removeItem('kab_agree');
    if(q.get('stu'))localStorage.setItem('kab_student',J.stringify({code:'abcdefghjk23'}));
    if(q.get('theme'))document.documentElement.dataset.theme=q.get('theme')}catch(e){}
  window.PREVIEW=q;
});
const tail=String(function(){const q=window.PREVIEW;if(q.get('slow'))window.LEAF_MS=+q.get('slow');if(q.get('at'))window.DIVE_AT=+q.get('at');   // для съёмки: ?in=1&tab=journal — сразу нужный экран
  addEventListener('DOMContentLoaded',()=>{const e=document.getElementById('acem'),p=document.getElementById('acpw');if(e){e.value='demo@example.com';p.value='demo-demo'}});
  const C=(q.get('tab')?['#app [data-tab="'+q.get('tab')+'"],#app .go[data-open]'].map(x=>q.get('tab')==='lesson'?'#app .go':q.get('tab')==='journal'?'#app .jp button':x.split(',')[0]):[]).concat((q.get('click')||'').split('~').filter(Boolean));C.forEach((c,i)=>setTimeout(()=>{if(c[0]==='@'){window.DIVE_AT=c==='@'?null:+c.slice(1);return}const x=document.querySelector(c);x&&x.click()},250+i*450));   // нажатия подряд через ~
  if(q.get('type'))setTimeout(()=>{const[i,v]=q.get('type').split(':'),x=document.getElementById(i);if(x){x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));if(q.get('enter'))x.form.requestSubmit()}},3600);   // набрать текст в поле
  if(q.get('hold'))setTimeout(()=>{const x=[...document.querySelectorAll('.kwin .bterm')][+q.get('hold')];x&&x.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true}))},3600);
  if(q.get('drag'))setTimeout(()=>{const[sel,dx,dy,up]=q.get('drag').split('|'),x=document.querySelector(sel);if(!x)return;const r=x.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2,ev=(t,a,b)=>(t==='pointerdown'?x:document).dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,isPrimary:true,pointerId:7,pointerType:q.get('pt')||'touch',clientX:a,clientY:b,button:0}));
    ev('pointerdown',X,Y);setTimeout(()=>{for(let i=1;i<=14;i++)setTimeout(()=>{ev('pointermove',X+dx*i/14,Y+dy*i/14);if(i===14&&up)ev('pointerup',X+ +dx,Y+ +dy)},i*16)},300)},+(q.get('dt')||3000));   // снимок вещи на весу: drag=что|вправо|вниз[|1 — отпустить]
  if(q.get('hide'))setTimeout(()=>['app','nav','sheet','obj'].forEach(i=>{const x=document.getElementById(i);x&&x.setAttribute('aria-hidden','true')}),300);
  if(q.get('shot')){document.documentElement.style.scrollbarWidth='none';setTimeout(()=>document.querySelectorAll('input[type=password]').forEach(x=>{const d=document.createElement('div'),c=getComputedStyle(x);d.textContent='••••••••';d.style.cssText='box-sizing:border-box;width:'+x.offsetWidth+'px;height:'+x.offsetHeight+'px;line-height:'+x.offsetHeight+'px;padding:0 14px;letter-spacing:2px;background:'+c.backgroundColor+';border-radius:'+c.borderRadius+';margin:'+c.margin;x.replaceWith(d)}),60)}   // для снимка: браузер съёмки закрашивает поля пароля
  if(q.get('y'))setTimeout(()=>scrollTo(0,+q.get('y')),700)});
for(const f of ['uchitel/index.html','uchenik/index.html','zadanie/index.html']){const p=path.join(out,f);let s=fs.readFileSync(p,'utf8').replace('<link rel="manifest" href="../manifest.webmanifest">','').replace(/<link rel="(icon|apple-touch-icon)"[^>]*>\n?/g,'');s=s.replace('</title>','</title>\n<script>('+stub+')()</script>').replace('</body>','<script>('+tail+')()</script>\n</body>');fs.writeFileSync(p,s)}
fs.writeFileSync(path.join(out,'index.html'),`<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Кабинет: новый вид</title>
<meta name="claude:search" content="Предпросмотр нового вида кабинета учителя с выдуманными учениками. Сверху переключатель: кабинет учителя, вход учителя, страница ученика и задание. Внутри работают все вкладки: сегодня, урок, учебник, план, журнал, задания.">
<style>:root{color-scheme:light dark}:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}html,body{height:100%;margin:0}body{display:flex;flex-direction:column;height:100dvh;background:light-dark(#fff,#111112);color:light-dark(#18181A,#F1F0ED);font:500 14px/1.3 system-ui,sans-serif}div{display:flex;gap:2px;align-items:center;padding:4px 8px;background:light-dark(#F3F3F2,#1D1D1F);overflow-x:auto;scrollbar-width:none;flex:none}span{color:light-dark(#68686C,#9D9DA2);white-space:nowrap;padding:0 8px;font-size:13px}button{font:inherit;border:0;background:none;color:inherit;min-height:44px;padding:0 8px;border-radius:10px;cursor:pointer;white-space:nowrap}button[aria-pressed=true]{background:light-dark(#fff,#111112);font-weight:700}iframe{flex:1;border:0;width:100%;min-height:0}</style></head>
<body><div>${[['uchitel/index.html?in=1','Кабинет'],['uchitel/index.html','Вход учителя'],['uchenik/index.html','Вход ученика'],['uchenik/index.html?stu=1','Ученик'],['zadanie/index.html?stu=1&amp;new=1#DEMO234','Задание'],['uchitel/index.html?in=1&amp;empty=1','Пустой']].map(([u,t],i)=>`<button aria-pressed="${!i}" data-p="${u}">${t}</button>`).join('')}<span>ученики выдуманы</span></div><iframe title="Кабинет" src="uchitel/index.html?in=1"></iframe>
<script>{const B=document.querySelectorAll('button'),F=document.querySelector('iframe'),th=()=>document.documentElement.dataset.theme||'';
const open=u=>{const t=th();if(t){const [a,h]=u.split('#');u=a+(a.includes('?')?'&':'?')+'theme='+t+(h?'#'+h:'')}const n=F.cloneNode();n.src=u;document.querySelector('iframe').replaceWith(n)};
B.forEach(b=>b.onclick=()=>{open(b.dataset.p);B.forEach(x=>x.setAttribute('aria-pressed',x===b))});
if(th())open(B[0].dataset.p)}</script></body></html>`);

{const p=path.join(out,'zadanie/zadanie.js');fs.writeFileSync(p,fs.readFileSync(p,'utf8').replace(/^if\('serviceWorker'.*$/m,''))}   // в предпросмотре без сервис-воркера

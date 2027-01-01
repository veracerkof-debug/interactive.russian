(function(){'use strict';
const W=window.Telegram&&Telegram.WebApp,$=id=>document.getElementById(id),F=$('fr'),q=new URLSearchParams(location.search),BOT=q.get('b')==='test'?'test':'main',FN=window.NATIJA_CFG.url+'/functions/v1/tg/'+BOT+'/app',VER='tg-v1-2027-01';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),LS={g(k){try{return localStorage.getItem(k)}catch(e){return null}},s(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
let me=null,role='',later=false,asking=false,go='';
const api=async b=>{const r=await fetch(FN,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...b,init:W.initData})}),j=await r.json().catch(()=>({}));return r.ok?j:{err:j.err||'net'}};
const sheet=(h,over)=>{const s=$('scr');s.hidden=!h;s.className=over?'over':'';if(h){$('sh').innerHTML=h;$('sh').scrollTop=0;$('sh').focus({preventScroll:true})}back()};
const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
const WHY={init:'Вход устарел. Закрой это окно и открой кабинет ещё раз.',often:'Слишком много попыток. Подожди десять минут.',many:'К этому ученику уже подключены три Telegram. Отключи лишний или попроси учителя выдать новый пароль.',bad:'Не получилось подключить. Войди ещё раз.',net:'Нет связи. Проверь интернет.'};
const stop=t=>sheet(`<h1>Кабинет не открылся</h1><p>${t}</p><button class="pri" id="re">Попробовать ещё раз</button>`);

// ── рамка: страница ученика, учителя или задание ──
const U={s:'../uchenik/',t:'../uchitel/'},win=()=>{try{return F.contentWindow.document&&F.contentWindow}catch(e){return null}};
function frame(u){F.classList.add('on');F.src=u}
const student=()=>{role='s';if(me.student.agreed&&KabAgree.need())LS.s('kab_agree',KabAgree.VER);   // согласие этого ученика уже есть в базе
  LS.s('kab_student',JSON.stringify({code:me.student.code}));sheet('');enter()},teacher=()=>{role='t';sheet('');frame(U.t)};
function enter(){const z=/^z_([A-Za-z0-9]{6,8})$/.exec(go);if(z){const k='natija-zad-run-last-'+z[1];if(!LS.g(k))LS.s(k,JSON.stringify(me.student.name));frame('../zadanie/#'+z[1]);go=''}else frame(U.s)}
const wait=(f,n=80)=>new Promise((res,rej)=>{const t=()=>{let x;try{x=f(win())}catch(e){}x?res(x):n--?setTimeout(t,100):rej()};t()});
// со стола — сразу к нужному месту: урок учебника, упражнение, тренажёр, дневник, повторение
async function jump(){const g=go;go='';if(!g||g==='home')return;try{const w=await wait(w=>w.document.querySelector('.dsk .jou')&&w);
  const click=s=>{const e=w.document.querySelector(s);if(e)e.click()};
  if(g==='d')return click('[data-lift="q"]');
  const p=/^(p|x)_([\w-]+)$/.exec(g);if(p){const b=w.document.createElement('button');p[1]==='p'?b.dataset.rep=p[2]+'_r:tr':b.dataset.xo=p[2];w.document.getElementById('app').append(b);b.click();b.remove();return}
  if(g[0]!=='u')return;click('[data-lift="b"]');const m=/^u_(\w+?)(?:-(ex|tr|te|e(\d+)))?$/.exec(g);if(!m)return;
  await wait(w=>w.KabBook.has()&&w.document.querySelector('.kbk .pg')&&w.document.querySelector('.kbk .pg').children.length);let to=m[1];
  if(m[3]){try{const L=await(await fetch('../kniga/'+m[1]+'.json')).json(),e=L.ex.find(x=>x.n===+m[3]),k=w.document.getElementById('kmode');if(e&&k&&!(e.m&+k.value)){const v=[...k.options].map(o=>o.value).find(v=>e.m&+v);if(v){k.value=v;k.dispatchEvent(new w.Event('change',{bubbles:true}));await new Promise(r=>setTimeout(r,300))}}to+=e?'~n'+m[3]:'~ex'}catch(e){to+='~ex'}}else if(m[2])to+=m[2]==='ex'?'~ex':':'+m[2];
  w.KabBook.go(to,true)}catch(e){}}
F.addEventListener('load',()=>{const w=win();if(!w)return;if(/\/uchenik\//.test(w.location.pathname)&&me&&me.student)jump();check();back()});

// ── подключение: человек вошёл на обычной странице — спросить, связать ли этот Telegram ──
async function check(){if(later||!me||role==='s'&&me.student||role==='t'&&me.teacher)return;
  if(role==='s'){let c='';try{c=(JSON.parse(LS.g('kab_student')||'null')||{}).code||''}catch(e){}if(!/^[a-z2-9]{12}$/.test(c)||asking)return;asking=true;try{await wait(w=>w.document.querySelector('.dsk .jou')&&!w.document.querySelector('.kagree'),3000)}catch(e){return}finally{asking=false}   // сначала согласие самого кабинета, потом вопрос о Telegram
    const r=await api({a:'peek',code:c});if(!r.name)return;const n=r.name.split(' ');
    sheet(`<h1>${esc(n[1]||n[0])}, подключить этот Telegram?</h1><p>Тогда кабинет будет открываться без пароля, а бот сможет присылать сюда отметки, домашку и напоминания. Бот хранит номер этого аккаунта и не читает переписку.</p>
      <label><input type="checkbox" id="ok"><span>Я родитель ученика или ученик с согласия родителя, прочитал(а) <a href="../dokumenty/polozhenie.html#telegram" target="_blank" rel="noopener">положение об обработке данных</a> и согласен(на).</span></label>
      <p class="er" id="er" role="alert"></p><button class="pri" id="li" disabled>Подключить</button><button class="q" id="no">Не сейчас</button>`,1);
    $('ok').onchange=()=>{$('li').disabled=!$('ok').checked};on('no',()=>{later=true;sheet('')});
    on('li',async()=>{$('li').disabled=true;const r=await api({a:'link',code:c,ver:VER});if(r.err){$('er').textContent=WHY[r.err]||WHY.net;$('li').disabled=false;return}me=r;sheet('');if(go)enter()})}
  if(role==='t'){let k='';try{k=(JSON.parse(LS.g('kab_auth')||'null')||{}).access_token||''}catch(e){}if(!k)return;
    sheet(`<h1>Подключить этот Telegram как учительский?</h1><p>Бот будет присылать сюда тексты на проверку и слушаться твоих кнопок. Подключай только свой аккаунт: кто откроет этот Telegram, тот увидит сообщения бота об учениках.</p><p class="er" id="er" role="alert"></p><button class="pri" id="li">Подключить</button><button class="q" id="no">Не сейчас</button>`,1);
    on('no',()=>{later=true;sheet('')});on('li',async()=>{$('li').disabled=true;const r=await api({a:'teacher',token:k});if(r.err){$('er').textContent=r.err==='bad'?'Не получилось: выйди из кабинета и войди ещё раз.':WHY[r.err]||WHY.net;$('li').disabled=false;return}me=r;sheet('')})}}
// страницы в рамке меняют память браузера: вошёл — предложить связать, нажал «Выйти» — отключить
addEventListener('storage',async e=>{if(e.key==='kab_student'){if(e.newValue)check();else if(me&&me.student){me=await api({a:'unlink',role:'student'});me.student=null;later=false}}else if(e.key==='kab_auth'&&e.newValue)check()});

// ── «назад» Telegram: закрыть раскрытую вещь, из задания вернуться на стол ──
const open=()=>{const w=win();if(!w)return '';if(!$('scr').hidden)return me?'sheet':'';if(/\/zadanie\//.test(w.location.pathname))return w.document.querySelector('canvas')?'':'task';const o=w.document.getElementById('obj');return o&&!o.hidden?'obj':''};   // во время теста кнопки нет: случайный уход обрывает попытку
let bk=null;function back(){const o=open();if(o===bk||!W)return;bk=o;o&&o!=='sheet'?W.BackButton.show():W.BackButton.hide();const t=/zadanie/.test(F.src)&&!o;t?W.enableClosingConfirmation():W.disableClosingConfirmation()}
function goBack(){const o=open(),w=win();if(o==='task')return enter();if(o==='obj'){const b=w.document.querySelector('#obj [data-close],#obj .obx');if(b)b.click()}}
setInterval(back,400);

// ── настройки бота: пункт «Настройки» в меню Telegram ──
function settings(){if(!me)return;const S=me.student,both=me.student&&me.teacher;
  if(!S)return sheet(`<h1>Настройки</h1><p>${me.teacher?'Что и когда присылать группам, выбирается в чате с ботом: напиши ему «Настройки».':'Сначала войди.'}</p>${me.teacher?'<button id="out">Отключить этот Telegram</button>':''}<button class="pri" id="cl">Готово</button>`,1),on('cl',()=>sheet('')),on('out',()=>leave('teacher'));
  const row=(k,t)=>`<button class="sw" role="switch" aria-checked="${S.prefs[k]!==false}" data-k="${k}"><span>${t}</span><i>${S.prefs[k]!==false?'присылать':'нет'}</i></button>`;
  sheet(`<h1>Что присылать в Telegram</h1>${row('day','Отметка и домашка')}${row('rem','Напоминание о сроке')}${row('rep','Повторение на каникулах')}${both?'<button id="sw">Открыть кабинет '+(role==='s'?'учителя':'ученика')+'</button>':''}<button id="out">Отключить этот Telegram</button><button class="pri" id="cl">Готово</button>`,1);
  on('cl',()=>sheet(''));on('out',()=>leave('student'));on('sw',()=>role==='s'?teacher():student());
  $('sh').querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{b.disabled=true;const r=await api({a:'pref',k:b.dataset.k,v:b.getAttribute('aria-checked')!=='true'});if(!r.err)me=r;settings()})}
function leave(r){sheet(`<h1>Отключить этот Telegram?</h1><p>Бот перестанет писать сюда, номер аккаунта из базы удалится. Кабинет на сайте останется.</p><button class="pri" id="ye">Отключить</button><button class="q" id="cl">Оставить</button>`,1);on('cl',settings);
  on('ye',async()=>{$('ye').disabled=true;const x=await api({a:'unlink',role:r});if(x.err)return stop(WHY.net);me=x;if(r==='student')LS.s('kab_student',null);later=false;F.classList.remove('on');F.src='about:blank';choose()})}

function choose(){if(me.student&&me.teacher&&!/^[zupdx]/.test(go)&&go!=='t'){sheet('<h1>Кого открыть?</h1><p>К этому Telegram подключены оба кабинета.</p><button class="pri" id="te">Кабинет учителя</button><button id="st">Кабинет ученика</button>');on('te',teacher);on('st',student);return}
  if(me.teacher&&(go==='t'||!me.student))return teacher();if(me.student)return student();
  const s=()=>{role='s';sheet('');const z=go;go='';frame(U.s);go=z};if(go&&go!=='home'&&go!=='t')return s();
  sheet('<h1>Русский язык</h1><p>Войти нужно один раз. Дальше кабинет будет открываться сам.</p><button class="pri" id="st">Я ученик</button><button id="te">Я учитель</button>');on('st',s);on('te',()=>{role='t';sheet('');frame(U.t)})}
async function start(){if(!W||!W.initData)return sheet('<h1>Это кабинет для Telegram</h1><p>Открой его кнопкой в чате с ботом. В браузере кабинет открывается по обычной ссылке.</p><button class="pri" onclick="location.href=\'../uchenik/\'">Открыть в браузере</button>');
  W.ready();W.expand();try{W.disableVerticalSwipes();const c=document.documentElement.dataset.theme==='dark'||(!document.documentElement.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches)?'#33271C':'#80664A';W.setHeaderColor(c);W.setBackgroundColor(c)}catch(e){}
  W.BackButton.onClick(goBack);try{W.SettingsButton.show();W.SettingsButton.onClick(settings)}catch(e){}
  me=await api({a:'open'});if(me.err){const e=me.err;me=null;stop(WHY[e]||WHY.net);on('re',()=>e==='init'?W.close():start());return}
  go=q.get('go')||me.start||'';if(!/^[A-Za-z0-9_-]{1,64}$/.test(go))go='';choose()}
start().catch(()=>{stop(WHY.net);on('re',start)});
})();

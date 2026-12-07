// ---------- «Курс»: отдельная версия сайта (сборка --variant kurs); содержание то же, что в «Учебнике-справочнике» ----------
// Урок — единица: «Читать» (теория урока) → «Потренироваться» (тренажёр этого урока) → «Проверить себя» (тест урока) → «Дальше».
// Маршрут — ступени и главы в порядке изучения (STEPS), главная — одна кнопка «Продолжить». Уровни урока — те же, что в справочнике (lessonLevel).
// Хэш: #k-<урок>[/train|/check], список уроков — #klist. Состояние: S.kurs={cur:<id урока>} (поле только добавлено).
const KL=[];
STEPS.forEach(s=>s.ch.forEach(id=>{const c=CHAPTERS[id];if(c)c.lessons.forEach((l,i)=>KL.push({id:l.id,ch:id,i,n:i+1,step:s.n}))}));
const kIdx=id=>KL.findIndex(x=>x.id===id);
function kCurIdx(){
 const k=S.kurs&&S.kurs.cur?kIdx(S.kurs.cur):-1;if(k>=0)return lessonLevel(KL[k].id).lv>=3&&k+1<KL.length?k+1:k;
 const f=KL.findIndex(x=>lessonLevel(x.id).lv<2);return f>=0?f:0;
}
const KPH=[['read','Читать'],['train','Потренироваться'],['check','Проверить себя']];
// войти в урок: подготовить тренажёр или тест этого урока
function kEnter(id,ph){
 const L=LES[id],c=CHAPTERS[L.ch];ph=KPH.some(x=>x[0]===ph)?ph:'read';
 S.kurs=S.kurs||{};S.kurs.cur=id;save();
 route={v:'k',id:L.ch,l:id,ph};
 if(ph==='read')statSeen(id);
 if(ph==='train'&&nvHas(c,'train',L.n)){
  if(!(TR.ch===c.id&&TR.les.length===1&&TR.les[0]===L.n&&TR.run)){TR.ch=c.id;TR.les=[L.n];TR.cnt=8;TR.mode=c.wk?'all':'pick';TR.run=null;TR.setup=false}}
 if(ph==='check'&&nvHas(c,'tests',L.n)){if(!(TS&&TS.ch===c.id&&TS.key===L.n))tStart(c,L.n);TSV='run'}
}
const kNum=ch=>{const m=chById(ch);return `${m.part.n}.${m.part.ch.indexOf(m)+1}`};
// ---- главная ----
function kStepsHTML(){
 return `<section class="hmsec kstps" aria-label="Ступени курса"><h2 class="hmh">Ступени курса</h2>${STEPS.map(s=>{
  const ls=KL.filter(x=>x.step===s.n),d=ls.filter(x=>lessonLevel(x.id).lv>=2).length;
  return `<div class="kst"><div class="kstt"><b>${s.n}. ${esc(s.t)}</b><span>${d} из ${ls.length}</span></div><div class="bar"><i style="width:${ls.length?Math.round(d/ls.length*100):0}%"></i></div></div>`}).join('')}</section>`;
}
function kHomeHTML(){
 const i=kCurIdx(),e=KL[i],c=CHAPTERS[e.ch],m=chById(e.ch),l=c.lessons[e.i],v=lessonLevel(e.id);
 const known=KL.filter(x=>lessonLevel(x.id).lv>=2).length,nm=((S.prof||{}).name||'').trim();
 const segs=c.lessons.map((x,j)=>`<i class="${lessonLevel(x.id).lv>=2?'on':j===e.i?'cur':''}"></i>`).join('');
 const wk=PROFILE?weakLessons(1)[0]:null;
 const rep=wk?`<button class="hmrow" data-kgo="${wk.id}" data-kto="train"><span class="b"><b>${esc(chById(LES[wk.id].ch).t)}, урок ${LES[wk.id].n}</b><small>повторить · ${wk.g===ST.WEAK_G?'тест пока не сдан':`${wk.bad} ${plural(wk.bad,'ошибка','ошибки','ошибок')} в последних ${wk.of} ответах`}</small></span><span class="hmact">Повторить</span></button>`:'';
 return `<div class="wrap hm kh"><div class="hmbrand">${brandHTML()}</div>
 <header class="hmtop"><div class="hmhi"><h1>${greet()}</h1><div class="sub">${dateLine()}${nm||!PROFILE?'':`<span class="hmdot"></span><button class="linkbtn" data-hgo="me" data-hname>Указать имя</button>`}</div></div>
 ${PROFILE?`<button class="hmava" data-hgo="me" aria-label="Мои результаты и профиль" title="Мои результаты">${avaHTML('ava')}</button>`:''}</header>
 <button class="hmcont" style="--pc:${m.part.c}" data-kgo="${e.id}"><span class="hmk">${v.lv?'Продолжить':'Начать'} · урок ${i+1} из ${KL.length}</span><span class="hmnum" aria-hidden="true">${kNum(e.ch)}</span>
  <span class="t">${esc(l.t)}</span><span class="s">Глава ${kNum(e.ch)} «${esc(m.t)}» · ступень ${e.step}</span><span class="ksegs" aria-hidden="true">${segs}</span>
  <span class="hmcta">${v.lv?'Продолжить':'Начать урок'}${HI.chev}</span></button>
 <p class="hmnote">Пройдено уроков: <b>${known}</b> из ${KL.length}. Урок состоит из трёх шагов: читать, потренироваться, проверить себя.</p>
 <input class="bsearch" id="kq" type="search" placeholder="Найти урок или тему" autocomplete="off" aria-label="Поиск урока"><div class="sres" id="kres"></div>
 ${rep}${todayHTML()}${kStepsHTML()}
${otherHTML()} ${authorHTML(false)}</div>`;
}
// ---- список всех уроков ----
function kListHTML(){
 const cur=kCurIdx(),cs=KL[cur].step;
 return `<div class="bkhbar"><div class="in">${brandHTML()}</div></div><div class="wrap"><section class="bhero"><div class="row"><div><h1>Уроки</h1><div class="sub">${KL.length} уроков по порядку изучения. Можно открыть любой.</div></div></div></section>
 <p class="note klegend"><span>${stepsHTML(1)} начат</span><span>${stepsHTML(2)} знакомо (от ${ST.FAM_N} ответов в тренажёре, ${Math.round(ST.FAM_P*100)} % верных)</span><span>${stepsHTML(3)} уверенно (тест сдан на ${ST.CONF_G} и выше)</span></p>
 ${STEPS.map(s=>`<details class="kstep" ${s.n===cs?'open':''}><summary><span class="sn">${s.n}</span><b>${esc(s.t)}</b><small>${KL.filter(x=>x.step===s.n&&lessonLevel(x.id).lv>=2).length} из ${KL.filter(x=>x.step===s.n).length}</small></summary>
  ${s.ch.filter(id=>CHAPTERS[id]).map(id=>`<div class="kch"><div class="kchh">${kNum(id)} · ${esc(chById(id).t)}</div>${CHAPTERS[id].lessons.map((l,j)=>`<button class="krow ${l.id===KL[cur].id?'cur':''}" data-kgo="${l.id}"><span class="n">${j+1}</span><span class="t">${esc(l.t)}</span>${stepsHTML(lessonLevel(l.id).lv)}</button>`).join('')}</div>`).join('')}</details>`).join('')}
 ${authorHTML(false)}</div>`;
}
// ---- упражнение в тетрадь прямо в уроке: условие, материал, образец, отметка «сделано» (ответов нет) ----
function kExHTML(c,e){
 const dn=S.done['cl-'+c.id+'-'+e.n];
 return `<details class="kexd"><summary><span class="exn${dn?' dn':''}">${dn?'✓':e.n}</span><span class="t">${e.cx?'<b class="clcx">комплексное</b> ':''}${e.task}</span><span class="stars" aria-label="Сложность ${e.st} из 5">${'★'.repeat(e.st)}</span></summary>
 <div class="exb">${e.body?`<div class="body">${clBody(e.body)}</div>`:''}${e.obr?`<p class="obr"><b>Образец.</b> ${e.obr}</p>`:''}<button class="kdone" data-cldone="${e.n}">${dn?'Снять отметку':'Отметить: сделано'}</button></div></details>`;
}
// ---- экран урока ----
function kLessonHTML(){
 const c=CHAPTERS[route.id],L=LES[route.l],l=c.lessons[L.i],ph=route.ph||'read',k=kIdx(route.l),m=chById(c.id),pi=KPH.findIndex(x=>x[0]===ph);
 const nx=KL[k+1];
 let h=`<div class="bkhbar"><div class="in"><button class="back" data-hgo="home">‹ Курс</button><span class="where">Урок ${k+1} из ${KL.length}</span></div></div><div class="wrap kl">
 <header class="klhead"><div class="kick">Глава ${kNum(c.id)} · ${esc(m.t)}</div><h2>${esc(l.t)}</h2></header>
 <div class="kph" role="group" aria-label="Шаги урока">${KPH.map(([p,t],j)=>`<button data-kph="${p}" aria-current="${p===ph?'step':'false'}" class="${j<pi?'dn':''}"><i aria-hidden="true">${j<pi?'✓':j+1}</i><span>${t}${j<pi?' (пройдено)':''}</span></button>`).join('')}</div>`;
 const next=`<div class="knext">${nx?`<button class="kbig" data-kgo="${nx.id}">К следующему уроку: ${esc(CHAPTERS[nx.ch].lessons[nx.i].t)}</button>`:'<p class="note">Это последний урок курса.</p>'}<button class="linkbtn" data-hgo="home">На главную</button></div>`;
 if(ph==='read'){
  h+=lpHint()+`<div class="modes" role="group" aria-label="Как объяснять"><button data-norm aria-pressed="${!S.easy&&!S.adv}">Обычно</button><button data-easy aria-pressed="${!!S.easy}">Проще</button><button data-adv aria-pressed="${!!S.adv}">Углублённо</button></div>
  <article class="bktext one"><section class="bkles on" id="${l.id}">`
  +h4ids(termify(S.easy&&l.lite?l.lite:l.h),l.id).replace('{{table}}',c.table||'').replace(/\{\{lab:(\w+)\}\}/g,(mm,id)=>labHTML(id))
  +termify(advTheory(c,l))
  +`<details class="bkhelp"><summary>Проще</summary><div class="body"><p>${l.easy}</p></div></details>
   <details class="bkhelp fix"><summary>Если не получается</summary><div class="body"><p>${l.fix}</p></div></details>
   ${l.deep&&!S.easy?`<details class="bkhelp deep"${S.adv?' open':''}><summary>Тонкости</summary><div class="body">${l.deep}</div></details>`:''}</section></article>`;
  const cl=(c.classic||[]).filter(e=>e.l===L.n).sort((a,b)=>a.n-b.n);
  if(cl.length)h+=`<section class="kex"><h3>Упражнения в тетрадь</h3><p class="note">Выполнить в тетради, затем отметить. Ответы — у учителя.</p>${cl.slice(0,10).map(e=>kExHTML(c,e)).join('')}${cl.length>10?`<p class="note">Ещё ${cl.length-10} — в разделе «Упражнения» главы. <button class="linkbtn" data-clto="${L.n}">Открыть ›</button></p>`:''}</section>`;
  h+=`<div class="knext"><button class="kbig" data-kph="train">Потренироваться</button></div>`;
 }else if(ph==='train'){
  h+=nvHas(c,'train',L.n)?trainerHTML():'<p class="note">Для этого урока тренажёра нет.</p>';
  h+=`<div class="knext"><button class="kbig" data-kph="check">Проверить себя</button></div>`;
 }else{
  const mid=nvHas(c,'tests',L.n)&&TS&&TS.ch===c.id&&TS.key===L.n&&!TS.res;
  h+=nvHas(c,'tests',L.n)?testsHTML():'<p class="note">К этому уроку теста нет.</p>';
  h+=mid?(nx?`<div class="knext"><button class="linkbtn" data-kgo="${nx.id}">Пропустить тест, к следующему уроку</button></div>`:''):next;
 }
 return h+'</div>';
}
function kPost(){
 const app=$('#app');if(route.v!=='k')return;
 if(route.ph==='read'||!route.ph){const a=app.querySelector('.bktext');enhance(a,route.id);linkWords(a)}
 else termsIn(app.querySelector('#trainer')||app.querySelector('#tests')||app);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.cldone&&route.v==='k'){e.stopImmediatePropagation();const k='cl-'+route.id+'-'+d.cldone;S.done[k]=!S.done[k];save();const y=window.scrollY;render();window.scrollTo(0,y);
  const n=document.querySelector(`[data-cldone="${d.cldone}"]`);if(n)n.closest('.kexd').open=true;return}
 if(d.kgo){kEnter(d.kgo,d.kto||'read');go(route);return}
 if(d.kph&&route.v==='k'){kEnter(route.l,d.kph);go(route);return}
 if('klist' in d){go({v:'klist'});return}
});
document.addEventListener('input',e=>{
 if(e.target.id!=='kq')return;const nz=t=>t.toLowerCase().replace(/ё/g,'е').replace(/\u0301/g,''),v=nz(e.target.value.trim()),box=$('#kres');if(!box)return;
 if(v.length<2){box.innerHTML='';return}
 const r=KL.filter(x=>nz(CHAPTERS[x.ch].lessons[x.i].t+' '+chById(x.ch).t).includes(v)).slice(0,10);
 box.innerHTML=r.map(x=>`<button data-kgo="${x.id}"><span class="ty">Глава ${kNum(x.ch)} · урок ${x.n}</span><b>${esc(CHAPTERS[x.ch].lessons[x.i].t)}</b><small>${esc(chById(x.ch).t)}</small></button>`).join('')||'<div class="note">Ничего не найдено. Можно ввести часть слова.</div>';
});

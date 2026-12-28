/* Генераторы урока A1-7.3 «Месяцы и времена года»: тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Месяцы и времена года берутся из LESSON.months и LESSON.seasons (одна таблица для теории, упражнений и генераторов).
   Подлежащие — только «Я» (и «Мы» в одном шаблоне): героев-людей в случайных заданиях нет, чтобы не нарушить канон.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// месяц: {nom, prp («в каком месяце?»), se (время года 0 зима, 1 весна, 2 лето, 3 осень), n (номер 1–12)}
const MON=LESSON.months.map((m,i)=>({nom:m[0],prp:m[1],se:m[2],n:i+1}));
// время года: {nom, adv («когда?»), acc («люблю …»)}
const ACC=["зиму","весну","лето","осень"];
const SEA=LESSON.seasons.map((s,i)=>({nom:s[0],adv:s[1],acc:ACC[i]}));
const EVT=["Экзамен","Концерт","Выставка","Экскурсия","Встреча","Тренировка","Лекция"];       // события: у каждого есть месяц в любом из 12 (не «каждый день в аэропорт»)
const VB=["читаю","гуляю","отдыхаю","рисую","работаю"];                                          // «Я читаю … январе / зимой»
const LV=["гулять","читать","рисовать","отдыхать","танцевать","путешествовать"];                 // «Когда ты любишь …?»
const VP=["Я люблю гулять","Я читаю","Я рисую","Я отдыхаю","Я танцую","Я гуляю в парке","Мы читаем дома"];
const STRS=["янва'рь","февра'ль","апре'ль","ию'нь","ию'ль","а'вгуст","сентя'брь","октя'брь","ноя'брь","дека'брь","ме'сяц","ле'то","о'сень","зима'","весна'","зимо'й","весно'й","ле'том","о'сенью","январе'","феврале'","сентябре'","октябре'","ноябре'","декабре'","апре'ле","ию'не","ию'ле","а'вгусте","ма'рте"];
const seasonMonths=se=>MON.filter(m=>m.se===se).map(m=>m.nom).join(", ");
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insM=I(CH+". Oyni tanlang.",CH+". Choose the month.",CH+". Выберите месяц.");
 const others=(arr,x,k)=>sh(arr.filter(y=>y!==x)).slice(0,k);
 // --- месяц и номер (оба направления)
 B.nm=(w0)=>{const w=w0!==undefined?w0:pk([0,1]);const m=pk(MON);
  if(w===0){const mm=mk([m.nom,...others(MON,m,2).map(x=>x.nom)],m.nom);
   return {t:"choice",q:[insM,`Месяц ${m.n}.`],o:mm.o,a:mm.a,why:Y(`${m.n} — ${m.nom}.`,`${m.n} — ${m.nom} (${LESSON.months[m.n-1][3]}).`,`${m.n} — ${m.nom} (${LESSON.months[m.n-1][4]}).`)}}
  const nums=[m.n,...others(MON,m,2).map(x=>x.n)];const mm=mk(nums.map(String),String(m.n));
  return {t:"choice",q:[I(CH+". Raqamni tanlang.",CH+". Choose the number.",CH+". Выберите номер."),`«${m.nom}» — месяц номер …`],o:mm.o,a:mm.a,ns:1,why:Y(`${m.nom} — месяц номер ${m.n}.`,`${m.nom} — ${m.n}-oy.`,`${m.nom} is month number ${m.n}.`)}};
 // --- месяц → время года
 B.ms=(m0)=>{const m=m0||pk(MON);const mm=mk(SEA.map(s=>s.nom),SEA[m.se].nom);
  return {t:"choice",q:[I(CH+". Yil faslini tanlang.",CH+". Choose the season.",CH+". Выберите время года."),`${cap(m.nom)} — это …`],o:mm.o,a:mm.a,
   why:Y(`${cap(m.nom)} — ${SEA[m.se].nom}: ${seasonMonths(m.se)}.`,`${cap(m.nom)} — ${SEA[m.se].nom} (${LESSON.seasons[m.se][2]}): ${seasonMonths(m.se)}.`,`${cap(m.nom)} — ${SEA[m.se].nom} (${LESSON.seasons[m.se][4]}): ${seasonMonths(m.se)}.`)}};
 // --- время года → месяц
 B.sm=(s0)=>{const si=s0!==undefined?s0:pk([0,1,2,3]);const right=pk(MON.filter(m=>m.se===si));const wr=others(MON.filter(m=>m.se!==si),right,2);
  const mm=mk([right.nom,...wr.map(x=>x.nom)],right.nom);
  return {t:"choice",q:[insM,`${cap(SEA[si].nom)}: …`],o:mm.o,a:mm.a,
   why:Y(`${cap(SEA[si].nom)}: ${seasonMonths(si)}.`,`${cap(SEA[si].nom)} (${LESSON.seasons[si][2]}): ${seasonMonths(si)}.`,`${cap(SEA[si].nom)} (${LESSON.seasons[si][4]}): ${seasonMonths(si)}.`)}};
 // --- «в каком месяце?»: вписать форму (ввод)
 B.vf=(m0)=>{const m=m0||pk(MON);const ev=pk(EVT);
  return {t:"type",q:[I(VS+". Oyni «в каком месяце?» shaklida yozing.",VS+". Write the month in the «в каком месяце?» form.",VS+". Впишите месяц в форме «в каком месяце?»."),`${ev} в … (${m.nom}).`],a:[m.prp],ns:1,
   why:Y(`в + -е: ${m.nom} → в ${m.prp}.`,`в + -е: ${m.nom} → в ${m.prp}.`,`в + -е: ${m.nom} → в ${m.prp}.`)}};
 // --- «в» или без «в»
 B.vs=(isM0)=>{const isM=isM0!==undefined?isM0:pk([true,false]);const v=pk(VB);const m=pk(MON),s=pk(SEA);
  const mm=mk(["в","—"],isM?"в":"—");
  return {t:"choice",q:[I(CH+". «в» yoki «—» (hech narsa).",CH+". «в» or «—» (nothing).",CH+". «в» или «—» (ничего)."),`Я ${v} … ${isM?m.prp:s.adv}.`],o:mm.o,a:mm.a,ns:1,
   why:isM?Y(`Месяц: «в ${m.prp}».`,`Oy bilan: «в ${m.prp}».`,`With a month: «в ${m.prp}».`)
    :Y(`«${s.adv}» — без «в».`,`«${s.adv}» — «в» siz.`,`«${s.adv}» — without «в».`)}};
 // --- время года: зима → зимой (три формы)
 B.sf=(s0)=>{const s=s0||pk(SEA);const vp=pk(VP);const mm=mk([s.adv,s.nom,"в "+s.adv],s.adv);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${vp} … (${s.nom}).`],o:mm.o,a:mm.a,ns:1,
   why:Y(`«когда?» — ${s.adv} (без «в»). Не «${s.nom}», не «в ${s.adv}».`,`«qachon?» — ${s.adv} («в» siz). «${s.nom}» ham, «в ${s.adv}» ham emas.`,`«when?» — ${s.adv} (no «в»). Not «${s.nom}», not «в ${s.adv}».`)}};
 // --- вопрос к ответу (выбрать вопрос из трёх)
 B.dl=(t0)=>{const t=t0!==undefined?t0:pk([0,1,2,3]);const m=pk(MON),s=pk(SEA),ev=pk(EVT),lv=pk(LV);
  const Q=[()=>"Какой сегодня месяц?",()=>`В каком месяце ${ev.toLowerCase()}?`,()=>`Когда ты любишь ${lv}?`,()=>{const s2=pk(SEA.filter(x=>x!==s));return `Ты любишь ${s2.acc}?`}];
  const ANS=[`Сегодня ${m.nom}.`,`${ev} в ${m.prp}.`,`Я люблю ${lv} ${s.adv}.`,`Нет. Я люблю ${s.acc}.`];
  const right=Q[t]();const wr=sh([0,1,2,3].filter(x=>x!==t)).slice(0,2).map(x=>Q[x]());
  const mm=mk([right,...wr],right);
  return {t:"choice",q:[I(CH+". Javobga savolni tanlang.",CH+". Choose the question for the answer.",CH+". Выберите вопрос к ответу."),`— … ? — ${ANS[t]}`],o:mm.o,a:mm.a,
   why:[Y("«Какой сегодня месяц?» — «Сегодня март».","«Какой сегодня месяц?» — «Сегодня март».","«Какой сегодня месяц?» — «Сегодня март»."),Y("«В каком месяце …?» — «… в январе».","«В каком месяце …?» — «… в январе».","«В каком месяце …?» — «… в январе»."),Y("«Когда ты любишь …?» — «… летом».","«Когда ты любишь …?» — «… летом».","«Когда ты любишь …?» — «… летом»."),Y("«Ты любишь зиму?» — «Нет. Я люблю лето».","«Ты любишь зиму?» — «Нет. Я люблю лето».","«Ты любишь зиму?» — «Нет. Я люблю лето».")][t]}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4,5,6]);const m=pk(MON),s=pk(SEA),ev=pk(EVT),v=pk(VB);
  if(k===0)return {t:"order",q:ordQ,w:["Какой","сегодня","месяц"],a:["Какой сегодня месяц","Какой месяц сегодня"],end:"?",why:Y("Вопрос: «Какой сегодня месяц?» (можно и «Какой месяц сегодня?»).","Savol: «Какой сегодня месяц?» («Какой месяц сегодня?» ham boʻladi).","A question: «Какой сегодня месяц?» («Какой месяц сегодня?» is also possible).")};
  if(k===1)return {t:"order",q:ordQ,w:["Сегодня",m.nom],a:[`Сегодня ${m.nom}`,`${cap(m.nom)} сегодня`],end:".",why:Y("Порядок: «Сегодня» — месяц.","Tartib: «Сегодня» — oy.","Order: «Сегодня» — the month.")};
  if(k===2)return {t:"order",q:ordQ,w:[ev,"в",m.prp],a:[`${ev} в ${m.prp}`,`В ${m.prp} ${ev.toLowerCase()}`],end:".",why:Y("Порядок: что — в — месяц (можно и «В июне концерт»).","Tartib: nima — в — oy («В июне концерт» ham boʻladi).","Order: what — в — month («В июне концерт» is also possible).")};
  if(k===3)return {t:"order",q:ordQ,w:["Я","люблю",s.acc],a:[`Я люблю ${s.acc}`,`${cap(s.acc)} я люблю`],end:".",why:Y("Порядок: кто — глагол — что (можно и «Зиму я люблю»).","Tartib: kim — feʼl — nima («Зиму я люблю» ham boʻladi).","Order: who — verb — what («Зиму я люблю» is also possible).")};
  if(k===4)return {t:"order",q:ordQ,w:["Какой","месяц","ты","любишь"],a:["Какой месяц ты любишь","Какой месяц любишь ты"],end:"?",why:Y("Вопрос: «Какой месяц ты любишь?».","Savol: «Какой месяц ты любишь?».","A question: «Какой месяц ты любишь?».")};
  if(k===5)return {t:"order",q:ordQ,w:["В","каком","месяце",ev.toLowerCase()],a:[`В каком месяце ${ev.toLowerCase()}`],end:"?",why:Y("Вопрос: «В каком месяце …?».","Savol: «В каком месяце …?».","A question: «В каком месяце …?».")};
  return {t:"order",q:ordQ,w:["Я",v,s.adv],a:[`Я ${v} ${s.adv}`,`${cap(s.adv)} я ${v}`],end:".",why:Y("Порядок: кто — глагол — когда (можно и «Зимой я читаю»).","Tartib: kim — feʼl — qachon («Зимой я читаю» ham boʻladi).","Order: who — verb — when («Зимой я читаю» is also possible).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const oth=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...oth]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(73);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nm","Месяц и номер","Oy va raqam","Month and number"],["ms","Месяц → время года","Oy → yil fasli","Month → season"],["sm","Время года → месяц","Yil fasli → oy","Season → month"],["vf","В каком месяце?","Qaysi oyda?","In which month?"],["vs","В или без «в»?","«в» yoki «в» siz?","«в» or no «в»?"],["sf","Зимой, летом …","Зимой, летом …","Зимой, летом …"],["dl","Вопрос к ответу","Javobga savol","A question for the answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k,tries-1);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).slice(0,15).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nm",14,i=>BT_.nm(i%2));
 addN("ms",12,i=>BT_.ms(shT(MON)[0]));
 addN("sm",12,i=>BT_.sm(i%4));
 addN("vf",14,i=>BT_.vf(shT(MON)[0]));
 addN("vs",12,i=>BT_.vs(i%2===0));
 addN("sf",12,i=>BT_.sf(shT(SEA)[0]));
 addN("dl",12,i=>BT_.dl(i%4));
 addN("ord",13,(k,t)=>BT_.ord([0,4,1,2,3,5,6][t%7]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.nm(0),()=>B.nm(1),()=>B.ms(),()=>B.ms(),()=>B.sm(),()=>B.vf(),()=>B.vf(),()=>B.vs(true),()=>B.vs(false),()=>B.sf(),()=>B.sf(),()=>B.dl(rnd([0,1])),()=>B.dl(rnd([2,3])),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Нодира живёт в Самарканде. Она студентка. Нодира любит весну. Весной она рисует и читает дома. В марте — Навруз. Нодира любит этот праздник. Летом Нодира отдыхает. Осенью она гуляет в парке. Её любимый месяц — май. Её брат Алишер любит сентябрь.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира студентка.",0,Y("В тексте: «Она студентка».","Matnda: «Она студентка».","In the text: «Она студентка»."));
 tf("Нодира любит зиму.",1,Y("В тексте: «Нодира любит весну».","Matnda: «Нодира любит весну».","In the text: «Нодира любит весну»."));
 tf("Навруз — в апреле.",1,Y("В тексте: «В марте — Навруз».","Matnda: «В марте — Навруз».","In the text: «В марте — Навруз»."));
 tf("Осенью Нодира гуляет в парке.",0,Y("В тексте: «Осенью она гуляет в парке».","Matnda: «Осенью она гуляет в парке».","In the text: «Осенью она гуляет в парке»."));
 tf("Её любимый месяц — июнь.",1,Y("В тексте: «Её любимый месяц — май».","Matnda: «Её любимый месяц — май».","In the text: «Её любимый месяц — май»."));
 tf("Алишер любит сентябрь.",0,Y("В тексте: «Её брат Алишер любит сентябрь».","Matnda: «Её брат Алишер любит сентябрь».","In the text: «Её брат Алишер любит сентябрь»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где живёт Нодира?"],["В Ташкенте.","В Самарканде.","В Лондоне."],1,W("В тексте: «Нодира живёт в Самарканде».","Matnda: «Нодира живёт в Самарканде».","In the text: «Нодира живёт в Самарканде»."));
 c(["Кто Нодира?"],["Студентка.","Учительница.","Врач."],0,W("В тексте: «Она студентка».","Matnda: «Она студентка».","In the text: «Она студентка»."));
 c(["Что любит Нодира?"],["Зиму.","Осень.","Весну."],2,W("В тексте: «Нодира любит весну».","Matnda: «Нодира любит весну».","In the text: «Нодира любит весну»."));
 c(["Когда Нодира рисует и читает дома?"],["Зимой.","Весной.","Летом."],1,W("В тексте: «Весной она рисует и читает дома».","Matnda: «Весной она рисует и читает дома».","In the text: «Весной она рисует и читает дома»."));
 c(["Что в марте?"],["Навруз.","Экзамен.","Концерт."],0,W("В тексте: «В марте — Навруз».","Matnda: «В марте — Навруз».","In the text: «В марте — Навруз»."));
 c(["Когда Нодира отдыхает?"],["Весной.","Летом.","Осенью."],1,W("В тексте: «Летом Нодира отдыхает».","Matnda: «Летом Нодира отдыхает».","In the text: «Летом Нодира отдыхает»."));
 c(["Какой месяц любит Нодира?"],["Сентябрь.","Март.","Май."],2,W("В тексте: «Её любимый месяц — май».","Matnda: «Её любимый месяц — май».","In the text: «Её любимый месяц — май»."));
 c(["Кто любит сентябрь?"],["Ахмад.","Нодира.","Алишер."],2,W("В тексте: «Её брат Алишер любит сентябрь».","Matnda: «Её брат Алишер любит сентябрь».","In the text: «Её брат Алишер любит сентябрь»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала прочитайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,MON,SEA,STRS}
};
});

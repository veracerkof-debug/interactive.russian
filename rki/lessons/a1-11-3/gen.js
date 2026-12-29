/* Генераторы урока A1-11.3 «Скажите, давайте» (модуль A1-11 «Планы»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. «Ты» и «вы» различаются по адресату (друг, член семьи — «ты»; кассир, пассажир, прохожий и двое и больше — «вы»).
   Неверные варианты — только заведомо ненужные формулы (скажи вместо скажите, дай вместо дайте, «Билет!»), неверная форма «Что?» (именительный, «где?»); глаголы в личной форме («читаю») как варианты не берутся.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Будущее время и цены не используются. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const INA=IN("Вы'берите отве'т.","Javobni tanlang.","Choose the answer.");
const INL=IN("Найди'те ли'шнее сло'во.","Ortiqcha soʻzni toping.","Find the odd word out.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// пары «ты — вы»: [ты, вы]
const PR={s:["скажи","скажите"],d:["дай","дайте"],g:["давай","давайте"]};
// адресаты: [говорящий, к кому, категория]: ты — друг или член семьи; вы — незнакомый или несколько людей
const FRIENDS=[["Нодира","Ахмад"],["Ахмад","Нодира"],["Нодира","Алишер"],["Кейт","Мария"],["Мария","Кейт"],["Анна","Нодира"],["Нодира","Анна"]];
// «вы»: [говорящий, где, начало реплики, вещи (null — вопрос)]; обращения по профессии («Кассир, …») не используются
const TH_K=[["билет","билет","bilet","a ticket"],["газета","газету","gazeta","a newspaper"],["карта","карту","xarita","a map"]];
const TH_C=[["вода","воду","suv","water"],["хлеб","хлеб","non","bread"],["чай","чай","choy","tea"]];
const STRANGERS=[["Кейт","в кассе","Здравствуйте!",TH_K],["Ахмад","в кассе","Здравствуйте!",TH_K],["Мария","в кассе","Здравствуйте!",TH_K],["Мария","в кафе","Извините,",TH_C],["Нодира","в кафе","Извините,",TH_C],["Кейт","на вокзале","Извините,",null],["Нодира","на вокзале","Извините,",null],["Ахмад","в парке","Извините,",null]];
const TWO=[["Нодира","Ахмад, Алишер"],["Алишер","Нодира, Ахмад"],["Кейт","Мария, Анна"]];
const PLACES=[["касса","kassa","the ticket office"],["платформа","platforma","the platform"],["вокзал","vokzal","the station"],["парк","bogʻ","the park"],["школа","maktab","the school"],["аптека","dorixona","the pharmacy"]];
const THINGS_S=TH_K;
const THINGS_F=[["чай","чай","choy","tea"],["альбом","альбом","albom","an album"],["книга","книгу","kitob","a book"],["ручка","ручку","ruchka","a pen"],["сумка","сумку","sumka","a bag"],["вода","воду","suv","water"]];
// варианты — только изученные формы: «Что?» и «где?» (предложный), у «билет, альбом, телефон» — родительный (модуль 9) вместо именительного
const ACCN=[["билет","билет","билета","билете"],["вода","воду","вода","воде"],["газета","газету","газета","газете"],["карта","карту","карта","карте"],["сумка","сумку","сумка","сумке"],["книга","книгу","книга","книге"],["ручка","ручку","ручка","ручке"],["альбом","альбом","альбома","альбоме"],["телефон","телефон","телефона","телефоне"]];
const INF=[["читать","oʻqish","let's read"],["гулять","sayr qilish","let's walk"],["рисовать","rasm chizish","let's draw"],["писать","yozish","let's write"],["играть в футбол","futbol oʻynash","let's play football"],["фотографировать","suratga olish","let's take photos"],["пить чай","choy ichish","let's drink tea"]];
const INF1=["читать","гулять","рисовать","писать"];
const CAN=["сидеть","ждать","читать","писать","фотографировать","пить чай"];
const CANT=[["сидеть","oʻtirish","sit"],["ждать","kutish","wait"],["читать","oʻqish","read"],["писать","yozish","write"],["фотографировать","suratga olish","take photos"],["пить чай","choy ichish","drink tea"]];
// вопрос и ответ: [просьба, верный ответ, [неверные]]
const ANS=[
 ["Скажите, пожалуйста, где касса?","Касса там, налево.",["Дайте, пожалуйста.","Давайте читать."]],
 ["Скажите, пожалуйста, где платформа?","Платформа там, прямо.",["Вот билет.","Подождите, пожалуйста."]],
 ["Скажите, пожалуйста, где вокзал?","Вокзал там, прямо.",["Да, можно.","Подождите, пожалуйста."]],
 ["Скажите, пожалуйста, который час?","Сейчас три часа.",["Да, можно.","Вот билет."]],
 ["Скажите, пожалуйста, как пройти на вокзал?","Прямо, потом налево.",["Да, можно.","Давайте читать."]],
 ["Можно сидеть здесь?","Да, можно.",["Касса там.","Вот билет."]],
 ["Можно ждать здесь?","Да, можно.",["Платформа там.","Вот билет."]],
 ["Можно пить чай здесь?","Да, можно.",["Вокзал там.","Подождите, пожалуйста."]],
 ["Дайте, пожалуйста, билет.","Подождите, пожалуйста.",["Скажите, пожалуйста.","Где парк?"]],
 ["Дайте, пожалуйста, воду.","Вот вода.",["Скажите, пожалуйста.","Платформа там."]],
 ["Дай, пожалуйста, чай.","Вот чай.",["Давайте читать.","Платформа там."]],
 ["Давайте гулять!","Давайте!",["Вот билет.","Платформа там."]],
 ["Давай читать!","Давай!",["Вот билет.","Вокзал там."]],
 ["Повторите, пожалуйста, ещё раз.","Прямо, потом направо.",["Нет, нельзя.","Дайте, пожалуйста."]],
 ["Спасибо!","Пожалуйста!",["Нет, нельзя.","Давайте!"]],
 ["Здравствуйте!","Здравствуйте!",["Нет, нельзя.","Вот билет."]]
];
const ST_OK=["касса","билет","платформа","вагон","поезд","пассажир","кассир","место"];
const ST_NO=["парк","школа","аптека","стадион","библиотека","музей","университет"];
const STRS=["скажи'те","да'йте","дава'йте","подожди'те","помоги'те","платфо'рма","ваго'н","пассажи'р","ка'сса","биле'т","мо'жно","дава'й","скажи'"];
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn)%BigInt(len));
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const RR=i=>(i===undefined?(a=>pk(a)):((a,off)=>a[hx(i,a.length,off||1)]));
 // --- ты или вы: слово по адресату
 const scen=(i)=>{const R=RR(i);const cat=R(["f","f","s","s","t"],53);const v=R(["s","d","g"],57);
  let sp,ad,form,ctx="",th=null;
  if(cat==="f"){const p=R(FRIENDS,3);sp=p[0];ad=p[1];form=PR[v][0]}
  else if(cat==="s"){const p=R(STRANGERS,7);sp=p[0];ad=p[2];ctx=p[1];th=p[3];form=PR[th?"d":"s"][1]}
  else {const p=R(TWO,11);sp=p[0];ad=p[1];form=PR[v][1]}
  const vv=PR.s.includes(form)?"s":PR.d.includes(form)?"d":"g";
  let tail;
  if(vv==="s"){tail=`, пожалуйста, где ${R(PLACES,13)[0]}?`;}
  else if(vv==="d"){const T=(cat==="s"?th:THINGS_F);tail=`, пожалуйста, ${R(T,17)[1]}.`}
  else tail=` ${R(INF1,19)}!`;
  const lead=cat==="s"?`${ad} …`:`${ad}, …`;
  return {q:`${sp}${ctx?" "+ctx:""} говорит: «${lead}${tail}»`,right:form,pair:PR[vv]};};
 const WH=f=>/те$/.test(f)?Y(`«${f}» — «вы» (-те).`,`«${f}» — notanish odamga yoki bir necha kishiga: «вы» (-те).`,`«${f}» — to a stranger or to several people: «вы» (-те).`):Y(`«${f}» — «ты».`,`«${f}» — doʻstga yoki oila aʼzosiga: «ты».`,`«${f}» — to a friend or a family member: «ты».`);
 B.ty=(i)=>{const s=scen(i);const m=mk(s.pair.slice(),s.right);return {t:"choice",q:[INW,s.q],o:m.o,a:m.a,why:WH(s.right)}};
 B.vf=(i)=>{const s=scen(i);return {t:"type",q:[INV,s.q],a:[s.right],why:WH(s.right)}};
 // --- «Дайте, пожалуйста, …»: форма «Что?»
 B.ac=(i)=>{const R=RR(i);const n=i===undefined?pk(ACCN):ACCN[i%ACCN.length];const d=i===undefined?pk(["Дайте","Дай"]):["Дайте","Дай"][Math.floor(i/ACCN.length)%2];const d0=[d];
  const m=mk([n[1],n[2],n[3]],n[1]);
  return {t:"choice",q:[INW,`${d}, пожалуйста, … .`],o:m.o,a:m.a,why:Y(`«${n[0]}» → «Что?»: ${n[1]}.`,`«${n[0]}» → «Что?»: ${n[1]}.`,`«${n[0]}» → «Что?»: ${n[1]}.`)}};
 // --- верная формула по ситуации (стем — на родном языке)
 B.sn=(i)=>{const R=RR(i);const k=R([0,1,2,3,4],53);
  if(k===0){const t=R(THINGS_S,3);const wr=t[0]!==t[1]?`Дайте, пожалуйста, ${t[0]}.`:`Давайте, пожалуйста, ${t[1]}.`;
   const good=`Дайте, пожалуйста, ${t[1]}.`;const m=mk([good,`Скажите, пожалуйста, ${t[1]}.`,wr],good);
   return {t:"choice",q:[INS,I(`Kassirdan soʻrang: ${t[2]}.`,`Ask the cashier for ${t[3]}.`,`У кассы: ${t[1]}.`)],o:m.o,a:m.a,why:Y(`Вещь — «Дайте, пожалуйста» + «Что?»: ${good}`,`Narsa soʻraymiz — «Дайте, пожалуйста» + «Что?»: ${good}`,`Asking for a thing — «Дайте, пожалуйста» + «Что?»: ${good}`)}}
  if(k===1){const p=R(PLACES,5);const good=`Скажите, пожалуйста, где ${p[0]}?`;const m=mk([good,`Дайте, пожалуйста, где ${p[0]}?`,`Давайте, пожалуйста, где ${p[0]}?`],good);
   return {t:"choice",q:[INS,I(`Yoʻlovchidan soʻrang: ${p[1]} qayerda?`,`Ask a passenger where ${p[2]} is.`,`Вокзал. Где ${p[0]}?`)],o:m.o,a:m.a,why:Y(`Спрашиваем — «Скажите, пожалуйста, где …?»: ${good}`,`Soʻraymiz — «Скажите, пожалуйста, где …?»: ${good}`,`Asking — «Скажите, пожалуйста, где …?»: ${good}`)}}
  if(k===2){const x=R(INF,7);const good=`Давай ${x[0]}!`;const m=mk([good,`Скажи ${x[0]}!`,`Дайте ${x[0]}!`],good);
   return {t:"choice",q:[INS,I(`Doʻstga taklif qiling: ${x[1]}.`,`Suggest to a friend: ${x[2]}.`,`Друг: ${x[0]}.`)],o:m.o,a:m.a,why:Y(`Другу — «Давай» + действие: ${good}`,`Doʻstga — «Давай» + harakat: ${good}`,`To a friend — «Давай» + an action: ${good}`)}}
  if(k===3){const x=R(CANT,9);const good=`Можно ${x[0]} здесь?`;const m=mk([good,`Дайте ${x[0]} здесь?`,`Скажите ${x[0]} здесь?`],good);
   return {t:"choice",q:[INS,I(`Ruxsat soʻrang: bu yerda ${x[1]}.`,`Ask permission: ${x[2]} here.`,`Здесь: ${x[0]}.`)],o:m.o,a:m.a,why:Y(`Здесь — «Можно» + действие: ${good}`,`Ruxsat — «Можно» + harakat: ${good}`,`Permission — «Можно» + an action: ${good}`)}}
  const t=R(THINGS_S,11);const good=`Дайте, пожалуйста, ${t[1]}.`;const m=mk([good,`Дай ${t[1]}.`,cap(t[1])+"!"],good);
  return {t:"choice",q:[INS,I(`Kassirdan xushmuomala soʻrang: ${t[2]}.`,`Ask the cashier politely for ${t[3]}.`,`У кассы, вежливо: ${t[1]}.`)],o:m.o,a:m.a,why:Y(`Кассир — «вы» и «пожалуйста»: ${good}`,`Notanish odamga — «вы» va «пожалуйста»: ${good}`,`To a stranger — «вы» and «пожалуйста»: ${good}`)}};
 // --- ответ на просьбу
 B.an=(i)=>{const R=RR(i);const x=R(ANS,3);const m=mk([x[1],...x[2]],x[1]);
  return {t:"choice",q:[INA,`— ${x[0]}`],o:m.o,a:m.a,why:Y(`На «${x[0]}» отвечают: «${x[1]}»`,`«${x[0]}» ga shunday javob beriladi: «${x[1]}»`,`The answer to «${x[0]}» is: «${x[1]}»`)}};
 // --- лишнее слово
 B.od=(i)=>{const R=RR(i);const no=R(ST_NO,3);const k=i===undefined?sh(ST_OK).slice(0,3):ST_OK.slice().sort((a,b)=>hx(i*5+a.length+a.charCodeAt(1),97,7)-hx(i*5+b.length+b.charCodeAt(1),97,7)).slice(0,3);
  const m=mk([...k,no],no);
  return {t:"choice",q:[INL],o:m.o,a:m.a,why:Y(`«${no}» — не на вокзале.`,`«${no}» — vokzalda emas.`,`«${no}» is not at a station.`)}};
 // --- порядок слов (допустимы все естественные порядки)
 B.ord=(k0,i)=>{const R=RR(i);const k=k0!==undefined?k0:R([0,1,2],5);
  if(k===0){const d=R(["давай","давайте"],3);const v=R(INF1,7);
   return {t:"order",q:INO,w:[cap(d),v],a:[`${cap(d)} ${v}`,`${cap(v)} ${d}`],end:"!",why:Y("Порядок: давай / давайте + действие. Можно и: «Читать давай!»","Tartib: давай / давайте + harakat. Boshqa tartib ham mumkin: «Читать давай!»","Order: давай / давайте + an action. Also possible: «Читать давай!»")}}
  if(k===1){const d=R(["Дайте","Дай"],3);const t=R(THINGS_S,7)[1];
   return {t:"order",q:INO,w:[d,"пожалуйста",t],a:[`${d} пожалуйста ${t}`,`Пожалуйста ${d.toLowerCase()} ${t}`,`${d} ${t} пожалуйста`],end:".",why:Y("Порядок: Дайте + пожалуйста + вещь. Можно и: «Пожалуйста, дайте билет».","Tartib: Дайте + пожалуйста + narsa. Boshqa tartib ham mumkin: «Пожалуйста, дайте билет».","Order: Дайте + пожалуйста + a thing. Also possible: «Пожалуйста, дайте билет».")}}
  const v=R(CAN.slice(0,4),9);
  return {t:"order",q:INO,w:["Можно",v,"здесь"],a:[`Можно ${v} здесь`,`Можно здесь ${v}`,`Здесь можно ${v}`],end:"?",why:Y("Вопрос: можно + действие + здесь? Можно и: «Здесь можно сидеть?»","Savol: можно + harakat + здесь? Boshqa tartib ham mumkin: «Здесь можно сидеть?»","A question: можно + an action + здесь? Also possible: «Здесь можно сидеть?»")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(113);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ty","Ты или вы?","Ты yoki вы?","Ты or вы?"],["ac","Дайте, пожалуйста, …","Дайте, пожалуйста, … («Что?»)","Дайте, пожалуйста, … («Что?»)"],["sn","Что сказать?","Nima deymiz?","What do we say?"],["an","Ответ на просьбу","Iltimosga javob","The answer to a request"],["od","Лишнее слово","Ortiqcha soʻz","The odd word out"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
// слова для вопросов «что значит»: ты- и вы-формы одного слова вместе не показываем
const TRW=WORDS.slice();
const SAME=[["скажи","скажите"],["дай","дайте"],["давай","давайте"]];
const clash=(a,b)=>SAME.some(p=>(p[0]===P(a)&&p[1]===P(b))||(p[1]===P(a)&&p[0]===P(b)));
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,13).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tl(v)!==tl(w)&&!clash(v,w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ty",14,i=>BT_.ty(i));
 addN("ac",14,i=>BT_.ac(i));
 addN("sn",14,i=>BT_.sn(i));
 addN("an",14,i=>BT_.an(i));
 addN("od",13,i=>BT_.od(i));
 addN("vf",14,i=>BT_.vf(i));
 addN("ord",13,i=>BT_.ord([0,1,2][i%3],i));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tl(v)!==tl(w)&&!clash(v,w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.ty(),()=>B.ty(),()=>B.ty(),()=>B.ac(),()=>B.ac(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.an(),()=>B.an(),()=>B.od(),()=>B.vf(),()=>B.ord(0),()=>B.ord(1),()=>B.ord(2),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Сегодня Ахмад на вокзале. Ахмад — студент, он живёт в Самарканде. Ему нужно ехать в Ташкент. У кассы он говорит: «Дайте, пожалуйста, билет в Ташкент». Кассир говорит: «Подождите, пожалуйста. Одну минуту». Потом кассир говорит: «Вот билет. Вагон 6, место 3». Ахмад говорит: «Скажите, пожалуйста, где платформа?» Кассир говорит: «Платформа там, прямо». Ахмад говорит: «Спасибо!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ахмад живёт в Самарканде.",0,"В тексте: «он живёт в Самарканде».","Matnda: «он живёт в Самарканде».","In the text: «он живёт в Самарканде».");
 tf("Ахмад говорит: «Дайте, пожалуйста, билет в Самарканд».",1,"В тексте: «билет в Ташкент».","Matnda: «билет в Ташкент».","In the text: «билет в Ташкент».");
 tf("Вагон 6.",0,"В тексте: «Вагон 6, место 3».","Matnda: «Вагон 6, место 3».","In the text: «Вагон 6, место 3».");
 tf("Место 8.",1,"В тексте: «место 3».","Matnda: «место 3».","In the text: «место 3».");
 tf("Платформа там, налево.",1,"В тексте: «Платформа там, прямо».","Matnda: «Платформа там, прямо».","In the text: «Платформа там, прямо».");
 tf("Кассир говорит: «Подождите, пожалуйста».",0,"В тексте: «Подождите, пожалуйста. Одну минуту».","Matnda: «Подождите, пожалуйста. Одну минуту».","In the text: «Подождите, пожалуйста. Одну минуту».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Ахмад?",["Школьник.","Студент.","Кассир."],1,"В тексте: «Ахмад — студент».","Matnda: «Ахмад — студент».","In the text: «Ахмад — студент».");
 c("Где живёт Ахмад?",["В Ташкенте.","В Москве.","В Самарканде."],2,"В тексте: «он живёт в Самарканде».","Matnda: «он живёт в Самарканде».","In the text: «он живёт в Самарканде».");
 c("Куда Ахмаду нужно ехать?",["В Ташкент.","В Самарканд.","В Бухару."],0,"В тексте: «Ему нужно ехать в Ташкент».","Matnda: «Ему нужно ехать в Ташкент».","In the text: «Ему нужно ехать в Ташкент».");
 c("Что Ахмад говорит у кассы?",["Давайте читать.","Дайте, пожалуйста, билет.","Помогите, пожалуйста."],1,"В тексте: «Дайте, пожалуйста, билет в Ташкент».","Matnda: «Дайте, пожалуйста, билет в Ташкент».","In the text: «Дайте, пожалуйста, билет в Ташкент».");
 c("Какой вагон?",["Вагон 4.","Вагон 8.","Вагон 6."],2,"В тексте: «Вагон 6».","Matnda: «Вагон 6».","In the text: «Вагон 6».");
 c("Какое место?",["Место 3.","Место 6.","Место 8."],0,"В тексте: «место 3».","Matnda: «место 3».","In the text: «место 3».");
 c("Что спрашивает Ахмад?",["Где касса?","Где платформа?","Который час?"],1,"В тексте: «Скажите, пожалуйста, где платформа?»","Matnda: «Скажите, пожалуйста, где платформа?»","In the text: «Скажите, пожалуйста, где платформа?»");
 c("Где платформа?",["Там, налево.","Там, направо.","Там, прямо."],2,"В тексте: «Платформа там, прямо».","Matnda: «Платформа там, прямо».","In the text: «Платформа там, прямо».");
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
 debug:{bank,buildTRKI,resolve,ANS,ACCN,FRIENDS,STRANGERS,TWO,STRS}
};
});

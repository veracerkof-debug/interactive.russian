/* Генераторы урока A2-9.7 «Мой маршрут» (итог модуля A2-9 «Идти и ехать»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и готовых моделей 9.1–9.6.
   Правило: в каждом задании ровно один верный ответ. Сигналы однозначны: «сейчас» — иду, еду; «часто», «каждый день» — хожу, езжу; «вчера по дороге» — шёл, ехал; «раньше каждый день» — ходил, ездил; «завтра» — пойду, поеду; в скобках «отправился» — пошёл, поехал; «был и вернулся» — ходил, ездил. «Куда?» — в/на + винительный, «откуда?» — из/с + родительный, «где?» — в/на + предложный; вопрос стоит в начале задания. Приставки — только с указанием, где «мы» (пришёл — ушёл), и там, где один смысл (вошёл — вышел).
   Сцены — по базе героев: Нодира 21 (Самарканд), Алишер 12, Ахмад 22 (Самарканд), Анна 15 (Ташкент), Кейт 24 (Ташкент, метро), Реза 34 (Ташкент); школьники — только школа, парк, библиотека, музей, почта, рынок, вокзал; новых героев и подробностей биографий нет. Метро — только герои Ташкента; поезд — между Самаркандом и Ташкентом.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Вы'берите фо'рму. Смотри'те на сигна'л.","Shaklni tanlang. Signalga qarang.","Choose the form. Look at the signal.");
const INWQ=IN("Вы'берите фо'рму. Смотри'те на вопро'с.","Shaklni tanlang. Savolga qarang.","Choose the form. Look at the question.");
const INNV=IN("Вы'берите глаго'л.","Feʼlni tanlang.","Choose the verb.");
const INPF=IN("Вы'берите глаго'л. Смотри'те, где «мы».","Feʼlni tanlang. «Мы» qayerda ekanini koʻring.","Choose the verb. See where «мы» are.");
const INQS=IN("Вы'берите вопро'с к сло'вам в «…».","«…» ichidagi soʻzlarga savolni tanlang.","Choose the question for the words in «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const lw=n=>(n==='Мы'||n==='Они'||n==='Я'||n==='Ты'||n==='Вы')?n.toLowerCase():n;
/* ---------- данные ---------- */
// люди: n — имя, p — лицо (0 я … 5 они), g — род (m / f / p — множественное), a — взрослый (1) или школьник (0), c — город (T Ташкент, S Самарканд, 0 — любой)
const PS=[
 {n:"Нодира",p:2,g:"f",a:1,c:"S"},{n:"Алишер",p:2,g:"m",a:0,c:"S"},{n:"Ахмад",p:2,g:"m",a:1,c:"S"},
 {n:"Анна",p:2,g:"f",a:0,c:"T"},{n:"Кейт",p:2,g:"f",a:1,c:"T"},{n:"Реза",p:2,g:"m",a:1,c:"T"},
 {n:"Мы",p:3,g:"p",a:1,c:"0"},{n:"Они",p:5,g:"p",a:1,c:"0"}
];
const PRON=[{n:"Я",p:0},{n:"Ты",p:1},{n:"Вы",p:4}];       // только в настоящем и будущем (род не нужен)
// глаголы: [ходьба, езда] × времена
const V={
 walk:{now:["иду","идёшь","идёт","идём","идёте","идут"],hab:["хожу","ходишь","ходит","ходим","ходите","ходят"],fut:["пойду","пойдёшь","пойдёт","пойдём","пойдёте","пойдут"],
  proc:{m:"шёл",f:"шла",p:"шли"},back:{m:"ходил",f:"ходила",p:"ходили"},set:{m:"пошёл",f:"пошла",p:"пошли"}},
 ride:{now:["еду","едешь","едет","едем","едете","едут"],hab:["езжу","ездишь","ездит","ездим","ездите","ездят"],fut:["поеду","поедешь","поедет","поедем","поедете","поедут"],
  proc:{m:"ехал",f:"ехала",p:"ехали"},back:{m:"ездил",f:"ездила",p:"ездили"},set:{m:"поехал",f:"поехала",p:"поехали"}}
};
// маршруты: w — пешком или на транспорте, to — «куда» с предлогом, tr — на чём (для езды), who — кто может (имена или «все»)
const ROUTES=[
 {w:"walk",to:"в школу",who:["Алишер","Анна","Кейт","Мы","Они"],tr:"пешком"},
 {w:"walk",to:"в парк",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Реза","Мы","Они"],tr:"пешком"},
 {w:"walk",to:"в библиотеку",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Реза","Мы","Они"],tr:"пешком"},
 {w:"walk",to:"в музей",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Реза","Мы","Они"],tr:"пешком"},
 {w:"walk",to:"на почту",who:["Нодира","Ахмад","Анна","Кейт","Реза","Мы","Они"],tr:"пешком"},
 {w:"walk",to:"в университет",who:["Нодира","Ахмад","Мы","Они"],tr:"пешком"},
 {w:"ride",to:"в Ташкент",who:["Нодира","Ахмад","Мы","Они"],tr:"на поезде"},
 {w:"ride",to:"в Самарканд",who:["Реза","Кейт","Мы","Они"],tr:"на поезде"},
 {w:"ride",to:"на вокзал",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Реза","Мы","Они"],tr:"на автобусе"},
 {w:"ride",to:"в парк",who:["Кейт","Анна","Реза"],tr:"на метро"},
 {w:"ride",to:"в университет",who:["Нодира","Ахмад","Мы","Они"],tr:"на автобусе"}
];
const pickP=(pk,r)=>pk(PS.filter(z=>r.who.includes(z.n)));
const pastOf=(vb,tp,p)=>V[vb][tp][p.g];
// место: s — именительный (для подсказки), wh — «где?», to — «куда?», fr — «откуда?», k — kind: w — пешком, r — на транспорте, c — город (живёт), a — только взрослые
const PL=[
 {wh:"в школе",to:"в школу",fr:"из школы",k:"w",v:["Алишер","Анна","Кейт","Мы","Они"]},
 {wh:"на работе",to:"на работу",fr:"с работы",k:"wa",v:["Кейт","Реза","Мы","Они"]},
 {wh:"на вокзале",to:"на вокзал",fr:"с вокзала",k:"w"},
 {wh:"в библиотеке",to:"в библиотеку",fr:"из библиотеки",k:"w"},
 {wh:"на почте",to:"на почту",fr:"с почты",k:"w"},
 {wh:"на рынке",to:"на рынок",fr:"с рынка",k:"w"},
 {wh:"в музее",to:"в музей",fr:"из музея",k:"w"},
 {wh:"в парке",to:"в парк",fr:"из парка",k:"w"},
 {wh:"в университете",to:"в университет",fr:"из университета",k:"wa",v:["Нодира","Ахмад","Мы","Они"]},
 {wh:"на площади",to:"на площадь",fr:"с площади",k:"w"},
 {wh:"на уроке",to:"на урок",fr:"с урока",k:"w",v:["Алишер","Анна","Мы","Они"]},
 {wh:"в Ташкенте",to:"в Ташкент",fr:"из Ташкента",k:"c",cc:"T"},
 {wh:"в Самарканде",to:"в Самарканд",fr:"из Самарканда",k:"c",cc:"S"}
];
// кто может идти в «работа», «университет»: взрослые; «урок»: школьники и студенты; метро и поезд — по городам
// кто и куда: место — только тем, кому оно по базе героев подходит; в «свой» город никто не едет, школьники одни в другие города не ездят
const okPL=(pl,s,qn)=>{if(pl.v&&!pl.v.includes(s.n))return false;if(pl.k==="c"&&qn!=="wh"){if(s.a===0)return false;if(qn==="to"&&s.c===pl.cc)return false}return true};
// люди: у кого — к кому — от кого
const PR=[{wh:"у врача",to:"к врачу",fr:"от врача"},{wh:"у друга",to:"к другу",fr:"от друга"}];
const PAST_BE={m:"был",f:"была",p:"были"};
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const S1=()=>pk(PS);                     // любой герой (с родом)
 const SP=()=>pk(PS.filter(z=>z.p!==3&&z.p!==5||true));
 // --- форма по сигналу
 B.fm=()=>{
  const kind=pk(["now","hab","proc","pastHab","fut","set","back"]);
  const r=pk(ROUTES);const s=kind==="now"||kind==="hab"||kind==="fut"?pk(PS.concat(PRON).filter(z=>z.n==="Я"||z.n==="Ты"||z.n==="Вы"||r.who.includes(z.n))):pickP(pk,r);
  const vb=r.w;const tail=`${r.to} ${vb==="walk"?"пешком":r.tr}`;const nm=lw(s.n);
  const gp=s.g||"m";const pl=s.g==="p";const tr=r.tr==="на поезде";
  let q,right,wrong,why;
  if(kind==="now"){right=V[vb].now[s.p];wrong=[V[vb].hab[s.p],V[vb].fut[s.p]];
   q=`Сейчас ${nm} … ${tail}.`;
   why=Y(`«Сейчас», один раз в одну сторону: ${right}.`,`«Сейчас», bir marta bir tomonga: ${right}.`,`«Сейчас», once in one direction: ${right}.`)}
  else if(kind==="hab"){const t=tr?"часто":pk(["часто","каждый день"]);right=V[vb].hab[s.p];wrong=[V[vb].now[s.p],V[vb].fut[s.p]];
   q=`${cap(t)} ${nm} … ${tail}.`;
   why=Y(`«${cap(t)}» — всегда, туда и обратно: ${right}.`,`«${cap(t)}» — doim, borib-kelish: ${right}.`,`«${cap(t)}» — regularly, there and back: ${right}.`)}
  else if(kind==="proc"){right=V[vb].proc[gp];wrong=[V[vb].back[gp],V[vb].set[gp]];
   q=`Вчера по дороге домой ${nm} … ${vb==="walk"?"пешком":r.tr}.`;
   why=Y(`«Вчера по дороге» — был в пути: ${right}.`,`«Вчера по дороге» — yoʻlda edi: ${right}.`,`«Вчера по дороге» — was on the way: ${right}.`)}
  else if(kind==="pastHab"){right=V[vb].back[gp];wrong=[V[vb].proc[gp],V[vb].fut[s.p]];
   q=`Раньше ${tr?"часто":"каждый день"} ${nm} … ${tail}.`;
   why=Y(`«Раньше ${tr?"часто":"каждый день"}» — туда и обратно: ${right}.`,`«Раньше ${tr?"часто":"каждый день"}» — borib-kelish: ${right}.`,`«Раньше ${tr?"часто":"каждый день"}» — there and back: ${right}.`)}
  else if(kind==="fut"){right=V[vb].fut[s.p];wrong=[V[vb].hab[s.p],V[vb].now[s.p]];
   q=`Завтра ${nm} … ${tail}.`;
   why=Y(`«Завтра» — ${right}.`,`«Завтра» — ${right}.`,`«Завтра» — ${right}.`)}
  else if(kind==="set"){right=V[vb].set[gp];wrong=[V[vb].back[gp],V[vb].proc[gp]];
   const lab=pl?"отправились":gp==="f"?"отправилась":"отправился";
   q=`${s.n} … ${tail}. (${lab})`;
   why=Y(`«${cap(lab)}» — ${right}.`,`«${cap(lab)}» — ${right}.`,`«${cap(lab)}» — ${right}.`)}
  else{right=V[vb].back[gp];wrong=[V[vb].set[gp],V[vb].proc[gp]];
   const lab=pl?"были и вернулись":gp==="f"?"была и вернулась":"был и вернулся";
   q=`${s.n} … ${tail}. (${lab})`;
   why=Y(`«${cap(lab)}» — ${right}.`,`«${cap(lab)}» — ${right}.`,`«${cap(lab)}» — ${right}.`)}
  const m=mk([right,...wrong],right);
  return {t:"choice",q:[INFM,q],o:m.o,a:m.a,why};
 };
 // --- куда? откуда? где?
 B.wq=()=>{
  const k0=pk(["w","w","w","p"]);let q,right,opts,why;
  if(k0==="p"){const pr=pk(PR),qn=pk(["to","fr","wh"]);const s=pk(PS.filter(z=>z.p===2||z.p===3));const vbs=pk(["идёт","едет"]);
   const verb=s.p===3?(vbs==="идёт"?"идём":"едем"):vbs;
   if(qn==="to"){q=`Куда? ${s.n} ${verb} … .`;right=pr.to}else if(qn==="fr"){q=`Откуда? ${s.n} ${verb} … .`;right=pr.fr}
   else{q=`Где? ${s.n} ${s.g==="p"?PAST_BE.p:PAST_BE[s.g]} … .`;right=pr.wh}
   opts=[pr.wh,pr.to,pr.fr];
   why=Y(`${qn==="to"?"«Куда?»":qn==="fr"?"«Откуда?»":"«Где?»"} к человеку: ${right}.`,`${qn==="to"?"«Куда?»":qn==="fr"?"«Откуда?»":"«Где?»"} odamga: ${right}.`,`${qn==="to"?"«Куда?»":qn==="fr"?"«Откуда?»":"«Где?»"} for a person: ${right}.`)}
  else{
   const qn=pk(["to","fr","wh"]);const r=pk(PS);let pl,t=0;do{pl=pk(PL);t++}while(!okPL(pl,r,qn)&&t<80);
   const walk=pl.k!=="c",verbI=walk?"идёт":"едет";
   const verbP=r.g==="p"?(walk?(r.p===3?"идём":"идут"):(r.p===3?"едем":"едут")):verbI;
   if(qn==="to"){q=`Куда? ${r.n} ${verbP} … .`;right=pl.to}
   else if(qn==="fr"){q=`Откуда? ${r.n} ${verbP} … .`;right=pl.fr}
   else{const be=r.g==="p"?PAST_BE.p:PAST_BE[r.g];q=pl.k==="c"?`Где? ${r.n} ${be} … .`:`Где? Вчера ${lw(r.n)} ${be} … .`;right=pl.wh}
   opts=[pl.wh,pl.to,pl.fr];
   why=Y(`${qn==="to"?"«Куда?» — в/на + винительный":qn==="fr"?"«Откуда?» — из/с + родительный":"«Где?» — в/на + предложный"}: ${right}.`,`${qn==="to"?"«Куда?» — в/на + tushum":qn==="fr"?"«Откуда?» — из/с + chiqish":"«Где?» — в/на + oʻrin"}: ${right}.`,`${qn==="to"?"«Куда?» — в/на + accusative":qn==="fr"?"«Откуда?» — из/с + genitive":"«Где?» — в/на + prepositional"}: ${right}.`)}
  q=q.replace("… .","…");
  const m=mk(opts,right);return {t:"choice",q:[INWQ,q],o:m.o,a:m.a,why};
 };
 // --- нести, везти, вести; лететь, плыть, бежать
 const CARRY=[["сумку","в руках"],["пакет","в руках"],["коробку","в руках"],["цветы","в руках"],["подарок","в руках"],["рюкзак","в руках"],["чемодан","в руках"]];
 const NVF={n:["несу","несёшь","несёт","несём","несёте","несут"],v:["везу","везёшь","везёт","везём","везёте","везут"],l:["веду","ведёшь","ведёт","ведём","ведёте","ведут"]};
 B.nv=()=>{
  const k0=pk(["carry","ride","lead","air","sea","run"]);let q,right,opts,why;
  if(k0==="carry"){const s=pk(PS.filter(z=>z.p===2||z.p===3||z.p===5));const o=pk(CARRY);const f=NVF.n[s.p];
   q=`${s.n} … ${o[0]} ${o[1]}.`;right=f;opts=[NVF.n[s.p],NVF.v[s.p],NVF.l[s.p]];
   why=Y(`«В руках» — нести: ${right}.`,`«Qoʻlda» — нести: ${right}.`,`«In the hands» — нести: ${right}.`)}
  else if(k0==="ride"){const veh=pk([["Автобус",2,"детей","в школу"],["Такси",2,"туристов","в гостиницу"],["Поезд",2,"туристов","в Ташкент"],["Автобус",2,"туристов","в аэропорт"],["Водитель",2,"детей","в школу"],["Водитель",2,"туристов","на вокзал"]]);
   q=`${veh[0]} … ${veh[2]} ${veh[3]}.`;right=NVF.v[2];opts=[NVF.n[2],NVF.v[2],NVF.l[2]];
   why=Y(`«На транспорте» — везти: ${right}.`,`«Transportda» — везти: ${right}.`,`«By transport» — везти: ${right}.`)}
  else if(k0==="lead"){const w=pk([["Анна","Сашу",2],["Мама","сына",2],["Папа","сына",2]]);
   q=`${w[0]} … ${w[1]} за руку.`;right=NVF.l[2];opts=[NVF.n[2],NVF.v[2],NVF.l[2]];
   why=Y(`«За руку» — вести: ${right}.`,`«Yetaklab» — вести: ${right}.`,`«By the hand» — вести: ${right}.`)}
  else if(k0==="air"){const w=pk([["самолёт","в Ташкент"],["самолёт","в Самарканд"],["самолёт","из Ташкента"],["птица","в парк"]]);
   q=`В небе: ${w[0]} … ${w[1]}.`;right="летит";opts=["летит","плывёт","бежит"];
   why=Y(`«В небе» — лететь: летит.`,`«Osmonda» — лететь: летит.`,`«In the sky» — лететь: летит.`)}
  else if(k0==="sea"){const w=pk([["лодка","на берег"],["лодка","с берега"],["пароход","на берег"],["пароход","с берега"]]);
   q=`На реке: ${w[0]} … ${w[1]}.`;right="плывёт";opts=["летит","плывёт","бежит"];
   why=Y("«На реке» — плыть: плывёт.","«Daryoda» — плыть: плывёт.","«On the river» — плыть: плывёт.")}
  else{const w=pk([["Алишер","на стадион",0],["Алишер","в школу",0],["Анна","на остановку",0],["дети","на урок",1],["дети","в школу",1]]);
   q=`Быстро, на ногах: ${w[0]} … ${w[1]}.`;right=w[2]?"бегут":"бежит";opts=w[2]?["летят","плывут","бегут"]:["летит","плывёт","бежит"];
   why=Y(`«Быстро, на ногах» — бежать: ${right}.`,`«Tez, oyoqda» — бежать: ${right}.`,`«Fast, on foot» — бежать: ${right}.`)}
  const m=mk(opts,right);return {t:"choice",q:[INNV,q],o:m.o,a:m.a,why};
 };
 // --- приставки: пришёл — ушёл, вошёл — вышел, приехал — уехал
 const PF=[
  ["Мы дома. Алишер … в школу пешком.","m","ушёл",["ушёл","вышел","уехал"],"Мы дома — он отошёл от нас пешком: ушёл."],
  ["Мы в школе. Алишер … в школу пешком.","m","пришёл",["пришёл","вышел","уехал"],"Мы в школе — он пришёл к нам пешком."],
  ["Нодира … в поезд. Теперь она в поезде.","f","вошла",["вошла","вышла","приехала"],"В поезд — вошла."],
  ["В Ташкенте Нодира … из поезда.","f","вышла",["вошла","вышла","приехала"],"Из поезда — вышла."],
  ["Мы в Ташкенте. Нодира … из Самарканда на поезде.","f","приехала",["приехала","вошла","вышла"],"Мы в Ташкенте — она приехала к нам."],
  ["Мы в Самарканде. Нодира … в Ташкент на поезде.","f","уехала",["уехала","вошла","вышла"],"Мы в Самарканде — она уехала от нас."],
  ["Мы на вокзале в Ташкенте. Поезд из Самарканда …","m","пришёл",["пришёл","вышел","вошёл"],"Мы на вокзале — поезд пришёл к нам."],
  ["Мы в Ташкенте. Реза … из Самарканда на поезде.","m","приехал",["приехал","вошёл","вышел"],"Мы в Ташкенте — он приехал к нам."],
  ["Мы в Самарканде. Ахмад … в Ташкент на поезде.","m","уехал",["уехал","вошёл","вышел"],"Мы в Самарканде — он уехал от нас."],
  ["Реза … из гостиницы. Теперь он на улице.","m","вышел",["вышел","вошёл","приехал"],"Из гостиницы — вышел."],
  ["Анна … из метро на улицу.","f","вышла",["вошла","вышла","приехала"],"Из метро — вышла."],
  ["Мы в Самарканде. Реза … в Самарканд на поезде.","m","приехал",["приехал","вошёл","вышел"],"Мы в Самарканде — он приехал к нам."]
 ];
 B.pf=()=>{const x=pk(PF);const m=mk(x[3],x[2]);
  return {t:"choice",q:[INPF,x[0].replace("…","…")],o:m.o,a:m.a,why:Y(x[4],x[4],x[4])}};
 // --- вопрос к словам
 B.qs=()=>{
  const k0=pk(["pl","pl","pl","pr"]);let txt,ans,opts,why;
  if(k0==="pl"){const qn=pk(["to","fr","wh"]);const r=pk(PS);let pl,t=0;do{pl=pk(PL);t++}while(!okPL(pl,r,qn)&&t<80);
   const walk=pl.k!=="c";const vp=r.g==="p"?(walk?(r.p===3?"идём":"идут"):(r.p===3?"едем":"едут")):(walk?"идёт":"едет");
   if(qn==="to"){txt=`${r.n} ${vp} «${pl.to}».`;ans="куда?"}
   else if(qn==="fr"){txt=`${r.n} ${vp} «${pl.fr}».`;ans="откуда?"}
   else{const be=r.g==="p"?PAST_BE.p:PAST_BE[r.g];txt=pl.k==="c"?`${r.n} ${be} «${pl.wh}».`:`Вчера ${lw(r.n)} ${be} «${pl.wh}».`;ans="где?"}
   opts=["где?","куда?","откуда?"];
   why=Y(`«${ans==="куда?"?pl.to:ans==="откуда?"?pl.fr:pl.wh}» — ${ans}`,`«${ans==="куда?"?pl.to:ans==="откуда?"?pl.fr:pl.wh}» — ${ans}`,`«${ans==="куда?"?pl.to:ans==="откуда?"?pl.fr:pl.wh}» — ${ans}`)}
  else{const pr=pk(PR),qn=pk(["to","fr","wh"]);const r=pk(PS.filter(z=>z.p===2));
   if(qn==="to"){txt=`${r.n} идёт «${pr.to}».`;ans="к кому?"}else if(qn==="fr"){txt=`${r.n} идёт «${pr.fr}».`;ans="от кого?"}else{txt=`Вчера ${r.n} ${PAST_BE[r.g]} «${pr.wh}».`;ans="у кого?"}
   opts=["у кого?","к кому?","от кого?"];
   why=Y(`«${qn==="to"?pr.to:qn==="fr"?pr.fr:pr.wh}» — ${ans}`,`«${qn==="to"?pr.to:qn==="fr"?pr.fr:pr.wh}» — ${ans}`,`«${qn==="to"?pr.to:qn==="fr"?pr.fr:pr.wh}» — ${ans}`)}
  const m=mk(opts,ans);return {t:"choice",q:[INQS,txt],o:m.o,a:m.a,why};
 };
 // --- порядок слов: кто — глагол — «куда» или «откуда» (допустимы «кто глагол куда» и «куда кто глагол»)
 B.ord=()=>{const k0=pk(["to","fr"]);const r=pk(PS.filter(z=>z.p===2));let pl,t=0;do{pl=pk(PL.filter(z=>z.k!=="c"));t++}while(!okPL(pl,r,k0)&&t<80);
  const verb="идёт";const ph=k0==="to"?pl.to:pl.fr;const tiles=[r.n,verb,ph];
  const A_=[[r.n,verb,ph],[ph,r.n,verb]];
  return {t:"order",q:INO,w:sh(tiles),a:A_.map(z=>z.join(" ")),end:".",why:Y("Кто — глагол — куда (откуда).","Kim — feʼl — qayerga (qayerdan).","Who — verb — where to (where from).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударе'ние?")+" — Urgʻu qayerda?",A("Где ударе'ние?")+" — Where is the stress?",A("Где ударе'ние?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["идти'","е'хать","хожу'","е'зжу","пое'хал","пое'дем","пойду'","лечу'","плыву'","бегу'","несу'","везу'","веду'","приходи'ть","уходи'ть","входи'ть","выходи'ть","прие'хал","уе'хал","вокза'л","аэропо'рт","маршру'т","путеше'ствие","чемода'н","остано'вка","библиоте'ка","университе'т","пассажи'р"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(397);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Форма: иду, хожу, пойду, шёл","Shakl: иду, хожу, пойду, шёл","Form: иду, хожу, пойду, шёл"],["wq","Куда? Откуда? Где?","Куда? Откуда? Где?","Куда? Откуда? Где?"],["nv","Нести, везти, вести; лететь, плыть, бежать","Нести, везти, вести; лететь, плыть, бежать","Нести, везти, вести; лететь, плыть, бежать"],["pf","Пришёл — ушёл","Пришёл — ушёл","Пришёл — ушёл"],["qs","Вопрос к словам","Soʻzlarga savol","A question to the words"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» и итог модуля в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,13).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,()=>BT_.fm());
 addN("wq",14,()=>BT_.wq());
 addN("nv",14,()=>BT_.nv());
 addN("pf",12,()=>BT_.pf());
 addN("qs",14,()=>BT_.qs());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно, весь модуль) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.wq(),()=>B.wq(),()=>B.wq(),()=>B.nv(),()=>B.nv(),()=>B.pf(),()=>B.pf(),()=>B.qs(),()=>B.qs(),()=>B.qs(),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира ездила в Ташкент к Анне.",0,"В тексте: «В субботу я ездила к тебе в Ташкент».","Matnda: «В субботу я ездила к тебе в Ташкент».","In the text: «В субботу я ездила к тебе в Ташкент».");
 tf("Нодира ехала на вокзал на автобусе.",1,"В тексте: «я шла пешком из дома на вокзал».","Matnda: «я шла пешком из дома на вокзал».","In the text: «я шла пешком из дома на вокзал».");
 tf("Нодира несла сумку.",0,"В тексте: «шла пешком … и несла сумку».","Matnda: «шла пешком … и несла сумку».","In the text: «шла пешком … и несла сумку».");
 tf("В Ташкенте Нодира вошла в поезд.",1,"В тексте: «В Ташкенте я вышла из поезда».","Matnda: «В Ташкенте я вышла из поезда».","In the text: «В Ташкенте я вышла из поезда».");
 tf("Анна ждала Нодиру на вокзале.",1,"В тексте: «Ты ждала меня дома».","Matnda: «Ты ждала меня дома».","In the text: «Ты ждала меня дома».");
 tf("Обратно Нодира ехала на поезде.",0,"В тексте: «Обратно я ехала на поезде».","Matnda: «Обратно я ехала на поезде».","In the text: «Обратно я ехала на поезде».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто пишет письмо?",["Анна.","Нодира.","Кейт."],1,"В конце письма: «Нодира».","Xatning oxirida: «Нодира».","At the end of the letter: «Нодира».");
 c("Кому пишет Нодира?",["Анне.","Резе.","Алишеру."],0,"Письмо начинается: «Привет, Анна!»","Xat shunday boshlanadi: «Привет, Анна!»","The letter begins: «Привет, Анна!»");
 c("Что Нодира сделала сначала?",["Собрала вещи.","Вошла в поезд.","Пошла в парк."],0,"В тексте: «Утром я собрала вещи». Потом — вокзал и поезд.","Matnda: «Утром я собрала вещи». Keyin — vokzal va poyezd.","In the text: «Утром я собрала вещи». Then — the station and the train.");
 c("Как Нодира шла на вокзал?",["На метро.","Пешком.","На поезде."],1,"В тексте: «я шла пешком из дома на вокзал».","Matnda: «я шла пешком из дома на вокзал».","In the text: «я шла пешком из дома на вокзал».");
 c("Что Нодира делала в поезде?",["Смотрела в окно.","Фотографировала мосты.","Шла в парк."],0,"В тексте: «я смотрела в окно».","Matnda: «я смотрела в окно».","In the text: «я смотрела в окно».");
 c("На чём Нодира поехала в Ташкенте?",["На автобусе.","На метро.","На такси."],1,"В тексте: «Затем я поехала на метро».","Matnda: «Затем я поехала на метро».","In the text: «Затем я поехала на метро».");
 c("Куда пошли Нодира и Анна?",["В парк.","В школу.","На вокзал."],0,"В тексте: «Мы пошли в парк».","Matnda: «Мы пошли в парк».","In the text: «Мы пошли в парк».");
 c("Что Нодира написала в конце?",["Куда она поехала в субботу.","Её маршрут: из Самарканда в Ташкент и обратно.","Что она купила в Ташкенте."],1,"В тексте: «Вот мой маршрут: из Самарканда в Ташкент и обратно».","Matnda: «Вот мой маршрут: из Самарканда в Ташкент и обратно».","In the text: «Вот мой маршрут: из Самарканда в Ташкент и обратно».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,A("Что зна'чит")+` «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,A("Что зна'чит")+` «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,PS,ROUTES,PL,PR,PF:null,STRS}
};
});

/* Генераторы урока B1-4.1 «Система: ход-/езд-/лет-/плыв-/нос-/вод-/вез-» (модуль B1-4 «Приставочные глаголы движения»): тренажёр (12 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (восемь пар глаголов движения, сцены, сигналы).
   Правило: в каждом задании ровно один верный ответ. Однонаправленный глагол (идти, ехать …) задают сигналы «сейчас», «смотри(те), вот» (настоящее) и «в это время» (прошедшее); многократный (ходить, ездить …) — «каждый день, всегда, часто, обычно, иногда» (настоящее) и «раньше» (прошедшее). Нести/везти/вести выбирают слова «в руках, на спине» / «на автобусе, на такси, на тележке, грузовик» / «за руку». Все варианты одного времени и одного лица.
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты, учатся в разных вузах), Реза 34 (переводчик), Кейт 24 (учительница), Алишер 12 (школьник; только пешком, бегом и с рюкзаком), Мария 23 (студентка, Ташкент), Лариса (мама Данила) и Елена (мама Саши) ведут детей за руку. Дети не ездят одни в другие города.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите фо'рму. Смотри'те на сигна'л.","Shaklni tanlang. Signalga qarang.","Choose the form. Look at the signal.");
const INM=IN("Вы'берите: сейча'с и'ли всегда'.","Tanlang: hozir yoki doim.","Choose: now or always.");
const INP=IN("Вы'берите па'ру.","Juftni tanlang.","Choose the pair.");
const INC=IN("Вы'берите глаго'л. Смотри'те на слова'.","Feʼlni tanlang. Soʻzlarga qarang.","Choose the verb. Look at the words.");
const INR=IN("Вы'берите фо'рму. Смотри'те на слово «я», «ты», «вы» и'ли «они».","Shaklni tanlang. «я», «ты», «вы» yoki «они» soʻziga qarang.","Choose the form. Look at the word «я», «ты», «вы» or «они».");
const ING=IN("Вы'берите глаго'л. Смотри'те на слово «он», «она'» и'ли «они'».","Feʼlni tanlang. «он», «она» yoki «они» soʻziga qarang.","Choose the verb. Look at the word «он», «она» or «они».");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// p — настоящее [я, ты, он, мы, вы, они]; s — прошедшее [м, ж, мн]; i — инфинитив; od — однонаправленный, mn — многократный
/*M*/
const V={
 foot:{od:{i:"идти'",p:["иду'","идёшь","идёт","идём","идёте","иду'т"],s:["шёл","шла","шли"]},mn:{i:"ходи'ть",p:["хожу'","хо'дишь","хо'дит","хо'дим","хо'дите","хо'дят"],s:["ходи'л","ходи'ла","ходи'ли"]}},
 ride:{od:{i:"е'хать",p:["е'ду","е'дешь","е'дет","е'дем","е'дете","е'дут"],s:["е'хал","е'хала","е'хали"]},mn:{i:"е'здить",p:["е'зжу","е'здишь","е'здит","е'здим","е'здите","е'здят"],s:["е'здил","е'здила","е'здили"]}},
 fly:{od:{i:"лете'ть",p:["лечу'","лети'шь","лети'т","лети'м","лети'те","летя'т"],s:["лете'л","лете'ла","лете'ли"]},mn:{i:"лета'ть",p:["лета'ю","лета'ешь","лета'ет","лета'ем","лета'ете","лета'ют"],s:["лета'л","лета'ла","лета'ли"]}},
 swim:{od:{i:"плыть",p:["плыву'","плывёшь","плывёт","плывём","плывёте","плыву'т"],s:["плыл","плыла'","плы'ли"]},mn:{i:"пла'вать",p:["пла'ваю","пла'ваешь","пла'вает","пла'ваем","пла'ваете","пла'вают"],s:["пла'вал","пла'вала","пла'вали"]}},
 run:{od:{i:"бежа'ть",p:["бегу'","бежи'шь","бежи'т","бежи'м","бежи'те","бегу'т"],s:["бежа'л","бежа'ла","бежа'ли"]},mn:{i:"бе'гать",p:["бе'гаю","бе'гаешь","бе'гает","бе'гаем","бе'гаете","бе'гают"],s:["бе'гал","бе'гала","бе'гали"]}},
 carry:{od:{i:"нести'",p:["несу'","несёшь","несёт","несём","несёте","несу'т"],s:["нёс","несла'","несли'"]},mn:{i:"носи'ть",p:["ношу'","но'сишь","но'сит","но'сим","но'сите","но'сят"],s:["носи'л","носи'ла","носи'ли"]}},
 take:{od:{i:"везти'",p:["везу'","везёшь","везёт","везём","везёте","везу'т"],s:["вёз","везла'","везли'"]},mn:{i:"вози'ть",p:["вожу'","во'зишь","во'зит","во'зим","во'зите","во'зят"],s:["вози'л","вози'ла","вози'ли"]}},
 lead:{od:{i:"вести'",p:["веду'","ведёшь","ведёт","ведём","ведёте","веду'т"],s:["вёл","вела'","вели'"]},mn:{i:"води'ть",p:["вожу'","во'дишь","во'дит","во'дим","во'дите","во'дят"],s:["води'л","води'ла","води'ли"]}}
};
// подлежащие: g — 0 м., 1 ж., 2 мн.; kid — ребёнок (только пешком и бегом)
const SUBJ={
 nod:{n:"Ноди'ра",g:1},ahm:{n:"Ахма'д",g:0},ali:{n:"Алише'р",g:0,kid:1},rez:{n:"Ре'за",g:0},kat:{n:"Кейт",g:1},mar:{n:"Мари'я",g:1},dru:{n:"Друзья'",g:2,c:1},sam:{n:"Самолёт",g:0,c:1},vod:{n:"Води'тель",g:0,c:1},lar:{n:"Ла'риса",g:1},ele:{n:"Еле'на",g:1}
};
// сцены: w — кто; r — что и куда (одинаково для обоих глаголов пары)
const SC={
 foot:[{w:["nod","ahm"],r:"в университе'т"},{w:["ali"],r:"в шко'лу"},{w:["rez","kat"],r:"на вокза'л"},{w:["rez"],r:"на рабо'ту"},{w:["rez","kat","mar","nod"],r:"в магази'н"},{w:["rez","kat","ahm","ali","dru"],r:"в парк"},{w:["ahm","ali","dru"],r:"на стадио'н"},{w:["nod","mar"],r:"в библиоте'ку"}],
 ride:[{w:["nod"],r:"к ба'бушке на авто'бусе"},{w:["mar"],r:"в университе'т на метро'"},{w:["kat"],r:"в шко'лу на метро'"},{w:["kat","dru"],r:"в Самарка'нд на по'езде"},{w:["nod","ahm","dru"],r:"в Ташке'нт на по'езде"},{w:["ahm","nod"],r:"в Бухару' на по'езде"},{w:["rez"],r:"в аэропо'рт на такси'"},{w:["dru"],r:"в парк на авто'бусе"}],
 fly:[{w:["rez"],r:"в Тегера'н"},{w:["kat"],r:"в Ло'ндон"},{w:["sam"],r:"в Москву'"},{w:["sam"],r:"в Ташке'нт"},{w:["dru"],r:"в Москву'"}],
 swim:[{w:["ahm","kat","dru","mar"],r:"на друго'й бе'рег"}],
 run:[{w:["ali","ahm","dru"],r:"на стадио'н"},{w:["mar","nod"],r:"на остано'вку"},{w:["ali","ahm","dru","rez"],r:"в парк"}]
};
// нести / везти / вести: три вида «способа»; r — что и как
const SC3={
 carry:[{w:["kat","ali","rez"],r:"рюкза'к на спине'"},{w:["rez","mar","kat"],r:"су'мку в рука'х"},{w:["rez","ahm"],r:"чемода'н в рука'х"},{w:["nod","mar"],r:"цветы' в рука'х"}],
 take:[{w:["vod"],r:"пассажи'ров на авто'бусе"},{w:["vod"],r:"проду'кты на грузовике'"},{w:["rez","kat"],r:"чемода'н на теле'жке"},{w:["vod"],r:"тури'стов на такси'"}],
 lead:[{w:["lar"],r:"Дани'ла за ру'ку"},{w:["ele"],r:"Са'шу за ру'ку"},{w:["kat"],r:"дете'й в музе'й пешко'м"}]
};
// сигналы
const SO=[["Сейча'с","."],["Смотри'те, вот","!"]];               // однонаправленный, настоящее
const SMN=["ка'ждый день","всегда'","ча'сто","обы'чно","иногда'"];   // многократный, настоящее
const SMNA=["всегда'","ча'сто","обы'чно","иногда'"];               // наречия: после подлежащего
const PO=["В э'то вре'мя","Вчера' в э'то вре'мя"];                // однонаправленный, прошедшее
const PMN=["Ра'ньше","Ра'ньше ча'сто","Ра'ньше ка'ждый день"];      // многократный, прошедшее
const SMNF=["ча'сто","обы'чно","иногда'"];                        // многократный, настоящее: полёты людей (не «каждый день» — в Лондон)
const SMNS=["ка'ждый день"];                                       // многократный, настоящее: самолёт по расписанию
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const PERS=["я","ты","он","мы","вы","они"];
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const scene=(kinds)=>{const k=pk(kinds);const sc=pk(SC[k]);const sk=pk(sc.w);return {k,sc,su:SUBJ[sk],sk}};
 const SN=(su,first)=>su.c&&!first?su.n.toLowerCase():su.n;
 // предложение настоящего времени: type 'od' или 'mn'
 const lookF=(k,sc,su)=>k==="foot"||k==="run"||k==="swim"||(k==="fly"&&su.n==="Самолёт")||(k==="ride"&&/авто'бусе/.test(sc.r));
 const presS=(type,lk)=>{
  let R;do{R=scene(["foot","foot","ride","ride","fly","swim","run"])}while(type==="od"&&lk&&!lookF(R.k,R.sc,R.su));
  const {k,sc,su}=R;
  const pi=su.g===2?5:2;const od=V[k].od.p[pi],mn=V[k].mn.p[pi];
  const form=type==="od"?od:mn,other=type==="od"?mn:od;
  let build,sg;
  if(type==="od"){
   const lookOK=lookF(k,sc,su);
   const v=lk?"look":pk(lookOK?["pre","mid","look","look"]:["pre","mid"]);
   build=w=>v==="pre"?`Сейча'с ${SN(su)} ${w} ${sc.r}.`:v==="mid"?`${SN(su,1)} сейча'с ${w} ${sc.r}.`:`Смотри'те, вот ${SN(su)} ${w} ${sc.r}!`;
   sg=v==="look"?"смотри'те, вот":"сейча'с";
  }else{
   sg=pk(k==="fly"?(su.n==="Самолёт"?SMNS:SMNF):/по'езде/.test(sc.r)?SMNF:SMN);   // в другой город и в другую страну «каждый день» не ездят
   const place=SMNA.indexOf(sg)>=0?pk(["pre","mid","post"]):pk(["pre","post"]);
   build=w=>place==="pre"?`${cap(sg)} ${SN(su)} ${w} ${sc.r}.`:place==="mid"?`${SN(su,1)} ${sg} ${w} ${sc.r}.`:`${SN(su,1)} ${w} ${sc.r} ${sg}.`;
  }
  return {k,su,type,form,other,gap:build("…"),full:build(form),fullOther:build(other),sig:sg,past:0};
 };
 // предложение прошедшего времени
 const pastS=(type)=>{
  const {k,sc,su}=scene(["foot","foot","ride","ride","fly","swim","run"]);
  const g=su.g;const form=V[k][type].s[g],other=V[k][type==="od"?"mn":"od"].s[g];
  const sg=type==="od"?pk(PO):pk(k==="fly"||/по'езде/.test(sc.r)?PMN.slice(0,2):PMN);
  const two=type!=="od"&&sg!=="Ра'ньше";   // «Нодира раньше часто ходила …» (два сигнала — после подлежащего)
  const build=w=>two?`${SN(su,1)} ${sg.charAt(0).toLowerCase()+sg.slice(1)} ${w} ${sc.r}.`:`${sg} ${SN(su)} ${w} ${sc.r}.`;
  return {k,su,type,form,other,gap:build("…"),full:build(form),fullOther:build(other),sig:sg,inf:V[k][type].i,g,past:1};
 };
 const whyP=(s)=>{const od=s.type==="od";
  const ru=od?"движе'ние в одну сто'рону":"движе'ние ча'сто, всегда'";
  const uz=od?"bir tomonga harakat":"harakat tez-tez, doim";
  const en=od?"movement in one direction":"movement often, always";
  return Y(`«${s.sig}» — ${ru}: ${s.form}.`,`«${s.sig}» — ${uz}: ${s.form}.`,`«${s.sig}» — ${en}: ${s.form}.`)};
 const B={};
 // --- настоящее: сейчас или всегда
 B.dir=()=>{const s=presS(pk(["od","mn"]));const m=mk([s.form,s.other],s.form);
  return {t:"choice",q:[INF,s.gap],o:m.o,a:m.a,why:whyP(s)};
 };
 // --- прошедшее: в это время или раньше
 B.pdir=()=>{const s=pastS(pk(["od","mn"]));const m=mk([s.form,s.other],s.form);
  return {t:"choice",q:[INF,s.gap],o:m.o,a:m.a,why:whyP(s)};
 };
 // --- сейчас или всегда? (значение предложения)
 B.mean=()=>{const s=presS(pk(["od","mn"]));const right=s.type==="od"?"сейчас":"всегда";const m=mk(["сейчас","всегда"],right);
  return {t:"choice",q:[INM,s.full],o:m.o,a:m.a,why:whyP(s)};
 };
 // --- формы: я, ты, он, мы, вы, они
 const PR={foot:["в парк","в магази'н","на рабо'ту"],ride:["в Ташке'нт на по'езде","на рабо'ту на авто'бусе"],fly:["в Москву'","в Ло'ндон"],swim:["на друго'й бе'рег"],run:["на стадио'н","в парк"],carry:["рюкза'к на спине'"],take:["госте'й на такси'"],lead:["дете'й в парк"]};
 const KP=["foot","foot","ride","ride","fly","swim","run","carry","take","lead"];
 B.form=()=>{const k=pk(KP);const type=(k==="carry"||k==="take"||k==="lead")?"mn":pk(["od","mn"]);const p=pk([0,1,3,4,5]);
  const F=V[k][type].p;const right=F[p];
  const others=[0,1,2,3,4,5].filter(i=>i!==p&&F[i]!==right);
  const wrong=sh(others).slice(0,2).map(i=>F[i]);
  const m=mk([right,...wrong],right);
  const r=pk(PR[k]);
  const sig=type==="od"?"Сейча'с":pk(k==="fly"||/по'езде/.test(r)?["ча'сто","иногда'"]:["ка'ждый день","ча'сто","всегда'"]);
  const pron=cap(PERS[p]);
  const stem=type==="od"?`Сейча'с ${PERS[p]} … (${V[k][type].i}) ${r}.`:(pk([0,1])?`${cap(sig)} ${PERS[p]} … (${V[k][type].i}) ${r}.`:`${pron} ${sig} … (${V[k][type].i}) ${r}.`);
  const pn=["я","ты","он","мы","вы","они"][p];
  return {t:"choice",q:[INR,stem],o:m.o,a:m.a,why:Y(`«${pn}» — ${right}.`,`«${pn}» — ${right}.`,`«${pn}» — ${right}.`)};
 };
 // --- нести / везти / вести
 const T3={od:["несёт","везёт","ведёт"],mn:["но'сит","во'зит","во'дит"]};
 B.carry=()=>{const k3=pk(["carry","take","lead"]);const sc=pk(SC3[k3]);const su=SUBJ[pk(sc.w)];
  const kind=pk(["od","mn","pod","pmn"]);
  const i3={carry:0,take:1,lead:2}[k3];
  let opts,right,stem;
  if(kind==="od"){opts=[V.carry.od.p[2],V.take.od.p[2],V.lead.od.p[2]];right=opts[i3];stem=`Сейча'с ${SN(su)} … ${sc.r}.`}
  else if(kind==="mn"){opts=[V.carry.mn.p[2],V.take.mn.p[2],V.lead.mn.p[2]];right=opts[i3];stem=`${pk(["Ка'ждый день","Всегда'","Ча'сто"])} ${SN(su)} … ${sc.r}.`}
  else if(kind==="pod"){opts=[V.carry.od.s[su.g],V.take.od.s[su.g],V.lead.od.s[su.g]];right=opts[i3];stem=`В э'то вре'мя ${SN(su)} … ${sc.r}.`}
  else{opts=[V.carry.mn.s[su.g],V.take.mn.s[su.g],V.lead.mn.s[su.g]];right=opts[i3];stem=`Ра'ньше ${SN(su)} ча'сто … ${sc.r}.`}
  const m=mk(opts,right);
  const why=k3==="carry"?["в рука'х, на спине'","qoʻlda, orqada","in the hands, on the back"]:k3==="take"?["на транспорте","transportda","by vehicle"]:["за ру'ку, пешко'м","qoʻlidan ushlab, piyoda","by the hand, on foot"];
  return {t:"choice",q:[INC,stem],o:m.o,a:m.a,why:Y(`«${why[0]}» — ${right}.`,`«${why[1]}» — ${right}.`,`«${why[2]}» — ${right}.`)};
 };
 // --- род: -л, -ла, -ли
 B.gen=()=>{const s=pastS(pk(["od","mn"]));const F=V[s.k][s.type].s;
  const m=mk([F[0],F[1],F[2]],F[s.su.g]);
  const stem=s.gap.replace("…","… ("+s.inf+")");
  const sg=["erkak: «-л»","ayol: «-ла»","koʻplik: «-ли»"][s.su.g],en=["masculine: «-л»","feminine: «-ла»","plural: «-ли»"][s.su.g],ru=["м. р.: «-л»","ж. р.: «-ла»","мн. ч.: «-ли»"][s.su.g];
  return {t:"choice",q:[ING,stem],o:m.o,a:m.a,why:Y(`${s.su.n}: ${ru} — ${F[s.su.g]}.`,`${s.su.n}: ${sg} — ${F[s.su.g]}.`,`${s.su.n}: ${en} — ${F[s.su.g]}.`)};
 };
 // --- пара
 const VK=["foot","ride","fly","swim","run","carry","take","lead"];
 B.pair=()=>{const k=pk(VK);const toMn=pk([0,1]);const src=toMn?V[k].od.i:V[k].mn.i,right=toMn?V[k].mn.i:V[k].od.i;
  const others=sh(VK.filter(x=>x!==k)).slice(0,2).map(x=>toMn?V[x].mn.i:V[x].od.i);
  const m=mk([right,...others],right);
  return {t:"choice",q:[INP,`${src} → … ${toMn?"(всегда')":"(сейча'с)"}`],o:m.o,a:m.a,why:Y(`${V[k].od.i} — ${V[k].mn.i}: гото'вая па'ра.`,`${V[k].od.i} — ${V[k].mn.i}: tayyor juft.`,`${V[k].od.i} — ${V[k].mn.i}: a ready pair.`)};
 };
 // --- какое предложение верное (настоящее однонаправленное — только «Смотрите, вот …»: без спорного «сейчас ходит»)
 B.sent=()=>{const pres=pk([0,1]);const s=pres?presS(pk(["od","mn"]),1):pastS(pk(["od","mn"]));const m=mk([s.full,s.fullOther],s.full);
  return {t:"choice",q:INS,o:m.o,a:m.a,why:whyP(s)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Сейчас","Реза","идёт","на","вокзал"],["Сейчас Реза идёт на вокзал","Реза сейчас идёт на вокзал"]],
  [["Каждый","день","Кейт","ездит","в","школу"],["Каждый день Кейт ездит в школу","Кейт каждый день ездит в школу","Кейт ездит в школу каждый день"]],
  [["Смотрите","вот","автобус","едет"],["Смотрите, вот автобус едет","Смотрите, вот едет автобус"]],
  [["Алишер","носит","рюкзак","на","спине"],["Алишер носит рюкзак на спине"]],
  [["Грузовик","везёт","продукты","в","магазин"],["Грузовик везёт продукты в магазин"]],
  [["Лариса","ведёт","Данила","за","руку"],["Лариса ведёт Данила за руку"]],
  [["Ахмад","часто","плавает","в","бассейне"],["Ахмад часто плавает в бассейне","Часто Ахмад плавает в бассейне","Ахмад плавает в бассейне часто"]],
  [["Самолёт","сейчас","летит","в","Москву"],["Самолёт сейчас летит в Москву","Сейчас самолёт летит в Москву"]],
  [["Раньше","Нодира","ходила","в","университет"],["Раньше Нодира ходила в университет","Нодира раньше ходила в университет"]],
  [["Вчера","в","это","время","Мария","бежала","на","остановку"],["Вчера в это время Мария бежала на остановку","Мария вчера в это время бежала на остановку"]],
  [["Птицы","всегда","летают","здесь"],["Птицы всегда летают здесь","Птицы летают здесь всегда","Всегда птицы летают здесь"]],
  [["Реза","ходит","на","вокзал","каждый","день"],["Реза ходит на вокзал каждый день","Каждый день Реза ходит на вокзал","Реза каждый день ходит на вокзал"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глаго'л + куда'? + сигна'л. Сигна'л мо'жет стоя'ть в нача'ле.","Kim? + feʼl + qayerga? + signal. Signal gapning boshida ham turishi mumkin.","Who? + a verb + where to? + a signal. The signal can stand at the beginning.")};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["лета'ть","носи'ть","вози'ть","води'ть","пла'вать","бе'гать","е'здить","ходи'ть","бежа'ть","лете'ть","светофо'р","пешехо'д","тротуа'р","теле'жка","грузови'к","велосипеди'ст","хожу'","лечу'","бегу'","несу'"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(341);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["dir","Сейчас или всегда: форма","Hozir yoki doim: shakl","Now or always: the form"],["mean","Сейчас или всегда?","Hozirmi yoki doim?","Now or always?"],["pdir","Прошедшее: шёл или ходил?","Oʻtgan zamon: шёл yoki ходил?","The past: шёл or ходил?"],["form","Формы: я, ты, вы, они","Shakllar: я, ты, вы, они","Forms: я, ты, вы, они"],["carry","Несёт, везёт, ведёт","Несёт, везёт, ведёт","Несёт, везёт, ведёт"],["gen","Род: -л, -ла, -ли","Jins: -л, -ла, -ли","Gender: -л, -ла, -ли"],["pair","Пары","Juftlar","Pairs"],["sent","Верное предложение","Toʻgʻri gap","The correct sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0&&w[0].indexOf(";")<0);   // «повторите» и длинные записи форм в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(g==="sent"&&o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("dir",22,()=>BT_.dir());
 addN("mean",14,()=>BT_.mean());
 addN("pdir",16,()=>BT_.pdir());
 addN("form",18,()=>BT_.form());
 addN("carry",18,()=>BT_.carry());
 addN("gen",14,()=>BT_.gen());
 addN("pair",14,()=>BT_.pair());
 addN("sent",12,()=>BT_.sent());
 addN("ord",10,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.dir(),()=>B.dir(),()=>B.dir(),()=>B.mean(),()=>B.pdir(),()=>B.pdir(),()=>B.form(),()=>B.form(),()=>B.carry(),()=>B.carry(),()=>B.gen(),()=>B.gen(),()=>B.pair(),()=>B.sent(),()=>B.sent(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира живёт в Самарканде.",0,"В тексте: «Нодира живёт в Самарканде…».","Matnda: «Нодира живёт в Самарканде…».","In the text: «Нодира живёт в Самарканде…».");
 tf("Нодира ездит в университет на автобусе.",1,"В тексте: «Каждый день она ходит в университет пешком».","Matnda: «Каждый день она ходит в университет пешком».","In the text: «Каждый день она ходит в университет пешком».");
 tf("Грузовик везёт продукты в магазин.",0,"В тексте: «…грузовик везёт продукты в магазин».","Matnda: «…грузовик везёт продукты в магазин».","In the text: «…грузовик везёт продукты в магазин».");
 tf("Женщина несёт рюкзак.",1,"В тексте: «…она ведёт сына за руку, а мальчик несёт рюкзак на спине».","Matnda: «…она ведёт сына за руку, а мальчик несёт рюкзак на спине».","In the text: «…она ведёт сына за руку, а мальчик несёт рюкзак на спине».");
 tf("Птицы летают здесь вечером.",1,"В тексте: «Они всегда летают здесь утром».","Matnda: «Они всегда летают здесь утром».","In the text: «Они всегда летают здесь утром».");
 tf("Вчера Нодира ездила на вокзал.",0,"В тексте: «…она ездила на вокзал и встречала подругу».","Matnda: «…она ездила на вокзал и встречала подругу».","In the text: «…она ездила на вокзал и встречала подругу».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Как Нодира ходит в университет каждый день?",["На автобусе.","Пешком."],1,"В тексте: «Каждый день она ходит в университет пешком».","Matnda: «Каждый день она ходит в университет пешком».","In the text: «Каждый день она ходит в университет пешком».");
 c("Куда Нодира иногда ездит на автобусе?",["К бабушке.","На вокзал."],0,"В тексте: «Иногда она ездит к бабушке на автобусе».","Matnda: «Иногда она ездит к бабушке на автобусе».","In the text: «Иногда она ездит к бабушке на автобусе».");
 c("Кто стоит у светофора?",["Пешеход.","Велосипедист.","Женщина."],0,"В тексте: «У светофора стоит пешеход».","Matnda: «У светофора стоит пешеход».","In the text: «У светофора стоит пешеход».");
 c("Что везёт грузовик?",["Продукты.","Чемодан."],0,"В тексте: «…грузовик везёт продукты в магазин».","Matnda: «…грузовик везёт продукты в магазин».","In the text: «…грузовик везёт продукты в магазин».");
 c("Что несёт мальчик?",["Рюкзак.","Чемодан.","Продукты."],0,"В тексте: «…мальчик несёт рюкзак на спине».","Matnda: «…мальчик несёт рюкзак на спине».","In the text: «…мальчик несёт рюкзак на спине».");
 c("Кто летит в небе?",["Птицы.","Мальчик."],0,"В тексте: «В небе летят птицы».","Matnda: «В небе летят птицы».","In the text: «В небе летят птицы».");
 c("Куда Нодира ездила вчера?",["На вокзал.","В университет."],0,"В тексте: «…она ездила на вокзал и встречала подругу».","Matnda: «…она ездила на вокзал и встречала подругу».","In the text: «…она ездила на вокзал и встречала подругу».");
 c("Что Нодира и подруга несли домой?",["Чемодан.","Рюкзак."],0,"В тексте: «Потом они шли домой и несли чемодан вместе».","Matnda: «Потом они шли домой и несли чемодан вместе».","In the text: «Потом они шли домой и несли чемодан вместе».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,A("Что значит")+` «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,A("Что значит")+` «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,V,SC,SC3,STRS}
};
});

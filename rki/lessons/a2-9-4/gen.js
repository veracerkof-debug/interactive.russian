/* Генераторы урока A2-9.4 «Нести, везти, вести» (модуль A2-9 «Идти и ехать»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Выбор глагола всегда с сигналом в предложении: «в руках» — нести; «на автобусе, на такси, на машине» или подлежащее-транспорт (автобус, поезд, такси, водитель) — везти; «за руку», «пешком» — вести. Неверные варианты — настоящие формы того же слова или других лиц того же глагола, а не неслова.
   Не берутся: носить, возить, водить; приставки; пойти, поехать; лететь, плыть, бежать (другие уроки модуля); изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира, Алишер, Ахмад (вокзал), Кейт (такси, аэропорт), Анна и Саша (парк), Лариса и Данил, бабушка; водитель и гид безымянные; новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INVB=IN("Выберите глагол.","Feʼlni tanlang.","Choose the verb.");
const INFM=IN("Выберите форму глагола. В скобках — инфинитив.","Feʼl shaklini tanlang. Qavsda — infinitiv.","Choose the verb form. In brackets — the infinitive.");
const INPS=IN("Выберите форму прошедшего времени. В скобках — инфинитив.","Oʻtgan zamon shaklini tanlang. Qavsda — infinitiv.","Choose the past form. In brackets — the infinitive.");
const INV=IN("Вставьте глагол в нужной форме. В скобках — инфинитив.","Feʼlni kerakli shaklda yozing. Qavsda — infinitiv.","Type the verb in the right form. In brackets — the infinitive.");
const INAC=IN("Выберите слово в нужной форме. В скобках — слово «кто?» или «что?».","Soʻzni kerakli shaklda tanlang. Qavsda — «кто?» yoki «что?» soʻzi.","Choose the word in the right form. In brackets — the «кто?» or «что?» word.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// глаголы: pr — настоящее (я, ты, он, мы, вы, они), ps — прошедшее (он, она, они)
const VB={
 n:{inf:"нести",pr:["несу","несёшь","несёт","несём","несёте","несут"],ps:["нёс","несла","несли"]},
 v:{inf:"везти",pr:["везу","везёшь","везёт","везём","везёте","везут"],ps:["вёз","везла","везли"]},
 w:{inf:"вести",pr:["веду","ведёшь","ведёт","ведём","ведёте","ведут"],ps:["вёл","вела","вели"]}
};
// сцены: s — подлежащее, p — лицо (0–5), g — род в прошедшем (0 он, 1 она, 2 они; -1 — прошедшее не берём), v — глагол, nb — слово «что/кого?» в начальной форме, ob — после глагола, t — сигнал и место, na — не брать в режим «что? кого?»
const SC=[
 {s:"Я",p:0,g:-1,v:"n",nb:"сумка",ob:"сумку",t:"в руках"},
 {s:"Ты",p:1,g:-1,v:"n",nb:"пакет",ob:"пакет",t:"в руках"},
 {s:"Ахмад",p:2,g:0,v:"n",nb:"рюкзак",ob:"рюкзак",t:"в руках"},
 {s:"Нодира",p:2,g:1,v:"n",nb:"цветы",ob:"цветы",t:"в руках"},
 {s:"Алишер и я",p:3,g:2,v:"n",nb:"чемодан",ob:"чемодан",t:"в руках"},
 {s:"Вы",p:4,g:2,v:"n",nb:"коробка",ob:"коробку",t:"в руках"},
 {s:"Они",p:5,g:2,v:"n",nb:"продукты",ob:"продукты",t:"в руках"},
 {s:"Бабушка",p:2,g:1,v:"n",nb:"коробка",ob:"коробку",t:"в руках"},
 {s:"Данил",p:2,g:0,v:"n",nb:"рюкзак",ob:"рюкзак",t:"в руках"},
 {s:"Водитель",p:2,g:0,v:"v",nb:"дети",ob:"детей",t:"в школу на автобусе"},
 {s:"Автобус",p:2,g:0,v:"v",nb:"туристы",ob:"туристов",t:"в музей"},
 {s:"Такси",p:2,g:-1,v:"v",nb:"Кейт",ob:"Кейт",t:"в аэропорт",na:1},
 {s:"Поезд",p:2,g:0,v:"v",nb:"Ахмад",ob:"Ахмада",t:"в Ташкент"},
 {s:"Я",p:0,g:-1,v:"v",nb:"багаж",ob:"багаж",t:"на такси"},
 {s:"Мы",p:3,g:2,v:"v",nb:"чемодан",ob:"чемодан",t:"на поезде"},
 {s:"Они",p:5,g:2,v:"v",nb:"продукты",ob:"продукты",t:"на машине"},
 {s:"Ты",p:1,g:-1,v:"v",nb:"дети",ob:"детей",t:"в школу на машине"},
 {s:"Мама",p:2,g:1,v:"v",nb:"сын",ob:"сына",t:"в школу на машине"},
 {s:"Анна",p:2,g:1,v:"w",nb:"Саша",ob:"Сашу",t:"за руку"},
 {s:"Мама",p:2,g:1,v:"w",nb:"сын",ob:"сына",t:"за руку"},
 {s:"Лариса",p:2,g:1,v:"w",nb:"Данил",ob:"Данила",t:"за руку"},
 {s:"Я",p:0,g:-1,v:"w",nb:"брат",ob:"брата",t:"за руку"},
 {s:"Ты",p:1,g:-1,v:"w",nb:"сестра",ob:"сестру",t:"за руку"},
 {s:"Мы",p:3,g:2,v:"w",nb:"дети",ob:"детей",t:"за руку"},
 {s:"Они",p:5,g:2,v:"w",nb:"девочка",ob:"девочку",t:"за руку"},
 {s:"Девочка",p:2,g:1,v:"w",nb:"брат",ob:"брата",t:"за руку"},
 {s:"Гид",p:2,g:0,v:"w",nb:"туристы",ob:"туристов",t:"в музей пешком"}
];
// неверные формы слова после глагола (настоящие формы того же слова): именительный (для людей и «-а») и творительный / дательный
const OBX={сумка:["сумка","сумкой"],пакет:["пакетом","пакету"],рюкзак:["рюкзаком","рюкзаку"],цветы:["цветов","цветами"],чемодан:["чемоданом","чемодану"],коробка:["коробка","коробкой"],продукты:["продуктов","продуктами"],дети:["дети","детьми"],туристы:["туристы","туристами"],багаж:["багажом","багажу"],Ахмад:["Ахмад","Ахмадом"],Саша:["Саша","Сашей"],сын:["сын","сыном"],Данил:["Данил","Данилом"],брат:["брат","братом"],сестра:["сестра","сестрой"],девочка:["девочка","девочкой"]};
const NAMES=["Ахмад","Нодира","Алишер","Данил","Анна","Лариса","Кейт"];
const lcs=s=>NAMES.some(n=>s.indexOf(n)===0)?s:s.charAt(0).toLowerCase()+s.slice(1);
const hole=(x,pre)=>(pre?pre+" "+lcs(x.s):x.s)+" … "+x.ob+" "+x.t+".";
const holeNb=(x)=>x.s+" "+VB[x.v].pr[x.p]+" … "+x.t+". ("+x.nb+")";
const WHYV={
 n:Y("«В руках» — вы идёте и держите вещь: нести.","«В руках» — piyoda ketib narsani qoʻlda tutasiz: нести.","«В руках» — you walk and hold a thing: нести."),
 v:Y("Есть транспорт (автобус, поезд, такси, машина, водитель): везти.","Transport bor (автобус, поезд, такси, машина, водитель): везти.","There is transport (автобус, поезд, такси, машина, водитель): везти."),
 w:Y("«За руку» или «пешком» — вы идёте с человеком: вести.","«За руку» yoki «пешком» — odam bilan piyoda ketyapsiz: вести.","«За руку» or «пешком» — you walk with a person: вести.")
};
const WHYP=(x)=>Y(`${x.s}: ${VB[x.v].pr[x.p]}. Лицо: ${["я","ты","он, она","мы","вы","они"][x.p]}.`,`${x.s}: ${VB[x.v].pr[x.p]}. Shaxs: ${["я","ты","он, она","мы","вы","они"][x.p]}.`,`${x.s}: ${VB[x.v].pr[x.p]}. Person: ${["я","ты","он, она","мы","вы","они"][x.p]}.`);
const WHYG=(x)=>Y(`${x.s}: ${VB[x.v].ps[x.g]}. «Он» — ${VB[x.v].ps[0]}, «она» — ${VB[x.v].ps[1]}, «они» — ${VB[x.v].ps[2]}.`,`${x.s}: ${VB[x.v].ps[x.g]}. «Он» — ${VB[x.v].ps[0]}, «она» — ${VB[x.v].ps[1]}, «они» — ${VB[x.v].ps[2]}.`,`${x.s}: ${VB[x.v].ps[x.g]}. «Он» — ${VB[x.v].ps[0]}, «она» — ${VB[x.v].ps[1]}, «они» — ${VB[x.v].ps[2]}.`);
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["нести'","везти'","вести'","несу'","везу'","веду'","несу'т","везу'т","веду'т","несла'","везла'","вела'","несли'","везли'","вели'","рюкза'к","проду'кты","тяжело'","ко'робка","бага'ж"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- выбор глагола по сигналу (настоящее или прошедшее)
 B.vb=()=>{const x=pk(SC);const past=x.g>=0&&pk([0,1])===0;
  const forms=["n","v","w"].map(k=>past?VB[k].ps[x.g]:VB[k].pr[x.p]);const right=past?VB[x.v].ps[x.g]:VB[x.v].pr[x.p];
  const m=mk(forms,right);
  return {t:"choice",q:[INVB,hole(x,past?"Вчера":"")],o:m.o,a:m.a,why:WHYV[x.v]}};
 // --- форма по лицу (настоящее время)
 B.fm=()=>{const x=pk(SC);const right=VB[x.v].pr[x.p];const others=sh([0,1,2,3,4,5].filter(i=>i!==x.p)).slice(0,2).map(i=>VB[x.v].pr[i]);
  const m=mk([right,...others],right);
  return {t:"choice",q:[INFM,`${x.s} … ${x.ob} ${x.t}. (${VB[x.v].inf})`],o:m.o,a:m.a,why:WHYP(x)}};
 // --- прошедшее время по роду и числу
 B.ps=()=>{const x=pk(SC.filter(z=>z.g>=0));const m=mk(VB[x.v].ps.slice(),VB[x.v].ps[x.g]);
  return {t:"choice",q:[INPS,`Вчера ${lcs(x.s)} … ${x.ob} ${x.t}. (${VB[x.v].inf})`],o:m.o,a:m.a,why:WHYG(x)}};
 // --- вставить глагол (ввод)
 B.vf=()=>{const x=pk(SC);const past=x.g>=0&&pk([0,1])===0;const w=past?VB[x.v].ps[x.g]:VB[x.v].pr[x.p];
  return {t:"type",q:[INV,`${past?"Вчера "+lcs(x.s):"Сейчас "+lcs(x.s)} … ${x.ob} ${x.t}. (${VB[x.v].inf})`],a:[w,w.replace("ё","е")],why:past?WHYG(x):WHYP(x)}};
 // --- «что? кого?» после глагола
 B.ac=()=>{const x=pk(SC.filter(z=>!z.na));const xs=OBX[x.nb];const m=mk([x.ob,...xs],x.ob);
  return {t:"choice",q:[INAC,holeNb(x)],o:m.o,a:m.a,
   why:Y(`После «${VB[x.v].pr[x.p]}» — форма «что? кого?»: ${x.nb} → ${x.ob}.`,`«${VB[x.v].pr[x.p]}» dan keyin — «что? кого?» shakli: ${x.nb} → ${x.ob}.`,`After «${VB[x.v].pr[x.p]}» — the «что? кого?» form: ${x.nb} → ${x.ob}.`)}};
 // --- порядок слов
 B.ord=()=>{const x=pk(SC);const sj=x.s.split(" "),vb=VB[x.v].pr[x.p],ob=x.ob.split(" "),tt=x.t.split(" ");
  const tiles=[...sj,vb,...ob,...tt];
  const as=[[...sj,vb,...ob,...tt].join(" "),[...sj,vb,...tt,...ob].join(" ")];
  if(tt.length===2&&/^(в|на)$/.test(tt[0]))as.push([...tt,...sj,vb,...ob].join(" "));
  return {t:"order",q:INO,w:sh(tiles),a:as,end:".",why:WHYV[x.v]}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(293);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["vb","Нести, везти или вести?","Нести, везти yoki вести?","Нести, везти or вести?"],["fm","Форма: я, ты, он …","Shakl: я, ты, он …","Form: я, ты, он …"],["ps","Вчера: нёс, несла, несли","Kecha: нёс, несла, несли","Yesterday: нёс, несла, несли"],["vf","Вставьте глагол","Feʼlni yozing","Type the verb"],["ac","Что? Кого?","Что? Кого?","Что? Кого?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vb",14,()=>BT_.vb());
 addN("fm",14,()=>BT_.fm());
 addN("ps",14,()=>BT_.ps());
 addN("vf",14,()=>BT_.vf());
 addN("ac",14,()=>BT_.ac());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.vb(),()=>B.vb(),()=>B.vb(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.ps(),()=>B.ps(),()=>B.ps(),()=>B.vf(),()=>B.vf(),()=>B.ac(),()=>B.ac(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ахмад едет в Ташкент.",0,"В тексте: «Ахмад едет в Ташкент».","Matnda: «Ахмад едет в Ташкент».","In the text: «Ахмад едет в Ташкент».");
 tf("Алишер несёт чемодан.",1,"В тексте: «Алишер несёт рюкзак».","Matnda: «Алишер несёт рюкзак».","In the text: «Алишер несёт рюкзак».");
 tf("Нодира несёт пакет.",0,"В тексте: «а я несу пакет».","Matnda: «а я несу пакет».","In the text: «а я несу пакет».");
 tf("Гид везёт туристов в автобус.",1,"В тексте: «гид ведёт туристов в автобус».","Matnda: «гид ведёт туристов в автобус».","In the text: «гид ведёт туристов в автобус».");
 tf("Вчера Ахмад шёл из школы.",1,"В тексте: «Вчера Ахмад шёл из магазина».","Matnda: «Вчера Ахмад шёл из магазина».","In the text: «Вчера Ахмад шёл из магазина».");
 tf("Девочка ведёт брата за руку.",0,"В тексте: «Девочка ведёт брата за руку».","Matnda: «Девочка ведёт брата за руку».","In the text: «Девочка ведёт брата за руку».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Куда едет Ахмад?",["В Самарканд.","В Ташкент.","В аэропорт."],1,"В тексте: «Ахмад едет в Ташкент».","Matnda: «Ахмад едет в Ташкент».","In the text: «Ахмад едет в Ташкент».");
 c("Что несёт Ахмад?",["Цветы.","Продукты.","Чемодан и рюкзак."],2,"В тексте: «Он несёт чемодан и рюкзак».","Matnda: «Он несёт чемодан и рюкзак».","In the text: «Он несёт чемодан и рюкзак».");
 c("Кто несёт чемодан?",["Ахмад.","Алишер.","Гид."],0,"В тексте: «Он несёт чемодан и рюкзак» (Ахмад).","Matnda: «Он несёт чемодан и рюкзак» (Ahmad).","In the text: «Он несёт чемодан и рюкзак» (Ahmad)."); // чемодан — только Ахмад; рюкзак несут двое, поэтому о нём не спрашиваем
 c("Кого ведёт гид?",["Туристов.","Брата.","Ахмада."],0,"В тексте: «гид ведёт туристов в автобус».","Matnda: «гид ведёт туристов в автобус».","In the text: «гид ведёт туристов в автобус».");
 c("Как девочка ведёт брата?",["На автобусе.","В руках.","За руку."],2,"В тексте: «Девочка ведёт брата за руку».","Matnda: «Девочка ведёт брата за руку».","In the text: «Девочка ведёт брата за руку».");
 c("Что нёс Ахмад вчера?",["Цветы.","Продукты.","Подарок."],1,"В тексте: «нёс продукты домой».","Matnda: «нёс продукты домой».","In the text: «нёс продукты домой».");
 c("Кого везёт поезд?",["Нодиру.","Алишера.","Ахмада."],2,"В тексте: «Он везёт Ахмада в Ташкент».","Matnda: «Он везёт Ахмада в Ташкент».","In the text: «Он везёт Ахмада в Ташкент».");
 c("Где сегодня Нодира и Алишер?",["В школе.","На вокзале.","В аэропорту."],1,"В тексте: «Сегодня мы с Алишером на вокзале».","Matnda: «Сегодня мы с Алишером на вокзале».","In the text: «Сегодня мы с Алишером на вокзале».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «где?» в вопросе «Что значит «…»?»: без второго знака вопроса
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${hd(q.w[0])}» nimani anglatadi?`,`What does «${hd(q.w[0])}» mean?`,`Что значит «${hd(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${hd(q.tw[0])}» nimani anglatadi?`,`What does «${hd(q.tw[0])}» mean?`,`Что значит «${hd(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,SC,VB,STRS,OBX}
};
});

/* Генераторы урока A1-5.2: тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — форма «Это …» (именительный), форма на -е и неверное окончание.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях с вариантами форм (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl,nat}=E;
const A=s=>s.replace(/'/g,"́");                       // команды с ударением: Вы'берите → Вы́берите
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// кто говорит: n — имя, p — лицо глагола (0 я, 1 ты, 2 он/она, 3 мы), g — род имени, l — запись в середине предложения
const SUBJ=[
 {n:"Я",p:0,l:"я"},{n:"Ты",p:1,l:"ты"},{n:"Мы",p:3,l:"мы"},
 {n:"Ахмад",p:2,g:"m"},{n:"Нодира",p:2,g:"f"},{n:"Кейт",p:2,g:"f"},{n:"Анна",p:2,g:"f"},{n:"Алишер",p:2,g:"m"},{n:"Тимур",p:2,g:"m"},{n:"Мария",p:2,g:"f"},
 {n:"Мама",p:2,g:"f",l:"мама"},{n:"Папа",p:2,g:"m",l:"папа"}
];
const subjL=s=>s.l||s.n;
// слова: [Это …, Я вижу …, форма на -е (здесь не подходит), вид]
// f — еда, d — вода, t — вещь, l — место, c — страна или город, p — человек, n — имя, a — животное, m — музыка и т. п.
const RAW=[
 ["пицца","пиццу","пицце","f"],["булочка","булочку","булочке","f"],["колбаса","колбасу","колбасе","f"],["дыня","дыню","дыне","f"],["груша","грушу","груше","f"],["картошка","картошку","картошке","f"],["конфета","конфету","конфете","f"],
 ["вода","воду","воде","d"],
 ["машина","машину","машине","t"],["книга","книгу","книге","t"],["сумка","сумку","сумке","t"],["лампа","лампу","лампе","t"],["ручка","ручку","ручке","t"],["шапка","шапку","шапке","t"],["газета","газету","газете","t"],["картина","картину","картине","t"],["тарелка","тарелку","тарелке","t"],["чашка","чашку","чашке","t"],["корзина","корзину","корзине","t"],["ложка","ложку","ложке","t"],["остановка","остановку","остановке","t"],["фотография","фотографию","фотографии","t"],
 ["школа","школу","школе","l"],["станция","станцию","станции","l"],["больница","больницу","больнице","l"],["аптека","аптеку","аптеке","l"],["почта","почту","почте","l"],["библиотека","библиотеку","библиотеке","l"],["кухня","кухню","кухне","l"],["улица","улицу","улице","l"],
 ["Россия","Россию","России","c"],["Италия","Италию","Италии","c"],["Германия","Германию","Германии","c"],["Индия","Индию","Индии","c"],["Армения","Армению","Армении","c"],["Англия","Англию","Англии","c"],["Москва","Москву","Москве","c"],
 ["мама","маму","маме","p"],["сестра","сестру","сестре","p"],["подруга","подругу","подруге","p"],["бабушка","бабушку","бабушке","p"],["девочка","девочку","девочке","p"],["официантка","официантку","официантке","p"],["учительница","учительницу","учительнице","p"],["студентка","студентку","студентке","p"],
 ["Анна","Анну","Анне","n"],["Нодира","Нодиру","Нодире","n"],["Мария","Марию","Марии","n"],
 ["кошка","кошку","кошке","a"],["собака","собаку","собаке","a"],["птица","птицу","птице","a"],
 ["музыка","музыку","музыке","m"],["песня","песню","песне","m"],["лекция","лекцию","лекции","m"]
];
const OBJ=RAW.map(r=>({nom:r[0],acc:r[1],prep:r[2],k:r[3],ya:/я$/.test(r[0]),swap:/я$/.test(r[0])?r[0].slice(0,-1)+"у":r[0].slice(0,-1)+"ю"}));
const isP=o=>o.k==="p"||o.k==="n";
const set=(...a)=>new Set(a);
const READ=set("книга","газета"),WATCH=set("картина","фотография"),LISTEN=set("мама","подруга","бабушка","сестра","учительница"),FAM=set("мама","сестра","бабушка","подруга"),
  THING=set("машина","сумка","лампа","ручка","шапка","газета","картина","тарелка","чашка","ложка","корзина","книга"),ZAK=set("пицца","булочка","картошка","вода"),
  LOVE_T=set("книга","картина","машина"),KNOW_L=set("школа","станция","больница","аптека","почта","библиотека","улица");
// глаголы: формы [я, ты, он, мы]; ok — какие слова подходят по смыслу
const VERB={
 vid:{f:["вижу","видишь","видит","видим"],ok:o=>"ftlcpna".indexOf(o.k)>=0},
 chi:{f:["читаю","читаешь","читает","читаем"],ok:o=>READ.has(o.nom)},
 slu:{f:["слушаю","слушаешь","слушает","слушаем"],ok:o=>o.k==="m"||LISTEN.has(o.nom)},
 smo:{f:["смотрю","смотришь","смотрит","смотрим"],ok:o=>WATCH.has(o.nom)},
 lyu:{f:["люблю","любишь","любит","любим"],ok:o=>"fdacm".indexOf(o.k)>=0||FAM.has(o.nom)||LOVE_T.has(o.nom)||o.nom==="школа"},
 hoc:{f:["хочу","хочешь","хочет","хотим"],ok:o=>"fd".indexOf(o.k)>=0||THING.has(o.nom)},
 pok:{f:["покупаю","покупаешь","покупает","покупаем"],ok:o=>"fd".indexOf(o.k)>=0||THING.has(o.nom)},
 zak:{f:["заказываю","заказываешь","заказывает","заказываем"],ok:o=>ZAK.has(o.nom)},
 zna:{f:["знаю","знаешь","знает","знаем"],ok:o=>isP(o)||o.k==="c"||KNOW_L.has(o.nom)},
 eat:{f:["ем","ешь","ест","едим"],ok:o=>o.k==="f"},
 pit:{f:["пью","пьёшь","пьёт","пьём"],ok:o=>o.nom==="вода"}
};
const VK=Object.keys(VERB);
const verbOf=(v,s)=>VERB[v].f[s.p];
const conflict=(s,o)=>s.n.toLowerCase()===o.nom.toLowerCase();
const he=s=>s.p!==2?"Я":(s.g==="m"?"Он":"Она");
// слова на -ь: они не меняются; неверные формы — с -у и -ю
const SOFT=[["тетрадь","hoc pok vid"],["дверь","vid"],["кровать","hoc pok vid"],["мышь","vid"]];
// пары слов для режима «Две формы»: глагол → [пары]
const PAIRS={
 hoc:[["пицца","вода"],["булочка","конфета"],["колбаса","картошка"],["дыня","груша"],["сумка","шапка"],["лампа","ручка"]],
 zak:[["пицца","вода"],["булочка","картошка"],["пицца","булочка"],["картошка","вода"]],
 pok:[["дыня","груша"],["колбаса","картошка"],["сумка","ручка"],["лампа","шапка"],["газета","книга"],["булочка","конфета"]],
 lyu:[["музыка","песня"],["мама","сестра"],["груша","конфета"],["кошка","собака"]],
 vid:[["машина","остановка"],["мама","сестра"],["корзина","дыня"],["школа","станция"],["Анна","Нодира"],["девочка","подруга"]],
 zna:[["Анна","Мария"],["школа","станция"],["Россия","Италия"],["Германия","Индия"],["сестра","подруга"]]
};
const PWSET=new Set(["пицца","булочка","колбаса","дыня","груша","картошка","конфета","вода","машина","книга","музыка","мама","сестра","станция"]);
const PSTR=["маши'ну","во'ду","колбасу'","ру'ку","карто'шку","гру'шу","го'лову","бу'лочку","пи'ццу","ды'ню","конфе'ту","корзи'ну","му'зыку","ла'мпу","су'мку","кни'гу","ста'нцию","шко'лу"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const byNom=n=>OBJ.find(o=>o.nom===n);
 // случайная связка «кто — глагол — слово»
 const trip=(filter,verbs)=>{
  for(let t=0;t<500;t++){const v=pk(verbs||VK);const cand=OBJ.filter(o=>VERB[v].ok(o)&&(!filter||filter(o)));if(!cand.length)continue;const o=pk(cand);const s=pk(SUBJ);if(conflict(s,o))continue;return {v,s,o}}
  return {v:"vid",s:SUBJ[0],o:OBJ[0]};
 };
 const rule=o=>o.ya?Y(`${o.nom} → ${o.acc}: -я → -ю.`,`${o.nom} → ${o.acc}: -я → -ю (feʼldan keyin).`,`${o.nom} → ${o.acc}: -я → -ю (after the verb).`):Y(`${o.nom} → ${o.acc}: -а → -у.`,`${o.nom} → ${o.acc}: -а → -у (feʼldan keyin).`,`${o.nom} → ${o.acc}: -а → -у (after the verb).`);
 // --- форма слова после глагола
 B.frm=(t0)=>{const {v,s,o}=t0||trip();const third=pk([o.prep,o.swap]);
  const m=mk([o.acc,o.nom,third],o.acc);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s.n} ${verbOf(v,s)} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:rule(o)}};
 // --- окончание: у, ю или е
 B.end=(t0)=>{const {v,s,o}=t0||trip();const stem=o.nom.slice(0,-1);const right=o.ya?"ю":"у";
  const m=mk(["у","ю","е"],right);
  return {t:"choice",q:[I(CH+". Oxirini tanlang.",CH+". Choose the ending.",CH+". Выберите окончание."),`${s.n} ${verbOf(v,s)} ${stem}___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:rule(o)}};
 // --- впишите форму
 B.pw=(t0)=>{const {v,s,o}=t0||trip(x=>PWSET.has(x.nom));
  return {t:"type",q:[I(VS+". Shaklni yozing.",VS+". Type the form.",VS+". Впишите форму."),`${s.n} ${verbOf(v,s)} ___. (${o.nom})`],a:[o.acc],ns:1,why:rule(o)}};
 // --- люди: кого?
 B.pp=(t0)=>{
  const verbs=["vid","zna","lyu","slu"];
  const {v,s,o}=t0||trip(x=>isP(x),verbs);
  const o2=isP(o)?o:byNom("мама");
  const third=pk([o2.prep,o2.swap]);const m=mk([o2.acc,o2.nom,third],o2.acc);
  const who=pk([0,1]);
  let line;
  if(who===0||s.p!==2){const vv=VERB[v].f;line=`— Кого ${vv[1]}? — ${"Я"} ${vv[0]} ___. (${o2.nom})`}
  else line=`— Кого ${verbOf(v,s)} ${s.n}? — ${he(s)} ${verbOf(v,s)} ___. (${o2.nom})`;
  return {t:"choice",q:[frmI(),line],o:m.o,a:m.a,ns:1,why:rule(o2)}};
 const frmI=()=>I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 // --- что? или кого?
 B.kk=(t0)=>{const {v,s,o}=t0||trip(x=>x.k!=="a"&&x.k!=="m");const vv=VERB[v].f;const person=isP(o);
  const m=mk(["Что","Кого","Где"],person?"Кого":"Что");
  return {t:"choice",q:[I(CH+". Soʻrov soʻzini tanlang.",CH+". Choose the question word.",CH+". Выберите вопросительное слово."),`— ___ ты ${vv[1]}? — Я ${vv[0]} ${o.acc}.`],o:m.o,a:m.a,ns:1,
   why:person?Y("Человек — «Кого?».","Odam — «Кого?».","A person — «Кого?»."):Y("Вещь, еда, место — «Что?».","Narsa, ovqat, joy — «Что?».","A thing, food, a place — «Что?».")}};
 // --- слова на -ь не меняются
 B.ch=(i0)=>{const w=i0!==undefined?SOFT[i0%SOFT.length]:pk(SOFT);const stem=w[0].slice(0,-1);const vs=w[1].split(" ");const v=i0!==undefined?vs[Math.floor(i0/SOFT.length)%vs.length]:pk(vs);
  const s=i0!==undefined?SUBJ[(i0*5+3)%SUBJ.length]:pk(SUBJ);
  const m=mk([w[0],stem+"у",stem+"ю"],w[0]);
  return {t:"choice",q:[frmIns(),`${s.n} ${verbOf(v,s)} ___. (${w[0]})`],o:m.o,a:m.a,ns:1,
   why:Y(`${w[0]} кончается на -ь: форма не меняется.`,`${w[0]} -ь bilan tugaydi: shakli oʻzgarmaydi.`,`${w[0]} ends in -ь: the form does not change.`)}};
 const frmIns=()=>I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 // --- две формы
 B.cf=()=>{const v=pk(Object.keys(PAIRS));const pr=pk(PAIRS[v]);const a=byNom(pr[0]),b=byNom(pr[1]);
  const s=pk(SUBJ.filter(x=>!conflict(x,a)&&!conflict(x,b)));
  const R=`${a.acc} и ${b.acc}`;const m=mk([R,`${a.nom} и ${b.acc}`,`${a.acc} и ${b.nom}`,`${a.nom} и ${b.nom}`],R);
  return {t:"choice",q:[I(CH+". Toʻgʻri iborani tanlang.",CH+". Choose the correct phrase.",CH+". Выберите правильную фразу."),`${s.n} ${verbOf(v,s)} ___. (${a.nom} и ${b.nom})`],o:m.o,a:m.a,ns:1,
   why:Y(`После глагола меняются оба слова: ${R}.`,`Feʼldan keyin ikkala soʻz ham oʻzgaradi: ${R}.`,`After the verb both words change: ${R}.`)}};
 // --- порядок слов
 B.ord=()=>{const {v,s,o}=trip(x=>x.k!=="n");const a=[`${s.n} ${verbOf(v,s)} ${o.acc}`,`${s.n} ${o.acc} ${verbOf(v,s)}`];
  return {t:"order",q:I("Soʻzlardan gap tuzing. Kim qilsa, oʻshandan boshlang.","Make a sentence. Start with the one who does it.","Составьте предложение. Начните с того, кто это делает."),w:[subjL(s),verbOf(v,s),o.acc],a,end:".",
   why:Y("Порядок: кто — что делает — что (кого).","Tartib: kim — nima qiladi — nimani (kimni).","Order: who — what he does — what (whom).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(PSTR);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение обычно остаётся там же; в словах вода, рука, голова оно уходит на первый слог.","Toʻgʻri: "+right+". Urgʻu odatda oʻsha joyda qoladi; вода, рука, голова soʻzlarida birinchi boʻgʻinga oʻtadi.","Correct: "+right+". The stress usually stays in the same place; in вода, рука, голова it moves to the first syllable.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(52);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["frm","Форма: -у или -ю","Shakl: -у yoki -ю","The form: -у or -ю"],["end","Окончание","Oxiri","The ending"],["pw","Впишите форму","Shaklni yozing","Type the form"],["pp","Кого? Люди","Кого? Odamlar","Кого? People"],["kk","Что? или Кого?","Что? yoki Кого?","Что? or Кого?"],["ch","Слова на -ь","-ь bilan tugaydigan soʻzlar","Words in -ь"],["cf","Две формы","Ikki shakl","Two forms"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<2500){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("frm",13,()=>BT_.frm());
 addN("end",12,()=>BT_.end());
 addN("pw",12,()=>BT_.pw());
 addN("pp",12,()=>BT_.pp());
 addN("kk",12,()=>BT_.kk());
 addN("ch",12,i=>BT_.ch(i));
 addN("cf",12,()=>BT_.cf());
 addN("ord",12,()=>BT_.ord());
 shT(PSTR).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<80;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.frm(),()=>B.frm(),()=>B.frm(),()=>B.frm(),()=>B.end(),()=>B.end(),()=>B.pw(),()=>B.pw(),()=>B.pp(),()=>B.pp(),()=>B.kk(),()=>B.kk(),()=>B.ch(),()=>B.cf(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Сегодня я и Ахмад в кафе. Я заказываю пиццу и воду. Ахмад заказывает булочку и чай. Официантка слушает музыку. Потом мы на базаре. Я покупаю дыню и грушу. Ахмад покупает колбасу и картошку. Мама любит дыню.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 1, 0
 tf("Ахмад заказывает пиццу.",1,Y("В тексте: «Я заказываю пиццу и воду» — это Нодира.","Matnda: «Я заказываю пиццу и воду» — bu Nodira.","In the text: «Я заказываю пиццу и воду» — this is Nodira."));
 tf("Нодира заказывает воду.",0,Y("В тексте: «Я заказываю пиццу и воду».","Matnda: «Я заказываю пиццу и воду».","In the text: «Я заказываю пиццу и воду»."));
 tf("Официантка слушает музыку.",0,Y("В тексте: «Официантка слушает музыку».","Matnda: «Официантка слушает музыку».","In the text: «Официантка слушает музыку»."));
 tf("Ахмад покупает дыню и грушу.",1,Y("В тексте: дыню и грушу покупает Нодира.","Matnda: qovun va nokni Nodira sotib oladi.","In the text: Nodira buys the melon and the pear."));
 tf("Нодира покупает колбасу.",1,Y("В тексте: «Ахмад покупает колбасу и картошку».","Matnda: «Ахмад покупает колбасу и картошку».","In the text: «Ахмад покупает колбасу и картошку»."));
 tf("Мама любит дыню.",0,Y("В тексте: «Мама любит дыню».","Matnda: «Мама любит дыню».","In the text: «Мама любит дыню»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто заказывает пиццу?"],["Ахмад.","Нодира.","Мама."],1,Y("В тексте: «Я заказываю пиццу и воду». «Я» — это Нодира.","Matnda: «Я заказываю пиццу и воду». «Я» — bu Nodira.","In the text: «Я заказываю пиццу и воду». «Я» is Nodira."));
 c(["Что заказывает Ахмад?"],["Булочку и чай.","Пиццу и воду.","Колбасу и картошку."],0,Y("В тексте: «Ахмад заказывает булочку и чай».","Matnda: «Ахмад заказывает булочку и чай».","In the text: «Ахмад заказывает булочку и чай»."));
 c(["Что слушает официантка?"],["Песню.","Фильм.","Музыку."],2,Y("В тексте: «Официантка слушает музыку».","Matnda: «Официантка слушает музыку».","In the text: «Официантка слушает музыку»."));
 c(["Где они потом?"],["В кафе.","На базаре.","В школе."],1,Y("В тексте: «Потом мы на базаре».","Matnda: «Потом мы на базаре».","In the text: «Потом мы на базаре»."));
 c(["Что покупает Нодира?"],["Колбасу и картошку.","Дыню и грушу.","Булочку и чай."],1,Y("В тексте: «Я покупаю дыню и грушу».","Matnda: «Я покупаю дыню и грушу».","In the text: «Я покупаю дыню и грушу»."));
 c(["Что покупает Ахмад?"],["Дыню и грушу.","Пиццу и воду.","Колбасу и картошку."],2,Y("В тексте: «Ахмад покупает колбасу и картошку».","Matnda: «Ахмад покупает колбасу и картошку».","In the text: «Ахмад покупает колбасу и картошку»."));
 c(["Кто любит дыню?"],["Мама.","Ахмад.","Официантка."],0,Y("В тексте: «Мама любит дыню».","Matnda: «Мама любит дыню».","In the text: «Мама любит дыню»."));
 c(["Что заказывает Нодира?"],["Пиццу и воду.","Булочку и чай.","Дыню и грушу."],0,Y("В тексте: «Я заказываю пиццу и воду».","Matnda: «Я заказываю пиццу и воду».","In the text: «Я заказываю пиццу и воду»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,OBJ,SUBJ,VERB,PSTR,PAIRS,SOFT}
};
});

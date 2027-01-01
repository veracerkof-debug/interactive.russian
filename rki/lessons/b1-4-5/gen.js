/* Генераторы урока B1-4.5 «Идти, ехать, ходить в переносных значениях и идиомах» (модуль B1-4 «Приставочные глаголы движения»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока.
   Правило: в каждом задании ровно один верный ответ. «Идёт / идут» определяют число (дела, переговоры, часы — множественное число); «шёл / шла / шли» — род и число; «идёт / ходит», «едет / ездит» — сигнал («смотри», «каждый день») и способ («пешком», «на автобусе»); «шёл / пошёл» — слова «весь вечер» и «сначала … не было».
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты, учатся в разных вузах), Реза 34 (переводчик, Ташкент), Кейт 24 (учительница, Ташкент), Алишер 12 (школьник, Самарканд), Мария 23 (студентка, Ташкент). Метро — только в Ташкенте; жители Самарканда не «едут в Самарканд».
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после ударной гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INV=IN("Выберите глагол. Смотрите на слова в предложении.","Feʼlni tanlang. Gapdagi soʻzlarga qarang.","Choose the verb. Look at the words in the sentence.");
const IND=IN("Выберите: прямое или переносное значение.","Tanlang: toʻgʻri yoki koʻchma maʼno.","Choose: direct or figurative meaning.");
const INK=IN("Выберите форму: кому идёт?","Shaklni tanlang: kimga yarashadi?","Choose the form: who does it suit?");
const INS=IN("Выберите форму: шёл или пошёл.","Shaklni tanlang: шёл yoki пошёл.","Choose the form: шёл or пошёл.");
const INM=IN("Выберите форму. Один человек — «ты». Много людей — «вы».","Shaklni tanlang. Bitta odam — «ты». Koʻp odam — «вы».","Choose the form. One person — «ты». Many people — «вы».");
const INA=IN("Выберите ответ на вопрос.","Savolga javobni tanlang.","Choose the answer to the question.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// события: n — слово; g — род (m, f, pl); pl — места
/*M*/
const EV=[
 {n:"спектакль",g:"m",pl:["в театре"]},
 {n:"фильм",g:"m",pl:["в кино"]},
 {n:"урок",g:"m",pl:["в школе"]},
 {n:"лекция",g:"f",pl:["в университете"]},
 {n:"концерт",g:"m",pl:["в парке"]},
 {n:"дождь",g:"m",pl:["в Ташкенте","в Самарканде","на улице"]},
 {n:"снег",g:"m",pl:["в Самарканде","в Ташкенте","на улице"]},
 {n:"стройка",g:"f",pl:["около дома","около школы"]},
 {n:"переговоры",g:"pl",pl:["в офисе"]},
 {n:"ремонт",g:"m",pl:["в школе","в офисе"]},
 {n:"матч",g:"m",pl:["на стадионе"]}
];
const PRESV={m:"идёт",f:"идёт",pl:"идут"};
const PASTV={m:"шёл",f:"шла",pl:"шли"};
const GNAME={m:["мужской род","erkak jinsi","masculine"],f:["женский род","ayol jinsi","feminine"],pl:["множественное число","koʻplik","plural"]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
// прямое значение и готовые переносные предложения
const DIRS=["Алишер идёт в школу.","Кейт идёт на остановку.","Мария идёт по улице.","Ахмад идёт на вокзал.","Нодира едет в университет на автобусе.","Реза едет на работу на метро.","Кейт и Мария идут в театр.","Нодира и Ахмад идут в парк.","Алишер идёт домой."];
const FIGS=["Время идёт быстро.","Дела идут хорошо.","Часы идут правильно.","Тебе идёт этот цвет.","Мне идёт эта куртка."];
// кто и как ходит: WALK — пешком, RIDE — на транспорте
const WALK=[{n:"Алишер",d:"в школу"},{n:"Ахмад",d:"в университет"},{n:"Нодира",d:"в парк"}];
const RIDE=[{n:"Реза",d:"на работу",m:"на метро"},{n:"Кейт",d:"в школу",m:"на автобусе"},{n:"Мария",d:"в университет",m:"на автобусе"},{n:"Нодира",d:"в университет",m:"на автобусе"}];
const HAB=["Каждый день","Всегда","Часто","Обычно"];
const TRN=["Автобус номер пять","Автобус номер семь","Поезд","Этот автобус"];
// кому идёт: [именительный, дательный, винительный, кто: f — женщина, m — мужчина, a — любой]
const DAT=[["Нодира","Нодире","Нодиру","f"],["Мария","Марии","Марию","f"],["Алишер","Алишеру","Алишера","m"],["Ахмад","Ахмаду","Ахмада","m"],["Реза","Резе","Резу","m"],["Я","Мне","Меня","a"],["Ты","Тебе","Тебя","a"],["Она","Ей","Её","f"],["Он","Ему","Его","m"],["Мы","Нам","Нас","a"],["Вы","Вам","Вас","a"]];
const THING=[["синяя куртка","a"],["этот цвет","a"],["эта шапка","a"],["этот шарф","a"],["зелёный цвет","a"],["красное платье","f"]];
// вопросы и ответы: [вопрос, верный ответ, неверные ответы]
const QA=[
 ["— Как идут дела?","Хорошо, спасибо.",["Два часа.","Пешком.","В школе."]],
 ["— Что идёт в кино?","Новый фильм.",["Хорошо.","На автобусе.","Два часа."]],
 ["— Сколько времени идёт спектакль?","Два часа.",["Хорошо.","Пешком.","В театре."]],
 ["— Как ты ездишь на работу?","На автобусе.",["Два часа.","Хорошо.","В офисе."]],
 ["— Кому идёт синий цвет?","Нодире.",["Два часа.","В кино.","Хорошо."]],
 ["— Куда идёт автобус номер пять?","К театру.",["Хорошо.","Два часа.","Пешком."]],
 ["— Как Алишер ходит в школу?","Пешком.",["Хорошо.","Два часа.","В школе."]],
 ["— Куда ты ходишь по субботам?","В гости.",["Хорошо.","Два часа.","На автобусе."]],
 ["— Сколько времени идёт урок?","Сорок пять минут.",["Хорошо.","В школе.","Пешком."]],
 ["— Что идёт в театре?","Новый спектакль.",["Хорошо.","Два часа.","На автобусе."]],
 ["— Когда экзамен?","В десять часов.",["Хорошо.","Пешком.","Два часа."]],
 ["— Как идёт подготовка к экзамену?","Хорошо.",["Два часа.","Пешком.","В театре."]]
];
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- идёт или идут: смысл и число
 B.vb=()=>{const e=pk(EV),pl=pk(e.pl);const right=PRESV[e.g],wrongN=e.g==="pl"?"идёт":"идут";
  const third=pk(e.g==="pl"?["ходят","едут"]:["ходит","едет"]);
  const m=mk([right,wrongN,third],right);
  return {t:"choice",q:[INV,`${cap(pl)} … ${e.n}.`],o:m.o,a:m.a,why:Y(`${cap(e.n)} — ${e.g==="pl"?"множественное число":"единственное число"}: ${right}. Событие «идёт», а не «ходит» и не «едет».`,`${cap(e.n)} — ${e.g==="pl"?"koʻplik":"birlik"}: ${right}. Voqea — «идёт», «ходит» yoki «едет» emas.`,`${cap(e.n)} — ${e.g==="pl"?"plural":"singular"}: ${right}. An event «goes» (идёт), it does not «walk» (ходит) or «ride» (едет).`)};
 };
 // --- шёл, шла, шли
 B.pst=()=>{const prep=pk([0,1,0]);let q,g,n;
  if(prep){g="f";n="подготовка к экзамену";q=`Подготовка к экзамену … долго.`}
  else{const e=pk(EV);g=e.g;n=e.n;q=`${pk(["Вчера","В субботу","В понедельник","Вчера вечером"])} ${pk(e.pl)} … ${e.n}.`}
  const right=PASTV[g];const m=mk(["шёл","шла","шли"],right);
  return {t:"choice",q:[IN("Выберите форму: шёл, шла или шли.","Shaklni tanlang: шёл, шла yoki шли.","Choose the form: шёл, шла or шли."),q],o:m.o,a:m.a,why:Y(`${cap(n)} — ${GNAME[g][0]}: ${right}.`,`${cap(n)} — ${GNAME[g][1]}: ${right}.`,`${cap(n)} — ${GNAME[g][2]}: ${right}.`)};
 };
 // --- прямое или переносное значение
 B.dir=()=>{const d=pk([0,1]);let s;
  if(d===0)s=pk(DIRS);
  else if(pk([0,1,1])){const e=pk(EV);s=`${cap(pk(e.pl))} ${PRESV[e.g]} ${e.n}.`}
  else s=pk(FIGS);
  const right=d===0?"прямое":"переносное";const m=mk(["прямое","переносное"],right);
  return {t:"choice",q:[IND,s],o:m.o,a:m.a,why:d===0?Y("Человек или транспорт движется — прямое значение.","Inson yoki transport harakatlanmoqda — toʻgʻri maʼno.","A person or a vehicle is moving — the direct meaning."):Y("Дождь, урок, время, дела — переносное значение.","Yomgʻir, dars, vaqt, ishlar — koʻchma maʼno.","Rain, a lesson, time, business — the figurative meaning.")};
 };
 // --- идёт, ходит, едет, ездит: сигнал и способ
 B.mov=()=>{const now=pk([0,1]),ride=pk([0,1]);const p=ride?pk(RIDE):pk(WALK);const means=ride?p.m:"пешком";
  const right=ride?(now?"едет":"ездит"):(now?"идёт":"ходит");
  const other=ride?(now?"идёт":"ходит"):(now?"едет":"ездит");
  const third=now?pk(["ходит","ездит"].filter(x=>x!==right)):pk(["пошёл","поехал"]);
  const sig=now?"Смотри":pk(HAB);
  const q=now?`Смотри, ${p.n} … ${p.d} ${means}.`:`${sig} ${p.n} … ${p.d} ${means}.`;
  const m=mk([right,other,third],right);
  return {t:"choice",q:[INV,q],o:m.o,a:m.a,why:Y(`«${now?"смотри":lc(sig)}» и «${means}»: ${right}.`,`«${now?"смотри":lc(sig)}» va «${means}»: ${right}.`,`«${now?"смотри":lc(sig)}» and «${means}»: ${right}.`)};
 };
 // --- автобус, поезд: идёт или ходит
 B.tr2=()=>{const now=pk([0,1]);const t=pk(TRN);
  const q=now?`Смотри, ${lc(t)} … ${pk(t==="Поезд"?["по мосту","сюда"]:["по мосту","по улице","сюда"])}.`:`${t} … ${pk(["часто","редко"])}.`;
  const right=now?"идёт":"ходит";const m=mk(["идёт","ходит"],right);
  return {t:"choice",q:[INV,q],o:m.o,a:m.a,why:now?Y("«Смотри» — сейчас, один раз: идёт.","«Смотри» — hozir, bir marta: идёт.","«Смотри» — now, one time: идёт."):Y("«Часто», «редко» — всегда, регулярно: ходит.","«Часто», «редко» — doim, muntazam: ходит.","«Часто», «редко» — always, regularly: ходит.")};
 };
 // --- кому идёт
 B.dat=()=>{const w=pk(DAT);let th;do{th=pk(THING)}while(th[1]==="f"&&w[3]!=="f");
  const m=mk([w[0],w[1],w[2]],w[1]);
  return {t:"choice",q:[INK,`… идёт ${th[0]}.`],o:m.o,a:m.a,why:Y(`«Идёт» + кому? — дательный падеж: ${w[1]}.`,`«Идёт» + kimga? — dativ: ${w[1]}.`,`«Идёт» + who to? — the dative: ${w[1]}.`)};
 };
 // --- шёл или пошёл
 B.start=()=>{const sn=pk([["дождь","дождя"],["снег","снега"]]);const st=pk([0,1]);let q;
  if(st)q=pk([`Мы вышли из дома, и … ${sn[0]}.`,`В десять часов … ${sn[0]}.`,`Я шёл по парку, и вдруг … ${sn[0]}.`])+` (сначала ${sn[1]} не было)`;
  else q=`${pk(["Весь вечер","Целый день","Два часа","Долго"])} … ${sn[0]}.`;
  const right=st?"пошёл":"шёл";const m=mk(["шёл","пошёл"],right);
  return {t:"choice",q:[INS,q],o:m.o,a:m.a,why:st?Y("Сначала не было, потом начал идти — пошёл.","Avval yoʻq edi, keyin boshlandi — пошёл.","At first there was none, then it began — пошёл."):Y("Долго, весь вечер, два часа — шёл.","Uzoq, butun kechqurun, ikki soat — шёл.","For a long time, all evening, two hours — шёл.")};
 };
 // --- иди или идите; поезжай или поезжайте
 const SING=["Алишер","Нодира","Ахмад","Реза","Мария","Кейт"],SINGA=["Нодира","Ахмад","Реза","Мария","Кейт"];
 const PLUR=["Друзья","Нодира и Ахмад","Кейт и Мария","Алишер и Нодира"],PLURA=["Друзья","Кейт и Мария"];
 B.imp=()=>{const sg=pk([0,1]),ride=pk([0,1]);let who,tail,ro,rp;
  if(ride){who=sg?pk(SINGA):pk(PLURA);tail=pk(["домой","домой на автобусе"]);ro=["поезжай","поезжайте"]}
  else{who=sg?pk(SING):pk(PLUR);tail=pk(["сюда","на остановку","домой"]);ro=["иди","идите"]}
  const right=sg?ro[0]:ro[1];const m=mk(ro,right);
  return {t:"choice",q:[INM,`${who}, … ${tail}!`],o:m.o,a:m.a,why:sg?Y(`${who} — один человек: ${right}.`,`${who} — bitta odam: ${right}.`,`${who} is one person: ${right}.`):Y(`${who} — много людей: ${right}.`,`${who} — koʻp odam: ${right}.`,`${who} — many people: ${right}.`)};
 };
 // --- вопрос и ответ
 B.qa=()=>{const x=pk(QA);const w=sh(x[2]).slice(0,2);const m=mk([x[1],...w],x[1]);
  return {t:"choice",q:[INA,x[0]],o:m.o,a:m.a,why:Y(`Вопрос «${x[0].replace(/^— /,"").replace(/\?$/,"")}» — ответ «${x[1].replace(/\.$/,"")}».`,`Savolga javob: «${x[1].replace(/\.$/,"")}».`,`The answer to the question: «${x[1].replace(/\.$/,"")}».`)};
 };
 // --- порядок слов (основные порядки принимаются)
/*OR*/
 const OR=[
  [["В","театре","идёт","новый","спектакль"],["В театре идёт новый спектакль","Новый спектакль идёт в театре"]],
  [["Дела","у","Резы","идут","хорошо"],["Дела у Резы идут хорошо","У Резы дела идут хорошо"]],
  [["Нодире","идёт","синяя","куртка"],["Нодире идёт синяя куртка","Синяя куртка идёт Нодире"]],
  [["Время","идёт","очень","быстро"],["Время идёт очень быстро","Очень быстро идёт время"]],
  [["В","школе","идёт","урок"],["В школе идёт урок","Урок идёт в школе"]],
  [["Алишер","ходит","в","школу","пешком"],["Алишер ходит в школу пешком","Алишер пешком ходит в школу"]],
  [["Реза","ездит","на","работу","на","метро"],["Реза ездит на работу на метро","Реза на метро ездит на работу"]],
  [["Сейчас","идёт","дождь"],["Сейчас идёт дождь","Дождь идёт сейчас"]],
  [["Мария","любит","ходить","по","магазинам"],["Мария любит ходить по магазинам"]],
  [["В","субботу","Кейт","пошла","в","театр"],["В субботу Кейт пошла в театр","Кейт пошла в театр в субботу"]],
  [["Автобус","ходит","часто"],["Автобус ходит часто","Автобус часто ходит"]],
  [["Дождь","шёл","весь","вечер"],["Дождь шёл весь вечер","Весь вечер шёл дождь","Весь вечер дождь шёл"]]
 ];
/*ORE*/
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто или что? + глагол + где или как? Слова в скобках можно менять местами.","Kim yoki nima? + feʼl + qayerda yoki qanday? Soʻzlarning oʻrnini almashtirish mumkin.","Who or what? + a verb + where or how? The words can change places.")};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["перегово'ры","спекта'кль","стро'йка","подгото'вка","расписа'ние","пла'тье","экза'мен","остано'вка","авто'бус","конце'рт","ле'кция","ремо'нт","идио'ма","сочета'ние","магази'н","шко'ла","теа'тр","вокза'л"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(447);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["vb","Идёт или идут","Идёт yoki идут","Идёт or идут"],["pst","Шёл, шла, шли","Шёл, шла, шли","Шёл, шла, шли"],["dir","Прямое или переносное","Toʻgʻri yoki koʻchma","Direct or figurative"],["mov","Идёт или ходит","Идёт yoki ходит","Идёт or ходит"],["tr2","Автобус, поезд","Avtobus, poyezd","Bus, train"],["dat","Кому идёт","Kimga yarashadi","Who does it suit"],["start","Шёл или пошёл","Шёл yoki пошёл","Шёл or пошёл"],["imp","Иди или идите","Иди yoki идите","Иди or идите"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(g==="sent"&&o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vb",20,()=>BT_.vb());
 addN("pst",14,()=>BT_.pst());
 addN("dir",14,()=>BT_.dir());
 addN("mov",22,()=>BT_.mov());
 addN("tr2",10,()=>BT_.tr2());
 addN("dat",14,()=>BT_.dat());
 addN("start",12,()=>BT_.start());
 addN("imp",12,()=>BT_.imp());
 addN("qa",12,()=>BT_.qa());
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
 [()=>B.vb(),()=>B.vb(),()=>B.vb(),()=>B.pst(),()=>B.pst(),()=>B.dir(),()=>B.dir(),()=>B.mov(),()=>B.mov(),()=>B.tr2(),()=>B.dat(),()=>B.start(),()=>B.imp(),()=>B.qa(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("В субботу утром в Ташкенте шёл дождь.",0,"В тексте: «В субботу утром в Ташкенте шёл дождь».","Matnda: «В субботу утром в Ташкенте шёл дождь».","In the text: «В субботу утром в Ташкенте шёл дождь».");
 tf("Кейт поехала в театр на метро.",1,"В тексте: «Автобус номер пять шёл прямо к театру».","Matnda: «Автобус номер пять шёл прямо к театру».","In the text: «Автобус номер пять шёл прямо к театру».");
 tf("Мария ждала Кейт у театра.",0,"В тексте: «Мария уже ждала Кейт у театра».","Matnda: «Мария уже ждала Кейт у театра».","In the text: «Мария уже ждала Кейт у театра».");
 tf("Спектакль шёл три часа.",1,"В тексте: «Спектакль шёл два часа».","Matnda: «Спектакль шёл два часа».","In the text: «Спектакль шёл два часа».");
 tf("Вечером Кейт пошла домой пешком.",1,"В тексте: «Вечером она поехала домой на автобусе».","Matnda: «Вечером она поехала домой на автобусе».","In the text: «Вечером она поехала домой на автобусе».");
 tf("Мария любит ходить по магазинам.",0,"В тексте: «Мария любит ходить по магазинам».","Matnda: «Мария любит ходить по магазинам».","In the text: «Мария любит ходить по магазинам».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Что шло в Ташкенте в субботу утром?",["Снег.","Дождь.","Концерт."],1,"В тексте: «…в Ташкенте шёл дождь».","Matnda: «…в Ташкенте шёл дождь».","In the text: «…в Ташкенте шёл дождь».");
 c("Сколько часов шёл дождь, когда Кейт смотрела в окно?",["Один час.","Три часа.","Два часа."],2,"В тексте: «…дождь шёл уже два часа».","Matnda: «…дождь шёл уже два часа».","In the text: «…дождь шёл уже два часа».");
 c("Куда пошла Кейт, когда дождь перестал?",["На остановку.","В школу.","На вокзал."],0,"В тексте: «…Кейт пошла на остановку».","Matnda: «…Кейт пошла на остановку».","In the text: «…Кейт пошла на остановку».");
 c("Куда шёл автобус номер пять?",["К школе.","К театру.","К вокзалу."],1,"В тексте: «Автобус номер пять шёл прямо к театру».","Matnda: «Автобус номер пять шёл прямо к театру».","In the text: «Автобус номер пять шёл прямо к театру».");
 c("Что шло в театре?",["Новый спектакль.","Новый фильм.","Концерт."],0,"В тексте: «В театре шёл новый спектакль».","Matnda: «В театре шёл новый спектакль».","In the text: «В театре шёл новый спектакль».");
 c("Что сделали девушки после спектакля?",["Пошли домой.","Долго ходили по магазинам.","Смотрели фильм."],1,"В тексте: «…девушки долго ходили по магазинам».","Matnda: «…девушки долго ходили по магазинам».","In the text: «…девушки долго ходили по магазинам».");
 c("Что сказала Мария про синий цвет?",["«Тебе идёт этот синий цвет!»","«Это очень дорого!»","«Тебе не идёт этот цвет!»"],0,"В тексте: «Тебе идёт этот синий цвет!»","Matnda: «Тебе идёт этот синий цвет!»","In the text: «Тебе идёт этот синий цвет!»");
 c("Что Кейт сказала маме?",["«Я иду домой».","«Идёт дождь».","«Дела идут очень хорошо!»"],2,"В тексте: «…дела идут очень хорошо!»","Matnda: «…дела идут очень хорошо!»","In the text: «…дела идут очень хорошо!»");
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
 debug:{bank,buildTRKI,resolve,EV,STRS}
};
});

/* Генераторы урока A2-13.2 «Числительные в предложении» (модуль A2-13 «Всё вместе»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Форма слова после числа выбирается ТОЛЬКО по последней цифре (1 → как в словаре; 2–4 → родительный ед. ч.; 5–0 и 11–14 → родительный мн. ч.). Рамки заданий — только в именительном падеже («У меня N …», «В классе N …», «На столе N …», «Урок идёт N часов»): винительный женского рода («одну минуту») не берётся.
   Люди — только из базы героев (docs/rki-geroi): Алишер 12, Анна 15, Нодира 21, Ахмад 22, Мария 23, Кейт 24, Реза 34, Лариса 38, Данил 6, Саша 5; бабушка Нодиры 71, дедушка 80. Числа возраста — по базе; числа в «Мне N …» — случайные, без имён.
   Числительные не склоняются (пять, двадцать, сто — только именительный); меняются один / одна / одно и два / две — по роду. «Человек» после 5+ — «человек» (не «людей»); «много / мало» с людьми не берутся.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите сло'во. Смотри'те на число'.","Soʻzni tanlang. Songa qarang.","Choose the word. Look at the number.");
const INL=IN("Вы'берите сло'во. Смотри'те на после'днюю ци'фру.","Soʻzni tanlang. Oxirgi raqamga qarang.","Choose the word. Look at the last digit.");
const INA=IN("Вы'берите сло'во: год, го'да и'ли лет?","Soʻzni tanlang: год, года yoki лет?","Choose the word: год, года or лет?");
const INT=IN("Вы'берите сло'во: час, часа' и'ли часо'в?","Soʻzni tanlang: час, часа yoki часов?","Choose the word: час, часа or часов?");
const INM=IN("Вы'берите сло'во. Смотри'те на слова' ря'дом.","Soʻzni tanlang. Yaqin soʻzlarga qarang.","Choose the word. Look at the words nearby.");
const INOD=IN("Вы'берите сло'во. Смотри'те на но'мер и на сло'во по'сле про'пуска.","Soʻzni tanlang. Raqamga va boʻsh joydan keyingi soʻzga qarang.","Choose the word. Look at the number and at the word after the gap.");
const INWD=IN("Как чита'ть? Вы'берите пра'вильное.","Qanday oʻqiladi? Toʻgʻrisini tanlang.","How do you read it? Choose the correct one.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- числа словами (только именительный падеж; род — для один/одна/одно и два/две) ---------- */
const U=["","один","два","три","четыре","пять","шесть","семь","восемь","девять"];
const TN=["десять","одиннадцать","двенадцать","тринадцать","четырнадцать","пятнадцать","шестнадцать","семнадцать","восемнадцать","девятнадцать"];
const TY=["","","двадцать","тридцать","сорок","пятьдесят","шестьдесят","семьдесят","восемьдесят","девяносто"];
const uw=(d,g)=>d===1?(g==="f"?"одна":g==="n"?"одно":"один"):d===2?(g==="f"?"две":"два"):U[d];
const nw=(n,g)=>{if(n===100)return"сто";if(n<10)return uw(n,g||"m");if(n<20)return TN[n-10];const t=Math.floor(n/10),u=n%10;return TY[t]+(u?" "+uw(u,g||"m"):"")};
// класс числа по последней цифре: "1" · "24" · "5" (в том числе 11–14)
const kind=n=>{const b=n%100,a=n%10;return (b>=11&&b<=14)?"5":a===1?"1":(a>=2&&a<=4)?"24":"5"};
const POOL={"1":[1,21,31,41,51,61,71,81,91],"24":[2,3,4,22,23,24,32,33,34,42,43,44,52,53,54,62,63,64,72,73,74,82,83,84,92,93,94],"5":[5,6,7,8,9,10,15,16,17,18,19,20,25,26,27,28,29,30,35,36,37,38,39,40,45,50,55,60,65,70,75,80,85,90,95,100],"11":[11,12,13,14]};
const yw=n=>{const k=kind(n);return k==="1"?"год":k==="24"?"года":"лет"};
const hw=n=>{const k=kind(n);return k==="1"?"час":k==="24"?"часа":"часов"};
/* ---------- данные ---------- */
// слова после числа: f — [1, 2–4, 5+]; fr — рамки в именительном падеже (N — число); max — наибольшее разумное число; g — род
const NOUNS=[
 {w:"день",g:"m",f:["день","дня","дней"],fr:["Мы живём здесь N …","В отпуске N …"],max:30},
 {w:"неделя",g:"f",f:["неделя","недели","недель"],fr:["В отпуске N …"],max:12},
 {w:"год",g:"m",f:["год","года","лет"],fr:["Мы живём здесь N …"],max:40},
 {w:"час",g:"m",f:["час","часа","часов"],fr:["Урок идёт N …","Мы ждём автобус N …"],max:12},
 {w:"книга",g:"f",f:["книга","книги","книг"],fr:["У меня N …","На столе N …","В сумке N …"],max:24},
 {w:"тетрадь",g:"f",f:["тетрадь","тетради","тетрадей"],fr:["У меня N …","На столе N …","В сумке N …"],max:24},
 {w:"друг",g:"m",f:["друг","друга","друзей"],fr:["У меня N …"],max:20},
 {w:"брат",g:"m",f:["брат","брата","братьев"],fr:["У меня N …"],max:6},
 {w:"человек",g:"m",f:["человек","человека","человек"],opts:["человек","человека","людей"],fr:["В кафе N …","В классе N …","На рынке N …"],max:34},
 {w:"ученик",g:"m",f:["ученик","ученика","учеников"],fr:["В классе N …"],max:34},
 {w:"билет",g:"m",f:["билет","билета","билетов"],fr:["У меня N …","В сумке N …"],max:30},
 {w:"рубль",g:"m",f:["рубль","рубля","рублей"],fr:["Это стоит N …"],max:100},
 {w:"урок",g:"m",f:["урок","урока","уроков"],fr:["Сегодня у меня N …"],max:12},
 {w:"окно",g:"n",f:["окно","окна","окон"],fr:["В комнате N …","В классе N …"],max:14},
 {w:"банан",g:"m",f:["банан","банана","бананов"],fr:["В пакете N …","На столе N …"],max:20},
 {w:"апельсин",g:"m",f:["апельсин","апельсина","апельсинов"],fr:["В пакете N …","На столе N …"],max:20},
 {w:"помидор",g:"m",f:["помидор","помидора","помидоров"],fr:["В пакете N …","На столе N …"],max:20}
];
// слова меры: рамка с пропуском — слово меры; после пропуска стоит то, что считаем
const MEAS=[
 {f:["килограмм","килограмма","килограммов"],fr:["В сумке N … помидоров","На столе N … яблок","В пакете N … бананов","В магазине N … апельсинов"],max:12},
 {f:["литр","литра","литров"],fr:["В магазине N … молока","На столе N … воды","В сумке N … воды"],max:12},
 {f:["бутылка","бутылки","бутылок"],fr:["На столе N … воды","В магазине N … молока","В сумке N … воды"],max:12},
 {f:["штука","штуки","штук"],fr:["В пакете N …","На столе N …"],max:30},
 {f:["метр","метра","метров"],fr:["До кафе N …","До школы N …"],max:100}
];
// герои: возраст по базе docs/rki-geroi; dat — «кому?»
const PP=[
 {dat:"Алишеру",age:12},{dat:"Нодире",age:21},{dat:"Ахмаду",age:22},{dat:"Анне",age:15},{dat:"Марии",age:23},
 {dat:"Кейт",age:24},{dat:"Резе",age:34},{dat:"Ларисе",age:38},{dat:"Данилу",age:6},{dat:"Саше",age:5},
 {dat:"Бабушке Нодиры",age:71},{dat:"Дедушке Нодиры",age:80}
];
const PRON=["Мне","Тебе","Ему","Ей"];
const TIMEFR=["Урок в N …","Поезд в N …","Мы обедаем в N …","Нодира идёт домой в N …","Автобус идёт в N …","Мы идём в кафе в N …"];
const ORDW=[["первый","первая","первое"],["второй","вторая","второе"],["третий","третья","третье"]];
const ORDN=[["урок","m"],["неделя","f"],["окно","n"],["день","m"],["книга","f"],["письмо","n"],["упражнение","n"]];
const GI={m:0,f:1,n:2};
// «много, мало, несколько, сколько»: форма после слова количества
const MM=[
 ["У меня много …","книг",["книга","книги","книг"]],
 ["В классе несколько …","учеников",["ученик","ученика","учеников"]],
 ["Сколько у тебя …?","друзей",["друг","друга","друзей"]],
 ["В магазине мало …","хлеба",["хлеб","хлеба","хлебом"]],
 ["Мне нужно много …","воды",["вода","воды","воду"]],
 ["На рынке много …","бананов",["банан","бананы","бананов"]],
 ["Я живу здесь несколько …","дней",["день","дня","дней"]],
 ["Сколько … в неделе?","дней",["день","дня","дней"]],
 ["На столе несколько …","тетрадей",["тетрадь","тетради","тетрадей"]]
];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const form=(nn,n)=>{const k=kind(n);return k==="1"?nn.f[0]:k==="24"?nn.f[1]:nn.f[2]};
 const pick=(max,k,min)=>{const a=POOL[k].filter(x=>x<=max&&x>=(min||0));return a.length?pk(a):null};
 const frame=(fr,n)=>fr.replace("N",String(n));
 const why=(n,f)=>{const k=kind(n),b=n%100;
  if(b>=11&&b<=14)return Y(`${n} → ${f}: 11–14 — как 5 и больше.`,`${n} → ${f}: 11–14 — 5 va undan koʻp kabi.`,`${n} → ${f}: 11–14 are like 5 and more.`);
  if(k==="1")return Y(`${n} → ${f}: число кончается на 1.`,`${n} → ${f}: son 1 bilan tugaydi.`,`${n} → ${f}: the number ends in 1.`);
  if(k==="24")return Y(`${n} → ${f}: число кончается на 2, 3 или 4.`,`${n} → ${f}: son 2, 3 yoki 4 bilan tugaydi.`,`${n} → ${f}: the number ends in 2, 3 or 4.`);
  return Y(`${n} → ${f}: 5 и больше.`,`${n} → ${f}: 5 va undan koʻp.`,`${n} → ${f}: 5 and more.`)};
 const ask=(nn,n,ins)=>{const f=form(nn,n);const m=mk(nn.opts||nn.f,f);return {t:"choice",q:[ins||INW,frame(pk(nn.fr),n)],o:m.o,a:m.a,why:why(n,f)}};
 const classes=(max)=>["1","24","5","11"].filter(k=>POOL[k].some(x=>x<=max));
 // --- форма слова по числу: 1 · 2–4 · 5+
 B.nf=()=>{const nn=pk(NOUNS);const cl=classes(nn.max);const k=pk(cl.length>3?["1","24","5","24","5","11"]:cl.concat(["24","5"]));const n=pick(nn.max,k)||1;return ask(nn,n)};
 // --- большие числа: 21, 22, 25, 31 …; 11–14
 B.ls=()=>{const big=NOUNS.filter(x=>x.max>=22);const nn=pk(big);let n=null;for(let i=0;i<20&&n===null;i++){const k=pk(["1","24","5","11"]);n=pick(nn.max,k,k==="11"?0:21)}
  return ask(nn,n||21,INL)};
 // --- сколько лет: год · года · лет
 B.ag=()=>{let n,q;
  if(pk([0,1])){const p=pk(PP);n=p.age;q=`${p.dat} ${n} …`}
  else{const c=pk(["1","24","5","5","11"]);n=pick(40,c,c==="11"?0:2);q=`${pk(PRON)} ${n} …`}
  const w=yw(n);const m=mk(["год","года","лет"],w);return {t:"choice",q:[INA,q],o:m.o,a:m.a,why:why(n,w)}};
 // --- время: в 2 часа, в 5 часов
 B.tm=()=>{const n=pk([1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21,22,23]);const w=hw(n);const m=mk(["час","часа","часов"],w);
  return {t:"choice",q:[INT,frame(pk(TIMEFR),n)],o:m.o,a:m.a,why:why(n,w)}};
 // --- меры: килограмм, литр, бутылка, штука
 B.ms=()=>{const ms=pk(MEAS);const k=pk(["1","24","5","24","5","11"]);const n=pick(ms.max,k)||2;const f=form(ms,n);const m=mk(ms.f,f);
  return {t:"choice",q:[INW,frame(pk(ms.fr),n)],o:m.o,a:m.a,why:why(n,f)}};
 // --- много, мало, несколько, сколько
 B.mm=()=>{const x=pk(MM);const m=mk(x[2],x[1]);
  return {t:"choice",q:[INM,x[0]],o:m.o,a:m.a,why:Y(`После «много», «мало», «несколько», «сколько» — «${x[1]}».`,`«Много», «мало», «несколько», «сколько» dan keyin — «${x[1]}».`,`After «много», «мало», «несколько», «сколько» — «${x[1]}».`)}};
 // --- первый, второй, третий: по роду
 B.od=()=>{const k=pk([0,1,2]);const x=pk(ORDN);const c=ORDW[k][GI[x[1]]];const m=mk(ORDW[k],c);
  return {t:"choice",q:[INOD,`Номер ${k+1}. Это … ${x[0]}.`],o:m.o,a:m.a,why:Y(`Номер ${k+1} → ${c}: «${x[0]}» — ${x[1]==="m"?"мужской род":x[1]==="f"?"женский род":"средний род"}.`,`Raqam ${k+1} → ${c}: «${x[0]}» — ${x[1]==="m"?"erkak":x[1]==="f"?"ayol":"oʻrta"} jins.`,`Number ${k+1} → ${c}: «${x[0]}» — ${x[1]==="m"?"masculine":x[1]==="f"?"feminine":"neuter"}.`)}};
 // --- число словами: как читать
 const WN=[["тетрадь","f"],["книга","f"],["неделя","f"],["билет","m"],["урок","m"],["банан","m"],["окно","n"],["рубль","m"]];
 B.wd=()=>{const x=pk(WN);const nn=NOUNS.find(v=>v.w===x[0]);const ns=[1,2,3,4,5,8,11,12,14,21,22,23,25,31,32,35];const n=pk(ns);
  const f=form(nn,n);const ok=`${nw(n,x[1])} ${f}`;
  const wr=[];["m","f","n"].filter(g=>g!==x[1]).forEach(g=>{const s=`${nw(n,g)} ${f}`;if(s!==ok&&!wr.includes(s))wr.push(s)});
  nn.f.filter(v=>v!==f).forEach(v=>{const s=`${nw(n,x[1])} ${v}`;if(s!==ok&&!wr.includes(s))wr.push(s)});
  const bad=sh(wr).slice(0,2);const m=mk([ok,...bad],ok);
  return {t:"choice",q:[INWD,`${n} ${f}`],o:m.o,a:m.a,why:Y(`${n} → ${ok}.`,`${n} → ${ok}.`,`${n} → ${ok}.`)}};
 // --- порядок слов
 B.ord=()=>{const k=pk(["age","time","price","ever","week","kg"]);
  if(k==="age"){const n=pk([12,15,20,21,22,23,24,25,31,32,34,40,41]);const pr=pk(PRON);const w=yw(n);
   return {t:"order",q:INO,w:sh([pr,...nw(n).split(" "),w]),a:[`${pr} ${nw(n)} ${w}`],end:".",why:Y("Порядок: мне / тебе / ему / ей + число + год, года, лет.","Tartib: мне / тебе / ему / ей + son + год, года, лет.","Order: мне / тебе / ему / ей + number + год, года, лет.")}}
  if(k==="time"){const n=pk([2,3,4,5,6,7,9,10,12]);const w=hw(n);
   return {t:"order",q:INO,w:sh(["Урок","в",nw(n),w]),a:[`Урок в ${nw(n)} ${w}`,`В ${nw(n)} ${w} урок`],end:".",why:Y("Порядок: урок + в + число + час, часа, часов.","Tartib: урок + в + son + час, часа, часов.","Order: урок + в + number + час, часа, часов.")}}
  if(k==="price"){const n=pk([21,22,25,31,32,35,41,44,50,100]);const w=n===100?"рублей":(kind(n)==="1"?"рубль":kind(n)==="24"?"рубля":"рублей");
   return {t:"order",q:INO,w:sh(["Билет","стоит",...nw(n).split(" "),w]),a:[`Билет стоит ${nw(n)} ${w}`],end:".",why:Y("Порядок: билет + стоит + число + рубль, рубля, рублей.","Tartib: билет + стоит + son + рубль, рубля, рублей.","Order: билет + стоит + number + рубль, рубля, рублей.")}}
  if(k==="ever")return {t:"order",q:INO,w:sh(["В","неделе","семь","дней"]),a:["В неделе семь дней"],end:".",why:Y("Порядок: где + сколько + что.","Tartib: qayerda + nechta + nima.","Order: where + how many + what.")};
  if(k==="week")return {t:"order",q:INO,w:sh(["Нодира","в","университете","пять","дней"]),a:["Нодира в университете пять дней","Пять дней Нодира в университете"],end:".",why:Y("Порядок: кто + где + сколько дней.","Tartib: kim + qayerda + necha kun.","Order: who + where + how many days.")};
  const n=pk([2,3,4,5,10]);const kg=kind(n)==="24"?"килограмма":"килограммов";
  return {t:"order",q:INO,w:sh(["Дайте",nw(n),kg,"помидоров"]),a:[`Дайте ${nw(n)} ${kg} помидоров`],end:".",why:Y("Порядок: дайте + число + килограмм, килограмма, килограммов + помидоров.","Tartib: дайте + son + килограмм, килограмма, килограммов + помидоров.","Order: дайте + number + килограмм, килограмма, килограммов + помидоров.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["бу'тылка","шту'ка","апельси'н","помидо'р","бана'н","арбу'з","абрико'с","секу'нда","приме'рно","неде'ля","мину'та","кни'га","тетра'дь","пе'рвый","второ'й","тре'тий","ско'лько","мно'го","не'сколько","биле'т","друзе'й","рубле'й","часо'в","неде'ль","челове'к"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(701);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nf","Один, два, пять","Bir, ikki, besh","One, two, five"],["ls","21, 22, 25: последняя цифра","21, 22, 25: oxirgi raqam","21, 22, 25: the last digit"],["ag","Сколько лет?","Necha yosh?","How old?"],["tm","В два часа","Soat ikkida","At two o'clock"],["ms","Килограмм, литр, штука","Kilogramm, litr, dona","A kilogram, a litre, a piece"],["mm","Много, мало, несколько","Koʻp, kam, bir necha","Many, few, several"],["od","Первый, второй, третий","Birinchi, ikkinchi, uchinchi","First, second, third"],["wd","Число словами","Son soʻz bilan","Numbers in words"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nf",14,()=>BT_.nf());
 addN("ls",12,()=>BT_.ls());
 addN("ag",14,()=>BT_.ag());
 addN("tm",10,()=>BT_.tm());
 addN("ms",10,()=>BT_.ms());
 addN("mm",10,()=>BT_.mm());
 addN("od",9,()=>BT_.od());
 addN("wd",12,()=>BT_.wd());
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
 [()=>B.nf(),()=>B.nf(),()=>B.nf(),()=>B.ls(),()=>B.ls(),()=>B.ag(),()=>B.ag(),()=>B.tm(),()=>B.ms(),()=>B.ms(),()=>B.mm(),()=>B.od(),()=>B.wd(),()=>B.wd(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("В неделе семь дней.",0,"В тексте: «В неделе семь дней».","Matnda: «В неделе семь дней».","In the text: «В неделе семь дней».");
 tf("Нодире двадцать два года.",1,"В тексте: «Ей двадцать один год».","Matnda: «Ей двадцать один год».","In the text: «Ей двадцать один год».");
 tf("Нодира в университете семь дней в неделю.",1,"В тексте: «Нодира в университете пять дней в неделю».","Matnda: «Нодира в университете пять дней в неделю».","In the text: «Нодира в университете пять дней в неделю».");
 tf("Каждый день у Нодиры три урока.",0,"В тексте: «Каждый день у неё три урока».","Matnda: «Каждый день у неё три урока».","In the text: «Каждый день у неё три урока».");
 tf("Третий урок — в десять часов.",1,"В тексте: «Третий урок — в двенадцать часов».","Matnda: «Третий урок — в двенадцать часов».","In the text: «Третий урок — в двенадцать часов».");
 tf("В субботу Нодира идёт на рынок.",0,"В тексте: «В субботу она идёт на рынок».","Matnda: «В субботу она идёт на рынок».","In the text: «В субботу она идёт на рынок».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько лет Нодире?",["Двадцать один год.","Двадцать два года.","Двадцать лет."],0,"В тексте: «Ей двадцать один год».","Matnda: «Ей двадцать один год».","In the text: «Ей двадцать один год».");
 c("Сколько дней в неделе?",["Пять.","Шесть.","Семь."],2,"В тексте: «В неделе семь дней».","Matnda: «В неделе семь дней».","In the text: «В неделе семь дней».");
 c("Сколько уроков у Нодиры каждый день?",["Два урока.","Три урока.","Пять уроков."],1,"В тексте: «Каждый день у неё три урока».","Matnda: «Каждый день у неё три урока».","In the text: «Каждый день у неё три урока».");
 c("Когда первый урок?",["В девять часов.","В десять часов.","В двенадцать часов."],0,"В тексте: «Первый урок — в девять часов».","Matnda: «Первый урок — в девять часов».","In the text: «Первый урок — в девять часов».");
 c("Сколько часов Нодира читает после уроков?",["Один час.","Два часа.","Три часа."],1,"В тексте: «После уроков Нодира читает два часа».","Matnda: «После уроков Нодира читает два часа».","In the text: «После уроков Нодира читает два часа».");
 c("Куда Нодира идёт в субботу?",["В магазин.","На рынок.","В университет."],1,"В тексте: «В субботу она идёт на рынок».","Matnda: «В субботу она идёт на рынок».","In the text: «В субботу она идёт на рынок».");
 c("Что берёт Нодира?",["Два килограмма помидоров и пять бананов.","Пять килограммов помидоров и два банана.","Два килограмма яблок и пять бананов."],0,"В тексте: «Она берёт два килограмма помидоров и пять бананов».","Matnda: «Она берёт два килограмма помидоров и пять бананов».","In the text: «Она берёт два килограмма помидоров и пять бананов».");
 c("Сколько стоит всё?",["Сто рублей.","Сто двадцать рублей.","Сто пятьдесят рублей."],1,"В тексте: «Всего это сто двадцать рублей».","Matnda: «Всего это сто двадцать рублей».","In the text: «Всего это сто двадцать рублей».");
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
 debug:{bank,buildTRKI,resolve,STRS,nw,kind}
};
});

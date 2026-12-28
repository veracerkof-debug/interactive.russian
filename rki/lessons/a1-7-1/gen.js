/* Генераторы урока A1-7.1 «Сколько времени?»: тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Время: часы 1–12, минуты в примерах — 5, 10, 15 … 55 (всегда «минут»; формы минута/минуты — в теории и упр. 28); подлежащие и события подобраны по смыслу.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и ввод (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
const NUMW=["","час","два","три","четыре","пять","шесть","семь","восемь","девять","десять","одиннадцать","двенадцать"];
const FORMS=["час","часа","часов"];
const frm=n=>n===1?"час":n<=4?"часа":"часов";               // 1 → час; 2–4 → часа; 5–12 → часов
const hourT=n=>n===1?"час":`${NUMW[n]} ${frm(n)}`;           // «час», «три часа», «пять часов»
const MINS=[5,10,15,20,25,30,35,40,45,50,55];
const MINW={5:"пять",10:"десять",15:"пятнадцать",20:"двадцать",25:"двадцать пять",30:"тридцать",35:"тридцать пять",40:"сорок",45:"сорок пять",50:"пятьдесят",55:"пятьдесят пять"};
const dig=(h,m)=>`${h}:${m<10?"0"+m:m}`;
const EVS=["Урок","Лекция","Футбол","Экзамен","Концерт"];     // события: «начинается / заканчивается»
const EVQ={"Урок":"урок","Лекция":"лекция","Футбол":"футбол","Экзамен":"экзамен","Концерт":"концерт"};
const NOWQ=["Который час?","Сколько времени?"];
// время событий по смыслу (12-часовые часы): урок и лекция — утром и днём, футбол и концерт — после обеда, экзамен — до обеда и днём
const EVR={"Урок":[8,9,10,11,12,1,2,3],"Лекция":[8,9,10,11,12,1,2,3],"Футбол":[4,5,6,7],"Экзамен":[9,10,11,12,1,2],"Концерт":[5,6,7,8]};
const SUP=[6,7,8,9,10];                                          // ужин — вечером
const hw=n=>n===1?["час"]:[NUMW[n],frm(n)];                      // слова для порядка слов: «час» / «два часа»
const NOWK=["который час","сколько времени"];                    // два вопроса «время сейчас» — оба значат «soat necha?»
const PERS=[["Ахмад","завтракает","обедает","ужинает"],["Нодира","завтракает","обедает","ужинает"],["Мария","завтракает","обедает","ужинает"],["Кейт","завтракает","обедает","ужинает"],["Анна","завтракает","обедает","ужинает"],["Алишер","завтракает","обедает","ужинает"],["Я","завтракаю","обедаю","ужинаю"],["Мы","завтракаем","обедаем","ужинаем"]];
const MEAL=["утро","день","вечер"];
const STRS=["кото'рый","ско'лько","вре'мени","часы'","мину'та","ро'вно","ра'но","по'здно","ве'чер","но'чью","начина'ется","зака'нчивается","пора'","сейча'с","часо'в","часа'","мину'т"];
const clash=(a,b)=>NOWK.includes(P(a))&&NOWK.includes(P(b));
// неверные варианты перевода: не больше одного из двух синонимов «который час / сколько времени»
const others=(w,pool,n)=>{const out=[];for(const v of pool){if(v===w||tl(v)===tl(w)||clash(v,w)||out.some(x=>tl(x)===tl(v)||clash(x,v)))continue;out.push(v);if(out.length===n)break}return out};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const whyHr=n=>n===1?Y("1 → «час».","1 → «час» (bitta soat).","1 → «час» (one hour)."):n<=4?Y(`${n} → «часа» (2, 3, 4).`,`${n} → «часа» (2, 3, 4).`,`${n} → «часа» (2, 3, 4).`):Y(`${n} → «часов» (5–12).`,`${n} → «часов» (5–12).`,`${n} → «часов» (5–12).`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const num=()=>pk([1,2,3,4,5,6,7,8,9,10,11,12]);
 // --- час, часа или часов (выбор)
 B.hr=(n0)=>{const n=n0||num();const evs=EVS.filter(e=>EVR[e].includes(n));const ctx=evs.length?pk([0,0,1,1,1]):0;
  const m=mk(FORMS.slice(),frm(n));
  const text=ctx===0?`Сейчас ${n} … .`:`${pk(evs)} начинается в ${n} … .`;
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: час, часа yoki часов.",CH+". Choose the word: час, часа or часов.",CH+". Выберите слово: час, часа или часов."),text],o:m.o,a:m.a,ns:1,why:whyHr(n)}};
 // --- цифры → слова: часы
 B.rd=(n0)=>{const n=n0||num();let k,k2;do{k=num()}while(k===n);do{k2=num()}while(k2===n||k2===k);
  const right=hourT(n);
  const m=mk([right,hourT(k),hourT(k2)],right);
  return {t:"choice",q:[I(CH+". Raqamlarni soʻz bilan tanlang.",CH+". Choose the words for the numbers.",CH+". Выберите слова."),`${n}:00`],o:m.o,a:m.a,ns:1,why:whyHr(n)}};
 // --- цифры → слова: часы и минуты
 B.mn=(n0,m0)=>{const n=n0||num();const mi=m0||pk(MINS);const mw=MINW[mi];
  const right=`${hourT(n)} ${mw} минут`;
  let k;do{k=num()}while(k===n);let mi2;do{mi2=pk(MINS)}while(mi2===mi);
  const bad1=`${hourT(k)} ${mw} минут`;
  const bad2=`${hourT(n)} ${MINW[mi2]} минут`;
  const m=mk([right,bad1,bad2],right);
  return {t:"choice",q:[I(CH+". Raqamlarni soʻz bilan tanlang.",CH+". Choose the words for the numbers.",CH+". Выберите слова."),dig(n,mi)],o:m.o,a:m.a,ns:1,
   why:Y(`Сначала час: «${hourT(n)}»; потом минуты: «${mw} минут» (5, 10, 15 … 55 — всегда «минут»).`,`Avval soat: «${hourT(n)}»; keyin daqiqa: «${mw} минут» (5, 10, 15 … 55 — doim «минут»).`,`First the hour: «${hourT(n)}»; then the minutes: «${mw} минут» (5, 10, 15 … 55 — always «минут»).`)}};
 // --- «Сейчас» или «В»
 B.sv=(kind0)=>{const kind=kind0!==undefined?kind0:pk([0,1]);const ev=pk(EVS);const n=kind===0?num():pk(EVR[ev]);
  const q=kind===0?pk(NOWQ):`Когда начинается ${EVQ[ev]}?`;const right=kind===0?"Сейчас":"В";
  const m=mk(["Сейчас","В"],right);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: «Сейчас» yoki «В».",CH+". Choose the word: «Сейчас» or «В».",CH+". Выберите слово: «Сейчас» или «В»."),`${q} — … ${n} ${frm(n)}.`],o:m.o,a:m.a,ns:0,
   why:kind===0?Y("«Который час?» — время сейчас: «Сейчас …».","«Который час?» — hozirgi vaqt: «Сейчас …».","«Который час?» — the time now: «Сейчас …».")
    :Y("«Когда?» — время события: «В …».","«Когда?» — voqea vaqti: «В …».","«Когда?» — the time of an event: «В …».")}};
 // --- утро, день или вечер (по еде)
 B.dn=(i0)=>{const p=pk(PERS);const i=i0!==undefined?i0:pk([0,1,2]);const meal=["завтрак","обед","ужин"][i];
  const m=mk(MEAL.slice(),MEAL[i]);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang. Завтрак — утро, обед — день, ужин — вечер.",CH+". Choose the word. Завтрак — утро, обед — день, ужин — вечер.",CH+". Выберите слово. Завтрак — утро, обед — день, ужин — вечер."),`${p[0]} ${p[i+1]}. Сейчас … .`],o:m.o,a:m.a,
   why:Y(`${cap(meal)} — ${MEAL[i]}.`,`${cap(meal)} — ${MEAL[i]}.`,`${cap(meal)} — ${MEAL[i]}.`)}};
 // --- рано или поздно
 B.rp=(d0)=>{const ev=pk(EVS);const e=pk(EVR[ev]);let d=d0!==undefined?d0:pk([-2,-1,1,2]);if(e+d<1||e+d>12)d=-d;const now=e+d;
  const right=d<0?"Рано":"Поздно";const m=mk(["Рано","Поздно"],right);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: «Рано» yoki «Поздно».",CH+". Choose the word: «Рано» or «Поздно».",CH+". Выберите слово: «Рано» или «Поздно»."),`${ev} в ${e} ${frm(e)}. Сейчас ${now} ${frm(now)}. …`],o:m.o,a:m.a,
   why:d<0?Y(`Сейчас ${now}, а ${ev.toLowerCase()} в ${e}: ${now} меньше, чем ${e} — рано.`,`Hozir ${now}, ${ev.toLowerCase()} esa ${e} da: vaqt hali kelmagan — рано.`,`Now it is ${now}, but the ${ev.toLowerCase()} is at ${e}: the time has not come — рано.`)
    :Y(`Сейчас ${now}, а ${ev.toLowerCase()} в ${e}: ${now} больше, чем ${e} — поздно.`,`Hozir ${now}, ${ev.toLowerCase()} esa ${e} da: vaqt oʻtib ketgan — поздно.`,`Now it is ${now}, but the ${ev.toLowerCase()} is at ${e}: the time has passed — поздно.`)}};
 // --- начинается или заканчивается
 B.nb=(w0)=>{const ev=pk(EVS);const s=pk(EVR[ev]);const w=w0!==undefined?w0:pk([0,1]);
  const start=dig(s,0),end=dig(s%12+1,30);const now=w===0?start:end;
  const right=w===0?"начинается":"заканчивается";const m=mk(["начинается","заканчивается"],right);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang. Birinchi raqam — boshlanish, ikkinchi — tugash.",CH+". Choose the word. The first number is the start, the second is the end.",CH+". Выберите слово. Два времени: начало и конец."),`${ev}: ${start}–${end}. Сейчас ${now}. ${ev} … .`],o:m.o,a:m.a,
   why:w===0?Y(`Сейчас ${now} — это начало: «начинается».`,`Hozir ${now} — bu boshlanish: «начинается».`,`Now ${now} — this is the start: «начинается».`):Y(`Сейчас ${now} — это конец: «заканчивается».`,`Hozir ${now} — bu tugash: «заканчивается».`,`Now ${now} — this is the end: «заканчивается».`)}};
 // --- вписать слово (час / часа / часов / минут)
 B.tx=(n0)=>{const n=n0||num();const wm=pk([0,0,1]);
  if(wm===1){const mi=pk(MINS);
   return {t:"type",q:[I(VS+". Soʻzni yozing.",VS+". Type the word.",VS+". Впишите слово."),`Сейчас ${n} ${frm(n)} ${mi} … .`],a:["минут"],ns:1,why:Y(`${mi} → «минут» (5, 10, 15 … 55).`,`${mi} → «минут» (5, 10, 15 … 55).`,`${mi} → «минут» (5, 10, 15 … 55).`)}}
  const evs=EVS.filter(e=>EVR[e].includes(n));const text=(evs.length&&pk([0,1]))?`${pk(evs)} начинается в ${n} … .`:`Сейчас ${n} … .`;
  return {t:"type",q:[I(VS+". Soʻzni yozing: час, часа yoki часов.",VS+". Type the word: час, часа or часов.",VS+". Впишите слово: час, часа или часов."),text],a:[frm(n)],ns:1,why:whyHr(n)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4]);const ev=pk(EVS);const n=k===0?pk(EVR[ev]):k===4?pk(SUP):pk([2,3,4,5,6,7,8,9,10,11,12]);
  const W=hw(n),nw=W.join(" "),f="";
  if(k===0)return {t:"order",q:ordQ,w:[ev,"начинается","в",...W],a:[`${ev} начинается в ${nw}`,`${ev} в ${nw} начинается`],end:".",why:Y("Порядок: событие — глагол — «в» + время (можно и «Лекция в два часа начинается»).","Tartib: voqea — feʼl — «в» + vaqt («Лекция в два часа начинается» ham boʻladi).","Order: the event — the verb — «в» + time («Лекция в два часа начинается» is also possible).")};
  if(k===1)return {t:"order",q:ordQ,w:["Сейчас",...W],a:[`Сейчас ${nw}`],end:".",why:Y("Порядок: «Сейчас» — число — час.","Tartib: «Сейчас» — son — час.","Order: «Сейчас» — number — час.")};
  if(k===2){const mi=pk(MINS);return {t:"order",q:ordQ,w:["Сейчас",...W,...MINW[mi].split(" "),"минут"],a:[`Сейчас ${nw} ${MINW[mi]} минут`],end:".",why:Y("Порядок: «Сейчас» — часы — минуты.","Tartib: «Сейчас» — soat — daqiqa.","Order: «Сейчас» — hours — minutes.")}}
  if(k===3)return {t:"order",q:ordQ,w:["Когда","начинается",EVQ[ev]],a:[`Когда начинается ${EVQ[ev]}`,`Когда ${EVQ[ev]} начинается`],end:"?",why:Y("Вопрос: «Когда начинается …?»","Savol: «Когда начинается …?»","A question: «Когда начинается …?»")};
  return {t:"order",q:ordQ,w:["Вечером","мы","ужинаем","в",...W],a:[`Вечером мы ужинаем в ${nw}`,`Вечером в ${nw} мы ужинаем`],end:".",why:Y("Порядок: когда — кто — глагол — «в» + время (можно и «Вечером в семь часов мы ужинаем»).","Tartib: qachon — kim — feʼl — «в» + vaqt («Вечером в семь часов мы ужинаем» ham boʻladi).","Order: when — who — verb — «в» + time («Вечером в семь часов мы ужинаем» is also possible).")};};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(71);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["hr","Час, часа или часов?","Час, часа yoki часов?","Час, часа or часов?"],["rd","Цифры → слова","Raqamlar → soʻzlar","Numbers → words"],["mn","Часы и минуты","Soat va daqiqa","Hours and minutes"],["sv","Сейчас или В?","Сейчас yoki В?","Сейчас or В?"],["dn","Утро, день, вечер","Утро, день, вечер","Утро, день, вечер"],["rp","Рано или поздно?","Рано yoki поздно?","Рано or поздно?"],["nb","Начинается или заканчивается?","Начинается yoki заканчивается?","Начинается or заканчивается?"],["tx","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const oth=others(w,shT(WORDS.slice()),2);out.push({g:"tr",t:"tr",w,opts:shT([w,...oth]).map(v=>WORDS.indexOf(v))})});
 addN("hr",14,i=>BT_.hr(shT([1,2,3,4,5,6,7,8,9,10,11,12])[0]));
 addN("rd",14,i=>BT_.rd(shT([1,2,3,4,5,6,7,8,9,10,11,12])[0]));
 addN("mn",14,i=>BT_.mn());
 addN("sv",14,i=>BT_.sv(i%2));
 addN("dn",12,i=>BT_.dn(i%3));
 addN("rp",14,i=>BT_.rp());
 addN("nb",12,i=>BT_.nb(i%2));
 addN("tx",14,i=>BT_.tx());
 addN("ord",12,i=>BT_.ord(i%5));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const oth=others(w,shuffle(WORDS.slice()),2);const op=shuffle([w,...oth]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.hr(),()=>B.hr(),()=>B.rd(),()=>B.rd(),()=>B.mn(),()=>B.mn(),()=>B.sv(0),()=>B.sv(1),()=>B.dn(),()=>B.rp(),()=>B.rp(),()=>B.nb(),()=>B.tx(),()=>B.tx(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Ахмад — студент. Он живёт в Самарканде. Университет рядом, и Ахмад ходит в университет пешком. Утром, в восемь часов, он завтракает. Лекция начинается в девять часов. Днём, в час, Ахмад обедает. Вечером, в шесть часов, он гуляет в парке. Ахмад любит фотографировать.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 0, 1
 tf("Ахмад живёт в Ташкенте.",1,Y("В тексте: «Он живёт в Самарканде».","Matnda: «Он живёт в Самарканде».","In the text: «Он живёт в Самарканде»."));
 tf("Университет рядом.",0,Y("В тексте: «Университет рядом».","Matnda: «Университет рядом».","In the text: «Университет рядом»."));
 tf("Ахмад завтракает в восемь часов.",0,Y("В тексте: «Утром, в восемь часов, он завтракает».","Matnda: «Утром, в восемь часов, он завтракает».","In the text: «Утром, в восемь часов, он завтракает»."));
 tf("Лекция начинается в десять часов.",1,Y("В тексте: «Лекция начинается в девять часов».","Matnda: «Лекция начинается в девять часов».","In the text: «Лекция начинается в девять часов»."));
 tf("Ахмад обедает днём, в час.",0,Y("В тексте: «Днём, в час, Ахмад обедает».","Matnda: «Днём, в час, Ахмад обедает».","In the text: «Днём, в час, Ахмад обедает»."));
 tf("Вечером Ахмад гуляет в парке в семь часов.",1,Y("В тексте: «Вечером, в шесть часов, он гуляет в парке».","Matnda: «Вечером, в шесть часов, он гуляет в парке».","In the text: «Вечером, в шесть часов, он гуляет в парке»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где живёт Ахмад?"],["В Самарканде.","В Ташкенте.","В Лондоне."],0,W("В тексте: «Он живёт в Самарканде».","Matnda: «Он живёт в Самарканде».","In the text: «Он живёт в Самарканде»."));
 c(["Кто Ахмад?"],["Учитель.","Студент.","Врач."],1,W("В тексте: «Ахмад — студент».","Matnda: «Ахмад — студент».","In the text: «Ахмад — студент»."));
 c(["Как Ахмад ходит в университет?"],["На автобусе.","На метро.","Пешком."],2,W("В тексте: «ходит в университет пешком».","Matnda: «ходит в университет пешком».","In the text: «ходит в университет пешком»."));
 c(["Когда Ахмад завтракает?"],["В семь часов.","В восемь часов.","В девять часов."],1,W("В тексте: «Утром, в восемь часов, он завтракает».","Matnda: «Утром, в восемь часов, он завтракает».","In the text: «Утром, в восемь часов, он завтракает»."));
 c(["Когда начинается лекция?"],["В девять часов.","В восемь часов.","В десять часов."],0,W("В тексте: «Лекция начинается в девять часов».","Matnda: «Лекция начинается в девять часов».","In the text: «Лекция начинается в девять часов»."));
 c(["Когда Ахмад обедает?"],["В два часа.","В три часа.","В час."],2,W("В тексте: «Днём, в час, Ахмад обедает».","Matnda: «Днём, в час, Ахмад обедает».","In the text: «Днём, в час, Ахмад обедает»."));
 c(["Когда Ахмад гуляет в парке?"],["Вечером, в шесть часов.","Утром, в шесть часов.","Днём, в шесть часов."],0,W("В тексте: «Вечером, в шесть часов, он гуляет в парке».","Matnda: «Вечером, в шесть часов, он гуляет в парке».","In the text: «Вечером, в шесть часов, он гуляет в парке»."));
 c(["Что любит Ахмад?"],["Танцевать.","Рисовать.","Фотографировать."],2,W("В тексте: «Ахмад любит фотографировать».","Matnda: «Ахмад любит фотографировать».","In the text: «Ахмад любит фотографировать»."));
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
 debug:{bank,buildTRKI,resolve,STRS,hourT,frm,MINS,MINW}
};
});

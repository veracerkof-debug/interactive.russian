/* Генераторы урока A1-4.1: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правила: в каждом задании ровно один верный ответ; неверные варианты — неверные по предлогу или по окончанию (форма «Где?» против начальной формы и множественного числа).
   Ответ по ударению не выдаётся: варианты с ударением одинаковы во всех пунктах. Л1: рядом с заданием — русская команда (Выберите, Вставьте). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// место: [начальная форма, предлог, форма «где?», множественное число, группа]
// группа: s — школа (ученики), w — работа (взрослые), a — любой
const PL=[
 ["парк","в","парке","парки","a"],["город","в","городе","города","a"],["магазин","в","магазине","магазины","a"],["банк","в","банке","банки","w"],
 ["класс","в","классе","классы","s"],["театр","в","театре","театры","a"],["университет","в","университете","университеты","a"],["ресторан","в","ресторане","рестораны","a"],
 ["кабинет","в","кабинете","кабинеты","w"],["автобус","в","автобусе","автобусы","a"],["зоопарк","в","зоопарке","зоопарки","a"],["коридор","в","коридоре","коридоры","a"],
 ["школа","в","школе","школы","s"],["аптека","в","аптеке","аптеки","a"],["библиотека","в","библиотеке","библиотеки","a"],["больница","в","больнице","больницы","a"],
 ["комната","в","комнате","комнаты","a"],["спальня","в","спальне","спальни","a"],["квартира","в","квартире","квартиры","a"],
 ["вокзал","на","вокзале","вокзалы","a"],["стадион","на","стадионе","стадионы","a"],["балкон","на","балконе","балконы","a"],["урок","на","уроке","уроки","s"],
 ["почта","на","почте","почты","a"],["кухня","на","кухне","кухни","a"],["остановка","на","остановке","остановки","a"],["улица","на","улице","улицы","a"],["работа","на","работе","работы","w"]
];
// места, где «в» / «на» не имеют второго смысла: подходят для выбора «в или на?»
const VNX=["автобус","квартира","банк","работа"];
const PLV=PL.filter(p=>VNX.indexOf(p[0])<0);
// люди: школьники (s), взрослые (w), остальные — любые
const KID=["Анна","Алишер","Нодира","Кейт","брат","сестра"],ADULT=["Ахмад","Мария","Кейт","Нодира","мама","папа"],ANY=["Анна","Ахмад","Нодира","Алишер","Мария","Кейт","мама","папа","брат","сестра","бабушка","дедушка"];
const peopleFor=g=>g==="s"?KID:g==="w"?ADULT:ANY;
// вещь: [вещь, предлог, начальная форма места, форма «где?», множественное число]
const OB=[
 ["книга","на","стол","столе","столы"],["тетрадь","в","сумка","сумке","сумки"],["телефон","на","стол","столе","столы"],["картина","на","стена","стене","стены"],
 ["молоко","в","холодильник","холодильнике","холодильники"],["чай","на","стол","столе","столы"],["ручка","в","сумка","сумке","сумки"],["кошка","на","диван","диване","диваны"],
 ["кошка","на","окно","окне","окна"],["цветок","на","окно","окне","окна"],["журнал","на","кресло","кресле","кресла"],["птица","на","дерево","дереве","деревья"],
 ["лампа","на","стол","столе","столы"],["газета","на","стул","стуле","стулья"],["альбом","на","полка","полке","полки"],["фото","на","стена","стене","стены"],
 ["ключ","в","сумка","сумке","сумки"],["рыба","в","холодильник","холодильнике","холодильники"],["суп","в","холодильник","холодильнике","холодильники"],["хлеб","на","стол","столе","столы"],
 ["книга","на","полка","полке","полки"],["яблоко","на","стол","столе","столы"]
];
// глаголы для заданий на порядок слов: глагол → подходящие места
const VB={"работает":["аптека","магазин","библиотека","больница","почта","университет","ресторан","театр","школа","вокзал","стадион"],"отдыхает":["парк","кухня","спальня","балкон","комната"],"читает":["библиотека","кухня","комната","спальня","парк"],"играет":["парк","стадион","комната","спальня","коридор"]};
// пары «на», которые нужно запомнить
const PAIRS=["почта","вокзал","кухня","улица","урок","работа","остановка","стадион"];
// ударение слов урока (для задания «Где ударение»)
const STRW={почта:"по'чта",аптека:"апте'ка",вокзал:"вокза'л",остановка:"остано'вка",библиотека:"библиоте'ка",театр:"теа'тр",стадион:"стадио'н",работа:"рабо'та",спальня:"спа'льня",коридор:"коридо'р",балкон:"балко'н",стена:"стена'",кабинет:"кабине'т"};
const STRESSW=Object.keys(STRW);
// буквы для пропусков: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"почта":[1],"аптека":[2,3,4],"вокзал":[1,3,4],"остановка":[1,2,3,4,5,6,7],"библиотека":[1,2,3,4,5,6,7,8],"коридор":[1,2,3,4,5],"балкон":[1,2,4],"спальня":[1,2,3,4,5],"стадион":[1,2,3,4],"театр":[1,2,3],"кабинет":[1,3,4,5]};
const TYPEW=["почта","аптека","вокзал","остановка","библиотека","театр","стадион","спальня","коридор","балкон","кабинет"];
// почему так: правило окончания
const endWhy=nom=>{const c=nom.slice(-1);
 if(c==="а"||c==="я")return Y("-а / -я → -е.","-а / -я → -е.","-а / -я → -е.");
 if(c==="о")return Y("-о → -е.","-о → -е.","-о → -е.");
 return Y("в конце согласная: добавить -е.","oxirida undosh: -е qoʻshiladi.","a consonant at the end: add -е.")};
const whyForm=(nom,form)=>{const e=endWhy(nom);return Y(`«${nom}» → ${form}: ${e.ru}`,`«${nom}» → ${form}: ${e.uz}`,`«${nom}» → ${form}: ${e.en}`)};
const CH=I("Выберите — toʻgʻri soʻzni tanlang.","Выберите — choose the right word.","Выберите нужное слово.");
const CHP=I("Выберите — toʻgʻri javobni tanlang.","Выберите — choose the right answer.","Выберите правильный ответ.");
const CHQ=I("Выберите — qaysi savol mos keladi?","Выберите — which question fits?","Выберите подходящий вопрос.");
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // человек и место
 const who=g=>pk(peopleFor(g));
 // --- форма «Где?»: человек + место, предлог дан; варианты: начальная форма, «где?», множественное число
 B.form=(p0)=>{const p=p0||pk(PL);const x=who(p[4]);const m=mk([p[0],p[2],p[3]],p[2]);
  return {t:"choice",q:[CH,`${Cap(x)} ${p[1]} ___.`],o:m.o,a:m.a,why:whyForm(p[0],p[2])}};
 // --- форма «Где?»: вещь и место
 B.obj=(o0)=>{const o=o0||pk(OB);const m=mk([o[2],o[3],o[4]],o[3]);
  return {t:"choice",q:[CH,`${Cap(o[0])} ${o[1]} ___.`],o:m.o,a:m.a,why:whyForm(o[2],o[3])}};
 // --- «в» или «на»: фраза целиком (верная; неверный предлог; верный предлог + множественное число)
 const wrongP=p=>p==="в"?"на":"в";
 B.vn=(p0,neg)=>{const p=p0||pk(PLV);const x=who(p[4]);
  const right=`${p[1]} ${p[2]}`,w1=`${wrongP(p[1])} ${p[2]}`,w2=`${p[1]} ${p[3]}`;
  const m=mk([right,w1,w2],right);
  const pair=PAIRS.indexOf(p[0])>=0;
  const why=pair?Y(`«${right}» — пара, её нужно запомнить.`,`«${right}» — juftlik, uni yodlash kerak.`,`«${right}» is a pair, you must remember it.`):
   Y(`«${right}»: ${p[1]==="в"?"внутри — «в»":"на поверхности, на открытом месте или в деле — «на»"}.`,`«${right}»: ${p[1]==="в"?"ichida — «в»":"sirt ustida, ochiq joyda yoki faoliyatda — «на»"}.`,`«${right}»: ${p[1]==="в"?"inside — «в»":"on a surface, in an open place or in an activity — «на»"}.`);
  if(neg){
   const q2=pk(PLV.filter(z=>z[0]!==p[0]&&(z[4]===p[4]||z[4]==="a")));
   const r2=`${p[1]} ${p[2]}`;const m2=mk([r2,`${wrongP(p[1])} ${p[2]}`,`${p[1]} ${p[3]}`],r2);
   return {t:"choice",q:[CH,`${Cap(x)} не ${q2[1]} ${q2[2]}, а ___.`],o:m2.o,a:m2.a,why};
  }
  return {t:"choice",q:[CH,`Где ${x}? — ${Cap(x)} ___.`],o:m.o,a:m.a,why}};
 // --- вставить форму «Где?» (ввод)
 B.typ_=(k)=>{const useObj=k===undefined?pk([0,1]):k%2;
  if(useObj){const o=pk(OB);return {t:"type",q:[I("Вставьте — soʻzni «Qayerda?» shaklida yozing:","Вставьте — write the word in the «Where?» form:","Вставьте слово в форме «Где?»:"),`${Cap(o[0])} ${o[1]} ___ (${o[2]}).`],a:[o[3]],ns:1,why:whyForm(o[2],o[3])}}
  const p=pk(PL),x=who(p[4]);const h=idxW(p[0]);
  return Object.assign({t:"type",q:[I("Вставьте — soʻzni «Qayerda?» shaklida yozing:","Вставьте — write the word in the «Where?» form:","Вставьте слово в форме «Где?»:"),`${Cap(x)} ${p[1]} ___ (${p[0]}).`],a:[p[2]],ns:1,why:whyForm(p[0],p[2])},h>=0?{hi:h}:{})};
 // --- вопрос к ответу
 B.qw=()=>{const useObj=pk([0,0,1]);let x,sent;
  if(useObj){const o=pk(OB);x=o[0];sent=`${Cap(o[0])} ${o[1]} ${o[3]}.`}
  else{const p=pk(PL);x=who(p[4]);sent=`${Cap(x)} ${p[1]} ${p[2]}.`}
  const right=`Где ${x}?`;const m=mk([right,useObj?`Что ${x}?`:`Кто ${x}?`,`Откуда ${x}?`],right);
  return {t:"choice",q:[CHQ,sent],o:m.o,a:m.a,why:Y(`«${sent.replace(/\.$/,"")}» — это место: «Где ${x}?».`,`«${sent.replace(/\.$/,"")}» — bu joy: «Где ${x}?».`,`«${sent.replace(/\.$/,"")}» is a place: «Где ${x}?».`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(i)=>{const k=i===undefined?pk([0,1,2]):i%3;const p=pk(PLV);const x=who(p[4]);const X=Cap(x);
  if(k===0)return ord([X,p[1],p[2]],[`${X} ${p[1]} ${p[2]}`,`${p[1]} ${p[2]} ${X}`],".",Y("Порядок: кто — «в / на» — слово с -е.","Tartib: kim — «в / на» — -е bilan tugagan soʻz.","Order: who — «в / на» — the word with -е."));
  if(k===1){const v=pk(Object.keys(VB));const pp=PL.filter(z=>VB[v].indexOf(z[0])>=0);const q=pk(pp);const X1=Cap(v==="работает"?pk(ADULT):v==="играет"?pk(["Алишер","брат","сестра","Анна"]):pk(ANY));
   const ph=`${q[1]} ${q[2]}`;
   return ord([X1,v,ph],[`${X1} ${v} ${ph}`,`${ph} ${v} ${X1}`,`${X1} ${ph} ${v}`],".",Y("Порядок: кто — глагол — где.","Tartib: kim — feʼl — qayerda.","Order: who — verb — where."))}
  const o=pk(OB);return ord([Cap(o[0]),o[1],o[3]],[`${Cap(o[0])} ${o[1]} ${o[3]}`,`${o[1]} ${o[3]} ${Cap(o[0])}`],".",Y("Порядок: вещь — «в / на» — слово с -е.","Tartib: narsa — «в / на» — -е bilan tugagan soʻz.","Order: thing — «в / на» — the word with -е."))};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);
  const hx=idxW(x);
  return Object.assign({t:"type",q:[I("Вставьте — harf qoʻying:","Вставьте — insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,why:Y(ac(STRW[x]||x)+".")},hx>=0?{hi:hx}:{});};
 B.stress=(x)=>{x=x||pk(STRESSW);const st=STRW[x];const at=st.indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 B.typ=()=>{const x=pk(TYPEW);return {t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(STRW[x]||x)+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const WT=WORDS.filter(w=>!/^в \//.test(w[0]));   // слова для перевода: без «в / на» (у него два значения)
const R=E.rng(41);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["form","Где человек?","Odam qayerda?","Where is the person?"],["obj","Где вещь?","Narsa qayerda?","Where is the thing?"],["vn","В или на?","В yoki на?","В or на?"],["typ","Вставьте слово","Soʻzni qoʻying","Insert the word"],["qw","Вопрос к ответу","Javobga savol","A question for the answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<800){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WT).forEach((w,i)=>{const others=shT(WT.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);others.splice(i%3,0,w);out.push({g:"tr",t:"tr",w,opts:others.map(v=>WORDS.indexOf(v))})});
 // 2. человек + место (14): разные места, предлоги в обеих группах
 {const pool=shT(PL).slice(0,14);pool.forEach(p=>out.push(Object.assign({g:"form"},BT_.form(p))))}
 // 3. вещь + место (14)
 {const pool=shT(OB).slice(0,14);pool.forEach(o=>out.push(Object.assign({g:"obj"},BT_.obj(o))))}
 // 4. «в» или «на» (14; три задания с «не … , а …»)
 {const pool=shT(PLV).slice(0,14);pool.forEach((p,i)=>out.push(Object.assign({g:"vn"},BT_.vn(p,i%5===4))))}
 // 5. ввод формы (14)
 addN("typ",14,i=>BT_.typ_(i));
 // 6. вопрос к ответу (13)
 addN("qw",13,()=>BT_.qw());
 // 7. порядок слов (13)
 addN("ord",13,i=>BT_.ord(i));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WT);const others=sample(WT.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.form(),()=>B.form(),()=>B.form(),()=>B.obj(),()=>B.obj(),()=>B.vn(),()=>B.vn(),()=>B.vn(undefined,1),()=>B.typ_(0),()=>B.typ_(1),()=>B.qw(),()=>B.qw(),()=>B.ord(rnd([0,2])),()=>B.ord(1)].forEach(add);
 add(()=>rnd([0,1])?B.blank():B.stress());
 add(()=>B.typ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Утром я в университете. Днём я в библиотеке. Там я читаю книги. Вечером я на вокзале. Там работает мой дядя. Мама работает в аптеке. Папа работает на почте. Дома мы отдыхаем на кухне.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира студентка.",0,Y("В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка»."));
 tf("Утром Нодира в университете.",0,Y("В тексте: «Утром я в университете».","Matnda: «Утром я в университете».","In the text: «Утром я в университете»."));
 tf("Днём Нодира на вокзале.",1,Y("В тексте: «Днём я в библиотеке». На вокзале — вечером.","Matnda: «Днём я в библиотеке». Vokzalda — kechqurun.","In the text: «Днём я в библиотеке». She is at the station in the evening."));
 tf("Мама работает в аптеке.",0,Y("В тексте: «Мама работает в аптеке».","Matnda: «Мама работает в аптеке».","In the text: «Мама работает в аптеке»."));
 tf("Папа работает в аптеке.",1,Y("В тексте: «Папа работает на почте». В аптеке работает мама.","Matnda: «Папа работает на почте». Dorixonada ona ishlaydi.","In the text: «Папа работает на почте». It is mum who works at the pharmacy."));
 tf("Дома они отдыхают на балконе.",1,Y("В тексте: «Дома мы отдыхаем на кухне».","Matnda: «Дома мы отдыхаем на кухне».","In the text: «Дома мы отдыхаем на кухне»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Где Нодира днём?"],["в университете","в библиотеке","на почте"],1,Y("«Днём я в библиотеке».","«Днём я в библиотеке».","«Днём я в библиотеке»."));
 c(["Что Нодира делает в библиотеке?"],["Она читает книги.","Она работает.","Она отдыхает."],0,Y("«Там я читаю книги».","«Там я читаю книги».","«Там я читаю книги»."));
 c(["Кто работает на вокзале?"],["папа","мама","дядя"],2,Y("«Там работает мой дядя».","«Там работает мой дядя».","«Там работает мой дядя»."));
 c(["Где работает мама?"],["в школе","в аптеке","на почте"],1,Y("«Мама работает в аптеке».","«Мама работает в аптеке».","«Мама работает в аптеке»."));
 c(["Где работает папа?"],["на вокзале","в аптеке","на почте"],2,Y("«Папа работает на почте».","«Папа работает на почте».","«Папа работает на почте»."));
 c(["Где Нодира вечером?"],["на вокзале","в университете","в библиотеке"],0,Y("«Вечером я на вокзале».","«Вечером я на вокзале».","«Вечером я на вокзале»."));
 c(["Где Нодира утром?"],["в библиотеке","в университете","на вокзале"],1,Y("«Утром я в университете».","«Утром я в университете».","«Утром я в университете»."));
 c(["Где они отдыхают?"],["в спальне","на балконе","на кухне"],2,Y("«Дома мы отдыхаем на кухне».","«Дома мы отдыхаем на кухне».","«Дома мы отдыхаем на кухне»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`Выберите — «${ac(q.w[0])}» nimani anglatadi?`,`Выберите — what does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`Выберите — «${ac(q.tw[0])}» nimani anglatadi?`,`Выберите — what does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,PL,OB,PLV,buildTRKI,resolve,STRW,TYPEW,TRKI_TXT}
};
});

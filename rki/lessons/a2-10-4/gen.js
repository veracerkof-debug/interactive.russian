/* Генераторы урока A2-10.4 «Должен, рад, нужен: описание людей» (итог модуля A2-10 «Какой? Лучше?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и готовых моделей 10.1–10.3.
   Правило: в каждом задании ровно один верный ответ. Краткие формы (должен, рад, готов, согласен) — только по подлежащему: он — должен, она — должна, они — должны; «нужен» — по слову, которое нужно (словарь — нужен, ручка — нужна, молоко — нужно, ручки — нужны). Прилагательные — по существительному (род и число). Антонимы: в вариантах нет других антонимов к слову. Итог модуля: «дешевле» — по цифрам, «самый» и «такой же» — по роду, «в новом доме» — по предлогу и существительному. Слово «низкий» про человека в заданиях не берётся (о человеке — «невысокий»); цена — «дешевле / дороже» по цифрам (из 10.2).
   Сцены — по базе героев: Нодира 21 (Самарканд), Алишер 12 (Самарканд), Анна 15 (Ташкент), Кейт 24 (Ташкент), Реза 34 (Ташкент), Ахмад 22 (Самарканд); школьники — только школа, дом; в университет идут Нодира и Ахмад; на работу — Реза и Кейт. Новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Вы'берите фо'рму. Смотри'те, кто э'то.","Shaklni tanlang. Kim ekaniga qarang.","Choose the form. Look at who it is.");
const INNZ=IN("Вы'берите фо'рму. Смотри'те на сло'во по'сле про'пуска.","Shaklni tanlang. Boʻsh joydan keyingi soʻzga qarang.","Choose the form. Look at the word after the gap.");
const INAD=IN("Вы'берите фо'рму. Смотри'те на существи'тельное.","Shaklni tanlang. Otga qarang.","Choose the form. Look at the noun.");
const INSY=IN("Скажи'те наоборо'т.","Teskarisini ayting.","Say the opposite.");
const INQS=IN("Вы'берите вопро'с к сло'ву в «…».","«…» ichidagi soʻzga savolni tanlang.","Choose the question for the word in «…».");
const INMD=IN("Вы'берите сло'во. Смотри'те на слова' ря'дом.","Soʻzni tanlang. Yaqin soʻzlarga qarang.","Choose the word. Look at the words nearby.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// люди: n — подлежащее, g — род (m / f / p — несколько человек)
const PS=[
 {n:"Нодира",g:"f"},{n:"Алишер",g:"m"},{n:"Анна",g:"f"},{n:"Реза",g:"m"},{n:"Ахмад",g:"m"},{n:"Кейт",g:"f"},
 {n:"Нодира и Алишер",g:"p"},{n:"Реза и Кейт",g:"p"},{n:"Анна и Нодира",g:"p"},{n:"Мы",g:"p"},{n:"Они",g:"p"}
];
// краткие формы
const SF={
 dolzhen:{m:"должен",f:"должна",p:"должны"},
 rad:{m:"рад",f:"рада",p:"рады"},
 gotov:{m:"готов",f:"готова",p:"готовы"},
 soglasen:{m:"согласен",f:"согласна",p:"согласны"}
};
// что делать: inf — инфинитив, who — кто может (по базе героев)
const TASKS={
 dolzhen:[
  {inf:"идти в школу",who:["Алишер","Анна","Мы","Они"]},
  {inf:"идти в университет",who:["Нодира","Ахмад","Мы","Они"]},
  {inf:"быть на работе",who:["Реза","Кейт","Реза и Кейт","Мы","Они"]},
  {inf:"идти домой",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]},
  {inf:"позвонить маме",who:["Нодира","Алишер","Анна","Ахмад","Нодира и Алишер","Анна и Нодира","Мы","Они"]}
 ],
 gotov:[
  {inf:"идти в школу",who:["Алишер","Анна","Мы","Они"]},
  {inf:"идти в университет",who:["Нодира","Ахмад","Мы","Они"]},
  {inf:"идти домой",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]},
  {inf:"помочь",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]}
 ],
 soglasen:[
  {inf:"помочь",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]},
  {inf:"идти домой",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]},
  {inf:"",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]}
 ],
 rad:[
  {inf:"помочь",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]},
  {inf:"видеть друга",who:["Нодира","Алишер","Анна","Реза","Ахмад","Кейт","Нодира и Алишер","Реза и Кейт","Анна и Нодира","Мы","Они"]}
 ]
};
// нужен: кому и что
const DAT=["Мне","Тебе","Ему","Ей","Нам","Вам","Им","Нодире","Алишеру","Анне","Резе","Ахмаду"];
const NEED=[
 {w:"словарь",g:"m"},{w:"ручка",g:"f"},{w:"тетрадь",g:"f"},{w:"куртка",g:"f"},{w:"сумка",g:"f"},
 {w:"молоко",g:"n"},{w:"письмо",g:"n"},{w:"тетради",g:"p"},{w:"ручки",g:"p"},{w:"книги",g:"p"}
];
const NZ={m:"нужен",f:"нужна",n:"нужно",p:"нужны"};
// прилагательные: m, f, n, p
const AD={
 high:{m:"высокий",f:"высокая",n:"высокое",p:"высокие"},
 low:{m:"низкий",f:"низкая",n:"низкое",p:"низкие"},
 nhigh:{m:"невысокий",f:"невысокая",n:"невысокое",p:"невысокие"},
 young:{m:"молодой",f:"молодая",n:"молодое",p:"молодые"},
 old:{m:"старый",f:"старая",n:"старое",p:"старые"},
 pretty:{m:"красивый",f:"красивая",n:"красивое",p:"красивые"},
 kind:{m:"добрый",f:"добрая",n:"доброе",p:"добрые"},
 clever:{m:"умный",f:"умная",n:"умное",p:"умные"},
 merry:{m:"весёлый",f:"весёлая",n:"весёлое",p:"весёлые"},
 calm:{m:"спокойный",f:"спокойная",n:"спокойное",p:"спокойные"},
 attent:{m:"внимательный",f:"внимательная",n:"внимательное",p:"внимательные"},
 strict:{m:"строгий",f:"строгая",n:"строгое",p:"строгие"},
 polite:{m:"вежливый",f:"вежливая",n:"вежливое",p:"вежливые"},
 dark:{m:"тёмный",f:"тёмная",n:"тёмное",p:"тёмные"},
 light:{m:"светлый",f:"светлая",n:"светлое",p:"светлые"},
 longA:{m:"длинный",f:"длинная",n:"длинное",p:"длинные"},
 shortA:{m:"короткий",f:"короткая",n:"короткое",p:"короткие"},
 big:{m:"большой",f:"большая",n:"большое",p:"большие"},
 small:{m:"маленький",f:"маленькая",n:"маленькое",p:"маленькие"},
 newA:{m:"новый",f:"новая",n:"новое",p:"новые"},
 warm:{m:"тёплый",f:"тёплая",n:"тёплое",p:"тёплые"},
 quiet:{m:"тихий",f:"тихая",n:"тихое",p:"тихие"},
 noisy:{m:"шумный",f:"шумная",n:"шумное",p:"шумные"}
};
// существительные для «какой?»: p — это люди (человеческие свойства), t — вещи
const NP=[
 {w:"друг",g:"m",ad:["high","young","pretty","kind","clever","merry","calm","polite","strict","attent"]},
 {w:"человек",g:"m",ad:["young","pretty","kind","clever","merry","calm","polite","strict","attent"]},
 {w:"продавец",g:"m",ad:["high","young","kind","polite","strict","attent"]},
 {w:"мужчина",g:"m",ad:["high","young","pretty","kind","clever","merry","calm","polite","strict"]},
 {w:"учитель",g:"m",ad:["young","kind","clever","merry","calm","polite","strict","attent"]},
 {w:"подруга",g:"f",ad:["high","young","pretty","kind","clever","merry","calm","polite","strict","attent"]},
 {w:"девушка",g:"f",ad:["high","young","pretty","kind","clever","merry","calm","polite","strict","attent"]},
 {w:"женщина",g:"f",ad:["high","young","pretty","kind","clever","merry","calm","polite","strict"]},
 {w:"мама",g:"f",ad:["young","pretty","kind","clever","merry","calm","strict","attent"]},
 {w:"дети",g:"p",ad:["merry","clever","kind","polite","quiet","noisy"]},
 {w:"люди",g:"p",ad:["young","pretty","kind","clever","merry","calm","polite"]},
 {w:"друзья",g:"p",ad:["high","young","kind","clever","merry","polite"]},
 {w:"дом",g:"m",ad:["high","low","pretty","big","small","newA","old"]},
 {w:"стол",g:"m",ad:["low","big","small","newA","old"]},
 {w:"окно",g:"n",ad:["big","small","newA","low","high"]},
 {w:"платье",g:"n",ad:["pretty","newA","warm"]},
 {w:"комната",g:"f",ad:["big","small","newA","pretty","warm"]},
 {w:"куртка",g:"f",ad:["big","small","newA","pretty","warm"]}
];
// волосы и глаза: всегда «они»
const HE=[
 {fr:"У неё",w:"волосы",ad:["dark","light","longA","shortA","pretty"]},
 {fr:"У него",w:"волосы",ad:["dark","light","longA","shortA"]},
 {fr:"У неё",w:"глаза",ad:["kind","pretty","big","clever"]},
 {fr:"У него",w:"глаза",ad:["kind","big","clever"]}
];
const GEN=["m","f","p"];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- краткая форма по подлежащему
 B.fm=()=>{
  const kind=pk(["dolzhen","rad","gotov","soglasen"]);
  const tk=pk(TASKS[kind]);
  const s=pk(PS.filter(z=>tk.who.includes(z.n)));
  const forms=SF[kind];const right=forms[s.g];
  const q=tk.inf?`${s.n} … ${tk.inf}.`:`${s.n} ….`;
  const wh=s.g==="p"?"они":s.g==="f"?"она":"он";
  const m=mk([forms.m,forms.f,forms.p],right);
  return {t:"choice",q:[INFM,q],o:m.o,a:m.a,
   why:Y(`«${s.n}» — ${wh}: ${right}.`,`«${s.n}» — ${s.g==="p"?"koʻpchilik":s.g==="f"?"ayol":"erkak"} («${wh}»): ${right}.`,`«${s.n}» — ${s.g==="p"?"several people":s.g==="f"?"a woman":"a man"} («${wh}»): ${right}.`)};
 };
 // --- нужен, нужна, нужно, нужны
 B.nz=()=>{
  const d=pk(DAT),n=pk(NEED);
  const right=NZ[n.g];
  const others=sh(["m","f","n","p"].filter(x=>x!==n.g)).slice(0,2).map(x=>NZ[x]);
  const m=mk([right,...others],right);
  const wh=n.g==="m"?"он":n.g==="f"?"она":n.g==="n"?"оно":"они";
  return {t:"choice",q:[INNZ,`${d} … ${n.w}.`],o:m.o,a:m.a,
   why:Y(`«${n.w}» — ${wh}: ${right}.`,`«${n.w}» — ${n.g==="m"?"erkak":n.g==="f"?"ayol":n.g==="n"?"oʻrta":"koʻplik"} («${wh}»): ${right}.`,`«${n.w}» is «${wh}»: ${right}.`)};
 };
 // --- какой? по существительному
 B.ad=()=>{
  const k0=pk(["np","np","np","he"]);
  if(k0==="he"){
   const h=pk(HE);const key=pk(h.ad);const f=AD[key];
   const right=f.p;const m=mk([f.m,f.f,f.p],right);
   return {t:"choice",q:[INAD,`${h.fr} … ${h.w}.`],o:m.o,a:m.a,
    why:Y(`«${h.w}» — они: ${right}.`,`«${h.w}» — koʻpchilik («они»): ${right}.`,`«${h.w}» is plural («они»): ${right}.`)};
  }
  const n=pk(NP);const key=pk(n.ad);const f=AD[key];
  const right=f[n.g];
  const others=sh(["m","f","p"].filter(x=>x!==n.g)).slice(0,2).map(x=>f[x]);
  const m=mk([right,...others],right);
  const wh=n.g==="m"?"он":n.g==="f"?"она":n.g==="n"?"оно":"они";
  return {t:"choice",q:[INAD,`Это … ${n.w}.`],o:m.o,a:m.a,
   why:Y(`«${n.w}» — ${wh}: ${right}.`,`«${n.w}» — ${n.g==="m"?"erkak":n.g==="f"?"ayol":n.g==="n"?"oʻrta":"koʻplik"} («${wh}»): ${right}.`,`«${n.w}» is «${wh}»: ${right}.`)};
 };
 // --- наоборот
 const PAIRS=[["high","nhigh"],["young","old"],["light","dark"],["longA","shortA"],["big","small"],["quiet","noisy"]];
 const POOL=["pretty","kind","clever","merry","polite","strict","calm","attent"];
 B.sy=()=>{
  const pr=pk(PAIRS);const dir=pk([0,1]);const g=pk(GEN);
  const a=AD[pr[dir]],b=AD[pr[1-dir]];
  const others=sh(POOL).slice(0,2).map(x=>AD[x][g]);
  const m=mk([b[g],...others],b[g]);
  return {t:"choice",q:[INSY,`«${a[g]}»`],o:m.o,a:m.a,
   why:Y(`«${a[g]}» — «${b[g]}».`,`«${a[g]}» — «${b[g]}».`,`«${a[g]}» — «${b[g]}».`)};
 };
 // --- вопрос к слову
 const QS=[
  ["Нодира «спокойная».","какая?"],["Реза «вежливый».","какой?"],["Елена «строгая».","какая?"],["Алишер «шумный».","какой?"],
  ["У Анны «светлые» волосы.","какие?"],["У Нодиры «длинные» волосы.","какие?"],["У него «добрые» глаза.","какие?"],["У неё «добрые» глаза.","какие?"],
  ["Это «новая» куртка.","какая?"],["Это «новое» платье.","какое?"],["Это «высокий» дом.","какой?"],["Это «низкий» стол.","какой?"],
  ["Продавец «высокий».","какой?"],["Моя подруга «умная».","какая?"],["Мой друг «добрый».","какой?"],["Дети «весёлые».","какие?"],
  ["Нодира «студентка».","кто?"],["Реза «переводчик».","кто?"],["Алишер «школьник».","кто?"],["Елена «врач».","кто?"],
  ["Это «куртка».","что?"],["Это «тетрадь».","что?"]
 ];
 B.qs=()=>{
  const x=pk(QS);const ans=x[1];
  let opts;
  if(ans==="кто?")opts=["кто?","что?","какой?"];
  else if(ans==="что?")opts=["что?","кто?","какая?"];
  else opts=sh(["какой?","какая?","какое?","какие?"].filter(z=>z!==ans)).slice(0,2).concat([ans]);
  const m=mk(opts,ans);
  return {t:"choice",q:[INQS,x[0]],o:m.o,a:m.a,why:Y(`${x[0]} — ${ans}`,`${x[0]} — ${ans}`,`${x[0]} — ${ans}`)};
 };
 // --- порядок слов
 B.ord=()=>{
  const k0=pk(["adj","hair","dolzhen","nuzh"]);
  if(k0==="adj"){
   const s=pk([["Он","m"],["Она","f"],["Они","p"]]);const ks=sh(["high","kind","clever","merry","calm","polite"]).slice(0,2);
   const w1=AD[ks[0]][s[1]],w2=AD[ks[1]][s[1]];
   return {t:"order",q:INO,w:sh([s[0],w1,"и",w2]),a:[`${s[0]} ${w1} и ${w2}`,`${s[0]} ${w2} и ${w1}`],end:".",why:Y("Кто — какой и какой.","Kim — qanday va qanday.","Who — what and what.")};
  }
  if(k0==="hair"){
   const h=pk([["У неё","волосы"],["У него","волосы"]]);const key=pk(["dark","light","longA","shortA"]);
   const w=AD[key].p;
   return {t:"order",q:INO,w:sh([h[0],w,h[1]]),a:[`${h[0]} ${w} ${h[1]}`,`${h[1]} ${h[0].toLowerCase()} ${w}`],end:".",why:Y("«У неё» — какие — волосы.","«У неё» — qanday — soch.","«У неё» — what kind — hair.")};
  }
  if(k0==="dolzhen"){
   const s=pk([["Алишер","m","идти","в школу"],["Анна","f","идти","в школу"],["Нодира","f","идти","в университет"],["Реза","m","быть","на работе"]]);
   const f=SF.dolzhen[s[1]];
   return {t:"order",q:INO,w:sh([s[0],f,s[2],s[3]]),a:[`${s[0]} ${f} ${s[2]} ${s[3]}`],end:".",why:Y("Кто — должен — что делать.","Kim — должен — nima qilish.","Who — must — what to do.")};
  }
  const d=pk(DAT.slice(0,7));const n=pk(NEED.slice(0,4));
  return {t:"order",q:INO,w:sh([d,NZ[n.g],n.w]),a:[`${d} ${NZ[n.g]} ${n.w}`,`${n.w} ${d.toLowerCase()} ${NZ[n.g]}`],end:".",why:Y("Кому — нужна — что.","Kimga — нужна — nima.","To whom — needed — what.")};
 };
 // --- итог модуля
 const PRICE=[["100 000","200 000"],["50 000","100 000"],["200 000","300 000"],["100 000","300 000"]];
 const SAM=[
  {n:"куртка",a:"красивая",g:"f"},{n:"дом",a:"высокий",g:"m"},{n:"платье",a:"тёплое",g:"n"},{n:"сумки",a:"красивые",g:"p"},
  {n:"комната",a:"большая",g:"f"},{n:"стол",a:"низкий",g:"m"},{n:"школа",a:"новая",g:"f"},{n:"окно",a:"большое",g:"n"}
 ];
 const SAMF={m:"самый",f:"самая",n:"самое",p:"самые"};
 const TAK=[
  {n:"куртка",g:"f",c:"красная"},{n:"сумка",g:"f",c:"синяя"},{n:"платье",g:"n",c:"красное"},{n:"телефон",g:"m",c:"новый"},{n:"ручки",g:"p",c:"красные"}
 ];
 const TAKF={m:"такой",f:"такая",n:"такое",p:"такие"};
 const PREP=[
  {q:"Я живу в … доме.",r:"новом",w:["новый","новая"]},
  {q:"Мы сейчас в … комнате.",r:"большой",w:["большая","большое"]},
  {q:"Алишер говорит о … друге.",r:"хорошем",w:["хороший","хорошая"]},
  {q:"Нодира говорит о … подруге.",r:"хорошей",w:["хороший","хорошая"]},
  {q:"Реза живёт в … доме.",r:"высоком",w:["высокий","высокая"]},
  {q:"Анна сейчас в … комнате.",r:"маленькой",w:["маленькая","маленькое"]}
 ];
 B.md=()=>{
  const k0=pk(["price","sam","tak","prep"]);
  if(k0==="price"){
   const pr=pk(PRICE);const o=pk([{n:"куртка",c1:"синяя",c2:"красная"},{n:"сумка",c1:"синяя",c2:"красная"}]);
   const cheapFirst=pk([0,1]);const cc=cheapFirst?o.c1:o.c2,dc=cheapFirst?o.c2:o.c1;
   const ord=pk([0,1]);const subjCheap=pk([0,1]);   // подлежащее — дешёвая или дорогая вещь: верный ответ то «дешевле», то «дороже»
   const sCheap=`${cap(cc)} ${o.n} стоит ${pr[0]} сум.`,sDear=`${cap(dc)} ${o.n} стоит ${pr[1]} сум.`;
   const sub=subjCheap?cc:dc,oth=subjCheap?dc:cc;
   const q=`${ord?sDear+" "+sCheap:sCheap+" "+sDear} ${cap(sub)} ${o.n} …, чем ${oth}.`;
   const right=subjCheap?"дешевле":"дороже";const m=mk(["дешевле","дороже"],right);
   return {t:"choice",q:[INMD,q],o:m.o,a:m.a,why:subjCheap?Y(`${pr[0]} сум — меньше, чем ${pr[1]} сум: дешевле.`,`${pr[0]} soʻm — ${pr[1]} soʻmdan kam: дешевле.`,`${pr[0]} sum is less than ${pr[1]} sum: дешевле.`):Y(`${pr[1]} сум — больше, чем ${pr[0]} сум: дороже.`,`${pr[1]} soʻm — ${pr[0]} soʻmdan koʻp: дороже.`,`${pr[1]} sum is more than ${pr[0]} sum: дороже.`)};
  }
  if(k0==="sam"){
   const x=pk(SAM);const right=SAMF[x.g];
   const others=sh(["m","f","n","p"].filter(z=>z!==x.g)).slice(0,2).map(z=>SAMF[z]);
   const m=mk([right,...others],right);
   return {t:"choice",q:[INMD,`Это … ${x.a} ${x.n}.`],o:m.o,a:m.a,why:Y(`«${x.n}» — ${right}.`,`«${x.n}» — ${right}.`,`«${x.n}» — ${right}.`)};
  }
  if(k0==="tak"){
   const x=pk(TAK);const right=TAKF[x.g];
   const others=sh(["m","f","n","p"].filter(z=>z!==x.g)).slice(0,2).map(z=>TAKF[z]);
   const m=mk([right,...others],right);
   return {t:"choice",q:[INMD,`У Анны ${x.c} ${x.n}. У меня … же ${x.n}.`],o:m.o,a:m.a,why:Y(`«${x.n}» — ${right} же.`,`«${x.n}» — ${right} же.`,`«${x.n}» — ${right} же.`)};
  }
  const x=pk(PREP);const m=mk([x.r,...x.w],x.r);
  return {t:"choice",q:[INMD,x.q],o:m.o,a:m.a,why:Y(`После «в», «о» — «${x.r}».`,`«в», «о» dan keyin — «${x.r}».`,`After «в», «о» — «${x.r}».`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударе'ние?")+" — Urgʻu qayerda?",A("Где ударе'ние?")+" — Where is the stress?",A("Где ударе'ние?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["до'лжен","должна'","должны'","согла'сен","согласна'","согласны'","ра'да","ра'ды","нужна'","ну'жен","во'лосы","глаза'","вне'шность","хара'ктер","высо'кий","ни'зкий","молодо'й","краси'вый","до'брый","у'мный","споко'йный","внима'тельный","стро'гий","ве'жливый","све'тлый","коро'ткий","дли'нный","ку'ртка","продаве'ц","помо'чь"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(401);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Должен, рад, готов, согласен","Должен, рад, готов, согласен","Должен, рад, готов, согласен"],["nz","Нужен, нужна, нужно, нужны","Нужен, нужна, нужно, нужны","Нужен, нужна, нужно, нужны"],["ad","Какой? Какая? Какие?","Какой? Какая? Какие?","Какой? Какая? Какие?"],["sy","Наоборот","Teskarisi","Opposites"],["qs","Вопрос к слову","Soʻzga savol","A question to the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["md","Итог модуля","Modul yakuni","Module review"],["st","Ударение","Urgʻu","Stress"]];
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
 addN("nz",14,()=>BT_.nz());
 addN("ad",14,()=>BT_.ad());
 addN("sy",12,()=>BT_.sy());
 addN("qs",14,()=>BT_.qs());
 addN("ord",12,()=>BT_.ord());
 addN("md",14,()=>BT_.md());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно, весь модуль) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.nz(),()=>B.nz(),()=>B.ad(),()=>B.ad(),()=>B.ad(),()=>B.sy(),()=>B.qs(),()=>B.qs(),()=>B.ord(),()=>B.md(),()=>B.md(),()=>B.md(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Анна живёт в Ташкенте.",0,"В тексте: «Я живу в Ташкенте».","Matnda: «Я живу в Ташкенте».","In the text: «Я живу в Ташкенте».");
 tf("Мама Анны — инженер.",1,"В тексте: «Моя мама Елена — врач».","Matnda: «Моя мама Елена — врач».","In the text: «Моя мама Елена — врач».");
 tf("Папа Анны спокойный.",0,"В тексте: «Он спокойный».","Matnda: «Он спокойный».","In the text: «Он спокойный».");
 tf("У Саши тёмные волосы.",1,"В тексте: «У него светлые волосы».","Matnda: «У него светлые волосы».","In the text: «У него светлые волосы».");
 tf("Утром мама и папа должны быть дома.",1,"В тексте: «должны быть на работе».","Matnda: «должны быть на работе».","In the text: «должны быть на работе».");
 tf("Анне нужна тетрадь.",0,"В тексте: «мне нужна тетрадь».","Matnda: «мне нужна тетрадь».","In the text: «мне нужна тетрадь».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Как зовут маму Анны?",["Елена.","Мария.","Нодира."],0,"В тексте: «Моя мама Елена — врач».","Matnda: «Моя мама Елена — врач».","In the text: «Моя мама Елена — врач».");
 c("Кто Сергей?",["Врач.","Инженер.","Студент."],1,"В тексте: «Мой папа Сергей — инженер».","Matnda: «Мой папа Сергей — инженер».","In the text: «Мой папа Сергей — инженер».");
 c("Какая мама Анны?",["Спокойная.","Вежливая.","Строгая и внимательная."],2,"В тексте: «Она строгая и внимательная».","Matnda: «Она строгая и внимательная».","In the text: «Она строгая и внимательная».");
 c("Какой папа Анны?",["Спокойный.","Строгий.","Шумный."],0,"В тексте: «Он спокойный».","Matnda: «Он спокойный».","In the text: «Он спокойный».");
 c("Кто ещё маленький?",["Анна.","Саша.","Нодира."],1,"В тексте: «Мой брат Саша ещё маленький».","Matnda: «Мой брат Саша ещё маленький».","In the text: «Мой брат Саша ещё маленький».");
 c("Какие у Саши волосы?",["Светлые.","Тёмные.","Длинные."],0,"В тексте: «У него светлые волосы».","Matnda: «У него светлые волосы».","In the text: «У него светлые волосы».");
 c("Где должны быть мама и папа утром?",["Дома.","В школе.","На работе."],2,"В тексте: «Утром мама и папа должны быть на работе».","Matnda: «Утром мама и папа должны быть на работе».","In the text: «Утром мама и папа должны быть на работе».");
 c("Что должна делать Анна?",["Помочь Саше.","Идти в школу.","Идти на работу."],1,"В тексте: «Я должна идти в школу».","Matnda: «Я должна идти в школу».","In the text: «Я должна идти в школу».");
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
 debug:{bank,buildTRKI,resolve,PS,TASKS,NEED,NP,HE,PF:null,STRS}
};
});

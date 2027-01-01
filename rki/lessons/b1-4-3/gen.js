/* Генераторы урока B1-4.3 «Приставки под-, от-, до-, за-» (модуль B1-4 «Приставочные глаголы движения»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (приставочные глаголы, места, сигналы).
   Правило: в каждом задании ровно один верный ответ. Приставка задаётся предлогом: к + Д. (под-), от + Р. (от-), до + Р. (до-), в/на + В. (за-). Вид определяет ОДИН сигнал: повтор (каждый день, часто, обычно, всегда, редко) — «что делать?»; результат (наконец, за пять минут, за час) — «что сделать?». Во всех вариантах одного пункта — одно время (прошедшее).
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты, разные вузы), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик), Мария 23 (Ташкент, студентка), Алишер 12 (школьник, Самарканд). Жители города не «едут» в свой город: Самарканд — до Бухары и до Ташкента; Ташкент — до Самарканда. Дети — только школа, окно, магазин, библиотека, учитель; поезд и автобус — подлежащие «Поезд», «Автобус».
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после ударной гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите фо'рму. Смотри'те на сигна'л.","Shaklni tanlang. Signalga qarang.","Choose the form. Look at the signal.");
const INV=IN("Вы'берите глаго'л. Смотри'те на предло'г.","Feʼlni tanlang. Predlogga qarang.","Choose the verb. Look at the preposition.");
const INR=IN("Вы'берите предло'г.","Predlogni tanlang.","Choose the preposition.");
const IND=IN("Вы'берите: бли'же и'ли да'льше.","Tanlang: yaqinroq yoki uzoqroq.","Choose: closer or farther.");
const INP=IN("Вы'берите па'ру.","Juftni tanlang.","Choose the pair.");
const ING=IN("Вы'берите фо'рму: -л, -ла и'ли -ли.","Shaklni tanlang: -л, -ла yoki -ли.","Choose the form: -л, -ла or -ли.");
const INA=IN("Вы'берите глаго'л в отве'те. Смотри'те на вопро'с.","Javobdagi feʼlni tanlang. Savolga qarang.","Choose the verb in the answer. Look at the question.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы прошедшего: n — «что делал?» [м, ж, мн], s — «что сделал?» [м, ж, мн]; i — инфинитивы [что делать?, что сделать?]
/*M*/
const V={
 pw:{n:["подходи'л","подходи'ла","подходи'ли"],s:["подошёл","подошла'","подошли'"],i:["подходи'ть","подойти'"]},
 ow:{n:["отходи'л","отходи'ла","отходи'ли"],s:["отошёл","отошла'","отошли'"],i:["отходи'ть","отойти'"]},
 dw:{n:["доходи'л","доходи'ла","доходи'ли"],s:["дошёл","дошла'","дошли'"],i:["доходи'ть","дойти'"]},
 zw:{n:["заходи'л","заходи'ла","заходи'ли"],s:["зашёл","зашла'","зашли'"],i:["заходи'ть","зайти'"]},
 ph:{n:["подъезжа'л","подъезжа'ла","подъезжа'ли"],s:["подъе'хал","подъе'хала","подъе'хали"],i:["подъезжа'ть","подъе'хать"]},
 oh:{n:["отъезжа'л","отъезжа'ла","отъезжа'ли"],s:["отъе'хал","отъе'хала","отъе'хали"],i:["отъезжа'ть","отъе'хать"]},
 dh:{n:["доезжа'л","доезжа'ла","доезжа'ли"],s:["дое'хал","дое'хала","дое'хали"],i:["доезжа'ть","дое'хать"]},
 zh:{n:["заезжа'л","заезжа'ла","заезжа'ли"],s:["зае'хал","зае'хала","зае'хали"],i:["заезжа'ть","зае'хать"]}
};
// места по предлогу. o — слово с предлогом; W — пешком; H — на транспорте; k — можно ребёнку (Алишер); ws — только эти подлежащие; vs — подлежащие-транспорт; R — можно повтор; city — города (S — самаркандцы, T — ташкентцы, N — друзья); SW, SH — сигналы результата (пешком, на транспорте)
const PL={
 p:[{o:"к окну'",W:1,k:1,R:1},{o:"к ка'ссе",W:1,R:1},{o:"к доске'",W:1,k:1,R:1,ws:["Алише'р","Кейт"]},{o:"к мосту'",W:1,R:1},{o:"к па'мятнику",W:1},{o:"к музе'ю",W:1,R:1},{o:"к столу'",W:1,k:1,R:1},{o:"к перро'ну",W:1},{o:"к учи'телю",W:1,k:1,R:1,ws:["Алише'р"]},
    {o:"к остано'вке",W:1,R:1,vs:["Авто'бус"]},{o:"к вокза'лу",W:1,vs:["Авто'бус","По'езд"]},{o:"к гости'нице",W:1,vs:["Авто'бус"]},{o:"к перро'ну",vs:["По'езд"]}],
 o:[{o:"от окна'",W:1,k:1,R:1},{o:"от ка'ссы",W:1,R:1},{o:"от моста'",W:1},{o:"от па'мятника",W:1},{o:"от стола'",W:1,k:1,R:1},{o:"от музе'я",W:1},{o:"от двери'",W:1,k:1,R:1},
    {o:"от остано'вки",W:1,R:1,vs:["Авто'бус"]},{o:"от вокза'ла",W:1,vs:["Авто'бус","По'езд"]},{o:"от гости'ницы",W:1,vs:["Авто'бус"]},{o:"от перро'на",W:1,vs:["По'езд"]}],
 d:[{o:"до вокза'ла",W:1,H:1,R:1,SW:["За де'сять мину'т","За полчаса'"],SH:["За полчаса'","За час"]},{o:"до остано'вки",W:1,H:1,R:1,SW:["За пять мину'т","За де'сять мину'т"],SH:["За пять мину'т"]},
    {o:"до моста'",W:1,H:1,SW:["За де'сять мину'т","За полчаса'"],SH:["За де'сять мину'т","За полчаса'"]},{o:"до университе'та",W:1,H:1,R:1,ws:["Ноди'ра","Ахма'д","Мари'я"],SW:["За де'сять мину'т","За полчаса'"],SH:["За полчаса'","За час"]},
    {o:"до шко'лы",W:1,k:1,R:1,ws:["Алише'р","Кейт"],SW:["За пять мину'т","За де'сять мину'т"]},{o:"до гости'ницы",W:1,H:1,SW:["За де'сять мину'т"],SH:["За де'сять мину'т","За полчаса'"]},
    {o:"до па'мятника",W:1,SW:["За пять мину'т"]},{o:"до кварта'ла",W:1,SW:["За пять мину'т"]},{o:"до па'рка",W:1,H:1,SW:["За де'сять мину'т"],SH:["За полчаса'"]},
    {o:"до Бухары'",H:1,city:["S","N"],SH:["За три часа'"]},{o:"до Ташке'нта",H:1,city:["S","N"],SH:["За три часа'"]},{o:"до Самарка'нда",H:1,city:["T","N"],SH:["За три часа'"]}],
 z:[{o:"в магази'н",W:1,H:1,R:1,k:1},{o:"в апте'ку",W:1,H:1,R:1},{o:"в банк",W:1,R:1},{o:"в кафе'",W:1,R:1},{o:"на по'чту",W:1,R:1},{o:"в библиоте'ку",W:1,R:1,k:1}]
};
const SUBJ=[{n:"Ноди'ра",g:1,c:"S"},{n:"Ахма'д",g:0,c:"S"},{n:"Кейт",g:1,c:"T"},{n:"Ре'за",g:0,c:"T"},{n:"Алише'р",g:0,c:"S",kid:1},{n:"Мари'я",g:1,c:"T"},{n:"Друзья'",g:2,c:"N"},{n:"Кейт и Ре'за",g:2,c:"T"},{n:"Мари'я и Кейт",g:2,c:"T"}];
const SUBV=[{n:"Авто'бус",g:0},{n:"По'езд",g:0}];
const SR=["Ка'ждый день","Ча'сто","Обы'чно","Всегда'","Ре'дко"];           // повто'р → «что де'лать?»
const SSS=["Наконе'ц"];                                                      // результа'т для близких мест
const DIS={p:["o","d"],o:["p","d"],d:["p","o"],z:["p","o"]};              // приста'вки-дистракторы: с э'тим предло'гом они' не сочета'ются
const PK=["p","o","d","z"];
const LW=["Друзья'","Авто'бус","По'езд"];   // нарицательные подлежащие: не с загла'вной внутри' предложе'ния
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const low=s=>s.charAt(0).toLowerCase()+s.slice(1);
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // случайное предложение: {pkey, veh, su, pl, t, sg, form, other, wg, gap, full, fullOther, vf}
 const sent=(o)=>{
  o=o||{};let r=null,tries=0;
  while(!r&&tries++<800){
   const pkey=o.pkey||pk(PK);const pl=pk(PL[pkey]);
   const can=[];if(pl.W)can.push(false);if(pl.vs||pl.H)can.push(true);
   if(!can.length)continue;
   let isVeh=pk(can);if(o.veh===1)isVeh=true;if(o.veh===0)isVeh=false;
   if(can.indexOf(isVeh)<0)continue;
   let su;
   if(isVeh&&pl.vs)su=pk(SUBV.filter(x=>pl.vs.indexOf(x.n)>=0));
   else{
    let pool=SUBJ.slice();
    if(pl.ws)pool=pool.filter(x=>pl.ws.indexOf(x.n)>=0);else if(!pl.k)pool=pool.filter(x=>!x.kid);
    if(pl.city)pool=pool.filter(x=>pl.city.indexOf(x.c)>=0&&!x.kid);
    if(isVeh)pool=pool.filter(x=>!x.kid);
    if(!pool.length)continue;su=pk(pool);
   }
   const t=o.t||pk(["R","S","R","S"]);
   if(t==="R"&&!pl.R)continue;
   let sg;
   if(t==="R")sg=pk(SR);
   else if(pkey==="d"){const L=isVeh?pl.SH:pl.SW;if(!L)continue;sg=pk(L)}
   else sg=pk(SSS);
   r={pkey,veh:isVeh,su,pl,t,sg,V1:V[pkey+(isVeh?"h":"w")]};
  }
  const F=r.t==="S"?r.V1.s:r.V1.n,O=r.t==="S"?r.V1.n:r.V1.s;
  const g=r.su.g;const form=F[g],other=O[g];
  const wg=[0,1,2].filter(x=>x!==g).map(x=>F[x]).filter(x=>x!==form);
  const adv=r.sg==="Наконе'ц"||SR.indexOf(r.sg)>=0;
  const place=adv?pk(["pre","mid"]):pk(["pre","post"]);
  const sn=place==="pre"&&LW.indexOf(r.su.n)>=0?low(r.su.n):r.su.n;
  const build=(w)=>place==="pre"?`${cap(r.sg)} ${sn} ${w} ${r.pl.o}.`:place==="mid"?`${r.su.n} ${low(r.sg)} ${w} ${r.pl.o}.`:`${r.su.n} ${w} ${r.pl.o} ${low(r.sg)}.`;
  return Object.assign(r,{form,other,wg,gap:build("…"),full:build(form),fullOther:build(other),build});
 };
 const TYPE={R:["повтор","takror","repetition"],S:["результат","natija","result"]};
 const whyS=(s)=>Y(`«${s.sg}» — ${TYPE[s.t][0]}: ${s.form}.`,`«${s.sg}» — ${TYPE[s.t][1]}: ${s.form}.`,`«${s.sg}» — ${TYPE[s.t][2]}: ${s.form}.`);
 const B={};
 // --- выбор формы по сигналу
 B.sig=()=>{const s=sent();const opts=[s.form,s.other];
  if(pk([0,1])&&s.wg.length)opts.push(pk(s.wg));
  const m=mk(opts,s.form);
  return {t:"choice",q:[INF,s.gap],o:m.o,a:m.a,why:whyS(s)};
 };
 // --- приставка по предлогу (результат, без сигнала вида)
 B.pref=()=>{const s=sent({t:"S"});const pkey=s.pkey;const g=s.su.g;
  const wrong=DIS[pkey].map(k=>V[k+(s.veh?"h":"w")].s[g]);const m=mk([s.form,...wrong],s.form);
  const pfx=pk([0,1])?"Вчера' ":"";const sub=pfx&&LW.indexOf(s.su.n)>=0?low(s.su.n):s.su.n;
  const stem=pfx+sub+" … "+s.pl.o+".";
  const pre=s.pl.o.split(" ")[0];const nm={p:"под-",o:"от-",d:"до-",z:"за-"}[pkey];
  return {t:"choice",q:[INV,stem],o:m.o,a:m.a,why:Y(`«${pre}» — ${nm}: ${s.form}.`,`«${pre}» — ${nm}: ${s.form}.`,`«${pre}» — ${nm}: ${s.form}.`)};
 };
 // --- предлог по глаголу и форме слова
 B.prep=()=>{let s;do{s=sent({t:"S"})}while(/^на /.test(s.pl.o));
  const pre=s.pl.o.split(" ")[0],rest=s.pl.o.split(" ").slice(1).join(" ");
  const all=["к","от","до","в"].filter(x=>x!==pre);const opts=[pre,...sh(all).slice(0,2)];
  const m=mk(opts,pre);
  const stem=`${s.su.n} ${s.form} … ${rest}.`;
  return {t:"choice",q:[INR,stem],o:m.o,a:m.a,why:Y(`${s.form} + «${pre}» ${rest}.`,`${s.form} + «${pre}» ${rest}.`,`${s.form} + «${pre}» ${rest}.`)};
 };
 // --- ближе или дальше
 B.dist=()=>{const s=sent({t:"S",pkey:pk(["p","o"])});const near=s.pkey==="p";
  const m=mk(["бли'же","да'льше"],near?"бли'же":"да'льше");
  return {t:"choice",q:[IND,s.full.replace(/^(.)/,x=>x)],o:m.o,a:m.a,why:Y(near?`${s.form}: под- + «к» — бли'же.`:`${s.form}: от- + «от» — да'льше.`,near?`${s.form}: под- + «к» — yaqinroq.`:`${s.form}: от- + «от» — uzoqroq.`,near?`${s.form}: под- + «к» — closer.`:`${s.form}: от- + «от» — farther.`)};
 };
 // --- пара
 const VK=Object.keys(V);
 B.pair=()=>{const v=pk(VK);const toS=pk([0,1]);const src=toS?V[v].n[0]:V[v].s[0],right=toS?V[v].s[0]:V[v].n[0];
  const others=sh(VK.filter(x=>x!==v)).slice(0,2).map(x=>toS?V[x].s[0]:V[x].n[0]);
  const m=mk([right,...others],right);
  return {t:"choice",q:[INP,`${src} → … ${toS?"(что сде'лал?)":"(что де'лал?)"}`],o:m.o,a:m.a,why:Y(`${V[v].n[0]} — ${V[v].s[0]}: готовая па'ра.`,`${V[v].n[0]} — ${V[v].s[0]}: tayyor juft.`,`${V[v].n[0]} — ${V[v].s[0]}: a ready pair.`)};
 };
 // --- род: -л, -ла, -ли (инфинитив задаёт вид)
 B.gen=()=>{const s=sent();const asp=s.t==="S"?1:0;const F=asp?s.V1.s:s.V1.n;
  const m=mk([F[0],F[1],F[2]],F[s.su.g]);
  const stem=s.gap.replace("…","… ("+s.V1.i[asp]+")");
  const sgu=["erkak: «-л»","ayol: «-ла»","koʻplik: «-ли»"][s.su.g],en=["masculine: «-л»","feminine: «-ла»","plural: «-ли»"][s.su.g],ru=["м. р.: «-л»","ж. р.: «-ла»","мн. ч.: «-ли»"][s.su.g];
  return {t:"choice",q:[ING,stem],o:m.o,a:m.a,why:Y(`${s.su.n}: ${ru} — ${F[s.su.g]}.`,`${s.su.n}: ${sgu} — ${F[s.su.g]}.`,`${s.su.n}: ${en} — ${F[s.su.g]}.`)};
 };
 // --- диалог: вопрос и ответ (вид ответа = вид вопроса)
 const QA=[
  ["— Ахма'д, ты дошёл до вокза'ла?","— Да, я … за час.","дошёл","доходи'л"],
  ["— Ноди'ра, ты подошла' к ка'ссе?","— Да, я наконе'ц … к ка'ссе.","подошла'","подходи'ла"],
  ["— Кейт, ты отошла' от окна'?","— Да, я наконе'ц … от окна'.","отошла'","отходи'ла"],
  ["— Мари'я, ты зашла' в банк?","— Да, я наконе'ц … в банк.","зашла'","заходи'ла"],
  ["— Друзья', вы дое'хали до Бухары'?","— Да, мы … за три часа'.","дое'хали","доезжа'ли"],
  ["— Ре'за, авто'бус подъе'хал к остано'вке?","— Да, он наконе'ц … к остано'вке.","подъе'хал","подъезжа'л"],
  ["— Ноди'ра, ты ча'сто заходи'ла к ба'бушке?","— Да, я … к ней ка'ждую неде'лю.","заходи'ла","зашла'"],
  ["— Кейт, ты ча'сто подходи'ла к окну'?","— Да, я … к окну' ка'ждое у'тро.","подходи'ла","подошла'"],
  ["— Ахма'д, ты всегда' доходи'л до моста' пешко'м?","— Да, я всегда' … до моста' пешко'м.","доходи'л","дошёл"],
  ["— Алише'р, ты ча'сто подходи'л к учи'телю?","— Да, я ча'сто … к учи'телю.","подходи'л","подошёл"],
  ["— Кейт и Ре'за, вы ча'сто подходи'ли к мосту'?","— Да, мы ка'ждый день … к мосту'.","подходи'ли","подошли'"],
  ["— Друзья', вы ча'сто заезжа'ли в э'то кафе'?","— Да, мы ча'сто … в э'то кафе'.","заезжа'ли","зае'хали"]
 ];
 B.qa=()=>{const x=pk(QA);const m=mk([x[2],x[3]],x[2]);
  return {t:"choice",q:[INA,`${x[0]} ${x[1]}`],o:m.o,a:m.a,why:Y(`Отве'т — как вопро'с: ${x[2]}.`,`Javob — savol kabi: ${x[2]}.`,`The answer is like the question: ${x[2]}.`)};
 };
 // --- какое предложение верное
 B.sent=()=>{const s=sent();const m=mk([s.full,s.fullOther],s.full);
  return {t:"choice",q:INS,o:m.o,a:m.a,why:whyS(s)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Ахмад","наконец","подошёл","к","кассе"],["Ахмад наконец подошёл к кассе"]],
  [["Нодира","дошла","до","университета","за","десять","минут"],["Нодира дошла до университета за десять минут"]],
  [["Автобус","подъехал","к","остановке","наконец"],["Автобус подъехал к остановке наконец","Наконец автобус подъехал к остановке"]],
  [["Друзья","зашли","в","магазин"],["Друзья зашли в магазин"]],
  [["Реза","каждый","день","подходил","к","мосту"],["Реза каждый день подходил к мосту"]],
  [["Поезд","отошёл","от","перрона","в","девять","часов"],["Поезд отошёл от перрона в девять часов","В девять часов поезд отошёл от перрона"]],
  [["Кейт","отошла","от","окна"],["Кейт отошла от окна"]],
  [["Мария","часто","заходила","в","банк"],["Мария часто заходила в банк","Часто Мария заходила в банк"]],
  [["Ахмад","доехал","до","Бухары","за","три","часа"],["Ахмад доехал до Бухары за три часа","За три часа Ахмад доехал до Бухары"]],
  [["Алишер","подошёл","к","учителю"],["Алишер подошёл к учителю"]],
  [["Нодира","зашла","в","аптеку","на","минуту"],["Нодира зашла в аптеку на минуту"]],
  [["Автобус","отъехал","от","остановки"],["Автобус отъехал от остановки"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глаго'л + предло'г + сло'во. Сигна'л может стоя'ть в нача'ле.","Kim? + feʼl + predlog + soʻz. Signal gapning boshida ham turishi mumkin.","Who? + a verb + a preposition + a word. The signal can stand at the beginning.")};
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
const STRS=["подходи'ть","отходи'ть","доходи'ть","заходи'ть","подъезжа'ть","отъезжа'ть","доезжа'ть","заезжа'ть","подойти'","отойти'","дойти'","зайти'","подъе'хать","отъе'хать","дое'хать","зае'хать","перро'н","па'мятник","киломе'тр","кварта'л"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(431);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["sig","Форма по сигналу","Signal boʻyicha shakl","Form by the signal"],["pref","Приставка по предлогу","Predlog boʻyicha qoʻshimcha","Prefix by the preposition"],["prep","Предлог","Predlog","Preposition"],["dist","Ближе или дальше","Yaqinroq yoki uzoqroq","Closer or farther"],["pair","Пары","Juftlar","Pairs"],["gen","Род: -л, -ла, -ли","Jins: -л, -ла, -ли","Gender: -л, -ла, -ли"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["sent","Верное предложение","Toʻgʻri gap","The correct sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(";")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(g==="sent"&&o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("sig",22,()=>BT_.sig());
 addN("pref",16,()=>BT_.pref());
 addN("prep",14,()=>BT_.prep());
 addN("dist",12,()=>BT_.dist());
 addN("pair",14,()=>BT_.pair());
 addN("gen",12,()=>BT_.gen());
 addN("qa",12,()=>BT_.qa());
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
 [()=>B.sig(),()=>B.sig(),()=>B.sig(),()=>B.pref(),()=>B.pref(),()=>B.dist(),()=>B.prep(),()=>B.pair(),()=>B.pair(),()=>B.gen(),()=>B.gen(),()=>B.qa(),()=>B.qa(),()=>B.sent(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 1, 0, 1, 0
 tf("Кейт едет в Бухару на поезде.",1,"В тексте: «Сегодня Кейт едет на поезде в Самарканд».","Matnda: «Сегодня Кейт едет на поезде в Самарканд».","In the text: «Сегодня Кейт едет на поезде в Самарканд».");
 tf("До вокзала пять километров.",0,"В тексте: «До вокзала пять километров…».","Matnda: «До вокзала пять километров…».","In the text: «До вокзала пять километров…».");
 tf("Кейт дошла до остановки за десять минут.",1,"В тексте: «…за пять минут дошла до остановки».","Matnda: «…за пять минут дошла до остановки».","In the text: «…за пять минут дошла до остановки».");
 tf("Автобус подъехал к остановке через десять минут.",0,"В тексте: «Через десять минут к остановке подъехал автобус».","Matnda: «Через десять минут к остановке подъехал автобус».","In the text: «Через десять минут к остановке подъехал автобус».");
 tf("Около вокзала Кейт зашла в аптеку.",1,"В тексте: «…она зашла в магазин на минуту…».","Matnda: «…она зашла в магазин на минуту…».","In the text: «…она зашла в магазин на минуту…».");
 tf("Кейт подошла к окну и посмотрела на город.",0,"В тексте: «Кейт подошла к окну и посмотрела на город».","Matnda: «Кейт подошла к окну и посмотрела на город».","In the text: «Кейт подошла к окну и посмотрела на город».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("На чём Кейт едет на вокзал?",["На такси.","На автобусе.","Пешком."],1,"В тексте: «…она едет на автобусе».","Matnda: «…она едет на автобусе».","In the text: «…она едет на автобусе».");
 c("За сколько минут Кейт дошла до остановки?",["За пять минут.","За десять минут.","За полчаса."],0,"В тексте: «…за пять минут дошла до остановки».","Matnda: «…за пять минут дошла до остановки».","In the text: «…за пять минут дошла до остановки».");
 c("Когда к остановке подъехал автобус?",["Через пять минут.","Через десять минут.","Через полчаса."],1,"В тексте: «Через десять минут к остановке подъехал автобус».","Matnda: «Через десять минут к остановке подъехал автобус».","In the text: «Через десять минут к остановке подъехал автобус».");
 c("За сколько Кейт доехала до вокзала?",["За час.","За десять минут.","За полчаса."],2,"В тексте: «Кейт доехала до вокзала за полчаса».","Matnda: «Кейт доехала до вокзала за полчаса».","In the text: «Кейт доехала до вокзала за полчаса».");
 c("Что Кейт купила в магазине?",["Воду.","Чай.","Сок."],0,"В тексте: «…зашла в магазин на минуту и купила воду».","Matnda: «…зашла в магазин на минуту и купила воду».","In the text: «…зашла в магазин на минуту и купила воду».");
 c("К чему Кейт подошла после магазина?",["К окну.","К двери.","К кассе."],2,"В тексте: «Потом она подошла к кассе и показала билет».","Matnda: «Потом она подошла к кассе и показала билет».","In the text: «Потом она подошла к кассе и показала билет».");
 c("Когда поезд отошёл от перрона?",["В восемь часов.","В девять часов.","В десять часов."],1,"В тексте: «В девять часов поезд отошёл от перрона».","Matnda: «В девять часов поезд отошёл от перрона».","In the text: «В девять часов поезд отошёл от перрона».");
 c("К чему Кейт подошла в конце?",["К окну.","К кассе.","К перрону."],0,"В тексте: «Кейт подошла к окну и посмотрела на город».","Matnda: «Кейт подошла к окну и посмотрела на город».","In the text: «Кейт подошла к окну и посмотрела на город».");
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
 debug:{bank,buildTRKI,resolve,V,PL,STRS}
};
});

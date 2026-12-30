/* Генераторы урока A2-9.1 «Шёл — ходил, ехал — ездил» (модуль A2-9 «Идти и ехать»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Выбор «шёл / ходил» и «ехал / ездил» — только по явному сигналу в предложении (по дороге, в это время, когда позвонил — шёл, ехал; каждый день, несколько раз, раньше часто, и вернулся — ходил, ездил). Варианты — настоящие формы тех же глаголов: другой вид движения того же рода и числа и верный вид с неверным родом или числом. Глаголы идти / ходить берутся только с пешком и местами, куда ходят пешком; ехать / ездить — только с транспортом и дальними городами. «Пошёл / поехал», будущее и другие глаголы движения здесь не берутся.
   Метро — только у героев Ташкента (Кейт, Реза, Анна); в Самарканде метро нет (Нодира, Алишер, Ахмад: автобус, поезд, пешком). Герои по базе docs/rki-geroi: Нодира и Алишер (брат и сестра), Ахмад (друг Нодиры), Кейт, Реза, Анна и Саша (брат и сестра); новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Выберите форму. В скобках — глагол.","Shaklni tanlang. Qavsda — feʼl.","Choose the form. In brackets — the verb.");
const INSG=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INTP=IN("Выберите слово: пешком или на транспорте?","Soʻzni tanlang: piyoda yoki transportda?","Choose the word: on foot or by transport?");
const INV=IN("Напишите нужную форму. В скобках — два глагола.","Kerakli shaklni yozing. Qavsda — ikkita feʼl.","Type the right form. In brackets — two verbs.");
const INEQ=IN("Выберите слово: был = …","Soʻzni tanlang: был = …","Choose the word: был = …");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// люди: n — имя, g — род (m, f), c — город (S Самарканд, T Ташкент); группы: n — подлежащее, c — город (A — любой), m — члены группы
const PS=[{n:"Алишер",g:"m",c:"S"},{n:"Ахмад",g:"m",c:"S"},{n:"Нодира",g:"f",c:"S"},{n:"Реза",g:"m",c:"T"},{n:"Кейт",g:"f",c:"T"},{n:"Анна",g:"f",c:"T"}];
const PL=[{n:"Нодира и Алишер",g:"p",c:"S",m:["Нодира","Алишер"]},{n:"Нодира и Ахмад",g:"p",c:"S",m:["Нодира","Ахмад"]},{n:"Анна и Саша",g:"p",c:"T",m:["Анна","Саша"]},{n:"Туристы",g:"p",c:"A",m:[]}];
const SUBS=[...PS,...PL];
const GO={m:"шёл",f:"шла",p:"шли"},GR={m:"ходил",f:"ходила",p:"ходили"},RD={m:"ехал",f:"ехала",p:"ехали"},RR={m:"ездил",f:"ездила",p:"ездили"};
const BY={m:"был",f:"была",p:"были"},MT={m:"встретил",f:"встретила",p:"встретили"},CL={m:"позвонил",f:"позвонила"},RT={m:"вернулся",f:"вернулась",p:"вернулись"};
const ACC={"Алишер":"Алишера","Ахмад":"Ахмада","Нодира":"Нодиру","Реза":"Резу","Кейт":"Кейт","Анна":"Анну"};
const WG=g=>g==="m"?"f":g==="f"?"m":"m";            // неверный род или число для варианта: мужской ↔ женский, множественное → мужской
const low=s=>s==="Туристы"?"туристы":s;
// места: куда ходят пешком (для героев города c), дальние города и места, куда ездят
const WALK={S:["в парк","в магазин","в кино"],T:["в парк","в магазин","в музей","в кино"],A:["в музей","в парк"]};
const UNIV=["Нодира","Ахмад","Нодира и Ахмад"];
const walkPl=s=>{const l=WALK[s.c].slice();if(UNIV.includes(s.n))l.push("в университет");if(s.n==="Алишер")l.push("в школу");return l};
const KID=s=>["Алишер","Анна","Анна и Саша"].includes(s.n);   // дети: в другие города и на вокзал, в аэропорт — не одни
const CITY=s=>s.c==="S"?["в Ташкент"]:s.c==="T"?["в Самарканд"]:["в Самарканд","в Ташкент"];
const TRN=s=>KID(s)?(s.c==="T"?["на автобусе","на метро"]:["на автобусе"]):s.c==="T"?["на автобусе","на метро","на поезде"]:["на автобусе","на поезде"];
const TRH=s=>s.c==="T"?["на автобусе","на метро"]:["на автобусе"];     // транспорт «домой»: поезд не берётся
const sameCity=(s)=>PS.filter(p=>(s.c==="A"||p.c===s.c)&&!(s.m&&s.m.includes(p.n))&&p.n!==s.n);
/* ---------- фабрика предложений: каждое задание — одно предложение с пропуском и верная форма ---------- */
// sg: [текст с «…», верная форма, неверные формы; вид: d — шёл / ехал, r — ходил / ездил; verb: go — идти / ходить, ride — ехать / ездить]
function SG(pk,kind,verb){
 let s;do{s=pk(SUBS)}while((s.c==="A"&&kind==="d")||(verb==="ride"&&kind==="r"&&KID(s)));const g=s.g;const F=kind==="d"?(verb==="go"?GO:RD):(verb==="go"?GR:RR);
 const O=kind==="d"?(verb==="go"?GR:RR):(verb==="go"?GO:RD);
 let txt="";
 if(verb==="go"&&kind==="d"){
  const X=pk(sameCity(s)),t=pk([0,1,2]);
  const pl=pk(walkPl(s));
  if(t===0)txt=`${s.n} … ${pl} и по дороге случайно ${MT[g]} ${ACC[X.n]}.`;
  else if(t===1)txt=`Вчера ${X.n} ${CL[X.g]}. В это время ${low(s.n)} … пешком домой.`;
  else txt=`Когда ${X.n} ${CL[X.g]}, ${low(s.n)} … пешком домой.`;
 }else if(verb==="go"){
  const pl=pk(walkPl(s)),t=pk(g==="p"?[0,1,2]:[0,1,2,3]);
  if(t===0)txt=`${s.n} … ${pl} каждый день.`;
  else if(t===1)txt=`Раньше ${low(s.n)} часто … ${pl}.`;
  else if(t===2)txt=`${s.n} несколько раз … ${pl}.`;
  else txt=`Вчера ${low(s.n)} … ${pl} и ${RT[g]} домой.`;
 }else if(kind==="d"){
  const X=pk(sameCity(s)),t=pk([0,1]),tr=pk(TRH(s));
  if(t===0)txt=`Вчера ${X.n} ${CL[X.g]}. В это время ${low(s.n)} … ${tr} домой.`;
  else txt=`Когда ${X.n} ${CL[X.g]}, ${low(s.n)} … ${tr} домой.`;
 }else{
  const t=pk(g==="p"?[0,1,2]:[0,1,2,3]),city=pk(CITY(s)),tr=pk(["на автобусе","на поезде"]);
  if(t===0)txt=`${s.n} несколько раз … ${city} ${tr}.`;
  else if(t===1)txt=`В прошлом году ${low(s.n)} несколько раз … ${city}.`;
  else if(t===2)txt=`Раньше ${low(s.n)} часто … ${city} ${tr}.`;
  else txt=`Вчера ${low(s.n)} … ${city} и ${RT[g]} домой.`;
 }
 return {txt,right:F[g],o1:O[g],o2:F[WG(g)],s,kind,verb,pair:verb==="go"?"идти — ходить":"ехать — ездить"};
}
// «пешком или на транспорте»
function TP(pk){
 const s=pk(SUBS),g=s.g;const walk=pk([0,1])===0;
 if(walk){const pl=pk(walkPl(s));return {txt:`Вчера ${low(s.n)} … ${pl} пешком.`,right:GO[g],o1:RD[g],o2:GO[WG(g)],s}}
 const tr=pk(TRN(s));
 const dest=tr==="на поезде"?pk(CITY(s)):tr==="на метро"||KID(s)?pk(["в музей","в магазин"]):pk(["в аэропорт","на вокзал","в музей"]);
 return {txt:`Вчера ${low(s.n)} … ${dest} ${tr}.`,right:RD[g],o1:GO[g],o2:RD[WG(g)],s};
}
// «был = ходил / ездил»
const EQP=[["в парке","в парк"],["в магазине","в магазин"],["в музее","в музей"],["в кино","в кино"]];
const EQC={S:[["в Ташкенте","в Ташкент"],["в аэропорту","в аэропорт"],["на вокзале","на вокзал"]],T:[["в Самарканде","в Самарканд"],["в аэропорту","в аэропорт"],["на вокзале","на вокзал"]]};
EQC.A=[...EQC.S,EQC.T[0]];
function EQ(pk){
 const s=pk(SUBS),g=s.g;const far=!KID(s)&&pk([0,1])===0;
 if(!far){const pls=EQP.slice();if(UNIV.includes(s.n))pls.push(["в университете","в университет"]);if(s.n==="Алишер")pls.push(["в школе","в школу"]);
  const p=pk(pls);return {txt:`${s.n} ${BY[g]} ${p[0]}. = ${s.n} … ${p[1]}.`,right:GR[g],o1:GO[g],o2:GR[WG(g)]}}
 const p=pk(EQC[s.c]);return {txt:`${s.n} ${BY[g]} ${p[0]}. = ${s.n} … ${p[1]}.`,right:RR[g],o1:RD[g],o2:RR[WG(g)]};
}
// порядок слов: плитки и допустимые порядки
function OR(pk){
 const s=pk(SUBS),g=s.g;const t=pk(KID(s)?[0,1,3]:[0,1,2,3]);let lead,v,rest;
 if(t===0){lead="Вчера";v=GO[g];rest=pk(walkPl(s))}
 else if(t===1){lead="Каждый день";v=GR[g];rest=pk(walkPl(s))}
 else if(t===2){lead="Раньше";v=RR[g];rest=pk(CITY(s))}
 else{lead="В это время";v=RD[g];rest=pk(TRH(s))+" домой"}
 const sn=low(s.n),tiles=[lead,sn,v,rest];
 const L=lead.charAt(0).toLowerCase()+lead.slice(1);
 const a=[`${lead} ${sn} ${v} ${rest}`,`${sn} ${L} ${v} ${rest}`];if(t!==3)a.push(`${sn} ${v} ${rest} ${L}`);
 return {tiles,a};
}
// ударение: слова без омографов, без «ё» и с двумя допустимыми ударениями
const STRS=["идти'","е'хать","е'хал","е'хала","ходи'л","ходи'ла","ходи'ли","е'здил","е'здила","е'здили","вчера'","иногда'","опозда'ть","верну'лся","вернула'сь","случа'йно","не'сколько","пешко'м","вокза'л","авто'бус","по'езд","метро'","доро'га","отпра'виться"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const B={};
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // --- форма по роду и числу: глагол в скобках
 B.fm=()=>{const s=pk(SUBS),g=s.g;const ride=pk([0,1])===1;const F=ride?RD:GO;
  const place=ride?pk(KID(s)?["домой на автобусе"]:["домой на автобусе","в аэропорт на автобусе","на вокзал на автобусе"]):pk(walkPl(s));
  const m=mk([F.m,F.f,F.p],F[g]);
  return {t:"choice",q:[INFM,`Вчера ${low(s.n)} … ${place}. (${ride?"ехать":"идти"})`],o:m.o,a:m.a,
   why:Y(`${s.n}: ${g==="m"?"он":g==="f"?"она":"они"} → ${F[g]}.`,`${s.n}: ${g==="m"?"он (erkak)":g==="f"?"она (ayol)":"они (koʻplik)"} → ${F[g]}.`,`${s.n}: ${g==="m"?"он (a man)":g==="f"?"она (a woman)":"они (several people)"} → ${F[g]}.`)}};
 // --- сигнал: шёл или ходил
 const sigWhy=(x)=>x.kind==="d"
  ?Y(`Подсказка (по дороге, в это время, когда): человек в пути, в одну сторону → ${x.right}.`,`Maslahat (по дороге, в это время, когда): odam yoʻlda, bir tomonga → ${x.right}.`,`The signal (по дороге, в это время, когда): the person is on the way, one direction → ${x.right}.`)
  :Y(`Подсказка (каждый день, часто, раньше, несколько раз, вернулся): туда и обратно, много раз → ${x.right}.`,`Maslahat (каждый день, часто, раньше, несколько раз, вернулся): borib-kelish, koʻp marta → ${x.right}.`,`The signal (каждый день, часто, раньше, несколько раз, вернулся): there and back, many times → ${x.right}.`);
 B.sg=()=>{const x=SG(pk,pk(["d","r"]),pk(["go","ride"]));const m=mk([x.right,x.o1,x.o2],x.right);
  return {t:"choice",q:[INSG,x.txt],o:m.o,a:m.a,why:sigWhy(x)}};
 // --- пешком или на транспорте
 B.tp=()=>{const x=TP(pk);const m=mk([x.right,x.o1,x.o2],x.right);
  return {t:"choice",q:[INTP,x.txt],o:m.o,a:m.a,
   why:/пешком/.test(x.txt)?Y(`«Пешком» — идти: ${x.right}.`,`«Пешком» — идти: ${x.right}.`,`«Пешком» goes with идти: ${x.right}.`):Y(`«На автобусе, на метро, на поезде» — ехать: ${x.right}.`,`«На автобусе, на метро, на поезде» — ехать: ${x.right}.`,`«На автобусе, на метро, на поезде» go with ехать: ${x.right}.`)}};
 // --- вставьте форму (ввод)
 B.vf=()=>{const x=SG(pk,pk(["d","r"]),pk(["go","ride"]));
  return {t:"type",q:[INV,`${x.txt} (${x.pair})`],a:[x.right],why:sigWhy(x)}};
 // --- был = ходил, ездил
 B.eq=()=>{const x=EQ(pk);const m=mk([x.right,x.o1,x.o2],x.right);
  return {t:"choice",q:[INEQ,x.txt],o:m.o,a:m.a,
   why:Y(`«Был в …» = там был и вернулся: ходил, ездил → ${x.right}.`,`«Был в …» = borib keldi: ходил, ездил → ${x.right}.`,`«Был в …» = went there and came back: ходил, ездил → ${x.right}.`)}};
 // --- порядок слов
 B.ord=()=>{const x=OR(pk);return {t:"order",q:INO,w:sh(x.tiles),a:x.a,end:".",
  why:Y(`Правильно: ${x.a[0]}.`,`Toʻgʻri: ${x.a[0]}.`,`Right: ${x.a[0]}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(291);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["fm","Фо'рма по ро'ду","Jins boʻyicha shakl","The form by gender"],["sg","Шёл и'ли ходи'л?","Шёл yoki ходи'л?","Шёл or ходи'л?"],["tp","Пешко'м и'ли на тра'нспорте","Piyoda yoki transportda","On foot or by transport"],["vf","Напиши'те фо'рму","Shaklni yozing","Type the form"],["eq","Был = ходи'л, е'здил","Был = ходи'л, е'здил","Был = ходи'л, е'здил"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,()=>BT_.fm());
 addN("sg",15,()=>BT_.sg());
 addN("tp",14,()=>BT_.tp());
 addN("vf",14,()=>BT_.vf());
 addN("eq",14,()=>BT_.eq());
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
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.tp(),()=>B.tp(),()=>B.vf(),()=>B.vf(),()=>B.eq(),()=>B.eq(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира ходила в университет.",0,"В тексте: «Вчера я ходила в университет».","Matnda: «Вчера я ходила в университет».","In the text: «Вчера я ходила в университет».");
 tf("Утром Нодира ехала на автобусе.",1,"В тексте: «Утром я шла пешком».","Matnda: «Утром я шла пешком».","In the text: «Утром я шла пешком».");
 tf("Ахмад шёл домой пешком.",1,"В тексте: «Ахмад ехал домой на поезде».","Matnda: «Ахмад ехал домой на поезде».","In the text: «Ахмад ехал домой на поезде».");
 tf("Вечером Нодира ехала домой на автобусе.",0,"В тексте: «Вечером шёл дождь, и я ехала домой на автобусе».","Matnda: «Вечером шёл дождь, и я ехала домой на автобусе».","In the text: «Вечером шёл дождь, и я ехала домой на автобусе».");
 tf("Ахмад ещё не вернулся.",1,"В тексте: «Я вернулся!» и «Теперь он дома».","Matnda: «Я вернулся!» va «Теперь он дома».","In the text: «Я вернулся!» and «Теперь он дома».");
 tf("Ахмад ездил в Ташкент.",0,"В тексте: «Он ездил в Ташкент».","Matnda: «Он ездил в Ташкент».","In the text: «Он ездил в Ташкент».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Куда Нодира ходила вчера?",["В университет.","В парк.","В школу."],0,"В тексте: «Вчера я ходила в университет».","Matnda: «Вчера я ходила в университет».","In the text: «Вчера я ходила в университет».");
 c("Как Нодира ехала домой?",["На метро.","На поезде.","На автобусе."],2,"В тексте: «я ехала домой на автобусе».","Matnda: «я ехала домой на автобусе».","In the text: «я ехала домой на автобусе».");
 c("Как Нодира шла утром?",["На автобусе.","Пешком.","На поезде."],1,"В тексте: «Утром я шла пешком».","Matnda: «Утром я шла пешком».","In the text: «Утром я шла пешком».");
 c("Что было вечером?",["Было тихо.","Шёл дождь.","Шёл снег."],1,"В тексте: «Вечером шёл дождь».","Matnda: «Вечером шёл дождь».","In the text: «Вечером шёл дождь».");
 c("Как Ахмад ехал домой?",["На автобусе.","На метро.","На поезде."],2,"В тексте: «Ахмад ехал домой на поезде».","Matnda: «Ахмад ехал домой на поезде».","In the text: «Ахмад ехал домой на поезде».");
 c("Где был Ахмад?",["В Самарканде.","В Ташкенте.","Дома."],1,"В тексте: «Он ездил в Ташкент».","Matnda: «Он ездил в Ташкент».","In the text: «Он ездил в Ташкент».");
 c("Кто позвонил?",["Нодира.","Алишер.","Ахмад."],2,"В тексте: «Ахмад позвонил».","Matnda: «Ахмад позвонил».","In the text: «Ахмад позвонил».");
 c("Где теперь Ахмад?",["В Ташкенте.","На вокзале.","Дома."],2,"В тексте: «Теперь он дома».","Matnda: «Теперь он дома».","In the text: «Теперь он дома».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // слово в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,SG,TP,EQ,OR,STRS,SUBS}
};
});

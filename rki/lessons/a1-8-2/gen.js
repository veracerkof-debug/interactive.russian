/* Генераторы урока A1-8.2 «Прошедшее время глаголов (-л)»: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — другой род или число того же глагола, настоящее время («сейчас» / «вчера»),
   либо глагол, который по смыслу явно не подходит (например, «гулял фильм»). Без родительного, дательного и творительного падежей, без будущего времени, без вида.
   Герои делают только то, что подходит их канону (docs/rki-geroi): Алишер (12) играет в футбол и ходит в школу, Кейт ездит на метро, Ахмад ходит пешком и ездит в Ташкент и т. д.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л2: инструкция по-русски + перевод (команды «Выберите», «Вставьте», «Составьте», «Читайте»; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// глагол (инфинитив) → [настоящее 3 л. ед.]; прошедшее строится правилом: инфинитив без -ть + л / ла / ло / ли
const PRES={"читать":"читает","писать":"пишет","смотреть":"смотрит","слушать":"слушает","рисовать":"рисует","играть":"играет","работать":"работает","гулять":"гуляет","отдыхать":"отдыхает","говорить":"говорит","делать":"делает","фотографировать":"фотографирует","танцевать":"танцует","ходить":"ходит","ездить":"ездит"};
const past=(inf,g)=>inf.slice(0,-2)+(g==="m"?"л":g==="f"?"ла":g==="n"?"ло":"ли");
const rule=g=>g==="f"?Y("она, Нодира → -ла","ayol, Nodira → -ла","a woman, Nodira → -ла"):g==="m"?Y("он, Ахмад → -л","erkak, Ahmad → -л","a man, Ahmad → -л"):g==="n"?Y("оно, метро → -ло","oʻrta jins, метро → -ло","neuter, метро → -ло"):Y("они, мы, вы → -ли","ular, biz, siz → -ли","they, we, you → -ли");
// увлечения и занятия героев (docs/rki-geroi/geroi.json); [глагол, продолжение]
const GEN=[["читать","книгу"],["смотреть","фильм"],["слушать","музыку"],["гулять","в парке"],["отдыхать","дома"],["работать","дома"],["писать","письмо"],["ходить","в магазин"]];
const SUBJ=[
 {s:"Ахмад",g:"m",hero:1,acts:[["читать","книгу"],["писать","письмо"],["смотреть","фильм"],["слушать","музыку"],["фотографировать","город"],["гулять","в парке"],["ходить","в парк"],["ходить","в университет"],["отдыхать","дома"]]},
 {s:"Алишер",g:"m",hero:1,acts:[["играть","в футбол"],["фотографировать","парк"],["смотреть","фильм"],["слушать","музыку"],["ходить","в школу"],["гулять","в парке"],["отдыхать","дома"]]},
 {s:"Ержан",g:"m",hero:1,acts:[["играть","в футбол"],["работать","дома"],["отдыхать","дома"],["слушать","музыку"],["читать","книгу"],["смотреть","фильм"],["гулять","в парке"]]},
 {s:"Нодира",g:"f",hero:1,acts:[["читать","книгу"],["писать","письмо"],["рисовать","дома"],["смотреть","фильм"],["слушать","музыку"],["ходить","в библиотеку"],["ходить","в магазин"],["гулять","в парке"],["отдыхать","дома"]]},
 {s:"Анна",g:"f",hero:1,acts:[["рисовать","дома"],["танцевать","дома"],["ходить","в школу"],["смотреть","фильм"],["слушать","музыку"],["читать","книгу"],["гулять","в парке"]]},
 {s:"Кейт",g:"f",hero:1,acts:[["фотографировать","город"],["гулять","в парке"],["работать","в школе"],["читать","книгу"],["смотреть","фильм"],["слушать","музыку"],["ходить","в магазин"]]},
 {s:"Мария",g:"f",hero:1,acts:[["слушать","музыку"],["читать","книгу"],["писать","письмо"],["отдыхать","дома"],["смотреть","фильм"],["ходить","в магазин"],["гулять","в парке"]]},
 {s:"Ахмад и Нодира",g:"p",acts:[["гулять","в парке"],["смотреть","фильм"],["слушать","музыку"],["ходить","в парк"]]},
 {s:"Кейт и Мария",g:"p",acts:[["гулять","в парке"],["слушать","музыку"],["ходить","в магазин"],["смотреть","фильм"],["отдыхать","дома"]]},
 {s:"Нодира и Алишер",g:"p",acts:[["смотреть","фильм"],["слушать","музыку"],["гулять","в парке"],["отдыхать","дома"],["ходить","в парк"]]},
 {s:"Он",g:"m",pron:1,acts:GEN},
 {s:"Она",g:"f",pron:1,acts:GEN},
 {s:"Мы",g:"p",pron:1,acts:GEN},
 {s:"Они",g:"p",pron:1,acts:GEN}
];
const HEROES=SUBJ.filter(x=>x.hero);
const TIMES=["Вчера","Вчера","Вчера утром","Вчера днём","Вчера вечером"];
// занятия по объекту: [продолжение, верный глагол, глаголы, которые не подходят по смыслу, кто может]
const ALLH=["Ахмад","Нодира","Алишер","Кейт","Мария","Анна","Ержан"];
const NOPE=["гулять","работать","отдыхать","ходить"];
const WS=[
 ["фильм","смотреть",NOPE,ALLH],["музыку","слушать",NOPE,ALLH],["письмо","писать",NOPE,["Ахмад","Нодира","Кейт","Мария"]],
 ["картину","рисовать",NOPE,["Нодира","Анна"]],["в футбол","играть",["читать","писать","рисовать","слушать"],["Алишер","Ержан","Ахмад"]],
 ["в Ташкент на поезде","ездить",["читать","писать","слушать","рисовать"],["Ахмад"]],
 ["в библиотеку","ходить",["слушать","рисовать","играть"],["Нодира","Мария","Ахмад"]],
 ["в магазин","ходить",["слушать","рисовать","играть"],["Нодира","Кейт","Мария","Ахмад","Ержан"]],
 ["в парк на метро","ездить",["читать","писать","слушать","рисовать"],["Кейт","Мария","Ержан"]]
];
// ходил или ездил: [продолжение, глагол, кто]
const HE=[
 ["в университет пешком","ходить",["Ахмад","Нодира","Мария"]],["в школу пешком","ходить",["Алишер","Анна"]],
 ["в парк пешком","ходить",["Ахмад","Нодира","Кейт","Алишер","Анна"]],["в магазин пешком","ходить",["Ахмад","Нодира","Кейт","Мария","Ержан"]],
 ["в Ташкент на поезде","ездить",["Ахмад"]],["в парк на метро","ездить",["Кейт","Мария","Ержан"]],
 ["в университет на автобусе","ездить",["Нодира","Мария"]],["в магазин на автобусе","ездить",["Кейт","Мария","Ержан"]]
];
const byName=n=>SUBJ.find(x=>x.s===n);
const STRS=["чита'л","писа'л","смотре'л","слу'шал","рисова'л","игра'л","рабо'тал","гуля'л","отдыха'л","говори'л","де'лал","фотографи'ровал","танцева'л","ходи'л","е'здил","чита'ла","смотре'ла","ходи'ла","е'здила","гуля'ли"];
const lc1=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insF=I(CH+" правильную форму. Toʻgʻri shaklni tanlang.",CH+" правильную форму. Choose the correct form.",CH+" правильную форму.");
 const insW=I(CH+" слово. Soʻzni tanlang.",CH+" слово. Choose the word.",CH+" слово.");
 const pickS=(arr,i)=>i===undefined?pk(arr):arr[i%arr.length];
 // --- форма: -л / -ла / -ли (kind "n" — оно: метро работало)
 B.fm=(neg,kind)=>{
  if(kind==="n"){const m=mk(["работал","работала","работало"],"работало");
   return {t:"choice",q:[insF,`Вчера метро ${neg?"не ":""}… .`],o:m.o,a:m.a,ns:1,why:Y(`метро — оно: работало (${rule("n").ru}).`,`метро — oʻrta jins: работало (${rule("n").uz}).`,`метро is neuter: работало (${rule("n").en}).`)}}
  const sub=pk(SUBJ);const act=pk(sub.acts);const t=pk(TIMES);const f=past(act[0],sub.g);
  const m=mk([past(act[0],"m"),past(act[0],"f"),past(act[0],"p")],f);
  const q=((t&&sub.pron)?lc1(sub.s):sub.s);
  return {t:"choice",q:[insF,`${t} ${q} ${neg?"не ":""}… ${act[1]}.`],o:m.o,a:m.a,ns:1,why:Y(`${sub.s} → ${f}: ${rule(sub.g).ru}.`,`${sub.s} → ${f}: ${rule(sub.g).uz}.`,`${sub.s} → ${f}: ${rule(sub.g).en}.`)}};
 // --- вписать форму: инфинитив в скобках (иногда «Я» от имени героя)
 B.vf=(first)=>{
  const insV=I(VS+" глагол в прошедшем времени. Feʼlni oʻtgan zamonda yozing.",VS+" глагол в прошедшем времени. Write the verb in the past tense.",VS+" глагол в прошедшем времени.");
  const fp=first===undefined?pk([false,true]):first;
  if(fp){const sub=pk(HEROES);const act=pk(sub.acts);const f=past(act[0],sub.g);
   return {t:"type",q:[insV,`${sub.s}: «Вчера я … ${act[1]}.» (${act[0]})`],a:[f],ns:1,why:Y(`${sub.s}: ${rule(sub.g).ru} → ${f}.`,`${sub.s}: ${rule(sub.g).uz} → ${f}.`,`${sub.s}: ${rule(sub.g).en} → ${f}.`)}}
  const sub=pk(SUBJ);const act=pk(sub.acts);const t=pk(TIMES);const f=past(act[0],sub.g);const q=((t&&sub.pron)?lc1(sub.s):sub.s);
  return {t:"type",q:[insV,`${t} ${q} … ${act[1]}. (${act[0]})`],a:[f],ns:1,why:Y(`${sub.s} → ${f}: ${rule(sub.g).ru}.`,`${sub.s} → ${f}: ${rule(sub.g).uz}.`,`${sub.s} → ${f}: ${rule(sub.g).en}.`)}};
 // --- кто говорит: он или она
 B.kt=()=>{const g=pk(["m","f"]);const sub=pk(SUBJ.filter(x=>x.pron&&x.g===g));const act=pk(sub.acts);const f=past(act[0],g);
  const m=mk(["он","она"],g==="m"?"он":"она");
  return {t:"choice",q:[I(CH+". Кто говорит? Kim gapiryapti?",CH+". Кто говорит? Who is speaking?",CH+". Кто говорит?"),`«Я ${f} ${act[1]}.»`],o:m.o,a:m.a,ns:1,why:Y(`«${f}» → ${g==="m"?"он":"она"} (${rule(g).ru}).`,`«${f}» → ${g==="m"?"он (erkak)":"она (ayol)"} (${rule(g).uz}).`,`«${f}» → ${g==="m"?"он (a man)":"она (a woman)"} (${rule(g).en}).`)}};
 // --- какой глагол подходит по смыслу
 B.ws=()=>{const x=pk(WS);const sub=byName(pk(x[3]));const g=sub.g;const wrong=sh(x[2]).slice(0,2);
  const right=past(x[1],g);const m=mk([right,...wrong.map(v=>past(v,g))],right);
  return {t:"choice",q:[insW,`${pk(TIMES)} ${sub.s} … ${x[0]}.`],o:m.o,a:m.a,ns:1,why:Y(`${x[0]} → ${right}. ${sub.s}: ${rule(g).ru}.`,`${x[0]} → ${right}. ${sub.s}: ${rule(g).uz}.`,`${x[0]} → ${right}. ${sub.s}: ${rule(g).en}.`)}};
 // --- ходил или ездил
 B.he=()=>{const x=pk(HE);const sub=byName(pk(x[2]));const g=sub.g;const right=past(x[1],g);const m=mk([past("ходить",g),past("ездить",g)],right);
  return {t:"choice",q:[insW,`Вчера ${sub.s} … ${x[0]}.`],o:m.o,a:m.a,ns:1,why:Y(`${x[1]==="ходить"?"пешком → ходил":"на транспорте → ездил"}: ${right}.`,`${x[1]==="ходить"?"piyoda → ходил":"transportda → ездил"}: ${right}.`,`${x[1]==="ходить"?"on foot → ходил":"by transport → ездил"}: ${right}.`)}};
 // --- вчера или сейчас: прошедшее или настоящее
 B.tm=()=>{const sub=pk(HEROES);const act=pk(sub.acts);const past_=pk([true,false]);const f=past(act[0],sub.g);const pr=PRES[act[0]];
  const m=mk([f,pr],past_?f:pr);
  return {t:"choice",q:[insF,`${past_?"Вчера":"Сейчас"} ${sub.s} … ${act[1]}.`],o:m.o,a:m.a,ns:1,why:past_?Y(`Вчера → прошедшее время: ${f}.`,`Вчера → oʻtgan zamon: ${f}.`,`Вчера (yesterday) → the past tense: ${f}.`):Y(`Сейчас → настоящее время: ${pr}.`,`Сейчас → hozirgi zamon: ${pr}.`,`Сейчас (now) → the present tense: ${pr}.`)}};
 // --- порядок слов
 const ordQ=I(A("Соста'вьте предложе'ние. Пе'рвое сло'во — с большо'й бу'квы. Gap tuzing. Birinchi soʻz — bosh harf bilan."),A("Соста'вьте предложе'ние. Пе'рвое сло'во — с большо'й бу'квы. Make a sentence. The first word has a capital letter."),"Составьте предложение. Первое слово — с большой буквы.");
 B.ord=()=>{const sub=pk(HEROES.concat(SUBJ.filter(x=>!x.hero&&!x.pron)));const act=pk(sub.acts);const useT=pk([true,true,false]);const v=past(act[0],sub.g);const tail=act[1]?act[1].split(" "):[];
  const w=[sub.s];if(useT)w.push("вчера");w.push(v,...tail);const T=tail.join(" ");
  const a=useT?[[sub.s,"вчера",v,T],["вчера",sub.s,v,T],[sub.s,v,"вчера",T],[sub.s,v,T,"вчера"]]:[[sub.s,v,T]];
  return {t:"order",q:ordQ,w,a:a.map(x=>x.filter(Boolean).join(" ")),end:".",why:Y("Порядок: кто — что делал(а) — что или где. Слово «вчера» может стоять в начале, после «кто?», после глагола или в конце.","Tartib: kim — nima qildi — nima yoki qayerda. «Вчера» soʻzi boshida, «kim?» dan keyin, feʼldan keyin yoki oxirida turishi mumkin.","Order: who — what he/she did — what or where. The word «вчера» can stand first, after «who?», after the verb or at the end.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударе'ние? Urgʻu qayerda?"),A("Где ударе'ние? Where is the stress?"),A("Где ударе'ние?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(82);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Форма: -л, -ла, -ли","Shakl: -л, -ла, -ли","Form: -л, -ла, -ли"],["vf","Впиши форму","Shaklni yozing","Type the form"],["kt","Кто говорит?","Kim gapiryapti?","Who is speaking?"],["ws","Какой глагол?","Qaysi feʼl?","Which verb?"],["he","Ходил или ездил?","Ходил yoki ездил?","Ходил or ездил?"],["tm","Вчера или сейчас?","Вчера yoki сейчас?","Вчера or сейчас?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");if(seen.has(sg)){if(tries>2000)break;continue}seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,i=>i===13?BT_.fm(false,"n"):BT_.fm(i%5===4));
 addN("vf",14,i=>BT_.vf(i%2===0));
 addN("kt",14,()=>BT_.kt());
 addN("ws",14,()=>BT_.ws());
 addN("he",14,()=>BT_.he());
 addN("tm",14,()=>BT_.tm());
 addN("ord",13,()=>BT_.ord());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const key=x=>JSON.stringify(x.w&&x.t==="order"?x.w:x.q?x.q[x.q.length-1]:x.tw);
 const add=fn=>{let o;for(let i=0;i<200;i++){o=fn();if(!T.some(x=>key(x)===key(o)))break}T.push(o)};
 [()=>B.fm(false),()=>B.fm(false),()=>B.fm(true),()=>B.vf(true),()=>B.vf(false),()=>B.kt(),()=>B.kt(),()=>B.ws(),()=>B.ws(),()=>B.he(),()=>B.tm(),()=>B.tm(),()=>B.ord(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Мария студентка. Она живёт в Ташкенте. В субботу утром она слушала музыку и отдыхала дома. Днём она ходила в магазин. Потом она ездила на метро в парк. Там она гуляла и фотографировала. Вечером Мария читала книгу. В воскресенье она писала письмо и смотрела фильм. Она не рисовала.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I(A("Так? Matnda shundaymi?"),A("Так? Is it so in the text?"),A("Так?"))],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 0, 1
 tf("Мария живёт в Самарканде.",1,"В тексте: «Она живёт в Ташкенте».","Matnda: «Она живёт в Ташкенте».","In the text: «Она живёт в Ташкенте».");
 tf("Утром Мария слушала музыку.",0,"В тексте: «В субботу утром она слушала музыку».","Matnda: «В субботу утром она слушала музыку».","In the text: «В субботу утром она слушала музыку».");
 tf("Днём Мария ходила в магазин.",0,"В тексте: «Днём она ходила в магазин».","Matnda: «Днём она ходила в магазин».","In the text: «Днём она ходила в магазин».");
 tf("Мария читала книгу утром.",1,"В тексте: «Вечером Мария читала книгу».","Matnda: «Вечером Мария читала книгу».","In the text: «Вечером Мария читала книгу».");
 tf("Мария не рисовала.",0,"В тексте: «Она не рисовала».","Matnda: «Она не рисовала».","In the text: «Она не рисовала».");
 tf("В воскресенье Мария читала книгу.",1,"В тексте: «В воскресенье она писала письмо и смотрела фильм».","Matnda: «В воскресенье она писала письмо и смотрела фильм».","In the text: «В воскресенье она писала письмо и смотрела фильм».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Что Мария делала утром?",["Ходила в магазин.","Слушала музыку и отдыхала.","Читала книгу."],1,"В тексте: «слушала музыку и отдыхала дома».","Matnda: «слушала музыку и отдыхала дома».","In the text: «слушала музыку и отдыхала дома».");
 c("Куда Мария ходила днём?",["В парк.","В библиотеку.","В магазин."],2,"В тексте: «Днём она ходила в магазин».","Matnda: «Днём она ходила в магазин».","In the text: «Днём она ходила в магазин».");
 c("Как Мария ездила в парк?",["На автобусе.","На метро.","Пешком."],1,"В тексте: «ездила на метро в парк».","Matnda: «ездила на метро в парк».","In the text: «ездила на метро в парк».");
 c("Что Мария делала в парке?",["Гуляла и фотографировала.","Рисовала и танцевала.","Читала и писала."],0,"В тексте: «Там она гуляла и фотографировала».","Matnda: «Там она гуляла и фотографировала».","In the text: «Там она гуляла и фотографировала».");
 c("Когда Мария читала книгу?",["Утром.","Днём.","Вечером."],2,"В тексте: «Вечером Мария читала книгу».","Matnda: «Вечером Мария читала книгу».","In the text: «Вечером Мария читала книгу».");
 c("Что Мария делала в воскресенье?",["Писала письмо и смотрела фильм.","Слушала музыку.","Гуляла в парке."],0,"В тексте: «В воскресенье она писала письмо и смотрела фильм».","Matnda: «В воскресенье она писала письмо и смотрела фильм».","In the text: «В воскресенье она писала письмо и смотрела фильм».");
 c("Где живёт Мария?",["В Самарканде.","В Ташкенте.","В Лондоне."],1,"В тексте: «Она живёт в Ташкенте».","Matnda: «Она живёт в Ташкенте».","In the text: «Она живёт в Ташкенте».");
 c("Что Мария не делала?",["Не гуляла.","Не рисовала.","Не читала."],1,"В тексте: «Она не рисовала».","Matnda: «Она не рисовала».","In the text: «Она не рисовала».");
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
 debug:{bank,buildTRKI,resolve,SUBJ,WS,HE,STRS,past}
};
});

/* Генераторы урока A2-9.2 «Пойду, поеду; пошёл, поехал» (модуль A2-9 «Идти и ехать»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов по тексту «Пятница»).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Будущее и прошедшее противопоставляются только с «завтра» и «вчера»; «пойду» и «поеду» — по подсказке (пешком / на поезде, на автобусе, на метро); «пошёл» и «ходил» — по фразам «его нет дома» и «сейчас он дома».
   Прошедшее время — только с названным подлежащим (имя, «мы», «они»): «я» и «ты» не берутся, чтобы не спрашивать род. Не берутся: «шёл, ехал», приставки при-/у-/в-/вы-, «лететь», «нести», «возить».
   Сцены — по базе героев и их местам (NM: w — куда ходят пешком, r — куда ездят): Нодира, Алишер, Ахмад, Кейт, Реза, Анна; метро только в Ташкенте, дети не едут одни в другие города; Данил и Саша не берутся. Расписаний, цен и времени в пути нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит движок по словарю урока (LESSON.stress). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFT=IN("Выберите слово. Смотрите: «завтра» или «вчера».","Soʻzni tanlang. Qarang: «завтра» yoki «вчера».","Choose the word. Look: «завтра» or «вчера».");
const INPP=IN("Выберите слово. Смотрите: пешком или на транспорте.","Soʻzni tanlang. Qarang: piyoda yoki transportda.","Choose the word. Look: on foot or by transport.");
const INFM=IN("Выберите слово. Смотрите на «кто?».","Soʻzni tanlang. «Кто?» ga qarang.","Choose the word. Look at «кто?».");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «что сделать?».","Soʻzni kerakli shaklda yozing. Qavsda — «что сделать?» soʻzi.","Type the word in the right form. In brackets — the «что сделать?» word.");
const INPG=IN("Выберите слово. Смотрите: «нет дома» или «дома».","Soʻzni tanlang. Qarang: «нет дома» yoki «дома».","Choose the word. Look: «нет дома» or «дома».");
const ING=IN("Выберите слово: он, она или они?","Soʻzni tanlang: он, она yoki они?","Choose the word: он, она or они?");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// подлежащие: s — слово, g — «m», «f», «p» (мн.ч.), pr — местоимение, gen — «нет дома» (кого нет), 1 — только прошедшее/будущее с именем; f — будущее по лицу
const PER={
 "я":{pr:"я",ft:0},"ты":{pr:"ты",ft:1},"он":{pr:"он",ft:2},"она":{pr:"она",ft:2},"мы":{pr:"мы",ft:3},"вы":{pr:"вы",ft:4},"они":{pr:"они",ft:5}
};
// места героев (по базе docs/rki-geroi): самаркандцы (Нодира, Алишер, Ахмад) едут в другие города, ташкентцы (Кейт, Реза, Анна) — в Самарканд и Бухару; метро — только в Ташкенте;
// дети (Алишер 12, Анна 15) — только по городу и к бабушке, не в другие города; Данил (6) и Саша (5) в заданиях тренажёра не участвуют (только с взрослыми)
const WD={school:["в","школу"],shop:["в","магазин"],park:["в","парк"],mkt:["на","рынок"],stad:["на","стадион"],mus:["в","музей"],kino:["в","кино"]};
const RD_={bux:["в","Бухару","на поезде"],sam:["в","Самарканд","на поезде"],tash:["в","Ташкент","на автобусе"],vokS:["на","вокзал","на автобусе"],vokT:["на","вокзал","на метро"],mktB:["на","рынок","на автобусе"],musM:["в","музей","на метро"],musB:["в","музей","на автобусе"],stadB:["на","стадион","на автобусе"],babB:["к","бабушке","на автобусе"]};
const W=(...k)=>k.map(x=>WD[x]),R=(...k)=>k.map(x=>RD_[x]);
const NM=[
 {s:"Нодира",g:"f",ft:2,pr:"она",gen:"её",w:W("shop","park","mkt","mus","kino"),r:R("bux","tash","vokS","mktB","musB","babB")},
 {s:"Алишер",g:"m",ft:2,pr:"он",gen:"его",w:W("school","shop","park","stad","kino"),r:R("stadB","babB","mktB")},
 {s:"Ахмад",g:"m",ft:2,pr:"он",gen:"его",w:W("shop","park","mkt","mus","kino"),r:R("bux","tash","vokS","mktB","musB")},
 {s:"Кейт",g:"f",ft:2,pr:"она",gen:"её",w:W("school","shop","park","mkt","mus","kino"),r:R("sam","bux","vokT","musM","mktB")},
 {s:"Реза",g:"m",ft:2,pr:"он",gen:"его",w:W("shop","park","mkt","mus","kino"),r:R("sam","bux","vokT","musM","mktB")},
 {s:"Анна",g:"f",ft:2,pr:"она",gen:"её",w:W("school","shop","park","mus","kino"),r:R("musM","mktB","babB","stadB")},
 {s:"Нодира и Алишер",g:"p",ft:5,pr:"они",gen:"их",w:W("shop","park","kino","stad","mus"),r:R("babB","stadB","mktB","tash")},
 {s:"Кейт и Реза",g:"p",ft:5,pr:"они",gen:"их",w:W("shop","park","mus","kino"),r:R("sam","bux","vokT","musM")},
 {s:"мы",g:"p",ft:3,pr:"мы",gen:"нас",w:W("school","shop","park","mkt","stad","mus","kino"),r:R("bux","sam","tash","vokS","mktB","babB","stadB")},
 {s:"они",g:"p",ft:5,pr:"они",gen:"их",w:W("school","shop","park","mkt","stad","mus","kino"),r:R("bux","sam","tash","vokS","mktB","babB","stadB")}
];
const GEN=NM[8];   // «я, ты, вы…»: общий набор мест, без метро
// формы глаголов: fut — шесть лиц (я, ты, он/она, мы, вы, они), past — [м, ж, мн.]
const V={
 go:{inf:"пойти",fut:["пойду","пойдёшь","пойдёт","пойдём","пойдёте","пойдут"],past:["пошёл","пошла","пошли"],hab:["ходил","ходила","ходили"]},
 rd:{inf:"поехать",fut:["поеду","поедешь","поедет","поедем","поедете","поедут"],past:["поехал","поехала","поехали"],hab:["ездил","ездила","ездили"]}
};
const gi=g=>g==="m"?0:g==="f"?1:2;
const TRIPS=s=>{const seen=new Set();return s.r.map(x=>[x[0],x[1]]).filter(x=>{const k=x.join(" ");if(seen.has(k))return false;seen.add(k);return true})};
const pl=a=>a[0]+" "+a[1];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const ph=x=>x[2]?pl(x)+" "+x[2]:pl(x)+" пешком";
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["пойду'","пое'ду","пошла'","пошли'","пое'хал","пое'хали","отпра'вился","Бухару'","пешко'м","по'езд","биле'т","вокза'л","музе'й","авто'бус","пойду'т","пое'дут","пое'дем"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // выбрать подлежащее и тип пути
 const pickS=()=>pk(NM);
 const pickV=()=>pk(["go","rd"]);
 const placeFor=(v,s)=>v==="go"?pk(s.w):pk(TRIPS(s));
 const futF=(s,v)=>V[v].fut[s.ft];
 const pastF=(s,v)=>V[v].past[gi(s.g)];
 const habF=(s,v)=>V[v].hab[gi(s.g)];
 // --- будущее или прошедшее
 B.ft=()=>{const s=pickS();const v=pickV();const pa=placeFor(v,s);const fut=pk([0,1])===0;
  const cor=fut?futF(s,v):pastF(s,v),wr=fut?pastF(s,v):futF(s,v);const m=mk([cor,wr],cor);
    const sig=fut?pk(["Завтра","Завтра вечером"]):pk(["Вчера","Вчера вечером"]);
  return {t:"choice",q:[INFT,`${sig} ${s.s} … ${pl(pa)}.`],o:m.o,a:m.a,
   why:fut?Y(`«${sig}» — будущее: ${cor}.`,`«${sig}» — kelasi zamon: ${cor}.`,`«${sig}» is the future: ${cor}.`):Y(`«${sig}» — прошедшее: ${cor}.`,`«${sig}» — oʻtgan zamon: ${cor}.`,`«${sig}» is the past: ${cor}.`)}};
 // --- пойду или поеду
 B.pp=()=>{const s=pickS();const walk=pk([0,1])===0;const x=walk?pk(s.w):pk(s.r);
  const cor=walk?futF(s,"go"):futF(s,"rd"),wr=walk?futF(s,"rd"):futF(s,"go");const m=mk([cor,wr],cor);
  return {t:"choice",q:[INPP,`Завтра ${s.s} … ${ph(x)}.`],o:m.o,a:m.a,
   why:walk?Y(`«пешком» — пойти: ${cor}.`,`«пешком» (piyoda) — пойти: ${cor}.`,`«пешком» (on foot) — пойти: ${cor}.`):Y(`«${x[2]}» — поехать: ${cor}.`,`«${x[2]}» — transportda: поехать: ${cor}.`,`«${x[2]}» — by transport: поехать: ${cor}.`)}};
 // --- форма по лицу
 B.fm=()=>{const keys=["я","ты","мы","вы","они","он","она"];const k=pk(keys);const v=pickV();const pa=placeFor(v,GEN);const fi=PER[k].ft;
  const forms=V[v].fut;const cor=forms[fi];const wrong=sh(forms.filter((f,i)=>i!==fi&&f!==cor)).slice(0,2);const m=mk([cor,...wrong],cor);
  const sig=v==="go"&&pa?"":"";
  return {t:"choice",q:[INFM,`Завтра ${k} … ${v==="go"?pl(pa)+" пешком":pl(pa)}.`],o:m.o,a:m.a,
   why:Y(`${k} → ${cor}.`,`${k} → ${cor}.`,`${k} → ${cor}.`)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const v=pickV();const fut=pk([0,1])===0;
  if(fut){const pa=placeFor(v,GEN);const k=pk(["я","ты","мы","вы","они"]);const cor=V[v].fut[PER[k].ft];const alt=cor.replace("ё","е");
   return {t:"type",q:[INV,`Завтра ${k} … ${v==="go"?pl(pa)+" пешком":pl(pa)}. (${V[v].inf})`],a:alt===cor?[cor]:[cor,alt],why:Y(`${k} → ${cor}.`,`${k} → ${cor}.`,`${k} → ${cor}.`)}}
  const s=pk(NM.filter(z=>z.s!=="мы"));const pa=placeFor(v,s);const cor=pastF(s,v);const alt=cor.replace("ё","е");
  return {t:"type",q:[INV,`Вчера ${s.s} … ${pl(pa)}. (${V[v].inf})`],a:alt===cor?[cor]:[cor,alt],why:Y(`${s.s} → ${cor}.`,`${s.s} → ${cor}.`,`${s.s} → ${cor}.`)}};
 // --- пошёл или ходил
 B.pg=()=>{const s=pk(NM.filter(z=>z.s!=="мы"));const v=pickV();const pa=placeFor(v,s);const away=pk([0,1])===0;
  const cor=away?pastF(s,v):habF(s,v),wr=away?habF(s,v):pastF(s,v);const m=mk([cor,wr],cor);
  const ph2=away?`Сегодня утром ${s.s} … ${pl(pa)}. Сейчас ${s.gen} нет дома.`:`Вчера ${s.s} … ${pl(pa)}. Сейчас ${s.pr} дома.`;
  return {t:"choice",q:[INPG,ph2],o:m.o,a:m.a,
   why:away?Y(`«нет дома» — отправился: ${cor}.`,`«нет дома» — yoʻlga chiqdi: ${cor}.`,`«нет дома» — set off: ${cor}.`):Y(`«дома» — был там, сейчас дома: ${cor}.`,`«дома» — borib keldi: ${cor}.`,`«дома» — went and came back: ${cor}.`)}};
 // --- род и число
 B.gn=()=>{const s=pk(NM.filter(z=>z.s!=="мы"));const v=pickV();const pa=placeFor(v,s);const all=V[v].past;const cor=pastF(s,v);const m=mk(all,cor);
  return {t:"choice",q:[ING,`Вчера ${s.s} … ${pl(pa)}.`],o:m.o,a:m.a,
   why:Y(`${s.s} → ${s.pr} → ${cor}.`,`${s.s} → ${s.pr} → ${cor}.`,`${s.s} → ${s.pr} → ${cor}.`)}};
 // --- порядок слов
 B.ord=()=>{const s=pk(NM.filter(z=>z.s!=="они"&&z.s!=="мы"));const v=pickV();const pa=placeFor(v,s);const fut=pk([0,1])===0;
  const verb=fut?futF(s,v):pastF(s,v);const time=fut?"завтра":"вчера";
  const subj=s.s.split(" ");const place=pa;
  const tiles=[cap(time),...subj,verb,place[0],place[1]];
  const as=[tiles.join(" "),[...subj,time,verb,place[0],place[1]].join(" "),[...subj,verb,place[0],place[1],time].join(" ")];
  const t2=[...tiles];
  return {t:"order",q:INO,w:sh([time,...subj,verb,place[0],place[1]].map((x,i)=>i===0?cap(x):x)),a:as,end:".",
   why:Y(`${as[0]}.`,`${as[0]}.`,`${as[0]}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(292);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["ft","Бу'дущее и проше'дшее","Kelasi va oʻtgan zamon","Future and past"],["pp","Пойду' или пое'ду?","Пойду' yoki пое'ду?","Пойду' or пое'ду?"],["fm","Фо'рма по ли'цу","Shaxs boʻyicha shakl","The form by person"],["vf","Вста'вьте сло'во","Soʻzni yozing","Type the word"],["pg","Пошёл или ходи'л?","Пошёл yoki ходи'л?","Пошёл or ходи'л?"],["gn","Он, она' или они'","Он, она' yoki они'","Он, она' or они'"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ft",14,()=>BT_.ft());
 addN("pp",14,()=>BT_.pp());
 addN("fm",14,()=>BT_.fm());
 addN("vf",14,()=>BT_.vf());
 addN("pg",14,()=>BT_.pg());
 addN("gn",14,()=>BT_.gn());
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
 [()=>B.ft(),()=>B.ft(),()=>B.pp(),()=>B.pp(),()=>B.fm(),()=>B.fm(),()=>B.vf(),()=>B.vf(),()=>B.pg(),()=>B.pg(),()=>B.gn(),()=>B.gn(),()=>B.ord(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 0, 1
 tf("Сегодня суббота.",1,"В тексте: «Сегодня пятница».","Matnda: «Сегодня пятница».","In the text: «Сегодня пятница».");
 tf("Алишер пошёл в школу.",0,"В тексте: «Алишер пошёл в школу».","Matnda: «Алишер пошёл в школу».","In the text: «Алишер пошёл в школу».");
 tf("Вчера Ахмад ездил в Бухару.",0,"В тексте: «Ахмад ездил в Бухару».","Matnda: «Ахмад ездил в Бухару».","In the text: «Ахмад ездил в Бухару».");
 tf("Сейчас Ахмад в пути.",1,"В тексте: «Сейчас Ахмад уже дома».","Matnda: «Сейчас Ахмад уже дома».","In the text: «Сейчас Ахмад уже дома».");
 tf("Завтра Нодира пойдёт в музей.",0,"В тексте: «Я пойду в музей».","Matnda: «Я пойду в музей».","In the text: «Я пойду в музей».");
 tf("Алишер пойдёт в музей.",1,"В тексте: «Алишер пойдёт на стадион».","Matnda: «Алишер пойдёт на стадион».","In the text: «Алишер пойдёт на стадион».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Куда пошёл Алишер?",["На работу.","В школу.","На рынок."],1,"В тексте: «Алишер пошёл в школу».","Matnda: «Алишер пошёл в школу».","In the text: «Алишер пошёл в школу».");
 c("Куда пошла мама?",["На работу.","В магазин.","В музей."],0,"В тексте: «мама пошла на работу».","Matnda: «мама пошла на работу».","In the text: «мама пошла на работу».");
 c("Кто ездил в Бухару?",["Нодира.","Алишер.","Ахмад."],2,"В тексте: «Ахмад ездил в Бухару».","Matnda: «Ахмад ездил в Бухару».","In the text: «Ахмад ездил в Бухару».");
 c("Куда Нодира ходила вчера?",["В музей.","В магазин.","В школу."],1,"В тексте: «Вчера я ходила в магазин».","Matnda: «Вчера я ходила в магазин».","In the text: «Вчера я ходила в магазин».");
 c("Где сейчас Ахмад?",["Дома.","В Бухаре.","В музее."],0,"В тексте: «Сейчас Ахмад уже дома».","Matnda: «Сейчас Ахмад уже дома».","In the text: «Сейчас Ахмад уже дома».");
 c("Когда они пойдут в музей?",["Вечером.","Утром.","Вчера."],1,"В тексте: «Мы пойдём утром».","Matnda: «Мы пойдём утром».","In the text: «Мы пойдём утром».");
 c("К кому Нодира и Ахмад поедут вечером?",["К другу.","К врачу.","К бабушке и дедушке."],2,"В тексте: «вечером поедем к бабушке и дедушке».","Matnda: «вечером поедем к бабушке и дедушке».","In the text: «вечером поедем к бабушке и дедушке».");
 c("Кто пойдёт на стадион?",["Ахмад.","Алишер.","Нодира."],1,"В тексте: «Алишер пойдёт на стадион».","Matnda: «Алишер пойдёт на стадион».","In the text: «Алишер пойдёт на стадион».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");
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
 debug:{bank,buildTRKI,resolve,NM,V,STRS}
};
});

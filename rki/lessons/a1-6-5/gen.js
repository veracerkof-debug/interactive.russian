/* Генераторы урока A1-6.5 (итог модуля A1-6): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Места, глаголы и подлежащие подобраны по смыслу (SUBJ — взрослые и местоимения; «ехать» не берётся к «урок, лекция, остановка»); героев-детей в заданиях нет.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// место: [Что? (им. п.), «куда?» (вин. п.), «где?» (предл. п.), в/на, ехать можно?, ловушка «+а» для м. р.]
const PLC=[
 ["школа","школу","школе","в",1],["парк","парк","парке","в",1],["магазин","магазин","магазине","в",1],["университет","университет","университете","в",1],
 ["библиотека","библиотеку","библиотеке","в",1],["аптека","аптеку","аптеке","в",1],["больница","больницу","больнице","в",1],["банк","банк","банке","в",1],
 ["театр","театр","театре","в",1],["музей","музей","музее","в",1],
 ["работа","работу","работе","на",1],["рынок","рынок","рынке","на",1],["вокзал","вокзал","вокзале","на",1],["остановка","остановку","остановке","на",0],
 ["лекция","лекцию","лекции","на",0],["урок","урок","уроке","на",0],["почта","почту","почте","на",1],["станция","станцию","станции","на",1],
 ["выставка","выставку","выставке","на",1],["концерт","концерт","концерте","на",1],["экскурсия","экскурсию","экскурсии","на",1],["площадь","площадь","площади","на",1]
].map(x=>({nom:x[0],acc:x[1],prp:x[2],pr:x[3],ride:x[4],same:x[0]===x[1]}));
const PLK=PLC.filter(p=>p.nom!=="площадь");                  // «куда?» с выбором формы: у «площади» вин. п. = им. п. (не берём)
// подлежащие: [слово, номер формы глагола]
const SUBJ=[["Я",0],["Ты",1],["Он",2],["Она",2],["Мы",3],["Вы",4],["Они",5]];   // только местоимения: у героев свои привычки (канон модуля), случайные пары им не подходят
const V=name=>LESSON.verbs.find(v=>v[0]===name)[1];
const VG={go:["идти","ходить"],ride:["ехать","ездить"]};
const NOW=["Сейчас"],HAB=["Каждый день","Часто","Всегда"];
const HABP=["школа","университет","работа","магазин","рынок","парк","библиотека","урок","лекция"];   // привычные места: туда ходят и ездят регулярно (не «Всегда я хожу в больницу»)
const TRN=["на автобусе","на метро","на машине"];
const PRON=["Я","Ты","Он","Она","Мы","Вы","Они"];
const sj=s=>PRON.includes(s[0])?s[0].toLowerCase():s[0];       // в середине предложения местоимение — с маленькой буквы
const DIRS=["прямо","налево","направо"];
const ARR={"прямо":"↑","налево":"←","направо":"→"};
const STRS=["куда'","идти'","ходи'ть","е'хать","е'здить","пешко'м","домо'й","пря'мо","нале'во","напра'во","пло'щадь","далеко'","бли'зко","поверни'те","иду'","хожу'","е'ду","е'зжу"];
const whyForm=(p)=>p.same?Y(`«${p.nom}» — не меняется (как «Я вижу ${p.nom}»). Ловушки: «${p.prp}» — это «где?».`,`«${p.nom}» — oʻzgarmaydi («Я вижу ${p.nom}» kabi). «${p.prp}» — bu «где?» (qayerda).`,`«${p.nom}» does not change (like «Я вижу ${p.nom}»). «${p.prp}» is the «где?» form.`)
 :Y(`«куда?»: ${p.nom} → ${p.acc} (-а → -у, -я → -ю). «${p.prp}» — это «где?».`,`«куда?»: ${p.nom} → ${p.acc} (-а → -у, -я → -ю). «${p.prp}» — bu «где?» (qayerda).`,`«куда?»: ${p.nom} → ${p.acc} (-а → -у, -я → -ю). «${p.prp}» is the «где?» form.`);
const whyGo=(inf,form,hab)=>hab?Y(`«каждый день, часто, всегда» → ${VG[inf==="go"?"go":"ride"][1]}: ${form}.`,`«каждый день, часто, всегда» → ${VG[inf==="go"?"go":"ride"][1]}: ${form} (odatda, borib-kelib).`,`«каждый день, часто, всегда» → ${VG[inf==="go"?"go":"ride"][1]}: ${form} (regularly, there and back).`)
 :Y(`«сейчас» → ${VG[inf==="go"?"go":"ride"][0]}: ${form}.`,`«сейчас» → ${VG[inf==="go"?"go":"ride"][0]}: ${form} (hozir, bir tomonga).`,`«сейчас» → ${VG[inf==="go"?"go":"ride"][0]}: ${form} (now, one way).`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 const insW=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
 const subj=()=>pk(SUBJ);
 const dest=(p,kind)=>kind==="ride"?pk(PLC.filter(x=>x.ride&&x.nom!=="площадь")):p;
 const place=(kind)=>kind==="ride"?pk(PLC.filter(x=>x.ride)):pk(PLC);
 // --- куда? форма (выбор из трёх)
 B.kd=(p0)=>{const p=p0||pk(PLK);const s=subj();const kind=p.ride&&pk([true,false])?"ride":"go";const f=V(VG[kind][0])[s[1]];
  const m=mk(p.same?[p.acc,p.prp]:[p.acc,p.prp,p.nom],p.acc);   // родительного (-а) нет: ученик его не знает
  return {t:"choice",q:[insF,`${s[0]} ${f} ${p.pr} … (${p.nom}).`],o:m.o,a:m.a,ns:1,why:whyForm(p)}};
 // --- в или на?
 B.vn=(p0)=>{const p=p0||pk(PLC);const s=subj();const kind=p.ride&&pk([true,false])?"ride":"go";const f=V(VG[kind][0])[s[1]];
  const m=mk(["в","на"],p.pr);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: «в» yoki «на».",CH+". Choose the word: «в» or «на».",CH+". Выберите слово: «в» или «на»."),`${s[0]} ${f} … ${p.acc}.`],o:m.o,a:m.a,ns:1,
   why:Y(`«${p.pr} ${p.acc}»: так же, как «${p.pr} ${p.prp}» (где?). Слово и «${p.pr}» учим вместе.`,`«${p.pr} ${p.acc}»: «${p.pr} ${p.prp}» (где?) dagidek. Soʻz va «${p.pr}» ni birga yodlang.`,`«${p.pr} ${p.acc}»: the same as «${p.pr} ${p.prp}» (where?). Learn the word and «${p.pr}» together.`)}};
 // --- где? или куда?
 B.gd=(w0)=>{const w=w0!==undefined?w0:pk([0,1,2,3]);const s=pk(SUBJ);
  const p=pk(PLC);const kind=p.ride&&pk([true,false])?"ride":"go";let txt,isK;
  if(w===0){txt=`${s[0]} ${V(VG[kind][0])[s[1]]} ${p.pr} ${p.acc}.`;isK=1}
  else if(w===1){txt=`${s[0]} ${p.pr} ${p.prp}.`;isK=0}
  else if(w===2){txt=`${s[0]} ${V(VG[kind][0])[s[1]]} домой.`;isK=1}
  else {txt=`${s[0]} дома.`;isK=0}
  const m=mk(["Где?","Куда?"],isK?"Куда?":"Где?");
  return {t:"choice",q:[I(CH+". Savol: «Где?» yoki «Куда?».",CH+". The question: «Где?» or «Куда?».",CH+". Вопрос: «Где?» или «Куда?»."),txt],o:m.o,a:m.a,ns:1,
   why:isK?Y("Есть движение (идти, ехать) → «Куда?».","Harakat bor (идти, ехать) → «Куда?» (qayerga).","There is movement (идти, ехать) → «Куда?» (where to).")
    :Y("Нет движения: человек уже на месте → «Где?».","Harakat yoʻq: odam joyida → «Где?» (qayerda).","No movement: the person is already there → «Где?».")}};
 // --- идти / ходить, ехать / ездить: выбор по словам «сейчас» и «каждый день»
 B.ih=(kind0,hab0)=>{const kind=kind0||pk(["go","ride"]);const hab=hab0!==undefined?hab0:pk([true,false]);const s=subj();
  const p=pk(PLC.filter(x=>(kind!=="ride"||x.ride)&&x.nom!=="площадь"&&(!hab||HABP.includes(x.nom))));
  const v1=V(VG[kind][0])[s[1]],v2=V(VG[kind][1])[s[1]];const mark=hab?pk(HAB):pk(NOW);
  const tail=kind==="ride"&&pk([true,false])?` ${pk(TRN)}`:"";
  const m=mk([v1,v2],hab?v2:v1);
  return {t:"choice",q:[insF,`${mark} ${sj(s)} … ${p.pr} ${p.acc}${tail}.`],o:m.o,a:m.a,ns:1,why:whyGo(kind,hab?v2:v1,hab)}};
 // --- глагол в нужной форме (ввод)
 B.vf=(inf0,s0)=>{const kinds=["идти","ходить","ехать","ездить"];const inf=inf0||pk(kinds);const kind=(inf==="идти"||inf==="ходить")?"go":"ride";const hab=(inf==="ходить"||inf==="ездить");const s=s0||subj();
  const p=pk(PLC.filter(x=>(kind!=="ride"||x.ride)&&x.nom!=="площадь"&&(!hab||HABP.includes(x.nom))));const mark=hab?pk(HAB):pk(NOW);
  const f=V(inf)[s[1]];
  return {t:"type",q:[I(VS+". Feʼlni kerakli shaklda yozing.",VS+". Write the verb in the right form.",VS+". Впишите глагол в нужной форме."),`${mark} ${sj(s)} … (${inf}) ${p.pr} ${p.acc}.`],a:[f],ns:1,
   why:Y(`${s[0]} → ${f} (${inf}).`,`${s[0]} → ${f} (${inf}).`,`${s[0]} → ${f} (${inf}).`)}};
 // --- пешком или на транспорте (по глаголу)
 B.tp=(kind0)=>{const kind=kind0||pk(["go","ride"]);const s=subj();const v=V(VG[kind][pk([0,1])])[s[1]];const tr=pk(TRN);
  const right=kind==="go"?"пешком":tr;const m=mk(["пешком",tr],right);
  return {t:"choice",q:[insW,`${s[0]} ${v} …`],o:m.o,a:m.a,ns:1,
   why:kind==="go"?Y(`идти, ходить — на ногах: пешком.`,`идти, ходить — oyoqda: пешком.`,`идти, ходить — on foot: пешком.`):Y(`ехать, ездить — на транспорте: ${tr}.`,`ехать, ездить — transportda: ${tr}.`,`ехать, ездить — by vehicle: ${tr}.`)}};
 // --- направление: стрелка → слово, слово → стрелка
 B.dr=(d0,v0)=>{const way=v0!==undefined?v0:pk([0,1,2]);const d=d0||(way===2?pk(["налево","направо"]):pk(DIRS));
  if(way===2){const d2=d==="прямо"?"налево":d;const pl=pk(["вокзал","площадь","остановка","рынок","школа","парк","магазин","библиотека"]);const m=mk(["налево","направо"],d2);
   return {t:"choice",q:[insW,`${cap(pl)} там ${ARR[d2]}. Поверните …`],o:m.o,a:m.a,ns:1,why:Y(`${ARR[d2]} = ${d2}.`,`${ARR[d2]} = ${d2} (${d2==="налево"?"chapga":"oʻngga"}).`,`${ARR[d2]} = ${d2} (${d2==="налево"?"to the left":"to the right"}).`)}}
  if(way===0){const verb=d==="прямо"?"Идите":"Поверните";const m=mk(DIRS.slice(),d);
   return {t:"choice",q:[insW,`${verb} … ${ARR[d]}`],o:m.o,a:m.a,ns:1,why:Y(`${ARR[d]} = ${d}.`,`${ARR[d]} = ${d} (${d==="прямо"?"toʻgʻri":d==="налево"?"chapga":"oʻngga"}).`,`${ARR[d]} = ${d} (${d==="прямо"?"straight on":d==="налево"?"to the left":"to the right"}).`)}}
  const verb=d==="прямо"?"Идите":"Поверните";const m=mk(["←","→","↑"],ARR[d]);
  return {t:"choice",q:[I(CH+". Strelkani tanlang.",CH+". Choose the arrow.",CH+". Выберите стрелку."),`${verb} ${d}`],o:m.o,a:m.a,ns:1,why:Y(`${d} = ${ARR[d]}.`,`${d} = ${ARR[d]}.`,`${d} = ${ARR[d]}.`)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4]);
  if(k===0){const p=pk(PLC.filter(x=>x.pr==="на"&&["вокзал","площадь","остановка","рынок","почта","станция"].includes(x.nom)));
   return {t:"order",q:ordQ,w:["Как","пройти","на",p.acc],a:[`Как пройти на ${p.acc}`],end:"?",why:Y("Вопрос: «Как пройти на …?».","Savol: «Как пройти на …?».","A question: «Как пройти на …?».")}}
  if(k===1){const s=pk([["ты","идёшь"],["вы","идёте"],["он","идёт"],["мы","идём"]]);const sv=pk([["ты","идёшь"],["вы","едете"],["он","едет"],["мы","едем"]]);const x=pk([s,sv]);
   return {t:"order",q:ordQ,w:["Куда",x[0],x[1]],a:[`Куда ${x[0]} ${x[1]}`,`${cap(x[0])} куда ${x[1]}`],end:"?",why:Y("Вопрос: «Куда ты идёшь?» (можно и «Ты куда идёшь?»).","Savol: «Куда ты идёшь?» («Ты куда идёшь?» ham boʻladi).","A question: «Куда ты идёшь?» («Ты куда идёшь?» is also possible).")}}
  if(k===2){const p=pk(PLC.filter(x=>x.nom!=="площадь"));const s=pk(SUBJ);const kind=p.ride&&pk([true,false])?"ride":"go";const f=V(VG[kind][0])[s[1]];
   return {t:"order",q:ordQ,w:[s[0],f,p.pr,p.acc],a:[`${s[0]} ${f} ${p.pr} ${p.acc}`,`${s[0]} ${p.pr} ${p.acc} ${f}`],end:".",why:Y("Порядок: кто — глагол — куда (можно и «Я в школу иду»).","Tartib: kim — feʼl — qayerga («Я в школу иду» ham boʻladi).","Order: who — verb — where to («Я в школу иду» is also possible).")}}
  if(k===3){const d=pk(DIRS);const w=d==="прямо"?["Идите","прямо"]:["Поверните",d];
   return {t:"order",q:ordQ,w,a:[`${w[0]} ${w[1]}`],end:".",why:Y("Порядок: команда — куда.","Tartib: buyruq — qayerga.","Order: command — direction.")}}
  const s=pk(SUBJ);const kind=pk(["go","ride"]);const tr=pk(TRN);
  return kind==="go"?{t:"order",q:ordQ,w:[s[0],V("идти")[s[1]],"пешком"],a:[`${s[0]} ${V("идти")[s[1]]} пешком`,`${s[0]} пешком ${V("идти")[s[1]]}`],end:".",why:Y("Порядок: кто — глагол — как (можно и «Я пешком иду»).","Tartib: kim — feʼl — qanday («Я пешком иду» ham boʻladi).","Order: who — verb — how («Я пешком иду» is also possible).")}
   :{t:"order",q:ordQ,w:[s[0],V("ехать")[s[1]],...tr.split(" ")],a:[`${s[0]} ${V("ехать")[s[1]]} ${tr}`,`${s[0]} ${tr} ${V("ехать")[s[1]]}`],end:".",why:Y("Порядок: кто — глагол — на чём (можно и «Мы на метро едем»).","Tartib: kim — feʼl — nimada («Мы на метро едем» ham boʻladi).","Order: who — verb — by what («Мы на метро едем» is also possible).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(65);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["kd","Куда? Форма слова","Куда? Soʻz shakli","Куда? The form of the word"],["vn","В или НА?","В yoki НА?","В or НА?"],["gd","Где? или Куда?","Где? yoki Куда?","Где? or Куда?"],["ih","Идти или ходить?","Идти yoki ходить?","Идти or ходить?"],["vf","Впиши глагол","Feʼlni yozing","Type the verb"],["tp","Пешком или на …","Пешком yoki на …","Пешком or на …"],["dr","Налево или направо?","Налево yoki направо?","Налево or направо?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("kd",14,i=>BT_.kd(shT(PLK)[0]));
 addN("vn",14,i=>BT_.vn(shT(PLC)[0]));
 addN("gd",14,i=>BT_.gd(i%4));
 addN("ih",14,i=>BT_.ih(i%2?"ride":"go",i%4<2));
 addN("vf",14,i=>BT_.vf(["идти","ходить","ехать","ездить"][i%4]));
 addN("tp",12,i=>BT_.tp(i%2?"ride":"go"));
 addN("dr",14,i=>BT_.dr(undefined,i<5?undefined:2));
 addN("ord",12,i=>BT_.ord(i%5));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.kd(),()=>B.kd(),()=>B.vn(),()=>B.vn(),()=>B.gd(),()=>B.ih("go",true),()=>B.ih("go",false),()=>B.ih("ride",rnd([true,false])),()=>B.vf(rnd(["идти","ходить"])),()=>B.vf(rnd(["ехать","ездить"])),()=>B.tp("go"),()=>B.tp("ride"),()=>B.dr(),()=>B.dr(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Кейт живёт в Ташкенте. Она учительница. Ташкент — большой город. Работа далеко, и каждый день Кейт ездит на работу на метро. Сегодня Кейт видит Марию. Мария идёт домой пешком. Дом близко. Кейт спрашивает: «Мария, куда ты идёшь?» Мария говорит: «Я иду домой». Кейт говорит: «До свидания!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ташкент — большой город.",0,Y("В тексте: «Ташкент — большой город».","Matnda: «Ташкент — большой город».","In the text: «Ташкент — большой город»."));
 tf("Работа близко.",1,Y("В тексте: «Работа далеко».","Matnda: «Работа далеко».","In the text: «Работа далеко»."));
 tf("Кейт ездит на работу на автобусе.",1,Y("В тексте: «Кейт ездит на работу на метро».","Matnda: «Кейт ездит на работу на метро».","In the text: «Кейт ездит на работу на метро»."));
 tf("Мария идёт домой.",0,Y("В тексте: «Мария идёт домой пешком».","Matnda: «Мария идёт домой пешком».","In the text: «Мария идёт домой пешком»."));
 tf("Мария едет домой на метро.",1,Y("В тексте: «Мария идёт домой пешком».","Matnda: «Мария идёт домой пешком».","In the text: «Мария идёт домой пешком»."));
 tf("Дом близко.",0,Y("В тексте: «Дом близко».","Matnda: «Дом близко».","In the text: «Дом близко»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где живёт Кейт?"],["В Ташкенте.","В Самарканде.","В Лондоне."],0,W("В тексте: «Кейт живёт в Ташкенте».","Matnda: «Кейт живёт в Ташкенте».","In the text: «Кейт живёт в Ташкенте»."));
 c(["Кто Кейт?"],["Студентка.","Учительница.","Врач."],1,W("В тексте: «Она учительница».","Matnda: «Она учительница».","In the text: «Она учительница»."));
 c(["Работа близко или далеко?"],["Близко.","Далеко.","Дома."],1,W("В тексте: «Работа далеко».","Matnda: «Работа далеко».","In the text: «Работа далеко»."));
 c(["На чём Кейт ездит на работу?"],["На метро.","На автобусе.","Пешком."],0,W("В тексте: «ездит на работу на метро».","Matnda: «ездит на работу на метро».","In the text: «ездит на работу на метро»."));
 c(["Кого видит Кейт?"],["Нодиру.","Анну.","Марию."],2,W("В тексте: «Кейт видит Марию».","Matnda: «Кейт видит Марию».","In the text: «Кейт видит Марию»."));
 c(["Куда идёт Мария?"],["В школу.","На работу.","Домой."],2,W("В тексте: «Мария идёт домой».","Matnda: «Мария идёт домой».","In the text: «Мария идёт домой»."));
 c(["Как Мария идёт домой?"],["Пешком.","На метро.","На автобусе."],0,W("В тексте: «Мария идёт домой пешком».","Matnda: «Мария идёт домой пешком».","In the text: «Мария идёт домой пешком»."));
 c(["Что спрашивает Кейт?"],["Сколько стоит чай?","Куда ты идёшь?","Как пройти на вокзал?"],1,W("В тексте: «Мария, куда ты идёшь?»","Matnda: «Мария, куда ты идёшь?»","In the text: «Мария, куда ты идёшь?»"));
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
 debug:{bank,buildTRKI,resolve,PLC,SUBJ,STRS,DIRS}
};
});

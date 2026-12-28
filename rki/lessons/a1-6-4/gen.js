/* Генераторы урока A1-6.4: тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Места — только из словаря A1-4 (музей, парк, банк, театр, магазин, школа, аптека, библиотека, почта, вокзал, остановка, станция) + площадь; дорога условная, без названий улиц и станций.
   Неверные варианты — только известные формы (именительный и предложный падеж).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// места: nom — Кто? Что?; acc — после «Как пройти в / на»; pr — в или на; prep — где? (A1-4), для неверных вариантов
const PL=[
 {nom:"музей",acc:"музей",pr:"в",prep:"музее"},{nom:"парк",acc:"парк",pr:"в",prep:"парке"},{nom:"банк",acc:"банк",pr:"в",prep:"банке"},
 {nom:"театр",acc:"театр",pr:"в",prep:"театре"},{nom:"магазин",acc:"магазин",pr:"в",prep:"магазине"},{nom:"школа",acc:"школу",pr:"в",prep:"школе"},
 {nom:"аптека",acc:"аптеку",pr:"в",prep:"аптеке"},{nom:"библиотека",acc:"библиотеку",pr:"в",prep:"библиотеке"},
 {nom:"почта",acc:"почту",pr:"на",prep:"почте"},{nom:"вокзал",acc:"вокзал",pr:"на",prep:"вокзале"},{nom:"остановка",acc:"остановку",pr:"на",prep:"остановке"},
 {nom:"станция",acc:"станцию",pr:"на",prep:"станции"},{nom:"площадь",acc:"площадь",pr:"на",prep:null}
];
const PLF=PL.filter(p=>p.prep);               // места, у которых есть известный предложный падеж (для заданий на форму)
const DIRS=[["←","налево","Поверните налево."],["→","направо","Поверните направо."],["↑","прямо","Идите прямо."]];
const ARR=["←","→","↑"];
const MOVE={"←":["Поверните налево","поверните налево"],"→":["Поверните направо","поверните направо"],"↑":["Идите прямо","идите прямо"]};
const PATHS=[["↑","←"],["↑","→"],["←","↑"],["←","→"],["→","↑"],["→","←"]];
const pathSent=p=>`${MOVE[p[0]][0]}. Потом ${MOVE[p[1]][1]}.`;
const pathArr=p=>`${p[0]} потом ${p[1]}`;
const NOCH=["метро","кафе","кино"];            // слова, которые не меняются: «около» только с ними
const CLP=["остановка","школа","банк","парк","магазин","музей","аптека","почта"];
const STRS=["нале'во","напра'во","пло'щадь","ка'рта","далеко'","бли'зко","иди'те","поверни'те","да'льше","прохо'жий","ря'дом","о'коло","пройти'","пря'мо"];
const whyPl=p=>Y(`${p.nom}: ${p.pr} — как в «${p.pr} ${p.prep||"площади"}»${p.acc!==p.nom?`; ${p.nom} → ${p.acc}`:""}.`,
 `${p.nom}: ${p.pr}${p.prep?` — «${p.pr} ${p.prep}» kabi`:""}${p.acc!==p.nom?`; ${p.nom} → ${p.acc}`:" (soʻz oʻzgarmaydi)"}.`,
 `${p.nom}: ${p.pr}${p.prep?` — like «${p.pr} ${p.prep}»`:""}${p.acc!==p.nom?`; ${p.nom} → ${p.acc}`:" (the word does not change)"}.`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const coin=()=>pk([true,false]);
 const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 const insW=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
 // --- в или на
 B.vn=(p0)=>{const p=p0||pk(PL);const m=mk(["в","на"],p.pr);
  return {t:"choice",q:[I(CH+". «в» yoki «на» ni tanlang.",CH+". Choose «в» or «на».",CH+". Выберите «в» или «на»."),`Как пройти … ${p.acc}?`],o:m.o,a:m.a,ns:1,why:whyPl(p)}};
 // --- форма слова (выбор)
 B.fm=(p0)=>{const p=p0||pk(PLF);const wrong=[...new Set([p.nom,p.prep])].filter(x=>x!==p.acc);const m=mk([p.acc,...wrong],p.acc);
  return {t:"choice",q:[insF,`Как пройти ${p.pr} … ? (${p.nom})`],o:m.o,a:m.a,ns:1,why:whyPl(p)}};
 // --- форма слова (ввод)
 B.ft=(p0)=>{const p=p0||pk(PL);
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`Как пройти ${p.pr} … ? (${p.nom})`],a:[p.acc],ns:1,why:whyPl(p)}};
 // --- стрелки: четыре вида
 B.ar=(k0,d0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);const d=d0||pk(DIRS);
  const insA=I(CH+". Strelkaga mos soʻzni tanlang.",CH+". Choose the word for the arrow.",CH+". Выберите слово к стрелке.");
  const insB=I(CH+". Soʻzga mos strelkani tanlang.",CH+". Choose the arrow for the word.",CH+". Выберите стрелку к слову.");
  const why=Y(`${d[0]} — ${d[1]}: ${d[2]}`,`${d[0]} — ${d[1]} (${d[2]})`,`${d[0]} — ${d[1]} (${d[2]})`);
  if(k===0){const m=mk(DIRS.map(x=>x[1]),d[1]);return {t:"choice",q:[insA,d[0]],o:m.o,a:m.a,ns:1,why}}
  if(k===1){const m=mk(ARR.slice(),d[0]);return {t:"choice",q:[insB,d[1]],o:m.o,a:m.a,ns:1,why}}
  if(k===2){const m=mk(ARR.slice(),d[0]);return {t:"choice",q:[insB,d[2]],o:m.o,a:m.a,ns:1,why}}
  const m=mk(DIRS.map(x=>x[2]),d[2]);return {t:"choice",q:[I(CH+". Strelkaga mos buyruqni tanlang.",CH+". Choose the command for the arrow.",CH+". Выберите команду к стрелке."),d[0]],o:m.o,a:m.a,ns:1,why}};
 // --- путь из двух шагов: стрелки ↔ предложение
 B.pt=(p0,dir0)=>{const p=p0||pk(PATHS);const toS=dir0!==undefined?dir0===0:coin();const others=sh(PATHS.filter(x=>x!==p)).slice(0,2);
  const why=Y(`${pathArr(p)} = ${pathSent(p)}`,`${pathArr(p)} = ${pathSent(p)}`,`${pathArr(p)} = ${pathSent(p)}`);
  if(toS){const m=mk([p,...others].map(pathSent),pathSent(p));return {t:"choice",q:[I(CH+". Yoʻlga mos gapni tanlang.",CH+". Choose the sentence for the way.",CH+". Выберите предложение к пути."),pathArr(p)],o:m.o,a:m.a,ns:1,why}}
  const m=mk([p,...others].map(pathArr),pathArr(p));return {t:"choice",q:[I(CH+". Gapga mos yoʻlni tanlang.",CH+". Choose the way for the sentence.",CH+". Выберите путь к предложению."),pathSent(p)],o:m.o,a:m.a,ns:1,why}};
 // --- карта: три места, три стороны
 B.mp=()=>{const ps=sh(PL).slice(0,3);const ds=sh(DIRS);const tgt=Math.floor((pk([0,1,2,0,1,2])));const p=ps[tgt],d=ds[tgt];
  const text=`Вот карта. Мы здесь. Налево — ${ps[ds.indexOf(DIRS[0])].nom}. Направо — ${ps[ds.indexOf(DIRS[1])].nom}. Прямо — ${ps[ds.indexOf(DIRS[2])].nom}.`;
  const cmds=DIRS.map(x=>"Идите "+x[1]+".");const m=mk(cmds,"Идите "+d[1]+".");
  return {t:"choice",q:[I(CH+". Xaritani oʻqing va javobni tanlang.",CH+". Read the map and choose the answer.",CH+". Прочитайте карту и выберите ответ."),text,`Как пройти ${p.pr} ${p.acc}?`],o:m.o,a:m.a,ns:1,
   why:Y(`${p.nom} — ${d[1]} (на карте). Ответ: «Идите ${d[1]}.»`,`${p.nom} — ${d[1]} (xaritada). Javob: «Идите ${d[1]}.»`,`${p.nom} is ${d[1]} (on the map). Answer: «Идите ${d[1]}.»`)}};
 // --- близко / далеко / рядом / около
 B.cl=(k0,pl0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4,5,6]);const pl=pl0||pk(CLP);const P_=cap(pl);
  const insX=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
  const why1=Y("«рядом» ≈ близко. «не близко» ≈ далеко. «не далеко» ≈ близко. «не рядом» ≈ далеко.","«рядом» ≈ близко. «не близко» ≈ далеко. «не далеко» ≈ близко.","«рядом» ≈ близко. «не близко» ≈ далеко. «не далеко» ≈ близко.");
  const near=k===0||k===2||k===4,m=mk(["близко","далеко"],near?"близко":"далеко");
  if(k===0)return {t:"choice",q:[insX,`${P_} рядом. Это …`],o:m.o,a:m.a,ns:1,why:why1};
  if(k===1)return {t:"choice",q:[insX,`${P_} не близко. Это …`],o:m.o,a:m.a,ns:1,why:why1};
  if(k===2)return {t:"choice",q:[insX,`${P_} далеко. Это не …`],o:m.o,a:m.a,ns:1,why:why1};
  if(k===3)return {t:"choice",q:[insX,`${P_} рядом. Это не …`],o:m.o,a:m.a,ns:1,why:why1};
  if(k===4)return {t:"choice",q:[insX,`${P_} не далеко. Это …`],o:m.o,a:m.a,ns:1,why:why1};
  const m2=mk(["рядом","около"],k===5?"около":"рядом");
  return {t:"choice",q:[insX,k===5?`${P_} … ${pk(NOCH)}.`:`${P_} … .`],o:m2.o,a:m2.a,ns:1,
   why:Y("«около» — только перед словами метро, кафе, кино. Одно — «рядом».","«около» — faqat metro, кафе, кино soʻzlaridan oldin. Yolgʻiz — «рядом».","«около» — only before the words метро, кафе, кино. Alone — «рядом».")}};
 // --- реплика и ответ
 const insR=I(CH+". Javobni tanlang.",CH+". Choose the answer.",CH+". Выберите ответ.");
 B.rp=(k0,p0)=>{const k=k0!==undefined?k0:pk([0,0,0,1,2,3]);const p=p0||pk(PL);
  if(k===0){const rep=pk(["Идите прямо. Потом поверните налево.","Идите прямо. Потом поверните направо.","Идите прямо.","Поверните налево.","Поверните направо."]);const m=mk([rep,"Спасибо!","Нет, это близко."],rep);
   return {t:"choice",q:[insR,`— Скажите, пожалуйста, как пройти ${p.pr} ${p.acc}?`],o:m.o,a:m.a,ns:1,why:Y("На вопрос «Как пройти …?» отвечаем дорогой: «Идите …», «Поверните …».","«Как пройти …?» savoliga yoʻl bilan javob beramiz: «Идите …», «Поверните …».","To «Как пройти …?» we answer with the way: «Идите …», «Поверните …».")}}
  if(k===1){const m=mk(["Пожалуйста!","Нет, это близко.","Идите прямо."],"Пожалуйста!");
   return {t:"choice",q:[insR,"— Спасибо!"],o:m.o,a:m.a,ns:1,why:Y("«Спасибо!» — «Пожалуйста!»","«Спасибо!» — «Пожалуйста!»","«Спасибо!» — «Пожалуйста!»")}}
  if(k===2){const near=coin();const m=mk(["Нет, это близко.","Да, это далеко.","Пожалуйста!"],near?"Нет, это близко.":"Да, это далеко.");
   return {t:"choice",q:[insR,`${cap(p.nom)} ${near?"рядом":"не близко"}. — Это далеко?`],o:m.o,a:m.a,ns:1,why:Y(near?"Рядом — близко: «Нет, это близко».":"Не близко — далеко: «Да, это далеко».",near?"Рядом — близко: «Нет, это близко».":"Не близко — далеко: «Да, это далеко».",near?"Рядом — близко: «Нет, это близко».":"Не близко — далеко: «Да, это далеко».")}}
  const m=mk(["Извините, я не знаю.","Идите прямо.","Пожалуйста!"],"Извините, я не знаю.");
  return {t:"choice",q:[insR,`— Извините, как пройти ${p.pr} ${p.acc}? (Вы не знаете.)`],o:m.o,a:m.a,ns:1,why:Y("Вы не знаете: «Извините, я не знаю.»","Bilmaysiz: «Извините, я не знаю.»","You do not know: «Извините, я не знаю.»")}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 const ORD=[
  ...CLP.map(x=>({w:[cap(x),pk(["рядом","далеко"])],end:".",ph:"s"})),
  ...PL.map(p=>({w:["Как","пройти",p.pr,p.acc],a2:`Как ${p.pr} ${p.acc} пройти`,end:"?"})),
  {w:["Идите","прямо"],end:"."},{w:["Поверните","налево"],end:"."},{w:["Поверните","направо"],end:"."},{w:["Потом","поверните","налево"],end:"."},{w:["Потом","поверните","направо"],end:"."},
  {w:["Дальше","идите","прямо"],end:"."},{w:["Вот","карта"],end:"."},{w:["Это","близко"],end:"."},{w:["Это","далеко"],end:"."}];
 B.ord=(o0)=>{const o=o0||pk(ORD);const s=o.w.join(" ");
  return {t:"order",q:ordQ,w:o.w.slice(),a:o.a2?[s,o.a2]:[s],end:o.end,why:Y(o.end==="?"?"Вопрос: «Как пройти в … / на …?» (можно и «Как в … пройти?»).":"Порядок: как в уроке.",o.end==="?"?"Savol: «Как пройти в … / на …?» («Как в … пройти?» ham boʻladi).":"Tartib: darsdagidek.",o.end==="?"?"A question: «Как пройти в … / на …?» («Как в … пройти?» is also possible).":"Order: as in the lesson.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const te=/^(идите|поверните)$/.test(raw);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+". "+(te?"В командах ударение — на слоге перед -те.":""),"Toʻgʻri: "+right+". "+(te?"Buyruqlarda urgʻu -те dan oldingi boʻgʻinda.":""),"Correct: "+right+". "+(te?"In commands the stress is on the syllable before -те.":""))}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(64);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ar","Стрелки","Strelkalar","Arrows"],["pt","Путь: два шага","Yoʻl: ikki qadam","The way: two steps"],["mp","Карта","Xarita","The map"],["vn","В или на?","В yoki на?","В or на?"],["fm","Форма слова","Soʻz shakli","The form of the word"],["ft","Впиши форму","Shaklni yozing","Type the form"],["cl","Близко, далеко, рядом","Близко, далеко, рядом","Близко, далеко, рядом"],["rp","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // стрелки: 4 вида × 3 стороны = 12
 for(let k=0;k<4;k++)DIRS.forEach(d=>out.push(Object.assign({g:"ar"},BT_.ar(k,d))));
 // путь: 6 путей × 2 направления = 12
 PATHS.forEach((p,i)=>{out.push(Object.assign({g:"pt"},BT_.pt(p,0)));out.push(Object.assign({g:"pt"},BT_.pt(p,1)))});
 addN("mp",12,()=>BT_.mp());
 PL.forEach(p=>out.push(Object.assign({g:"vn"},BT_.vn(p))));
 shT(PLF).forEach(p=>out.push(Object.assign({g:"fm"},BT_.fm(p))));
 shT(PL).forEach(p=>out.push(Object.assign({g:"ft"},BT_.ft(p))));
 { const kk=[0,1,2,3,4,5,6,0,1,2,5,6];kk.forEach((k,i)=>{let o;for(let t=0;t<50;t++){o=BT_.cl(k);if(!seen.has("cl"+sig(o)))break}seen.add("cl"+sig(o));out.push(Object.assign({g:"cl"},o))}) }
 { const kk=[[0,PL[0]],[0,PL[8]],[0,PL[5]],[0,PL[11]],[0,PL[12]],[1],[2,PL[3]],[2,PL[9]],[2,PL[1]],[3,PL[2]],[3,PL[10]],[0,PL[6]]];kk.forEach(x=>out.push(Object.assign({g:"rp"},BT_.rp(x[0],x[1]||PL[0]))))}
 addN("ord",12,i=>BT_.ord());
 shT(STRS).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 const ks=shuffle([0,1,2,3]);
 [()=>B.ar(ks[0]),()=>B.ar(ks[1]),()=>B.pt(),()=>B.mp(),()=>B.mp(),()=>B.vn(),()=>B.vn(),()=>B.fm(),()=>B.ft(),()=>B.ft(),()=>B.cl(),()=>B.cl(),()=>B.rp(),()=>B.rp(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Это Самарканд. Турист на остановке. Вот его карта. Он спрашивает: «Скажите, пожалуйста, как пройти в музей?» Прохожий говорит: «Идите прямо. Потом поверните направо. Музей рядом.» Турист спрашивает: «Это далеко?» Прохожий говорит: «Нет, это близко.» Турист говорит: «Спасибо!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Турист на остановке.",0,Y("В тексте: «Турист на остановке».","Matnda: «Турист на остановке».","In the text: «Турист на остановке»."));
 tf("Турист спрашивает, как пройти в банк.",1,Y("В тексте: «как пройти в музей».","Matnda: «как пройти в музей».","In the text: «как пройти в музей»."));
 tf("Прохожий говорит: «Идите прямо».",0,Y("В тексте: «Идите прямо».","Matnda: «Идите прямо».","In the text: «Идите прямо»."));
 tf("Потом надо повернуть налево.",1,Y("В тексте: «Потом поверните направо».","Matnda: «Потом поверните направо».","In the text: «Потом поверните направо»."));
 tf("Музей далеко.",1,Y("В тексте: «Музей рядом», «Нет, это близко».","Matnda: «Музей рядом», «Нет, это близко».","In the text: «Музей рядом», «Нет, это близко»."));
 tf("Это Самарканд.",0,Y("В тексте: «Это Самарканд».","Matnda: «Это Самарканд».","In the text: «Это Самарканд»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где турист?"],["На остановке.","В музее.","На вокзале."],0,W("В тексте: «Турист на остановке».","Matnda: «Турист на остановке».","In the text: «Турист на остановке»."));
 c(["Что спрашивает турист?"],["Как пройти в банк?","Как пройти в музей?","Как пройти на почту?"],1,W("В тексте: «как пройти в музей».","Matnda: «как пройти в музей».","In the text: «как пройти в музей»."));
 c(["Что говорит прохожий сначала?"],["Поверните налево.","Поверните направо.","Идите прямо."],2,W("В тексте: «Идите прямо».","Matnda: «Идите прямо».","In the text: «Идите прямо»."));
 c(["Что говорит прохожий потом?"],["Идите прямо.","Поверните направо.","Поверните налево."],1,W("В тексте: «Потом поверните направо».","Matnda: «Потом поверните направо».","In the text: «Потом поверните направо»."));
 c(["Музей близко или далеко?"],["Близко.","Далеко."],0,W("В тексте: «Нет, это близко».","Matnda: «Нет, это близко».","In the text: «Нет, это близко»."));
 c(["Что говорит турист в конце?"],["Пожалуйста!","До свидания!","Спасибо!"],2,W("В тексте: «Турист говорит: Спасибо!»","Matnda: «Турист говорит: Спасибо!»","In the text: «Турист говорит: Спасибо!»"));
 c(["Кто в тексте?"],["Врач и учитель.","Турист и прохожий.","Кассир и продавец."],1,W("В тексте: турист и прохожий.","Matnda: turist va yoʻlovchi.","In the text: a tourist and a passer-by."));
 c(["Какой это город?"],["Ташкент.","Москва.","Самарканд."],2,W("В тексте: «Это Самарканд».","Matnda: «Это Самарканд».","In the text: «Это Самарканд»."));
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
 debug:{bank,buildTRKI,resolve,PL,STRS,PATHS,DIRS}
};
});

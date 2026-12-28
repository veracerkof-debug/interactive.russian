/* Генераторы урока A1-6.1: тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Герои — по базе docs/rki-geroi: у каждого свой набор мест (PEOPLE): школьники — школа, бассейн, стадион;
   студенты — университет, лекция, экзамен; Кейт — работа, школа. Формы «где?» (предложный падеж) берутся только у мест из модуля A1-4; новые места урока
   (бассейн, спортзал, тренировка, экзамен, встреча, репетиция, футбол) стоят только в форме «куда?». Неверные варианты — только известные формы.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// место: [слово, куда? (Acc), где? (Prep, null — не используется), предлог, wp — безопасно ли «неверный предлог» как неверный вариант]
const PL=[
 ["школа","школу","школе","в",1],["магазин","магазин","магазине","в",1],["парк","парк","парке","в",1],["библиотека","библиотеку","библиотеке","в",1],
 ["университет","университет","университете","в",1],["аптека","аптеку","аптеке","в",1],["больница","больницу","больнице","в",1],["музей","музей","музее","в",1],["театр","театр","театре","в",1],
 ["работа","работу","работе","на",0],["рынок","рынок","рынке","на",1],["урок","урок","уроке","на",1],["вокзал","вокзал","вокзале","на",1],["почта","почту","почте","на",0],
 ["станция","станцию","станции","на",1],["остановка","остановку","остановке","на",1],["стадион","стадион","стадионе","на",1],["лекция","лекцию","лекции","на",0],["выставка","выставку","выставке","на",0],["базар","базар","базаре","на",1],
 // новые места урока: только «куда?»
 ["бассейн","бассейн",null,"в",0],["спортзал","спортзал",null,"в",0],["тренировка","тренировку",null,"на",0],["экзамен","экзамен",null,"на",0],["встреча","встречу",null,"на",0],["репетиция","репетицию",null,"на",0],["футбол","футбол",null,"на",0]
].map(x=>({nom:x[0],acc:x[1],prep:x[2],pr:x[3],wp:x[4]}));
const PM=Object.fromEntries(PL.map(p=>[p.nom,p]));
const OLD=PL.filter(p=>p.prep),NEW=PL.filter(p=>!p.prep);
const AMB=["бассейн","футбол"];            // «в/на» двоится в живой речи — в выборе «в или на» не берём
// герои и места, подходящие им по базе героев (docs/rki-geroi)
const PEOPLE={
 "Алишер":["школа","парк","магазин","библиотека","музей","стадион","урок","бассейн","спортзал","тренировка","футбол"],
 "Анна":["школа","парк","магазин","библиотека","музей","урок","бассейн","спортзал","тренировка"],
 "Нодира":["университет","библиотека","магазин","парк","музей","лекция","экзамен","встреча","почта","аптека"],
 "Ахмад":["университет","библиотека","стадион","парк","магазин","лекция","экзамен","встреча","футбол","базар"],
 "Мария":["университет","репетиция","лекция","экзамен","магазин","музей","библиотека","встреча","театр"],
 "Кейт":["работа","школа","магазин","парк","музей","остановка","вокзал","выставка"]
};
const WHO=Object.keys(PEOPLE);
const KTO={"Алишер":"мальчик","Анна":"девочка","Нодира":"студентка","Ахмад":"студент","Мария":"студентка","Кейт":"учительница"};
const IDF=["иду","идёшь","идёт"];
const SUBJ=[["Я",0],["Ты",1],["Он",2],["Она",2],["Нодира",2],["Алишер",2],["Анна",2],["Ахмад",2],["Мария",2],["Кейт",2]];
const phrase=(p,form)=>`${p.pr} ${form==="acc"?p.acc:p.prep}`;
const pickPerson=(pk,needOld)=>{const n=pk(WHO);const pool=PEOPLE[n].map(x=>PM[x]).filter(p=>!needOld||p.prep);return {n,p:pk(pool)}};
const accWhy=p=>p.nom!==p.acc?Y(`${p.pr} + ${p.nom} → ${p.pr} ${p.acc} («Куда?»: -а → -у, -я → -ю).`,`${p.pr} + ${p.nom} → ${p.pr} ${p.acc} («Куда?»: -а → -у, -я → -ю).`,`${p.pr} + ${p.nom} → ${p.pr} ${p.acc} («Куда?»: -а → -у, -я → -ю).`)
 :Y(`${p.pr} ${p.acc}: слово не меняется.`,`${p.pr} ${p.acc}: soʻz oʻzgarmaydi.`,`${p.pr} ${p.acc}: the word does not change.`);
const STRS=["куда'","идти'","домо'й","туда'","сюда'","за'втра","бассе'йн","трени'ровка","экза'мен","встре'ча","спортза'л","репети'ция","футбо'л"];
const PAIRS_G=[["здесь","сюда"],["там","туда"],["дома","домой"]];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const coin=()=>pk([true,false]);
 const insC=I(CH+". Toʻgʻri javobni tanlang.",CH+". Choose the correct answer.",CH+". Выберите правильный ответ.");
 const insW=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
 // --- Где? или Куда? (выбор фразы, 3 варианта)
 B.gk=(k0,pers)=>{const k=k0||(coin()?"acc":"prep");const {n,p}=pers||pickPerson(pk,true);
  const right=phrase(p,k==="acc"?"acc":"prep");
  const wrongCase=phrase(p,k==="acc"?"prep":"acc");
  const third=p.wp?`${p.pr==="в"?"на":"в"} ${k==="acc"?p.acc:p.prep}`:`${p.pr} ${p.nom}`;
  const opts=[right,wrongCase,third];
  const m=mk(opts,right);
  const q=k==="acc"?`Куда идёт ${n}? — ${n} идёт …`:`Где ${n}? — ${n} …`;
  return {t:"choice",q:[insC,q],o:m.o,a:m.a,why:k==="acc"
   ?Y(`«Куда?» — идёт + ${p.pr} + ${p.acc} («${p.pr} ${p.prep}» — это «Где?»).`,`«Куда?» — идёт + ${p.pr} + ${p.acc} («${p.pr} ${p.prep}» — bu «Где?»).`,`«Куда?» — идёт + ${p.pr} + ${p.acc} («${p.pr} ${p.prep}» is «Где?»).`)
   :Y(`«Где?» — ${p.pr} + ${p.prep} («${p.pr} ${p.acc}» — это «Куда?»).`,`«Где?» — ${p.pr} + ${p.prep} («${p.pr} ${p.acc}» — bu «Куда?»).`,`«Где?» — ${p.pr} + ${p.prep} («${p.pr} ${p.acc}» is «Куда?»).`)}};
 // --- в или на (выбор из двух)
 B.vn=(p0,n0)=>{const pool=PL.filter(x=>!AMB.includes(x.nom));const p=p0||pk(pool);const who=n0||pk(WHO.filter(w=>PEOPLE[w].includes(p.nom)).concat(["Я","Ты"]));
  const right=`${p.pr} ${p.acc}`,other=`${p.pr==="в"?"на":"в"} ${p.acc}`;const m=mk([right,other],right);
  const v=who==="Я"?"иду":who==="Ты"?"идёшь":"идёт";
  return {t:"choice",q:[I(CH+". «в» yoki «на» ni tanlang.",CH+". Choose «в» or «на».",CH+". Выберите «в» или «на»."),`${who} ${v} … (${p.nom})`],o:m.o,a:m.a,
   why:Y(`${p.pr} ${p.acc}. «${p.nom}» — с «${p.pr}».`,`${p.pr} ${p.acc}. «${p.nom}» — «${p.pr}» bilan.`,`${p.pr} ${p.acc}. «${p.nom}» goes with «${p.pr}».`)}};
 // --- Куда? Впиши форму
 B.fm=(p0,pers)=>{let o=pers||pickPerson(pk,false);for(let i=0;i<80&&!p0&&o.p.acc===o.p.nom;i++)o=pickPerson(pk,false);const p=p0||o.p;const n=o.n;
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`${n} идёт ${p.pr} … (${p.nom}).`],a:[p.acc],ns:1,why:accWhy(p)}};
 // --- идти: форма
 B.id=(s0)=>{const s=s0||pk(SUBJ);const pl=PEOPLE[s[0]]?PM[pk(PEOPLE[s[0]])]:pk(PL);const right=IDF[s[1]];const m=mk(IDF.slice(),right);
  return {t:"choice",q:[insW,`${s[0]} … ${pl.pr} ${pl.acc}.`],o:m.o,a:m.a,ns:1,
   why:Y(`${s[0]} → ${right}. (я → иду; ты → идёшь; он, она, имя → идёт.)`,`${s[0]} → ${right}. (я → иду; ты → идёшь; он, она, ism → идёт.)`,`${s[0]} → ${right}. (я → иду; ты → идёшь; он, она, a name → идёт.)`)}};
 // --- дома или домой
 B.dm=(k0,q0)=>{const k=k0!==undefined?k0:(coin()?1:0);const v=q0!==undefined?q0:pk([0,1,2]);const n=pk(["Нодира","Алишер","Ахмад","Мария","Анна","Кейт"]);
  const right=k?"домой":"дома";const m=mk(["дома","домой"],right);
  const text=k?(v===0?"— Куда ты идёшь? — Я иду … .":`— Куда идёт ${n}? — ${n} идёт … .`):(v===0?"— Где ты? — Я … .":`— Где ${n}? — ${n} … .`);
  return {t:"choice",q:[insW,text],o:m.o,a:m.a,ns:1,
   why:k?Y("«Куда?» — домой (движение).","«Куда?» — домой (harakat).","«Куда?» — домой (movement).")
        :Y("«Где?» — дома (место).","«Где?» — дома (joy).","«Где?» — дома (a place).")}};
 // --- здесь — сюда, там — туда, дома — домой
 const GW=PAIRS_G.map(x=>x[0]),KW=PAIRS_G.map(x=>x[1]);
 B.zs=(i0,rev0)=>{const i=i0!==undefined?i0:pk([0,1,2]);const rev=rev0!==undefined?rev0:coin();
  const from=rev?KW[i]:GW[i],right=rev?GW[i]:KW[i],pool=rev?GW:KW;const m=mk(pool.slice(),right);
  return {t:"choice",q:[insW,rev?`${from} («Куда?») → «Где?»`:`${from} («Где?») → «Куда?»`],o:m.o,a:m.a,ns:1,
   why:Y(`${GW[i]} — ${KW[i]} (здесь — сюда, там — туда, дома — домой).`,`${GW[i]} — ${KW[i]} (здесь — сюда, там — туда, дома — домой).`,`${GW[i]} — ${KW[i]} (здесь — сюда, там — туда, дома — домой).`)}};
 // --- вопрос к предложению
 B.qs=(ty0)=>{const ty=ty0!==undefined?ty0:pk([0,1,2]);const {n,p}=pickPerson(pk,ty===1);
  const qs=[`Куда идёт ${n}?`,`Где ${n}?`,`Кто ${n}?`];
  const st=ty===0?`${n} идёт ${p.pr} ${p.acc}.`:ty===1?`${n} ${p.pr} ${p.prep}.`:`${n} — ${KTO[n]}.`;
  const m=mk(qs,qs[ty]);
  return {t:"choice",q:[I(CH+". Gapga savolni tanlang.",CH+". Choose the question to the sentence.",CH+". Выберите вопрос к предложению."),st],o:m.o,a:m.a,
   why:ty===0?Y("«идёт» + в / на + -у → «Куда?».","«идёт» + в / на + -у → «Куда?».","«идёт» + в / на + -у → «Куда?».")
    :ty===1?Y("в / на + -е → «Где?».","в / на + -е → «Где?».","в / на + -е → «Где?».")
    :Y("«— студентка / студент / …» → «Кто?».","«— студентка / студент / …» → «Кто?».","«— студентка / студент / …» → «Кто?».")}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const {n,p}=pickPerson(pk,false);return {t:"order",q:ordQ,w:[n,"идёт",p.pr,p.acc],a:[`${n} идёт ${p.pr} ${p.acc}`],end:".",why:Y("Порядок: кто — идёт — в / на — куда.","Tartib: kim — идёт — в / на — qayerga.","Order: who — идёт — в / на — where to.")}}
  if(k===1){const p=pk(PL);return {t:"order",q:ordQ,w:["Я","иду",p.pr,p.acc],a:[`Я иду ${p.pr} ${p.acc}`],end:".",why:Y("Порядок: Я — иду — в / на — куда.","Tartib: Я — иду — в / на — qayerga.","Order: Я — иду — в / на — where to.")}}
  if(k===2)return {t:"order",q:ordQ,w:["Куда","ты","идёшь"],a:["Куда ты идёшь","Ты куда идёшь"],end:"?",why:Y("Вопрос: Куда ты идёшь? (можно и Ты куда идёшь?)","Savol: Куда ты идёшь? (Ты куда идёшь? ham boʻladi)","A question: Куда ты идёшь? (Ты куда идёшь? is also possible)")};
  const n=pk(WHO);return {t:"order",q:ordQ,w:["Куда","идёт",n],a:[`Куда идёт ${n}`,`Куда ${n} идёт`],end:"?",why:Y("Вопрос: Куда идёт …? (можно и Куда … идёт?)","Savol: Куда идёт …? (Куда … идёт? ham boʻladi)","A question: Куда идёт …? (Куда … идёт? is also possible)")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(61);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["gk","Где? или Куда?","Где? yoki Куда?","Где? or Куда?"],["vn","В или на?","В yoki на?","В or на?"],["fm","Впиши: Куда?","Yozing: Куда?","Type: Куда?"],["id","Идти: иду, идёшь, идёт","Идти: иду, идёшь, идёт","Идти: иду, идёшь, идёт"],["dm","Дома — домой, здесь — сюда","Дома — домой, здесь — сюда","Дома — домой, здесь — сюда"],["qs","Вопрос к предложению","Gapga savol","A question to the sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("gk",14,i=>BT_.gk(i%2===0?"acc":"prep"));
 addN("vn",14,()=>BT_.vn());
 addN("fm",14,()=>BT_.fm());
 addN("id",12,i=>BT_.id(SUBJ[i%SUBJ.length]));
 addN("dm",14,i=>i<6?BT_.zs(i%3,i>=3):i<12?BT_.dm(i%2,Math.floor(i/2)%3):BT_.dm());
 addN("qs",12,i=>BT_.qs(i%3));
 addN("ord",12,i=>BT_.ord([2,0,1,3,0,1,3,0,1,3,0,1][i%12]));
 shT(STRS).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 const ids=shuffle(SUBJ);
 [()=>B.id(ids[0]),()=>B.id(ids[1]),()=>B.gk("acc"),()=>B.gk("prep"),()=>B.gk(),()=>B.vn(),()=>B.vn(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.dm(),()=>B.dm(),()=>B.zs(),()=>B.qs(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Кейт — учительница. Она в Ташкенте. Сейчас она идёт на остановку. Там автобус. Потом она идёт на работу. Там урок. Вечером она идёт в магазин. Завтра она идёт на встречу.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 const W=(r,u,e)=>Y(r,u,e);
 // порядок ответов намеренно непредсказуем: 1, 0, 1, 0, 0, 1
 tf("Кейт — студентка.",1,W("В тексте: «Кейт — учительница».","Matnda: «Кейт — учительница».","In the text: «Кейт — учительница»."));
 tf("Сейчас она идёт на остановку.",0,W("В тексте: «Сейчас она идёт на остановку».","Matnda: «Сейчас она идёт на остановку».","In the text: «Сейчас она идёт на остановку»."));
 tf("Потом она идёт в университет.",1,W("В тексте: «Потом она идёт на работу».","Matnda: «Потом она идёт на работу».","In the text: «Потом она идёт на работу»."));
 tf("Вечером она идёт в магазин.",0,W("В тексте: «Вечером она идёт в магазин».","Matnda: «Вечером она идёт в магазин».","In the text: «Вечером она идёт в магазин»."));
 tf("Завтра она идёт на встречу.",0,W("В тексте: «Завтра она идёт на встречу».","Matnda: «Завтра она идёт на встречу».","In the text: «Завтра она идёт на встречу»."));
 tf("Кейт сейчас в Самарканде.",1,W("В тексте: «Она в Ташкенте».","Matnda: «Она в Ташкенте».","In the text: «Она в Ташкенте»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто Кейт?"],["Студентка.","Учительница.","Мария."],1,W("В тексте: «Кейт — учительница».","Matnda: «Кейт — учительница».","In the text: «Кейт — учительница»."));
 c(["Где Кейт?"],["В Москве.","В Самарканде.","В Ташкенте."],2,W("В тексте: «Она в Ташкенте».","Matnda: «Она в Ташкенте».","In the text: «Она в Ташкенте»."));
 c(["Куда Кейт идёт сейчас?"],["На остановку.","В магазин.","Домой."],0,W("В тексте: «Сейчас она идёт на остановку».","Matnda: «Сейчас она идёт на остановку».","In the text: «Сейчас она идёт на остановку»."));
 c(["Куда она идёт потом?"],["В университет.","На работу.","На встречу."],1,W("В тексте: «Потом она идёт на работу».","Matnda: «Потом она идёт на работу».","In the text: «Потом она идёт на работу»."));
 c(["Что на работе?"],["Автобус.","Магазин.","Урок."],2,W("В тексте: «Там урок».","Matnda: «Там урок».","In the text: «Там урок»."));
 c(["Куда она идёт вечером?"],["Домой.","В магазин.","На урок."],1,W("В тексте: «Вечером она идёт в магазин».","Matnda: «Вечером она идёт в магазин».","In the text: «Вечером она идёт в магазин»."));
 c(["Куда она идёт завтра?"],["На экзамен.","На работу.","На встречу."],2,W("В тексте: «Завтра она идёт на встречу».","Matnda: «Завтра она идёт на встречу».","In the text: «Завтра она идёт на встречу»."));
 c(["Что на остановке?"],["Автобус.","Школа.","Урок."],0,W("В тексте: «Там автобус».","Matnda: «Там автобус».","In the text: «Там автобус»."));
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
 debug:{bank,buildTRKI,resolve,PL,PEOPLE,STRS,KTO}
};
});

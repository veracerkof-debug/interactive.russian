/* Генераторы урока A1-6.2: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. «Сейчас» → идти; «каждый день, часто, всегда, никогда не» → ходить (модель A1, как в уроке; «иногда», «обычно» как подсказки не используются: они допускают оба глагола). Прошедшее время не используется.
   Герои — только по базе docs/rki-geroi: место и герой согласованы (школа, урок — Алишер, Анна; университет — Ахмад, Мария; работа — Ержан; стадион — Алишер, Ержан, Ахмад); Кейт не берётся (в 6.3 она ездит на метро); пара «Нодира и Алишер» — брат и сестра (они). Привычки («ходить») — только на подходящие места: на вокзал, остановку не «ходят» (эти места — только «сейчас»); в музей, аптеку, на почту, в кино — только «часто» / «никогда не».
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const low=s=>s.charAt(0).toLowerCase()+s.slice(1);
/* ---------- данные ---------- */
const IDTI=LESSON.verbs.find(v=>v[0]==="идти")[1];
const HOD=LESSON.verbs.find(v=>v[0]==="ходить")[1];
const PRON=[["я",0],["ты",1],["он",2],["она",2],["мы",3],["вы",4],["они",5]];
const HERO=["Ахмад","Нодира","Алишер","Анна","Мария","Ержан"];
// место: [основа, в/на, «куда?» (Acc), «где?» (Prep), кто бывает там (null — любой)]
const PLC=[
 ["школа","в","школу","школе",["Алишер","Анна"]],
 ["магазин","в","магазин","магазине",null],
 ["парк","в","парк","парке",null],
 ["библиотека","в","библиотеку","библиотеке",null],
 ["университет","в","университет","университете",["Ахмад","Мария"]],
 ["музей","в","музей","музее",null],
 ["почта","на","почту","почте",null],
 ["вокзал","на","вокзал","вокзале",null],
 ["остановка","на","остановку","остановке",null],
 ["работа","на","работу","работе",["Ержан"]],
 ["урок","на","урок","уроке",["Алишер","Анна"]],
 ["рынок","на","рынок","рынке",null],
 ["стадион","на","стадион","стадионе",["Алишер","Ержан","Ахмад"]],
 ["бассейн","в","бассейн","бассейне",null],
 ["спортзал","в","спортзал","спортзале",null],
 ["аптека","в","аптеку","аптеке",null],
 ["кино","в","кино","кино",null]
].map(x=>({nom:x[0],pr:x[1],acc:x[2],prep:x[3],who:x[4]}));
const HOME={nom:"домой",pr:"",acc:"домой",prep:null,who:null};
const GOPL=PLC.concat([HOME]);                       // куда идёт: все места и «домой»
const NOHAB=["вокзал","остановка"];                  // на эти места «сейчас» ходят, привычкой они не бывают
const HABPL=GOPL.filter(p=>!NOHAB.includes(p.nom));  // места для «ходить»
const RARE=["музей","аптека","почта","кино"];        // «каждый день / всегда» там странно: только «часто» и «никогда не»
const PLCV=PLC.filter(p=>p.nom!=="бассейн"&&p.nom!=="спортзал");   // «в/на бассейн» в речи двоякое: в выбор в/на не берём
const FEM=PLC.filter(p=>/[ау]$/.test(p.acc)&&p.acc!==p.nom&&p.nom!=="кино");   // слова на -а: -а → -у
const WHERE=PLC.filter(p=>p.prep!==p.acc&&p.nom!=="кино");                    // где ≠ куда
const subjFor=p=>{const w=p.who||HERO;const L=PRON.map(x=>({s:x[0],p:x[1]})).concat(w.map(n=>({s:n,p:2})));
 if(!p.who)L.push({s:"Нодира и Алишер",p:5});return L};
const placeTxt=p=>p.pr?`${p.pr} ${p.acc}`:p.acc;
const MARK=["Каждый день","Часто","Всегда"];
const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
const NOW=(s,pl,verb)=>`Сейчас ${s.s} ${verb} ${placeTxt(pl)}.`;
const whyV=(now,mark,form)=>now?Y(`«Сейчас» — один раз, в одну сторону → идти: ${form}.`,`«Сейчас» — hozir, bir marta, bir tomonga → идти: ${form}.`,`«Сейчас» — now, one time, one way → идти: ${form}.`)
 :Y(`«${mark}» — регулярно → ходить: ${form}.`,`«${mark}» — muntazam → ходить: ${form}.`,`«${mark}» — regularly → ходить: ${form}.`);
const STRS=["идти'","иду'","иду'т","ходи'ть","хожу'","хо'дишь","хо'дит","хо'дим","хо'дите","хо'дят","домо'й","обра'тно","туда'","куда'","бассе'йн","спортза'л","никуда'","библиоте'ка","апте'ка","остано'вка","стадио'н","музе'й","магази'н","университе'т","больни'ца","рабо'та","шко'ла"];
// предложение с пропуском глагола: сейчас → идти; регулярно → ходить (маркер — в самом предложении)
const PRN=PRON.map(x=>x[0]);
const DAILY=["школа","университет","урок","работа"];            // там «часто», «никогда не» не говорим (не прогул)
const NONEG=DAILY.concat(["домой"]);
function regSent(s,pl,pk){
 const neg=!NONEG.includes(pl.nom)&&PRN.includes(s.s)&&pk([false,false,true]);
 const m=pk(DAILY.includes(pl.nom)?["Каждый день","Всегда"]:RARE.includes(pl.nom)?["Часто"]:MARK);
 return {txt:neg?`${cap(s.s)} никогда не … ${placeTxt(pl)}.`:(pk([true,false])?`${m} ${s.s} … ${placeTxt(pl)}.`:`${cap(s.s)} ${m.toLowerCase()} … ${placeTxt(pl)}.`),mark:neg?"никогда не":m}}
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pickS=pl=>pk(subjFor(pl));
 // --- идти или ходить (выбор формы того же лица)
 B.vi=(now0,pl0)=>{const now=now0!==undefined?now0:pk([true,false]);const pl=pl0||pk(now?GOPL:HABPL);const s=pickS(pl);
  const a=IDTI[s.p],b=HOD[s.p];let txt,mark="";
  if(now)txt=NOW(s,pl,"…");else{const r=regSent(s,pl,pk);txt=r.txt;mark=r.mark}
  const right=now?a:b;const m=mk([a,b],right);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),txt],o:m.o,a:m.a,ns:1,why:whyV(now,mark,right)}};
 // --- идти: форма (три формы)
 B.fi=(p0,pl0)=>{const pl=pl0||pk(GOPL);const s=p0?pk(subjFor(pl).filter(x=>x.p===p0.p)):pickS(pl);const right=IDTI[s.p];
  const wrongP=sh([0,1,2,3,4,5].filter(i=>IDTI[i]!==right&&HOD[i]!==right&&IDTI[i]!==HOD[s.p]))[0];
  const m=mk([right,HOD[s.p],IDTI[wrongP]],right);
  return {t:"choice",q:[insF,NOW(s,pl,"…")],o:m.o,a:m.a,ns:1,why:whyV(true,"",right)}};
 // --- ходить: форма (три формы)
 B.fh=(p0,pl0)=>{const pl=pl0||pk(HABPL);const s=p0?pk(subjFor(pl).filter(x=>x.p===p0.p)):pickS(pl);const right=HOD[s.p];
  const r=regSent(s,pl,pk);
  const wrongP=sh([0,1,2,3,4,5].filter(i=>HOD[i]!==right&&IDTI[i]!==right&&HOD[i]!==IDTI[s.p]))[0];
  const m=mk([right,IDTI[s.p],HOD[wrongP]],right);
  return {t:"choice",q:[insF,r.txt],o:m.o,a:m.a,ns:1,why:whyV(false,r.mark,right)}};
 // --- впиши форму (ввод)
 B.ft=(now0,pl0)=>{const now=now0!==undefined?now0:pk([true,false]);const pl=pl0||pk(now?GOPL:HABPL);const s=pickS(pl);let txt,mark="";
  if(now)txt=NOW(s,pl,"…");else{const r=regSent(s,pl,pk);txt=r.txt;mark=r.mark}
  const right=now?IDTI[s.p]:HOD[s.p];
  return {t:"type",q:[I(VS+". Feʼlni kerakli shaklda yozing.",VS+". Write the verb in the right form.",VS+". Впишите глагол в нужной форме."),`${txt} (${now?"идти":"ходить"})`],a:[right],ns:1,why:whyV(now,mark,right)}};
 // --- в или на
 B.vn=(pl0)=>{const pl=pl0||pk(PLCV);const s=pickS(pl);
  const m=mk(["в","на"],pl.pr);const txt=`Сейчас ${s.s} ${IDTI[s.p]} … ${pl.acc}.`;
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),txt],o:m.o,a:m.a,ns:1,
   why:Y(`${pl.nom}: «${pl.pr} ${pl.acc}» (как в модуле A1-4: «${pl.pr} ${pl.prep}»).`,`${pl.nom}: «${pl.pr} ${pl.acc}» (A1-4 moduldagi kabi: «${pl.pr} ${pl.prep}»).`,`${pl.nom}: «${pl.pr} ${pl.acc}» (as in module A1-4: «${pl.pr} ${pl.prep}»).`)}};
 // --- куда: слово в нужной форме (выбор)
 B.ac=(pl0)=>{const pl=pl0||pk(FEM);const s=pickS(pl);const m=mk([pl.acc,pl.nom,pl.prep],pl.acc);
  return {t:"choice",q:[insF,`Сейчас ${s.s} ${IDTI[s.p]} ${pl.pr} … . (${pl.nom})`],o:m.o,a:m.a,ns:1,
   why:Y(`Куда? «${pl.nom}» → «${pl.acc}» (-а → -у).`,`Qayerga? «${pl.nom}» → «${pl.acc}» (-а → -у).`,`Where to? «${pl.nom}» → «${pl.acc}» (-а → -у).`)}};
 // --- где или куда: предложный или винительный
 B.gk=(pl0,go0)=>{const pl=pl0||pk(WHERE);const s=pickS(pl);const go=go0!==undefined?go0:pk([true,false]);
  const m=mk([pl.prep,pl.acc],go?pl.acc:pl.prep);
  const q=go?`${cap(s.s)} ${IDTI[s.p]} ${pl.pr} … . (${pl.nom})`:`${cap(s.s)} сейчас ${pl.pr} … . (${pl.nom})`;
  return {t:"choice",q:[insF,q],o:m.o,a:m.a,ns:1,
   why:go?Y(`«${IDTI[s.p]}» → куда? → «${pl.pr} ${pl.acc}».`,`«${IDTI[s.p]}» → qayerga? → «${pl.pr} ${pl.acc}».`,`«${IDTI[s.p]}» → where to? → «${pl.pr} ${pl.acc}».`)
     :Y(`«сейчас ${pl.pr} …» → где? → «${pl.pr} ${pl.prep}».`,`«сейчас ${pl.pr} …» → qayerda? → «${pl.pr} ${pl.prep}».`,`«сейчас ${pl.pr} …» → where? → «${pl.pr} ${pl.prep}».`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(62);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["vi","Идти или ходить?","Идти yoki ходить?","Идти or ходить?"],["fi","Идти: форма","Идти: shakli","Идти: the form"],["fh","Ходить: форма","Ходить: shakli","Ходить: the form"],["ft","Впиши форму","Yozing: shakl","Type the form"],["vn","В или на?","В yoki на?","В or на?"],["ac","Куда? Слово в форме","Qayerga? Soʻz shaklda","Where to? The word in form"],["gk","Где? Куда?","Qayerda? Qayerga?","Where? Where to?"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<4000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vi",14,i=>BT_.vi(i%2===0));
 addN("fi",12,i=>BT_.fi({p:i%6}));
 addN("fh",12,i=>BT_.fh({p:i%6}));
 addN("ft",12,i=>BT_.ft(i%2===0));
 addN("vn",14,i=>BT_.vn(PLCV[i%PLCV.length]));
 addN("ac",12,i=>BT_.ac(FEM[i%FEM.length]));
 addN("gk",12,i=>BT_.gk(WHERE[i%WHERE.length],i%2===0));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.vi(true),()=>B.vi(false),()=>B.vi(),()=>B.fi(),()=>B.fi(),()=>B.fh(),()=>B.fh(),()=>B.ft(true),()=>B.ft(false),()=>B.vn(),()=>B.vn(),()=>B.ac(),()=>B.ac(),()=>B.gk(undefined,true),()=>B.gk(undefined,false),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Нодира студентка. Каждый день она ходит в библиотеку. Сейчас она идёт домой. Алишер — её брат. Он часто ходит в парк, но сегодня идёт дождь. Алишер тоже идёт домой.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира каждый день ходит в библиотеку.",0,Y("В тексте: «Каждый день она ходит в библиотеку».","Matnda: «Каждый день она ходит в библиотеку».","In the text: «Каждый день она ходит в библиотеку»."));
 tf("Сейчас Нодира идёт в парк.",1,Y("В тексте: «Сейчас она идёт домой».","Matnda: «Сейчас она идёт домой».","In the text: «Сейчас она идёт домой»."));
 tf("Алишер — её брат.",0,Y("В тексте: «Алишер — её брат».","Matnda: «Алишер — её брат».","In the text: «Алишер — её брат»."));
 tf("Алишер никогда не ходит в парк.",1,Y("В тексте: «Он часто ходит в парк».","Matnda: «Он часто ходит в парк».","In the text: «Он часто ходит в парк»."));
 tf("Сегодня идёт снег.",1,Y("В тексте: «сегодня идёт дождь».","Matnda: «сегодня идёт дождь».","In the text: «сегодня идёт дождь»."));
 tf("Алишер тоже идёт домой.",0,Y("В тексте: «Алишер тоже идёт домой».","Matnda: «Алишер тоже идёт домой».","In the text: «Алишер тоже идёт домой»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Куда Нодира ходит каждый день?"],["В парк.","В библиотеку.","В магазин."],1,W("В тексте: «Каждый день она ходит в библиотеку».","Matnda: «Каждый день она ходит в библиотеку».","In the text: «Каждый день она ходит в библиотеку»."));
 c(["Куда Нодира идёт сейчас?"],["Домой.","В библиотеку.","На почту."],0,W("В тексте: «Сейчас она идёт домой».","Matnda: «Сейчас она идёт домой».","In the text: «Сейчас она идёт домой»."));
 c(["Кто её брат?"],["Ахмад.","Алишер.","Данил."],1,W("В тексте: «Алишер — её брат».","Matnda: «Алишер — её брат».","In the text: «Алишер — её брат»."));
 c(["Куда Алишер часто ходит?"],["В парк.","В школу.","В бассейн."],0,W("В тексте: «Он часто ходит в парк».","Matnda: «Он часто ходит в парк».","In the text: «Он часто ходит в парк»."));
 c(["Что идёт сегодня?"],["Снег.","Дождь.","Урок."],1,W("В тексте: «сегодня идёт дождь».","Matnda: «сегодня идёт дождь».","In the text: «сегодня идёт дождь»."));
 c(["Кто идёт домой?"],["Нодира и Анна.","Алишер и Анна.","Нодира и Алишер."],2,W("В тексте: «Она идёт домой» и «Алишер тоже идёт домой».","Matnda: «Она идёт домой» va «Алишер тоже идёт домой».","In the text: «Она идёт домой» and «Алишер тоже идёт домой»."));
 c(["Кто студентка?"],["Анна.","Нодира.","Мария."],1,W("В тексте: «Нодира студентка».","Matnda: «Нодира студентка».","In the text: «Нодира студентка»."));
 c(["Куда идёт Алишер?"],["В парк.","Домой.","В школу."],1,W("В тексте: «Алишер тоже идёт домой».","Matnda: «Алишер тоже идёт домой».","In the text: «Алишер тоже идёт домой»."));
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
 debug:{bank,buildTRKI,resolve,PLC,STRS,IDTI,HOD,subjFor}
};
});

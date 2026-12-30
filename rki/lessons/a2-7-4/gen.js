/* Генераторы урока A2-7.4 «Над, под, перед, за, между, рядом с» (модуль A2-7 «С кем? Чем?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, предложный), а не неслова. Предлоги места с творительным падежом: над, под, перед, за, между, рядом с.
   Смысл предлога задаёт либо здравый смысл (лампа над столом, кошка под столом), либо строка-схема перед предложением («Слева — банк, справа — магазин», «Сначала — банк, потом — парк», «Слева направо: парк, школа, банк»). Варианты предлога подобраны так, чтобы верным был только один.
   Не берутся: «куда?» (движение), «чем?» (инструмент), «с кем?», «кем?», другие слова после предлогов, кроме столом, домом, парком, школой, окном, магазином, банком и «метро». «Рядом со школой / со столом» не берётся (со).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите слово после предлога.","Predlogdan keyin soʻzni tanlang.","Choose the word after the preposition.");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «что?».","Soʻzni kerakli shaklda yozing. Qavsda — «что?» soʻzi.","Type the word in the right form. In brackets — the «что?» word.");
const INPR=IN("Выберите предлог.","Predlogni tanlang.","Choose the preposition.");
const INPN=IN("Выберите слово вместо «…».","«…» oʻrniga soʻzni tanlang.","Choose the word instead of «…».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// слова после предлога: n — «что?», i — форма «где?» (после предлога), p — предложный (в / на), r — как образуется, inv — не меняется, st — для улицы, nr — можно «рядом с» (без «со»)
const NN=[
 {n:"стол",i:"столом",p:"столе",r:"+ -ом"},
 {n:"окно",i:"окном",p:"окне",r:"-о → -ом"},
 {n:"дом",i:"домом",p:"доме",r:"+ -ом",st:1,nr:1},
 {n:"парк",i:"парком",p:"парке",r:"+ -ом",st:1,nr:1},
 {n:"школа",i:"школой",p:"школе",r:"-а → -ой",st:1},
 {n:"магазин",i:"магазином",p:"магазине",r:"+ -ом",st:1,nr:1},
 {n:"банк",i:"банком",p:"банке",r:"+ -ом",st:1,nr:1},
 {n:"метро",i:"метро",inv:1,st:1,nr:1}
];
const BYN=Object.fromEntries(NN.map(x=>[x.n,x]));
const STREET=NN.filter(x=>x.st);
const SUBJ=["аптека","кафе","остановка","библиотека","вокзал","банк","магазин","школа","парк","дом","метро"];
// здравый смысл: что над чем, что под чем
// только основы, где по здравому смыслу подходит один предлог (сумка, цветы — могут висеть и лежать, не берутся)
const OVER=[["лампа","стол"],["картина","стол"],["картина","окно"]];
const UNDER=[["кошка","стол"],["собака","стол"],["мяч","стол"],["мяч","окно"]];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const KINDS=["over","under","front","back","near","between"];
const OPTS={over:["над","под","между"],under:["над","под","между"],front:["перед","за","над"],back:["перед","за","над"],near:["рядом с","между","над"],between:["между","за","над"]};
// сцена: kind, sc — строка-схема (если нужна), subj, prep, comps (слова после предлога), verb (необязательно)
function scene(pk,kind,noInv,noBetween){
 let k=kind||pk(KINDS);if(noBetween&&k==="between")k="near";
 let o,tries=0;
 do{
  tries++;
  if(k==="over"||k==="under"){const it=pk(k==="over"?OVER:UNDER);o={kind:k,sc:"",subj:it[0],prep:k==="over"?"над":"под",comps:[BYN[it[1]]]}}
  else if(k==="front"){const y=pk(STREET.filter(x=>!(noInv&&x.inv)));const xs=pk(SUBJ.filter(s=>s!==y.n));o={kind:k,sc:`Сначала — ${xs}, потом — ${y.n}.`,subj:xs,prep:"перед",comps:[y]}}
  else if(k==="back"){const x=pk(STREET.filter(z=>!z.inv));const ys=pk(SUBJ.filter(s=>s!==x.n));o={kind:k,sc:`Сначала — ${x.n}, потом — ${ys}.`,subj:ys,prep:"за",comps:[x]}}
  else if(k==="near"){const y=pk(STREET.filter(z=>z.nr&&!(noInv&&z.inv)));const xs=pk(SUBJ.filter(s=>s!==y.n));o={kind:k,sc:`Слева — ${xs}, справа — ${y.n}.`,subj:xs,prep:"рядом с",comps:[y]}}
  else{const a=pk(STREET);const b=pk(STREET.filter(z=>z!==a));const ys=pk(SUBJ.filter(s=>s!==a.n&&s!==b.n));o={kind:k,sc:`Слева направо: ${a.n}, ${ys}, ${b.n}.`,subj:ys,prep:"между",comps:[a,b]}}
 }while(0);
 o.verb=(k!=="over"&&k!=="under"&&pk([0,1,2])===0)?"находится":"";
 o.ans=o.prep;o.opts=OPTS[k];
 return o;
}
const tail=o=>(o.verb?o.verb+" ":"")+o.prep;
const full=o=>`${cap(o.subj)} ${tail(o)} ${o.comps.map(c=>c.i).join(" и ")}.`;
const holePrep=o=>`${cap(o.subj)} ${o.verb?o.verb+" ":""}… ${o.comps.map(c=>c.i).join(" и ")}.`;
const holeForm=o=>`${cap(o.subj)} ${tail(o)} …`;     // только для одного слова после предлога
const KIND_UZ={over:"«над» — tepada",under:"«под» — pastda",front:"«перед» — oldida",back:"«за» — orqasida",near:"«рядом с» — yonma-yon",between:"«между» — oʻrtada"};
const KIND_EN={over:"«над» — higher up",under:"«под» — lower down",front:"«перед» — in front of",back:"«за» — behind",near:"«рядом с» — side by side",between:"«между» — in the middle"};
const whyPrep=o=>Y(`Правильно: ${o.ans}. ${full(o)}`,`Toʻgʻri: ${o.ans}. ${full(o)} (${KIND_UZ[o.kind]})`,`Correct: ${o.ans}. ${full(o)} (${KIND_EN[o.kind]})`);
const rule=(o,c)=>Y(`${c.n} → ${o.prep} ${c.i}: ${c.r||"не меняется"}.`,`${c.n} → ${o.prep} ${c.i}: ${c.r||"oʻzgarmaydi"}.`,`${c.n} → ${o.prep} ${c.i}: ${c.r||"does not change"}.`);
const PRON=[["я","со мной"],["ты","с тобой"],["он","с ним"],["она","с ней"],["мы","с нами"],["вы","с вами"],["они","с ними"]];
const NAMES=["Алишер","Нодира","Ахмад","Анна","Кейт","Мария"];
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["столо'м","до'мом","па'рком","шко'лой","окно'м","магази'ном","ба'нком","пе'ред","ме'жду","ря'дом","нахо'дится","маши'на"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «что?» или «где?»
 B.ky=()=>{const o=scene(pk,pk(["over","under","front","back","near","between"]));const sub=pk([0,1])===0;
  const c=o.comps.map(x=>x.i).join(" и ");
  const txt=sub?`«${cap(o.subj)}» ${tail(o)} ${c}.`:`${cap(o.subj)} «${tail(o)} ${c}».`;
  const m=mk(["что?","где?"],sub?"что?":"где?");
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,
   why:sub?Y(`«${cap(o.subj)}» — предмет: «что?».`,`«${cap(o.subj)}» — narsa: «что?» (nima?).`,`«${cap(o.subj)}» is a thing: «что?» (what?).`):Y(`«${tail(o)} ${c}» — место: «где?».`,`«${tail(o)} ${c}» — joy: «где?» (qayerda?).`,`«${tail(o)} ${c}» is a place: «где?» (where?).`)}};
 // --- форма после предлога
 B.fm=()=>{const o=scene(pk,pk(["over","under","front","back","near"]),1);const c=o.comps[0];const m=mk([c.i,c.n,c.p],c.i);
  return {t:"choice",q:[INFM,`${o.prep} … («${c.n}»)`],o:m.o,a:m.a,why:rule(o,c)}};
 // --- слово в предложении
 B.sn=()=>{const o=scene(pk,pk(["over","under","front","back","near"]),1);const c=o.comps[0];const m=mk([c.i,c.n,c.p],c.i);
  return {t:"choice",q:[INSN,holeForm(o)+" ("+c.n+")"],o:m.o,a:m.a,why:rule(o,c)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const o=scene(pk,pk(["over","under","front","back","near"]),1);const c=o.comps[0];
  return {t:"type",q:[INV,`${holeForm(o)} (${c.n})`],a:[c.i],why:rule(o,c)}};
 // --- выбери предлог (схема или здравый смысл)
 B.pr=()=>{const o=scene(pk);const m=mk(o.opts,o.ans);
  return {t:"choice",q:o.sc?[INPR,o.sc,holePrep(o)]:[INPR,holePrep(o)],o:m.o,a:m.a,why:whyPrep(o)}};
 // --- рядом со мной, с ним…
 B.pn=()=>{const nm=pk(NAMES);const r=pk(PRON);const wr=sh(PRON.filter(z=>z!==r)).slice(0,2);const m=mk([r[1],wr[0][1],wr[1][1]],r[1]);
  const txt=`${nm} стоит рядом … (${r[0]}).`;
  return {t:"choice",q:[INPN,txt],o:m.o,a:m.a,
   why:Y(`рядом с + «${r[0]}» → ${r[1]}.`,`рядом с + «${r[0]}» → ${r[1]}.`,`рядом с + «${r[0]}» → ${r[1]}.`)}};
 // --- порядок слов
 B.ord=()=>{const o=scene(pk);const verb=o.verb?[o.verb]:[];const pw=o.prep.split(" ");
  const cw=[];o.comps.forEach((c,i)=>{if(i)cw.push("и");cw.push(c.i)});
  const tiles=[o.subj,...verb,...pw,...cw];   // плитки строчными: заглавная выдаёт начало предложения
  const orders=o.comps.length===2?[[o.comps[0].i,o.comps[1].i],[o.comps[1].i,o.comps[0].i]]:[[o.comps[0].i]];
  const A=[];orders.forEach(cs=>{const cstr=cs.join(" и ");A.push(`${cap(o.subj)} ${verb.join(" ")} ${pw.join(" ")} ${cstr}`.replace(/\s+/g," "));A.push(`${pw.join(" ")} ${cstr} ${verb.join(" ")} ${cap(o.subj)}`.replace(/\s+/g," "))});
  return {t:"order",q:o.sc?[INO,o.sc]:INO,w:sh(tiles),a:A,end:".",why:whyPrep(o)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(274);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix",A("Микс — 20 зада'ний"),"Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr",A("Слова' и перево'д"),"Soʻzlar va tarjima","Words and translation"],["ky",A("Что? и'ли где?"),"Nima? yoki qayerda?",A("Что? or где?")],["fm",A("Сло'во по'сле предло'га"),"Predlogdan keyingi soʻz","The word after the preposition"],["sn",A("Сло'во в предложе'нии"),"Gapdagi soʻz","The word in the sentence"],["vf",A("Вста'вьте сло'во"),"Soʻzni yozing","Type the word"],["pr",A("Како'й предло'г?"),"Qaysi predlog?","Which preposition?"],["pn",A("Ря'дом со мной, с ним…"),A("Ря'дом со мной, с ним…"),A("Ря'дом со мной, с ним…")],["ord",A("Поря'док слов"),"Soʻzlar tartibi","Word order"],["st",A("Ударе'ние"),"Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("pr",14,()=>BT_.pr());
 addN("pn",14,()=>BT_.pn());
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
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.pn(),()=>B.pn(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Анна живёт в Ташкенте.",0,"В тексте: «Я живу в Ташкенте».","Matnda: «Я живу в Ташкенте».","In the text: «Я живу в Ташкенте».");
 tf("Дом Анны рядом с банком.",1,"В тексте: «Мой дом рядом с метро».","Matnda: «Мой дом рядом с метро».","In the text: «Мой дом рядом с метро».");
 tf("Школа за парком.",0,"В тексте: «За парком школа».","Matnda: «За парком школа».","In the text: «За парком школа».");
 tf("Магазин рядом с метро.",1,"В тексте: «Между школой и банком магазин».","Matnda: «Между школой и банком магазин».","In the text: «Между школой и банком магазин».");
 tf("Перед домом метро.",1,"В тексте: «Перед домом парк».","Matnda: «Перед домом парк».","In the text: «Перед домом парк».");
 tf("Вечером Анна гуляет в парке.",0,"В тексте: «Вечером я гуляю в парке».","Matnda: «Вечером я гуляю в парке».","In the text: «Вечером я гуляю в парке».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Анна?",["Школьница.","Студентка.","Учительница."],0,"В тексте: «Я школьница».","Matnda: «Я школьница».","In the text: «Я школьница».");
 c("Где живёт Анна?",["В Самарканде.","В Ташкенте.","В Лондоне."],1,"В тексте: «Я живу в Ташкенте».","Matnda: «Я живу в Ташкенте».","In the text: «Я живу в Ташкенте».");
 c("Где дом Анны?",["Рядом с метро.","Между школой и банком.","Над парком."],0,"В тексте: «Мой дом рядом с метро».","Matnda: «Мой дом рядом с метро».","In the text: «Мой дом рядом с метро».");
 c("Что перед домом?",["Школа.","Банк.","Парк."],2,"В тексте: «Перед домом парк».","Matnda: «Перед домом парк».","In the text: «Перед домом парк».");
 c("Что за парком?",["Кафе.","Школа.","Метро."],1,"В тексте: «За парком школа».","Matnda: «За парком школа».","In the text: «За парком школа».");
 c("Что между школой и банком?",["Магазин.","Парк.","Метро."],0,"В тексте: «Между школой и банком магазин».","Matnda: «Между школой и банком магазин».","In the text: «Между школой и банком магазин».");
 c("Где Анна гуляет вечером?",["В школе.","В магазине.","В парке."],2,"В тексте: «Вечером я гуляю в парке».","Matnda: «Вечером я гуляю в парке».","In the text: «Вечером я гуляю в парке».");
 c("Где школа?",["Перед домом.","За парком.","Рядом с метро."],1,"В тексте: «За парком школа».","Matnda: «За парком школа».","In the text: «За парком школа».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «где?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,NN,STRS,scene}
};
});

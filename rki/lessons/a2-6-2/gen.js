/* Генераторы урока A2-6.2 «Кому нужно? Кому можно?» (модуль A2-6 «Кому?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Человек — в форме «Кому?» (дательный, единственное число, готовые слова); нужен / нужна / нужно / нужны — по предмету (он / она / оно / они); нравится / нравятся — по предмету (один / много); можно или нельзя и жарко или холодно, весело или скучно — по ответу «Да» / «Нет» в самом задании. Неверные формы — настоящие формы того же слова (родительный, винительный, именительный), а не несловá.
   Не берутся: возраст, «к кому», «помогать / дарить / давать», множественное число существительных (кроме формулы), «чувствовать», «должен»; изолированные вопросы на ударение с именами и словами с двумя ударениями.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFD=IN("Выберите слово. В скобках — слово.","Soʻzni tanlang. Qavsda — soʻz.","Choose the word. In brackets — the word.");
const INNZ=IN("Выберите слово. Смотрите на предмет.","Soʻzni tanlang. Narsaga qarang.","Choose the word. Look at the thing.");
const INNG=IN("Выберите слово: нравится или нравятся?","Soʻzni tanlang: нравится yoki нравятся?","Choose the word: нравится or нравятся?");
const INMN=IN("Выберите слово. Смотрите на ответ: «Да» или «Нет».","Soʻzni tanlang. Javobga qarang: «Да» yoki «Нет».","Choose the word. Look at the answer: «Да» or «Нет».");
const INV=IN("Вставьте слово «Кому?». В скобках — слово.","«Кому?» soʻzini yozing. Qavsda — soʻz.","Type the «Кому?» word. In brackets — the word.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// люди: n — «Кто?», d — «Кому?», w — настоящие неверные формы (другие падежи), nm — имя собственное
const PE=[
 {n:"сестра",d:"сестре",w:["сестры","сестру"]},{n:"подруга",d:"подруге",w:["подруги","подругу"]},{n:"мама",d:"маме",w:["мамы","маму"]},
 {n:"бабушка",d:"бабушке",w:["бабушки","бабушку"]},{n:"дедушка",d:"дедушке",w:["дедушки","дедушку"]},{n:"брат",d:"брату",w:["брата","брат"]},
 {n:"друг",d:"другу",w:["друга","друг"]},{n:"врач",d:"врачу",w:["врача","врач"]},{n:"ребёнок",d:"ребёнку",w:["ребёнка","ребёнок"]},
 {n:"учитель",d:"учителю",w:["учитель","учителем"]},{n:"Нодира",d:"Нодире",w:["Нодиры","Нодиру"],nm:1},{n:"Мария",d:"Марии",w:["Марию","Мария"],nm:1},
 {n:"Алишер",d:"Алишеру",w:["Алишера","Алишер"],nm:1},{n:"Ахмад",d:"Ахмаду",w:["Ахмада","Ахмад"],nm:1}
];
const dl=p=>p.nm?p.d:p.d.toLowerCase();       // «Кому?» в середине предложения
// предметы после «нужен / нужна / нужно / нужны»: g — какое слово верное
const THN=[["словарь","нужен"],["чай","нужен"],["сок","нужен"],["телефон","нужен"],["билет","нужен"],["торт","нужен"],["книга","нужна"],["вода","нужна"],["ручка","нужна"],["тетрадь","нужна"],["куртка","нужна"],["шапка","нужна"],["молоко","нужно"],["письмо","нужно"],["мороженое","нужно"],["билеты","нужны"],["цветы","нужны"],["деньги","нужны"],["книги","нужны"],["фотографии","нужны"]];
// предметы после «нравится / нравятся»
const THG=[["чай","нравится"],["фильм","нравится"],["музыка","нравится"],["футбол","нравится"],["суп","нравится"],["торт","нравится"],["мороженое","нравится"],["цветы","нравятся"],["фотографии","нравятся"],["книги","нравятся"],["фильмы","нравятся"],["машины","нравятся"]];
const PRON={"нужен":"он","нужна":"она","нужно":"оно","нужны":"они","нравится":"один","нравятся":"много"};
const INFS=["читать","играть","отдыхать","сидеть здесь","смотреть фильм","слушать музыку","спать","гулять"];
const FEEL=[["жарко","холодно"],["весело","скучно"]];
const NZ=["нужен","нужна","нужно","нужны"];
const WHYD=p=>{const e=p.d.slice(-1);return Y(`«Кому?» — ${p.d} (${p.n} → ${p.d}, -${e}).`,`«Кому?» — ${p.d} (${p.n} → ${p.d}, -${e}).`,`«Кому?» — ${p.d} (${p.n} → ${p.d}, -${e}).`)};
const WHYT=(th,f)=>Y(`${th} — ${PRON[f]}: ${f}.`,`${th} — ${PRON[f]}: ${f}. Soʻz narsaga mos keladi, odamga emas.`,`${th} — ${PRON[f]}: ${f}. The word agrees with the thing, not with the person.`);
const WHYG=(th,f)=>Y(`${th}: ${f==="нравится"?"один предмет":"много предметов"} — ${f}.`,`${th}: ${f==="нравится"?"bitta narsa":"koʻp narsa"} — ${f}.`,`${th}: ${f==="нравится"?"one thing":"many things"} — ${f}.`);
// ударение: слова без омографов, без двух допустимых ударений, без имён
const STRS=["сестре'","подру'ге","бра'ту","ма'ме","дру'гу","учи'телю","врачу'","де'душке","ба'бушке","ну'жен","нужна'","нужны'","нра'вится","нра'вятся","хо'лодно","жа'рко","ве'село","ску'чно","мо'жно","нельзя'","на'до","ну'жно"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // предложение-рамка для «Кому?»: вернуть {fr — хвост после пропуска}
 const frame=()=>{const t=pk([0,1,2,3]);
  if(t===0){const x=pk(THN);return x[0]&&{fr:`${x[1]} ${x[0]}.`}}
  if(t===1){const x=pk(THG);return {fr:`${x[1]} ${x[0]}.`}}
  if(t===2){return {fr:`${pk(["можно","нельзя","надо"])} ${pk(INFS)}.`}}
  const f=pk(FEEL);return {fr:`${pk(f)}.`}};
 // --- «Кому?»: выбери форму слова в скобках
 B.fd=()=>{const p=pk(PE);const f=frame();const m=mk([cap(p.d),...sh(p.w).slice(0,2).map(cap)],cap(p.d));
  return {t:"choice",q:[INFD,`(${p.n}) … ${f.fr}`],o:m.o,a:m.a,why:WHYD(p)}};
 // --- нужен / нужна / нужно / нужны — по предмету
 B.nz=()=>{const p=pk(PE);const x=pk(THN);const m=mk(NZ,x[1]);
  return {t:"choice",q:[INNZ,`${cap(p.d)} … ${x[0]}.`],o:m.o,a:m.a,why:WHYT(x[0],x[1])}};
 // --- нравится / нравятся
 B.ng=()=>{const p=pk(PE);const x=pk(THG);const m=mk(["нравится","нравятся"],x[1]);
  return {t:"choice",q:[INNG,`${cap(p.d)} … ${x[0]}.`],o:m.o,a:m.a,why:WHYG(x[0],x[1])}};
 // --- можно или нельзя: по ответу «Да» / «Нет»
 B.mn=()=>{const yes=pk([1,0]);let p,inf;
  if(yes){p=pk(PE);inf=pk(INFS)}else{p=pk(PE);inf=pk(["спать здесь","гулять здесь"])}
  const m=mk(["можно","нельзя"],yes?"можно":"нельзя");
  return {t:"choice",q:[INMN,`— ${cap(p.d)} можно ${inf}? — ${yes?"Да":"Нет"}, ${dl(p)} … ${inf}.`],o:m.o,a:m.a,
   why:yes?Y(`«Да» — можно.`,`«Да» — можно (mumkin).`,`«Да» — можно (may).`):Y(`«Нет» — нельзя.`,`«Нет» — нельзя (mumkin emas).`,`«Нет» — нельзя (must not).`)}};
 // --- жарко / холодно, весело / скучно: «Да» — то же слово, «Нет» — противоположное
 B.fe=()=>{const p=pk(PE);const f=pk(FEEL);const w=sh(f);const yes=pk([1,0]);const q=w[0],o=w[1];
  const m=mk([q,o],yes?q:o);
  return {t:"choice",q:[INMN,`— ${cap(p.d)} ${q}? — ${yes?"Да":"Нет"}, ${dl(p)} … .`],o:m.o,a:m.a,
   why:yes?Y(`«Да» — то же слово: ${q}.`,`«Да» — oʻsha soʻz: ${q}.`,`«Да» — the same word: ${q}.`):Y(`«Нет» — другое слово: ${o}.`,`«Нет» — qarama-qarshi soʻz: ${o}.`,`«Нет» — the opposite word: ${o}.`)}};
 // --- вставь слово «Кому?» (ввод): без ребёнка (ё)
 B.vf=()=>{let p;do{p=pk(PE)}while(p.n==="ребёнок");const f=frame();
  return {t:"type",q:[INV,`(${p.n}) … ${f.fr}`],a:[p.d],why:WHYD(p)}};
 // --- порядок слов
 B.ord=()=>{const p=pk(PE);const t=pk([0,1,2,3]);let w,main,alts,end=".";
  const D=cap(p.d);
  if(t===0){const x=pk(THN);w=[D,x[1],x[0]];main=`${p.d} ${x[1]} ${x[0]}`;alts=[`${x[0]} ${x[1]} ${p.d}`]}
  else if(t===1){const x=pk(THG);w=[D,x[1],x[0]];main=`${p.d} ${x[1]} ${x[0]}`;alts=[`${x[0]} ${x[1]} ${p.d}`]}
  else if(t===2){const m=pk(["нельзя","надо"]);const inf=pk(m==="надо"?["читать","играть","отдыхать","спать","гулять"]:["читать","играть","отдыхать","спать","гулять"]);w=[D,m,inf];main=`${p.d} ${m} ${inf}`;alts=[`${inf} ${p.d} ${m}`]}
  else{const f=pk(["жарко","холодно","весело","скучно"]);w=[D,f,"сейчас"];main=`${p.d} ${f} сейчас`;alts=[`${p.d} сейчас ${f}`,`сейчас ${p.d} ${f}`]}
  return {t:"order",q:INO,w:sh(w),a:[main,...alts],end,why:WHYD(p)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(262);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fd","Кому? Форма слова","Kimga? Soʻz shakli","Кому? The form of the word"],["nz","Нужен, нужна, нужно, нужны","Нужен, нужна, нужно, нужны","Нужен, нужна, нужно, нужны"],["ng","Нравится или нравятся?","Нравится yoki нравятся?","Нравится or нравятся?"],["mn","Можно или нельзя?","Можно yoki нельзя?","Можно or нельзя?"],["fe","Жарко, холодно, весело, скучно","Жарко, холодно, весело, скучно","Жарко, холодно, весело, скучно"],["vf","Вставьте слово «Кому?»","«Кому?» soʻzini yozing","Type the «Кому?» word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fd",14,()=>BT_.fd());
 addN("nz",14,()=>BT_.nz());
 addN("ng",14,()=>BT_.ng());
 addN("mn",14,()=>BT_.mn());
 addN("fe",14,()=>BT_.fe());
 addN("vf",14,()=>BT_.vf());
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
 [()=>B.fd(),()=>B.fd(),()=>B.nz(),()=>B.nz(),()=>B.ng(),()=>B.ng(),()=>B.mn(),()=>B.mn(),()=>B.fe(),()=>B.fe(),()=>B.vf(),()=>B.vf(),()=>B.ord(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Алишер. Сегодня у нас дома все: мама, дедушка, бабушка, Нодира и Ахмад. Дедушке нужен чай, а бабушке нужна вода. Бабушке нравятся цветы. Маме нужна книга. Нодире жарко, а Ахмаду холодно. Мне надо читать, а потом мне можно играть.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Дедушке нужен чай.",0,"В тексте: «Дедушке нужен чай».","Matnda: «Дедушке нужен чай».","In the text: «Дедушке нужен чай».");
 tf("Бабушке нужен сок.",1,"В тексте: «бабушке нужна вода».","Matnda: «бабушке нужна вода».","In the text: «бабушке нужна вода».");
 tf("Нодире холодно.",1,"В тексте: «Нодире жарко».","Matnda: «Нодире жарко».","In the text: «Нодире жарко».");
 tf("Маме нужна книга.",0,"В тексте: «Маме нужна книга».","Matnda: «Маме нужна книга».","In the text: «Маме нужна книга».");
 tf("Алишеру надо читать.",0,"В тексте: «Мне надо читать» — это говорит Алишер.","Matnda: «Мне надо читать» — buni Alisher aytadi.","In the text: «Мне надо читать» — Alisher says it.");
 tf("Ахмаду жарко.",1,"В тексте: «Ахмаду холодно».","Matnda: «Ахмаду холодно».","In the text: «Ахмаду холодно».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кому нужна вода?",["Дедушке.","Бабушке.","Маме."],1,"В тексте: «бабушке нужна вода».","Matnda: «бабушке нужна вода».","In the text: «бабушке нужна вода».");
 c("Кому нравятся цветы?",["Бабушке.","Нодире.","Ахмаду."],0,"В тексте: «Бабушке нравятся цветы».","Matnda: «Бабушке нравятся цветы».","In the text: «Бабушке нравятся цветы».");
 c("Кому нужен чай?",["Алишеру.","Маме.","Дедушке."],2,"В тексте: «Дедушке нужен чай».","Matnda: «Дедушке нужен чай».","In the text: «Дедушке нужен чай».");
 c("Кому нужна книга?",["Нодире.","Маме.","Бабушке."],1,"В тексте: «Маме нужна книга».","Matnda: «Маме нужна книга».","In the text: «Маме нужна книга».");
 c("Кому жарко?",["Ахмаду.","Нодире.","Алишеру."],1,"В тексте: «Нодире жарко».","Matnda: «Нодире жарко».","In the text: «Нодире жарко».");
 c("Кому холодно?",["Нодире.","Алишеру.","Ахмаду."],2,"В тексте: «Ахмаду холодно».","Matnda: «Ахмаду холодно».","In the text: «Ахмаду холодно».");
 c("Алишеру надо читать, а потом ему можно …",["играть.","спать.","гулять."],0,"В тексте: «потом мне можно играть».","Matnda: «потом мне можно играть».","In the text: «потом мне можно играть».");
 c("Кто сегодня дома?",["Мама, дедушка, бабушка, Нодира и Ахмад.","Только мама и дедушка.","Только бабушка."],0,"В тексте: «у нас дома все: мама, дедушка, бабушка, Нодира и Ахмад».","Matnda: «у нас дома все: мама, дедушка, бабушка, Нодира и Ахмад».","In the text: «у нас дома все: мама, дедушка, бабушка, Нодира и Ахмад».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «кому?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,PE,THN,THG,STRS}
};
});

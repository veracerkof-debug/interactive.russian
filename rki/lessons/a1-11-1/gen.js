/* Генераторы урока A1-11.1 «Буду + инфинитив» (модуль A1-11 «Планы»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — не та форма «быть» (будешь вместо буду), глагол не в инфинитиве (читаю, читал), «нет» вместо «не»;
   «пойду / поеду», «буду идти / ехать», совершенный вид и повелительное не используются. Глагол в прошедшем согласован с родом подлежащего (Нодира читала, Алишер читал);
   «вчера» — только с прошедшим, «завтра» — только с будущим (настоящее с «завтра» и будущее с «сейчас» как варианты не берутся: допустимы в речи).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const BUD={я:"буду",ты:"будешь",он:"будет",она:"будет",мы:"будем",вы:"будете",они:"будут"};
const FORMS=["буду","будешь","будет","будем","будете","будут"];
// глаголы: [инфинитив, настоящее по лицам, прошедшее (м, ж, мн.)]
const VB=[
 ["читать",{я:"читаю",ты:"читаешь",он:"читает",она:"читает",мы:"читаем",вы:"читаете",они:"читают"},["читал","читала","читали"]],
 ["работать",{я:"работаю",ты:"работаешь",он:"работает",она:"работает",мы:"работаем",вы:"работаете",они:"работают"},["работал","работала","работали"]],
 ["гулять",{я:"гуляю",ты:"гуляешь",он:"гуляет",она:"гуляет",мы:"гуляем",вы:"гуляете",они:"гуляют"},["гулял","гуляла","гуляли"]],
 ["играть",{я:"играю",ты:"играешь",он:"играет",она:"играет",мы:"играем",вы:"играете",они:"играют"},["играл","играла","играли"]],
 ["отдыхать",{я:"отдыхаю",ты:"отдыхаешь",он:"отдыхает",она:"отдыхает",мы:"отдыхаем",вы:"отдыхаете",они:"отдыхают"},["отдыхал","отдыхала","отдыхали"]],
 ["рисовать",{я:"рисую",ты:"рисуешь",он:"рисует",она:"рисует",мы:"рисуем",вы:"рисуете",они:"рисуют"},["рисовал","рисовала","рисовали"]],
 ["смотреть",{я:"смотрю",ты:"смотришь",он:"смотрит",она:"смотрит",мы:"смотрим",вы:"смотрите",они:"смотрят"},["смотрел","смотрела","смотрели"]]
];
const PASTI=p=>p==="он"||p==="я"||p==="ты"?0:p==="она"?1:2;
// герои по базе docs/rki-geroi: [имя, род]
const NM=[["Нодира","f"],["Алишер","m"],["Ахмад","m"],["Анна","f"],["Кейт","f"],["Мария","f"],["Ержан","m"]];
const GEN=Object.fromEntries(NM);
const PAIRS=[["Нодира","Алишер"],["Кейт","Мария"],["Ахмад","Ержан"],["Анна","Мария"]];
// места: [верная форма, неверная 1 (другой предлог), неверная 2 (вопрос «куда?»), кто там бывает]
const PLC=[
 ["в школе","на школе","в школу",["Алишер","Анна","Кейт"],"школа"],
 ["в университете","на университете","в университет",["Нодира","Мария","Ахмад"],"университет"],
 ["в парке","на парке","в парк",["Алишер","Анна","Кейт","Мария","Нодира","Ахмад"],"парк"],
 ["на вокзале","в вокзале","на вокзал",["Ахмад"],"вокзал"],
 ["на стадионе","в стадионе","на стадион",["Алишер"],"стадион"],
 ["на работе","в работе","на работу",["Ержан","Кейт"],"работа"],
 ["в библиотеке","на библиотеке","в библиотеку",["Нодира","Анна"],"библиотека"]
];
const COMMON=["дома","в кафе","в парке"];   // места, подходящие всем
const PL1=["дома","в школе","в парке","в кафе","в университете","на вокзале","на работе","в библиотеке"];
const placesOf=n=>[...COMMON,...PLC.filter(p=>p[3].includes(n)).map(p=>p[0])];
const ACT=["читать","писать","работать","гулять","играть","отдыхать","рисовать","смотреть"];
const STRS=["бу'ду","бу'дешь","бу'дет","бу'дем","бу'дете","бу'дут","за'втра","ско'ро","гото'вить","де'лать","ве'чером","отдыха'ть"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const other=(f,excl)=>FORMS.filter(x=>x!==f&&!(excl||[]).includes(x));
 const W=(f,excl)=>sh(other(f,excl)).slice(0,2);
 // подлежащее для сценария: [текст подлежащего, местоимение (лицо), место]
 const scen=k=>{
  if(k===0){return {q:`Завтра я … ${pk(PL1)}.`,p:"я"}}
  if(k===1){const n=pk(NM)[0];return {q:`${n}, завтра ты … ${pk(placesOf(n))}.`,p:"ты"}}
  if(k===2){const n=pk(NM)[0];return {q:`Завтра ${n} … ${pk(placesOf(n))}.`,p:GEN[n]==="m"?"он":"она"}}
  if(k===3){const q=pk(PAIRS);return {q:`Мы — ${q[0]} и ${q[1]}. Завтра мы … ${pk(COMMON)}.`,p:"мы"}}
  if(k===4){const q=pk(PAIRS);return {q:`${q[0]} и ${q[1]}, вы … завтра ${pk(COMMON)}?`,p:"вы"}}
  const q=pk(PAIRS);return {q:`${q[0]} и ${q[1]} … завтра ${pk(COMMON)}.`,p:"они"}};
 // --- буду / будешь / будет … (быть + место)
 B.fm=()=>{const s=scen(pk([0,1,2,3,4,5]));const f=BUD[s.p];const m=mk([f,...W(f)],f);
  return {t:"choice",q:[INW,s.q],o:m.o,a:m.a,why:Y(`«${s.p}» → ${f}.`,`«${s.p}» → ${f}.`,`«${s.p}» → ${f}.`)}};
 // --- верное предложение из трёх: форма «быть» и инфинитив
 B.sn=()=>{const p=pk(["я","ты","он","она","мы","вы","они"]);const v=pk(VB);const inf=v[0];
  const good=`Завтра ${p} ${BUD[p]} ${inf}.`;
  const e1=`Завтра ${p} ${pk(other(BUD[p],p==="он"||p==="она"?["будет"]:[]))} ${inf}.`;
  const e2=`Завтра ${p} ${BUD[p]} ${v[1][p]}.`;
  const e3=`Завтра ${p} ${BUD[p]} ${v[2][PASTI(p)]}.`;
  const bads=sh([e1,e2,e3]).slice(0,2);const m=mk([good,...bads],good);
  return {t:"choice",q:[INS,`${p} + ${inf} + завтра`],o:m.o,a:m.a,why:Y(`«${p}» → ${BUD[p]}, дальше — инфинитив: ${good}`,`«${p}» → ${BUD[p]}, keyin — infinitiv: ${good}`,`«${p}» → ${BUD[p]}, then the infinitive: ${good}`)}};
 // --- вчера и завтра: прошедшее или будущее (по слову «вчера / завтра»)
 B.tm=()=>{const pr=pk([0,0,1]);const v=pk(VB);let sj,p,gi;
  if(pr===0){const n=pk(NM);sj=n[0];p=n[1]==="m"?"он":"она"}else{const q=pk(PAIRS);sj=q[0]+" и "+q[1];p="они"}
  const past=v[2][PASTI(p)];const wrongG=p==="он"?v[2][1]:p==="она"?v[2][0]:v[2][0];
  const fut=`${BUD[p]} ${v[0]}`;const futBad=`${BUD[p==="он"||p==="она"?"ты":"мы"]} ${v[0]}`;
  const when=pk(["вчера","завтра"]);let good,bads;
  if(when==="завтра"){good=fut;bads=[past,futBad]}else{good=past;bads=[fut,wrongG]}
  const m=mk([good,...bads],good);
  return {t:"choice",q:[INF,`${cap(when)} ${sj} …`],o:m.o,a:m.a,why:when==="завтра"?Y(`«Завтра» → будущее: ${good}.`,`«Завтра» → kelasi zamon: ${good}.`,`«Завтра» → the future: ${good}.`):Y(`«Вчера» → прошедшее: ${good}.`,`«Вчера» → oʻtgan zamon: ${good}.`,`«Вчера» → the past: ${good}.`)}};
 // --- в или на
 B.pl=()=>{const pc=pk(PLC);const n=pk(pc[3]);const m=mk([pc[0],pc[1],pc[2]],pc[0]);
  return {t:"choice",q:[INW,`${n}: ${pc[4]}. Завтра ${n} будет … .`],o:m.o,a:m.a,why:Y(`Правильно: ${pc[0]}.`,`Toʻgʻri: ${pc[0]}.`,`Correct: ${pc[0]}.`)}};
 // --- ответ на вопрос «Ты будешь …?»
 B.qa=()=>{const k=pk([0,1,2,3]);const x=pk([...PL1,...ACT]);let q,f,ex;
  if(k===0){const n=pk(NM)[0];const x=pk([...placesOf(n),...ACT]);q=`— ${n}, ты будешь ${x}? — Да, …`;f="буду";ex=["будем"]}
  else if(k===1){const r=pk(PAIRS);q=`— ${r[0]} и ${r[1]}, вы будете ${pk(COMMON)}? — Да, …`;f="будем";ex=["буду"]}
  else if(k===2){const n=pk(NM)[0];const x=pk([...placesOf(n),...ACT]);q=`— ${n} будет ${x}? — Да, …`;f="будет";ex=["будем","будете"]}
  else{const r=pk(PAIRS);q=`— ${r[0]} и ${r[1]} будут ${pk(COMMON)}? — Да, …`;f="будут";ex=["буду","будем"]}
  const bad=sh(other(f,ex)).slice(0,2);const m=mk([f,...bad],f);
  return {t:"choice",q:[INW,q],o:m.o,a:m.a,why:Y(`Правильный ответ: «Да, ${f}.»`,`Toʻgʻri javob: «Да, ${f}.»`,`The correct answer: «Да, ${f}.»`)}};
 // --- вставь слово (ввод с клавиатуры)
 B.vf=()=>{const s=scen(pk([0,1,2,3,4,5]));const f=BUD[s.p];
  return {t:"type",q:[INV,s.q],a:[f],why:Y(`«${s.p}» → ${f}.`,`«${s.p}» → ${f}.`,`«${s.p}» → ${f}.`)}};
 // --- порядок слов (допустимы все естественные порядки)
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const p=pk(["я","ты","он","она","мы","вы","они"]);const v=pk(ACT);const b=BUD[p];
   return {t:"order",q:INO,w:["Завтра",p,b,v],a:[`Завтра ${p} ${b} ${v}`,`${cap(p)} завтра ${b} ${v}`,`${cap(p)} ${b} ${v} завтра`],end:".",why:Y("Порядок: кто + буду / будешь … + инфинитив. «Завтра» — в начале или в конце: «Завтра я буду читать», «Я буду читать завтра».","Tartib: kim + буду / будешь … + infinitiv. «Завтра» — boshida yoki oxirida: «Завтра я буду читать», «Я буду читать завтра».","Order: who + буду / будешь … + the infinitive. «Завтра» is at the start or at the end: «Завтра я буду читать», «Я буду читать завтра».")}}
  if(k===1){const p=pk(["ты","вы"]);const b=BUD[p];
   if(pk([0,1])) return {t:"order",q:INO,w:["Где",p,b,"завтра"],a:[`Где ${p} ${b} завтра`,`Где ${b} ${p} завтра`,`Где ${p} завтра ${b}`],end:"?",why:Y("Вопрос: где + ты будешь + завтра?","Savol: где + ты будешь + завтра?","A question: где + ты будешь + завтра?")};
   return {t:"order",q:INO,w:["Что",p,b,"делать"],a:[`Что ${p} ${b} делать`,`Что ${b} делать ${p}`],end:"?",why:Y("Вопрос: что + ты будешь + делать? Можно и: «Что будешь делать ты?»","Savol: что + ты будешь + делать? Boshqa tartib ham mumkin: «Что будешь делать ты?»","A question: что + ты будешь + делать? Also possible: «Что будешь делать ты?»")}}
  if(k===2){const n=pk(NM);const b=n[0];const v=pk(ACT);
   if(pk([0,1])) return {t:"order",q:INO,w:["Где","будет",b,"завтра"],a:[`Где будет ${b} завтра`,`Где ${b} будет завтра`],end:"?",why:Y("Вопрос: где + будет + имя + завтра?","Savol: где + будет + ism + завтра?","A question: где + будет + a name + завтра?")};
   return {t:"order",q:INO,w:["Что","будет","делать",b],a:[`Что будет делать ${b}`,`Что ${b} будет делать`],end:"?",why:Y("Вопрос: что + будет делать + имя? Можно и: «Что Нодира будет делать?»","Savol: что + будет делать + ism? Boshqa tartib ham mumkin: «Что Нодира будет делать?»","A question: что + будет делать + a name? Also possible: «Что Нодира будет делать?»")}}
  const p=pk(["я","ты","он","она","мы","вы","они"]);const v=pk(ACT);const b=BUD[p];
  return {t:"order",q:INO,w:[cap(p),"не",b,v],a:[`${cap(p)} не ${b} ${v}`],end:".",why:Y("Порядок: кто + не + буду / будешь … + инфинитив.","Tartib: kim + не + буду / будешь … + infinitiv.","Order: who + не + буду / будешь … + the infinitive.")}};
 // --- не буду
 B.ng=()=>{const p=pk(["я","ты","он","она","мы","вы","они"]);const v=pk(VB);const b=BUD[p];
  const good=`${cap(p)} не ${b} ${v[0]}.`;const bad1=`${cap(p)} нет ${b} ${v[0]}.`;const bad2=`${cap(p)} не ${b} ${v[1][p]}.`;
  const m=mk([good,bad1,bad2],good);
  return {t:"choice",q:[INS,`${p} + не + ${b} + ${v[0]}`],o:m.o,a:m.a,why:Y(`«Не» — перед «${b}», дальше — инфинитив: ${good}`,`«Не» — «${b}» dan oldin, keyin — infinitiv: ${good}`,`«Не» is before «${b}», then the infinitive: ${good}`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(101);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Буду, будешь, будет…","Буду, будешь, будет… (kim?)","Буду, будешь, будет… (who?)"],["sn","Верное предложение","Toʻgʻri gap","The correct sentence"],["tm","Вчера и завтра","Вчера va завтра (kecha, ertaga)","Вчера and завтра (yesterday, tomorrow)"],["pl","В или на?","В yoki на?","В or на?"],["qa","Да, буду","Да, буду (javob)","Да, буду (the answer)"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["ng","Не буду","Не буду (inkor)","Не буду (negative)"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||""]);
// слова для вопросов «что значит»: фраза «не буду» не берём (в тесте слова с одинаковым смыслом не показываем вместе)
const TRW=WORDS.filter(w=>P(w)!=="не буду");
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*4){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("tm",14,()=>BT_.tm());
 addN("pl",14,()=>BT_.pl());
 addN("qa",14,()=>BT_.qa());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord([0,1,2,3][k%4]));
 addN("ng",14,()=>BT_.ng());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.tm(),()=>B.tm(),()=>B.pl(),()=>B.qa(),()=>B.qa(),()=>B.vf(),()=>B.vf(),()=>B.ord(rnd([0,1,2])),()=>B.ord(3),()=>B.ng(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Алишер. Мне 12 лет. Я живу в Самарканде. Завтра я буду в школе. Потом я буду играть в футбол на улице. Вечером я буду дома. Моя сестра Нодира будет в университете. Вечером она будет дома и будет читать. Мама будет работать. Вечером она будет готовить ужин. Вечером мы будем вместе пить чай.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Алишер будет завтра в школе.",0,"В тексте: «Завтра я буду в школе».","Matnda: «Завтра я буду в школе».","In the text: «Завтра я буду в школе».");
 tf("Алишер будет играть в футбол дома.",1,"В тексте: «играть в футбол на улице».","Matnda: «играть в футбол на улице».","In the text: «играть в футбол на улице».");
 tf("Нодира будет в школе.",1,"В тексте: «Нодира будет в университете».","Matnda: «Нодира будет в университете».","In the text: «Нодира будет в университете».");
 tf("Вечером Нодира будет читать.",0,"В тексте: «Вечером она будет дома и будет читать».","Matnda: «Вечером она будет дома и будет читать».","In the text: «Вечером она будет дома и будет читать».");
 tf("Мама будет читать.",1,"В тексте: «Мама будет работать».","Matnda: «Мама будет работать».","In the text: «Мама будет работать»."); 
 tf("Вечером они будут вместе пить чай.",0,"В тексте: «Вечером мы будем вместе пить чай».","Matnda: «Вечером мы будем вместе пить чай».","In the text: «Вечером мы будем вместе пить чай».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где живёт Алишер?",["В Ташкенте.","В Самарканде.","В Москве."],1,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 c("Сколько лет Алишеру?",["5 лет.","21 год.","12 лет."],2,"В тексте: «Мне 12 лет».","Matnda: «Мне 12 лет».","In the text: «Мне 12 лет».");
 c("Что Алишер будет делать потом?",["Читать.","Играть в футбол.","Работать."],1,"В тексте: «Потом я буду играть в футбол».","Matnda: «Потом я буду играть в футбол».","In the text: «Потом я буду играть в футбол».");
 c("Где будет Нодира?",["В университете.","В школе.","На вокзале."],0,"В тексте: «Нодира будет в университете».","Matnda: «Нодира будет в университете».","In the text: «Нодира будет в университете».");
 c("Что Нодира будет делать вечером?",["Играть.","Работать.","Читать."],2,"В тексте: «будет читать».","Matnda: «будет читать».","In the text: «будет читать».");
 c("Что будет делать мама?",["Работать.","Гулять.","Спать."],0,"В тексте: «Она будет работать».","Matnda: «Она будет работать».","In the text: «Она будет работать».");
 c("Кто будет готовить ужин?",["Нодира.","Мама.","Алишер."],1,"В тексте: «Мама будет работать. Вечером она будет готовить ужин».","Matnda: «Мама будет работать. Вечером она будет готовить ужин».","In the text: «Мама будет работать. Вечером она будет готовить ужин».");
 c("Что они будут делать вечером вместе?",["Пить чай.","Играть в футбол.","Читать."],0,"В тексте: «Вечером мы будем вместе пить чай».","Matnda: «Вечером мы будем вместе пить чай».","In the text: «Вечером мы будем вместе пить чай».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,NM,PAIRS,PLC,STRS,BUD,VB}
};
});

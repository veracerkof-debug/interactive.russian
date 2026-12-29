/* Генераторы урока A1-9.3 «Много, мало, сколько»: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — формы того же слова (исходная, «в / на»-форма), неверное «у …» (не тот, кто говорит).
   Дательный и творительный как неверные варианты не берутся. Родительный даётся по единой формуле модуля; готовые формы — время → времени, деньги → денег, друзья → друзей, люди → людей.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INA=IN("Вы'берите отве'т.","Javobni tanlang.","Choose the answer.");
const INV=IN("Напиши'те сло'во в ну'жной фо'рме.","Soʻzni kerakli shaklda yozing.","Type the word in the right form.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta toʻgʻri tartib boʻlishi mumkin.","Make a sentence. More than one order can be right.");
const lc=s=>s.charAt(0).toLowerCase()+s.slice(1);
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const hx=(i,len,salt)=>{let v=(BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn;v^=v>>13n;v=(v*1274126177n)&0xffffffffn;v^=v>>16n;return Number(v%BigInt(len))};
/* ---------- данные ---------- */
// слова: [исходная форма, после «много», «в / на»-форма, вид]; у «готовых» слов вместо третьей формы — null
const FOOD=[["хлеб","хлеба","хлебе"],["чай","чая","чае"],["сахар","сахара","сахаре"],["сыр","сыра","сыре"],["сок","сока","соке"],["вода","воды","воде"],["молоко","молока","молоке"],["мясо","мяса","мясе"]];
const WORK=[["работа","работы","работе"]];
const TIME=[["время","времени","времена"]];
const MONEY=[["деньги","денег",null]];
const FRIENDS=[["друзья","друзей",null]];
const PEOPLE=[["люди","людей",null]];
// «у кого?»: [форма после «у», 1 — взрослые и дети, 0 — не для денег]
const UP=[["меня",1],["тебя",1],["нас",1],["вас",1],["Нодиры",1],["Алишера",0],["Ахмада",1],["Анны",0],["мамы",1],["папы",1],["бабушки",1],["дедушки",1]];
const PLF=["В магазине","На столе","Здесь","Дома"];      // места для еды
const PLP=["В доме","В школе","В парке","Там"];          // места для людей
// предложение-рамка: {pre, gap(qt) → строка с «...»}
function frameFor(it,i,pk){
 const k=it[3];
 let pre;
 if(k==="p")pre=i===undefined?pk(PLP):PLP[hx(i,PLP.length,5)];
 else if(k==="f"&&(i===undefined?pk([0,1,2])!==0:hx(i,3,9)!==0))pre=i===undefined?pk(PLF):PLF[hx(i,PLF.length,13)];
 else{const ok=UP.filter(u=>k!=="m"||u[1]);const u=i===undefined?pk(ok):ok[hx(i,ok.length,17)];pre="У "+u[0]}
 return pre;
}
const KIND=(arr,k)=>arr.map(w=>[w[0],w[1],w[2],k]);
const ITEMS_ALL=[...KIND(FOOD,"f"),...KIND(WORK,"w"),...KIND(TIME,"t"),...KIND(MONEY,"m"),...KIND(FRIENDS,"d"),...KIND(PEOPLE,"p")];
const forms=it=>it[2]?[it[0],it[1],it[2]]:it[0]==="время"?[it[0],it[1],"времена"]:[it[0],it[1]];
const gapS=(pre,qt,x)=>qt==="сколько"?`Сколько ${lc(pre)} ${x}?`:`${pre} ${qt} ${x}.`;
const STRS=["мно'го","ма'ло","ско'лько","вода'","ча'я","молоко'","молока'","друзе'й","люде'й","лю'ди","вре'мя","вре'мени","хле'ба","де'ньги","де'нег","са'хар","мя'со","рабо'та","рабо'ты"];
const WHY=(a,b)=>Y(a,a,a);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pickIt=(i,pool,salt)=>i===undefined?pk(pool):pool[hx(i,pool.length,salt)];
 // --- форма после «много», «мало», «сколько»
 B.fm=(i)=>{const it=pickIt(i,ITEMS_ALL.filter(x=>x[3]!=="m"||true),3);const pre=frameFor(it,i,pk);
  const qt=i===undefined?pk(["много","мало","сколько"]):["много","мало","сколько","много","мало","много"][i%6];
  const m=mk(forms(it),it[1]);
  return {t:"choice",q:[INF,gapS(pre,qt,"…")+`  (${it[0]})`],o:m.o,a:m.a,why:Y(`После «${qt}» — родительный падеж: ${it[0]} → ${it[1]}.`,`«${qt}» dan keyin — родительный падеж: ${it[0]} → ${it[1]}.`,`After «${qt}» — the genitive: ${it[0]} → ${it[1]}.`)}};
 // --- много или мало (по точкам)
 B.mm=(i)=>{const pool=[...KIND(FOOD,"f"),...KIND(FRIENDS,"d"),...KIND(PEOPLE,"p")];const it=pickIt(i,pool,5);const pre=frameFor(it,i,pk);
  const many=i===undefined?pk([true,false]):(hx(i,2,23)===0);const dots=many?"●".repeat(i===undefined?pk([8,9,10]):8+i%3):"●".repeat(i===undefined?pk([1,2]):1+i%2);
  const m=mk(["много","мало"],many?"много":"мало");
  return {t:"choice",q:[IN("Вы'берите: мно'го и'ли ма'ло.","Tanlang: много yoki мало.","Choose: много or мало."),`${cap(it[0])}: ${dots}.  ${pre} (много / мало) ${it[1]}.`],o:m.o,a:m.a,why:many?Y("Много точек — «много».","Koʻp nuqta — «много».","Many dots — «много».",):Y("Одна-две точки — «мало».","Bir-ikki nuqta — «мало».","One or two dots — «мало».")}};
 // --- впиши форму
 B.vf=(i)=>{const it=pickIt(i,ITEMS_ALL,7);const pre=frameFor(it,i,pk);const qt=i===undefined?pk(["много","мало","сколько"]):["много","мало","сколько","мало","много"][i%5];
  return {t:"type",q:[INV,gapS(pre,qt,"…")+`  (${it[0]})`],a:[it[1]],why:Y(`После «${qt}» — родительный падеж: ${it[0]} → ${it[1]}.`,`«${qt}» dan keyin — родительный падеж: ${it[0]} → ${it[1]}.`,`After «${qt}» — the genitive: ${it[0]} → ${it[1]}.`)}};
 // --- ответ на вопрос «Сколько у тебя …?»
 B.qs=(i)=>{const pool=[...KIND(FOOD,"f"),...KIND(TIME,"t")];const it=pickIt(i,pool,11);
  const you=i===undefined?pk([true,false]):hx(i,2,29)===0;const q=you?"тебя":"вас",ans=you?"меня":"нас";
  const qt=i===undefined?pk(["много","мало"]):(hx(i,2,31)===0?"много":"мало");
  const right=`У ${ans} ${qt} ${it[1]}.`,e1=`У ${ans} ${qt} ${it[0]}.`,e2=`У ${ans} ${qt} ${forms(it)[2]}.`;
  let o;
  if(i===undefined)o=sh([right,e1,e2]);
  else{const rest=sh([e1,e2]),pos=(i%31)%3;o=[...rest.slice(0,pos),right,...rest.slice(pos)]}
  return {t:"choice",q:[INA,`Сколько у ${q} ${it[1]}?`],o,a:o.indexOf(right),why:Y(`Спрашивают «у ${q}» — отвечают «у ${ans}»; после «${qt}» — ${it[1]}.`,`«у ${q}» deb soʻrashadi — «у ${ans}» deb javob beriladi; «${qt}» dan keyin — ${it[1]}.`,`The question is «у ${q}», the answer is «у ${ans}»; after «${qt}» — ${it[1]}.`)}};
 // --- у меня, у тебя, у нас, у вас
 B.yp=(i)=>{const it=pickIt(i,[...KIND(FOOD,"f"),...KIND(TIME,"t"),...KIND(FRIENDS,"d")],13);
  const kind=i===undefined?pk([0,1,2,3]):[0,1,2,3][i%4];
  let who,text,right;
  if(kind<2){const S=kind===0?pk0(i,["Алишер","Нодира","Ахмад","Анна","Мария","Кейт"],37):pk0(i,["Нодира и Алишер","Кейт и Мария","Алишер и Анна"],41);const pl=kind===1;
   right=pl?"нас":"меня";text=pl?`«Мы — ${S}. … много ${it[1]}.»`:`«Я — ${S}. … много ${it[1]}.»`}
  else{const PAIRS=[["Ахмад","Нодира",0],["Нодира","Ахмад",0],["Кейт","Мария",0],["Мария","Кейт",0],["Алишер","Анна",0],["Анна","Алишер",0],["Анна","Нодира",0],["Ахмад","Кейт и Мария",1],["Алишер","Нодира и Анна",1],["Нодира","Кейт и Мария",1]];
   const p=pk0(i,PAIRS,43);right=p[2]?"вас":"тебя";text=p[2]?`${p[0]} спрашивает: «${p[1]}, … много ${it[1]}?»`:`${p[0]} и ${p[1]} — друзья. ${p[0]} спрашивает: «${p[1]}, … много ${it[1]}?»`}
  const m=mk(["у меня","у тебя","у нас","у вас"],"у "+right);
  return {t:"choice",q:[IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word."),text],o:m.o,a:m.a,why:Y(`Нужно «у ${right}»: ${kind<2?(kind===0?"один человек о себе — меня":"несколько людей о себе — нас"):(right==="вас"?"спрашивают нескольких людей — вас":"спрашивают одного человека — тебя")}.`,`Kerakli: «у ${right}»: ${kind<2?(kind===0?"bitta odam oʻzi haqida — меня":"bir nechta odam oʻzlari haqida — нас"):(right==="вас"?"bir nechta odamdan soʻrashadi — вас":"bitta odamdan soʻrashadi — тебя")}.`,`It is «у ${right}»: ${kind<2?(kind===0?"one person about self — меня":"several people about themselves — нас"):(right==="вас"?"asking several people — вас":"asking one person — тебя")}.`)}};
 function pk0(i,arr,salt){return i===undefined?pk(arr):arr[hx(i,arr.length,salt)]}
 // --- имена: у Нодиры, у Алишера
 B.nm=(i)=>{const NAMES=[["Нодира","Нодиры","Нодире"],["Алишер","Алишера","Алишере"],["Ахмад","Ахмада","Ахмаде"],["Анна","Анны","Анне"],["мама","мамы","маме"],["папа","папы","папе"],["бабушка","бабушки","бабушке"],["дедушка","дедушки","дедушке"],["брат","брата","брате"],["сестра","сестры","сестре"]];
  const n=pk0(i,NAMES,47);const it=pk0(i,[...KIND(FOOD,"f"),...KIND(TIME,"t"),...KIND(FRIENDS,"d")],53);const qt=i===undefined?pk(["много","мало"]):(hx(i,2,59)===0?"много":"мало");
  const m=mk([n[0],n[1],n[2]],n[1]);
  return {t:"choice",q:[INF,`У (${n[0]} → ?) ${qt} ${it[1]}.`],o:m.o,a:m.a,why:Y(`После «у» — родительный падеж: ${n[0]} → ${n[1]}.`,`«у» dan keyin — родительный падеж: ${n[0]} → ${n[1]}.`,`After «у» — the genitive: ${n[0]} → ${n[1]}.`)}};
 // --- порядок слов: допускаются все естественные порядки
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  const perm=(a,b,c)=>[`${a} ${b} ${c}`,`${a} ${c} ${b}`,`${b} ${a} ${c}`,`${b} ${c} ${a}`,`${c} ${a} ${b}`,`${c} ${b} ${a}`];
  if(k===0||k===3){const it=pk(ITEMS_ALL.filter(x=>x[3]!=="p"&&x[3]!=="m"));const ok=UP.filter(u=>u[1]);const u=pk(ok);const qt=pk(["много","мало"]);const pre="у "+u[0];
   return {t:"order",q:INO,w:[pre,qt,it[1]],a:perm(pre,qt,it[1]),end:".",why:Y("Главный порядок: кто — много (мало) — чего. Другие порядки тоже можно.","Asosiy tartib: kimda — много (мало) — nima. Boshqa tartib ham mumkin.","The main order: who has — много (мало) — what. Other orders are possible too.")}}
  if(k===1){const it=pk([...KIND(FOOD,"f")]);const pre=pk(PLF).toLowerCase();const qt=pk(["много","мало"]);
   return {t:"order",q:INO,w:[pre,qt,it[1]],a:perm(pre,qt,it[1]),end:".",why:Y("Главный порядок: где — много (мало) — чего. Другие порядки тоже можно.","Asosiy tartib: qayerda — много (мало) — nima. Boshqa tartib ham mumkin.","The main order: where — много (мало) — what. Other orders are possible too.")}}
  const it=pk([...KIND(FOOD,"f"),...KIND(TIME,"t"),...KIND(FRIENDS,"d")]);const u=pk(["тебя","вас","Нодиры","Ахмада","мамы"]);
  const pre="у "+u;
  return {t:"order",q:INO,w:["Сколько",pre,it[1]],a:[`Сколько ${pre} ${it[1]}`,`Сколько ${it[1]} ${pre}`],end:"?",why:Y("Вопрос: Сколько + у кого + чего? Можно и: «Сколько … у …?».","Savol: Сколько + kimda + nima? «Сколько … у …?» ham mumkin.","A question: Сколько + who has + what? Also: «Сколько … у …?».")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(93);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Форма после «много»","«Много» dan keyingi shakl","The form after «много»"],["mm","Много или мало?","Много yoki мало?","Много or мало?"],["vf","Впиши форму","Shaklni yozing","Type the form"],["qs","Сколько у тебя?","Сколько у тебя? (javob)","Сколько у тебя? (answers)"],["yp","У меня, у тебя, у нас, у вас","У меня, у тебя, у нас, у вас","У меня, у тебя, у нас, у вас"],["nm","У Нодиры, у Алишера","У Нодиры, у Алишера (ismlar)","У Нодиры, у Алишера (names)"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");at++}while(seen.has(sg)&&at<200);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,i=>BT_.fm(i));
 addN("mm",14,i=>BT_.mm(i));
 addN("vf",14,i=>BT_.vf(i*3+1));
 addN("qs",14,i=>BT_.qs(i));
 addN("yp",14,i=>BT_.yp(i));
 addN("nm",14,i=>BT_.nm(i));
 addN("ord",13,i=>BT_.ord([0,1,2,0][i%4]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 // позиция верного ответа в тренажёре равномерна: по кругу внутри каждой группы
 const cnt={};
 out.forEach(q=>{if(q.t!=="choice"||!Array.isArray(q.o)||q.o.length<2||q.o.length>4)return;
  const idx=q.a==null?q.o.indexOf(q.right):q.a;if(idx<0)return;
  const g=q.g||"";const k=cnt[g]=(cnt[g]||0);cnt[g]++;const tgt=k%q.o.length;
  if(tgt!==idx){const t=q.o[tgt];q.o[tgt]=q.o[idx];q.o[idx]=t;if(q.a!=null)q.a=tgt}});
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const qk=q=>JSON.stringify(q.w||q.q||q.tw);
 const add=fn=>{let o;for(let i=0;i<80;i++){o=fn();if(!T.some(x=>qk(x)===qk(o)))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.mm(),()=>B.mm(),()=>B.vf(),()=>B.vf(),()=>B.qs(),()=>B.qs(),()=>B.yp(),()=>B.yp(),()=>B.nm(),()=>B.nm(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([1,2])),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Ахмад — студент. Он живёт в Самарканде. У Ахмада мало времени, но много друзей. Утром он в университете. Днём он в магазине. Он говорит: «Мне, пожалуйста, хлеб, сыр и сок». — Сколько сока? — Немного. Вечером у Ахмада гости. Дома много людей. Чая много.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("У Ахмада много друзей.",0,"В тексте: «У Ахмада мало времени, но много друзей».","Matnda: «У Ахмада мало времени, но много друзей».","In the text: «У Ахмада мало времени, но много друзей».");
 tf("У Ахмада много времени.",1,"В тексте: «У Ахмада мало времени».","Matnda: «У Ахмада мало времени».","In the text: «У Ахмада мало времени».");
 tf("Утром Ахмад дома.",1,"В тексте: «Утром он в университете».","Matnda: «Утром он в университете».","In the text: «Утром он в университете».");
 tf("Днём Ахмад в магазине.",0,"В тексте: «Днём он в магазине».","Matnda: «Днём он в магазине».","In the text: «Днём он в магазине».");
 tf("Ахмад говорит: сока много.",1,"В тексте: «Сколько сока? — Немного».","Matnda: «Сколько сока? — Немного».","In the text: «Сколько сока? — Немного».");
 tf("Вечером дома много людей.",0,"В тексте: «Вечером у Ахмада гости. Дома много людей».","Matnda: «Вечером у Ахмада гости. Дома много людей».","In the text: «Вечером у Ахмада гости. Дома много людей».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где живёт Ахмад?",["В Самарканде.","В Ташкенте.","В Москве."],0,"В тексте: «Он живёт в Самарканде».","Matnda: «Он живёт в Самарканде».","In the text: «Он живёт в Самарканде».");
 c("Сколько у Ахмада друзей?",["Мало.","Немного.","Много."],2,"В тексте: «много друзей».","Matnda: «много друзей».","In the text: «много друзей».");
 c("Сколько у Ахмада времени?",["Много.","Мало.","Дома."],1,"В тексте: «У Ахмада мало времени».","Matnda: «У Ахмада мало времени».","In the text: «У Ахмада мало времени».");
 c("Где Ахмад утром?",["В магазине.","Дома.","В университете."],2,"В тексте: «Утром он в университете».","Matnda: «Утром он в университете».","In the text: «Утром он в университете».");
 c("Что Ахмад говорит в магазине?",["«Мне, пожалуйста, чай, мясо и сахар».","«Мне, пожалуйста, хлеб, сыр и сок».","«Мне, пожалуйста, молоко и сок»."],1,"В тексте: «Мне, пожалуйста, хлеб, сыр и сок».","Matnda: «Мне, пожалуйста, хлеб, сыр и сок».","In the text: «Мне, пожалуйста, хлеб, сыр и сок».");
 c("Сколько сока?",["Немного.","Много.","Мало."],0,"В тексте: «Сколько сока? — Немного».","Matnda: «Сколько сока? — Немного».","In the text: «Сколько сока? — Немного».");
 c("Когда у Ахмада гости?",["Утром.","Вечером.","Днём."],1,"В тексте: «Вечером у Ахмада гости».","Matnda: «Вечером у Ахмада гости».","In the text: «Вечером у Ахмада гости».");
 c("Где много людей?",["Дома.","В магазине.","В университете."],0,"В тексте: «Дома много людей».","Matnda: «Дома много людей».","In the text: «Дома много людей».");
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
 debug:{bank,buildTRKI,resolve,ITEMS_ALL,UP,STRS}
};
});

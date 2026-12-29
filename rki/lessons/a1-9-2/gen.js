/* Генераторы урока A1-9.2 «У меня нет»: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — первая форма слова, «куда?»/«кого?»-форма женского рода (книгу), множественное число мужского рода (столы);
   множественное число женского и среднего рода (книги, окна) как неверный вариант НЕ берётся: совпадает с родительным падежом единственного числа.
   Героям (Нодира, Алишер, Ахмад, Анна, Мария) в «нет» даются только вещи «на сейчас» (ключ, билет, словарь, ручка, книга, карта, сумка, еда и вода); семья и телефон — только безымянным «я, ты, он, она».
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция Л2: русская команда + перевод
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INW=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INE=IN("Вы'берите оконча'ние.","Oxirini tanlang.","Choose the ending.");
const INV=IN("Вста'вьте сло'во в ну'жной фо'рме.","Soʻzni kerakli shaklda yozing.","Type the word in the right form.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta toʻgʻri tartib boʻlishi mumkin.","Make a sentence. More than one order can be right.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// существительные: [первая форма, форма после «нет», род (m — он, f — она, n — оно), неверный вариант (или ""), группа: mom — «на сейчас» (можно героям), thing — вещь, pers — человек]
const NN=[
 ["ключ","ключа","m","ключи","mom"],["билет","билета","m","билеты","mom"],["словарь","словаря","m","словари","mom"],["сок","сока","m","соки","mom"],
 ["чай","чая","m","","mom"],["хлеб","хлеба","m","","mom"],["сахар","сахара","m","","mom"],
 ["ручка","ручки","f","ручку","mom"],["книга","книги","f","книгу","mom"],["карта","карты","f","карту","mom"],["сумка","сумки","f","сумку","mom"],["вода","воды","f","воду","mom"],
 ["молоко","молока","n","","mom"],
 ["стол","стола","m","столы","thing"],["стул","стула","m","стулья","thing"],["диван","дивана","m","диваны","thing"],["телефон","телефона","m","телефоны","thing"],
 ["лампа","лампы","f","лампу","thing"],["комната","комнаты","f","комнату","thing"],["кошка","кошки","f","кошку","thing"],["собака","собаки","f","собаку","thing"],["машина","машины","f","машину","thing"],
 ["окно","окна","n","","thing"],
 ["брат","брата","m","братья","pers"],["сестра","сестры","f","сестру","pers"],["друг","друга","m","","pers"],["подруга","подруги","f","подругу","pers"]
];
const MOM=NN.filter(x=>x[4]==="mom"),ANY=NN.filter(x=>x[4]!=="pers");
const FOOD=MOM.filter(y=>["сок","чай","хлеб","сахар","молоко","вода"].includes(y[0]));
const GR={m:["он","-а/-я"],f:["она","-ы/-и"],n:["оно","-а/-я"]};
// «у кого?»: [форма после «у», лицо, вопрос — форма, ответ — форма]
const PRON=[["у меня","я"],["у тебя","ты"],["у него","он"],["у неё","она"],["у нас","мы"],["у вас","вы"],["у них","они"]];
const PRN=PRON.map(x=>x[0]);
// имена: родительный по общей формуле (Нодира → Нодиры, Ахмад → Ахмада); только вещи «на сейчас»
const NAMED=["у Нодиры","у Алишера","у Ахмада","у Анны","у Марии","у мамы"];
// допустимые подлежащие для существительного: человеку («брат», «подруга») — только «я, ты, он, она»; вещи — любые «у кого»; герои — только «на сейчас»
const SUBJ_ALL=[...PRN,...NAMED];
const subjFor=(x,i,rnd_)=>{const pool=x[4]==="mom"?SUBJ_ALL:x[4]==="pers"?["у меня","у тебя","у него","у неё"]:PRN;return rnd_?rnd_(pool):pool[i%pool.length]};
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn)%BigInt(len));
// пары «вопрос — ответ»: [у кого спрашивают, у кого отвечают]
const QA=[["у тебя","у меня"],["у вас","у нас"],["у него","у него"],["у неё","у неё"],["у них","у них"]];
// «где что нет»: [место, вещь (первая форма), вещь (после «нет»)]
const PLC=[["в аптеке","хлеб","хлеба"],["в парке","магазин","магазина"],["на стадионе","библиотека","библиотеки"],["в библиотеке","стадион","стадиона"],["на кухне","диван","дивана"],["в комнате","машина","машины"]];
const STRS=["стола'","окна'","воды'","сестры'","бра'та","кни'ги","ру'чки","ключа'","словаря'","ча'я","вре'мени","де'нег","меня'","тебя'","него'","молока'"];
const why=(ru,uz,en)=>Y(ru,uz,en);
const whyFm=(x)=>{const g=GR[x[2]];return why(`После «нет»: ${x[0]} (${g[0]}) → ${x[1]} (${g[1]}).`,`«нет» dan keyin: ${x[0]} (${g[0]}) → ${x[1]} (${g[1]}).`,`After «нет»: ${x[0]} (${g[0]}) → ${x[1]} (${g[1]}).`)};
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pickN=(i,salt,pool)=>i===undefined?pk(pool):pool[hx(i,pool.length,salt)];
 const pickS=(x,i,salt)=>{if(i===undefined)return subjFor(x,0,pk);const pool=x[4]==="mom"?SUBJ_ALL:x[4]==="pers"?["у меня","у тебя","у него","у неё"]:PRN;return pool[hx(i,pool.length,salt)]};
 // --- форма после «нет»
 B.fm=(i)=>{const x=pickN(i,3,NN);const s=pickS(x,i,5);
  const opts=[x[0],x[1]];if(x[2]==="f")opts.push(x[3]);else if(x[3])opts.push(x[3]);
  const m=mk(opts,x[1]);
  return {t:"choice",q:[INF,`${cap(s)} нет ... (${x[0]})`],o:m.o,a:m.a,why:whyFm(x)}};
 // --- есть или нет: ответ «Да» — первая форма, «Нет» — новая форма
 B.en=(i)=>{const x=pickN(i,7,ANY);const qa=i===undefined?pk(x[4]==="pers"?QA.filter(p=>p[0]!=="у вас"&&p[0]!=="у них"):QA):(x[4]==="pers"?QA.filter(p=>p[0]!=="у вас"&&p[0]!=="у них"):QA)[hx(i,x[4]==="pers"?3:5,11)];
  const yes=i===undefined?pk([true,false]):((hx(i,2,13)+Math.floor(i/5))%2===0);
  const q=yes?`— ${cap(qa[0])} есть ${x[0]}? — Да, ${qa[1]} ... ${x[0]}.`:`— ${cap(qa[0])} есть ${x[0]}? — Нет, ${qa[1]} ... ${x[1]}.`;
  const m=mk(["есть","нет"],yes?"есть":"нет");
  return {t:"choice",q:[INW,q],o:m.o,a:m.a,why:yes?why(`«Да» → есть + первая форма: ${x[0]}.`,`«Да» → есть + bosh shakl: ${x[0]}.`,`«Да» → есть + the first form: ${x[0]}.`):why(`«Нет» → нет + новая форма: ${x[1]}.`,`«Нет» → нет + yangi shakl: ${x[1]}.`,`«Нет» → нет + the new form: ${x[1]}.`)}};
 // --- окончание
 B.end=(i)=>{const x=pickN(i,17,NN);const s=pickS(x,i,19);
  const ends=["а","я","ы","и"];const stem=x[1].slice(0,-1),r=x[1].slice(-1);
  const g=GR[x[2]];
  return {t:"choice",q:[INE,`${cap(s)} нет ${stem}...`],o:ends,a:ends.indexOf(r),why:why(`${x[0]} (${g[0]}) → ${x[1]}: после «нет» ${g[1]}.`,`${x[0]} (${g[0]}) → ${x[1]}: «нет» dan keyin ${g[1]}.`,`${x[0]} (${g[0]}) → ${x[1]}: after «нет» ${g[1]}.`),ns:1}};
 // --- у меня, у тебя, у него, …: по слову в скобках
 B.pr=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6]):i%7;const x=pickN(i,23,MOM);
  const men=["Алишер","Ахмад"],wom=["Нодира","Анна","Мария","Кейт"];
  const adr=["Нодира","Ахмад","Мария","Кейт"],adr2=["Нодира и Ахмад","Кейт и Мария","Мария и Нодира"];
  const R=n=>i===undefined?pk(n):n[hx(i,n.length,31+k)];
  let q,right;
  if(k===0){q=`Нет, ... нет ${x[1]}. (я)`;right="у меня"}
  else if(k===1){q=`— ${R(adr)}, ... есть ${x[0]}? (ты)`;right="у тебя"}
  else if(k===2){q=`Это ${R(men)}. ... нет ${x[1]}. (он)`;right="у него"}
  else if(k===3){q=`Это ${R(wom)}. ... нет ${x[1]}. (она)`;right="у неё"}
  else if(k===4){const f=i===undefined?pk(FOOD):FOOD[hx(i,FOOD.length,37)];q=`Мы в магазине. ... нет ${f[1]}. (мы)`;right="у нас"}
  else if(k===5){q=`— ${R(adr2)}, ... есть ${x[0]}? (вы)`;right="у вас"}
  else {q=`Это Нодира и Алишер. ... нет ${x[1]}. (они)`;right="у них"}
  const others=sh(PRN.filter(p=>p!==right)).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[INF,q],o:m.o,a:m.a,why:why(`${PRON.find(p=>p[0]===right)[1]} → ${right}.`,`${PRON.find(p=>p[0]===right)[1]} → ${right}.`,`${PRON.find(p=>p[0]===right)[1]} → ${right}.`)}};
 // --- впиши форму после «нет»
 B.vf=(i)=>{const x=pickN(i,41,NN);const s=pickS(x,i,43);const g=GR[x[2]];
  return {t:"type",q:[INV,`${cap(s)} нет (${x[0]}).`],a:[x[1]],why:why(`После «нет»: ${x[0]} (${g[0]}) → ${x[1]}.`,`«нет» dan keyin: ${x[0]} (${g[0]}) → ${x[1]}.`,`After «нет»: ${x[0]} (${g[0]}) → ${x[1]}.`)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2]);
  if(k===2){const p=pk(PLC);const c=cap(p[0]).split(" ");
   return {t:"order",q:INO,w:[...c,"нет",p[2]],a:[`${cap(p[0])} нет ${p[2]}`,`${cap(p[2])} ${p[0]} нет`,`${cap(p[0])} ${p[2]} нет`],end:".",why:why("Порядок: где + нет + чего. Можно и: «Хлеба в аптеке нет», «В аптеке хлеба нет».","Tartib: qayerda + нет + nima. Boshqa tartib ham mumkin: «Хлеба в аптеке нет», «В аптеке хлеба нет».","Order: where + нет + what. Other orders are possible: «Хлеба в аптеке нет», «В аптеке хлеба нет».")}}
  const x=pk(MOM);const s=k===0?pk(PRN):pk(NAMED);const pr=s.split(" ");
  return {t:"order",q:INO,w:[cap(pr[0]),pr[1],"нет",x[1]],a:[`${cap(s)} нет ${x[1]}`,`${cap(x[1])} ${s} нет`,`${cap(s)} ${x[1]} нет`],end:".",why:why("Порядок: У + кого + нет + чего. Можно и: «Ручки у меня нет», «У меня ручки нет».","Tartib: У + kimda + нет + nima. Boshqa tartib ham mumkin: «Ручки у меня нет», «У меня ручки нет».","Order: У + whose + нет + what. Other orders are possible: «Ручки у меня нет», «У меня ручки нет».")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(92);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["en","Есть или нет?","Bor yoki yoʻq? (есть / нет)","Есть or нет?"],["fm","Форма после «нет»","«нет» dan keyingi shakl","The form after «нет»"],["end","Окончание","Oxiri","The ending"],["pr","У меня, у тебя…","У меня, у тебя… (kimda?)","У меня, у тебя… (who has it?)"],["vf","Впиши форму","Shaklni yozing","Type the form"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");at++}while(seen.has(sg)&&at<300);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("en",14,i=>BT_.en(i*3+1));
 addN("fm",14,i=>BT_.fm(i*5+2));
 addN("end",14,i=>BT_.end(i*3+4));
 addN("pr",14,i=>BT_.pr(i));
 addN("vf",14,i=>BT_.vf(i*5+3));
 addN("ord",13,i=>BT_.ord([0,1,2][i%3]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<80;i++){o=fn();if(!T.some(x=>x.t===o.t&&JSON.stringify(x.t==="order"?x.w:x.q)===JSON.stringify(o.t==="order"?o.w:o.q)))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.en(),()=>B.en(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.end(),()=>B.end(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([1,2])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Кейт живёт в Ташкенте. Она учительница. Сегодня она идёт в магазин. Дома у неё нет хлеба и нет воды. В магазине есть хлеб, вода и чай. Но там нет сока. Кейт говорит: «У вас есть сахар?» Продавец говорит: «Нет, у нас нет сахара». Кейт говорит: «Хорошо. Хлеб и воду, пожалуйста».";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Кейт живёт в Ташкенте.",0,"В тексте: «Кейт живёт в Ташкенте».","Matnda: «Кейт живёт в Ташкенте».","In the text: «Кейт живёт в Ташкенте».");
 tf("Дома у Кейт есть хлеб.",1,"В тексте: «Дома у неё нет хлеба и нет воды».","Matnda: «Дома у неё нет хлеба и нет воды».","In the text: «Дома у неё нет хлеба и нет воды».");
 tf("В магазине есть сок.",1,"В тексте: «Но там нет сока».","Matnda: «Но там нет сока».","In the text: «Но там нет сока».");
 tf("В магазине есть вода.",0,"В тексте: «В магазине есть хлеб, вода и чай».","Matnda: «В магазине есть хлеб, вода и чай».","In the text: «В магазине есть хлеб, вода и чай».");
 tf("В магазине есть сахар.",1,"В тексте: «У нас нет сахара».","Matnda: «У нас нет сахара».","In the text: «У нас нет сахара».");
 tf("В магазине есть чай.",0,"В тексте: «В магазине есть хлеб, вода и чай».","Matnda: «В магазине есть хлеб, вода и чай».","In the text: «В магазине есть хлеб, вода и чай».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где живёт Кейт?",["В Самарканде.","В Ташкенте.","В Москве."],1,"В тексте: «Кейт живёт в Ташкенте».","Matnda: «Кейт живёт в Ташкенте».","In the text: «Кейт живёт в Ташкенте».");
 c("Куда идёт Кейт?",["В аптеку.","В школу.","В магазин."],2,"В тексте: «она идёт в магазин».","Matnda: «она идёт в магазин».","In the text: «она идёт в магазин».");
 c("Чего нет дома у Кейт?",["Хлеба и воды.","Чая и сока.","Сахара и молока."],0,"В тексте: «Дома у неё нет хлеба и нет воды».","Matnda: «Дома у неё нет хлеба и нет воды».","In the text: «Дома у неё нет хлеба и нет воды».");
 c("Чего нет в магазине?",["Воды.","Сока.","Хлеба."],1,"В тексте: «Но там нет сока».","Matnda: «Но там нет сока».","In the text: «Но там нет сока».");
 c("Что Кейт говорит продавцу?",["«У вас есть сок?»","«У вас есть чай?»","«У вас есть сахар?»"],2,"В тексте: «Кейт говорит: «У вас есть сахар?»».","Matnda: «Кейт говорит: «У вас есть сахар?»».","In the text: «Кейт говорит: «У вас есть сахар?»».");
 c("Что говорит продавец?",["«У нас нет чая».","«У нас нет сахара».","«У нас нет хлеба»."],1,"В тексте: «Нет, у нас нет сахара».","Matnda: «Нет, у нас нет сахара».","In the text: «Нет, у нас нет сахара».");
 c("Что Кейт говорит в конце?",["«Чай и сахар, пожалуйста».","«Сок и хлеб, пожалуйста».","«Хлеб и воду, пожалуйста»."],2,"В тексте: «Хлеб и воду, пожалуйста».","Matnda: «Хлеб и воду, пожалуйста».","In the text: «Хлеб и воду, пожалуйста».");
 c("Кто Кейт?",["Студентка.","Учительница.","Врач."],1,"В тексте: «Она учительница».","Matnda: «Она учительница».","In the text: «Она учительница».");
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
 debug:{bank,buildTRKI,resolve,NN,PRON,NAMED,PLC,STRS}
};
});

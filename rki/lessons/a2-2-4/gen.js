/* Генераторы урока A2-2.4 «Исключения и 11–14» (модуль A2-2 «Сколько?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих; числа — цифрами.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — другие формы того же слова (друг, друга, друзей; ребёнок, ребёнка, детей; человек, человека, людей; год, года, лет).
   Единая формула модуля: 1 → стол; 2, 3, 4 → стола; 5 и больше → столов; здесь 11–14 — как 5+, составные числа — по последней цифре.
   «Человек»: после чисел — «человек» (5 человек), «людей» — только после «много» (много людей); «сколько человек / людей» в вопросах с выбором не берётся (допустимы оба).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// вид числа по последним цифрам: "5" (5 и больше, 0, 11–14), "1" (…1, кроме 11), "24" (…2, 3, 4, кроме 12–14)
const kind=n=>{const a=n%10,b=n%100;return (b>=11&&b<=14)?"5":a===1?"1":(a>=2&&a<=4)?"24":"5"};
// слова: f — [1, 2–4, 5+] (они же варианты ответа), alt — неверные варианты, если у слова две формы совпадают
const NOUNS=[
 {w:"друг",f:["друг","друга","друзей"],ctx:["У Алишера","У Нодиры","У Ахмада","У Кейт","У Марии","У Анны","У Ержана","У меня","У тебя"],nums:{1:[1,21,31],24:[2,3,4,22,23,32,33],5:[5,6,7,8,9,10,15,20,25,30],11:[11,12,13,14]}},
 {w:"ребёнок",f:["ребёнок","ребёнка","детей"],ctx:["В классе","В школе","В парке","В кафе","На улице"],nums:{1:[1,21,31],24:[2,3,4,22,23],5:[5,6,7,8,9,10,15,20,25],11:[11,12,13,14]}},
 {w:"человек",f:["человек","человека","человек"],opts:["человек","человека","людей"],ctx:["В классе","В кафе","В парке","На вокзале","На стадионе","В магазине"],nums:{1:[1,21,31],24:[2,3,4,22,23,24,32],5:[5,6,7,8,10,15,20,25,30],11:[11,12,13,14]},hum:1},
 {w:"год",f:["год","года","лет"],age:1,nums:{1:[1,21,31,41],24:[2,3,4,22,23,24,32,33],5:[5,6,7,8,9,10,15,16,17,25,30,35,40],11:[11,12,13,14]}}
];
const FRIENDS=NOUNS[0],CHILD=NOUNS[1],HUM=NOUNS[2],YEAR=NOUNS[3];
const STRS=["дру'га","друзе'й","дете'й","челове'к","челове'ка","люде'й","шко'ла","вокза'л","стадио'н","магази'н","университе'т","кафе'"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const form=(nn,n)=>{const k=kind(n);return k==="1"?nn.f[0]:k==="24"?nn.f[1]:nn.f[2]};
 const numOf=(nn,k)=>k==="11"?pk(nn.nums[11]):pk(nn.nums[k]);
 // возраст: [начало фразы], зависит от числа (дети — «мальчик, девочка», взрослые — «мужчина, женщина»)
 const ageSubj=n=>n<=17?pk([["Это мальчик. Ему"],["Это девочка. Ей"]])[0]:pk([["Это мужчина. Ему"],["Это женщина. Ей"]])[0];
 const frame=(nn,n)=>nn.age?`${ageSubj(n)} ${n} …`:`${pk(nn.ctx)} ${n} …`;
 const fillS=(frameStr,x)=>frameStr.replace("…",x);
 const why=(n,f)=>{const k=kind(n);const b=n%100;
  if(b>=11&&b<=14)return Y(`${n} → ${f}: 11–14 — как 5 и больше.`,`${n} → ${f}: 11–14 — 5 va undan koʻp kabi.`,`${n} → ${f}: 11–14 are like 5 and more.`);
  if(k==="1")return Y(`${n} → ${f}: число кончается на 1.`,`${n} → ${f}: son 1 bilan tugaydi.`,`${n} → ${f}: the number ends in 1.`);
  if(k==="24")return Y(`${n} → ${f}: число кончается на 2, 3 или 4.`,`${n} → ${f}: son 2, 3 yoki 4 bilan tugaydi.`,`${n} → ${f}: the number ends in 2, 3 or 4.`);
  return Y(`${n} → ${f}: 5 и больше.`,`${n} → ${f}: 5 va undan koʻp.`,`${n} → ${f}: 5 and more.`)};
 const typeA=f=>f.includes("ё")?[f,f.replace(/ё/g,"е")]:[f];
 const ask=(nn,n)=>{const f=form(nn,n);const m=mk(nn.opts||nn.f,f);return {t:"choice",q:[INW,frame(nn,n)],o:m.o,a:m.a,why:why(n,f)}};
 // --- форма слова по числу: 1 · 2–4 · 5+
 B.nf=(k0)=>{const nn=pk(NOUNS);const k=k0||pk(["1","24","5","24","5"]);return ask(nn,numOf(nn,k))};
 // --- исключения: после 5 и больше — друзей, детей, человек, лет
 B.ex=()=>{const nn=pk(NOUNS);return ask(nn,numOf(nn,"5"))};
 // --- 11–14
 B.t1114=()=>{const nn=pk(NOUNS);return ask(nn,numOf(nn,"11"))};
 // --- составные числа: по последней цифре
 B.last=()=>{const nn=pk(NOUNS);const small=[21,22,23,24,25,31,32,34,35,41,42,44,45,51,52,54];const n=pk(nn===HUM||nn===CHILD?[...small,61,63,71,74,81,85,91,93,101,104]:small);return ask(nn,n)};
 // --- верное предложение из трёх
 B.sn=()=>{const nn=pk(NOUNS);const k=pk(["1","24","5","5","11"]);const n=numOf(nn,k);const f=form(nn,n);
  const fr=nn.age?`${ageSubj(n)} ${n} …`:`${pk(nn.ctx)} ${n} …`;
  const good=fillS(fr,f)+".";const bads=(nn.opts||nn.f).filter(x=>x!==f).map(x=>fillS(fr,x)+".");
  const m=mk([good,...bads],good);
  return {t:"choice",q:[INS,`${n} + ${nn.w}`],o:m.o,a:m.a,why:why(n,f)}};
 // --- вставь слово (ввод с клавиатуры)
 B.vf=()=>{const nn=pk(NOUNS);const n=numOf(nn,pk(["1","24","5","5","11"]));const f=form(nn,n);
  return {t:"type",q:[INV,frame(nn,n)+` (${nn.w})`],a:typeA(f),why:why(n,f)}};
 // --- много · сколько
 B.mm=()=>{const d=pk(["много","много","сколько"]);
  if(d==="много"){const nn=pk([FRIENDS,CHILD,HUM]);
   if(nn===HUM){const m=mk(["люди","людей","человека"],"людей");return {t:"choice",q:[INW,`${pk(HUM.ctx)} много …`],o:m.o,a:m.a,why:Y("«Много» → людей: много людей.","«Много» → людей: много людей.","«Много» → людей: много людей.")}}
   const m=mk(nn.f,nn.f[2]);const fr=nn===FRIENDS?`${pk(FRIENDS.ctx.slice(0,7))} много …`:`${pk(CHILD.ctx)} много …`;
   return {t:"choice",q:[INW,fr],o:m.o,a:m.a,why:Y(`«Много» → ${nn.f[2]}.`,`«Много» → ${nn.f[2]}.`,`«Много» → ${nn.f[2]}.`)}}
  const w=pk(["д","д","г"]);
  if(w==="д"){const m=mk(FRIENDS.f,"друзей");return {t:"choice",q:[INW,"Сколько у тебя … ?"],o:m.o,a:m.a,why:Y("«Сколько» → друзей.","«Сколько» → друзей.","«Сколько» → друзей.")}}
  const m=mk(YEAR.f,"лет");return {t:"choice",q:[INW,"Сколько тебе … ?"],o:m.o,a:m.a,why:Y("«Сколько» → лет.","«Сколько» → лет.","«Сколько» → лет.")}};
 // --- порядок слов (допустимы все естественные порядки)
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4,5,6]);
  if(k===0){const n=pk([5,6,8,12,14,20,25,30]);return {t:"order",q:INO,w:["В","классе",String(n),"человек"],a:[`В классе ${n} человек`,`${n} человек в классе`],end:".",why:Y("Порядок: место + число + слово. Можно и: «25 человек в классе».","Tartib: joy + son + soʻz. Boshqa tartib ham mumkin: «25 человек в классе».","Order: place + number + word. Also possible: «25 человек в классе».")}}
  if(k===1){const n=pk([5,7,8,12,14,20,25]);return {t:"order",q:INO,w:["У","меня",String(n),"друзей"],a:[`У меня ${n} друзей`,`${n} друзей у меня`],end:".",why:Y("Порядок: у меня + число + друзей. Можно и: «12 друзей у меня».","Tartib: у меня + son + друзей. Boshqa tartib ham mumkin: «12 друзей у меня».","Order: у меня + number + друзей. Also possible: «12 друзей у меня».")}}
  if(k===2){const n=pk([5,6,9,11,12,13,14,15,20,30,40]);return {t:"order",q:INO,w:["Мне",String(n),"лет"],a:[`Мне ${n} лет`],end:".",why:Y("Порядок: мне + число + лет.","Tartib: мне + son + лет.","Order: мне + number + лет.")}}
  if(k===3)return {t:"order",q:INO,w:["Сколько","тебе","лет"],a:["Сколько тебе лет","Тебе сколько лет"],end:"?",why:Y("Вопрос: сколько + тебе + лет? Можно и: «Тебе сколько лет?»","Savol: сколько + тебе + лет? Boshqa tartib ham mumkin: «Тебе сколько лет?»","A question: сколько + тебе + лет? Also possible: «Тебе сколько лет?»")};
  if(k===4)return {t:"order",q:INO,w:["Сколько","у","тебя","друзей"],a:["Сколько у тебя друзей","Сколько друзей у тебя","У тебя сколько друзей"],end:"?",why:Y("Вопрос: сколько + у тебя + друзей? Можно и: «Сколько друзей у тебя?»","Savol: сколько + у тебя + друзей? Boshqa tartib ham mumkin: «Сколько друзей у тебя?»","A question: сколько + у тебя + друзей? Also possible: «Сколько друзей у тебя?»")};
  if(k===5)return {t:"order",q:INO,w:["В","парке","много","людей"],a:["В парке много людей","Много людей в парке"],end:".",why:Y("Порядок: место + много + людей. Можно и: «Много людей в парке».","Tartib: joy + много + людей. Boshqa tartib ham mumkin: «Много людей в парке».","Order: place + много + людей. Also possible: «Много людей в парке».")};
  const n=pk([5,6,8,11,12,13,14,20]);return {t:"order",q:INO,w:["В","школе",String(n),"детей"],a:[`В школе ${n} детей`,`${n} детей в школе`],end:".",why:Y("Порядок: место + число + детей. Можно и: «12 детей в школе».","Tartib: joy + son + детей. Boshqa tartib ham mumkin: «12 детей в школе».","Order: place + number + детей. Also possible: «12 детей в школе».")}};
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
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nf","1 · 2–4 · 5+","1 · 2–4 · 5+ (son boʻyicha shakl)","1 · 2–4 · 5+ (form by number)"],["ex","Исключения","Istisnolar (5 va undan koʻp)","Exceptions (5 and more)"],["t1114","11–14","11–14 (5 kabi)","11–14 (like 5)"],["last","21, 22, 25 …","21, 22, 25 … (oxirgi raqam)","21, 22, 25 … (the last digit)"],["sn","Верное предложение","Toʻgʻri gap","The correct sentence"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["mm","Много, сколько","Много, сколько","Много, сколько"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||""]);
const TRW=WORDS;
const uniqT=a=>{const s=new Set(),o=[];for(const v of a){const k=tg(v);if(!s.has(k)){s.add(k);o.push(v)}if(o.length===2)break}return o};
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*6){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=uniqT(shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))));out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nf",14,k=>BT_.nf(["1","24","5","24","5","1","5"][k%7]));
 addN("ex",14,()=>BT_.ex());
 addN("t1114",14,()=>BT_.t1114());
 addN("last",14,()=>BT_.last());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("mm",14,()=>BT_.mm());
 addN("ord",14,k=>BT_.ord(k%7));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=uniqT(shuffle(TRW.filter(v=>v!==w&&tg(v)!==tg(w))));const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.nf("1"),()=>B.nf("24"),()=>B.nf("5"),()=>B.ex(),()=>B.ex(),()=>B.t1114(),()=>B.t1114(),()=>B.last(),()=>B.last(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.mm(),()=>B.ord(rnd([0,1,2,3,4,5,6])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=(LESSON.text.s||[]).join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира живёт в Самарканде.",0,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 tf("В семье 5 человек.",1,"В тексте: «В семье 4 человека».","Matnda: «В семье 4 человека».","In the text: «В семье 4 человека».");
 tf("У Нодиры 2 друга.",0,"В тексте: «У меня 2 друга».","Matnda: «У меня 2 друга».","In the text: «У меня 2 друга».");
 tf("Брату 21 год.",1,"В тексте: «брату 12 лет».","Matnda: «брату 12 лет».","In the text: «брату 12 лет».");
 tf("Папе 45 лет.",1,"В тексте: «Папе 48 лет».","Matnda: «Папе 48 лет».","In the text: «Папе 48 лет».");
 tf("В университете много людей.",0,"В тексте: «В университете тоже много людей».","Matnda: «В университете тоже много людей».","In the text: «В университете тоже много людей».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько человек в семье?",["3 человека.","4 человека.","5 человек."],1,"В тексте: «В семье 4 человека».","Matnda: «В семье 4 человека».","In the text: «В семье 4 человека».");
 c("Сколько лет маме?",["48 лет.","71 год.","45 лет."],2,"В тексте: «маме 45 лет».","Matnda: «маме 45 лет».","In the text: «маме 45 лет».");
 c("Сколько лет брату?",["12 лет.","21 год.","5 лет."],0,"В тексте: «брату 12 лет».","Matnda: «брату 12 лет».","In the text: «брату 12 лет».");
 c("Сколько друзей у Алишера?",["2 друга.","11 друзей.","5 друзей."],2,"В тексте: «У брата 5 друзей».","Matnda: «У брата 5 друзей».","In the text: «У брата 5 друзей».");
 c("Сколько человек в классе у Алишера?",["5 человек.","25 человек.","12 человек."],1,"В тексте: «В классе у Алишера 25 человек».","Matnda: «В классе у Алишера 25 человек».","In the text: «В классе у Алишера 25 человек».");
 c("Сколько друзей у Нодиры?",["2 друга.","5 друзей.","4 друга."],0,"В тексте: «У меня 2 друга».","Matnda: «У меня 2 друга».","In the text: «У меня 2 друга».");
 c("Где живёт Нодира?",["В Ташкенте.","В Самарканде.","В Москве."],1,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 c("Сколько лет папе?",["45 лет.","71 год.","48 лет."],2,"В тексте: «Папе 48 лет».","Matnda: «Папе 48 лет».","In the text: «Папе 48 лет».");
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
 debug:{bank,buildTRKI,resolve,NOUNS,STRS,kind}
};
});

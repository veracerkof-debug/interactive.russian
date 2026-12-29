/* Генераторы урока A1-10.2 «Мне 12 лет / Мне холодно / Мне интересно» (модуль A1-10 «Мне и с кем»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — именительный («Я холодно») и винительный («Меня холодно») падеж местоимения (известные формы);
   другие местоимения дательного падежа берутся как неверные только там, где они не подходят по смыслу. Возраст героев — как в базе героев (docs/rki-geroi).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция Л2: русская команда + перевод
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INV=IN("Вста'вьте сло'во.","Soʻzni yozing.","Type the word.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const INAG=IN("Вы'берите: год, го'да и'ли лет.","Tanlang: год, года yoki лет.","Choose: год, года or лет.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// кому: я, ты, он, она, мы, вы, они — формула модуля
const DAT={я:"мне",ты:"тебе",он:"ему",она:"ей",мы:"нам",вы:"вам",они:"им"};
const NOM={я:"я",ты:"ты",он:"он",она:"она",мы:"мы",вы:"вы",они:"они"};
const ACC={я:"меня",ты:"тебя",он:"его",она:"её",мы:"нас",вы:"вас",они:"их"};
const ALLD=["мне","тебе","ему","ей","нам","вам","им"];
const ST=["холодно","жарко","тепло","скучно","интересно","весело"];
// год / года / лет
const ageW=n=>{const m=n%100,k=n%10;return (m>10&&m<20)?"лет":k===1?"год":(k>1&&k<5)?"года":"лет"};
// герои: [имя, род, возраст (по базе героев), кто, «имя в дательном падеже» — готовая форма, имя в винительном]
const HER=[
 ["Алишер","m",12,"школьник","Алишеру","Алишера"],
 ["Нодира","f",21,"студентка","Нодире","Нодиру"],
 ["Ахмад","m",22,"студент","Ахмаду","Ахмада"],
 ["Анна","f",15,"школьница","Анне","Анну"],
 ["Мария","f",23,"студентка","Марии","Марию"],
 ["Кейт","f",24,"учительница","Кейт","Кейт"]
];
const H=n=>HER.find(h=>h[0]===n);
// кто кого спрашивает на «ты» (ровесники или родные)
const ASK=[["Алишер","Нодира"],["Нодира","Ахмад"],["Ахмад","Нодира"],["Анна","Нодира"],["Мария","Кейт"],["Кейт","Мария"]];
// пары: [имя 1, имя 2, как их назвать, кто о них говорит (не из пары)]
const PAIRS=[
 ["Нодира","Алишер","брат и сестра","Ахмад"],
 ["Кейт","Мария","подруги","Анна"],
 ["Ахмад","Нодира","друзья","Алишер"]
];
// слова для сочетания «Мне + состояние»: контексты с одним верным ответом: [текст, верное, неверное]
const SUBJ=[["Алишер","m"],["Нодира","f"],["Ахмад","m"],["Анна","f"],["Мария","f"],["Кейт","f"]];
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn)%BigInt(len));
const PR=s=>DAT[s[1]==="m"?"он":"она"];
const FAM={
 cold:(s)=>[`Зима. Идёт снег. ${s[0]} на улице. ${cap(PR(s))} …`,"холодно","жарко"],
 hot:(s)=>[`Лето. ${s[0]} на улице. ${cap(PR(s))} …`,"жарко","холодно"],
 bored:(s)=>[`${s[0]} дома. Друзей нет. ${cap(PR(s))} …`,"скучно","весело"],
 fun:(s)=>[`${s[0]} и друзья в кафе. Это день рождения. Им …`,"весело","скучно"],
 warm:(pl)=>[`Зима. На улице снег, а ${pl} …`,"тепло","холодно"]
};
const LOVE=[["Нодира","любит рисовать","Она рисует."],["Алишер","любит футбол","Он играет в футбол."],["Ахмад","любит путешествовать","Он смотрит карту."],["Анна","любит рисовать","Она рисует."],["Кейт","любит фотографировать","Она фотографирует город."]];
const STRS=["ску'чно","интере'сно","хо'лодно","жа'рко","те'пло","ве'село","ему'","тебе'","ско'лько","сего'дня","хорошо'","официа'нт"];
const AGES=[11,12,13,14,15,16,18,21,22,23,24,31,33,41,45,52,64,71];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const R=(i,a,off)=>i===undefined?pk(a):a[hx(i,a.length,off||1)];
 // --- сценарии: возвращают {q (с «…»), f (верная форма), who, bad (неверные формы)}
 const scen=(k,i)=>{
  if(k===0){const h=R(i,HER,3);const useAge=i===undefined?pk([0,1])===0:hx(i,2,4)===0;const p=useAge?`${h[2]} ${ageW(h[2])}`:R(i,ST,5);return {q:`Я — ${h[0]}. … ${p}.`,f:DAT.я,who:"я",bad:ALLD.filter(x=>x!==DAT.я)}}
  if(k===1){const a=R(i,ASK,7);const ask=H(a[0]),to=H(a[1]);const tpl=R(i,["Сколько … лет?","Как … здесь?"],9);
   return {q:`${ask[0]} спрашивает ${to[5]}: «${tpl}»`,f:DAT.ты,who:"ты",bad:ALLD.filter(x=>x!==DAT.ты&&x!==DAT.вы)}}
  if(k===2){const h=R(i,HER,11);const g=h[1]==="m"?"он":"она";const useAge=i===undefined?pk([0,1])===0:hx(i,2,12)===0;const p=useAge?`${h[2]} ${ageW(h[2])}`:R(i,ST,13);return {q:`${h[0]} — ${h[3]}. … ${p}.`,f:DAT[g],who:g,bad:ALLD.filter(x=>x!==DAT[g])}}
  if(k===3){const p=R(i,PAIRS,17);return {q:`Мы — ${p[0]} и ${p[1]}. … ${R(i,["здесь","там"],19)} ${R(i,["тепло","весело","интересно","хорошо"],21)}.`,f:DAT.мы,who:"мы",bad:ALLD.filter(x=>x!==DAT.мы)}}
  if(k===4){const p=R(i,PAIRS,23);return {q:`Говорит ${p[3]}. ${p[0]} и ${p[1]} — ${p[2]}. … там ${R(i,["интересно","весело","хорошо","жарко"],29)}.`,f:DAT.они,who:"они",bad:ALLD.filter(x=>x!==DAT.они)}}
  if(k===5){const p=R(i,PAIRS,31);return {q:`— ${p[0]} и ${p[1]}, как … здесь?`,f:DAT.вы,who:"вы",bad:ALLD.filter(x=>x!==DAT.вы&&x!==DAT.ты)}}
  const h=R(i,HER.filter(x=>x[2]>=21),37);return {q:`Официант не знает ${h[5]}. Он спрашивает: «… тепло?»`,f:DAT.вы,who:"вы",bad:["мне","нам","им"]}};
 const put=(q,form)=>q.replace(/(^|[.?!] |«)?…/,(m,p)=>p!==undefined?p+cap(form):form);
 const whyD=(f,who)=>Y(`«${who}» → ${f}.`,`«${who}» → ${f}.`,`«${who}» → ${f}.`);
 const B={};
 // --- мне / тебе / ему …
 B.pn=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6]):i%7;const s=scen(k,i);const wr=i===undefined?sh(s.bad).slice(0,2):s.bad.slice().sort((a,b)=>hx(i*7+a.length+a.charCodeAt(1),97,5)-hx(i*7+b.length+b.charCodeAt(1),97,5)).slice(0,2);
  const m=mk([s.f,...wr],s.f);const atStart=/(^|[.?!] |«)…/.test(s.q);const fx=x=>atStart?cap(x):x;
  return {t:"choice",q:[INW,s.q],o:m.o.map(fx),a:m.a,why:whyD(s.f,s.who)}};
 // --- верное предложение из трёх
 B.sn=(i)=>{const w=R(i,["я","ты","он","она","мы","вы","они"],41);
  const sing=!(w==="мы"||w==="они");const age=sing&&(i===undefined?pk([0,1])===0:hx(i,2,43)===0);
  const p=age?(()=>{const n=w==="он"||w==="она"?R(i,HER,45)[2]:R(i,w==="вы"?AGES.filter(x=>x>=21):AGES,47);return `${n} ${ageW(n)}`})():R(i,ST,49);
  const good=`${cap(DAT[w])} ${p}.`,b1=`${cap(NOM[w])} ${p}.`,b2=`${cap(ACC[w])} ${p}.`;
  const m=mk([good,b1,b2],good);
  return {t:"choice",q:[INS,`${cap(NOM[w])} … ${p}.`],o:m.o,a:m.a,why:Y(`«${w}» → ${DAT[w]}: ${good}`,`«${w}» → ${DAT[w]}: ${good}`,`«${w}» → ${DAT[w]}: ${good}`)}};
 // --- год, года или лет
 B.ag=(i)=>{const useH=i===undefined?pk([0,1,2])<2:hx(i,3,51)<2;let sb,n;
  if(useH){const h=R(i,HER,53);sb=h[4];n=h[2]}else{sb=R(i,["Мне","Тебе","Вам"],55);n=R(i,sb==="Вам"?AGES.filter(x=>x>=21):AGES,57)}
  const r=ageW(n);const m=mk(["год","года","лет"],r);
  return {t:"choice",q:[INAG,`${sb} ${n} …`],o:m.o,a:m.a,why:Y(`${n} → ${r}.`,`${n} → ${r}.`,`${n} → ${r}.`)}};
 // --- контекст → состояние
 B.cx=(i)=>{const kind=i===undefined?pk([0,1,2,3,4,5,6]):i%7;let t,r,w;
  if(kind<=1){const s=R(i,SUBJ,59);[t,r,w]=(kind===0?FAM.cold:FAM.hot)(s)}
  else if(kind===2){const s=R(i,SUBJ,61);[t,r,w]=FAM.bored(s)}
  else if(kind===3){const s=R(i,SUBJ,63);[t,r,w]=FAM.fun(s)}
  else if(kind===4){const pl=R(i,["в кафе","дома","в школе","в магазине"],65);[t,r,w]=FAM.warm(pl)}
  else{const l=R(i,LOVE,67);const g=(l[0]==="Алишер"||l[0]==="Ахмад")?"Ему":"Ей";t=`${l[0]} ${l[1]}. ${l[2]} ${g} …`;r="интересно";w="скучно"}
  const m=mk([r,w],r);
  return {t:"choice",q:[INW,t],o:m.o,a:m.a,why:Y(`${t.replace("…",r)}`,`${t.replace("…",r)}`,`${t.replace("…",r)}`)}};
 // --- впиши слово
 B.vf=(i)=>{const useAge=i===undefined?pk([0,1])===0:hx(i,2,69)===0;
  if(useAge){const h=R(i,HER,71);const r=ageW(h[2]);return {t:"type",q:[INV,`${h[4]} ${h[2]} …`],a:[r],why:Y(`${h[2]} → ${r}.`,`${h[2]} → ${r}.`,`${h[2]} → ${r}.`)}}
  const k=i===undefined?pk([0,1,2,3,4,5,6]):i%7;const s=scen(k,i);const w=s.f;
  return {t:"type",q:[INV,put(s.q,"…")],a:[w],why:whyD(s.f,s.who)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const h=pk(HER);const g=h[1]==="m"?"Ему":"Ей";const pr=pk([g,"Мне"]);const n=pr==="Мне"?pk(AGES):h[2];const w=[pr,String(n),ageW(n)];
   return {t:"order",q:INO,w,a:[`${pr} ${n} ${ageW(n)}`],end:".",why:Y("Порядок: Мне / Ему / Ей + число + год / года / лет.","Tartib: Мне / Ему / Ей + son + год / года / лет.","Order: Мне / Ему / Ей + number + год / года / лет.")}}
  if(k===1){const pr=pk(["мне","нам","ему","ей","им"]);const pl=pk(["здесь","там"]);const st=pk(ST);const Pr=cap(pr);
   return {t:"order",q:INO,w:[Pr,pl,st],a:[`${Pr} ${pl} ${st}`,`${cap(pl)} ${pr} ${st}`,`${Pr} ${st} ${pl}`],end:".",why:Y("Порядок: Мне + здесь + состояние. Можно и: «Здесь мне …».","Tartib: Мне + здесь + holat. Boshqa tartib ham mumkin: «Здесь мне …».","Order: Мне + здесь + the state. Also possible: «Здесь мне …».")}}
  if(k===2){const pr=pk(["тебе","вам"]);
   return {t:"order",q:INO,w:["Сколько",pr,"лет"],a:[`Сколько ${pr} лет`,`${cap(pr)} сколько лет`],end:"?",why:Y("Вопрос: Сколько + тебе / вам + лет? Можно и: «Тебе сколько лет?»","Savol: Сколько + тебе / вам + лет? Boshqa tartib ham mumkin: «Тебе сколько лет?»","A question: Сколько + тебе / вам + лет? Also possible: «Тебе сколько лет?»")}}
  const pr=pk(["тебе","вам"]);
  return {t:"order",q:INO,w:["Как",pr,"здесь"],a:[`Как ${pr} здесь`,`Как здесь ${pr}`],end:"?",why:Y("Вопрос: Как + тебе / вам + здесь?","Savol: Как + тебе / вам + здесь?","A question: Как + тебе / вам + здесь?")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R0=E.rng(102);
const shT=a=>E.shR(R0,a),pkT=a=>E.pkR(R0,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pn","Мне, тебе', ему'…","Мне, тебе', ему'…","Мне, тебе', ему'…"],["sn","Ве'рное предложе'ние","Toʻgʻri gap","The correct sentence"],["ag","Год, го'да и'ли лет?","Год, го'да yoki лет?","Год, го'да or лет?"],["cx","Какое слово?","Qaysi soʻz?","Which word?"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");at++}while(seen.has(sg)&&at<200);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pn",14,i=>BT_.pn(i));
 addN("sn",14,i=>BT_.sn(i));
 addN("ag",14,i=>BT_.ag(i));
 addN("cx",14,i=>BT_.cx(i));
 addN("vf",14,i=>BT_.vf(i));
 addN("ord",13,i=>BT_.ord([0,1,2,3][i%4]));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const tail=x=>Array.isArray(x.q)?String(x.q[1]):"";
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(tail(o)&&tail(x)===tail(o))))break}T.push(o)};
 [()=>B.pn(),()=>B.pn(),()=>B.pn(),()=>B.sn(),()=>B.sn(),()=>B.ag(),()=>B.ag(),()=>B.ag(),()=>B.cx(),()=>B.cx(),()=>B.cx(),()=>B.vf(),()=>B.vf(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([2,3])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Алишер. Мне 12 лет. Сегодня у Нодиры день рождения. Она моя сестра. Ей 21 год. Мы в кафе. На улице холодно, а в кафе тепло. Здесь Ахмад, друг Нодиры. Ему 22 года. Нам очень весело!";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодире 21 год.",0,"В тексте: «Ей 21 год».","Matnda: «Ей 21 год».","In the text: «Ей 21 год».");
 tf("Алишеру 13 лет.",1,"В тексте: «Мне 12 лет».","Matnda: «Мне 12 лет».","In the text: «Мне 12 лет».");
 tf("В кафе холодно.",1,"В тексте: «На улице холодно, а в кафе тепло».","Matnda: «На улице холодно, а в кафе тепло».","In the text: «На улице холодно, а в кафе тепло».");
 tf("На улице холодно.",0,"В тексте: «На улице холодно, а в кафе тепло».","Matnda: «На улице холодно, а в кафе тепло».","In the text: «На улице холодно, а в кафе тепло».");
 tf("Ахмад — брат Нодиры.",1,"В тексте: «Ахмад, друг Нодиры».","Matnda: «Ахмад, друг Нодиры».","In the text: «Ахмад, друг Нодиры».");
 tf("Ахмаду 22 года.",0,"В тексте: «Ему 22 года».","Matnda: «Ему 22 года».","In the text: «Ему 22 года».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько лет Нодире?",["12 лет.","22 года.","21 год."],2,"В тексте: «Ей 21 год».","Matnda: «Ей 21 год».","In the text: «Ей 21 год».");
 c("Кто Нодира?",["Сестра Алишера.","Подруга Анны.","Мама Алишера."],0,"В тексте: «Она моя сестра».","Matnda: «Она моя сестра».","In the text: «Она моя сестра».");
 c("Что сегодня у Нодиры?",["Урок.","День рождения.","Футбол."],1,"В тексте: «Сегодня у Нодиры день рождения».","Matnda: «Сегодня у Нодиры день рождения».","In the text: «Сегодня у Нодиры день рождения».");
 c("Где они?",["В школе.","В парке.","В кафе."],2,"В тексте: «Мы в кафе».","Matnda: «Мы в кафе».","In the text: «Мы в кафе».");
 c("Как на улице?",["Жарко.","Холодно.","Тепло."],1,"В тексте: «На улице холодно».","Matnda: «На улице холодно».","In the text: «На улице холодно».");
 c("Как в кафе?",["Тепло.","Холодно.","Скучно."],0,"В тексте: «В кафе тепло».","Matnda: «В кафе тепло».","In the text: «В кафе тепло».");
 c("Кто Ахмад?",["Брат Алишера.","Друг Нодиры.","Учитель."],1,"В тексте: «Ахмад, друг Нодиры».","Matnda: «Ахмад, друг Нодиры».","In the text: «Ахмад, друг Нодиры».");
 c("Что говорит Алишер в конце?",["Мне скучно.","Нам холодно.","Нам очень весело!"],2,"В тексте: «Нам очень весело!»","Matnda: «Нам очень весело!»","In the text: «Нам очень весело!»");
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
 debug:{bank,buildTRKI,resolve,HER,PAIRS,ASK,ST,FAM,LOVE,STRS,DAT}
};
});

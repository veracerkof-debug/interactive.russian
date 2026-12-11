/* Генераторы урока A1-3.2: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; неверные формы — несуществующие слова (типичные ошибки) или явно неподходящие слова.
   «дома'» (мн. число) и «до'ма» (наречие) пишутся только с явным знаком ударения. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl,nat}=E;
/* ---------- данные ---------- */
// sg/ss — единственное (без знака / со знаком), pl/ps — множественное (без знака / со знаком), bad — два несуществующих «ошибочных» множественных,
// an — «Кто?» (1) или «Что?» (0), fr — рамка предложения, vb — [они, он, мы, продолжение] (только места и знакомые слова)
const NOUNS=[
 {sg:"брат",ss:"брат",pl:"братья",ps:"бра'тья",bad:["братьи","братя"],an:1,fr:"Ахмад и Алишер — ___.",vb:[["работают","работает","работаем","в школе"],["любят","любит","любим","гулять"]]},
 {sg:"сестра",ss:"сестра'",pl:"сёстры",ps:"сёстры",bad:["сёстри","сёстря"],an:1,fr:"Анна и Мария — ___.",vb:[["читают","читает","читаем","журнал"],["гуляют","гуляет","гуляем","в парке"]]},
 {sg:"сын",ss:"сын",pl:"сыновья",ps:"сыновья'",bad:["сыньи","сыновя"],an:1,fr:"Это ___.",vb:[["играют","играет","играем","в парке"],["смотрят","смотрит","смотрим","фильм"]]},
 {sg:"дочь",ss:"дочь",pl:"дочери",ps:"до'чери",bad:["дочьи","дочи"],an:1,fr:"Это ___.",vb:[["читают","читает","читаем","журнал"],["играют","играет","играем","здесь"]]},
 {sg:"мать",ss:"мать",pl:"матери",ps:"ма'тери",bad:["матьи","мательи"],an:1,fr:"Это ___.",vb:[["смотрят","смотрит","смотрим","фильм"],["работают","работает","работаем","в школе"]]},
 {sg:"ребёнок",ss:"ребёнок",pl:"дети",ps:"де'ти",bad:["ребёнки","детьи"],an:1,fr:"Это ___.",vb:[["играют","играет","играем","в парке"],["смотрят","смотрит","смотрим","фильм"]]},
 {sg:"друг",ss:"друг",pl:"друзья",ps:"друзья'",bad:["друзьи","друзя"],an:1,fr:"Ахмад и Кейт — ___.",vb:[["говорят","говорит","говорим","по-русски"],["гуляют","гуляет","гуляем","в парке"]]},
 {sg:"человек",ss:"челове'к",pl:"люди",ps:"лю'ди",bad:["человекы","людьи"],an:1,fr:"Это ___.",vb:[["работают","работает","работаем","здесь"],["гуляют","гуляет","гуляем","в парке"]]},
 {sg:"учитель",ss:"учи'тель",pl:"учителя",ps:"учителя'",bad:["учительи","учителья"],an:1,fr:"Мама и папа — ___.",vb:[["работают","работает","работаем","в школе"],["говорят","говорит","говорим","по-русски"]]},
 {sg:"дом",ss:"дом",pl:"дома'",ps:"дома'",bad:["домы","домья"],an:0,fr:"Это ___.",vb:[["стоят","стоит","стоим","в городе"]]},
 {sg:"город",ss:"го'род",pl:"города",ps:"города'",bad:["городья","городы"],an:0,fr:"Это ___.",vb:[]},
 {sg:"стул",ss:"стул",pl:"стулья",ps:"сту'лья",bad:["стули","стульи"],an:0,fr:"Здесь ___.",vb:[["стоят","стоит","стоим","здесь"]]},
 {sg:"дерево",ss:"де'рево",pl:"деревья",ps:"дере'вья",bad:["деревы","деревьи"],an:0,fr:"Там ___.",vb:[["стоят","стоит","стоим","в парке"]]}
];
// pl с явным знаком (дома') нужен только для показа: для поиска слова и проверки берём plain
const plain=s=>String(s).replace(/['́]/g,"");
const PLP=n=>plain(n.pl);                                  // множественное без знака
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const NA=NOUNS.filter(n=>n.an);                           // «Кто?»
const NN=NOUNS.filter(n=>!n.an);                          // «Что?»
const SUBJ=n=>Cap(n.pl);                                   // подлежащее в начале предложения
// буквы для пропусков: проверено словарём pymorphy3 — другая буква не даёт слова (дома — не берём)
const BL={"братья":[1,3,5],"друзья":[1,2,3,5],"дети":[1],"люди":[0],"города":[1,3],"учителя":[1,2,3,4,5],"деревья":[1,2,3,4,6],"матери":[1,2,3,4],"дочери":[1,3,5],"сыновья":[1,2,3,4,6],"стулья":[1,2,3,5],"сёстры":[3,4,5]};
const STRESSW=["братья","друзья","дети","люди","города","учителя","деревья","матери","дочери","сыновья","стулья"];
const TYPEW=["братья","друзья","дети","люди","дома","города","учителя","деревья","матери","дочери","сыновья","стулья"];   // без «сёстры»: нет буквы ё на клавиатуре
// предложения для «дома' / до'ма»: s — со знаком, h — 1: «до'ма» (at home), 0: «дома'» (houses)
const DOM=[["Анна до'ма.",1],["Дети до'ма.",1],["Ахмад до'ма.",1],["Мама и папа до'ма.",1],["Сёстры до'ма.",1],["Братья до'ма.",1],["Это дома'.",0],["Здесь дома'.",0],["Там дома'.",0],["Дома' стоят в городе.",0],["Где дома'?",0],["Это города'. Здесь дома'.",0]];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- множественное число: слово как есть или в предложении (рамка) — 3 варианта, один верный
 B.pl=(n0,frame)=>{const n=n0||pk(NOUNS);const useFr=frame===undefined?pk([0,1]):frame;const dm=n.sg==='дом';const m=mk(dm?["дома'","домы'","домья'"]:[PLP(n),...n.bad],dm?"дома'":PLP(n));
  const why=Y(`${n.ss} → ${n.ps}`,`${n.ss} → ${n.ps}`,`${n.ss} → ${n.ps}`);
  const ins=I("Koʻplik shaklini tanlang.","Choose the plural.","Выберите множественное число.");
  return {t:"choice",q:useFr?[n.fr,`(${n.sg})`,ins]:[ins,`«${n.sg}»`],o:m.o,a:m.a,ns:1,why}};
 // --- единственное число: слово во множественном → одно из трёх известных слов
 B.sg=(n0)=>{const n=n0||pk(NOUNS);const others=sh(NOUNS.filter(x=>x!==n&&x.sg!==n.sg)).slice(0,2);const m=mk([n.sg,others[0].sg,others[1].sg],n.sg);
  return {t:"choice",q:[I("Birlik shaklini tanlang.","Choose the singular.","Выберите единственное число."),`«${n.ps}»`],o:m.o,a:m.a,ns:1,why:Y(`${n.ps} → ${n.ss}`,`${n.ps} → ${n.ss}`,`${n.ps} → ${n.ss}`)}};
 // --- «Кто это? / Что это?» к слову во множественном числе
 B.who=(n0)=>{const n=n0||pk(NOUNS);const right=n.an?"Кто это?":"Что это?";const m=mk(["Кто это?","Что это?"],right);
  return {t:"choice",q:[`Это ${n.ps}.`,I("Qaysi savol mos keladi?","Which question fits?","Какой вопрос подходит?")],o:m.o,a:m.a,why:Y(n.an?"Люди — «Кто?».":"Вещи — «Что?».",n.an?"Odamlar — «Кто?».":"Narsalar — «Что?».",n.an?"People — «Кто?».":"Things — «Что?».")}};
 // --- глагол при множественном числе: они / он / мы
 B.verb=(n0,i0)=>{const ns=NOUNS.filter(x=>x.vb.length);const n=n0||pk(ns);const v=n.vb[i0===undefined?Math.floor((pk([0,1,2,3,4,5,6,7,8,9])%n.vb.length)):i0%n.vb.length];
  const m=mk([v[0],v[1],v[2]],v[0]);const S0=SUBJ(n);
  return {t:"choice",q:[`${S0} ___ ${v[3]}.`,I("Feʼlni tanlang.","Choose the verb.","Выберите глагол.")],o:m.o,a:m.a,why:Y(`«${S0}» — много, это «они»: ${v[0]}.`,`«${S0}» — koʻp, bu «они»: ${v[0]}.`,`«${S0}» is many, it is «они»: ${v[0]}.`)}};
 // --- дома' / до'ма: значение по ударению и вопросу (варианты строятся при показе: язык может смениться)
 B.dom=(i0)=>{const d=i0===undefined?pk(DOM):DOM[i0%DOM.length];return {t:"dm",s:d[0],h:d[1]}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const OW=Y("Порядок: кто — глагол — где.","Tartib: kim — feʼl — qayerda.","Order: who — verb — where.");
 const PLACE=["в парке","в школе","в городе","здесь"];
 const F5=[["Ахмад","и","Алишер","братья"],["Анна","и","Мария","сёстры"],["Ахмад","и","Кейт","друзья"],["Алишер","и","Анна","дети"]];
 B.ord=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6,7,8]):(i<9?i:pk([0,3,4,5,6,7]));
  const n=pk(NA),m=pk(NOUNS),nv=pk(NOUNS.filter(x=>x.vb.length&&x.vb.some(v=>PLACE.includes(v[3]))));
  const v=pk(nv.vb.filter(v=>PLACE.includes(v[3])));const S0=SUBJ(nv);
  switch(k){
   case 0:return ord(["Это",m.ps],`Это ${m.pl}`,".",Y("Порядок: «Это» + слово.","Tartib: «Это» + soʻz.","Order: «Это» + the word."));
   case 1:return ord(["Кто","это"],"Кто это","?",Y("Сначала «Кто», потом «это».","Avval «Кто», keyin «это».","First «Кто», then «это»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 2:return ord(["Что","это"],"Что это","?",Y("Сначала «Что», потом «это».","Avval «Что», keyin «это».","First «Что», then «это»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 3:return ord([S0.replace("дома'","дома'"),v[0],v[3]],[`${S0} ${v[0]} ${v[3]}`,`${S0} ${v[3]} ${v[0]}`,`${Cap(v[3])} ${nv.pl} ${v[0]}`],".",OW);
   case 4:return ord(["Где",SUBJ(n)],`Где ${n.pl}`,"?",Y("Сначала «Где», потом слово.","Avval «Где», keyin soʻz.","First «Где», then the word."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 5:{const f=pk(F5);return ord([f[0],f[1],f[2]+" —",f[3]],`${f[0]} ${f[1]} ${f[2]} — ${f[3]}`,".",Y("Порядок: имена — тире — слово.","Tartib: ismlar — tire — soʻz.","Order: names — dash — the word."))}
   case 6:return ord([SUBJ(n),"любят","играть"],`${SUBJ(n)} любят играть`,".",Y("Порядок: кто — «любят» — глагол.","Tartib: kim — «любят» — feʼl.","Order: who — «любят» — the verb."));
   case 7:return ord(["Они",v[0],v[3]],[`Они ${v[0]} ${v[3]}`,`Они ${v[3]} ${v[0]}`],".",Y("«Они» — глагол на -ют / -ят.","«Они» — -ют / -ят bilan tugaydigan feʼl.","«Они» — a verb in -ют / -ят."));
   default:return ord(["Это",SUBJ(n),"—"].slice(0,2).concat([]),`Это ${n.pl}`,".",Y("Порядок: «Это» + слово.","Tartib: «Это» + soʻz.","Order: «Это» + the word."));
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const n=NOUNS.find(z=>z.pl===x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(n.ps)+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const n=NOUNS.find(z=>PLP(z)===x);const at=n.ps.indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 B.typ=()=>{const x=pk(TYPEW);return {t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(NOUNS.find(z=>PLP(z)===x).ps)+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(32);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pl","Один → много","Bitta → koʻp","One → many"],["sg","Много → один","Koʻp → bitta","Many → one"],["who","Кто это? Что это?","Bu kim? Bu nima?","Who is it? What is it?"],["verb","Глагол: они","Feʼl: они","The verb: они"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["dom","Два слова: дома́ и до́ма","Ikki xil soʻz: дома́ va до́ма","Two words: дома́ and до́ма"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<400){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (13)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. один → много: каждое слово один раз (13), рамка чередуется
 shT(NOUNS).forEach((n,i)=>{const o=BT_.pl(n,i%2);out.push(Object.assign({g:"pl"},o))});
 // 3. много → один (13)
 shT(NOUNS).forEach(n=>out.push(Object.assign({g:"sg"},BT_.sg(n))));
 // 4. «Кто это? Что это?»: сортировка четырёх слов (13 заданий)
 addN("who",13,()=>{const a=shT(NA).slice(0,2),b=shT(NN).slice(0,2);const items=shT([...a.map(n=>[n.ps,0]),...b.map(n=>[n.ps,1])]);
  return {t:"sort",q:[I("Har bir soʻzga mos savolni tanlang.","Choose the right question for each word.","Выберите вопрос к каждому слову.")],items,cats:["Кто","Что"],why:Y("Люди — «Кто?»; вещи — «Что?».","Odamlar — «Кто?»; narsalar — «Что?».","People — «Кто?»; things — «Что?».")}});
 // 5. глагол при множественном числе (14)
 addN("verb",14,()=>BT_.verb());
 // 6. порядок слов (13)
 addN("ord",13,i=>BT_.ord(i));
 // 7. дома' / до'ма (12: каждое предложение)
 DOM.forEach((d,i)=>out.push({g:"dom",t:"dm",s:d[0],h:d[1]}));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.pl(null,0),()=>B.pl(null,1),()=>B.pl(null,1),()=>B.sg(),()=>B.sg(),()=>B.who(),()=>B.verb(),()=>B.verb(),()=>B.verb(),()=>B.dom(),()=>B.dom()].forEach(add);
 add(()=>B.ord(rnd([0,3,5,7,4])));
 add(()=>B.ord(rnd([3,5,6,7,4])));
 add(()=>B.blank());
 add(()=>B.stress());
 add(()=>B.typ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Это моя семья. Мама и папа — учителя. Они работают в школе. Брат Алишер и сестра Анна — дети. Они часто играют в парке. Ахмад и Кейт — друзья. Они тоже часто гуляют в парке.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Мама и папа — учителя.",0,Y("В тексте: «Мама и папа — учителя».","Matnda: «Мама и папа — учителя».","In the text: «Мама и папа — учителя»."));
 tf("Алишер и Анна — сёстры.",1,Y("В тексте: «Брат Алишер и сестра Анна». Алишер — брат.","Matnda: «Брат Алишер и сестра Анна». Alisher — aka.","In the text: «Брат Алишер и сестра Анна». Alisher is a brother."));
 tf("Дети работают в школе.",1,Y("В тексте: «Мама и папа … работают в школе». Дети играют в парке.","Matnda: «Мама и папа … работают в школе». Bolalar parkda oʻynaydi.","In the text: «Мама и папа … работают в школе». The children play in the park."));
 tf("Ахмад и Кейт — друзья.",0,Y("В тексте: «Ахмад и Кейт — друзья».","Matnda: «Ахмад и Кейт — друзья».","In the text: «Ахмад и Кейт — друзья»."));
 tf("Дети часто играют в парке.",0,Y("В тексте: «Они часто играют в парке».","Matnda: «Они часто играют в парке».","In the text: «Они часто играют в парке»."));
 tf("Друзья гуляют в школе.",1,Y("В тексте: «Они тоже часто гуляют в парке».","Matnda: «Они тоже часто гуляют в парке».","In the text: «Они тоже часто гуляют в парке»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W3=["Мама и папа","Алишер и Анна","Ахмад и Кейт"],D3=["дети","друзья","учителя"],L3=["в школе","в парке","в городе"];
 c(["Кто работает в школе?"],W3,0,Y("Работают в школе мама и папа.","Maktabda ona va ota ishlaydi.","Mum and dad work at school."));
 c(["Кто играет в парке?"],W3,1,Y("В парке играют Алишер и Анна.","Parkda Alisher va Anna oʻynaydi.","Alisher and Anna play in the park."));
 c(["Кто тоже часто гуляет в парке?"],W3,2,Y("В парке гуляют Ахмад и Кейт.","Parkda Ahmad va Keyt sayr qiladi.","Ahmad and Kate walk in the park."));
 c(["Алишер и Анна — …"],D3,0,Y("«Они дети»: Алишер и Анна — дети.","«Они дети»: Alisher va Anna — bolalar.","«Они дети»: Alisher and Anna are children."));
 c(["Ахмад и Кейт — …"],D3,1,Y("В тексте: «Ахмад и Кейт — друзья».","Matnda: «Ахмад и Кейт — друзья».","In the text: «Ахмад и Кейт — друзья»."));
 c(["Мама и папа — …"],D3,2,Y("В тексте: «Мама и папа — учителя».","Matnda: «Мама и папа — учителя».","In the text: «Мама и папа — учителя»."));
 c(["Где работают мама и папа?"],L3,0,Y("«Они работают в школе».","«Они работают в школе».","«Они работают в школе»."));
 c(["Где дети часто играют?"],L3,1,Y("«Они часто играют в парке».","«Они часто играют в парке».","«Они часто играют в парке»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
 if(q.t==="dm"){const home=["uyda","at home","до́ма"],hs=["uylar","houses","дома́"];
  return {t:"choice",q:[q.s,I("«до́ма / дома́» nimani anglatadi?","What does «до́ма / дома́» mean here?","Что значит «до́ма / дома́» здесь?")],o:[nat(home[0],home[1],home[2]),nat(hs[0],hs[1],hs[2])],a:q.h?0:1,pl:1,
   why:Y(q.h?"«до'ма» — где? Ударение на первом слоге: at home.":"«дома'» — что? Ударение на конце: houses.",q.h?"«до'ма» — qayerda? Urgʻu birinchi boʻgʻinda: uyda.":"«дома'» — nima? Urgʻu oxirida: uylar.",q.h?"«до'ма» — where? Stress on the first syllable: at home.":"«дома'» — what? Stress at the end: houses.")}}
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
 debug:{bank,BL,NOUNS,buildTRKI,DOM,resolve}
};
});

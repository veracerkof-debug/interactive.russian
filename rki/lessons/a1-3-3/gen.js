/* Генераторы урока A1-3.3: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. «мой / твой / наш / ваш» выбираются по слову в скобках — (я), (ты), (мы), (вы) —
   или по вопросу в диалоге; «его / её / их» — по хозяину из первого предложения; форма — по слову после (он, она, оно, они). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl,nat}=E;
/* ---------- данные ---------- */
const POS={"я":["мой","моя","моё","мои"],"ты":["твой","твоя","твоё","твои"],"мы":["наш","наша","наше","наши"],"вы":["ваш","ваша","ваше","ваши"]};
const P3={"он":"его","она":"её","они":"их"};
const GN=["он","она","оно","они"];
// слова с известным родом: g — 0 «он», 1 «она», 2 «оно», 3 «они» (множественное число — формы из A1-3.1 и A1-3.2)
const G0="брат друг сын папа дедушка дядя дом стол ключ телефон словарь журнал шкаф альбом диван карандаш город".split(" ");
const G1="мама сестра дочь бабушка тётя подруга семья книга тетрадь ручка сумка комната кухня машина картина газета лампа дверь кровать кошка собака".split(" ");
const G2="окно письмо слово кресло фото кафе молоко яблоко дерево".split(" ");
const G3="родители дети друзья братья сёстры дочери сыновья книги ручки сумки тетради ключи телефоны столы диваны журналы карандаши газеты картины игрушки".split(" ");
const NO=[].concat(G0.map(w=>({w,g:0})),G1.map(w=>({w,g:1})),G2.map(w=>({w,g:2})),G3.map(w=>({w,g:3})));
const NSING=NO.filter(n=>n.g<3);
// хозяева для «его / её / их»: o — хозяин, k — слово
const OW=[{o:"Ахмад",k:"его",m:1},{o:"Алишер",k:"его",m:1},{o:"Анна",k:"её",f:1},{o:"Нодира",k:"её",f:1},{o:"Кейт",k:"её",f:1},{o:"Мария",k:"её",f:1},{o:"Ахмад и Кейт",k:"их"},{o:"Анна и Алишер",k:"их"},{o:"мама и папа",k:"их"},{o:"Нодира и Мария",k:"их"}];
const OWN=["мама","папа","брат","сестра","дом","комната","книга","телефон","окно","друзья","дети","родители","ключи","кошка","собака","письмо","сумка","машина","кухня"];
// собеседники для диалога «Это твой …? — Да, это мой …»
const ASK1=["Ахмад","Анна","Нодира","Алишер","Кейт","Мария"];
const ASK2=["Анна и Алишер","Нодира и Ахмад","Кейт и Ахмад","Анна и Кейт"];
// слова словаря для пропусков букв (позиции проверены словарём pymorphy3: другая буква не даёт слова)
const VB={"родители":[1,2,3,4,5,6],"жена":[2],"кухня":[0,1,3],"кресло":[0,1,2,4]};
// слова с ударением для задания «Где ударение»: пара «без знака — со знаком»
const STW=[["моя","моя'"],["мои","мои'"],["твоя","твоя'"],["твои","твои'"],["наша","на'ша"],["ваша","ва'ша"],["наши","на'ши"],["ваши","ва'ши"],["наше","на'ше"],["ваше","ва'ше"],["его","его'"],["родители","роди'тели"],["жена","жена'"],["кухня","ку'хня"],["кресло","кре'сло"]];
const TYPEW=["родители","муж","жена","кухня","кресло"];
const PERS=["я","ты","мы","вы"];
const ALLP=["я","ты","мы","вы","он","она","они"];
const formOf=(p,g)=>POS[p]?POS[p][g]:P3[p];
const qMark=p=>(p==="ты"||p==="вы")?"?":".";
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const why3=(a,b,c)=>Y(a,b,c);
 // --- мой / твой / наш / ваш: форма по слову после неё; владелец — в скобках
 B.form=(n0,p0)=>{const n=n0||pk(NO);const p=p0||pk(PERS);const f=POS[p];const right=f[n.g];
  const others=sh(f.filter((x,i)=>i!==n.g)).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[`Это ___ ${n.w}${qMark(p)} (${p})`,I("Soʻzni tanlang: u keyingi soʻzga mos boʻlsin.","Choose the word: it must fit the next word.","Выберите слово: оно должно подходить к следующему слову.")],o:m.o,a:m.a,
   why:why3(`${n.w} — «${GN[n.g]}», значит: ${right}.`,`${n.w} — «${GN[n.g]}», demak: ${right}.`,`${n.w} is «${GN[n.g]}», so: ${right}.`)}};
 // --- какое слово к какому местоимению: (я) → мой …, (он) → его …
 B.who=(p0,n0)=>{const p=p0||pk(ALLP);const n=n0||pk(NSING);const right=formOf(p,n.g);
  const oth=sh(ALLP.filter(x=>x!==p)).slice(0,2).map(x=>formOf(x,n.g));const m=mk([right,...oth],right);
  return {t:"choice",q:[`Это ___ ${n.w}${qMark(p)} (${p})`,I("Qavsdagi olmoshga mos soʻzni tanlang.","Choose the word that matches the pronoun in brackets.","Выберите слово к местоимению в скобках.")],o:m.o,a:m.a,
   why:why3(`(${p}) → ${right}.`,`(${p}) → ${right}.`,`(${p}) → ${right}.`)}};
 // --- его / её / их: хозяин — человек (люди) из первого предложения
 B.owner=(w0,o0)=>{const o=o0||pk(OW);const pool=OWN.concat(o.m?["жена"]:o.f?["муж"]:["семья"]);const w=w0||pk(pool);const m=mk(["его","её","их"],o.k);
  const why=o.k==="его"?Y(`${o.o} — он: его.`,`${o.o} — erkak: его.`,`${o.o} is a man: его.`):o.k==="её"?Y(`${o.o} — она: её.`,`${o.o} — ayol: её.`,`${o.o} is a woman: её.`):Y(`${o.o} — двое: их.`,`${o.o} — ikki kishi: их.`,`${o.o} — two people: их.`);
  return {t:"choice",q:[`Это ${o.o}. Это ___ ${w}.`,I("Egasi gapdagi odam: его, её yoki их.","The owner is the person in the sentence: его, её or их.","Хозяин — человек из предложения: его, её или их.")],o:m.o,a:m.a,why}};
 // --- диалог: «Это твой …? — Да, это ___ …» (отвечает тот, кого спросили)
 B.reply=(n0,k0)=>{const n=n0||pk(NO.filter(x=>x.w!=="город"));const two=k0===undefined?pk([0,1]):k0;
  const neg=0;const who=two?pk(ASK2):pk(ASK1);const ask=two?POS["вы"][n.g]:POS["ты"][n.g];const right=two?POS["мы"][n.g]:POS["я"][n.g];
  const src=two?POS["мы"]:POS["я"];const oth=sh([0,1,2,3].filter(g=>g!==n.g)).slice(0,2).map(g=>src[g]);const m=mk([right,...oth],right);
  const q=`— ${who}, это ${ask} ${n.w}? — ${neg?"Нет, это не":"Да, это"} ___ ${n.w}.`;
  return {t:"choice",q:[q,I("Siz — soʻralgan odamsiz. Javobni tanlang.","You are the person who was asked. Choose the answer.","Вы отвечаете на вопрос. Выберите ответ.")],o:m.o,a:m.a,
   why:two?Y(`Спрашивают двоих («вы»): они говорят о себе — «мы», значит ${right}.`,`Ikki kishidan soʻralyapti («вы»): ular oʻzlari haqida «мы» deydi, demak ${right}.`,`Two people are asked («вы»): they speak about themselves — «мы», so ${right}.`):Y(`Спрашивают «твой» — вы отвечаете «мой»: ${right}.`,`«твой» deb soʻralsa, soʻralgan odam «мой» deb javob beradi: ${right}.`,`The question has «твой» — the person asked answers with «мой»: ${right}.`)}};
 // --- порядок слов (в каждом задании один допустимый порядок)
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6]):i%7;const p=pk(PERS);const n=pk(NSING.filter(x=>x.g<3).concat(NO.filter(x=>x.g===3)));
  switch(k){
   case 0:{const f=formOf(p,n.g);const e=qMark(p);return ord(["Это",f,n.w],`Это ${f} ${n.w}`,e,Y("Порядок: «Это» + «мой, твой …» + слово.","Tartib: «Это» + egalik soʻzi + ot.","Order: «Это» + the possessive + the noun."))}
   case 1:{const f=formOf("я",n.g);return ord(["Это","не",f,n.w],`Это не ${f} ${n.w}`,".",Y("«не» стоит перед словом «мой / моя …».","«не» «мой / моя …» dan oldin turadi.","«не» stands before «мой / моя …»."))}
   case 2:{const f=formOf("мы",n.g);return ord(["Вот",f,n.w],`Вот ${f} ${n.w}`,".",Y("Порядок: «Вот» + «мой, твой …» + слово.","Tartib: «Вот» + egalik soʻzi + ot.","Order: «Вот» + the possessive + the noun."))}
   case 3:{const o=pk(OW.filter(x=>x.k!=="их"));const w=pk(OWN.filter(x=>!/^(друзья|дети|родители|ключи)$/.test(x)));return ord(["Это",o.o,"и",o.k,w],`Это ${o.o} и ${o.k} ${w}`,".",Y("Порядок: «Это» + имя + «и» + его / её + слово.","Tartib: «Это» + ism + «и» + его / её + ot.","Order: «Это» + name + «и» + его / её + the noun."))}
   case 4:{const w=pk(OWN);return ord(["Это","их",w],`Это их ${w}`,".",Y("«их» не меняется: стоит перед словом.","«их» oʻzgarmaydi: otdan oldin turadi.","«их» does not change: it stands before the word."))}
   case 5:{const f=formOf("ты",n.g);return ord(["Это","не",f,n.w],`Это не ${f} ${n.w}`,".",Y("«не» стоит перед словом «твой / твоя …».","«не» «твой / твоя …» dan oldin turadi.","«не» stands before «твой / твоя …»."))}
   default:{const f=formOf("вы",n.g);return ord(["Вот",f,n.w],`Вот ${f} ${n.w}`,".",Y("Порядок: «Вот» + «мой, твой …» + слово.","Tartib: «Вот» + egalik soʻzi + ot.","Order: «Вот» + the possessive + the noun."))}
  }};
 // --- буквы: окончание слова «мой / твой / наш / ваш» (по слову после) или буква слова из словаря
 B.blank=(w0)=>{
  if(w0===undefined&&pk([0,1])===0){
   const p=pk(["я","ты","мы","вы"]);const n=pk(NO.filter(x=>p==="я"||p==="ты"?true:x.g>0));const f=POS[p][n.g];const stem=f.slice(0,-1),last=f.slice(-1);
   return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),`Это ${stem}_ ${n.w}${qMark(p)} (${p})`],a:[last],ns:1,why:Y(`${n.w} — «${GN[n.g]}»: ${f}.`,`${n.w} — «${GN[n.g]}»: ${f}.`,`${n.w} is «${GN[n.g]}»: ${f}.`)}}
  const x=w0||pk(Object.keys(VB));const i=pk(VB[x]);const wd=WORDS.findIndex(w=>P(w)===x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:wd,why:Y(ac(STW.find(s=>s[0]===x)[1])+".")}};
 B.stress=(x)=>{const row=x?STW.find(s=>s[0]===x):pk(STW);x=row[0];const at=row[1].indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 // --- впишите слово: форма по слову в скобках или слово из словаря по переводу
 B.typ=()=>{
  if(pk([0,1,1])){const p=pk(PERS);const n=pk(NSING);const f=POS[p][n.g];
   return {t:"type",q:[I("Rus tilida yozing:","Write it in Russian:","Напишите по-русски:"),`Это ___ ${n.w}${qMark(p)} (${p})`],a:[f],ns:1,why:Y(`${n.w} — «${GN[n.g]}»: ${f}.`,`${n.w} — «${GN[n.g]}»: ${f}.`,`${n.w} is «${GN[n.g]}»: ${f}.`)}}
  const x=pk(TYPEW);return {t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac((STW.find(s=>s[0]===x)||[x,x])[1])+".")}};
 // --- сортировка по слову «мой / моя / моё / мои»
 B.sort=()=>{const pool=sh(NO);const items=[];const used=new Set();
  [0,1,2,3].forEach(g=>{const n=pool.find(x=>x.g===g&&!used.has(x.w));used.add(n.w);items.push([n.w,g])});
  const extra=pool.find(x=>!used.has(x.w));items.push([extra.w,extra.g]);
  return {t:"sort",q:[I("Har bir soʻzga mos shaklni tanlang: мой, моя, моё yoki мои.","Choose the right form for each word: мой, моя, моё or мои.","Выберите форму к каждому слову: мой, моя, моё или мои.")],items:sh(items),cats:["мой","моя","моё","мои"],why:Y("мой — «он»; моя — «она»; моё — «оно»; мои — «они».","мой — «он»; моя — «она»; моё — «оно»; мои — «они».","мой — «он»; моя — «она»; моё — «оно»; мои — «они».")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(33);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["form","Мой, моя, моё, мои","Мой, моя, моё, мои","Мой, моя, моё, мои"],["who","Я — мой, ты — твой","Men — mening, sen — sening","I — my, you — your"],["sort","Он, она, оно, они","Он, она, оно, они","Он, она, оно, они"],["owner","Его, её, их","Его, её, их","Его, её, их"],["reply","Диалог: мой или твой?","Dialog: мой yoki твой?","Dialogue: мой or твой?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",typeof q.a==="string"||Array.isArray(q.a)?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (12)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. мой, моя, моё, мои: 14 заданий, владельцы чередуются
 addN("form",14,k=>BT_.form(null,PERS[k%4]));
 // 3. кто — чей: 14 заданий, каждое местоимение дважды
 addN("who",14,k=>BT_.who(ALLP[k%7]));
 // 4. сортировка по роду (12)
 addN("sort",12,()=>BT_.sort());
 // 5. его, её, их: 14 заданий
 addN("owner",14,k=>BT_.owner(null,OW[k%OW.length]));
 // 6. диалог (14): 8 «ты → я», 6 «вы → мы»
 addN("reply",14,k=>BT_.reply(null,k%7<4?0:1));
 // 7. порядок слов (13)
 addN("ord",13,k=>BT_.ord(k));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STW).slice(0,7).forEach(r=>out.push(Object.assign({g:"let"},BT_.stress(r[0]))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.form(null,"я"),()=>B.form(null,"ты"),()=>B.form(null,"мы"),()=>B.form(null,"вы"),()=>B.form(),()=>B.who(),()=>B.who(),()=>B.owner(),()=>B.owner(),()=>B.reply(null,0),()=>B.reply(null,1)].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,5])));
 add(()=>B.ord(rnd([0,2,3,4,6])));
 add(()=>B.blank());
 add(()=>B.stress());
 add(()=>B.typ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Это моя семья. Мой папа — врач. Моя мама — учительница. Она работает в школе. Это моя сестра Мария. Она студентка. Её муж — инженер. Мария и её муж здесь. Вот их дом. А это наш двор. Там мои друзья. Они играют.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Его папа — врач.",0,Y("В тексте: «Мой папа — врач». Ахмад говорит о папе.","Matnda: «Мой папа — врач». Ahmad oʻz otasi haqida gapiradi.","In the text: «Мой папа — врач». Ahmad speaks about his dad."));
 tf("Его мама работает в школе.",0,Y("В тексте: «Моя мама — учительница. Она работает в школе».","Matnda: «Моя мама — учительница. Она работает в школе».","In the text: «Моя мама — учительница. Она работает в школе»."));
 tf("Мария — его мама.",1,Y("В тексте: «Это моя сестра Мария». Мария — его сестра.","Matnda: «Это моя сестра Мария». Mariya — uning singlisi (opasi).","In the text: «Это моя сестра Мария». Мария is his sister."));
 tf("Её муж — инженер.",0,Y("В тексте: «Её муж — инженер».","Matnda: «Её муж — инженер».","In the text: «Её муж — инженер»."));
 tf("Его друзья читают.",1,Y("В тексте: «Там мои друзья. Они играют». Они не читают.","Matnda: «Там мои друзья. Они играют». Ular oʻqimayapti.","In the text: «Там мои друзья. Они играют». They are not reading."));
 tf("Её муж — врач.",1,Y("В тексте: «Её муж — инженер». Врач — папа Ахмада.","Matnda: «Её муж — инженер». Shifokor — Ahmadning otasi.","In the text: «Её муж — инженер». The doctor is Ahmad's dad."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто врач?"],["Его папа","Его мама","Его сестра"],0,Y("«Мой папа — врач»: это его папа.","«Мой папа — врач»: bu uning otasi.","«Мой папа — врач»: it is his dad."));
 c(["Кто учительница?"],["Его сестра","Его мама","Его папа"],1,Y("«Моя мама — учительница»: это его мама.","«Моя мама — учительница»: bu uning onasi.","«Моя мама — учительница»: it is his mum."));
 c(["Кто студентка?"],["Его мама","Его сестра","Его папа"],1,Y("«Это моя сестра Мария. Она студентка»: студентка — его сестра.","«Это моя сестра Мария. Она студентка»: talaba qiz — uning singlisi (opasi).","«Это моя сестра Мария. Она студентка»: the student is his sister."));
 c(["Кто инженер?"],["Его папа","Её муж","Его друг"],1,Y("«Её муж — инженер»: инженер — её муж.","«Её муж — инженер»: muhandis — uning eri.","«Её муж — инженер»: the engineer is her husband."));
 c(["Где работает его мама?"],["в школе","в парке","в городе"],0,Y("«Она работает в школе».","«Она работает в школе».","«Она работает в школе»."));
 c(["Вот их дом. Кто «они»?"],["Мария и её муж","мама и папа","Ахмад и друзья"],0,Y("«Мария и её муж здесь. Вот их дом»: «их» — Мария и её муж.","«Мария и её муж здесь. Вот их дом»: «их» — Mariya va uning eri.","«Мария и её муж здесь. Вот их дом»: «их» means Мария and her husband."));
 c(["Кто там?"],["Его друзья","Его родители","Её муж"],0,Y("«Там мои друзья»: там его друзья.","«Там мои друзья»: u yerda uning doʻstlari.","«Там мои друзья»: his friends are there."));
 c(["Что делают друзья?"],["играют","читают","работают"],0,Y("«Они играют».","«Они играют».","«Они играют»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,NO,OW,STW,VB,buildTRKI,resolve,POS}
};
});

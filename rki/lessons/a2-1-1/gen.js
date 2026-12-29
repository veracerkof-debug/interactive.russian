/* Генераторы урока A2-1.1 «Не было, не будет» (модуль A2-1): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Формула урока: «Нет, не было, не будет → родительный: нет книги, не было книги, не будет книги.»
   Варианты — только настоящие слова: верная форма (родительный ед. ч.), именительный ед. ч. и другая настоящая форма (именительный мн. ч. или винительный ед. ч.); родительный мн. («нет столов») в варианты не берётся.
   В выбор формы не берутся: слова с совпадением именительного мн. и родительного ед. (окна, письма, учителя, коллеги, мамы), слова без мн. ч. и совпадающие в именительном и винительном (хлеб, сахар, чай, кофе, тетрадь) — они только в заданиях на ввод.
   Не берутся: родственники с именами героев («У Алишера нет сестры» — у него есть сестра Нодира), Мария и Кейт в родительном («у Марии» — новая форма, «у Кейт» не склоняется).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки в словах ставит движок по словарю урока (LESSON.stress); в изолированных вопросах на ударение — явные знаки. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INT=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// время: слово времени и отрицание (сегодня не берётся: оно подходит ко всем трём)
const TM=[
 {k:0,neg:"нет",w:["Сейчас"]},
 {k:1,neg:"не было",w:["Вчера","Неделю назад"]},
 {k:2,neg:"не будет",w:["Завтра","Через неделю"]}
];
// существительные: s — им. ед., g — род. ед., n — им. мн. (для выбора), a — вин. ед. (ж. р.), loc — где / у кого; ty:1 — только ввод; pers:1 — человек
// choice:[им. ед., род. ед., третья форма]
const R=[
 // вещи, м. р.
 {s:"стол",g:"стола",n:"столы",loc:["в офисе","в магазине"],c:1},
 {s:"урок",g:"урока",n:"уроки",loc:["у меня","у Нодиры","у Алишера"],c:1},
 {s:"билет",g:"билета",n:"билеты",loc:["у меня","у Ахмада"],c:1},
 {s:"ключ",g:"ключа",n:"ключи",loc:["у меня","в офисе"],c:1},
 {s:"вопрос",g:"вопроса",n:"вопросы",loc:["у меня","у Ахмада"],c:1},
 {s:"телефон",g:"телефона",n:"телефоны",loc:["у меня","у Ахмада","у Нодиры"],c:1},
 // вещи, ж. р.
 {s:"книга",g:"книги",a:"книгу",loc:["в магазине","у меня","у Нодиры"],c:1},
 {s:"ручка",g:"ручки",a:"ручку",loc:["в магазине","у меня","в офисе"],c:1},
 {s:"работа",g:"работы",a:"работу",loc:["у меня","у Ахмада"],c:1},
 {s:"вода",g:"воды",a:"воду",loc:["в магазине","дома","в офисе"],c:1},
 // только ввод
 {s:"хлеб",g:"хлеба",loc:["в магазине","дома"],ty:1},
 {s:"сахар",g:"сахара",loc:["в магазине","дома"],ty:1},
 {s:"чай",g:"чая",loc:["в магазине","в офисе","дома"],ty:1},
 {s:"молоко",g:"молока",loc:["в магазине","дома"],ty:1},
 {s:"окно",g:"окна",loc:["в офисе"],ty:1},
 {s:"письмо",g:"письма",loc:["у меня","у Нодиры"],ty:1},
 {s:"тетрадь",g:"тетради",loc:["у меня","у Алишера"],ty:1},
 // исключения и неизменяемые
 {s:"время",g:"времени",loc:["у меня","у Ахмада","у Нодиры","у Алишера"],ty:1,ex:1},
 {s:"деньги",g:"денег",loc:["у меня","у Ахмада","у Нодиры"],ty:1,ex:1},
 {s:"мать",g:"матери",loc:["дома"],ty:1,ex:1,pers:1},
 {s:"кофе",g:"кофе",loc:["в офисе","в магазине","дома"],ty:1,ex:1},
 {s:"метро",g:"метро",loc:["в городе"],ty:1,ex:1},
 {s:"такси",g:"такси",loc:["здесь"],ty:1,ex:1},
 // люди
 {s:"секретарь",g:"секретаря",n:"секретари",loc:["в офисе"],c:1,pers:1},
 {s:"ученик",g:"ученика",n:"ученики",loc:["на уроке"],c:1,pers:1},
 {s:"студент",g:"студента",n:"студенты",loc:["на уроке"],c:1,pers:1},
 {s:"врач",g:"врача",n:"врачи",loc:["в офисе"],c:1,pers:1},
 {s:"учитель",g:"учителя",loc:["на уроке"],ty:1,pers:1},
 {s:"коллега",g:"коллеги",loc:["в офисе"],ty:1,pers:1},
 {s:"Алишер",g:"Алишера",loc:["на уроке"],ty:1,pers:1},
 {s:"Ахмад",g:"Ахмада",loc:["на уроке"],ty:1,pers:1},
 {s:"Нодира",g:"Нодиры",loc:["на уроке"],ty:1,pers:1}
];
const isPl=r=>!/^(у меня|у Нодиры|у Алишера|у Ахмада)$/.test(r);  // место, а не «у кого»
const CH=R.filter(r=>r.c);                       // для выбора формы
const BEL=R.filter(r=>!r.pers);                  // вещи
const PERS=R.filter(r=>r.pers&&r.loc.some(isPl)&&r.s!=="мать");   // люди для «Кого?»
const THINGS_PL=R.filter(r=>!r.pers&&r.loc.some(isPl));            // вещи для «Чего?»
const OWN=R.filter(r=>!r.pers&&r.loc.some(l=>l==="у меня"));       // вещи «у меня» (для у меня / у тебя …)
const PRON=[["я","меня","мне","я"],["ты","тебя","тебе","ты"],["он","него","ему","он"],["она","неё","ей","она"],["мы","нас","нам","мы"],["вы","вас","вам","вы"],["они","них","им","они"]];
const STRS=["биле'та","са'хара","ключа'","стола'","секретаря'","врача'","неде'ли","ма'тери","вре'мени","студе'нта","сестры'","кни'ги","уро'ка","рабо'ты","ча'я","молока'","де'нег","ру'чки","телефо'на","отве'та"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const tm=()=>pk(TM);
 const tw=t=>pk(t.w);
 const whyG=(r)=>Y(`После «нет, не было, не будет» — родительный: ${r.s} → ${r.g}.`,`«Нет, не было, не будет» dan keyin — родительный: ${r.s} → ${r.g}.`,`After «нет, не было, не будет» — the genitive: ${r.s} → ${r.g}.`);
 // предложение: время + где / у кого + отрицание + пропуск или слово
 const frame=(r,t,loc)=>({t,w:tw(t),loc:loc||pk(r.loc)});
 const B={};
 // --- нет / не было / не будет по времени
 B.tm=()=>{const r=pk(R.filter(x=>!x.ex||x.s==="время"||x.s==="деньги"||x.s==="кофе"));const t=tm();const f=frame(r,t);const m=mk(["нет","не было","не будет"],t.neg);
  return {t:"choice",q:[INT,`${f.w} ${f.loc} … ${r.g}.`],o:m.o,a:m.a,why:Y(`«${f.w}» → «${t.neg}»: ${f.w} ${f.loc} ${t.neg} ${r.g}.`,`«${f.w}» → «${t.neg}»: ${f.w} ${f.loc} ${t.neg} ${r.g}.`,`«${f.w}» → «${t.neg}»: ${f.w} ${f.loc} ${t.neg} ${r.g}.`)}};
 // --- выбор формы (3 варианта): им. ед., род. ед., вторая форма
 B.fm=()=>{const r=pk(CH);const t=tm();const f=frame(r,t);const x=r.n||r.a;const m=mk([r.g,r.s,x],r.g);
  return {t:"choice",q:[INF,`${f.w} ${f.loc} ${t.neg} … (${r.s})`],o:m.o,a:m.a,why:whyG(r)}};
 // --- «не было» — одна форма
 B.wb=()=>{const r=pk(R.filter(x=>!x.ex||x.s!=="деньги"));const t=TM[1];const f=frame(r,t);const m=mk(["не было","не был","не была"],"не было");
  return {t:"choice",q:[INT,`${f.w} ${f.loc} … ${r.g}.`],o:m.o,a:m.a,why:Y(`«Не было» не меняется: ${f.w} ${f.loc} не было ${r.g}.`,`«Не было» oʻzgarmaydi: ${f.w} ${f.loc} не было ${r.g}.`,`«Не было» never changes: ${f.w} ${f.loc} не было ${r.g}.`)}};
 // --- у меня, у тебя, у него …
 B.pr=()=>{const r=pk(OWN.filter(x=>x.s!=="урок"||true));const t=tm();const p=pk(PRON);const w=tw(t);const oth=pk(PRON.filter(x=>x[1]!==p[1]));const m=mk([p[1],p[3],oth[1]],p[1]);
  return {t:"choice",q:[INT,`${w} у … ${t.neg} ${r.g}. (${p[0]})`],o:m.o,a:m.a,why:Y(`После «у» — родительный: ${p[0]} → у ${p[1]}.`,`«У» dan keyin — родительный: ${p[0]} → у ${p[1]}.`,`After «у» — the genitive: ${p[0]} → у ${p[1]}.`)}};
 // --- вопрос: чего? кого?
 B.qs=()=>{const pers=pk([0,1]);const r=pers?pk(PERS):pk(THINGS_PL);const loc=pk(r.loc.filter(isPl));const t=tm();const w=tw(t).toLowerCase();
  const right=pers?"Кого":"Чего";const m=mk(pers?["Кого","Чего","Кто"]:["Чего","Кого","Что"],right);
  return {t:"choice",q:[INQ,`— … ${t.neg} ${loc}? — ${cap(r.g)}.`],o:m.o,a:m.a,why:pers?Y(`${cap(r.g)} — человек: «Кого …?»`,`${cap(r.g)} — odam: «Кого …?»`,`${cap(r.g)} is a person: «Кого …?»`):Y(`${cap(r.g)} — вещь: «Чего …?»`,`${cap(r.g)} — narsa: «Чего …?»`,`${cap(r.g)} is a thing: «Чего …?»`)}};
 // --- впиши слово (ввод): в скобках — именительный падеж
 B.vf=()=>{const r=pk(R);const t=tm();const f=frame(r,t);
  return {t:"type",q:[INV,`${f.w} ${f.loc} ${t.neg} … (${r.s})`],a:[r.g],why:whyG(r)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1]);
  if(k===0){const r=pk(R);const t=tm();const f=frame(r,t);const T=f.w,L=f.loc;
   return {t:"order",q:INO,w:[T,L,t.neg,r.g],a:[`${T} ${L} ${t.neg} ${r.g}`,`${cap(L)} ${T.toLowerCase()} ${t.neg} ${r.g}`],end:".",why:Y("Порядок: когда + где / у кого + нет, не было, не будет + родительный.","Tartib: qachon + qayerda / kimda + нет, не было, не будет + родительный.","Order: when + where / who has + нет, не было, не будет + the genitive.")}}
  const pers=pk([0,1]);const r=pers?pk(PERS):pk(THINGS_PL);const t=tm();const T=tw(t);const q=pers?"Кого":"Чего";
  return {t:"order",q:INO,w:[q,t.neg,T.toLowerCase()],a:[`${q} ${t.neg} ${T.toLowerCase()}`,`${q} ${T.toLowerCase()} ${t.neg}`],end:"?",why:Y("Вопрос: чего / кого + нет, не было, не будет + когда.","Savol: чего / кого + нет, не было, не будет + qachon.","A question: чего / кого + нет, не было, не будет + when.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(211);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова\u0301 и перевод","Soʻzlar va tarjima","Words and translation"],["tm","Нет, не было, не будет","Нет, не было, не будет","Нет, не было, не будет"],["fm","Форма слова","Soʻz shakli","The form of the word"],["wb","Не было — одна форма","Не было — bir shakl","Не было — one form"],["pr","У меня, у тебя, у него","У меня, у тебя, у него","У меня, у тебя, у него"],["qs","Чего? Кого?","Чего? Кого?","Чего? Кого?"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("tm",14,()=>BT_.tm());
 addN("fm",14,()=>BT_.fm());
 addN("wb",14,()=>BT_.wb());
 addN("pr",14,()=>BT_.pr());
 addN("qs",14,()=>BT_.qs());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord(k%2));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.tm(),()=>B.tm(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.wb(),()=>B.pr(),()=>B.pr(),()=>B.qs(),()=>B.qs(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.ord(0),()=>B.ord(1),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Вчера у меня не было времени. Сегодня время есть, но денег нет. Вчера в магазине не было хлеба. Сегодня в магазине тоже нет хлеба. Сахар в магазине есть. Завтра у меня не будет урока. Завтра у меня будет время. Завтра я иду в магазин. Я хочу купить хлеб.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ахмад студент.",0,"В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент».");
 tf("Сегодня у Ахмада нет времени.",1,"В тексте: «Сегодня время есть».","Matnda: «Сегодня время есть».","In the text: «Сегодня время есть».");
 tf("Сегодня в магазине нет хлеба.",0,"В тексте: «Сегодня в магазине тоже нет хлеба».","Matnda: «Сегодня в магазине тоже нет хлеба».","In the text: «Сегодня в магазине тоже нет хлеба».");
 tf("Вчера в магазине был хлеб.",1,"В тексте: «Вчера в магазине не было хлеба».","Matnda: «Вчера в магазине не было хлеба».","In the text: «Вчера в магазине не было хлеба».");
 tf("Завтра у Ахмада будет урок.",1,"В тексте: «Завтра у меня не будет урока».","Matnda: «Завтра у меня не будет урока».","In the text: «Завтра у меня не будет урока».");
 tf("Сегодня у Ахмада нет денег.",0,"В тексте: «Сегодня время есть, но денег нет».","Matnda: «Сегодня время есть, но денег нет».","In the text: «Сегодня время есть, но денег нет».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Ахмад?",["Студент.","Учитель.","Врач."],0,"В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент».");
 c("Чего не было у Ахмада вчера?",["Книги.","Сахара.","Времени."],2,"В тексте: «Вчера у меня не было времени».","Matnda: «Вчера у меня не было времени».","In the text: «Вчера у меня не было времени».");
 c("Чего нет сегодня в магазине?",["Чая.","Хлеба.","Сахара."],1,"В тексте: «Сегодня в магазине тоже нет хлеба».","Matnda: «Сегодня в магазине тоже нет хлеба».","In the text: «Сегодня в магазине тоже нет хлеба».");
 c("Когда в магазине не было хлеба?",["Завтра.","Вчера.","Послезавтра."],1,"В тексте: «Вчера в магазине не было хлеба».","Matnda: «Вчера в магазине не было хлеба».","In the text: «Вчера в магазине не было хлеба».");
 c("Чего не будет у Ахмада завтра?",["Времени.","Книги.","Урока."],2,"В тексте: «Завтра у меня не будет урока».","Matnda: «Завтра у меня не будет урока».","In the text: «Завтра у меня не будет урока».");
 c("Что будет у Ахмада завтра?",["Урок.","Время.","Сахар."],1,"В тексте: «Завтра у меня будет время».","Matnda: «Завтра у меня будет время».","In the text: «Завтра у меня будет время».");
 c("Куда Ахмад идёт завтра?",["В университет.","В магазин.","В офис."],1,"В тексте: «Завтра я иду в магазин».","Matnda: «Завтра я иду в магазин».","In the text: «Завтра я иду в магазин».");
 c("Что Ахмад хочет купить?",["Чай.","Сахар.","Хлеб."],2,"В тексте: «Я хочу купить хлеб».","Matnda: «Я хочу купить хлеб».","In the text: «Я хочу купить хлеб».");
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
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,R,TM,PRON,STRS,CH,PERS,THINGS_PL,OWN}
};
});

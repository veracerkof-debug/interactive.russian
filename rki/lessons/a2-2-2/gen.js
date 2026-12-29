/* Генераторы урока A2-2.2 «2–4 и 5+» (модуль A2-2 «Сколько?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Верная форма определяется числом: 1, 21, 31 … → начальная форма; 2, 3, 4, 22 … → «-а»; 0, 5–9, 11–14 → «-ов», «-ей»;
   неверные варианты — две другие формы того же слова (из той же группы). Глагол — только настоящее время 3 лица ед. ч. («читает», «стоит»): согласование с родом не нужно.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INE=IN("Найди'те оши'бку.","Xatoni toping: xato gapni tanlang.","Find the mistake: choose the sentence with a mistake.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// слова: [начальная форма, 2–4, 5+]
const FM={
 "час":["час","часа","часов"],"минута":["минута","минуты","минут"],"рубль":["рубль","рубля","рублей"],
 "доллар":["доллар","доллара","долларов"],"евро":["евро","евро","евро"],"билет":["билет","билета","билетов"],
 "урок":["урок","урока","уроков"],"стол":["стол","стола","столов"],
 "тысяча":["тысяча","тысячи","тысяч"],"миллион":["миллион","миллиона","миллионов"]
};
// «евро» не меняется: в заданиях «выберите слово» не берётся (неслов в вариантах нет); только «верное предложение» с формами других валют
const grp=n=>{const m=n%100,k=n%10;if(m>=11&&m<=14)return 2;if(k===1)return 0;if(k>=2&&k<=4)return 1;return 2};
const right=(k,n)=>k==="евро"?"евро":FM[k][grp(n)];
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const HRS_SHORT=range(1,6),HRS_WORK=range(1,12),HRS_LONG=[1,2,3,4,5,6,7,8,10,11,12,13,14,21,22,23,24];
const MIN_WAIT=[1,2,3,4,5,10,11,12,13,14,15,20,21,22,23,24,25,30,31,32,45],MIN_LESSON=[35,40,41,42,45,60,90];
const PRICE=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,20,21,22,23,25,30,31,32,50,51,100,101,102,111,112,200,300,500];
const PRICE_D=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,20,21,22,25,50,100];
const PRICE_E=[1,2,3,4,5,6,8,10,11,12,21,22,25,100];
const TICK=[...range(1,14),21,22,23,24,25,31,32],LESS=range(1,8),LESS6=range(1,6);
const TABLES=[1,2,3,4,5,6,8,10,11,12,13,14,15,20,21,22,24,25,30];
const THOUS=[...range(1,15),20,21,22,23,24,25,30,31,32,100,101,102],MILL=[1,2,3,4,5,6,10,11,12,21,22,25];
const GOODS=["хлеб","сыр","чай","торт","сок","кофе","билет"];
// контексты: k — слово, pre — начало предложения, post — конец (после «…»), pool — допустимые числа
const CT=[
 {k:"час",pre:"Нодира читает",pool:HRS_SHORT},{k:"час",pre:"Анна рисует",pool:HRS_SHORT},{k:"час",pre:"Алишер играет в футбол",pool:range(1,5)},
 {k:"час",pre:"Кейт работает",pool:HRS_WORK},{k:"час",pre:"Ержан работает",pool:HRS_WORK},{k:"час",pre:"Поезд едет",pool:HRS_LONG},
 {k:"минута",pre:"Ахмад ждёт",pool:MIN_WAIT},{k:"минута",pre:"Кейт ждёт",pool:MIN_WAIT},{k:"минута",pre:"Урок —",pool:MIN_LESSON},
 ...GOODS.map(g=>({k:"рубль",pre:`${cap(g)} стоит`,pool:PRICE})),
 ...["чай","сок","кофе","билет","торт"].map(g=>({k:"доллар",pre:`${cap(g)} стоит`,pool:PRICE_D})),
 ...["суп","чай","сок","торт"].map(g=>({k:"евро",pre:`${cap(g)} стоит`,pool:PRICE_E})),
 {k:"билет",pre:"Дайте, пожалуйста,",pool:TICK},
 {k:"урок",pre:"Сегодня у меня",pool:LESS},{k:"урок",pre:"Сегодня у Алишера",pool:LESS6},{k:"урок",pre:"Сегодня у Кейт",pool:LESS6},
 {k:"стол",pre:"В классе",pool:TABLES},{k:"стол",pre:"В кафе",pool:TABLES}
];
// тысячи и миллионы: после них всегда «рублей»
const CTT=[
 ...["Билет","Чай","Торт","Сыр"].map(g=>({k:"тысяча",pre:`${g} стоит`,post:" рублей",pool:THOUS})),
 {k:"тысяча",pre:"Это",post:" рублей",pool:THOUS},
 {k:"миллион",pre:"Дом стоит",post:" рублей",pool:MILL},{k:"миллион",pre:"Это",post:" рублей",pool:MILL}
];
const CTV=CT.filter(c=>["час","рубль","минута","билет","урок","стол"].includes(c.k));   // для ввода с клавиатуры: меньше букв
const sent=(c,n,f)=>`${c.pre} ${n} ${f}${c.post||""}.`;
const gap=(c,n)=>`${c.pre} ${n} …${c.post||""}.`;
const WHY=(k,n,f)=>{const g=grp(n);
 const r=g===0?"оканчивается на 1 (не 11) → начальная форма":g===1?"оканчивается на 2, 3, 4 (не 12–14) → форма «2–4»":"5–9, 0 или 11–14 → форма «5+»";
 const u=g===0?"1 (11 emas) bilan tugaydi → asosiy shakl":g===1?"2, 3, 4 (12–14 emas) bilan tugaydi → «2–4» shakli":"5–9, 0 yoki 11–14 → «5+» shakli";
 const e=g===0?"ends in 1 (not 11) → the basic form":g===1?"ends in 2, 3, 4 (not 12–14) → the «2–4» form":"5–9, 0 or 11–14 → the «5+» form";
 const t=k==="евро"?[" «Евро» не меняется."," «Евро» oʻzgarmaydi."," «Евро» does not change."]:["","",""];
 return Y(`${n} → ${f}: ${r}.${t[0]}`,`${n} → ${f}: ${u}.${t[1]}`,`${n} → ${f}: ${e}.${t[2]}`)};
const STRS=["ты'сяча","миллио'н","до'ллар","е'вро","две'сти","три'ста","пятьсо'т","биле'т","мину'та","одна'","рубле'й","часо'в"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pick=(arr)=>{const c=pk(arr);return {c,n:pk(c.pool)}};
 const pickN=()=>{let r;do{r=pick(CT)}while(r.c.k==="евро");return r};
 // --- выберите слово
 B.fm=()=>{const {c,n}=pickN();const f=right(c.k,n);const m=mk(FM[c.k],f);
  return {t:"choice",q:[INW,gap(c,n)],o:m.o,a:m.a,why:WHY(c.k,n,f)}};
 // --- верное предложение из трёх
 B.sn=()=>{const {c,n}=pick(CT);const f=right(c.k,n);const wg=[0,1,2].filter(x=>x!==grp(n));const ss=c.k==="евро"?[sent(c,n,"евро"),sent(c,n,FM["рубль"][wg[0]]),sent(c,n,FM["доллар"][wg[1]])]:FM[c.k].map(x=>sent(c,n,x));const good=sent(c,n,f);const m=mk(ss,good);
  return {t:"choice",q:[INS,`${c.pre} ${n} …`],o:m.o,a:m.a,why:WHY(c.k,n,f)}};
 // --- найдите ошибку: из трёх предложений одно неверное, два верных
 B.er=()=>{const used=new Set();const parts=[];let tries=0;
  while(parts.length<3&&tries++<80){const {c,n}=pickN();const key=c.pre+"|"+n;if(used.has(key))continue;if(parts.some(p=>p.c.k===c.k&&p.c.pre===c.pre))continue;used.add(key);parts.push({c,n})}
  const bi=Math.floor(pk([0,1,2]));const bad=parts[bi];const f=right(bad.c.k,bad.n);
  const wrong=pk(FM[bad.c.k].filter(x=>x!==f));
  const ss=parts.map((p,i)=>i===bi?sent(p.c,p.n,wrong):sent(p.c,p.n,right(p.c.k,p.n)));
  const m=mk(ss,ss[bi]);
  return {t:"choice",q:[INE],o:m.o,a:m.a,why:Y(`Ошибка: «${ss[bi].replace(/\.$/,"")}». Правильно: «${sent(bad.c,bad.n,f).replace(/\.$/,"")}» (${bad.n} → ${f}).`,`Xato: «${ss[bi].replace(/\.$/,"")}». Toʻgʻrisi: «${sent(bad.c,bad.n,f).replace(/\.$/,"")}» (${bad.n} → ${f}).`,`The mistake: «${ss[bi].replace(/\.$/,"")}». Correct: «${sent(bad.c,bad.n,f).replace(/\.$/,"")}» (${bad.n} → ${f}).`)}};
 // --- тысяча и миллион
 B.tt=()=>{const {c,n}=pick(CTT);const f=right(c.k,n);const m=mk(FM[c.k],f);
  return {t:"choice",q:[INW,gap(c,n)],o:m.o,a:m.a,why:WHY(c.k,n,f)}};
 // --- вопрос о цене и ответ
 B.qa=()=>{const g=pk(GOODS);const k=pk(["рубль","рубль","доллар"]);const pool=k==="рубль"?PRICE:PRICE_D;const n=pk(pool);const f=right(k,n);const m=mk(FM[k],f);
  return {t:"choice",q:[INW,`— Сколько стоит ${g}? — ${cap(g)} стоит ${n} …`],o:m.o,a:m.a,why:WHY(k,n,f)}};
 // --- впишите слово (ввод с клавиатуры)
 B.vf=()=>{const {c,n}=pick(CTV);const f=right(c.k,n);
  return {t:"type",q:[INV,`${c.pre} ${n} …${c.post||""}. (${c.k})`],a:[f],why:WHY(c.k,n,f)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const g=pk(GOODS);const n=pk(PRICE);const f=right("рубль",n);
   return {t:"order",q:INO,w:[cap(g),"стоит",String(n),f],a:[cap(`${g} стоит ${n} ${f}`)],end:".",why:Y("Порядок: что + стоит + число + слово по формуле.","Tartib: nima + стоит + son + formula boʻyicha soʻz.","Order: what + стоит + the number + the word by the formula.")}}
  if(k===1){const n=pk(HRS_LONG);const f=right("час",n);
   return {t:"order",q:INO,w:["Поезд","едет",String(n),f],a:[cap(`поезд едет ${n} ${f}`)],end:".",why:Y("Порядок: поезд + едет + число + слово по формуле.","Tartib: поезд + едет + son + formula boʻyicha soʻz.","Order: поезд + едет + the number + the word by the formula.")}}
  if(k===2){const n=pk(LESS);const f=right("урок",n);
   return {t:"order",q:INO,w:["Сегодня","у","меня",String(n),f],a:[`У меня сегодня ${n} ${f}`,`Сегодня у меня ${n} ${f}`],end:".",why:Y("Порядок: «Сегодня у меня 4 урока» или «У меня сегодня 4 урока».","Tartib: «Сегодня у меня 4 урока» yoki «У меня сегодня 4 урока».","Order: «Сегодня у меня 4 урока» or «У меня сегодня 4 урока».")}}
  const n=pk(MIN_LESSON);const f=right("минута",n);
  return {t:"order",q:INO,w:["Урок","—",String(n),f],a:[cap(`урок — ${n} ${f}`)],end:".",why:Y("Порядок: урок — число + слово по формуле.","Tartib: урок — son + formula boʻyicha soʻz.","Order: урок — the number + the word by the formula.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const rg=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([rg,...others]);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(rg),ns:1,nr:1,
   why:Y("Правильно: "+rg+".","Toʻgʻri: "+rg+".","Correct: "+rg+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(202);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Выберите слово","Soʻzni tanlang","Choose the word"],["sn","Верное предложение","Toʻgʻri gap","The correct sentence"],["er","Найдите ошибку","Xatoni toping","Find the mistake"],["tt","Тысяча, миллион","Тысяча, миллион (ming, million)","Тысяча, миллион (thousand, million)"],["qa","Сколько стоит?","Сколько стоит? (narx)","Сколько стоит? (the price)"],["vf","Впишите слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o||""]);
// вариант перевода без примера: скобки подсказывают ответ (в них стоят русские слова)
const tg=w=>tl(w).replace(/\s*\([^)]*\)/g,"");
const TRW=WORDS;
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*6){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("er",14,()=>BT_.er());
 addN("tt",14,()=>BT_.tt());
 addN("qa",14,()=>BT_.qa());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord([0,1,2,3][k%4]));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.er(),()=>B.er(),()=>B.tt(),()=>B.tt(),()=>B.qa(),()=>B.qa(),()=>B.vf(),()=>B.vf(),()=>B.ord(rnd([0,1,2])),()=>B.ord(3),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Кейт. Мне 24 года. Я учительница и живу в Ташкенте. Сегодня у меня 4 урока. Один урок — 45 минут. В школе я работаю 6 часов. Потом я гуляю в парке 2 часа. Вечером я читаю 1 час и пью чай.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Кейт гуляет в парке 2 часа.",0,"В тексте: «Потом я гуляю в парке 2 часа».","Matnda: «Потом я гуляю в парке 2 часа».","In the text: «Потом я гуляю в парке 2 часа».");
 tf("Сегодня у Кейт 5 уроков.",1,"В тексте: «Сегодня у меня 4 урока».","Matnda: «Сегодня у меня 4 урока».","In the text: «Сегодня у меня 4 урока».");
 tf("Кейт работает 2 часа.",1,"В тексте: «В школе я работаю 6 часов».","Matnda: «В школе я работаю 6 часов».","In the text: «В школе я работаю 6 часов».");
 tf("Один урок — 45 минут.",0,"В тексте: «Один урок — 45 минут».","Matnda: «Один урок — 45 минут».","In the text: «Один урок — 45 минут».");
 tf("Кейт читает 2 часа.",1,"В тексте: «Вечером я читаю 1 час».","Matnda: «Вечером я читаю 1 час».","In the text: «Вечером я читаю 1 час».");
 tf("Кейт пьёт чай вечером.",0,"В тексте: «Вечером я читаю 1 час и пью чай».","Matnda: «Вечером я читаю 1 час и пью чай».","In the text: «Вечером я читаю 1 час и пью чай».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Кейт?",["Студентка.","Учительница.","Врач."],1,"В тексте: «Я учительница».","Matnda: «Я учительница».","In the text: «Я учительница».");
 c("Где живёт Кейт?",["В Самарканде.","В Москве.","В Ташкенте."],2,"В тексте: «живу в Ташкенте».","Matnda: «живу в Ташкенте».","In the text: «живу в Ташкенте».");
 c("Сколько лет Кейт?",["24 года.","25 лет.","14 лет."],0,"В тексте: «Мне 24 года».","Matnda: «Мне 24 года».","In the text: «Мне 24 года».");
 c("Что Кейт делает 6 часов?",["Читает.","Работает.","Гуляет."],1,"В тексте: «В школе я работаю 6 часов».","Matnda: «В школе я работаю 6 часов».","In the text: «В школе я работаю 6 часов».");
 c("Что Кейт делает 2 часа?",["Работает в школе.","Читает.","Гуляет в парке."],2,"В тексте: «Потом я гуляю в парке 2 часа».","Matnda: «Потом я гуляю в парке 2 часа».","In the text: «Потом я гуляю в парке 2 часа».");
 c("Что Кейт делает вечером?",["Читает и пьёт чай.","Играет в футбол.","Работает в школе."],0,"В тексте: «Вечером я читаю 1 час и пью чай».","Matnda: «Вечером я читаю 1 час и пью чай».","In the text: «Вечером я читаю 1 час и пью чай».");
 c("Когда Кейт читает?",["Утром.","Вечером.","Днём."],1,"В тексте: «Вечером я читаю 1 час».","Matnda: «Вечером я читаю 1 час».","In the text: «Вечером я читаю 1 час».");
 c("Один урок — …",["25 минут.","45 минут.","90 минут."],1,"В тексте: «Один урок — 45 минут».","Matnda: «Один урок — 45 минут».","In the text: «Один урок — 45 минут».");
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
 debug:{bank,buildTRKI,resolve,CT,CTT,FM,grp,right,STRS}
};
});

/* Генераторы урока A1-4.2: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — формы, которых в русском языке для этого слова нет.
   Ответ по ударению не выдаётся: во всех заданиях с выбором формы стоит ns:1 (знаки ударения не ставятся ни в вопросе, ни в вариантах). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl,nat}=E;
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// слово: b — начальная форма, f — форма «где?», p — предлог, g — группа (a: -й, -ь; b: -у; c: города; d: не меняются), x — неверные формы, s — подлежащие
const NAMES=[["Анна","она"],["Ахмад","он"],["Нодира","она"],["Алишер","он"],["Мария","она"],["Кейт","она"]];
const GEN=["Я","Мы","Он","Она","Мой брат","Моя сестра","Мой друг","Моя подруга","Папа","Мама"];
const GENW=["Он","Она","Мой друг","Моя подруга","Папа","Мама"];
const GENN=[["Мой друг","он"],["Моя подруга","она"],["Мой брат","он"],["Моя сестра","она"]];
const PEOPLE=["Анна","Ахмад","Нодира","Алишер","Мария","Кейт","Я","Мы","Он","Она","Мой брат","Моя сестра","Мой друг","Моя подруга","Папа","Мама"];
/* канон: Нодира, Алишер, Ахмад живут в Самарканде (метро там нет) — с «метро» и «трамвай» только ташкентские герои и безымянные люди */
const PT=["Анна","Мария","Кейт","Я","Мы","Он","Она","Мой брат","Моя сестра","Мой друг","Моя подруга","Папа","Мама"];
const THINGS=[["Книга","она"],["Ключ","он"],["Тетрадь","она"],["Телефон","он"],["Ручка","она"]];
const THN=THINGS.map(x=>x[0]);
const W={
 музей:{b:"музей",f:"музее",p:"в",g:"a",k:"p",x:["музею","музей"],s:GENW,v:["работает"],st:"музе'е"},
 трамвай:{b:"трамвай",f:"трамвае",p:"в",g:"a",k:"p",x:["трамваю","трамвай"],s:PT,v:["читает"],st:"трамва'е"},
 словарь:{b:"словарь",f:"словаре",p:"в",g:"a",k:"w",x:["словару","словарь"],s:["Слово","Это слово","Моё слово"],v:[],st:"словаре'"},
 Китай:{b:"Китай",f:"Китае",p:"в",g:"a",k:"p",x:["Китаю","Китай"],s:["Мой друг","Моя подруга","Мой брат","Моя сестра","Папа","Мама"],v:["работает"],st:"Кита'е"},
 лес:{b:"лес",f:"лесу",p:"в",g:"b",k:"p",x:["лесе","лес"],s:PEOPLE,v:["гуляет"],st:"лесу'"},
 шкаф:{b:"шкаф",f:"шкафу",p:"в",g:"b",k:"t",x:["шкафе","шкаф"],s:THN,v:[],st:"шкафу'"},
 мост:{b:"мост",f:"мосту",p:"на",g:"b",k:"p",x:["мост","моста"],s:PEOPLE,v:["гуляет"],st:"мосту'"},
 берег:{b:"берег",f:"берегу",p:"на",g:"b",k:"p",x:["береге","берег"],s:PEOPLE,v:["гуляет"],st:"берегу'"},
 пол:{b:"пол",f:"полу",p:"на",g:"b",k:"t",x:["пол","пола"],s:THN,v:[],st:"полу'"},
 Москва:{b:"Москва",f:"Москве",p:"в",g:"c",k:"p",x:["Москва","Москвы"],s:GEN,v:["работает"],st:"Москве'"},
 Ташкент:{b:"Ташкент",f:"Ташкенте",p:"в",g:"c",k:"p",x:["Ташкенту","Ташкент"],s:GEN,v:["работает"],st:"Ташке'нте"},
 Самарканд:{b:"Самарканд",f:"Самарканде",p:"в",g:"c",k:"p",x:["Самарканду","Самарканд"],s:GEN,v:["работает"],st:"Самарка'нде"},
 Лондон:{b:"Лондон",f:"Лондоне",p:"в",g:"c",k:"p",x:["Лондону","Лондон"],s:GEN,v:["работает"],st:"Ло'ндоне"},
 Узбекистан:{b:"Узбекистан",f:"Узбекистане",p:"в",g:"c",k:"p",x:["Узбекистану","Узбекистан"],s:["Мой друг","Моя подруга","Мой брат","Моя сестра","Папа","Мама"],v:["работает"],st:"Узбекиста'не"},
 кафе:{b:"кафе",f:"кафе",p:"в",g:"d",k:"p",x:["кафее","кафу"],s:PEOPLE,v:["отдыхает"],st:"кафе'"},
 метро:{b:"метро",f:"метро",p:"в",g:"d",k:"p",x:["метре","метру"],s:PT,v:["читает"],st:"метро'"},
 кино:{b:"кино",f:"кино",p:"в",g:"d",k:"p",x:["кине","кину"],s:PEOPLE,v:[],st:"кино'"}
};
const GR=g=>Object.values(W).filter(w=>w.g===g);
// слова, которых нет в уроке, но «-е» уже знакомо (повторение в «-у или -е?»): [основа вопроса, начальная форма]
const END_E=[["музе","музей"],["трамва","трамвай"],["словар","словарь"],["Кита","Китай"],["Москв","Москва"],["Ташкент","Ташкент"],["Самарканд","Самарканд"],["Лондон","Лондон"]];
const END_U=[["лес","лес"],["шкаф","шкаф"],["мост","мост"],["берег","берег"]];
const PREP_END={музе:"в",трамва:"в",словар:"в",Кита:"в",Москв:"в",Ташкент:"в",Самарканд:"в",Лондон:"в",лес:"в",шкаф:"в",мост:"на",берег:"на"};
// пропуски букв: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"словарь":[2,4],"трамвай":[3,4],"берег":[2],"Москва":[2,3],"Ташкент":[3,4],"Лондон":[3],"шкаф":[2],"метро":[2],"Самарканд":[3,5],"Узбекистан":[3,5],"мост":[3]};
const STRESSW=Object.keys(W);
const TYPEW=["лес","шкаф","мост","берег","музей","трамвай","Москва","Ташкент","Лондон","Самарканд"];
const GWHY={
 a:["-й / -ь → -е","-й / -ь dan keyin -е","after -й / -ь comes -е"],
 b:["одно из пяти слов на -у: ударение на -у","-у bilan keladigan beshta soʻzdan biri: urgʻu -у da","one of the five words with -у: the stress is on -у"],
 c:["город или страна: обычное -е","shahar yoki davlat: oddiy -е","a city or a country: the usual -е"],
 d:["слово не меняется","soʻz oʻzgarmaydi","the word does not change"]
};
const ph=w=>w.p+" "+w.f;
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const INS_F=I("Выберите. Toʻgʻri shaklni tanlang.","Выберите. Choose the right form.","Выберите нужную форму.");
 const why=(w)=>{const g=GWHY[w.g];return Y(`${ph(w)}: ${g[0]}.`,`${ph(w)}: ${g[1]}.`,`${ph(w)}: ${g[2]}.`)};
 // --- форма «где?»: простое предложение или мини-диалог
 B.form=(w0,s0,dlg0)=>{const w=w0||pk(Object.values(W));let dlg=dlg0===undefined?false:dlg0;
  let q;
  if(dlg&&w.k==="w")dlg=false;
  if(dlg){const city=w.g==="c";const other=pk(Object.values(W).filter(x=>x!==w&&x.k===w.k&&(x.g==="c")===city));const bad=x=>["метро","трамвай","Китай"].includes(x.b);const NM=(bad(w)||bad(other))?((w.b==="Китай"||other.b==="Китай")?[["Он","он"],["Она","она"]]:NAMES.filter(x=>["Анна","Мария","Кейт"].includes(x[0]))):NAMES;const n=w.k==="t"?pk(THINGS):pk(city?GENN:NM);q=`— ${n[0]} ${ph(other)}? — Нет, ${n[1]} ${w.p} ___ (${w.b}).`}
  else{const s=s0||pk(w.s);q=`${s} ${w.p} ___ (${w.b}).`}
  const m=mk([w.f,...w.x],w.f);
  return {t:"choice",q:[INS_F,q],o:m.o,a:m.a,ns:1,why:why(w)}};
 // --- окончание: «у» или «е»
 B.end=(pair)=>{const x=pair||pk([...END_E,...END_U]);const u=END_U.some(y=>y===x);
  const m=mk(["у","е"],u?"у":"е");
  return {t:"choice",q:[I("Выберите. Qoʻshimchani tanlang.","Выберите. Choose the ending.","Выберите окончание."),`${PREP_END[x[0]]} ${x[0]}_ (${x[1]})`],o:m.o,a:m.a,ns:1,
   why:u?Y(`${PREP_END[x[0]]} ${x[0]}у: это одно из пяти слов на -у.`,`${PREP_END[x[0]]} ${x[0]}у: -у bilan keladigan beshta soʻzdan biri.`,`${PREP_END[x[0]]} ${x[0]}у: one of the five words with -у.`):Y(`${PREP_END[x[0]]} ${x[0]}е: обычное окончание -е.`,`${PREP_END[x[0]]} ${x[0]}е: oddiy qoʻshimcha -е.`,`${PREP_END[x[0]]} ${x[0]}е: the usual ending -е.`)}};
 // --- какое слово не меняется
 B.unch=()=>{const d=pk(GR("d"));const others=sh(Object.values(W).filter(w=>w.g!=="d"&&w.b.length>3)).slice(0,2);
  const m=mk([d.b,...others.map(w=>w.b)],d.b);
  return {t:"choice",q:[I("Выберите. «в» dan keyin qaysi soʻz oʻzgarmaydi?","Выберите. Which word does not change after «в»?","Выберите: какое слово не меняется после «в»?")],o:m.o,a:m.a,ns:1,
   why:Y(`«${d.b}» не меняется: в ${d.b}.`,`«${d.b}» oʻzgarmaydi: в ${d.b}.`,`«${d.b}» does not change: в ${d.b}.`)}};
 // --- порядок слов: «кто + где» и «кто + глагол + где»; допустимы все порядки, где предлог стоит перед своим словом
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(w0,verb)=>{const w=w0||pk(Object.values(W));
  if(verb&&w.v.length){const v=pk(w.v);const S=pk(w.s.filter(x=>x!=="Я"&&x!=="Мы"));const pf=ph(w);
   const A=[`${S} ${v} ${pf}`,`${S} ${pf} ${v}`,`${pf} ${S} ${v}`,`${pf} ${v} ${S}`,`${v} ${S} ${pf}`,`${v} ${pf} ${S}`];
   return ord([S,v,w.p,w.f],A,".",Y("Порядок: кто — действие — где.","Tartib: kim — harakat — qayerda.","Order: who — action — where."))}
  const s=pk(w.s);const A=[`${s} ${ph(w)}`,`${ph(w)} ${s}`];
  return ord([s,w.p,w.f],A,".",Y("Порядок: кто — где.","Tartib: kim — qayerda.","Order: who — where."))};
 // --- буквы и ударение
 B.blank=()=>{const x=pk(Object.keys(BL));const i=pk(BL[x]);
  return {t:"type",q:[I("Напишите. Harf qoʻying:","Напишите. Insert the letter:","Напишите букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,why:Y(ac(W[x]?W[x].b:x)+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=W[x];const st=w.st;const at=st.indexOf("'")-1;const f=w.f;
  const vows=[...f].map((c,i)=>[c,i]).filter(([c])=>/[аеёиоуыэюя]/i.test(c));
  const mark=i=>f.slice(0,i+1)+"́"+f.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const opts=[right,...others];
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${f}»`],o:sh(opts),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 B.typ=(w0)=>{const w=w0||W[pk(TYPEW)];const s=pk(w.s.filter(x=>x!=="Я"&&x!=="Мы"));
  return {t:"type",q:[I("Напишите. Soʻzni «qayerda?» shaklida yozing:","Напишите. Write the word in the «where?» form:","Напишите слово в форме «где?»:"),`${s} ${w.p} ___ (${w.b}).`],a:[w.f],ns:1,why:Y(ph(w)+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(42);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["a","Музей, трамвай, словарь (-й, -ь)","Музей, трамвай, словарь (-й, -ь)","Музей, трамвай, словарь (-й, -ь)"],["b","Лес, шкаф, мост (-у)","Лес, шкаф, мост (-у)","Лес, шкаф, мост (-у)"],["c","Москва, Ташкент, Лондон","Москва, Ташкент, Лондон","Москва, Ташкент, Лондон"],["d","Кафе, метро, кино","Кафе, метро, кино","Кафе, метро, кино"],["end","-у или -е?","-у yoki -е?","-у or -е?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<800){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (15)
 shT(WORDS).forEach((w,i)=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);others.splice(i%3,0,w);out.push({g:"tr",t:"tr",w,opts:others.map(v=>WORDS.indexOf(v))})});
 // 2–5. формы «где?» по группам
 const grp=(g,n)=>{const ws=GR(g);addN(g,n,i=>BT_.form(ws[i%ws.length],null,i%4===3))};
 grp("a",13);grp("b",13);grp("c",13);
 // 5. кафе, метро, кино: формы и «какое слово не меняется»
 {const ws=GR("d");addN("d",9,i=>BT_.form(ws[i%ws.length],null,i%4===3));addN("d",4,()=>BT_.unch())}
 // 6. -у или -е? (по одному на каждую пару)
 shT([...END_E,...END_U]).forEach(x=>out.push(Object.assign({g:"end"},BT_.end(x))));
 // 7. порядок слов (13)
 addN("ord",13,i=>BT_.ord(shT(Object.values(W))[0],i%3===2));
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
 const g=(k)=>rnd(GR(k));
 [()=>B.form(g("a")),()=>B.form(g("a"),null,true),()=>B.form(g("b")),()=>B.form(g("b")),()=>B.form(g("b"),null,true),()=>B.form(g("c")),()=>B.form(g("c"),null,true),()=>B.form(g("d")),
  ()=>B.end(rnd(END_U)),()=>B.end(rnd(END_E)),()=>B.unch(),()=>B.ord(rnd(Object.values(W)),false),()=>B.ord(rnd(Object.values(W).filter(w=>w.v.length)),true),()=>B.stress(),()=>B.blank(),()=>B.typ(),()=>B.typ(W[rnd(["лес","шкаф","мост","берег"])])].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Мария. Сейчас я в Ташкенте. Утром я в трамвае. Я читаю словарь. Днём я в музее. Вечером я в кафе. Мой дядя в Лондоне. Он работает в школе. Моя подруга в Москве. Она работает в больнице. Мой друг Ахмад в Самарканде. Он гуляет в парке.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Мария в Ташкенте.",0,Y("В тексте: «Сейчас я в Ташкенте».","Matnda: «Сейчас я в Ташкенте».","In the text: «Сейчас я в Ташкенте»."));
 tf("Утром Мария в музее.",1,Y("В тексте: «Утром я в трамвае». В музее она днём.","Matnda: «Утром я в трамвае». Muzeyda u kunduzi.","In the text: «Утром я в трамвае». She is in the museum in the daytime."));
 tf("Мария читает словарь.",0,Y("В тексте: «Я читаю словарь».","Matnda: «Я читаю словарь».","In the text: «Я читаю словарь»."));
 tf("Дядя в Москве.",1,Y("В тексте: «Мой дядя в Лондоне». В Москве подруга.","Matnda: «Мой дядя в Лондоне». Moskvada doʻst qiz.","In the text: «Мой дядя в Лондоне». It is the friend (f) who is in Moscow."));
 tf("Подруга работает в больнице.",0,Y("В тексте: «Она работает в больнице».","Matnda: «Она работает в больнице».","In the text: «Она работает в больнице»."));
 tf("Ахмад в Лондоне.",1,Y("В тексте: «Мой друг Ахмад в Самарканде». В Лондоне дядя.","Matnda: «Мой друг Ахмад в Самарканде». Londonda amaki.","In the text: «Мой друг Ахмад в Самарканде». It is the uncle who is in London."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Где Мария сейчас?"],["в Ташкенте","в Москве","в Лондоне"],0,Y("«Сейчас я в Ташкенте».","«Сейчас я в Ташкенте».","«Сейчас я в Ташкенте»."));
 c(["Где Мария днём?"],["в кафе","в музее","в трамвае"],1,Y("«Днём я в музее».","«Днём я в музее».","«Днём я в музее»."));
 c(["Где Мария вечером?"],["в музее","в трамвае","в кафе"],2,Y("«Вечером я в кафе».","«Вечером я в кафе».","«Вечером я в кафе»."));
 c(["Где дядя?"],["в Самарканде","в Лондоне","в Москве"],1,Y("«Мой дядя в Лондоне».","«Мой дядя в Лондоне».","«Мой дядя в Лондоне»."));
 c(["Кто в Москве?"],["дядя","Ахмад","подруга"],2,Y("«Моя подруга в Москве».","«Моя подруга в Москве».","«Моя подруга в Москве»."));
 c(["Где работает подруга?"],["в школе","в больнице","в магазине"],1,Y("«Она работает в больнице».","«Она работает в больнице».","«Она работает в больнице»."));
 c(["Где гуляет Ахмад?"],["в лесу","на мосту","в парке"],2,Y("«Он гуляет в парке».","«Он гуляет в парке».","«Он гуляет в парке»."));
 c(["Кто работает в школе?"],["дядя","Ахмад","подруга"],0,Y("«Мой дядя … Он работает в школе».","«Мой дядя … Он работает в школе».","«Мой дядя … Он работает в школе»."));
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
 debug:{bank,BL,W,buildTRKI,resolve,STRESSW,END_E,END_U}
};
});

/* Генераторы урока A1-0.6: тренажёр (режимы «Ударение», «Читаем по правилу», «Слоги», «Слова и перевод»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}.
   У каждого вопроса есть необязательное поле v — независимая проверка «этот вариант верен?» (для прогонов 1000 раз; движок его не использует). */
RKI.gen(function(E){
const {S,P,Y,plain,pl,idxW,tl,nat,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,PH=E.L.ph;
const LIB=LESSON.lib(E);
const {syls,stIdx,readWith,readOk,readAsWritten}=LIB;
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
// слова урока + слова урока 1 (повторение с ударением); без дубля
const ALLW=[...WORDS,...LESSON.rev.filter(r=>!WORDS.some(w=>P(w)===plain(r[0])))];
const PL=w=>plain(w[0]);
const find=id=>ALLW.find(w=>PL(w)===id);
const CORE=WORDS.filter(E.isCore);                               // основные слова: переводы проверяем только по ним
const LEN=w=>syls(w).length,ST=w=>stIdx(w);
const VOW=/[аеёиоуэюя]/;
const markAt=(w,i)=>syls(w).map((s,k)=>k===i?s.replace(VOW,m=>m+"'"):s).join("");
// наборы слов для заданий
const S3=ALLW.filter(w=>LEN(w)===3);                              // три слога: молоко, голова, дорога, собака, улица, какао, комета
const S3U=S3.filter(w=>PL(w)!=="какао");                          // слоги не повторяются (для «выберите слог»)
const ELG=["молоко","вода","голова","окно","дорога","собака","весна","река","сестра","яйцо","комета","атом","кета"].map(find);   // слова, чтение которых отличается от написания
const COP=["молоко","вода","голова","окно","дорога","собака","школа","яйцо"].map(find);   // слова для счёта «о → [а]»
const DIV=["молоко","вода","голова","дорога","собака","река","трава","улица"].map(find); // слова с однозначным делением на слоги и разными слогами
const DIVQ=[...DIV,find("мама"),find("школа")];
const KIND={
 first:{f:w=>ST(w)===0,q:["В каком слове ударение на первом слоге?","Qaysi soʻzda urgʻu birinchi boʻgʻinda?","In which word is the stress on the first syllable?"],
  odd:["Три слова. У двух из них ударение на первом слоге. Найдите слово, у которого ударение не на первом слоге.","Uchta soʻz. Ikkitasida urgʻu birinchi boʻgʻinda. Urgʻusi birinchi boʻgʻinda boʻlmagan soʻzni toping.","Three words. Two of them have the stress on the first syllable. Find the word whose stress is not on the first syllable."],
  why:["на первом слоге","birinchi boʻgʻinda","on the first syllable"]},
 last:{f:w=>ST(w)===LEN(w)-1,q:["В каком слове ударение на последнем слоге?","Qaysi soʻzda urgʻu oxirgi boʻgʻinda?","In which word is the stress on the last syllable?"],
  odd:["Три слова. У двух из них ударение на последнем слоге. Найдите слово, у которого ударение не на последнем слоге.","Uchta soʻz. Ikkitasida urgʻu oxirgi boʻgʻinda. Urgʻusi oxirgi boʻgʻinda boʻlmagan soʻzni toping.","Three words. Two of them have the stress on the last syllable. Find the word whose stress is not on the last syllable."],
  why:["на последнем слоге","oxirgi boʻgʻinda","on the last syllable"]},
 mid:{f:w=>LEN(w)===3&&ST(w)===1,q:["В каком слове ударение на среднем слоге (втором из трёх)?","Qaysi soʻzda urgʻu oʻrtadagi (uchtadan ikkinchi) boʻgʻinda?","In which word is the stress on the middle syllable (the second of three)?"],
  why:["на среднем слоге","oʻrtadagi boʻgʻinda","on the middle syllable"]}
};
// ---------- задания ----------
const cSylPick=(r,w)=>{const sy=syls(w),c=sy[ST(w)];const m=mkO(r,sy.slice(),c);
 return {g:"udar",t:"choice",q:`Какой слог ударный в слове «${PL(w)}»?`,qu:`«${PL(w)}» soʻzida qaysi boʻgʻin urgʻuli?`,qe:`Which syllable is stressed in the word «${PL(w)}»?`,o:m.o,a:m.a,v:o=>o===c,why:Y(`В слове «${w[0]}» ударный слог «${c}»: ${w[5]}.`,`«${w[0]}» soʻzida urgʻuli boʻgʻin — «${c}»: ${w[5]}.`,`In the word «${w[0]}» the stressed syllable is «${c}»: ${w[5]}.`)}};
const cMark=(r,w)=>{const good=markAt(w,ST(w));const o=syls(w).map((_,i)=>markAt(w,i));const m=mkO(r,o,good);
 return {g:"udar",t:"choice",q:"Выберите слово с правильным ударением.",qu:"Urgʻusi toʻgʻri qoʻyilgan soʻzni tanlang.",qe:"Choose the word with the right stress.",o:m.o,a:m.a,v:x=>x===good,why:Y(`Ударный слог — по словарю: ${w[5]}.`,`Urgʻuli boʻgʻin lugʻat boʻyicha: ${w[5]}.`,`The stressed syllable by the word list: ${w[5]}.`)}};
const cPos=(r,k,pool)=>{const K=KIND[k];const base=(pool||ALLW);const yes=pkR(r,base.filter(K.f));const no=shR(r,ALLW.filter(w=>!K.f(w)&&PL(w)!==PL(yes))).slice(0,2);
 const m=mkO(r,[yes,...no].map(PL),PL(yes));
 return {g:"udar",t:"choice",q:K.q[0],qu:K.q[1],qe:K.q[2],o:m.o,a:m.a,ns:1,v:x=>K.f(find(x)),why:Y(`В слове «${yes[0]}» ударение ${K.why[0]}: ${yes[5]}.`,`«${yes[0]}» soʻzida urgʻu ${K.why[1]}: ${yes[5]}.`,`In the word «${yes[0]}» the stress is ${K.why[2]}: ${yes[5]}.`)}};
const cOdd=(r,k)=>{const K=KIND[k];const two=shR(r,ALLW.filter(K.f)).slice(0,2),odd=pkR(r,ALLW.filter(w=>!K.f(w)));
 const m=mkO(r,[...two,odd].map(PL),PL(odd));
 return {g:"udar",t:"choice",q:K.odd[0],qu:K.odd[1],qe:K.odd[2],o:m.o,a:m.a,ns:1,v:x=>!K.f(find(x)),why:Y(`У слова «${odd[0]}» ударение не ${K.why[0]}: ${odd[5]}.`,`«${odd[0]}» soʻzida urgʻu ${K.why[1]} emas: ${odd[5]}.`,`In the word «${odd[0]}» the stress is not ${K.why[2]}: ${odd[5]}.`)}};
const ruleNotes=w=>{const sy=syls(w),s=ST(w);let o=false,e=false,y=false;sy.forEach((t,i)=>{if(i!==s){if(t.includes("о"))o=true;if(t.includes("е"))e=true;if(t.includes("я"))y=true}});
 const ru=[],uz=[],en=[];if(o){ru.push("безударное «о» → [а]");uz.push("urgʻusiz «о» → [а]");en.push("unstressed «о» → [а]")}
 if(e){ru.push("безударное «е» → [и]");uz.push("urgʻusiz «е» → [и]");en.push("unstressed «е» → [и]")}
 if(y){ru.push("безударное «я» в начале слова → [йи]");uz.push("urgʻusiz «я» (soʻz boshida) → [йи]");en.push("unstressed «я» (at the start of a word) → [йи]")}
 return {ru:ru.join(", "),uz:uz.join(", "),en:en.join(", ")}};
const cReadW=(r,w)=>{const ok=readOk(w),as=readAsWritten(w);const others=syls(w).map((_,i)=>i).filter(i=>i!==ST(w));const bad2=readWith(w,pkR(r,others));
 const good=`[${ok}]`,o=[good,`[${as}]`,`[${bad2}]`];const m=mkO(r,o,good);const n=ruleNotes(w);
 return {g:"chten",t:"choice",q:`Как читается слово «${w[0]}»?`,qu:`«${w[0]}» soʻzi qanday oʻqiladi?`,qe:`How is the word «${w[0]}» read?`,o:m.o,a:m.a,v:x=>x===good,why:Y(`«${w[0]}» читается ${good}: ${n.ru}.`,`«${w[0]}» ${good} deb oʻqiladi: ${n.uz}.`,`«${w[0]}» is read ${good}: ${n.en}.`)}};
const cWfr=(r,w)=>{const ok=readOk(w);const oth=shR(r,ELG.filter(x=>PL(x)!==PL(w))).slice(0,2);const m=mkO(r,[w,...oth].map(PL),PL(w));
 return {g:"chten",t:"choice",q:`Какое слово читается [${ok}]?`,qu:`Qaysi soʻz [${ok}] deb oʻqiladi?`,qe:`Which word is read [${ok}]?`,o:m.o,a:m.a,ns:1,v:x=>readOk(find(x))===ok,why:Y(`[${ok}] — это «${w[0]}».`,`[${ok}] — «${w[0]}».`,`[${ok}] is «${w[0]}».`)}};
const nO=w=>{const sy=syls(w),s=ST(w);let n=0;sy.forEach((t,i)=>{if(i!==s)n+=[...t].filter(c=>c==="о").length});return n};
const cCountO=(r,w)=>{const t=nO(w);const m=mkO(r,[String(t),...shR(r,[0,1,2,3].filter(x=>x!==t)).slice(0,2).map(String)],String(t));
 return {g:"chten",t:"choice",q:`Сколько букв «о» в слове «${w[0]}» читается как [а]?`,qu:`«${w[0]}» soʻzidagi nechta «о» harfi [а] deb oʻqiladi?`,qe:`How many letters «о» in the word «${w[0]}» are read as [а]?`,o:m.o,a:m.a,v:x=>+x===t,why:t===0?Y(`В слове «${w[0]}» безударной «о» нет: ударная «о» читается [о].`,`«${w[0]}» soʻzida urgʻusiz «о» yoʻq: urgʻuli «о» — [о].`,`The word «${w[0]}» has no unstressed «о»: the stressed «о» is read [о].`):Y(`В слове «${w[0]}» безударных «о»: ${t}. Они читаются [а]: [${readOk(w)}].`,`«${w[0]}» soʻzida urgʻusiz «о»: ${t} ta. Ular [а] deb oʻqiladi: [${readOk(w)}].`,`The word «${w[0]}» has ${t} unstressed «о». They are read [а]: [${readOk(w)}].`)}};
const cOrder=(r,w)=>{const sy=syls(w);let ord=shR(r,sy.map((_,i)=>i));if(sy.length===2&&ord[0]===0)ord=[1,0];
 return {g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>sy[i]),a:[PL(w)],end:"",join:"",hi:idxW(PL(w)),why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)}};
const cNum=(r,w)=>{const n=LEN(w);const pool=[1,2,3,4].filter(x=>x!==n);const o=[n,...shR(r,pool).slice(0,2)].map(String);const m=mkO(r,o,String(n));
 return {g:"slog",t:"choice",q:`Сколько слогов в слове «${PL(w)}»?`,qu:`«${PL(w)}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${PL(w)}»?`,o:m.o,a:m.a,v:x=>+x===n,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)}};
const cDiv=(r,w)=>{const sy=syls(w),good=sy.join("-");const w1=[...sy.slice(0,-2),sy.slice(-2).join("")].join("-");const last=[...sy[sy.length-1]];const w2=[...sy.slice(0,-2),(sy.length>1?sy[sy.length-2]:"")+last[0],last.slice(1).join("")].join("-");
 const m=mkO(r,[good,w1,w2],good);
 return {g:"slog",t:"choice",q:`Как разделить слово «${PL(w)}» на слоги?`,qu:`«${PL(w)}» soʻzini boʻgʻinlarga qanday ajratish kerak?`,qe:`How do we divide the word «${PL(w)}» into syllables?`,o:m.o,a:m.a,ns:1,v:x=>x===good,why:Y(`В каждом слоге одна гласная: ${good}.`,`Har bir boʻgʻinda bitta unli bor: ${good}.`,`Each syllable has one vowel: ${good}.`)}};
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"slova",t:"trp",pi,opts:shR(r,o)}};
// ---------- тренажёр ----------
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Ударение (14): ударный слог 4 + верное ударение 3 + «в каком слове» 5 + «лишнее слово» 2
 const pickW=shR(r,S3U).slice(0,4);pickW.forEach(w=>out.push(cSylPick(r,w)));
 shR(r,S3.filter(w=>!pickW.includes(w))).slice(0,3).forEach(w=>out.push(cMark(r,w)));
 const seen=new Set();const uq=f=>{let q;for(let i=0;i<40;i++){q=f();const k=q.q+"|"+q.o.join("|");if(!seen.has(k)){seen.add(k);break}}return q};
 ["first","mid","last","last","first"].forEach(k=>out.push(uq(()=>cPos(r,k))));
 out.push(uq(()=>cOdd(r,"last")),uq(()=>cOdd(r,"first")));
 // 2. Читаем по правилу (14): как читается 6 + слово по чтению 4 + сколько «о» → [а] 4
 const rw=shR(r,ELG);rw.slice(0,6).forEach(w=>out.push(cReadW(r,w)));rw.slice(6,10).forEach(w=>out.push(cWfr(r,w)));
 shR(r,COP).slice(0,4).forEach(w=>out.push(cCountO(r,w)));
 // 3. Слоги (14): слово из слогов 5 + сколько слогов 5 + деление на слоги 4
 const ow=shR(r,DIV);ow.slice(0,5).forEach(w=>out.push(cOrder(r,w)));
 shR(r,WORDS).slice(0,5).forEach(w=>out.push(cNum(r,w)));
 shR(r,DIVQ.filter(w=>!ow.slice(0,5).includes(w))).slice(0,4).forEach(w=>out.push(cDiv(r,w)));
 // 4. Слова и перевод (14): перевод 5 + обратный 5 + фраза 4
 const ws=shR(r,CORE);const wt=ws.slice(0,5);wt.forEach(w=>out.push(cTr(r,w)));shR(r,CORE.filter(w=>!wt.includes(w))).slice(0,4).concat([wt[0]]).forEach(w=>out.push({...cRt(r,w)}));
 shR(r,PH.map((_,i)=>i)).slice(0,4).forEach(i=>out.push(cPhr(r,i)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["udar","Ударение","Urgʻu","Stress"],["chten","Читаем по правилу","Qoida boʻyicha oʻqiymiz","Reading by the rule"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
// ---------- тест ----------
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{const c=pool.filter(w=>!used.has(PL(w)));const w=pkR(r,c.length?c:pool);used.add(PL(w));return w};
 T.push(cNum(r,fresh(WORDS)));                                                 // 1 сколько слогов
 T.push(cSylPick(r,fresh(S3U)));                                               // 2 ударный слог
 T.push(cPos(r,pkR(r,["first","mid","last"])));                                // 3 в каком слове ударение на…
 T.push(cMark(r,fresh(S3)));                                                   // 4 верное ударение
 T.push(cReadW(r,fresh(ELG)));                                                 // 5 как читается
 T.push(cReadW(r,fresh(ELG)));                                                 // 6 как читается
 T.push(cWfr(r,fresh(ELG)));                                                   // 7 слово по чтению
 T.push(cCountO(r,fresh(COP)));                                                // 8 сколько «о» → [а]
 {const yes=["весна","река","сестра","кета"].map(find);const k=2+Math.floor(r()*2);const y=shR(r,yes).slice(0,k);
  const no=shR(r,ALLW.filter(w=>!/(^|-)[^-]*е/.test(w[5])||false).filter(w=>!yes.includes(w)&&!["комета","тема"].includes(PL(w)))).slice(0,5-k);
  const all=shR(r,[...y,...no]);y.concat(no).forEach(w=>used.add(PL(w)));
  T.push({t:"many",q:"Выберите все слова, в которых безударное «е» читается как [и].",qu:"Urgʻusiz «е» [и] deb oʻqiladigan hamma soʻzlarni tanlang.",qe:"Choose all the words in which unstressed «е» is read as [и].",o:all.map(w=>w[0]),a:all.map((w,i)=>y.includes(w)?i:-1).filter(i=>i>=0),v:x=>y.some(w=>w[0]===x),
   why:Y(`Безударное «е» есть в словах: ${y.map(w=>w[0]).join(", ")}.`,`Urgʻusiz «е» bor soʻzlar: ${y.map(w=>w[0]).join(", ")}.`,`Unstressed «е» is in the words: ${y.map(w=>w[0]).join(", ")}.`)})}   // 9
 {const L=KIND.last;const y=shR(r,ALLW.filter(L.f)).slice(0,2+Math.floor(r()*2));const no=shR(r,ALLW.filter(w=>!L.f(w))).slice(0,5-y.length);const all=shR(r,[...y,...no]);
  T.push({t:"many",q:"Выберите все слова, в которых ударение на последнем слоге.",qu:"Urgʻusi oxirgi boʻgʻinda boʻlgan hamma soʻzlarni tanlang.",qe:"Choose all the words with the stress on the last syllable.",o:all.map(PL),ns:1,a:all.map((w,i)=>y.includes(w)?i:-1).filter(i=>i>=0),v:x=>L.f(find(x)),
   why:Y(`Ударение на последнем слоге: ${y.map(w=>w[0]).join(", ")}.`,`Urgʻu oxirgi boʻgʻinda: ${y.map(w=>w[0]).join(", ")}.`,`The stress is on the last syllable: ${y.map(w=>w[0]).join(", ")}.`)})}   // 10
 T.push(cTr(r,fresh(CORE)));                                                   // 11
 T.push(cTr(r,fresh(CORE)));                                                   // 12
 T.push(cRt(r,fresh(CORE)));                                                  // 13
 T.push(cPhr(r,pkR(r,PH.map((_,i)=>i))));                                      // 14
 {const w=fresh([...DIV,find("школа")]);const sy=syls(w);T.push({t:"type",q:`${sy.join(" + ")} = ?`,a:[PL(w)],ns:1,why:Y(`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`)})}   // 15
 {const w=fresh(ELG.filter(x=>LEN(x)<=3&&PL(x)!=="яйцо"));const ok=readOk(w);T.push({t:"type",q:`Как читается слово «${w[0]}»? Впишите (без скобок и знака ударения).`,qu:`«${w[0]}» soʻzi qanday oʻqiladi? Yozing (qavssiz va urgʻu belgisisiz).`,qe:`How is the word «${w[0]}» read? Type it (no brackets and no stress mark).`,a:[ok.replace(/'/g,"")],ns:1,why:Y(`«${w[0]}» читается [${ok}].`,`«${w[0]}» [${ok}] deb oʻqiladi.`,`«${w[0]}» is read [${ok}].`)})}   // 16
 {const m=mkO(r,["Там","Кто","Как"],"Там");T.push({t:"choice",q:"— Кто там? — … ма'ма.",qm:"— Кто там? — … ма'ма.",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,v:x=>x==="Там",why:Y("«Там ма'ма.» — так отвечают на вопрос «Кто там?».","«Там ма'ма.» — «Кто там?» savoliga shunday javob beriladi.","«Там ма'ма.» — this is how we answer «Кто там?».")})}   // 17
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const x=WORDS[q.wi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),pl:1,tr:1}}
 if(q.t==="rt"){const x=tl(WORDS[q.wi]);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>WORDS[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["udar","chten","slog","slova"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,5)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),shuffle:true,modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,ALLW,S3,S3U,ELG,COP,DIV,DIVQ,KIND,markAt,nO,find,LIB}
};
});

/* Генераторы урока A1-0.3: тренажёр (механики «буква», «слог», «слово», «фраза»), тест урока (18 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,LET=LESSON.letters,OLDL=LESSON.oldLetters,ALLL=LET.concat(OLDL),OLDW=LESSON.old,PH=LESSON.ph;
const {rdS,rdW,sylsOf,lname,lsnd}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const lc=l=>l[0]+" "+l[1];
const byCap=c=>ALLL.find(l=>l[0]===c);
const VOW=["а","о","у","и","е"],CON=["б","г","д","л","п"];
const CVS=[];CON.forEach(c=>VOW.forEach(v=>CVS.push(c+v)));
// закрытые слоги: [открытый слог, согласная] → слово из словаря урока или урока 0.1–0.2
const CLOSED=[["до","м"],["не","т"],["та","м"],["ко","т"],["но","с"],["со","к"],["хо","р"],["та","к"]];
// слова, в которых пропуск буквы даёт единственное слово (проверено по словарю pymorphy3, весь алфавит; без форм и редких слов)
const CLEAN={"друг":[1],"город":[1,3],"билет":[2,3],"банк":[1],"молоко":[0,1,2,3]};
const WORDS2=WORDS.filter(w=>sylsOf(w).length>=2&&P(w)!=="папа");
const FIRSTX=["б","д","п","о","г","м"];
const FIRST=X=>WORDS.filter(w=>P(w)[0]===X);
const SIM={"Б":["В","Е"],"Г":["Т","Р"],"Д":["Л","О"],"Л":["Д","П"],"П":["Н","Р"],"И":["Н","Р"]};
const cName=(r,l)=>{const m=mkO(r,[l,...shR(r,ALLL.filter(x=>x!==l)).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const n=lname(l);return {q:`Название буквы — «${n}». Какая буква?`,qu:`Harfning nomi — «${n}». Qaysi harf?`,qe:`The name of the letter is «${n}». Which letter?`,why:Y(`Буква «${lc(l)}» называется «${n}».`,`«${lc(l)}» harfining nomi — «${n}».`,`The letter «${lc(l)}» is called «${n}».`)}}}};
const cSound=(r,l)=>{const o=[l,...SIM[l[0]].map(byCap)];const m=mkO(r,o.map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const x=lsnd(l);return {q:`Какая буква читается «${x}»?`,qu:`Qaysi harf «${x}» deb oʻqiladi?`,qe:`Which letter is read «${x}»?`,why:Y(`«${x}» — буква «${lc(l)}».`,`«${x}» — «${lc(l)}» harfi.`,`«${x}» is the letter «${lc(l)}».`)}}}};
const cCase=(r,l,up)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(x=>up?x[0]:x[1]),up?l[0]:l[1]);
 return {g:"bukv",t:"choice",q:up?`Какая прописная (большая) буква соответствует строчной «${l[1]}»?`:`Какая строчная (маленькая) буква соответствует прописной «${l[0]}»?`,qu:up?`Kichik «${l[1]}» harfiga mos bosh harf qaysi?`:`Bosh «${l[0]}» harfiga mos kichik harf qaysi?`,qe:up?`Which capital letter goes with the small «${l[1]}»?`:`Which small letter goes with the capital «${l[0]}»?`,o:m.o,a:m.a,why:Y(`Пара: «${l[0]}» и «${l[1]}».`,`Juftlik: «${l[0]}» va «${l[1]}».`,`The pair: «${l[0]}» and «${l[1]}».`)}};
const cInW=(r,w)=>{const x=P(w),inW=LET.map(l=>l[1]).filter(c=>x.includes(c)),out=LET.map(l=>l[1]).filter(c=>!x.includes(c));const c=pkR(r,inW);const m=mkO(r,[c,...shR(r,out).slice(0,2)],c);
 return {g:"bukv",t:"choice",q:`Какая из этих букв есть в слове «${w[0]}»?`,qu:`Bu harflardan qaysi biri «${w[0]}» soʻzida bor?`,qe:`Which of these letters is in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» есть буква «${c}».`,`«${w[0]}» soʻzida «${c}» harfi bor.`,`The word «${w[0]}» contains the letter «${c}».`)}};
const cSylRead=(r,s)=>{const m=mkO(r,[s,...shR(r,CVS.filter(x=>x!==s)).slice(0,2)],s);
 return {g:"slog",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cSylBuild=(r,c,v)=>{const cv=c+v,c2=pkR(r,CON.filter(x=>x!==c)),v2=pkR(r,VOW.filter(x=>x!==v));const m=mkO(r,[cv,c+v2,c2+v],cv);
 return {g:"slog",t:"choice",q:`${c} + ${v} = ?`,o:m.o,a:m.a,why:Y(`Согласная + гласная: ${c} + ${v} = ${cv}.`,`Undosh + unli: ${c} + ${v} = ${cv}.`,`Consonant + vowel: ${c} + ${v} = ${cv}.`)}};
const cClosed=(r,pr)=>{const [cv,c2]=pr,res=cv+c2,oth=shR(r,["к","м","т","с","н","р","л","п","б","д"].filter(x=>x!==c2)).slice(0,2).map(x=>cv+x);const m=mkO(r,[res,...oth],res);
 return {g:"slog",t:"choice",q:`${cv} + ${c2} = ?`,o:m.o,a:m.a,why:Y(`Слог из трёх букв: ${cv} + ${c2} = ${res}.`,`Uch harfli boʻgʻin: ${cv} + ${c2} = ${res}.`,`A syllable of three letters: ${cv} + ${c2} = ${res}.`)}};
const cOrder=(r,w)=>{const sy=sylsOf(w);let ord=shR(r,sy.map((_,i)=>i));if(ord.every((v,i)=>v===i))ord=ord.slice().reverse();
 return {g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>plain(sy[i])),a:[P(w)],end:"",join:"",hi:WORDS.indexOf(w),why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)}};
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
// перевод слова урока 0.1–0.2 (повторение): строится при показе, язык подсказок может меняться
const cTrOld=(r,w)=>{const o=shR(r,[w,...shR(r,OLDW.filter(v=>v!==w)).slice(0,2)]);
 return {g:"slova",t:"choice",qf:()=>({q:`Что значит «${w[0]}»?`,qu:`«${w[0]}» nima degani?`,qe:`What does «${w[0]}» mean?`,o:o.map(v=>tl(v)),a:o.indexOf(w),why:Y(`${w[0]} — ${tl(w)}.`),pl:1,tr:1})}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"slova",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cOdd=(r,X)=>{const good=pkR(r,FIRST(X)),others=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,2);const m=mkO(r,[good,...others].map(w=>w[0]),good[0]);
 return {g:"slova",t:"choice",q:`Какое слово начинается на «${X}»?`,qu:`Qaysi soʻz «${X}» bilan boshlanadi?`,qe:`Which word starts with «${X}»?`,o:m.o,a:m.a,why:Y(`На «${X}» начинается слово «${good[0]}».`,`«${X}» bilan «${good[0]}» soʻzi boshlanadi.`,`The word «${good[0]}» starts with «${X}».`)}};
const cGap=(r,w)=>{const x=P(w),i=pkR(r,CLEAN[x]);return {g:"slova",t:"type",q:`Вставьте букву: ${x.slice(0,i)}_${x.slice(i+1)}`,qu:`Harfni qoʻying: ${x.slice(0,i)}_${x.slice(i+1)}`,qe:`Put in the letter: ${x.slice(0,i)}_${x.slice(i+1)}`,a:[x[i]],ns:1,hi:WORDS.indexOf(w),why:Y(`${w[0]} — буква «${x[i]}».`,`${w[0]} — «${x[i]}» harfi.`,`${w[0]} — the letter «${x[i]}».`)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"chit",t:"trp",pi,opts:shR(r,o)}};
// «Кто он? — … Тимур»: нужное слово — он / она / они (род — по вопросу)
const NAMES={m:["Тимур","Дима","Бобур"],f:["Лида","Дилдора","Лола"]};
const cWho=(r,f)=>{const nm=pkR(r,NAMES[f?"f":"m"]),q=f?"Кто она?":"Кто он?",good=f?"Она":"Он";const m=mkO(r,["Он","Она","Они"],good);
 return {g:"chit",t:"choice",q:`— ${q} — … ${nm}.`,qm:`— ${q} — … ${nm}.`,qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «${q}» отвечают: «${good} ${nm}.»`,`«${q}» (kim u?) savoliga shunday javob beriladi: «${good} ${nm}.»`,`To «${q}» (who is it?) we answer: «${good} ${nm}.»`)}};
// вопрос «Да или Нет?» по короткому тексту
const TXTW=["дом","банк","город","билет","плов","молоко","папа","друг","брат"];
const cYN=(r,yes)=>{const inT=shR(r,TXTW).slice(0,2),q=yes?pkR(r,inT):pkR(r,TXTW.filter(x=>!inT.includes(x)));
 const txt=`Там ${inT[0]} и ${inT[1]}.`;const good=yes?"Да":"Нет";const m=mkO(r,["Да","Нет"],good);
 return {g:"chit",t:"choice",p:txt,q:`Там ${q}?`,qm:`Там ${q}?`,qu:"Matn boʻyicha javob bering.",qe:"Answer according to the text.",o:m.o,a:m.a,why:Y(`В тексте ${yes?"есть слово":"нет слова"} «${q}»: ${good}.`,`Matnda «${q}» ${yes?"bor":"yoʻq"}: ${good}.`,`The text ${yes?"has":"does not have"} «${q}»: ${good}.`)}};
const PUNCTW=["дом","город","банк","папа","друг","плов"];
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Буквы (14): названия 4 + звук 5 + прописная/строчная 3 + «буква в слове» 2
 shR(r,LET).slice(0,4).forEach(l=>out.push(cName(r,l)));
 shR(r,LET).slice(0,5).forEach(l=>out.push(cSound(r,l)));
 shR(r,LET).slice(0,3).forEach((l,i)=>out.push(cCase(r,l,i<1)));
 shR(r,WORDS.filter(w=>LET.some(l=>P(w).includes(l[1]))&&LET.filter(l=>!P(w).includes(l[1])).length>=2&&P(w).length>1)).slice(0,2).forEach(w=>out.push(cInW(r,w)));
 // 2. Слоги (14): чтение слогов 5 + «согласная+гласная» 4 + закрытые 2 + из слогов в слово 3
 shR(r,CVS).slice(0,5).forEach(s=>out.push(cSylRead(r,s)));
 shR(r,CON.flatMap(c=>VOW.map(v=>[c,v]))).slice(0,4).forEach(([c,v])=>out.push(cSylBuild(r,c,v)));
 shR(r,CLOSED).slice(0,2).forEach(p=>out.push(cClosed(r,p)));
 shR(r,WORDS2).slice(0,3).forEach(w=>out.push(cOrder(r,w)));
 // 3. Слова (14): перевод 4 + повторение 1 + обратный 2 + чтение 3 + «слово на букву» 2 + пропуск буквы 2
 const ws=shR(r,WORDS);ws.slice(0,4).forEach(w=>out.push(cTr(r,w)));out.push(cTrOld(r,pkR(r,OLDW)));ws.slice(4,6).forEach(w=>out.push(cRt(r,w)));
 shR(r,WORDS).slice(0,3).forEach(w=>out.push(cRead(r,w)));
 shR(r,FIRSTX).slice(0,2).forEach(X=>out.push(cOdd(r,X)));
 shR(r,Object.keys(CLEAN)).slice(0,2).forEach(x=>out.push(cGap(r,findW(x))));
 // 4. Читаем фразы (14): перевод фразы 6 + «Кто он?» 3 + «Да/Нет по тексту» 4 + правильное предложение 1
 shR(r,PH.map((_,i)=>i)).slice(0,6).forEach(i=>out.push(cPhr(r,i)));
 [false,true,r()<.5].forEach(f=>out.push(cWho(r,f)));
 [true,false,true,false].forEach(y=>out.push(cYN(r,y)));
 out.push(cPunct(r,pkR(r,PUNCTW)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["bukv","Буквы","Harflar","Letters"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["chit","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cName(r,pkR(r,LET)));                                                  // 1
 T.push(cSound(r,pkR(r,LET)));                                                 // 2
 T.push(cCase(r,pkR(r,LET),r()<.5));                                           // 3
 {const K=FIRST("д"),k=shR(r,K).slice(0,2+Math.floor(r()*2)),o=shR(r,WORDS.filter(w=>P(w)[0]!=="д")).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова, которые начинаются на «д».",qu:"«д» bilan boshlanadigan hamma soʻzlarni tanlang.",qe:"Choose all the words that start with «д».",o:all.map(w=>w[0]),a:all.map((w,i)=>P(w)[0]==="д"?i:-1).filter(i=>i>=0),why:Y(`На «д» начинаются: ${k.map(w=>w[0]).join(", ")}.`,`«д» bilan boshlanadi: ${k.map(w=>w[0]).join(", ")}.`,`These start with «д»: ${k.map(w=>w[0]).join(", ")}.`)})}  // 4
 T.push(cSylRead(r,pkR(r,CVS)));                                               // 5
 {const c=pkR(r,CON),v=pkR(r,VOW);T.push(cSylBuild(r,c,v))}                    // 6
 T.push(cClosed(r,pkR(r,CLOSED)));                                             // 7
 {const w=fresh();const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
  T.push({t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)})}   // 8
 {const good=pkR(r,["папа","город"].map(findW)),oth=shR(r,["она","билет","молоко"].map(findW)).slice(0,2);const m=mkO(r,[good,...oth].map(w=>P(w)),P(good));
  T.push({t:"choice",q:"В каком слове ударение на первом слоге?",qu:"Qaysi soʻzda urgʻu birinchi boʻgʻinda?",qe:"In which word is the stress on the first syllable?",o:m.o,a:m.a,ns:1,why:Y(`В слове «${good[0]}» ударение на первом слоге: ${good[5]}.`,`«${good[0]}» soʻzida urgʻu birinchi boʻgʻinda: ${good[5]}.`,`In the word «${good[0]}» the stress is on the first syllable: ${good[5]}.`)})}   // 9
 {const w=fresh();T.push(cTr(r,w));}                                           // 10
 {const w=fresh();T.push(cTr(r,w));}                                           // 11
 {const w=fresh();T.push(cRt(r,w));}                                           // 12
 {const w=fresh();T.push(cRead(r,w));}                                         // 13
 {const a=fresh(Object.keys(CLEAN).map(findW)),b=fresh(Object.keys(CLEAN).map(findW));T.push(cGap(r,a),cGap(r,b))}   // 14, 15
 T.push(cPhr(r,pkR(r,PH.map((_,i)=>i))));                                      // 16
 T.push(cWho(r,r()<.5));                                                       // 17
 T.push(cYN(r,r()<.5));                                                        // 18
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const x=q.tq||WORDS[q.wi][0];return {t:"choice",p:q.p,q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),pl:1,tr:1}}
 if(q.t==="rt"){const x=tl(WORDS[q.wi]);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>WORDS[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["bukv","slog","slova","chit"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,5)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,CLEAN,rdW,rdS,PH}
};
});

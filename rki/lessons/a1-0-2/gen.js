/* Генераторы урока A1-0.2: тренажёр (механики «буква», «слог», «слово», «фраза»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,LET=E.L.letters,NEWL=E.L.NEWL,PH=E.L.ph,PREV=E.L.prev;
const {rdS,rdW,sylsOf,lname,lsnd,lat1,lfake}=LESSON.lib(E);
const ALLW=WORDS.concat(PREV);                       // слова урока + слова урока 1 (повторение)
const fW=id=>ALLW.find(w=>P(w)===id);
const isNew=w=>WORDS.indexOf(w)>=0;
const hiOf=w=>isNew(w)?{hi:WORDS.indexOf(w)}:{};     // подсказка-перевод в движке — только для слов словаря урока
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const CONS=["в","н","р","с","х","к","м","т"],NEWC=["в","н","р","с","х"],VOW=["а","о","у","е"];
const CVS=[];CONS.forEach(c=>VOW.forEach(v=>{CVS.push(c+v)}));
const NEWCVS=CVS.filter(s=>NEWC.includes(s[0]));
const CLOSED=[["но","с"],["со","к"],["хо","р"],["во","т"],["не","т"],["ма","к"],["ко","т"],["та","м"],["то","к"]];
const lc=l=>l[0]+" "+l[1];
const sndO=l=>lat1(l[1],false);                      // короткое чтение буквы латиницей (зависит от языка)
// слова, в которых пропуск буквы даёт единственное слово (проверено по словарю pymorphy3, весь алфавит; без форм и редких слов)
const CLEAN={"ресторан":[0,1,2,3,4,5,6,7],"метро":[1,2],"утро":[0,1],"ветер":[3],"кто":[2],"комета":[1,3,4],"какао":[1,2,3]};
const SMALL=["он","она","нет","вот","кто","как","так","там"];
const grp=w=>SMALL.includes(P(w))?0:1;
const FIRST=X=>ALLW.filter(w=>P(w)[0]===X);
const NAMES=[["Вова",1],["Рома",1],["Макс",1],["Вера",0],["Ната",0]];

/* ---- буквы ---- */
// «Какой звук у буквы?» — три варианта: верный, «ложный друг», посторонний; язык может смениться, поэтому варианты строятся при показе
const cSound=(r,l)=>{
 const others=shR(r,LET.filter(x=>x!==l));
 const perm=shR(r,[0,1,2]);const ci=[...Array(LET.length).keys()];
 const oth=others.find(x=>{const a=[sndO(x),lfake(l),sndO(l)];return a.every((v,i)=>a.indexOf(v)===i)});
 return {g:"bukv",t:"choice",q:`Как читается русская буква «${l[0]}»?`,pl:1,
  qf:()=>{
   const R=sndO(l),F=lfake(l),oS=LET.filter(x=>x!==l).filter(x=>{const a=[sndO(x),F,R];return a.every((v,i)=>a.indexOf(v)===i)});
   const O=sndO(oS.find(x=>x===oth)||oS[0]);
   const opts=[R,F,O],o=perm.map(i=>opts[i]);
   return {o,a:perm.indexOf(0),qu:`Rus harfi «${l[0]}» qanday oʻqiladi?`,qe:`How is the Russian letter «${l[0]}» read?`,
    why:Y(`«${l[0]}» читается [${R}], не [${F}].`,`«${l[0]}» [${R}] deb oʻqiladi, [${F}] deb emas.`,`«${l[0]}» is read [${R}], not [${F}].`)};
  }};
};
const cFromSound=(r,l)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l&&sndO(x)!==sndO(l))).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,q:`Звук читается как в начале слова на букву «${l[0]}». Какая буква?`,
  qf:()=>{const x=sndO(l);return {q:`Звук [${x}]. Какая русская буква?`,qu:`Tovush [${x}]. Qaysi rus harfi?`,qe:`The sound [${x}]. Which Russian letter?`,
   why:Y(`Звук [${x}] — буква «${lc(l)}».`,`[${x}] tovushi — «${lc(l)}» harfi.`,`The sound [${x}] is the letter «${lc(l)}».`)}}};};
const cCase=(r,l,up)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(x=>up?x[0]:x[1]),up?l[0]:l[1]);
 return {g:"bukv",t:"choice",q:up?`Какая прописная (большая) буква соответствует строчной «${l[1]}»?`:`Какая строчная (маленькая) буква соответствует прописной «${l[0]}»?`,qu:up?`Kichik «${l[1]}» harfiga mos bosh harf qaysi?`:`Bosh «${l[0]}» harfiga mos kichik harf qaysi?`,qe:up?`Which capital letter goes with the small «${l[1]}»?`:`Which small letter goes with the capital «${l[0]}»?`,o:m.o,a:m.a,why:Y(`Пара: «${l[0]}» и «${l[1]}».`,`Juftlik: «${l[0]}» va «${l[1]}».`,`The pair: «${l[0]}» and «${l[1]}».`)}};
const cInW=(r,w)=>{const x=P(w),inW=[...new Set([...x])],out=LET.map(l=>l[1]).filter(c=>!inW.includes(c));const c=pkR(r,inW);const m=mkO(r,[c,...shR(r,out).slice(0,2)],c);
 return {g:"bukv",t:"choice",q:`Какая буква есть в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida qaysi harf bor?`,qe:`Which letter is in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» есть буква «${c}».`,`«${w[0]}» soʻzida «${c}» harfi bor.`,`The word «${w[0]}» contains the letter «${c}».`)}};
/* ---- слоги ---- */
const cSylRead=(r,s,pool)=>{const m=mkO(r,[s,...shR(r,pool.filter(x=>x!==s)).slice(0,2)],s);
 return {g:"slog",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cSylBuild=(r,c,v)=>{const cv=c+v,c2=pkR(r,CONS.filter(x=>x!==c)),v2=pkR(r,VOW.filter(x=>x!==v));const m=mkO(r,[cv,c+v2,c2+v],cv);
 return {g:"slog",t:"choice",q:`${c} + ${v} = ?`,o:m.o,a:m.a,why:Y(`Согласная + гласная: ${c} + ${v} = ${cv}.`,`Undosh + unli: ${c} + ${v} = ${cv}.`,`Consonant + vowel: ${c} + ${v} = ${cv}.`)}};
const cClosed=(r,pr)=>{const [cv,c2]=pr,res=cv+c2,oth=shR(r,CONS.filter(x=>x!==c2)).map(x=>cv+x);const m=mkO(r,[res,oth[0],oth[1]],res);
 return {g:"slog",t:"choice",q:`${cv} + ${c2} = ?`,o:m.o,a:m.a,why:Y(`Слог из трёх букв: ${cv} + ${c2} = ${res}.`,`Uch harfli boʻgʻin: ${cv} + ${c2} = ${res}.`,`A syllable of three letters: ${cv} + ${c2} = ${res}.`)}};
const cOrder=(r,w)=>{const sy=sylsOf(w);let ord=shR(r,sy.map((_,i)=>i));if(sy.length===2&&ord[0]===0)ord=[1,0];if(sy.length===3&&ord.every((v,i)=>v===i))ord=[2,0,1];
 return Object.assign({g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>plain(sy[i])),a:[P(w)],end:"",join:"",why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)},hiOf(w));};
/* ---- слова ---- */
const nearW=(r,w)=>shR(r,ALLW.filter(v=>v!==w&&grp(v)===grp(w)&&v[1]!==w[1]));
const cTr=(r,w)=>{const o=[w,...nearW(r,w).slice(0,2)].map(v=>ALLW.indexOf(v));return {g:"slova",t:"tr",wi:ALLW.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...nearW(r,w).slice(0,2)].map(v=>ALLW.indexOf(v));return {g:"slova",t:"rt",wi:ALLW.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,ALLW.filter(v=>v!==w&&rdW(v)!==rdW(w))).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"slova",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cOdd=(r,X)=>{const good=pkR(r,FIRST(X)),others=shR(r,ALLW.filter(w=>P(w)[0]!==X)).slice(0,2);const m=mkO(r,[good,...others].map(w=>w[0]),good[0]);
 return {g:"slova",t:"choice",q:`Какое слово начинается на «${X}»?`,qu:`Qaysi soʻz «${X}» bilan boshlanadi?`,qe:`Which word starts with «${X}»?`,o:m.o,a:m.a,why:Y(`На «${X}» начинается слово «${good[0]}».`,`«${X}» bilan «${good[0]}» soʻzi boshlanadi.`,`The word «${good[0]}» starts with «${X}».`)}};
const cGap=(r,w)=>{const x=P(w),i=pkR(r,CLEAN[x]);return Object.assign({g:"slova",t:"type",q:`Вставьте букву: ${x.slice(0,i)}_${x.slice(i+1)}`,qu:`Harfni qoʻying: ${x.slice(0,i)}_${x.slice(i+1)}`,qe:`Put in the letter: ${x.slice(0,i)}_${x.slice(i+1)}`,a:[x[i]],ns:1,why:Y(`${w[0]} — буква «${x[i]}».`,`${w[0]} — «${x[i]}» harfi.`,`${w[0]} — the letter «${x[i]}».`)},hiOf(w))};
/* ---- фразы ---- */
const cPhr=(r,pi,pool)=>{const o=[pi,...shR(r,pool.filter(i=>i!==pi)).slice(0,2)];return {g:"chit",t:"trp",pi,opts:shR(r,o)}};
const ANSW=["Рома","Вера","Вова","Макс","Ната","мама","кот"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Кто?",`Там ${x}?`,`там ${x}.`,"Там?"]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"chit",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const cPunct=(r,n)=>{const good=`Там ${n}.`;const m=mkO(r,[good,`там ${n}.`,`Там ${n}`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const cName=(r,n)=>{const good=`Там ${n}.`;const m=mkO(r,[good,`Там ${n.toLowerCase()}.`,`там ${n}.`],good);
 return {g:"chit",t:"choice",q:`Имя — ${n}. Выберите правильное предложение.`,qu:`Ism — ${n}. Toʻgʻri gapni tanlang.`,qe:`The name is ${n}. Choose the correct sentence.`,o:m.o,a:m.a,why:Y("Имя и начало предложения пишем с заглавной буквы; в конце — точка.","Ism va gapning boshi bosh harf bilan yoziladi; oxirida — nuqta.","The name and the start of a sentence are written with a capital letter; a full stop at the end.")}};
const cGender=(r,nm)=>{const [n,boy]=nm,good=boy?"он":"она",bad=boy?"она":"он";const m=mkO(r,[good,bad,"нет"],good);
 return {g:"chit",t:"choice",o:m.o,a:m.a,q:`${n} — ${boy?"мальчик":"девочка"}. Вот … .`,qm:"Вот … .",
  qf:()=>({q:`${n} — ${boy?"мальчик":"девочка"}. Вот … .`,qm:"Вот … .",qu:`${n} — ${boy?"oʻgʻil bola":"qiz bola"}. Mos soʻzni tanlang.`,qe:`${n} is ${boy?"a boy":"a girl"}. Choose the right word.`,why:Y(`${n} — ${boy?"мальчик":"девочка"}: «Вот ${good}.»`,`${n} — ${boy?"oʻgʻil bola":"qiz bola"}: «Вот ${good}.»`,`${n} is ${boy?"a boy":"a girl"}: «Вот ${good}.»`)})}};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Буквы (14): звук буквы 6 + буква по звуку 4 + прописная/строчная 2 + буква в слове 2
 shR(r,NEWL).forEach(l=>out.push(cSound(r,l)));
 shR(r,NEWL).slice(0,4).forEach(l=>out.push(cFromSound(r,l)));
 shR(r,LET).slice(0,2).forEach((l,i)=>out.push(cCase(r,l,i===0)));
 shR(r,WORDS.filter(w=>[...new Set([...P(w)])].length<=5)).slice(0,2).forEach(w=>out.push(cInW(r,w)));
 // 2. Слоги (14): чтение слогов 5 + «согласная+гласная» 3 + закрытые 2 + из слогов в слово 4
 shR(r,NEWCVS).slice(0,4).forEach(s=>out.push(cSylRead(r,s,CVS)));out.push(cSylRead(r,pkR(r,CVS.filter(s=>!NEWC.includes(s[0]))),CVS));
 shR(r,NEWC.flatMap(c=>VOW.map(v=>[c,v]))).slice(0,3).forEach(([c,v])=>out.push(cSylBuild(r,c,v)));
 shR(r,CLOSED).slice(0,2).forEach(p=>out.push(cClosed(r,p)));
 shR(r,ALLW.filter(w=>sylsOf(w).length>=2&&P(w)!=="мама"&&P(w)!=="какао")).slice(0,4).forEach(w=>out.push(cOrder(r,w)));
 // 3. Слова (15): перевод 5 + обратный 1 + чтение 4 + «слово на букву» 3 + пропуск буквы 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>out.push(cTr(r,w)));out.push(cRt(r,ws[5]));
 shR(r,WORDS).slice(0,4).forEach(w=>out.push(cRead(r,w)));
 shR(r,["н","с","р","у","в","х"]).slice(0,3).forEach(X=>out.push(cOdd(r,X)));
 shR(r,Object.keys(CLEAN)).slice(0,2).forEach(x=>out.push(cGap(r,fW(x))));
 // 4. Читаем фразы (14): перевод фразы 5 + ответ на «Кто там?» 3 + он/она 3 + правильное предложение 3
 shR(r,[0,1,2,3,4,5,6,7,8,9,10]).slice(0,5).forEach(i=>out.push(cPhr(r,i,[0,1,2,3,4,5,6,7,8,9,10,11])));
 shR(r,ANSW).slice(0,3).forEach(x=>out.push(cAns(r,x)));
 shR(r,NAMES).slice(0,3).forEach(nm=>out.push(cGender(r,nm)));
 shR(r,NAMES).slice(0,3).forEach(nm=>out.push(cPunct(r,nm[0])));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["bukv","Буквы","Harflar","Letters"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["chit","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cSound(r,pkR(r,NEWL)));                                                // 1
 T.push(cFromSound(r,pkR(r,NEWL)));                                            // 2
 T.push(cCase(r,pkR(r,LET),r()<.5));                                           // 3
 {const X=pkR(r,["у","р","н","в"]),K=FIRST(X).filter(isNew),k=shR(r,K).slice(0,2),o=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:`Выберите все слова, которые начинаются на «${X}».`,qu:`«${X}» bilan boshlanadigan hamma soʻzlarni tanlang.`,qe:`Choose all the words that start with «${X}».`,o:all.map(w=>w[0]),a:all.map((w,i)=>P(w)[0]===X?i:-1).filter(i=>i>=0),why:Y(`На «${X}» начинаются: ${all.filter(w=>P(w)[0]===X).map(w=>w[0]).join(", ")}.`,`«${X}» bilan boshlanadi: ${all.filter(w=>P(w)[0]===X).map(w=>w[0]).join(", ")}.`,`These start with «${X}»: ${all.filter(w=>P(w)[0]===X).map(w=>w[0]).join(", ")}.`)})}  // 4
 T.push(cSylRead(r,pkR(r,NEWCVS),CVS));                                        // 5
 {const w=fresh(WORDS.filter(x=>P(x).length>=3));const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
  T.push({t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)})}   // 6
 {const good=pkR(r,["утро","ухо","ветер"].map(findW)),oth=shR(r,["рука","урок","она","метро","ресторан"].map(findW)).slice(0,2);const m=mkO(r,[good,...oth].map(w=>P(w)),P(good));
  T.push({t:"choice",q:"В каком слове ударение на первом слоге?",qu:"Qaysi soʻzda urgʻu birinchi boʻgʻinda?",qe:"In which word is the stress on the first syllable?",o:m.o,a:m.a,ns:1,why:Y(`В слове «${good[0]}» ударение на первом слоге: ${good[5]}.`,`«${good[0]}» soʻzida urgʻu birinchi boʻgʻinda: ${good[5]}.`,`In the word «${good[0]}» the stress is on the first syllable: ${good[5]}.`)})}   // 7
 {const w=fresh();T.push(cTr(r,w));}                                           // 8
 {const w=fresh();T.push(cTr(r,w));}                                           // 9
 {const w=fresh();T.push(cRead(r,w));}                                         // 10
 T.push(cOdd(r,pkR(r,["н","с","р","в","х"])));                                 // 11
 {const a=pkR(r,["ресторан","метро","утро"]),b=pkR(r,["ветер","кто","ресторан"].filter(x=>x!==a));T.push(cGap(r,fW(a)),cGap(r,fW(b)))}   // 12, 13
 T.push(cPhr(r,pkR(r,[0,1,2,3,4,5,6,7,8,9,10,11]),[0,1,2,3,4,5,6,7,8,9,10,11])); // 14
 T.push(cName(r,pkR(r,["Вера","Ната","Вова","Рома","Макс"])));                 // 15
 {const w=fresh(WORDS.filter(x=>sylsOf(x).length>=2&&P(x)!=="урок"));const sy=sylsOf(w).map(plain);T.push({t:"type",q:`${sy.join(" + ")} = ?`,a:[P(w)],ns:1,why:Y(`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`)})}   // 16
 {const n=pkR(r,["Вера","Ната","Вова","Рома","Макс"]);const m=mkO(r,["Там","Нет","Как"],"Там");T.push({t:"choice",q:`— Кто там? — … ${n}.`,qm:`— Кто там? — … ${n}.`,qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y("«Там Вера.» — так отвечают на вопрос «Кто там?».","«Там Вера.» — «Кто там?» savoliga shunday javob beriladi.","«Там Вера.» — this is how we answer «Кто там?».")})}  // 17
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const w=ALLW[q.wi],x=w[0];return {t:"choice",p:q.p,q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(ALLW[i])),a:q.opts.indexOf(q.wi),why:Y(`${w[0]} — ${tl(w)}.`),pl:1,tr:1}}
 if(q.t==="rt"){const w=ALLW[q.wi],x=tl(w);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>ALLW[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${w[0]} — ${tl(w)}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["bukv","slog","slova","chit"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,5)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,CLEAN,rdW,rdS,PH,ALLW}
};
});

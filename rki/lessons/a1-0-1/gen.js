/* Генераторы урока A1-0.1: тренажёр (механики «буква», «слог», «слово», «фраза»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,LET=E.L.letters,PH=E.L.ph;
const {rdS,rdW,sylsOf,lname,lsnd,lat1}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const VOW=["а","о","е"],CON=["к","м","т"];
const CVS=[],VCS=[];CON.forEach(c=>VOW.forEach(v=>{CVS.push(c+v)}));CON.forEach(c=>["а","о"].forEach(v=>{VCS.push(v+c)}));
const CLOSED=[["ма","к"],["ко","т"],["та","м"],["то","к"],["то","м"],["та","к"],["ка","к"]];
const lc=l=>l[0]+" "+l[1];
const STRIDX=w=>sylsOf(w).findIndex(s=>/'/.test(s));
// слова, в которых пропуск буквы даёт единственное слово (проверено по словарю pymorphy3, весь алфавит; без форм и редких слов)
const CLEAN={"кто":[1,2],"каток":[2],"комета":[0,1,3,4],"какао":[1,2,3,4]};
const WORDS2=WORDS.filter(w=>sylsOf(w).length>=2&&P(w)!=="мама");
const FIRST=X=>WORDS.filter(w=>P(w)[0]===X);
const cName=(r,l)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const n=lname(l);return {q:`Название буквы — «${n}». Какая буква?`,qu:`Harfning nomi — «${n}». Qaysi harf?`,qe:`The name of the letter is «${n}». Which letter?`,why:Y(`Буква «${lc(l)}» называется «${n}».`,`«${lc(l)}» harfining nomi — «${n}».`,`The letter «${lc(l)}» is called «${n}».`)}}}};
const cCase=(r,l,up)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(x=>up?x[0]:x[1]),up?l[0]:l[1]);
 return {g:"bukv",t:"choice",q:up?`Какая прописная (большая) буква соответствует строчной «${l[1]}»?`:`Какая строчная (маленькая) буква соответствует прописной «${l[0]}»?`,qu:up?`Kichik «${l[1]}» harfiga mos bosh harf qaysi?`:`Bosh «${l[0]}» harfiga mos kichik harf qaysi?`,qe:up?`Which capital letter goes with the small «${l[1]}»?`:`Which small letter goes with the capital «${l[0]}»?`,o:m.o,a:m.a,why:Y(`Пара: «${l[0]}» и «${l[1]}».`,`Juftlik: «${l[0]}» va «${l[1]}».`,`The pair: «${l[0]}» and «${l[1]}».`)}};
const cInW=(r,w)=>{const x=P(w),inW=[...new Set([...x])],out=LET.map(l=>l[1]).filter(c=>!inW.includes(c));const c=pkR(r,inW);const m=mkO(r,[c,...shR(r,out).slice(0,2)],c);
 return {g:"bukv",t:"choice",q:`Какая буква есть в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida qaysi harf bor?`,qe:`Which letter is in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» есть буква «${c}».`,`«${w[0]}» soʻzida «${c}» harfi bor.`,`The word «${w[0]}» contains the letter «${c}».`)}};
const cSylRead=(r,s,pool)=>{const m=mkO(r,[s,...shR(r,pool.filter(x=>x!==s)).slice(0,2)],s);
 return {g:"slog",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cSylBuild=(r,c,v)=>{const cv=c+v,c2=pkR(r,CON.filter(x=>x!==c)),v2=pkR(r,VOW.filter(x=>x!==v));const m=mkO(r,[cv,c+v2,c2+v],cv);
 return {g:"slog",t:"choice",q:`${c} + ${v} = ?`,o:m.o,a:m.a,why:Y(`Согласная + гласная: ${c} + ${v} = ${cv}.`,`Undosh + unli: ${c} + ${v} = ${cv}.`,`Consonant + vowel: ${c} + ${v} = ${cv}.`)}};
const cClosed=(r,pr)=>{const [cv,c2]=pr,res=cv+c2,oth=shR(r,CON.filter(x=>x!==c2)).map(x=>cv+x);const m=mkO(r,[res,oth[0],oth[1]],res);
 return {g:"slog",t:"choice",q:`${cv} + ${c2} = ?`,o:m.o,a:m.a,why:Y(`Слог из трёх букв: ${cv} + ${c2} = ${res}.`,`Uch harfli boʻgʻin: ${cv} + ${c2} = ${res}.`,`A syllable of three letters: ${cv} + ${c2} = ${res}.`)}};
const cOrder=(r,w)=>{const sy=sylsOf(w);let ord=shR(r,sy.map((_,i)=>i));if(sy.length===2&&ord[0]===0)ord=[1,0];
 return {g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>plain(sy[i])),a:[P(w)],end:"",join:"",hi:WORDS.indexOf(w),why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)}};
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"slova",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cOdd=(r,X)=>{const good=pkR(r,FIRST(X)),others=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,2);const m=mkO(r,[good,...others].map(w=>w[0]),good[0]);
 return {g:"slova",t:"choice",q:`Какое слово начинается на «${X}»?`,qu:`Qaysi soʻz «${X}» bilan boshlanadi?`,qe:`Which word starts with «${X}»?`,o:m.o,a:m.a,why:Y(`На «${X}» начинается слово «${good[0]}».`,`«${X}» bilan «${good[0]}» soʻzi boshlanadi.`,`The word «${good[0]}» starts with «${X}».`)}};
const cGap=(r,w)=>{const x=P(w),i=pkR(r,CLEAN[x]);return {g:"slova",t:"type",q:`Вставьте букву: ${x.slice(0,i)}_${x.slice(i+1)}`,qu:`Harfni qoʻying: ${x.slice(0,i)}_${x.slice(i+1)}`,qe:`Put in the letter: ${x.slice(0,i)}_${x.slice(i+1)}`,a:[x[i]],ns:1,hi:WORDS.indexOf(w),why:Y(`${w[0]} — буква «${x[i]}».`,`${w[0]} — «${x[i]}» harfi.`,`${w[0]} — the letter «${x[i]}».`)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,[0,1,2,3,4,5].filter(i=>i!==pi)).slice(0,2)];return {g:"chit",t:"trp",pi,opts:shR(r,o)}};
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Кто?",`Там ${x}?`,`там ${x}.`,"Там?"]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"chit",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const PUNCTW=["кот","мама","каток","комета","атом","тема"];
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Буквы (14): названия 6 + прописная/строчная 6 + «буква в слове» 2
 shR(r,LET).forEach(l=>out.push(cName(r,l)));
 shR(r,LET).forEach((l,i)=>out.push(cCase(r,l,i<3)));
 shR(r,WORDS.filter(w=>P(w)!=="комета"&&[...new Set([...P(w)])].length<=4)).slice(0,2).forEach(w=>out.push(cInW(r,w)));
 // 2. Слоги (14): чтение слогов 5 + «согласная+гласная» 3 + закрытые 2 + из слогов в слово 4
 shR(r,CVS).slice(0,4).forEach(s=>out.push(cSylRead(r,s,CVS)));out.push(cSylRead(r,pkR(r,VCS),VCS));
 shR(r,CON.flatMap(c=>VOW.map(v=>[c,v]))).slice(0,3).forEach(([c,v])=>out.push(cSylBuild(r,c,v)));
 shR(r,CLOSED).slice(0,2).forEach(p=>out.push(cClosed(r,p)));
 shR(r,WORDS2).slice(0,4).forEach(w=>out.push(cOrder(r,w)));
 // 3. Слова (15): перевод 5 + обратный 1 + чтение 4 + «слово на букву» 3 + пропуск буквы 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>out.push(cTr(r,w)));out.push(cRt(r,ws[5]));
 shR(r,WORDS).slice(0,4).forEach(w=>out.push(cRead(r,w)));
 shR(r,["к","т","м","а"]).slice(0,3).forEach(X=>out.push(cOdd(r,X)));
 shR(r,Object.keys(CLEAN)).slice(0,2).forEach(x=>out.push(cGap(r,findW(x))));
 // 4. Читаем фразы (14): перевод фразы 6 + ответ на «Кто там?» 4 + правильное предложение 4
 [0,1,2,3,4,5].forEach(i=>out.push(cPhr(r,i)));
 shR(r,["кот","мама","Том","Тома"]).forEach(x=>out.push(cAns(r,x)));
 shR(r,PUNCTW).slice(0,4).forEach(x=>out.push(cPunct(r,x)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["bukv","Буквы","Harflar","Letters"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["chit","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cName(r,pkR(r,LET)));                                                  // 1
 T.push(cCase(r,pkR(r,LET),r()<.5));                                           // 2
 {const K=FIRST("к"),k=shR(r,K).slice(0,2+Math.floor(r()*2)),o=shR(r,WORDS.filter(w=>P(w)[0]!=="к")).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова, которые начинаются на «к».",qu:"«к» bilan boshlanadigan hamma soʻzlarni tanlang.",qe:"Choose all the words that start with «к».",o:all.map(w=>w[0]),a:all.map((w,i)=>P(w)[0]==="к"?i:-1).filter(i=>i>=0),why:Y(`На «к» начинаются: ${k.map(w=>w[0]).join(", ")}.`,`«к» bilan boshlanadi: ${k.map(w=>w[0]).join(", ")}.`,`These start with «к»: ${k.map(w=>w[0]).join(", ")}.`)})}  // 3
 T.push(cSylRead(r,pkR(r,CVS),CVS));                                           // 4
 {const w=fresh(WORDS.filter(x=>sylsOf(x).length>=2||P(x).length>=3));const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
  T.push({t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)})}   // 5
 {const good=pkR(r,["мама","тема","атом"].map(findW)),oth=shR(r,["каток","комета","какао","кета"].map(findW)).slice(0,2);const m=mkO(r,[good,...oth].map(w=>P(w)),P(good));
  T.push({t:"choice",q:"В каком слове ударение на первом слоге?",qu:"Qaysi soʻzda urgʻu birinchi boʻgʻinda?",qe:"In which word is the stress on the first syllable?",o:m.o,a:m.a,ns:1,why:Y(`В слове «${good[0]}» ударение на первом слоге: ${good[5]}.`,`«${good[0]}» soʻzida urgʻu birinchi boʻgʻinda: ${good[5]}.`,`In the word «${good[0]}» the stress is on the first syllable: ${good[5]}.`)})}   // 6
 {const w=fresh();T.push(cTr(r,w));}                                           // 7
 {const w=fresh();T.push(cTr(r,w));}                                           // 8
 {const w=fresh();T.push(cRead(r,w));}                                         // 9
 T.push(cOdd(r,pkR(r,["т","м","а"])));                                         // 10
 {const a=fresh(Object.keys(CLEAN).map(findW)),b=fresh(Object.keys(CLEAN).map(findW));T.push(cGap(r,a),cGap(r,b))}   // 11, 12
 T.push(cPhr(r,pkR(r,[0,1,2,3,4,5])));                                         // 13
 {const m=mkO(r,["Том там.","том там.","Том там"],"Том там.");T.push({t:"choice",q:"Имя мальчика — Том. Выберите правильное предложение.",qu:"Oʻgʻil bolaning ismi — Том. Toʻgʻri gapni tanlang.",qe:"The boy's name is Том. Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение и имя начинаются с заглавной буквы; в конце — точка.","Gap va ism bosh harf bilan boshlanadi; oxirida — nuqta.","The sentence and the name start with a capital letter; a full stop at the end.")})}   // 14
 {const m=mkO(r,["Кто там?","Кто там.","кто там?"],"Кто там?");T.push({t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Вопрос: заглавная буква в начале и «?» в конце.","Savol: boshida bosh harf, oxirida «?».","A question: a capital letter at the start and «?» at the end.")})}   // 15
 {const w=fresh(WORDS.filter(x=>sylsOf(x).length>=2&&P(x)!=="мама"&&P(x)!=="какао"));const sy=sylsOf(w).map(plain);T.push({t:"type",q:`${sy.join(" + ")} = ?`,a:[P(w)],ns:1,why:Y(`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`)})}   // 16
 {const m=mkO(r,["Там","Кто","Том"],"Там");T.push({t:"choice",q:"— Кто там? — … мама.",qm:"— Кто там? — … мама.",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y("«Там мама.» — так отвечают на вопрос «Кто там?».","«Там мама.» — «Кто там?» savoliga shunday javob beriladi.","«Там мама.» — this is how we answer «Кто там?».")})}  // 17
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

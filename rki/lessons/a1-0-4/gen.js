/* Генераторы урока A1-0.4: тренажёр (механики «буква», «слог», «слово», «фраза»), тест урока (18 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,LET=E.L.letters,PH=E.L.ph,SYL=E.L.syl1.flat();
const {rdS,rdW,sylsOf,lname,lsnd}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const lc=l=>l[0]+" "+l[1];
const HARD=["Ж","Ш","Ц"],SOFT=["Ч","Щ"];
const letOf=ch=>LET.find(l=>l[0]===ch);
// слова, в которых пропуск буквы даёт единственное слово (проверено по словарю pymorphy3, весь алфавит; без форм и редких слов)
const CLEAN={"зоопарк":[0,1,2,3,4,5,6],"фрукт":[0,1,2,3,4],"огурец":[0,1,2,3,4,5],"плащ":[0],"борщ":[0,1,2],"фото":[1,2],"чашка":[3],"шапка":[1],"ручка":[3]};
// пары «две буквы на выбор» (проверено: вторая буква слова не даёт)
const PAIRS=[["плащ","щ","ш"],["школа","ш","щ"],["час","ч","ц"],["жук","ж","з"],["зоопарк","з","ж"],["борщ","щ","ш"],["ручка","ч","ц"],["огурец","ц","ч"]];
const FIRST=X=>WORDS.filter(w=>P(w)[0]===X);
const cName=(r,l)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const n=lname(l);return {q:`Название буквы — «${n}». Какая буква?`,qu:`Harfning nomi — «${n}». Qaysi harf?`,qe:`The name of the letter is «${n}». Which letter?`,why:Y(`Буква «${lc(l)}» называется «${n}».`,`«${lc(l)}» harfining nomi — «${n}».`,`The letter «${lc(l)}» is called «${n}».`)}}}};
const cSound=(r,l)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const n=lsnd(l);return {q:`Звук «${n}». Какая буква?`,qu:`Tovush «${n}». Qaysi harf?`,qe:`The sound «${n}». Which letter?`,why:Y(`Звук «${n}» — буква «${lc(l)}».`,`«${n}» tovushi — «${lc(l)}» harfi.`,`The sound «${n}» is the letter «${lc(l)}».`)}}}};
const cCase=(r,l,up)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(x=>up?x[0]:x[1]),up?l[0]:l[1]);
 return {g:"bukv",t:"choice",q:up?`Какая прописная (большая) буква соответствует строчной «${l[1]}»?`:`Какая строчная (маленькая) буква соответствует прописной «${l[0]}»?`,qu:up?`Kichik «${l[1]}» harfiga mos bosh harf qaysi?`:`Bosh «${l[0]}» harfiga mos kichik harf qaysi?`,qe:up?`Which capital letter goes with the small «${l[1]}»?`:`Which small letter goes with the capital «${l[0]}»?`,o:m.o,a:m.a,why:Y(`Пара: «${l[0]}» и «${l[1]}».`,`Juftlik: «${l[0]}» va «${l[1]}».`,`The pair: «${l[0]}» and «${l[1]}».`)}};
const cHS=(r,soft)=>{const good=pkR(r,soft?SOFT:HARD),oth=soft?shR(r,HARD).slice(0,2):SOFT.slice();const m=mkO(r,[good,...oth],good);
 return {g:"bukv",t:"choice",q:soft?"Какая буква всегда мягкая?":"Какая буква всегда твёрдая?",qu:soft?"Qaysi harf har doim yumshoq?":"Qaysi harf har doim qattiq?",qe:soft?"Which letter is always soft?":"Which letter is always hard?",o:m.o,a:m.a,why:soft?Y("Ч и Щ — всегда мягкие.","Ч va Щ — har doim yumshoq.","Ч and Щ are always soft."):Y("Ж, Ш и Ц — всегда твёрдые.","Ж, Ш va Ц — har doim qattiq.","Ж, Ш and Ц are always hard.")}};
const cHS2=(r,ch)=>{const soft=SOFT.includes(ch),m=mkO(r,["твёрдая","мягкая"],soft?"мягкая":"твёрдая");
 return {g:"bukv",t:"choice",o:m.o,a:m.a,q:`Буква «${ch}» всегда…`,qu:`«${ch}» harfi har doim…`,qe:`The letter «${ch}» is always…`,why:soft?Y(`«${ch}» — всегда мягкая.`,`«${ch}» — har doim yumshoq.`,`«${ch}» is always soft.`):Y(`«${ch}» — всегда твёрдая.`,`«${ch}» — har doim qattiq.`,`«${ch}» is always hard.`)}};
const cSylRead=(r,s)=>{const m=mkO(r,[s,...shR(r,SYL.filter(x=>x!==s)).slice(0,2)],s);
 return {g:"slog",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cSylBuild=(r,s)=>{const c=s[0],v=s[1],oc=shR(r,SYL.filter(x=>x[1]===v&&x[0]!==c)),ov=shR(r,SYL.filter(x=>x[0]===c&&x[1]!==v));
 const d=[oc[0],ov[0]||oc[1]].filter(Boolean);const m=mkO(r,[s,...d],s);
 return {g:"slog",t:"choice",q:`${c} + ${v} = ?`,o:m.o,a:m.a,why:Y(`Согласная + гласная: ${c} + ${v} = ${s}.`,`Undosh + unli: ${c} + ${v} = ${s}.`,`Consonant + vowel: ${c} + ${v} = ${s}.`)}};
const cCount=(r,w)=>{const n=sylsOf(w).length,m=mkO(r,["1","2","3"],String(n));
 return {g:"slog",t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,pl:1,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)}};
const cOrder=(r,w)=>{const sy=sylsOf(w);let ord=shR(r,sy.map((_,i)=>i));if(ord.every((x,i)=>x===i))ord=ord.slice().reverse();
 return {g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>plain(sy[i])),a:[P(w)],end:"",join:"",hi:WORDS.indexOf(w),why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)}};
const cTr=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
// перевод слова уроков 0.1–0.3 (повторение): строится при показе, язык подсказок может меняться
const OLDW=LESSON.old;
const cTrOld=(r,w)=>{const o=shR(r,[w,...shR(r,OLDW.filter(v=>v!==w)).slice(0,2)]);
 return {g:"slova",t:"choice",qf:()=>({q:`Что значит «${w[0]}»?`,qu:`«${w[0]}» nima degani?`,qe:`What does «${w[0]}» mean?`,o:o.map(v=>tl(v)),a:o.indexOf(w),why:Y(`${w[0]} — ${tl(w)}.`),pl:1,tr:1})}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"slova",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cOdd=(r,X)=>{const good=pkR(r,FIRST(X)),others=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,2);const m=mkO(r,[good,...others].map(w=>w[0]),good[0]);
 return {g:"slova",t:"choice",q:`Какое слово начинается на «${X}»?`,qu:`Qaysi soʻz «${X}» bilan boshlanadi?`,qe:`Which word starts with «${X}»?`,o:m.o,a:m.a,why:Y(`На «${X}» начинается слово «${good[0]}».`,`«${X}» bilan «${good[0]}» soʻzi boshlanadi.`,`The word «${good[0]}» starts with «${X}».`)}};
const cGap=(r,x)=>{const i=pkR(r,CLEAN[x]),w=findW(x);return {g:"slova",t:"type",q:`Вставьте букву: ${x.slice(0,i)}_${x.slice(i+1)}`,qu:`Harfni qoʻying: ${x.slice(0,i)}_${x.slice(i+1)}`,qe:`Put in the letter: ${x.slice(0,i)}_${x.slice(i+1)}`,a:[x[i]],ns:1,hi:WORDS.indexOf(w),why:Y(`${w[0]} — буква «${x[i]}».`,`${w[0]} — «${x[i]}» harfi.`,`${w[0]} — the letter «${x[i]}».`)}};
const cPair=(r,p)=>{const [x,good,bad]=p,i=x.indexOf(good),pat=x.slice(0,i)+"_"+x.slice(i+1),w=findW(x),m=mkO(r,[good,bad],good);
 return {g:"slova",t:"choice",q:`Выберите букву: ${pat}`,qu:`Harfni tanlang: ${pat}`,qe:`Choose the letter: ${pat}`,o:m.o,a:m.a,pl:1,hi:WORDS.indexOf(w),why:Y(`${pat.replace("_","«"+good+"»")} — слово «${w[0]}».`,`«${w[0]}» soʻzi: ${pat.replace("_",good)}.`,`The word «${w[0]}»: ${pat.replace("_",good)}.`)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"chit",t:"trp",pi,opts:shR(r,o)}};
const NAMES=["Зина","Фома","Жанна"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Кто?",`Там ${x}?`,`там ${x}.`,"Как там?"]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"chit",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const cAns2=(r,x)=>{const good=`Там ${x}.`;const bad=x==="жара"?"зима":"жара";const noise=shR(r,["Как там?","Кто там?",`там ${x}.`,`Там ${bad}?`]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"chit",t:"choice",q:"— Как там? — …",qm:"— Как там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Как там?» отвечают: «${good}»`,`«Как там?» (u yerda qanday?) savoliga shunday javob beriladi: «${good}»`,`To «Как там?» (how is it there?) we answer: «${good}»`)}};
const PUNCTW=["школа","зоопарк","жара","зима","плащ","фото"];
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,pl:1,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const cNameCap=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`Там ${x.toLowerCase()}.`,`там ${x}.`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение. Зина, Фома, Жанна — имена.",qu:"Toʻgʻri gapni tanlang. Зина, Фома, Жанна — ismlar.",qe:"Choose the correct sentence. Зина, Фома, Жанна are names.",o:m.o,a:m.a,pl:1,why:Y("Имя пишется с заглавной буквы.","Ism bosh harf bilan yoziladi.","A name is written with a capital letter.")}};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Буквы (14): названия 4 + звуки 3 + прописная/строчная 3 + твёрдая/мягкая 4
 const L1=shR(r,LET);L1.slice(0,4).forEach(l=>out.push(cName(r,l)));L1.slice(4).forEach(l=>out.push(cSound(r,l)));
 shR(r,LET).slice(0,3).forEach((l,i)=>out.push(cCase(r,l,i<2)));
 out.push(cHS(r,true),cHS(r,false));
 shR(r,["Ж","Ч","Ш","Щ","Ц"]).slice(0,2).forEach(ch=>out.push(cHS2(r,ch)));
 // 2. Слоги (14): чтение слога 5 + «согласная+гласная» 3 + счёт слогов 3 + из слогов в слово 3
 shR(r,SYL).slice(0,5).forEach(s=>out.push(cSylRead(r,s)));
 shR(r,SYL).slice(0,3).forEach(s=>out.push(cSylBuild(r,s)));
 shR(r,WORDS).slice(0,3).forEach(w=>out.push(cCount(r,w)));
 shR(r,WORDS.filter(w=>sylsOf(w).length>=2)).slice(0,3).forEach(w=>out.push(cOrder(r,w)));
 // 3. Слова (15): перевод 4 + повторение 1 + обратный 1 + чтение 3 + «слово на букву» 2 + пропуск буквы 2 + «две буквы» 2
 const ws=shR(r,WORDS);ws.slice(0,4).forEach(w=>out.push(cTr(r,w)));out.push(cTrOld(r,pkR(r,OLDW)));out.push(cRt(r,ws[5]));
 shR(r,WORDS).slice(0,3).forEach(w=>out.push(cRead(r,w)));
 shR(r,["ж","з","ф","ч","ш"]).slice(0,2).forEach(X=>out.push(cOdd(r,X)));
 shR(r,Object.keys(CLEAN)).slice(0,2).forEach(x=>out.push(cGap(r,x)));
 shR(r,PAIRS).slice(0,2).forEach(p=>out.push(cPair(r,p)));
 // 4. Читаем фразы (14): перевод фразы 5 + «Кто там?» 2 + «Как там?» 2 + правильное предложение 3 + имя с заглавной 2
 shR(r,PH.map((_,i)=>i)).slice(0,5).forEach(i=>out.push(cPhr(r,i)));
 shR(r,NAMES).slice(0,2).forEach(x=>out.push(cAns(r,x)));
 shR(r,["жара","зима"]).forEach(x=>out.push(cAns2(r,x)));
 shR(r,PUNCTW).slice(0,3).forEach(x=>out.push(cPunct(r,x)));
 shR(r,NAMES).slice(0,2).forEach(x=>out.push(cNameCap(r,x)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["bukv","Буквы","Harflar","Letters"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["chit","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cName(r,pkR(r,LET)));                                                  // 1
 T.push(cSound(r,pkR(r,LET)));                                                 // 2
 T.push(cCase(r,pkR(r,LET),r()<.5));                                           // 3
 T.push(cHS(r,r()<.5));                                                        // 4
 T.push(cHS2(r,pkR(r,["Ж","Ч","Ш","Щ","Ц"])));                                 // 5
 T.push(cSylRead(r,pkR(r,SYL)));                                               // 6
 T.push(cSylBuild(r,pkR(r,SYL)));                                              // 7
 {const X=pkR(r,["ч","ш","ж","з","ф"]),K=FIRST(X),k=shR(r,K).slice(0,2),o=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:`Выберите все слова, которые начинаются на «${X}».`,qu:`«${X}» bilan boshlanadigan hamma soʻzlarni tanlang.`,qe:`Choose all the words that start with «${X}».`,o:all.map(w=>w[0]),a:all.map((w,i)=>P(w)[0]===X?i:-1).filter(i=>i>=0),why:Y(`На «${X}» начинаются: ${k.map(w=>w[0]).join(", ")}.`,`«${X}» bilan boshlanadi: ${k.map(w=>w[0]).join(", ")}.`,`These start with «${X}»: ${k.map(w=>w[0]).join(", ")}.`)})}  // 8
 {const w=fresh();T.push(cCount(r,w));}                                        // 9
 {const good=pkR(r,["школа","ручка","чашка","шапка","фото"].map(findW)),oth=shR(r,["зима","жара","огурец"].map(findW)).slice(0,2);const m=mkO(r,[good,...oth].map(w=>P(w)),P(good));
  T.push({t:"choice",q:"В каком слове ударение на первом слоге?",qu:"Qaysi soʻzda urgʻu birinchi boʻgʻinda?",qe:"In which word is the stress on the first syllable?",o:m.o,a:m.a,ns:1,pl:1,why:Y(`В слове «${good[0]}» ударение на первом слоге: ${good[5]}.`,`«${good[0]}» soʻzida urgʻu birinchi boʻgʻinda: ${good[5]}.`,`In the word «${good[0]}» the stress is on the first syllable: ${good[5]}.`)})}   // 10
 {const w=fresh();T.push(cTr(r,w));}                                           // 11
 {const w=fresh();T.push(cRt(r,w));}                                           // 12
 {const w=fresh();T.push(cRead(r,w));}                                         // 13
 T.push(cPair(r,pkR(r,PAIRS)));                                                // 14

 T.push(cGap(r,pkR(r,Object.keys(CLEAN))));                                    // 15
 T.push(cPhr(r,pkR(r,PH.map((_,i)=>i))));                                      // 16
 {const t=r();T.push(t<.34?cAns(r,pkR(r,NAMES)):t<.67?cAns2(r,pkR(r,["жара","зима"])):cNameCap(r,pkR(r,NAMES)))}   // 17
 T.push(cTrOld(r,pkR(r,OLDW)));                                                // 18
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
 debug:{mkRng,CLEAN,rdW,rdS,PH,PAIRS}
};
});

/* Генераторы урока A1-0.5: тренажёр (механики «буква», «слог», «слово», «фраза»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,LET=E.L.letters,PH=E.L.ph;
const {rdS,rdW,sylsOf,lname,lsnd,stIdx}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const lc=l=>l[0]+" "+l[1];
const HARD=["А","О","У","Э"],SOFT=["Я","Ё","Ю","Е"];
const PAIRS=[["А","Я"],["О","Ё"],["У","Ю"],["Э","Е"]];
const CONS=["м","т","л","н","п","р","б","с"];
const VOWS=["а","я","о","ё","у","ю","э","е"];
const SOFTV=["я","ё","ю","е"],PAIRV={"я":"а","ё":"о","ю":"у","е":"э"};
// слова, в которых пропуск буквы даёт единственное слово (проверено по словарю pymorphy3 по всему алфавиту; позиции в слове с нуля)
const CLEAN={"мясо":[0],"яблоко":[0,1,2,3,4],"юмор":[1,2],"ёлка":[2],"трамвай":[0,1,2,3,4,5],"полёт":[0,1],"поэт":[0,1]};
const FIRST=X=>WORDS.filter(w=>P(w)[0]===X);
const WORDS2=WORDS.filter(w=>sylsOf(w).length>=2);
/* ---------- буквы ---------- */
const cName=(r,l)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(lc),lc(l));
 return {g:"bukv",t:"choice",o:m.o,a:m.a,qf:()=>{const n=lname(l);return {q:`Название буквы — «${n}». Какая буква?`,qu:`Harfning nomi — «${n}». Qaysi harf?`,qe:`The name of the letter is «${n}». Which letter?`,why:Y(`Буква «${lc(l)}» называется «${n}».`,`«${lc(l)}» harfining nomi — «${n}».`,`The letter «${lc(l)}» is called «${n}».`)}}}};
const cCase=(r,l,up)=>{const m=mkO(r,[l,...shR(r,LET.filter(x=>x!==l)).slice(0,2)].map(x=>up?x[0]:x[1]),up?l[0]:l[1]);
 return {g:"bukv",t:"choice",q:up?`Какая прописная (большая) буква соответствует строчной «${l[1]}»?`:`Какая строчная (маленькая) буква соответствует прописной «${l[0]}»?`,qu:up?`Kichik «${l[1]}» harfiga mos bosh harf qaysi?`:`Bosh «${l[0]}» harfiga mos kichik harf qaysi?`,qe:up?`Which capital letter goes with the small «${l[1]}»?`:`Which small letter goes with the capital «${l[0]}»?`,o:m.o,a:m.a,why:Y(`Пара: «${l[0]}» и «${l[1]}».`,`Juftlik: «${l[0]}» va «${l[1]}».`,`The pair: «${l[0]}» and «${l[1]}».`)}};
const cSeries=(r,p,rev)=>{const a=rev?p[1]:p[0],b=rev?p[0]:p[1],pool=(rev?HARD:SOFT).filter(x=>x!==b);const m=mkO(r,[b,...shR(r,pool).slice(0,2)],b);
 return {g:"bukv",t:"choice",q:`Какая буква — пара к «${a}»?`,qu:`«${a}» harfining jufti qaysi harf?`,qe:`Which letter is the pair of «${a}»?`,o:m.o,a:m.a,why:Y(`Пара: «${p[0]}» — «${p[1]}» (после твёрдой — после мягкой).`,`Juftlik: «${p[0]}» — «${p[1]}» (qattiq undoshdan keyin — yumshoq undoshdan keyin).`,`The pair: «${p[0]}» — «${p[1]}» (after a hard consonant — after a soft one).`)}};
const cCons=(r)=>{const m=mkO(r,["Й",...shR(r,["Я","Ё","Ю","Э","Е"]).slice(0,2)],"Й");
 return {g:"bukv",t:"choice",q:"Какая буква — согласная?",qu:"Qaysi harf — undosh?",qe:"Which letter is a consonant?",o:m.o,a:m.a,why:Y("Й — согласная: слога из одной Й не бывает.","Й — undosh: bitta Й dan boʻgʻin boʻlmaydi.","Й is a consonant: a syllable never consists of Й alone.")}};
/* ---------- слоги ---------- */
const cSylRead=(r,c,pool)=>{const vs=shR(r,pool).slice(0,3),v0=vs[0],s=c+v0;const m=mkO(r,vs.map(v=>c+v),s);
 return {g:"slog",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cSylBuild=(r,c,v)=>{const cv=c+v,oth=shR(r,SOFTV.filter(x=>x!==v));const m=mkO(r,[cv,c+PAIRV[v],c+oth[0]],cv);
 return {g:"slog",t:"choice",q:`${c} + ${v} = ?`,o:m.o,a:m.a,why:Y(`Согласная + «двойная» гласная: ${c} + ${v} = ${cv} (${c}′ + ${PAIRV[v]}).`,`Undosh + «qoʻsh» unli: ${c} + ${v} = ${cv} (${c}′ + ${PAIRV[v]}).`,`Consonant + «double» vowel: ${c} + ${v} = ${cv} (${c}′ + ${PAIRV[v]}).`)}};
const cOrder=(r,w)=>{const sy=sylsOf(w);let ord=shR(r,sy.map((_,i)=>i));if(sy.length===2&&ord[0]===0)ord=[1,0];
 return {g:"slog",t:"order",q:"Составьте слово из слогов.",qu:"Boʻgʻinlardan soʻz tuzing.",qe:"Make a word from the syllables.",w:ord.map(i=>sy[i]),pl:ord.map(i=>plain(sy[i])),a:[P(w)],end:"",join:"",hi:WORDS.indexOf(w),why:Y(`Слово: ${w[0]} (${w[5]}).`,`Soʻz: ${w[0]} (${w[5]}).`,`The word: ${w[0]} (${w[5]}).`)}};
const cCount=(r,w)=>{const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
 return {g:"slog",t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)}};
/* ---------- слова ---------- */
const SAMEW=w=>["мой","моя"].includes(P(w));
// два отвлекающих слова: «мой» и «моя» не стоят рядом (оба переводятся «mening / my»), и не к слову «мой/моя»
const dis2=(r,w,pool)=>{const res=[];for(const v of shR(r,(pool||WORDS).filter(x=>x!==w))){if(SAMEW(v)&&(SAMEW(w)||res.some(SAMEW)))continue;res.push(v);if(res.length===2)break}return res};
const cTr=(r,w,pool)=>{const o=[w,...dis2(r,w,pool)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...dis2(r,w)].map(v=>WORDS.indexOf(v));return {g:"slova",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"slova",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cOdd=(r,X)=>{const good=pkR(r,FIRST(X)),others=shR(r,WORDS.filter(w=>P(w)[0]!==X)).slice(0,2);const m=mkO(r,[good,...others].map(w=>w[0]),good[0]);
 return {g:"slova",t:"choice",q:`Какое слово начинается на «${X}»?`,qu:`Qaysi soʻz «${X}» bilan boshlanadi?`,qe:`Which word starts with «${X}»?`,o:m.o,a:m.a,why:Y(`На «${X}» начинается слово «${good[0]}».`,`«${X}» bilan «${good[0]}» soʻzi boshlanadi.`,`The word «${good[0]}» starts with «${X}».`)}};
const cGap=(r,w)=>{const x=P(w),i=pkR(r,CLEAN[x]);return {g:"slova",t:"type",q:`Вставьте букву: ${x.slice(0,i)}_${x.slice(i+1)}`,qu:`Harfni qoʻying: ${x.slice(0,i)}_${x.slice(i+1)}`,qe:`Put in the letter: ${x.slice(0,i)}_${x.slice(i+1)}`,a:[x[i]],ns:1,hi:WORDS.indexOf(w),why:Y(`${w[0]} — буква «${x[i]}».`,`${w[0]} — «${x[i]}» harfi.`,`${w[0]} — the letter «${x[i]}».`)}};
/* ---------- фразы ---------- */
const cPhr=(r,pi,pool)=>{const o=[pi,...shR(r,pool.filter(i=>i!==pi)).slice(0,2)];return {g:"chit",t:"trp",pi,opts:shR(r,o)}};
const cAns=(r,x)=>{const good=`Это ${x}.`;const noise=shR(r,["Кто там?","Там музей?","Там чай?"]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"chit",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const PUNCTW=["музей","чай","меню","ёлка","мясо","яблоко"];
const cPunct=(r,x)=>{const good=`Это ${x}.`;const m=mkO(r,[good,`это ${x}.`,`Это ${x}`],good);
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const cYa=(r)=>{const m=mkO(r,["Это я.","Это Я.","это я."],"Это я.");
 return {g:"chit",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Слово «я» пишут с маленькой буквы, если оно не в начале предложения.","«я» soʻzi gap boshida boʻlmasa, kichik harf bilan yoziladi.","The word «я» is written with a small letter unless it starts a sentence.")}};
const PHALL=[0,1,2,3,4,5,6,7];
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];
 // 1. Буквы (14): названия 5 + прописная/строчная 5 + пары 3 + согласная 1
 shR(r,LET).forEach(l=>out.push(cName(r,l)));
 shR(r,LET).forEach((l,i)=>out.push(cCase(r,l,i<3)));
 shR(r,PAIRS).slice(0,3).forEach((p,i)=>out.push(cSeries(r,p,i===2)));
 out.push(cCons(r));
 // 2. Слоги (14): чтение 4 + «согласная + гласная» 4 + из слогов в слово 3 + сколько слогов 3
 shR(r,["м","т","л","н"]).forEach(c=>out.push(cSylRead(r,c,VOWS)));
 shR(r,CONS).slice(0,4).forEach(c=>out.push(cSylBuild(r,c,pkR(r,SOFTV))));
 shR(r,WORDS2).slice(0,3).forEach(w=>out.push(cOrder(r,w)));
 shR(r,WORDS).slice(0,3).forEach(w=>out.push(cCount(r,w)));
 // 3. Слова (15): перевод 5 + обратный 1 + чтение 4 + «слово на букву» 3 + пропуск буквы 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>out.push(cTr(r,w)));out.push(cRt(r,ws[5]));
 shR(r,WORDS).slice(0,4).forEach(w=>out.push(cRead(r,w)));
 shR(r,["я","э","ю","ё","м","ч"]).slice(0,3).forEach(X=>out.push(cOdd(r,X)));
 shR(r,Object.keys(CLEAN)).slice(0,2).forEach(x=>out.push(cGap(r,findW(x))));
 // 4. Читаем фразы (14): перевод фразы 6 + ответ на «Кто там?» 4 + правильное предложение 4
 shR(r,PHALL).slice(0,6).forEach(i=>out.push(cPhr(r,i,PHALL)));
 shR(r,["я","Юра","Яна","Эмма"]).forEach(x=>out.push(cAns(r,x)));
 shR(r,PUNCTW).slice(0,3).forEach(x=>out.push(cPunct(r,x)));out.push(cYa(r));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["bukv","Буквы","Harflar","Letters"],["slog","Слоги","Boʻgʻinlar","Syllables"],["slova","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["chit","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cName(r,pkR(r,LET)));                                                  // 1
 T.push(cCase(r,pkR(r,LET),r()<.5));                                           // 2
 T.push(cSeries(r,pkR(r,PAIRS),r()<.5));                                       // 3
 {const Y1=WORDS.filter(w=>/й/.test(P(w))),N1=WORDS.filter(w=>!/й/.test(P(w)));const k=shR(r,Y1).slice(0,2+Math.floor(r()*2)),o=shR(r,N1).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова, в которых есть буква «й».",qu:"«й» harfi bor boʻlgan hamma soʻzlarni tanlang.",qe:"Choose all the words that contain the letter «й».",o:all.map(w=>w[0]),a:all.map((w,i)=>/й/.test(P(w))?i:-1).filter(i=>i>=0),why:Y(`Буква «й» есть в словах: ${k.map(w=>w[0]).join(", ")}.`,`«й» harfi bor soʻzlar: ${k.map(w=>w[0]).join(", ")}.`,`These words contain «й»: ${k.map(w=>w[0]).join(", ")}.`)})}  // 4
 T.push(cSylRead(r,pkR(r,["м","т","л","н"]),VOWS));                            // 5
 T.push(cSylBuild(r,pkR(r,CONS),pkR(r,SOFTV)));                                // 6
 {const w=fresh();T.push(cCount(r,w))}                                         // 7
 {const good=pkR(r,["эхо","юмор","мясо","яблоко","ёлка"].map(findW)),oth=shR(r,["поэт","музей","трамвай","меню","полёт"].map(findW)).slice(0,2);const m=mkO(r,[good,...oth].map(w=>P(w)),P(good));
  T.push({t:"choice",q:"В каком слове ударение на первом слоге?",qu:"Qaysi soʻzda urgʻu birinchi boʻgʻinda?",qe:"In which word is the stress on the first syllable?",o:m.o,a:m.a,ns:1,why:Y(`В слове «${good[0]}» ударение на первом слоге: ${good[5]}.`,`«${good[0]}» soʻzida urgʻu birinchi boʻgʻinda: ${good[5]}.`,`In the word «${good[0]}» the stress is on the first syllable: ${good[5]}.`)})}   // 8
 {const w=fresh();T.push(cTr(r,w));}                                           // 9
 {const w=fresh();T.push(cTr(r,w));}                                           // 10
 {const w=fresh();T.push(cRead(r,w));}                                         // 11
 T.push(cOdd(r,pkR(r,["я","э","ю","ё","ч"])));                                 // 12
 {const gw=Object.keys(CLEAN).map(findW);const a=pkR(r,gw),b=pkR(r,gw.filter(x=>x!==a));T.push(cGap(r,a),cGap(r,b))}   // 13, 14
 T.push(cPhr(r,pkR(r,PHALL),PHALL));                                           // 15
 T.push(cYa(r));                                                               // 16
 {const w=fresh(WORDS.filter(x=>sylsOf(x).length>=2&&P(x)!=="яблоко"&&P(x)!=="трамвай"));const sy=sylsOf(w).map(plain);T.push({t:"type",q:`${sy.join(" + ")} = ?`,a:[P(w)],ns:1,hi:WORDS.indexOf(w),why:Y(`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`,`${sy.join(" + ")} = ${w[0]}.`)})}   // 17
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

/* Генераторы урока A1-0.10: тренажёр (механики «алфавит и буквы», «читаем слова», «правила чтения», «интонация», «слова и перевод»), тест урока (18 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,PH=E.L.ph;
const lib=LESSON.lib(E);
const {rdP,PAIR,ALPHA,KIND,OLD,nSyl,stNo,plainW,RDE}=lib;
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const U=c=>c.toUpperCase();
// общий список слов: слова урока + накопленные слова уроков 0.1–0.9 (слово со знаком ударения, uz, en)
const POOL=[];
WORDS.forEach(w=>POOL.push({p:P(w),s:w[0],uz:w[1],en:w[2],n:1}));
OLD.forEach(o=>{const p=plainW(o[0]);if(!POOL.some(x=>x.p===p))POOL.push({p,s:o[0],uz:o[1],en:o[2],n:0})});
const POOLT=POOL.filter(x=>x.p!=="что"&&x.p!=="где"&&x.p!=="здесь"&&x.p!=="хорошо"&&x.p!=="мать");   // слова для вопросов о переводе
const TRP=x=>S.lang==="uz"?x.uz:x.en;
const NEWW=POOL.filter(x=>x.n===1);
const SYL=POOL.map(x=>nSyl(x.s));
const syl=x=>nSyl(x.s);
const NO=x=>stNo(x.s);
const rdX=x=>rdP(x.p);
const qOf2=(a,b,c)=>({q:a,qu:b,qe:c});
// ---------- 1. Алфавит и буквы ----------
const cGapAlpha=(r)=>{const i=Math.floor(r()*(ALPHA.length-4));const seq=ALPHA.slice(i,i+5);const good=seq[2];const oth=shR(r,ALPHA.filter(c=>c!==good&&!seq.includes(c))).slice(0,2);const m=mkO(r,[good,...oth],good);
 const sh=seq.map((c,k)=>k===2?"_":c).join(" ");
 return {g:"ab",t:"choice",q:`Какая буква пропущена: ${sh}`,qu:`Qaysi harf tushib qolgan: ${sh}`,qe:`Which letter is missing: ${sh}`,o:m.o,a:m.a,ns:1,why:Y(`Алфавит: ${seq.join(" ")}.`,`Alifbo: ${seq.join(" ")}.`,`The alphabet: ${seq.join(" ")}.`)}};
const cNext=(r,after)=>{const i=1+Math.floor(r()*(ALPHA.length-3));const c=ALPHA[i],good=after?ALPHA[i+1]:ALPHA[i-1];const oth=shR(r,ALPHA.filter(x=>x!==c&&x!==good&&x!==ALPHA[i+1]&&x!==ALPHA[i-1])).slice(0,2);const m=mkO(r,[good,...oth],good);
 return {g:"ab",t:"choice",q:after?`Какая буква стоит после «${c}»?`:`Какая буква стоит перед «${c}»?`,qu:after?`«${c}» dan keyin qaysi harf turadi?`:`«${c}» dan oldin qaysi harf turadi?`,qe:after?`Which letter comes after «${c}»?`:`Which letter comes before «${c}»?`,o:m.o,a:m.a,ns:1,why:Y(`В алфавите: ${ALPHA[i-1]} ${c} ${ALPHA[i+1]}.`,`Alifboda: ${ALPHA[i-1]} ${c} ${ALPHA[i+1]}.`,`In the alphabet: ${ALPHA[i-1]} ${c} ${ALPHA[i+1]}.`)}};
const KN=["Гласная","Согласная","Знак"];
const cKind=(r)=>{const c=pkR(r,ALPHA);const k=KIND[c];const m=mkO(r,KN,KN[k-1]);
 return {g:"ab",t:"choice",q:`Какая это буква: «${c}»?`,qu:`Bu qanday harf: «${c}»?`,qe:`What kind of letter is «${c}»?`,o:m.o,a:m.a,ns:1,why:Y(`${c} — ${KN[k-1].toLowerCase()}.`,`${c} — ${["unli","undosh","belgi"][k-1]}.`,`${c} is ${["a vowel","a consonant","a sign"][k-1]}.`)}};
const cWhich=(r,k)=>{const good=pkR(r,ALPHA.filter(c=>KIND[c]===k)),oth=shR(r,ALPHA.filter(c=>KIND[c]!==k)).slice(0,2);const m=mkO(r,[good,...oth],good);
 const nm=[["гласная","unli","a vowel"],["согласная","undosh","a consonant"],["знак (не звук)","belgi (tovush emas)","a sign (not a sound)"]][k-1];
 return {g:"ab",t:"choice",q:`Какая из букв — ${nm[0]}?`,qu:`Qaysi harf — ${nm[1]}?`,qe:`Which of the letters is ${nm[2]}?`,o:m.o,a:m.a,ns:1,why:Y(`${good} — ${nm[0]}.`,`${good} — ${nm[1]}.`,`${good} is ${nm[2]}.`)}};
// ---------- 2. Читаем слова ----------
const cSylN=(r,x)=>{const n=syl(x);const m=mkO(r,["1","2","3"],String(n));
 return {g:"rd",t:"choice",q:`Сколько слогов в слове «${plainW(x.s)}»?`,qu:`«${plainW(x.s)}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${plainW(x.s)}»?`,o:m.o,a:m.a,why:Y(`В слове «${plainW(x.s)}» ${pl(n,"слог","слога","слогов")}: столько, сколько гласных букв.`,`«${plainW(x.s)}» soʻzida ${n} ta boʻgʻin bor: nechta unli harf — shuncha boʻgʻin.`,`The word «${plainW(x.s)}» has ${n} syllable${n===1?"":"s"}: as many as vowel letters.`)}};
const cStress=(r,x)=>{const n=syl(x),k=NO(x);const m=mkO(r,n===2?["1","2"]:["1","2","3"],String(k));
 return {g:"rd",t:"choice",q:`Какой слог ударный в слове «${plainW(x.s)}»?`,qu:`«${plainW(x.s)}» soʻzida qaysi boʻgʻin urgʻuli?`,qe:`Which syllable is stressed in the word «${plainW(x.s)}»?`,o:m.o,a:m.a,ns:1,why:Y(`В слове «${plainW(x.s)}» ударный ${k}-й слог: ${x.s}.`,`«${plainW(x.s)}» soʻzida ${k}-boʻgʻin urgʻuli: ${x.s}.`,`In the word «${plainW(x.s)}» syllable ${k} is stressed: ${x.s}.`)}};
const cReadW=(r,x)=>{const pool=POOL.filter(v=>v!==x&&rdX(v)!==rdX(x)&&rdP(v.p)!==v.p);const o=[x,...shR(r,pool).slice(0,2)];const m=mkO(r,o.map(v=>plainW(v.s)),plainW(x.s));
 return {g:"rd",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const t=rdX(x);return {q:`Слово читается «${t}». Какое слово?`,qu:`Soʻz «${t}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${t}». Which word?`,why:Y(`«${t}» = «${plainW(x.s)}».`,`«${t}» = «${plainW(x.s)}».`,`«${t}» = «${plainW(x.s)}».`)}}}};
const cWhichN=(r,n)=>{const good=pkR(r,POOL.filter(x=>syl(x)===n)),oth=shR(r,POOL.filter(x=>syl(x)!==n&&syl(x)<=3)).slice(0,2);const m=mkO(r,[good,...oth].map(x=>plainW(x.s)),plainW(good.s));
 return {g:"rd",t:"choice",q:`В каком слове ${pl(n,"слог","слога","слогов")}?`,qu:`Qaysi soʻzda ${n} ta boʻgʻin bor?`,qe:`Which word has ${n} syllable${n===1?"":"s"}?`,o:m.o,a:m.a,ns:1,why:Y(`В слове «${plainW(good.s)}» ${pl(n,"слог","слога","слогов")}: ${good.s}.`,`«${plainW(good.s)}» soʻzida ${n} ta boʻgʻin bor.`,`The word «${plainW(good.s)}» has ${n} syllable${n===1?"":"s"}.`)}};
// ---------- 3. Правила чтения ----------
const RO=["молоко","голова","собака","окно","вода","дорога","огурец","комета"];            // слова с безударной О в первом слоге
const RE=["река","весна","сестра","цветок","метро","ресторан"];                                       // слова с одной безударной Е
const cRedO=(r,w)=>{const m=mkO(r,["А","О","Ы"],"А");
 return {g:"rl",t:"choice",q:`Как читается первая безударная «о» в слове «${w}»?`,qu:`«${w}» soʻzida birinchi urgʻusiz «о» qanday oʻqiladi?`,qe:`How is the first unstressed «о» read in the word «${w}»?`,o:m.o,a:m.a,ns:1,why:Y(`Безударная О читается как А: ${stW(w)}.`,`Urgʻusiz О — А kabi oʻqiladi: ${stW(w)}.`,`Unstressed О is read as А: ${stW(w)}.`)}};
const stW=p=>{const x=POOL.find(v=>v.p===p);return x?x.s:p};
const cRedE=(r,w)=>{const m=mkO(r,["И","Е","Э"],"И");
 return {g:"rl",t:"choice",q:`Как читается безударная «е» в слове «${w}»?`,qu:`«${w}» soʻzida urgʻusiz «е» qanday oʻqiladi?`,qe:`How is the unstressed «е» read in the word «${w}»?`,o:m.o,a:m.a,ns:1,why:Y(`Безударная Е читается как И: ${stW(w)}.`,`Urgʻusiz Е — И kabi oʻqiladi: ${stW(w)}.`,`Unstressed Е is read as И: ${stW(w)}.`)}};
const VD=PAIR.map(x=>x[0]),VL=PAIR.map(x=>x[1]);
const PR={};PAIR.forEach(x=>{PR[x[0]]=x[1];PR[x[1]]=x[0]});
const ENDW=POOL.filter(x=>VD.includes(x.p.slice(-1)));
const NOENDW=POOL.filter(x=>!VD.includes(x.p.slice(-1)));
const third=(r,not)=>pkR(r,VL.filter(x=>!not.includes(x)));
const cHeard=(r,x)=>{const l=x.p.slice(-1),h=PR[l];const m=mkO(r,[h,l,third(r,[h])],h);
 return {g:"rl",t:"choice",q:`Какую согласную мы слышим в конце слова «${plainW(x.s)}»?`,qu:`«${plainW(x.s)}» soʻzining oxirida qaysi undoshni eshitamiz?`,qe:`Which consonant do we hear at the end of the word «${plainW(x.s)}»?`,o:m.o,a:m.a,ns:1,why:Y(`В конце слова «${l}» читается как «${h}».`,`Soʻz oxirida «${l}» — «${h}» kabi oʻqiladi.`,`At the end of a word «${l}» is read as «${h}».`)}};
const cHeardT=(r,x)=>{const l=x.p.slice(-1),h=PR[l];
 return {g:"rl",t:"type",q:`Впишите согласную, которую слышим вместо последней буквы в слове «${plainW(x.s)}»`,qu:`«${plainW(x.s)}» soʻzida oxirgi harf oʻrnida eshitiladigan undoshni yozing`,qe:`Type the consonant we hear in place of the last letter of the word «${plainW(x.s)}»`,a:[h],ns:1,why:Y(`В конце слова «${l}» читается как «${h}».`,`Soʻz oxirida «${l}» — «${h}» kabi oʻqiladi.`,`At the end of a word «${l}» is read as «${h}».`)}};
const YI=[["жираф","[жыраф]","[жираф]"],["цирк","[цырк]","[цирк]"],["цифра","[цыфра]","[цифра]"],["машина","[машына]","[машина]"],["лыжи","[лыжы]","[лыжи]"],["щи","[щи]","[щы]"],["ужин","[ужын]","[ужин]"]];
const cYI=(r,t)=>{const m=mkO(r,[t[1],t[2]],t[1]);
 return {g:"rl",t:"choice",q:`Как читается слово «${t[0]}»?`,qu:`«${t[0]}» soʻzi qanday oʻqiladi?`,qe:`How is the word «${t[0]}» read?`,o:m.o,a:m.a,ns:1,why:t[0]==="щи"?Y("Щ всегда мягкая: щи читается [щи].","Щ doim yumshoq: щи [щи] deb oʻqiladi.","Щ is always soft: щи is read [щи]."):Y(`Ж, Ш, Ц всегда твёрдые: после них И читается как Ы. ${t[0]} — ${t[1]}.`,`Ж, Ш, Ц doim qattiq: ulardan keyin И — Ы kabi oʻqiladi. ${t[0]} — ${t[1]}.`,`Ж, Ш, Ц are always hard: after them И is read as Ы. ${t[0]} — ${t[1]}.`)}};
const GL=[["ден_","ь","день"],["учител_","ь","учитель"],["пись_мо","ь","письмо"],["под_езд","ъ","подъезд"],["об_ект","ъ","объект"],["об_ём","ъ","объём"],["р_ба","ы","рыба"],["кр_ша","ы","крыша"],["ж_раф","и","жираф"],["ц_фра","и","цифра"],["маш_на","и","машина"]];
const cGap=(r,g)=>{const m=mkO(r,["Ь","Ъ","Ы","И"],U(g[1]));
 const why={ь:Y(`${g[2]} — Ь: согласная мягкая.`,`${g[2]} — Ь: undosh yumshoq.`,`${g[2]} — Ь: the consonant is soft.`),ъ:Y(`${g[2]} — Ъ: после приставки перед Е, Ё, Ю, Я.`,`${g[2]} — Ъ: prefiksdan keyin Е, Ё, Ю, Я oldida.`,`${g[2]} — Ъ: after a prefix before Е, Ё, Ю, Я.`),ы:Y(`${g[2]} — Ы: после твёрдой согласной.`,`${g[2]} — Ы: qattiq undoshdan keyin.`,`${g[2]} — Ы: after a hard consonant.`),и:Y(`${g[2]} — И: после Ж, Ш, Ц пишем И, а слышим [ы].`,`${g[2]} — И: Ж, Ш, Ц dan keyin И yoziladi, [ы] eshitiladi.`,`${g[2]} — И: after Ж, Ш, Ц we write И and hear [ы].`)}[g[1]];
 return {g:"rl",t:"choice",q:`Какая буква нужна: ${g[0]}`,qu:`Qaysi harf kerak: ${g[0]}`,qe:`Which letter is needed: ${g[0]}`,o:m.o,a:m.a,ns:1,why}};
const cChto=(r)=>{const m=mkO(r,["[што]","[чтот]","[чето]"],"[што]");
 return {g:"rl",t:"choice",q:"Как читается слово «что»?",qu:"«что» soʻzi qanday oʻqiladi?",qe:"How is the word «что» read?",o:m.o,a:m.a,ns:1,why:Y("Что читается [што]: запомните слово целиком.","Что [што] deb oʻqiladi: soʻzni butunligicha yodlang.","Что is read [што]: remember the word as a whole.")}};
// ---------- 4. Интонация ----------
const SENT=[
 ["Там ма'ма.",1],["Э'то сло'во.",1],["Здесь дом.",1],["Там щи.",1],["Там ёж.",1],["Э'то дом.",1],["Там цветок.",1],["Там обе'д.",1],
 ["Кто там?",2],["Что э'то?",2],["Где дом?",2],["Где сло'во?",2],["Где ёж?",2],["Кто э'то?",2],["Где щи?",2],["Где обе'д?",2],
 ["Там ма'ма?",3],["Э'то бу'ква?",3],["Там щи?",3],["Э'то ёж?",3],["Там цветок?",3],["Э'то дом?",3],["Там дом?",3],["Э'то сло'во?",3]
];
const IKL=["ИК-1","ИК-2","ИК-3"];
const cIK=(r,s)=>{const m=mkO(r,IKL,IKL[s[1]-1]);
 return {g:"ik",t:"choice",q:`Какая мелодия у предложения «${s[0]}»?`,qu:`«${s[0]}» gapining ohangi qanday?`,qe:`What is the melody of the sentence «${s[0]}»?`,o:m.o,a:m.a,ns:1,why:[Y("ИК-1: точка, голос вниз.","ИК-1: nuqta, ovoz pasayadi.","ИК-1: a full stop, the voice goes down."),Y("ИК-2: вопрос со словом кто, что, где; высоко на этом слове, потом вниз.","ИК-2: кто, что, где bilan savol; shu soʻzda baland, soʻng past.","ИК-2: a question with кто, что, где; high on that word, then down."),Y("ИК-3: вопрос без такого слова; голос вверх на нужном слове.","ИК-3: bunday soʻzsiz savol; kerakli soʻzda ovoz koʻtariladi.","ИК-3: a question without such a word; the voice goes up on the right word.")][s[1]-1]}};
const cPick=(r,k)=>{const good=pkR(r,SENT.filter(s=>s[1]===k)),oth=[pkR(r,SENT.filter(s=>s[1]!==k&&s[1]===(k%3)+1)),pkR(r,SENT.filter(s=>s[1]!==k&&s[1]===((k+1)%3)+1))];const m=mkO(r,[good,...oth].map(s=>s[0]),good[0]);
 const nm=[["ИК-1 (точка, голос вниз)","ИК-1 (nuqta, ovoz pasayadi)","ИК-1 (a full stop, the voice goes down)"],["ИК-2 (вопрос со словом кто, что, где)","ИК-2 (кто, что, где bilan savol)","ИК-2 (a question with кто, что, где)"],["ИК-3 (вопрос без такого слова)","ИК-3 (bunday soʻzsiz savol)","ИК-3 (a question without such a word)"]][k-1];
 return {g:"ik",t:"choice",q:`Какое предложение — ${nm[0]}?`,qu:`Qaysi gap — ${nm[1]}?`,qe:`Which sentence is ${nm[2]}?`,o:m.o,a:m.a,ns:1,why:Y(`«${good[0]}» — ${IKL[k-1]}.`,`«${good[0]}» — ${IKL[k-1]}.`,`«${good[0]}» is ${IKL[k-1]}.`)}};
// предложение без знака в конце + стрелка голоса → предложение со знаком
const SP=[["Там щи",1],["Там щи",3],["Кто там",2],["Э'то ёж",3],["Э'то ёж",1],["Где дом",2],["Здесь дом",1],["Там ма'ма",3],["Там ма'ма",1],["Что э'то",2],["Там цветок",3],["Э'то бу'ква",3]];
const cMark=(r,s)=>{const sign=s[1]===3?"?":s[1]===2?"?":".";const ar=s[1]===3?"↗":"↘";const good=s[0]+sign;const wrong=s[0]+(sign==="?"?".":"?");const low=s[0][0].toLowerCase()+s[0].slice(1)+sign;const m=mkO(r,[good,wrong,low],good);
 return {g:"ik",t:"choice",q:`Голос: ${s[0]} ${ar}. Какое предложение верное?`,qu:`Ovoz: ${s[0]} ${ar}. Qaysi gap toʻgʻri?`,qe:`The voice: ${s[0]} ${ar}. Which sentence is correct?`,o:m.o,a:m.a,ns:1,why:s[1]===2?Y("Вопрос со словом кто, что, где (ИК-2) — всегда «?».","кто, что, где bilan savol (ИК-2) — doim «?».","A question with кто, что, где (ИК-2) always has «?»."):s[1]===3?Y("Голос вверх (ИК-3): в конце «?».","Ovoz koʻtariladi (ИК-3): oxirida «?».","The voice goes up (ИК-3): «?» at the end."):Y("Голос вниз (ИК-1): в конце точка.","Ovoz pasayadi (ИК-1): oxirida nuqta.","The voice goes down (ИК-1): a full stop at the end.")}};
const ANSW=["ма'ма","друг","брат","учи'тель"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`Там ${x}?`,"Кто там?"],good);
 return {g:"ik",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,ns:1,why:Y(`Ответ — сообщение (ИК-1): «${good}»`,`Javob — xabar (ИК-1): «${good}»`,`The answer is a statement (ИК-1): «${good}»`)}};
// ---------- 5. Слова и перевод ----------
const CLASH=[["сын","мальчик"],["ёлка","дерево"],["ужин","обед","завтрак"]];   // близкие по переводу слова: не ставить рядом в вариантах
const clash=(x,v)=>CLASH.some(g=>g.includes(x.p)&&g.includes(v.p));
const cTr=(r,x,pool)=>{const o=[x,...shR(r,(pool||POOLT).filter(v=>v!==x&&!clash(x,v))).slice(0,2)].map(v=>POOL.indexOf(v));return {g:"sl",t:"tr2",wi:POOL.indexOf(x),opts:shR(r,o)}};
const cRt=(r,x)=>{const o=[x,...shR(r,POOLT.filter(v=>v!==x&&!clash(x,v))).slice(0,2)].map(v=>POOL.indexOf(v));return {g:"sl",t:"rt2",wi:POOL.indexOf(x),opts:shR(r,o)}};
const cPhr=(r,pi,g)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:g||"sl",t:"trp",pi,opts:shR(r,o)}};
const cLetter=(r,X)=>{const has=POOLT.filter(w=>w.p.includes(X)),no=POOLT.filter(w=>!w.p.includes(X));const good=pkR(r,has),oth=shR(r,no).slice(0,2);const m=mkO(r,[good,...oth].map(w=>plainW(w.s)),plainW(good.s));
 return {g:"sl",t:"choice",q:`В каком слове есть буква «${X}»?`,qu:`Qaysi soʻzda «${X}» harfi bor?`,qe:`Which word has the letter «${X}»?`,o:m.o,a:m.a,ns:1,why:Y(`Буква «${X}» есть в слове «${plainW(good.s)}».`,`«${X}» harfi «${plainW(good.s)}» soʻzida bor.`,`The letter «${X}» is in the word «${plainW(good.s)}».`)}};
const kq=raw=>{const q=raw.qf?Object.assign({},raw,raw.qf()):raw;return JSON.stringify([q.q,q.why,q.wi,q.pi,q.o?q.o.slice().sort():0,q.opts?q.opts.slice().sort():0])};
const MN=POOL.filter(x=>syl(x)>=2&&syl(x)<=3);
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];const seen=new Set();
 const A=fn=>{let raw;for(let i=0;i<60;i++){raw=fn();const k=kq(raw);if(!seen.has(k)){seen.add(k);break}}out.push(raw)};
 // 1. Алфавит и буквы (14): пропущенная буква 5 + после/перед 3 + вид буквы 4 + какая из букв 2
 for(let i=0;i<5;i++)A(()=>cGapAlpha(r));
 A(()=>cNext(r,true));A(()=>cNext(r,true));A(()=>cNext(r,false));
 for(let i=0;i<4;i++)A(()=>cKind(r));
 A(()=>cWhich(r,1));A(()=>cWhich(r,3));
 // 2. Читаем слова (14): слоги 5 + ударение 3 + чтение → слово 3 + в каком слове N слогов 3
 shR(r,POOL.filter(x=>syl(x)<=3)).slice(0,5).forEach(x=>A(()=>cSylN(r,x)));
 shR(r,MN).slice(0,3).forEach(x=>A(()=>cStress(r,x)));
 shR(r,POOL.filter(x=>rdP(x.p)!==x.p)).slice(0,3).forEach(x=>A(()=>cReadW(r,x)));
 [1,2,3].forEach(n=>A(()=>cWhichN(r,n)));
 // 3. Правила чтения (14): безударная О 2 + безударная Е 2 + оглушение 2 + оглушение (ввод) 2 + И или Ы 2 + Ь Ъ Ы И 3 + «что» 1
 shR(r,RO).slice(0,2).forEach(w=>A(()=>cRedO(r,w)));shR(r,RE).slice(0,2).forEach(w=>A(()=>cRedE(r,w)));
 shR(r,ENDW).slice(0,2).forEach(x=>A(()=>cHeard(r,x)));shR(r,ENDW).slice(2,4).forEach(x=>A(()=>cHeardT(r,x)));
 shR(r,YI).slice(0,2).forEach(t=>A(()=>cYI(r,t)));
 shR(r,GL).slice(0,3).forEach(g=>A(()=>cGap(r,g)));
 A(()=>cChto(r));
 // 4. Интонация (14): мелодия 4 + какое предложение 3 + знак по голосу 3 + ответ на «Кто там?» 2 + перевод фразы 2
 shR(r,SENT).slice(0,4).forEach(s=>A(()=>cIK(r,s)));
 [1,2,3].forEach(k=>A(()=>cPick(r,k)));
 shR(r,SP).slice(0,3).forEach(s=>A(()=>cMark(r,s)));
 shR(r,ANSW).slice(0,2).forEach(x=>A(()=>cAns(r,x)));
 shR(r,PH.map((_,i)=>i)).slice(0,2).forEach(i=>A(()=>cPhr(r,i,"ik")));
 // 5. Слова и перевод (14): перевод 5 + обратный 3 + фраза 3 + буква в слове 3
 const ws=shR(r,POOLT.filter(x=>x.n===1)).slice(0,3).concat(shR(r,POOLT.filter(x=>x.n===0)).slice(0,2));
 ws.forEach(x=>A(()=>cTr(r,x)));
 shR(r,POOLT).slice(0,3).forEach(x=>A(()=>cRt(r,x)));
 shR(r,PH.map((_,i)=>i)).slice(2,5).forEach(i=>A(()=>cPhr(r,i)));
 shR(r,["щ","ц","ъ","ь","ы","ж","ш","ч","х","ф"]).slice(0,3).forEach(X=>A(()=>cLetter(r,X)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["ab","Алфавит и буквы","Alifbo va harflar","Alphabet and letters"],["rd","Читаем слова","Soʻzlarni oʻqiymiz","Reading words"],["rl","Правила чтения","Oʻqish qoidalari","Reading rules"],["ik","Интонация","Intonatsiya","Intonation"],["sl","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
const MIS={"обед":"абед","ответ":"атвет","вопрос":"вапрос","хорошо":"харашо","цветок":"цветак","дерево":"дирево","друг":"друк","хлеб":"хлеп","сад":"сат","нож":"нош","зуб":"зуп","ёж":"ёш","подъезд":"подезд","завтрак":"зафтрак"};
const cSpell=(r,x)=>{const b=MIS[x.p];const m=mkO(r,[x.p,b],x.p);
 return {g:"rl",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const t=S.lang==="ru"?"":TRP(x);return {q:"Выберите правильное написание"+(t?` (${t}).`:"."),qu:`Toʻgʻri yozilishini tanlang (${t}).`,qe:`Choose the correct spelling (${t}).`}},why:Y(`Правильно: ${x.p}. Пишем так, как в словаре.`,`Toʻgʻrisi: ${x.p}. Lugʻatdagidek yoziladi.`,`Correct: ${x.p}. We write it as in the word list.`)}};
const SPELLW=POOL.filter(x=>MIS[x.p]);
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||POOL;const c=pool.filter(w=>!used.has(w.p));const w=pkR(r,c.length?c:pool);used.add(w.p);return w};
 T.push(cGapAlpha(r));                                                         // 1 алфавит
  T.push(cSylN(r,fresh(POOL.filter(x=>syl(x)<=3))));                           // 3 слоги
 T.push(cStress(r,fresh(MN)));                                                 // 4 ударение
 T.push(r()<.5?cRedO(r,pkR(r,RO)):cRedE(r,pkR(r,RE)));                        // 5 безударные гласные
 T.push(cReadW(r,fresh(POOL.filter(x=>rdP(x.p)!==x.p))));                     // 6 чтение → слово
 T.push(cYI(r,pkR(r,YI)));                                                     // 7 И или Ы
 T.push(cGap(r,pkR(r,GL)));                                                    // 8 Ь Ъ Ы И
 T.push(cHeard(r,fresh(ENDW)));                                                // 9 оглушение
 {const k=shR(r,ENDW).slice(0,2+Math.floor(r()*2)),o=shR(r,NOENDW.filter(x=>!k.includes(x))).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(w.p));
  T.push({t:"many",q:"Выберите все слова, в которых в конце слышится глухая согласная вместо звонкой.",qu:"Oxirida jarangli undosh oʻrnida jarangsiz undosh eshitiladigan hamma soʻzlarni tanlang.",qe:"Choose all the words in which a voiceless consonant is heard at the end instead of a voiced one.",o:all.map(w=>plainW(w.s)),a:all.map((w,i)=>ENDW.includes(w)?i:-1).filter(i=>i>=0),ns:1,why:Y(`Звонкая буква в конце: ${k.map(w=>plainW(w.s)).join(", ")}.`,`Oxirida jarangli harf: ${k.map(w=>plainW(w.s)).join(", ")}.`,`A voiced letter at the end: ${k.map(w=>plainW(w.s)).join(", ")}.`)})}   // 10
 T.push(cSpell(r,fresh(SPELLW)));                                              // 11 написание
 {const x=fresh(NEWW);T.push(cTr(r,x,POOLT.filter(v=>v.n===1)));}             // 12 перевод нового слова
  T.push(cIK(r,pkR(r,SENT)));                                                   // 14 мелодия
 T.push(cPick(r,1+Math.floor(r()*3)));                                         // 15 какое предложение
 T.push(cMark(r,pkR(r,SP)));                                                   // 16 знак по голосу
 T.push(cPhr(r,pkR(r,PH.map((_,i)=>i))));                                      // 17 перевод фразы
 T.push(cAns(r,pkR(r,ANSW)));                                                  // 18 ответ
 {const qs=shR(r,SENT.filter(s=>s[1]>1)).slice(0,2),as=shR(r,SENT.filter(s=>s[1]===1)).slice(0,3);const all=shR(r,[...qs,...as]);
  T.push({t:"many",q:"Выберите все вопросы (в конце «?»).",qu:"Hamma savollarni tanlang (oxirida «?»).",qe:"Choose all the questions (with «?» at the end).",o:all.map(s=>s[0]),a:all.map((s,i)=>s[1]>1?i:-1).filter(i=>i>=0),ns:1,why:Y("Вопрос — это предложение со знаком «?» в конце.","Savol — oxirida «?» belgisi boʻlgan gap.","A question is a sentence with «?» at the end.")})}      // 19
 T.push(cChto(r));                                                             // 20 что
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr2"){const x=POOL[q.wi];const ru=plainW(x.s);return {t:"choice",q:`Что значит «${ru}»?`,qu:`«${ru}» nima degani?`,qe:`What does «${ru}» mean?`,o:q.opts.map(i=>TRP(POOL[i])),a:q.opts.indexOf(q.wi),why:Y(`${ru} — ${TRP(x)}.`),pl:1,tr:1}}
 if(q.t==="rt2"){const x=POOL[q.wi];const t=TRP(x);return {t:"choice",q:`Какое слово значит «${t}»?`,qu:`Qaysi soʻz «${t}» maʼnosini bildiradi?`,qe:`Which word means «${t}»?`,o:q.opts.map(i=>plainW(POOL[i].s)),a:q.opts.indexOf(q.wi),why:Y(`${plainW(x.s)} — ${t}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["ab","rd","rl","ik","sl"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,4)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,POOL,SENT,SP,YI,GL,ENDW,NOENDW,MIS,rdP,PH,resolve}
};
});

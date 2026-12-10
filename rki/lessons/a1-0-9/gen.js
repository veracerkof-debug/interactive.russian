/* Генераторы урока A1-0.9: тренажёр (механики «звонкие и глухие», «оглушение», «знак Ъ», «слова», «фразы»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,PH=E.L.ph;
const {rdS,rdW,rdP,sylsOf,PAIR}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const U=c=>c.toUpperCase();
const VD=PAIR.map(x=>x[0]),VL=PAIR.map(x=>x[1]);                  // звонкие и глухие буквы пар
const PR={};PAIR.forEach(x=>{PR[x[0]]=x[1];PR[x[1]]=x[0]});     // пара буквы в обе стороны
const NOPAIR=["м","н","л","р","й","х","ц","ч","щ"];
// слова с оглушением на конце: последняя буква звонкая
const ENDV=WORDS.filter(w=>VD.includes(P(w).slice(-1)));
const NOENDV=WORDS.filter(w=>!VD.includes(P(w).slice(-1)));
// слова с оглушением перед глухой: [слово, звонкая буква]
const BEFV=[["сказка","з"],["завтрак","в"],["лодка","д"],["ложка","ж"]];
// написание: слово → ошибочная запись с глухой буквой (слов, у которых ошибочная запись — настоящее слово, здесь нет: глаз/глас, год/гот, лодка/лотка не берём)
const MIS={"друг":"друк","хлеб":"хлеп","сад":"сат","нож":"нош","зуб":"зуп","ложка":"лошка","сказка":"скаска","завтрак":"зафтрак"};
const SPELLW=WORDS.filter(w=>MIS[P(w)]);
const HW=WORDS.filter(w=>/ъ/.test(P(w))),NOHW=WORDS.filter(w=>!/ъ/.test(P(w)));
const TRW={};WORDS.forEach(w=>{TRW[P(w)]=[w[1],w[2]]});
const AO=(r,good,pool,n)=>{const o=[good,...shR(r,pool.filter(x=>x!==good)).slice(0,n)];return mkO(r,o,good)};
const qOf=(a,b,c)=>({q:a,qu:b,qe:c});
// ---------- 1. Звонкие и глухие ----------
const cPairQ=(r)=>{const l=pkR(r,VD.concat(VL)),good=PR[l];const oth=shR(r,VD.concat(VL).filter(x=>x!==l&&x!==good)).slice(0,2);const mm=mkO(r,[good,...oth].map(U),U(good));
 const v=VD.includes(l)?l:good,w=VD.includes(l)?good:l;
 return {g:"zg",t:"choice",q:`Какая буква — пара к букве «${U(l)}»?`,qu:`«${U(l)}» harfining jufti qaysi harf?`,qe:`Which letter is the pair of the letter «${U(l)}»?`,o:mm.o,a:mm.a,why:Y(`Пара: ${U(v)} — ${U(w)}.`,`Juftlik: ${U(v)} — ${U(w)}.`,`The pair: ${U(v)} — ${U(w)}.`)}};
const cVoicedL=(r)=>{const l=pkR(r,VD.concat(VL)),v=VD.includes(l);const m=mkO(r,["Звонкая","Глухая"],v?"Звонкая":"Глухая");
 return {g:"zg",t:"choice",q:`Согласная «${U(l)}» звонкая или глухая?`,qu:`«${U(l)}» undoshi jarangli yoki jarangsizmi?`,qe:`Is the consonant «${U(l)}» voiced or voiceless?`,o:m.o,a:m.a,why:v?Y(`${U(l)} — звонкая: горло дрожит. Пара — ${U(PR[l])}.`,`${U(l)} — jarangli: boʻgʻiz titraydi. Jufti — ${U(PR[l])}.`,`${U(l)} is voiced: the throat vibrates. Its pair is ${U(PR[l])}.`):Y(`${U(l)} — глухая: горло не дрожит. Пара — ${U(PR[l])}.`,`${U(l)} — jarangsiz: boʻgʻiz titramaydi. Jufti — ${U(PR[l])}.`,`${U(l)} is voiceless: the throat does not vibrate. Its pair is ${U(PR[l])}.`)}};
const cVoicedS=(r,voiced)=>{const l=pkR(r,voiced?VD:VL),oth=shR(r,voiced?VL:VD).slice(0,2);const A=pkR(r,["а","о","у"]);const m=mkO(r,[l,...oth].map(c=>c+A),l+A);
 return {g:"zg",t:"choice",q:voiced?"Какой слог начинается со звонкой согласной (горло дрожит)?":"Какой слог начинается с глухой согласной (горло не дрожит)?",qu:voiced?"Qaysi boʻgʻin jarangli undosh bilan boshlanadi (boʻgʻiz titraydi)?":"Qaysi boʻgʻin jarangsiz undosh bilan boshlanadi (boʻgʻiz titramaydi)?",qe:voiced?"Which syllable starts with a voiced consonant (the throat vibrates)?":"Which syllable starts with a voiceless consonant (the throat does not vibrate)?",o:m.o,a:m.a,why:Y(`${l+A}: ${U(l)} — ${voiced?"звонкая":"глухая"}.`,`${l+A}: ${U(l)} — ${voiced?"jarangli":"jarangsiz"}.`,`${l+A}: ${U(l)} is ${voiced?"voiced":"voiceless"}.`)}};
const cNoPair=(r)=>{const good=pkR(r,NOPAIR),oth=shR(r,VD.concat(VL)).slice(0,2);const m=mkO(r,[good,...oth].map(U),U(good));
 return {g:"zg",t:"choice",q:"У какой буквы нет пары (звонкая — глухая)?",qu:"Qaysi harfning jufti (jarangli — jarangsiz) yoʻq?",qe:"Which letter has no pair (voiced — voiceless)?",o:m.o,a:m.a,why:Y(`У ${U(good)} пары нет.`,`${U(good)} ning jufti yoʻq.`,`${U(good)} has no pair.`)}};
const cReadSyl=(r)=>{const l=pkR(r,VD.concat(VL)),A=pkR(r,["а","о","у"]);const o=[l,PR[l],pkR(r,VD.concat(VL).filter(x=>x!==l&&x!==PR[l]))].map(c=>c+A);const m=mkO(r,o,l+A);
 return {g:"zg",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(l+A,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${l+A}».`,`«${x}» = «${l+A}».`,`«${x}» = «${l+A}».`)}}}};
// ---------- 2. Оглушение ----------
const third=(r,not)=>pkR(r,VL.filter(x=>!not.includes(x)));
const cEndHeard=(r,w)=>{const p=P(w),l=p.slice(-1),h=PR[l];const m=mkO(r,[h,l,third(r,[h])],h);
 return {g:"og",t:"choice",q:`Какую согласную мы слышим в конце слова «${w[0]}»?`,qu:`«${w[0]}» soʻzining oxirida qaysi undoshni eshitamiz?`,qe:`Which consonant do we hear at the end of the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В конце слова «${l}» читается как «${h}».`,`Soʻz oxirida «${l}» — «${h}» kabi oʻqiladi.`,`At the end of a word «${l}» is read as «${h}».`)}};
const cBefHeard=(r,x)=>{const [wd,l]=x,h=PR[l];const m=mkO(r,[h,l,third(r,[h])],h);
 return {g:"og",t:"choice",q:`В слове «${findW(wd)[0]}» вместо буквы «${l}» мы слышим:`,qu:`«${findW(wd)[0]}» soʻzida «${l}» harfi oʻrnida eshitamiz:`,qe:`In the word «${findW(wd)[0]}» in place of the letter «${l}» we hear:`,o:m.o,a:m.a,why:Y(`Перед глухой согласной ${l} читается как ${h}.`,`Jarangsiz undosh oldida ${l} — ${h} kabi oʻqiladi.`,`Before a voiceless consonant ${l} is read as ${h}.`)}};
const cReadW=(r,w)=>{const pool=ENDV.concat(WORDS.filter(v=>BEFV.some(b=>b[0]===P(v))));const o=[w,...shR(r,pool.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"og",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cSpell=(r,w)=>{const x=P(w),b=MIS[x];const m=mkO(r,[x,b],x);
 return {g:"og",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const t=S.lang==="ru"?"":tl(w);return {q:"Выберите правильное написание"+(t?` (${t}).`:"."),qu:`Toʻgʻri yozilishini tanlang (${t}).`,qe:`Choose the correct spelling (${t}).`}},why:Y(`Правильно: ${x}. Пишем звонкую букву, хотя слышим глухой звук.`,`Toʻgʻrisi: ${x}. Jarangli harf yoziladi, garchi jarangsiz tovush eshitilsa ham.`,`Correct: ${x}. We write the voiced letter, although we hear a voiceless sound.`)}};
// ---------- 3. Знак Ъ ----------
const cGapH=(r,g)=>{const wi=WORDS.findIndex(w=>P(w)===g[2]);const hard=g[1]==="ъ";
 return Object.assign({g:"zn",t:"type",q:`Вставьте Ь или Ъ: ${g[0]}`,qu:`Ь yoki Ъ ni qoʻying: ${g[0]}`,qe:`Put in Ь or Ъ: ${g[0]}`,a:[g[1]],ns:1,why:hard?Y(`${g[2]} — буква «ъ» после приставки перед Е, Ё, Ю, Я.`,`${g[2]} — prefiksdan keyin Е, Ё, Ю, Я oldida «ъ» harfi.`,`${g[2]} — the letter «ъ» after a prefix before Е, Ё, Ю, Я.`):Y(`${g[2]} — буква «ь»: согласная мягкая.`,`${g[2]} — «ь» harfi: undosh yumshoq.`,`${g[2]} — the letter «ь»: the consonant is soft.`)},wi>=0?{hi:wi}:{})};
const GL=[["ден_","ь","день"],["сол_","ь","соль"],["пись_мо","ь","письмо"],["маль_чик","ь","мальчик"],["об_ект","ъ","объект"],["в_езд","ъ","въезд"],["под_езд","ъ","подъезд"],["об_ём","ъ","объём"]];
const cGapLH=(r,g)=>{const m=mkO(r,["Ь","Ъ"],U(g[1]));
 return {g:"zn",t:"choice",q:`Какая буква нужна: ${g[0]}`,qu:`Qaysi harf kerak: ${g[0]}`,qe:`Which letter is needed: ${g[0]}`,o:m.o,a:m.a,ns:1,why:g[1]==="ь"?Y(`${g[2]} — Ь: согласная мягкая, дальше согласная или конец слова.`,`${g[2]} — Ь: undosh yumshoq, keyin undosh yoki soʻz oxiri.`,`${g[2]} — Ь: the consonant is soft, then a consonant or the end of the word.`):Y(`${g[2]} — Ъ: после приставки перед гласной Е, Ё, Ю, Я.`,`${g[2]} — Ъ: prefiksdan keyin Е, Ё, Ю, Я dan oldin.`,`${g[2]} — Ъ: after a prefix before Е, Ё, Ю, Я.`)}};
const HS=["день","соль","мальчик","объект","подъезд","въезд"];
const cHardSoft=(r,x)=>{const h=/ъ/.test(x);const m=mkO(r,["Твёрдая","Мягкая"],h?"Твёрдая":"Мягкая");
 return {g:"zn",t:"choice",q:`Согласная перед знаком в слове «${x}» твёрдая или мягкая?`,qu:`«${x}» soʻzida belgidan oldingi undosh qattiqmi yoki yumshoqmi?`,qe:`Is the consonant before the sign in the word «${x}» hard or soft?`,o:m.o,a:m.a,why:h?Y(`Ъ оставляет согласную твёрдой: после неё слышно [й].`,`Ъ undoshni qattiq qoldiradi: undan keyin [й] eshitiladi.`,`Ъ keeps the consonant hard: after it [й] is heard.`):Y(`Ь делает согласную мягкой.`,`Ь undoshni yumshoq qiladi.`,`Ь makes the consonant soft.`)}};
const cWhichH=(r,has)=>{const good=pkR(r,has?HW:NOHW),oth=shR(r,has?NOHW:HW).slice(0,2);const m=mkO(r,[good,...oth].map(w=>w[0]),good[0]);
 return {g:"zn",t:"choice",q:has?"В каком слове есть твёрдый знак Ъ?":"В каком слове нет твёрдого знака Ъ?",qu:has?"Qaysi soʻzda qattiq belgi Ъ bor?":"Qaysi soʻzda qattiq belgi Ъ yoʻq?",qe:has?"Which word has the hard sign Ъ?":"Which word has no hard sign Ъ?",o:m.o,a:m.a,ns:1,why:Y(`${has?"Ъ есть в слове":"Ъ нет в слове"} «${good[0]}».`,`${has?"Ъ bor":"Ъ yoʻq"}: «${good[0]}».`,`${has?"Ъ is in":"Ъ is not in"} «${good[0]}».`)}};
// ---------- 4. Слова и перевод ----------
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cLetter=(r,X)=>{const has=WORDS.filter(w=>P(w).includes(X)),no=WORDS.filter(w=>!P(w).includes(X));const good=pkR(r,has),oth=shR(r,no).slice(0,2);const m=mkO(r,[good,...oth].map(w=>w[0]),good[0]);
 return {g:"sl",t:"choice",q:`В каком слове есть буква «${X}»?`,qu:`Qaysi soʻzda «${X}» harfi bor?`,qe:`Which word has the letter «${X}»?`,o:m.o,a:m.a,why:Y(`Буква «${X}» есть в слове «${good[0]}».`,`«${X}» harfi «${good[0]}» soʻzida bor.`,`The letter «${X}» is in the word «${good[0]}».`)}};
const cSylN=(r,w)=>{const n=sylsOf(w).length,sg=/[ьъ]/.test(P(w));const m=mkO(r,["1","2","3"],String(n));
 return {g:"sl",t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.${sg?" Ь и Ъ слога не образуют.":""}`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.${sg?" Ь va Ъ boʻgʻin hosil qilmaydi.":""}`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.${sg?" Ь and Ъ do not make a syllable.":""}`)}};
const stIdx=w=>{const sy=sylsOf(w);const i=sy.findIndex(s=>/['ё]/.test(s));return i<0?0:i};
const TWO=WORDS.filter(w=>sylsOf(w).length===2);
const cStress=(r,w)=>{const n=stIdx(w)+1;const m=mkO(r,["1","2"],String(n));
 return {g:"sl",t:"choice",q:`Какой слог ударный в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida qaysi boʻgʻin urgʻuli?`,qe:`Which syllable is stressed in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ударный ${n}-й слог: ${w[5]}.`,`«${w[0]}» soʻzida ${n}-boʻgʻin urgʻuli: ${w[5]}.`,`In the word «${w[0]}» syllable ${n} is stressed: ${w[5]}.`)}};
// ---------- 5. Фразы ----------
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"ch",t:"trp",pi,opts:shR(r,o)}};
const ANSW=["друг","мать","дочь","мальчик","учитель","брат"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Да.","Нет.",`Там ${x}?`,`там ${x}.`]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"ch",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"ch",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const cIns=(r,x,kto)=>{const line=kto?`— … там? — ${x[0].toUpperCase()+x.slice(1)}.`:`— Кто там? — … ${x}.`;const good=kto?"Кто":"Там";const o=kto?["Кто","Так","Как"]:["Там","Кто","Так"];const m=mkO(r,o,good);
 return {g:"ch",t:"choice",q:line,qm:line,qu:"Qoldirilgan soʻzni tanlang.",qe:"Choose the missing word.",o:m.o,a:m.a,why:Y(`Правильно: ${line.replace("…",good)}`,`Toʻgʻrisi: ${line.replace("…",good)}`,`Correct: ${line.replace("…",good)}`)}};
const kq=raw=>{const q=raw.qf?Object.assign({},raw,raw.qf()):raw;return JSON.stringify([q.q,q.why,q.wi,q.pi,q.o?q.o.slice().sort():0,q.opts?q.opts.slice().sort():0])};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];const seen=new Set();
 // каждое задание банка уникально: при совпадении (та же буква, слово, вопрос) пробуем ещё раз
 const A=fn=>{let raw;for(let i=0;i<60;i++){raw=fn();const k=kq(raw);if(!seen.has(k)){seen.add(k);break}}out.push(raw)};
 // 1. Звонкие и глухие (14): пара 5 + звонкая/глухая 3 + слог 2 + без пары 2 + чтение слога 2
 for(let i=0;i<5;i++)A(()=>cPairQ(r));for(let i=0;i<3;i++)A(()=>cVoicedL(r));
 A(()=>cVoicedS(r,true));A(()=>cVoicedS(r,false));A(()=>cNoPair(r));A(()=>cNoPair(r));A(()=>cReadSyl(r));A(()=>cReadSyl(r));
 // 2. Оглушение (14): слышим в конце 5 + перед глухой 2 + чтение слова 4 + написание 3
 shR(r,ENDV).slice(0,5).forEach(w=>A(()=>cEndHeard(r,w)));
 shR(r,BEFV).slice(0,2).forEach(x=>A(()=>cBefHeard(r,x)));
 shR(r,ENDV.concat(WORDS.filter(v=>BEFV.some(b=>b[0]===P(v))))).slice(0,4).forEach(w=>A(()=>cReadW(r,w)));
 shR(r,SPELLW).slice(0,3).forEach(w=>A(()=>cSpell(r,w)));
 // 3. Знак Ъ (14): пропуск Ъ 4 + Ь или Ъ 5 + мягкая/твёрдая 2 + есть Ъ 2 + нет Ъ 1
 shR(r,GL).slice(0,4).forEach(g=>A(()=>cGapH(r,g)));
 shR(r,GL).slice(0,5).forEach(g=>A(()=>cGapLH(r,g)));
 shR(r,HS).slice(0,2).forEach(x=>A(()=>cHardSoft(r,x)));
 A(()=>cWhichH(r,true));A(()=>cWhichH(r,true));A(()=>cWhichH(r,false));
 // 4. Слова и перевод (14): перевод 5 + обратный 2 + слоги 3 + ударение 2 + буква в слове 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>A(()=>cTr(r,w)));ws.slice(5,7).forEach(w=>A(()=>cRt(r,w)));
 shR(r,WORDS).slice(0,3).forEach(w=>A(()=>cSylN(r,w)));
 shR(r,TWO).slice(0,2).forEach(w=>A(()=>cStress(r,w)));
 shR(r,["ж","з","б","в","д","г"]).slice(0,2).forEach(X=>A(()=>cLetter(r,X)));
 // 5. Читаем фразы (14): перевод фразы 5 + ответ на «Кто там?» 3 + правильное предложение 3 + вставить слово 3
 shR(r,PH.map((_,i)=>i)).slice(0,5).forEach(i=>A(()=>cPhr(r,i)));
 shR(r,ANSW).slice(0,3).forEach(x=>A(()=>cAns(r,x)));
 shR(r,["друг","сад","ложка","рыба","сыр","подъезд","объект"]).slice(0,3).forEach(x=>A(()=>cPunct(r,x)));
 [true,false,r()<.5].forEach(k=>A(()=>cIns(r,pkR(r,ANSW),k)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["zg","Звонкие и глухие","Jarangli va jarangsiz","Voiced and voiceless"],["og","Оглушение","Jarangsizlanish","Devoicing"],["zn","Знак Ъ","Belgi Ъ","The sign Ъ"],["sl","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ch","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cPairQ(r));                                                           // 1
 T.push(cVoicedL(r));                                                         // 2
 T.push(cNoPair(r));                                                          // 3
 T.push(cEndHeard(r,fresh(ENDV)));                                            // 4
 T.push(cBefHeard(r,pkR(r,BEFV)));                                            // 5
 T.push(cReadW(r,fresh(ENDV)));                                               // 6
 T.push(cSpell(r,fresh(SPELLW)));                                             // 7
 {const k=shR(r,ENDV).slice(0,2+Math.floor(r()*2)),o=shR(r,NOENDV).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова, в которых в конце слышится глухая согласная вместо звонкой.",qu:"Oxirida jarangli undosh oʻrnida jarangsiz undosh eshitiladigan hamma soʻzlarni tanlang.",qe:"Choose all the words in which a voiceless consonant is heard at the end instead of a voiced one.",o:all.map(w=>w[0]),a:all.map((w,i)=>ENDV.includes(w)?i:-1).filter(i=>i>=0),ns:1,why:Y(`Звонкая буква в конце: ${k.map(w=>w[0]).join(", ")}.`,`Oxirida jarangli harf: ${k.map(w=>w[0]).join(", ")}.`,`A voiced letter at the end: ${k.map(w=>w[0]).join(", ")}.`)})}   // 8
 {const g9=pkR(r,GL);T.push(cGapH(r,g9));T.push(cGapLH(r,pkR(r,GL.filter(x=>x!==g9))));}                                                  // 9–10
                                                 // 10
 T.push(cHardSoft(r,pkR(r,HS)));                                              // 11
 T.push(cWhichH(r,r()<.5));                                                   // 12
 {const w=fresh();T.push(cTr(r,w));}                                          // 13
 {const w=fresh();T.push(cTr(r,w));}                                          // 14
 T.push(r()<.5?cStress(r,fresh(TWO)):cSylN(r,fresh()));                       // 15
 T.push(cPhr(r,pkR(r,[0,1,2,3,4,5,6,7])));                                    // 16
 T.push(r()<.5?cPunct(r,pkR(r,["друг","сад","рыба","сыр"])):cAns(r,pkR(r,ANSW)));   // 17
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const x=q.tq||WORDS[q.wi][0];return {t:"choice",p:q.p,q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),pl:1,tr:1}}
 if(q.t==="rt"){const x=tl(WORDS[q.wi]);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>WORDS[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["zg","og","zn","sl","ch"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,4)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,rdW,rdS,PH,PAIR,ENDV,BEFV,MIS}
};
});

/* Генераторы урока A1-0.7: тренажёр (механики «твёрдые и мягкие», «Ь», «пары слов», «слова», «фразы»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,PH=E.L.ph;
const {rdS,rdW,rdP,sylsOf}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const CONS=["т","н","л","д","р"],HV=["а","о","у","э"],SV=["я","ё","ю","е"],SVI=["я","ё","ю","е","и"];
const HARDL=["ж","ш","ц"],SOFTL=["ч","щ","й"];
const U=c=>c.toUpperCase();
const SOFTW=WORDS.filter(w=>/ь/.test(P(w))),HARDW=WORDS.filter(w=>!/ь/.test(P(w)));
const ENDS=WORDS.filter(w=>/ь$/.test(P(w))),NOEND=WORDS.filter(w=>!/ь$/.test(P(w)));      // Ь в конце слова / нет Ь в конце (в том числе Ь внутри: письмо, мальчик)
const SPELLW=SOFTW.filter(w=>!["уголь","мать","пять"].includes(P(w)));                    // без слов, у которых «без Ь» — другое слово (угол, мат, пят)
const SND={"день":3,"мать":3,"дочь":3,"соль":3,"пять":3,"семь":3,"восемь":5,"письмо":5,"учитель":6,"словарь":6,"мальчик":6,"уголь":4};
// пары слов: [короткое, мягкое]; перевод слов вне словаря — LESSON.pairW
const PAIRS=[["угол","уголь"],["лук","люк"],["вес","весь"]];
const TRW={};WORDS.forEach(w=>{TRW[P(w)]=[w[1],w[2]]});LESSON.pairW.forEach(x=>{TRW[x[0]]=[x[1],x[2]]});
const trw=p=>TRW[p][S.lang==="uz"?0:1];
const cSoftSyl=(r)=>{const c=pkR(r,CONS),sv=pkR(r,SVI),h=shR(r,HV).slice(0,2);const m=mkO(r,[c+sv,c+h[0],c+h[1]],c+sv);
 return {g:"tv",t:"choice",q:"Какой слог читается мягко (согласная мягкая)?",qu:"Qaysi boʻgʻin yumshoq oʻqiladi (undosh yumshoq)?",qe:"Which syllable is read soft (the consonant is soft)?",o:m.o,a:m.a,why:Y(`Мягкую согласную показывает буква «${sv}»: ${c+sv}.`,`Yumshoq undoshni «${sv}» harfi koʻrsatadi: ${c+sv}.`,`The letter «${sv}» shows a soft consonant: ${c+sv}.`)}};
const cHardSyl=(r)=>{const c=pkR(r,CONS),hv=pkR(r,HV),s=shR(r,SVI).slice(0,2);const m=mkO(r,[c+hv,c+s[0],c+s[1]],c+hv);
 return {g:"tv",t:"choice",q:"Какой слог читается твёрдо (согласная твёрдая)?",qu:"Qaysi boʻgʻin qattiq oʻqiladi (undosh qattiq)?",qe:"Which syllable is read hard (the consonant is hard)?",o:m.o,a:m.a,why:Y(`Твёрдую согласную показывает буква «${hv}»: ${c+hv}.`,`Qattiq undoshni «${hv}» harfi koʻrsatadi: ${c+hv}.`,`The letter «${hv}» shows a hard consonant: ${c+hv}.`)}};
const cVowPair=(r)=>{const i=Math.floor(r()*4),hv=HV[i],sv=SV[i];const m=mkO(r,[sv,...shR(r,SV.filter(x=>x!==sv)).slice(0,2)],sv);
 return {g:"tv",t:"choice",q:`Пара к гласной «${hv}» после мягкой согласной: ?`,qu:`«${hv}» unlisining yumshoq undoshdan keyingi jufti: ?`,qe:`The pair of the vowel «${hv}» after a soft consonant: ?`,o:m.o,a:m.a,why:Y(`Пара: «${hv}» — «${sv}».`,`Juftlik: «${hv}» — «${sv}».`,`The pair: «${hv}» — «${sv}».`)}};
const cReadSyl=(r)=>{const c=pkR(r,CONS),v=shR(r,["а","о","у","э","я","ё","ю","е","и"]).slice(0,3),s=v[0]===undefined?"":c+v[0];const m=mkO(r,v.map(x=>c+x),s);
 return {g:"tv",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cAlways=(r,soft)=>{const good=pkR(r,soft?SOFTL:HARDL),oth=shR(r,soft?HARDL:SOFTL).slice(0,2);const m=mkO(r,[good,...oth].map(U),U(good));
 return {g:"tv",t:"choice",q:soft?"Какая согласная всегда мягкая?":"Какая согласная всегда твёрдая?",qu:soft?"Qaysi undosh doim yumshoq?":"Qaysi undosh doim qattiq?",qe:soft?"Which consonant is always soft?":"Which consonant is always hard?",o:m.o,a:m.a,why:Y(`Всегда ${soft?"мягкие":"твёрдые"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`,`Doim ${soft?"yumshoq":"qattiq"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`,`Always ${soft?"soft":"hard"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`)}};
const gapOf=w=>{const x=P(w),i=x.indexOf("ь");return x.slice(0,i)+"_"+x.slice(i+1)};
const cGapSoft=(r,w)=>({g:"ms",t:"type",q:`Вставьте Ь: ${gapOf(w)}`,qu:`Ь ni qoʻying: ${gapOf(w)}`,qe:`Put in Ь: ${gapOf(w)}`,a:["ь"],ns:1,hi:WORDS.indexOf(w),why:Y(`${w[0]} — буква «ь».`,`${w[0]} — «ь» harfi.`,`${w[0]} — the letter «ь».`)});
const cLastSoft=(r,w)=>{const p=P(w),yes=/ь$/.test(p),inner=!yes&&/ь/.test(p),last=p[p.length-1],lastC=/[аоуэыяёюеи]/.test(last)?p[p.length-2]:last;const m=mkO(r,["Да","Нет"],yes?"Да":"Нет");
 return {g:"ms",t:"choice",q:`В слове «${w[0]}» последняя согласная мягкая?`,qu:`«${w[0]}» soʻzida oxirgi undosh yumshoqmi?`,qe:`Is the last consonant in the word «${w[0]}» soft?`,o:m.o,a:m.a,why:yes?Y(`В конце стоит Ь: согласная мягкая.`,`Oxirida Ь bor: undosh yumshoq.`,`There is Ь at the end: the consonant is soft.`):inner?Y(`Ь стоит внутри слова. Последняя согласная «${lastC}» — твёрдая.`,`Ь soʻz ichida turibdi. Oxirgi undosh «${lastC}» — qattiq.`,`Ь stands inside the word. The last consonant «${lastC}» is hard.`):Y(`В конце нет Ь: согласная в конце слова твёрдая.`,`Oxirida Ь yoʻq: soʻz oxiridagi undosh qattiq.`,`There is no Ь at the end: the last consonant is hard.`)}};
const cCount=(r,w)=>{const n=[...P(w)].length,s=SND[P(w)];const m=mkO(r,[String(s),String(n),String(s-1)],String(s));
 return {g:"ms",t:"choice",q:`Сколько звуков в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta tovush bor?`,qe:`How many sounds are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"буква","буквы","букв")}, но Ь звука не даёт: ${pl(s,"звук","звука","звуков")}.`,`«${w[0]}» soʻzida ${n} ta harf bor, lekin Ь tovush bermaydi: ${s} ta tovush.`,`The word «${w[0]}» has ${n} letters, but Ь gives no sound: ${s} sounds.`)}};
const cWhich=(r,has)=>{const good=pkR(r,has?SOFTW:HARDW),oth=shR(r,has?HARDW:SOFTW).slice(0,2);const m=mkO(r,[good,...oth].map(w=>w[0]),good[0]);
 return {g:"ms",t:"choice",q:has?"В каком слове есть мягкий знак?":"В каком слове нет мягкого знака?",qu:has?"Qaysi soʻzda yumshoq belgi bor?":"Qaysi soʻzda yumshoq belgi yoʻq?",qe:has?"Which word has the soft sign?":"Which word has no soft sign?",o:m.o,a:m.a,ns:1,why:Y(`${has?"Ь есть в слове":"Ь нет в слове"} «${good[0]}».`,`${has?"Ь bor":"Ь yoʻq"}: «${good[0]}».`,`${has?"Ь is in":"Ь is not in"} «${good[0]}».`)}};
const pairOf=p=>PAIRS.find(x=>x.includes(p));
const cPairT=(r,p)=>{const pr=pairOf(p);const m=mkO(r,pr.slice(),p);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const x=trw(p);return {q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,why:Y(`${p} — ${trw(p)}.`,`${p} — ${trw(p)}.`,`${p} — ${trw(p)}.`)}}}};
const cPairR=(r,p)=>{const pr=pairOf(p);const m=mkO(r,pr.slice(),p);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const x=rdP(p);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${p}».`,`«${x}» = «${p}».`,`«${x}» = «${p}».`)}}}};
const moveSoft=x=>{const i=x.indexOf("ь");return x.slice(0,i-1)+"ь"+x[i-1]+x.slice(i+1)};
const cSpell=(r,w)=>{const x=P(w),a=x.replace("ь",""),b=moveSoft(x);const m=mkO(r,[x,a,b],x);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const t=S.lang==="ru"?"":tl(w);return {q:"Выберите правильное написание"+(t?` (${t}).`:"."),qu:`Toʻgʻri yozilishini tanlang (${t}).`,qe:`Choose the correct spelling (${t}).`}},why:Y(`Правильно: ${x} — Ь стоит после мягкой согласной.`,`Toʻgʻrisi: ${x} — Ь yumshoq undoshdan keyin turadi.`,`Correct: ${x} — Ь stands after the soft consonant.`)}};
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"sl",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cLetter=(r,X)=>{const has=WORDS.filter(w=>P(w).includes(X)),no=WORDS.filter(w=>!P(w).includes(X));const good=pkR(r,has),oth=shR(r,no).slice(0,2);const m=mkO(r,[good,...oth].map(w=>w[0]),good[0]);
 return {g:"sl",t:"choice",q:`В каком слове есть буква «${X}»?`,qu:`Qaysi soʻzda «${X}» harfi bor?`,qe:`Which word has the letter «${X}»?`,o:m.o,a:m.a,why:Y(`Буква «${X}» есть в слове «${good[0]}».`,`«${X}» harfi «${good[0]}» soʻzida bor.`,`The letter «${X}» is in the word «${good[0]}».`)}};
const cSylN=(r,w)=>{const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
 return {g:"sl",t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}. Ь слога не образует.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}. Ь boʻgʻin hosil qilmaydi.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}. Ь does not make a syllable.`)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"ch",t:"trp",pi,opts:shR(r,o)}};
const ANSW=["мать","дочь","учитель","мальчик"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Да.","Нет.",`Там ${x}?`,`там ${x}.`]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"ch",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"ch",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const cIns=(r,x,kto)=>{const line=kto?`— … там? — ${x[0].toUpperCase()+x.slice(1)}.`:`— Кто там? — … ${x}.`;const good=kto?"Кто":"Там";const o=kto?["Кто","Так","Как"]:["Там","Кто","Нет"];const m=mkO(r,o,good);
 return {g:"ch",t:"choice",q:line,qm:line,qu:"Qoldirilgan soʻzni tanlang.",qe:"Choose the missing word.",o:m.o,a:m.a,why:Y("«Кто там?» — вопрос; «Там мать.» — ответ.","«Кто там?» — savol; «Там мать.» — javob.","«Кто там?» is the question; «Там мать.» is the answer.")}};
const kq=raw=>{const q=raw.qf?Object.assign({},raw,raw.qf()):raw;return JSON.stringify([q.q,q.why,q.wi,q.pi,raw.g==="ch"&&q.o?q.o.slice().sort():0])};
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];const seen=new Set();
 // каждое задание банка уникально: при совпадении (то же слово, слог, вопрос) пробуем ещё раз
 const A=fn=>{let raw;for(let i=0;i<60;i++){raw=fn();const k=kq(raw);if(!seen.has(k)){seen.add(k);break}}out.push(raw)};
 // 1. Твёрдые и мягкие (15): мягкий слог 5 + твёрдый слог 2 + пара гласных 3 + чтение слога 3 + «всегда» 2
 for(let i=0;i<5;i++)A(()=>cSoftSyl(r));for(let i=0;i<2;i++)A(()=>cHardSyl(r));
 for(let i=0;i<3;i++)A(()=>cVowPair(r));for(let i=0;i<3;i++)A(()=>cReadSyl(r));
 A(()=>cAlways(r,true));A(()=>cAlways(r,false));
 // 2. Ь (15): пропуск Ь 6 + «мягкая в конце?» 3 + звуки 3 + «есть ли Ь» 3
 shR(r,SOFTW).slice(0,6).forEach(w=>A(()=>cGapSoft(r,w)));
 shR(r,[...shR(r,ENDS).slice(0,2),...shR(r,NOEND).slice(0,1)]).forEach(w=>A(()=>cLastSoft(r,w)));
 shR(r,SOFTW.filter(w=>SND[P(w)])).slice(0,3).forEach(w=>A(()=>cCount(r,w)));
 A(()=>cWhich(r,true));A(()=>cWhich(r,true));A(()=>cWhich(r,false));
 // 3. Пары слов (14): значение 6 + чтение 4 + написание 4
 shR(r,PAIRS.flat()).forEach(p=>A(()=>cPairT(r,p)));
 shR(r,PAIRS.flat()).slice(0,4).forEach(p=>A(()=>cPairR(r,p)));
 shR(r,SPELLW).slice(0,4).forEach(w=>A(()=>cSpell(r,w)));
 // 4. Слова и перевод (15): перевод 5 + обратный 1 + чтение 4 + «буква в слове» 3 + слоги 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>A(()=>cTr(r,w)));A(()=>cRt(r,ws[5]));
 shR(r,WORDS).slice(0,4).forEach(w=>A(()=>cRead(r,w)));
 shR(r,["ч","в","п","с","л","м"]).slice(0,3).forEach(X=>A(()=>cLetter(r,X)));
 shR(r,WORDS.filter(w=>["день","письмо","учитель","мальчик","восемь","словарь"].includes(P(w)))).slice(0,2).forEach(w=>A(()=>cSylN(r,w)));
 // 5. Читаем фразы (14): перевод фразы 5 + ответ на «Кто там?» 3 + правильное предложение 3 + вставить слово 3
 shR(r,PH.map((_,i)=>i)).slice(0,5).forEach(i=>A(()=>cPhr(r,i)));
 shR(r,ANSW).slice(0,3).forEach(x=>A(()=>cAns(r,x)));
 shR(r,["мать","дочь","мальчик","учитель","словарь","письмо"]).slice(0,3).forEach(x=>A(()=>cPunct(r,x)));
 [true,false,r()<.5].forEach(k=>A(()=>cIns(r,pkR(r,ANSW),k)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tv","Твёрдые и мягкие","Qattiq va yumshoq","Hard and soft"],["ms","Знак Ь","Belgi Ь","The sign Ь"],["pr","Пары слов","Soʻz juftliklari","Pairs of words"],["sl","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ch","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cSoftSyl(r));                                                          // 1
 T.push(cAlways(r,r()<.5));                                                    // 2
 T.push(cVowPair(r));                                                          // 3
 T.push(cReadSyl(r));                                                          // 4
 T.push(cGapSoft(r,fresh(SOFTW)));                                             // 5
 T.push(cCount(r,fresh(SOFTW.filter(w=>SND[P(w)]))));                          // 6
 T.push(cLastSoft(r,fresh(r()<.5?ENDS:NOEND)));                               // 7
 {const k=shR(r,SOFTW).slice(0,2+Math.floor(r()*2)),o=shR(r,HARDW).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова с мягким знаком.",qu:"Yumshoq belgili hamma soʻzlarni tanlang.",qe:"Choose all the words with the soft sign.",o:all.map(w=>w[0]),a:all.map((w,i)=>/ь/.test(P(w))?i:-1).filter(i=>i>=0),ns:1,why:Y(`Ь есть в словах: ${k.map(w=>w[0]).join(", ")}.`,`Ь bor: ${k.map(w=>w[0]).join(", ")}.`,`Ь is in: ${k.map(w=>w[0]).join(", ")}.`)})}   // 8
 T.push(cPairT(r,pkR(r,PAIRS.flat())));                                        // 9
 T.push(cPairR(r,pkR(r,PAIRS.flat())));                                        // 10
 T.push(cSpell(r,fresh(SPELLW)));                                               // 11
 {const w=fresh();T.push(cTr(r,w));}                                           // 12
 {const w=fresh();T.push(cTr(r,w));}                                           // 13
 {const w=fresh();T.push(cRead(r,w));}                                         // 14
 T.push(cSylN(r,fresh(WORDS.filter(w=>["день","письмо","учитель","мальчик","восемь","словарь"].includes(P(w))))));   // 15
 T.push(cPhr(r,pkR(r,[0,1,2,3,5,6,7])));                                       // 16
 T.push(r()<.5?cPunct(r,pkR(r,["мать","дочь","мальчик","словарь"])):cAns(r,pkR(r,ANSW)));   // 17
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const x=q.tq||WORDS[q.wi][0];return {t:"choice",p:q.p,q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),pl:1,tr:1}}
 if(q.t==="rt"){const x=tl(WORDS[q.wi]);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>WORDS[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["tv","ms","pr","sl","ch"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,4)));return shR(r,o)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,rdW,rdS,PH,SND,PAIRS}
};
});

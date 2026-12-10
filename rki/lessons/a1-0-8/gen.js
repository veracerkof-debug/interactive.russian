/* Генераторы урока A1-0.8: тренажёр (механики «Ы и И», «Жи, ши, ци», «Слова и буквы», «Пары слов», «Слова и перевод», «Фразы»), тест урока (17 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {S,P,Y,esc,plain,pl,findW,idxW,tl,nat,shuffle,WORDS,shR,pkR,mkO}=E;
const mkRng=E.rng,PH=E.L.ph;
const {rdS,rdW,rdWv,rdP,sylsOf}=LESSON.lib(E);
const PHT=i=>S.lang==="uz"?PH[i][1]:PH[i][2];
const CONS=["т","н","м","с","р","б","в","л","д","п"];
const HV=["а","о","у","э"],SV=["я","ё","ю","е"];
const HARDL=["ж","ш","ц"],SOFTL=["ч","щ","й"];
const U=c=>c.toUpperCase();
const ZHW=WORDS.filter(w=>["машина","цирк","жираф","лыжи","цифра","ужин"].includes(P(w)));   // слова, где И стоит после Ж, Ш, Ц
const YW=WORDS.filter(w=>/ы/.test(P(w))),NOYW=WORDS.filter(w=>!/ы/.test(P(w)));
const NOZH=["письмо","учитель","мальчик","они","билет"];                                     // слова урока 0.3–0.7, где И читается [и]
const GAPS={"мы":[1],"вы":[1],"ты":[1],"сын":[1],"сыр":[1],"дым":[1],"рыба":[1],"лыжи":[1,3],"мыло":[1],"крыша":[2],"машина":[3],"цирк":[1],"цифра":[1],"жираф":[1],"ужин":[2]};
const SPELLW=WORDS.filter(w=>["сын","рыба","дым","крыша"].includes(P(w)));                   // «и» или «е» вместо «ы» даёт не слово
const PAIRS=[["быть","бить"],["был","бил"],["мыло","мило"]];
const TRW={};WORDS.forEach(w=>{TRW[P(w)]=[w[1],w[2]]});LESSON.pairW.forEach(x=>{TRW[x[0]]=[x[1],x[2]]});
const trw=p=>TRW[p][S.lang==="uz"?0:1];
const SOUND={"ы":"ы","и":"и","э":"э"};
// чтение слога-«звука»: ru — [жы], uz/en — zhï
const optS=(c,code)=>S.lang==="ru"?`[${c}${SOUND[code]}]`:rdS(c+(code==="ы"?"ы":code==="э"?"э":"и"),true,"и");
// чтение слова с разным чтением И после Ж, Ш, Ц: code ы (верно), и, э
const optW=(w,code)=>S.lang==="ru"?"["+P(w).replace(/([жшц])и/g,"$1"+SOUND[code])+"]":rdWv(w,code==="э"?"е":code);
const cHardY=(r)=>{const c=pkR(r,CONS),s=shR(r,SV).slice(0,1);const m=mkO(r,[c+"ы",c+"и",c+s[0]],c+"ы");
 return {g:"tv",t:"choice",q:"Какой слог читается твёрдо (согласная твёрдая)?",qu:"Qaysi boʻgʻin qattiq oʻqiladi (undosh qattiq)?",qe:"Which syllable is read hard (the consonant is hard)?",o:m.o,a:m.a,why:Y(`Твёрдую согласную показывает буква «ы»: ${c}ы.`,`Qattiq undoshni «ы» harfi koʻrsatadi: ${c}ы.`,`The letter «ы» shows a hard consonant: ${c}ы.`)}};
const cSoftI=(r)=>{const c=pkR(r,CONS),h=pkR(r,HV);const m=mkO(r,[c+"и",c+"ы",c+h],c+"и");
 return {g:"tv",t:"choice",q:"Какой слог читается мягко (согласная мягкая)?",qu:"Qaysi boʻgʻin yumshoq oʻqiladi (undosh yumshoq)?",qe:"Which syllable is read soft (the consonant is soft)?",o:m.o,a:m.a,why:Y(`Мягкую согласную показывает буква «и»: ${c}и.`,`Yumshoq undoshni «и» harfi koʻrsatadi: ${c}и.`,`The letter «и» shows a soft consonant: ${c}и.`)}};
const cPairYI=(r,fwd)=>{
 if(fwd){const m=mkO(r,["и",...shR(r,HV).slice(0,2)],"и");return {g:"tv",t:"choice",q:"Какая гласная — пара буквы Ы?",qu:"Ы harfining jufti qaysi unli?",qe:"Which vowel is the pair of Ы?",o:m.o,a:m.a,why:Y("Пара: «ы» — «и».","Juftlik: «ы» — «и».","The pair: «ы» — «и».")}}
 const m=mkO(r,["ы",...shR(r,["а","о","у"]).slice(0,2)],"ы");return {g:"tv",t:"choice",q:"Какая гласная — пара буквы И?",qu:"И harfining jufti qaysi unli?",qe:"Which vowel is the pair of И?",o:m.o,a:m.a,why:Y("Пара: «и» — «ы».","Juftlik: «и» — «ы».","The pair: «и» — «ы».")}};
const cReadSyl=(r)=>{const c=pkR(r,CONS),v=shR(r,["ы","и","а","у","я","ю"]),s=c+v[0];const m=mkO(r,v.slice(0,3).map(x=>c+x),s);
 return {g:"tv",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdS(s,true);return {q:`Слог читается «${x}». Какой слог?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Qaysi boʻgʻin?`,qe:`The syllable is read «${x}». Which syllable?`,why:Y(`«${x}» = «${s}».`,`«${x}» = «${s}».`,`«${x}» = «${s}».`)}}}};
const cAlways=(r,soft)=>{const good=pkR(r,soft?SOFTL:HARDL),oth=shR(r,soft?HARDL:SOFTL).slice(0,2);const m=mkO(r,[good,...oth].map(U),U(good));
 return {g:"tv",t:"choice",q:soft?"Какая согласная всегда мягкая?":"Какая согласная всегда твёрдая?",qu:soft?"Qaysi undosh doim yumshoq?":"Qaysi undosh doim qattiq?",qe:soft?"Which consonant is always soft?":"Which consonant is always hard?",o:m.o,a:m.a,why:Y(`Всегда ${soft?"мягкие":"твёрдые"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`,`Doim ${soft?"yumshoq":"qattiq"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`,`Always ${soft?"soft":"hard"}: ${(soft?SOFTL:HARDL).map(U).join(", ")}.`)}};
const cConsI=(r)=>{const good=pkR(r,HARDL),oth=shR(r,["т","н","м","с","р","д","л","б","в","п"]).slice(0,2);const m=mkO(r,[good,...oth].map(U),U(good));
 return {g:"tv",t:"choice",q:"После какой согласной буква И читается [ы]?",qu:"Qaysi undoshdan keyin И harfi [ы] deb oʻqiladi?",qe:"After which consonant is the letter И read [ы]?",o:m.o,a:m.a,why:Y("После Ж, Ш, Ц: жи — [жы], ши — [шы], ци — [цы].","Ж, Ш, Ц dan keyin: жи — [жы], ши — [шы], ци — [цы].","After Ж, Ш, Ц: жи — [жы], ши — [шы], ци — [цы].")}};
// слог → как читается (варианты ответа зависят от языка: строятся при показе; порядок задан заранее)
const cZhSyl=(r,syl)=>{const c=syl[0],hardc=HARDL.includes(c);const right=hardc?"ы":"и";const codes=["ы","и","э"];const ord=shR(r,[0,1,2]);const a=ord.indexOf(codes.indexOf(right));
 return {g:"zh",t:"choice",o:ord.map(i=>codes[i]),a,qf:()=>{const o=ord.map(i=>optS(c,codes[i]));return {q:`Как читается слог «${syl}»?`,qu:`«${syl}» boʻgʻini qanday oʻqiladi?`,qe:`How is the syllable «${syl}» read?`,o,a,ns:1,why:hardc?Y(`${U(c)} — всегда твёрдая, поэтому «${syl}» читается [${c}ы].`,`${U(c)} — doim qattiq, shuning uchun «${syl}» [${c}ы] deb oʻqiladi.`,`${U(c)} is always hard, so «${syl}» is read [${c}ы].`):Y(`После «${c}» буква И читается [и]: «${syl}» — [${c}и].`,`«${c}» dan keyin И harfi [и] deb oʻqiladi: «${syl}» — [${c}и].`,`After «${c}» the letter И is read [и]: «${syl}» is [${c}и].`)}}}};
const cZhWrite=(r,c)=>{const m=mkO(r,[c+"и",c+"ы",c+"а"],c+"и");
 return {g:"zh",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const x=rdS(c+"ы",true);return {q:`Слог читается «${x}». Как он пишется в словах урока?`,qu:`Boʻgʻin «${x}» deb oʻqiladi. Dars soʻzlarida u qanday yoziladi?`,qe:`The syllable is read «${x}». How is it written in the words of the lesson?`,why:Y(`После Ж и Ш пишем И, читаем [ы]: ${c}и.`,`Ж va Ш dan keyin И yozamiz, [ы] deb oʻqiymiz: ${c}и.`,`After Ж and Ш we write И and read [ы]: ${c}и.`)}}}};
const cZhWord=(r,w)=>{const codes=["ы","и","э"];const ord=shR(r,[0,1,2]);const a=ord.indexOf(0);
 return {g:"zh",t:"choice",o:ord.map(i=>codes[i]),a,ns:1,qf:()=>({q:`Как читается слово «${w[0]}»?`,qu:`«${w[0]}» soʻzi qanday oʻqiladi?`,qe:`How is the word «${w[0]}» read?`,o:ord.map(i=>optW(w,codes[i])),a,why:Y(`И после Ж, Ш, Ц читается [ы]: ${optW(w,"ы")}.`,`Ж, Ш, Ц dan keyingi И [ы] deb oʻqiladi: ${optW(w,"ы")}.`,`И after Ж, Ш, Ц is read [ы]: ${optW(w,"ы")}.`)})}};
const cWhichI=(r)=>{const good=pkR(r,ZHW),oth=shR(r,NOZH).slice(0,2);const m=mkO(r,[P(good),...oth],P(good));
 return {g:"zh",t:"choice",q:"В каком слове буква И читается [ы]?",qu:"Qaysi soʻzda И harfi [ы] deb oʻqiladi?",qe:"In which word is the letter И read [ы]?",o:m.o,a:m.a,ns:1,why:Y(`В слове «${P(good)}» И стоит после Ж, Ш или Ц: читается [ы].`,`«${P(good)}» soʻzida И Ж, Ш yoki Ц dan keyin turadi: [ы] deb oʻqiladi.`,`In the word «${P(good)}» И stands after Ж, Ш or Ц: it is read [ы].`)}};
const gapOf=(w,k)=>{const x=P(w),i=GAPS[x][k%GAPS[x].length];return {g:x.slice(0,i)+"_"+x.slice(i+1),l:x[i]}};
const cGapY=(r,w)=>{const x=P(w),ks=GAPS[x],k=ks.length>1?Math.floor(r()*ks.length):0,g=gapOf(w,k);
 return {g:"ms",t:"type",q:`Вставьте Ы или И: ${g.g}`,qu:`Ы yoki И ni qoʻying: ${g.g}`,qe:`Put in Ы or И: ${g.g}`,a:[g.l],ns:1,hi:WORDS.indexOf(w),why:g.l==="ы"?Y(`${w[0]} — буква «ы».`,`${w[0]} — «ы» harfi.`,`${w[0]} — the letter «ы».`):Y(`${w[0]} — буква «и» (после Ж, Ш, Ц пишем И).`,`${w[0]} — «и» harfi (Ж, Ш, Ц dan keyin И yozamiz).`,`${w[0]} — the letter «и» (after Ж, Ш, Ц we write И).`)}};
const cHasY=(r,has)=>{const good=pkR(r,has?YW:NOYW),oth=shR(r,has?NOYW:YW).slice(0,2);const m=mkO(r,[good,...oth].map(P),P(good));
 return {g:"ms",t:"choice",q:has?"В каком слове есть буква Ы?":"В каком слове нет буквы Ы?",qu:has?"Qaysi soʻzda Ы harfi bor?":"Qaysi soʻzda Ы harfi yoʻq?",qe:has?"Which word has the letter Ы?":"Which word has no letter Ы?",o:m.o,a:m.a,ns:1,why:Y(`${has?"Ы есть в слове":"Ы нет в слове"} «${P(good)}».`,`${has?"Ы bor":"Ы yoʻq"}: «${P(good)}».`,`${has?"Ы is in":"Ы is not in"} «${P(good)}».`)}};
const cSign=(r)=>{const m=mkO(r,["Ы","Ь","И"],"Ь");
 return {g:"ms",t:"choice",q:"Какая буква — знак, у неё нет звука?",qu:"Qaysi harf — belgi, uning tovushi yoʻq?",qe:"Which letter is a sign with no sound?",o:m.o,a:m.a,why:Y("Ь — знак: звука нет. Ы и И — гласные.","Ь — belgi: tovushi yoʻq. Ы va И — unlilar.","Ь is a sign: no sound. Ы and И are vowels.")}};
const cVow=(r)=>{const m=mkO(r,["Ы","Ь","Ж"],"Ы");
 return {g:"ms",t:"choice",q:"Какая буква — гласная?",qu:"Qaysi harf — unli?",qe:"Which letter is a vowel?",o:m.o,a:m.a,why:Y("Ы — гласная (звук [ы]). Ь — знак, Ж — согласная.","Ы — unli ([ы] tovushi). Ь — belgi, Ж — undosh.","Ы is a vowel (the sound [ы]). Ь is a sign, Ж is a consonant.")}};
const cSylN=(r,w,g)=>{const n=sylsOf(w).length;const m=mkO(r,["1","2","3"],String(n));
 return {g:g||"ms",t:"choice",q:`Сколько слогов в слове «${w[0]}»?`,qu:`«${w[0]}» soʻzida nechta boʻgʻin bor?`,qe:`How many syllables are in the word «${w[0]}»?`,o:m.o,a:m.a,why:Y(`В слове «${w[0]}» ${pl(n,"слог","слога","слогов")}: ${w[5]}.`,`«${w[0]}» soʻzida ${n} ta boʻgʻin bor: ${w[5]}.`,`The word «${w[0]}» has ${n} syllable${n===1?"":"s"}: ${w[5]}.`)}};
const SYLW=WORDS.filter(w=>["сын","рыба","машина","цифра","лыжи","цирк","жираф","мыло"].includes(P(w)));
const pairOf=p=>PAIRS.find(x=>x.includes(p));
const cPairT=(r,p)=>{const pr=pairOf(p);const m=mkO(r,pr.slice(),p);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const x=trw(p);return {q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,why:Y(`${p} — ${trw(p)}.`,`${p} — ${trw(p)}.`,`${p} — ${trw(p)}.`)}}}};
const cPairR=(r,p)=>{const pr=pairOf(p);const m=mkO(r,pr.slice(),p);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const x=rdP(p);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${p}».`,`«${x}» = «${p}».`,`«${x}» = «${p}».`)}}}};
const cSpell=(r,w)=>{const x=P(w),a=x.replace("ы","и"),b=x.replace("ы","е");const m=mkO(r,[x,a,b],x);
 return {g:"pr",t:"choice",o:m.o,a:m.a,ns:1,qf:()=>{const t=S.lang==="ru"?"":tl(w);return {q:"Выберите правильное написание"+(t?` (${t}).`:"."),qu:`Toʻgʻri yozilishini tanlang (${t}).`,qe:`Choose the correct spelling (${t}).`}},why:Y(`Правильно: ${x} — после твёрдой согласной пишем Ы.`,`Toʻgʻrisi: ${x} — qattiq undoshdan keyin Ы yoziladi.`,`Correct: ${x} — after a hard consonant we write Ы.`)}};
const cTr=(r,w,pool)=>{const o=[w,...shR(r,(pool||WORDS).filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"tr",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRt=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)].map(v=>WORDS.indexOf(v));return {g:"sl",t:"rt",wi:WORDS.indexOf(w),opts:shR(r,o)}};
const cRead=(r,w)=>{const o=[w,...shR(r,WORDS.filter(v=>v!==w)).slice(0,2)];const m=mkO(r,o.map(v=>v[0]),w[0]);
 return {g:"sl",t:"choice",o:m.o,a:m.a,qf:()=>{const x=rdW(w);return {q:`Слово читается «${x}». Какое слово?`,qu:`Soʻz «${x}» deb oʻqiladi. Qaysi soʻz?`,qe:`The word is read «${x}». Which word?`,why:Y(`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`,`«${x}» = «${w[0]}».`)}}}};
const cLetter=(r,X)=>{const has=WORDS.filter(w=>P(w).includes(X)),no=WORDS.filter(w=>!P(w).includes(X));const good=pkR(r,has),oth=shR(r,no).slice(0,2);const m=mkO(r,[good,...oth].map(w=>w[0]),good[0]);
 return {g:"sl",t:"choice",q:`В каком слове есть буква «${X}»?`,qu:`Qaysi soʻzda «${X}» harfi bor?`,qe:`Which word has the letter «${X}»?`,o:m.o,a:m.a,why:Y(`Буква «${X}» есть в слове «${good[0]}».`,`«${X}» harfi «${good[0]}» soʻzida bor.`,`The letter «${X}» is in the word «${good[0]}».`)}};
const cPhr=(r,pi)=>{const o=[pi,...shR(r,PH.map((_,i)=>i).filter(i=>i!==pi)).slice(0,2)];return {g:"ch",t:"trp",pi,opts:shR(r,o)}};
const ANSW=["сын","мать","дочь","мальчик"];
const cAns=(r,x)=>{const good=`Там ${x}.`;const noise=shR(r,["Кто там?","Да.","Нет.",`Там ${x}?`,`там ${x}.`]).slice(0,2);const m=mkO(r,[good,...noise],good);
 return {g:"ch",t:"choice",q:"— Кто там? — …",qm:"— Кто там? — …",qu:"Javobni tanlang.",qe:"Choose the reply.",o:m.o,a:m.a,why:Y(`На вопрос «Кто там?» отвечают: «${good}»`,`«Кто там?» (kim u yerda?) savoliga shunday javob beriladi: «${good}»`,`To «Кто там?» (who is there?) we answer: «${good}»`)}};
const cPunct=(r,x)=>{const good=`Там ${x}.`;const m=mkO(r,[good,`там ${x}.`,`Там ${x}`],good);
 return {g:"ch",t:"choice",q:"Выберите правильное предложение.",qu:"Toʻgʻri gapni tanlang.",qe:"Choose the correct sentence.",o:m.o,a:m.a,why:Y("Предложение начинается с заглавной буквы, в конце — точка.","Gap bosh harf bilan boshlanadi, oxirida — nuqta.","A sentence starts with a capital letter and ends with a full stop.")}};
const INSV=[["— … там? — Мы.","Кто",["Кто","Так","Как"]],["— Кто там? — … сын.","Там",["Там","Так","Как"]],["— Вы там? — … .","Да",["Да","Кто","Как"]],["— Там цирк? — … .","Нет",["Нет","Кто","Как"]]];
const INSW=[Y("«Кто там?» — вопрос про людей: «Мы» — ответ.","«Кто там?» — odamlar haqida savol: «Мы» — javob.","«Кто там?» asks about people: «Мы» is the answer."),Y("«Там сын.» — ответ на «Кто там?».","«Там сын.» — «Кто там?» ga javob.","«Там сын.» answers «Кто там?»."),Y("На вопрос «Вы там?» отвечают «Да» или «Нет».","«Вы там?» savoliga «Да» yoki «Нет» deb javob beriladi.","To «Вы там?» we answer «Да» or «Нет»."),Y("На вопрос «Там цирк?» отвечают «Да» или «Нет». Здесь — «Нет».","«Там цирк?» savoliga «Да» yoki «Нет» deb javob beriladi. Bu yerda — «Нет».","To «Там цирк?» we answer «Да» or «Нет». Here it is «Нет».")];
const cIns=(r,k)=>{const v=INSV[k];const m=mkO(r,v[2],v[1]);
 return {g:"ch",t:"choice",q:v[0],qm:v[0],qu:"Qoldirilgan soʻzni tanlang.",qe:"Choose the missing word.",o:m.o,a:m.a,why:INSW[k]}};
const kq=raw=>{const q=raw.qf?Object.assign({},raw,raw.qf()):raw;return JSON.stringify([q.q,q.why,q.wi,q.pi,q.hi,raw.g==="ch"&&q.o?q.o.slice().sort():0,q.o&&raw.g!=="ch"?q.o.slice().sort():0])};
const SYLZ=["жи","ши","ци","ли","ми","чи"];
function buildTR(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const out=[];const seen=new Set();
 // каждое задание банка уникально: при совпадении (то же слово, слог, вопрос) пробуем ещё раз
 const A=fn=>{let raw;for(let i=0;i<60;i++){raw=fn();const k=kq(raw);if(!seen.has(k)){seen.add(k);break}}out.push(raw)};
 // 1. Ы и И (15): твёрдый слог 3 + мягкий слог 3 + пара гласных 3 + чтение слога 3 + «всегда» 2 + «после какой согласной» 1
 for(let i=0;i<3;i++)A(()=>cHardY(r));for(let i=0;i<3;i++)A(()=>cSoftI(r));
 [true,false,r()<.5].forEach(f=>A(()=>cPairYI(r,f)));
 for(let i=0;i<3;i++)A(()=>cReadSyl(r));
 A(()=>cAlways(r,true));A(()=>cAlways(r,false));A(()=>cConsI(r));
 // 2. Жи, ши, ци (14): чтение слога 4 + «как пишется» 2 + чтение слова 5 + «в каком слове И читается [ы]» 3
 shR(r,SYLZ).slice(0,4).forEach(s=>A(()=>cZhSyl(r,s)));
 ["ж","ш"].forEach(c=>A(()=>cZhWrite(r,c)));
 shR(r,ZHW).slice(0,5).forEach(w=>A(()=>cZhWord(r,w)));
 for(let i=0;i<3;i++)A(()=>cWhichI(r));
 // 3. Слова и буквы (14): вставить Ы/И 6 + «есть Ы» 3 + знак/гласная 2 + слоги 3
 shR(r,WORDS.filter(w=>P(w)!=="ужин")).slice(0,6).forEach(w=>A(()=>cGapY(r,w)));
 A(()=>cHasY(r,true));A(()=>cHasY(r,true));A(()=>cHasY(r,false));
 A(()=>cSign(r));A(()=>cVow(r));
 const sylP=shR(r,SYLW);
 sylP.slice(0,3).forEach(w=>A(()=>cSylN(r,w)));
 // 4. Пары слов (14): значение 6 + чтение 4 + написание 4
 shR(r,PAIRS.flat()).forEach(p=>A(()=>cPairT(r,p)));
 shR(r,PAIRS.flat()).slice(0,4).forEach(p=>A(()=>cPairR(r,p)));
 shR(r,SPELLW).slice(0,4).forEach(w=>A(()=>cSpell(r,w)));
 // 5. Слова и перевод (15): перевод 5 + обратный 1 + чтение 4 + «буква в слове» 3 + слоги 2
 const ws=shR(r,WORDS);ws.slice(0,5).forEach(w=>A(()=>cTr(r,w)));A(()=>cRt(r,ws[5]));
 shR(r,WORDS).slice(0,4).forEach(w=>A(()=>cRead(r,w)));
 shR(r,["ы","ц","ш","ж","м","р"]).slice(0,3).forEach(X=>A(()=>cLetter(r,X)));
 sylP.slice(3,5).forEach(w=>A(()=>cSylN(r,w,"sl")));
 // 6. Читаем фразы (14): перевод фразы 5 + ответ на «Кто там?» 3 + правильное предложение 3 + вставить слово 3
 shR(r,PH.map((_,i)=>i)).slice(0,5).forEach(i=>A(()=>cPhr(r,i)));
 shR(r,ANSW).slice(0,3).forEach(x=>A(()=>cAns(r,x)));
 shR(r,["мать","дочь","мальчик","сын","цирк","машина"]).slice(0,3).forEach(x=>A(()=>cPunct(r,x)));
 shR(r,[0,1,2,3]).slice(0,3).forEach(k=>A(()=>cIns(r,k)));
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tv","Ы и И","Ы va И","Ы and И"],["zh","Жи, ши, ци","Жи, ши, ци","Жи, ши, ци"],["ms","Слова и буквы","Soʻzlar va harflar","Words and letters"],["pr","Пары слов","Soʻz juftliklari","Pairs of words"],["sl","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ch","Читаем фразы","Iboralarni oʻqiymiz","Reading phrases"]];
function buildTE(_E,seed){
 const r=mkRng(seed==null?(Date.now()^Math.floor(Math.random()*1e9)):seed);const T=[];const used=new Set();
 const fresh=pool=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=pkR(r,c.length?c:pool);used.add(P(w));return w};
 T.push(cHardY(r));                                                            // 1
 T.push(cSoftI(r));                                                            // 2
 T.push(cPairYI(r,r()<.5));                                                    // 3
 T.push(cReadSyl(r));                                                          // 4
 T.push(r()<.5?cConsI(r):cAlways(r,r()<.5));                                   // 5
 T.push(cZhSyl(r,pkR(r,SYLZ)));                                                // 6
 T.push(cZhWord(r,fresh(ZHW)));                                                // 7
 T.push(cWhichI(r));                                                           // 8
 {const k=shR(r,YW).slice(0,2+Math.floor(r()*2)),o=shR(r,NOYW).slice(0,5-k.length);const all=shR(r,[...k,...o]);
  all.forEach(w=>used.add(P(w)));
  T.push({t:"many",q:"Выберите все слова с буквой Ы.",qu:"Ы harfi bor hamma soʻzlarni tanlang.",qe:"Choose all the words with the letter Ы.",o:all.map(P),a:all.map((w,i)=>/ы/.test(P(w))?i:-1).filter(i=>i>=0),ns:1,why:Y(`Ы есть в словах: ${k.map(P).join(", ")}.`,`Ы bor: ${k.map(P).join(", ")}.`,`Ы is in: ${k.map(P).join(", ")}.`)})}   // 9
 T.push(cGapY(r,fresh(WORDS.filter(w=>P(w)!=="ужин"))));                       // 10
 T.push(r()<.5?cSign(r):cVow(r));                                              // 11
 T.push(cPairT(r,pkR(r,PAIRS.flat())));                                        // 12
 T.push(cPairR(r,pkR(r,PAIRS.flat())));                                        // 13
 T.push(cSpell(r,fresh(SPELLW)));                                              // 14
 T.push(cTr(r,fresh()));                                                       // 15
 T.push(cSylN(r,fresh(SYLW)));                                                 // 16
 T.push(r()<.5?cPhr(r,pkR(r,[0,1,2,3,4,5,6,7,8])):cAns(r,pkR(r,ANSW)));        // 17
 return T;
}
/* вопрос «слово → перевод», «перевод → слово», «фраза → перевод» строится при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr"){const x=q.tq||WORDS[q.wi][0];return {t:"choice",p:q.p,q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),pl:1,tr:1}}
 if(q.t==="rt"){const x=tl(WORDS[q.wi]);return {t:"choice",q:`Какое слово значит «${x}»?`,qu:`Qaysi soʻz «${x}» maʼnosini bildiradi?`,qe:`Which word means «${x}»?`,o:q.opts.map(i=>WORDS[i][0]),a:q.opts.indexOf(q.wi),why:Y(`${WORDS[q.wi][0]} — ${tl(WORDS[q.wi])}.`),tr:1}}
 if(q.t==="trp"){const x=PH[q.pi][0];return {t:"choice",q:`Что значит «${x}»?`,qu:`«${x}» nima degani?`,qe:`What does «${x}» mean?`,o:q.opts.map(PHT),a:q.opts.indexOf(q.pi),why:Y(`${PH[q.pi][0]} — ${PHT(q.pi)}`),pl:1,tr:1}}
 return q;
}
const mix=(E,all)=>{const r=mkRng(Date.now()&0xffffff);let o=[];["tv","zh","ms","pr","sl","ch"].forEach(g=>o=o.concat(shR(r,all.filter(q=>q.g===g)).slice(0,g==="tv"||g==="zh"?4:3)));return shR(r,o).slice(0,20)};
return {
 trainer:{modes:MODES,mixN:20,mixAll:true,build:buildTR,mix,resolve},
 test:{title:Y("Тест урока","Dars testi","Lesson test"),modes:[{id:"lesson",build:buildTE}]},
 debug:{mkRng,rdW,rdS,PH,PAIRS,GAPS,optS,optW}
};
});

/* Генераторы урока A1-2.4: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// формы трёх глаголов (готовые; таблица в теории)
const F={
 "любить":{"я":"люблю","ты":"любишь","он":"любит","мы":"любим","вы":"любите","они":"любят"},
 "хотеть":{"я":"хочу","ты":"хочешь","он":"хочет","мы":"хотим","вы":"хотите","они":"хотят"},
 "мочь":{"я":"могу","ты":"можешь","он":"может","мы":"можем","вы":"можете","они":"могут"}
};
const PERS=["я","ты","он","мы","вы","они"];
const PERSL={"я":["men","I"],"ты":["sen","you (ty)"],"он":["u (u — он, она, ism)","he, she, a name"],"мы":["biz","we"],"вы":["siz","you (vy)"],"они":["ular (ikkita ism ham)","they (two names too)"]};
// подлежащие: [русский текст, ключ формы]
const SUBJ=[["Я","я"],["Ты","ты"],["Вы","вы"],["Мы","мы"],["Они","они"],["Он","он"],["Она","он"],["Анна","он"],["Ахмад","он"],["Мария","он"],["Алишер","он"],["Анна и Мария","они"],["Ахмад и Алишер","они"]];
// вторые глаголы (инфинитивы) для каждого из трёх глаголов
const INF2={
 "любить":["читать","писать","гулять","работать","спать","пить","есть","говорить по-русски"],
 "хотеть":["пить","есть","спать","гулять","читать","писать","работать","говорить по-русски"],
 "мочь":["читать","писать","гулять","работать","пить","есть","говорить по-русски"]
};
const VERBS=["любить","хотеть","мочь"];
const QV={"любить":"любите","хотеть":"хотите","мочь":"можете"};     // форма «вы» для вопроса
const QT={"любить":"любишь","хотеть":"хочешь","мочь":"можешь"};     // форма «ты»
const FOODS=["чай","сок","хлеб","молоко","яблоко"];
// безопасные позиции для пропуска буквы (проверено словарём pymorphy3: другая буква не даёт слова)
const BL={"любить":[1,2,3],"хотеть":[1,2,3,4,5],"читать":[1,3,4,5],"писать":[0,1,3,5],"гулять":[1,2,3,4,5],"говорить":[0,1,2,3,4,5],"спать":[0,4],"работать":[0,1,2,3,4,5,6,7],"есть":[1,3],"можно":[1,3,4],"нельзя":[0,1,2,3,4,5]};
const STRESSW=["любить","хотеть","читать","писать","гулять","говорить","работать","можно","по-русски","нельзя"];
const sbj=s=>s[0], key=s=>s[1];
const who=(k)=>Y(`${k}`,`${PERSL[k][0]}`,`${PERSL[k][1]}`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pickV=(vs)=>pk(vs||VERBS);
 const pickI=v=>pk(INF2[v]);
 const tabLine=v=>`${F[v]["я"]}, ${F[v]["ты"]}, ${F[v]["он"]}, ${F[v]["мы"]}, ${F[v]["вы"]}, ${F[v]["они"]}`;
 // --- форма глагола к подлежащему (выбор)
 B.form=(v0)=>{const v=v0||pickV();const s=pk(SUBJ);const k=key(s),inf=pickI(v);const right=F[v][k];
  const others=sh(PERS.filter(p=>F[v][p]!==right)).slice(0,2).map(p=>F[v][p]);const m=mk([right,...others],right);
  return {t:"choice",q:[`${sbj(s)} ___ ${inf}. (${v})`],o:m.o,a:m.a,why:Y(`«${sbj(s)}» → «${right}». ${v}: ${tabLine(v)}.`,`«${sbj(s)}» — ${PERSL[k][0]}: «${right}». ${v}: ${tabLine(v)}.`,`«${sbj(s)}» — ${PERSL[k][1]}: «${right}». ${v}: ${tabLine(v)}.`)}};
 // --- форма глагола: ввод
 B.formT=(v0)=>{const v=v0||pickV();const s=pk(SUBJ);const k=key(s),inf=pickI(v);const right=F[v][k];
  return {t:"type",q:[I("Feʼl shaklini yozing:","Type the verb form:","Впишите форму глагола:"),`${sbj(s)} ___ ${inf}. (${v})`],a:[right],hi:idxW(v),why:Y(`«${sbj(s)}» → «${right}». ${v}: ${tabLine(v)}.`,`«${sbj(s)}» — ${PERSL[k][0]}: «${right}». ${v}: ${tabLine(v)}.`,`«${sbj(s)}» — ${PERSL[k][1]}: «${right}». ${v}: ${tabLine(v)}.`)}};
 // --- какое местоимение подходит к форме
 B.pron=()=>{const v=pickV();const p=pk(["я","ты","мы","вы","они"]);const inf=pickI(v);const right=cap(p);
  const m=mk([right,...sh(["Я","Ты","Мы","Вы","Они"].filter(x=>x!==right)).slice(0,2)],right);
  return {t:"choice",q:[`___ ${F[v][p]} ${inf}.`,I("Qaysi olmosh mos keladi?","Which pronoun fits?","Какое местоимение подходит?")],o:m.o,a:m.a,why:Y(`«${F[v][p]}» — форма «${p}» (${v}).`,`«${F[v][p]}» — «${p}» shakli (${PERSL[p][0]}).`,`«${F[v][p]}» is the «${p}» form (${PERSL[p][1]}).`)}};
 // --- что вы хотите / любите / можете? — ответ с тем же глаголом
 B.what=()=>{const v=pickV();const inf=pickI(v);const qw={"любить":"любите","хотеть":"хотите","мочь":"можете"}[v];
  const right=`Я ${F[v]["я"]} ${inf}.`;const others=VERBS.filter(x=>x!==v).map(x=>`Я ${F[x]["я"]} ${inf}.`);const m=mk([right,...others],right);
  return {t:"choice",q:`— Что вы ${qw}?`,o:m.o,a:m.a,why:Y(`Вопрос с «${qw}» — ответ с «${F[v]["я"]}»: «${right}»`,`«${qw}» bilan savolga «${F[v]["я"]}» bilan javob: «${right}»`,`A question with «${qw}» gets the answer with «${F[v]["я"]}»: «${right}»`)}};
 // --- вопрос с «вы» / «ты» — ответ «Да, я …»
 B.ans=()=>{const v=pickV();const inf=pickI(v);const you=pk(["вы","ты"]);const qf=you==="вы"?F[v]["вы"]:F[v]["ты"];
  const right=F[v]["я"];const wrong=sh([F[v]["вы"],F[v]["ты"],F[v]["он"],F[v]["они"]].filter(x=>x!==right)).slice(0,2);const m=mk([right,...wrong],right);
  return {t:"choice",q:`— ${cap(you)==="Вы"?"Вы":"Ты"} ${qf} ${inf}? — Да, я ___ ${inf}.`,o:m.o,a:m.a,why:Y(`В ответе о себе — «я»: «${right}».`,`Oʻzimiz haqimizda — «я»: «${right}» (men).`,`About ourselves — «я»: «${right}» (I).`)}};
 // --- «не» (нужное слово)
 B.neg=()=>{const v=pickV();const s=pk(SUBJ);const inf=pickI(v);const k=key(s);const m=mk(["не","нет","и"],"не");
  return {t:"choice",q:[`${sbj(s)} ___ ${F[v][k]} ${inf}. (–)`,I("«Yoʻq» deng. Qaysi soʻz kerak?","Say «no». Which word is needed?","Скажите «нет». Какое слово нужно?")],o:m.o,a:m.a,why:Y("«не» стоит перед глаголом. «Нет» — это ответ на вопрос.","«не» feʼldan oldin turadi. «Нет» — savolga javob.","«не» stands before the verb. «Нет» is an answer to a question.")}};
 // --- можно / нельзя
 B.sign=()=>{const plus=pk([true,false]);const inf=pk(["читать","писать","гулять","пить","есть","спать","говорить"]);const place=pk(["Здесь","Там"]);const m=mk(["можно","нельзя","могу"],plus?"можно":"нельзя");
  return {t:"choice",q:[`${plus?"(+)":"(–)"} ${place} ___ ${inf}.`,I("(+) — ruxsat bor, (–) — ruxsat yoʻq.","(+) means allowed, (–) means not allowed.","(+) — разрешено, (–) — не разрешено.")],o:m.o,a:m.a,why:plus?Y("(+) — разрешено: «можно».","(+) — ruxsat bor: «можно».","(+) — allowed: «можно»."):Y("(–) — не разрешено: «нельзя».","(–) — ruxsat yoʻq: «нельзя».","(–) — not allowed: «нельзя».")}};
 // --- правильное предложение (две формы-ошибки из таблицы)
 B.fix=()=>{const v=pickV();const s=pk(SUBJ.filter(x=>x[0]!=="Анна и Мария"&&x[0]!=="Ахмад и Алишер"));const k=key(s),inf=pickI(v);const right=F[v][k];
  const wr=sh(PERS.filter(p=>F[v][p]!==right)).slice(0,2).map(p=>F[v][p]);
  const mkS=f=>`${sbj(s)} ${f} ${inf}.`;const good=mkS(right);const m=mk([good,mkS(wr[0]),mkS(wr[1])],good);
  return {t:"choice",q:I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o:m.o,a:m.a,ns:0,why:Y(`«${sbj(s)}» → «${right}».`,`«${sbj(s)}» — ${PERSL[k][0]}: «${right}».`,`«${sbj(s)}» — ${PERSL[k][1]}: «${right}».`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const Wo=Y("Порядок: кто — глагол — инфинитив.","Tartib: ega — feʼl — infinitiv.","Order: who — verb — infinitive.");
 const Wq=I("Savol tuzing.","Make a question.","Составьте вопрос.");
 const sp=inf=>inf.split(" ");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;
  const v=pickV(),inf=pickI(v),s1=pk(SUBJ.filter(x=>["Я","Мы","Они","Анна","Ахмад","Мария","Алишер"].includes(x[0])));
  switch(k){
   case 0:{const inf0=pk(["пить","есть","спать","гулять"]);return ord(["Я","хочу",inf0],`Я хочу ${inf0}`,".",Wo)}
   case 1:{const inf0=pk(["читать","писать","гулять","работать"]);return ord(["Я","люблю",inf0],`Я люблю ${inf0}`,".",Wo)}
   case 2:{const nm=pk(["Анна","Ахмад","Мария","Алишер"]);const inf0=pk(["пить","есть","спать","гулять"]);const f=(["Анна","Мария"].includes(nm)||true)?"хочет":"хочет";return ord([nm,f,inf0],`${nm} ${f} ${inf0}`,".",Wo)}
   case 3:{const inf0=pk(["читать","гулять","работать","писать"]);return ord(["Вы","любите",inf0],`Вы любите ${inf0}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),Wq)}
   case 4:return ord(["Что","вы","хотите"],"Что вы хотите","?",Y("Сначала «Что», потом «вы хотите».","Avval «Что», keyin «вы хотите».","First «Что», then «вы хотите»."),Wq);
   case 5:{return ord(["Мы","можем","говорить","по-русски"],"Мы можем говорить по-русски",".",Wo)}
   case 6:{const inf0=pk(["читать","писать","гулять","пить"]);return ord(["Я","не","хочу",inf0],`Я не хочу ${inf0}`,".",Y("Порядок: кто — «не» — глагол — инфинитив.","Tartib: ega — «не» — feʼl — infinitiv.","Order: who — «не» — verb — infinitive."))}
   case 7:{const inf0=pk(["читать","писать","гулять","работать"]);return ord(["Они","не","любят",inf0],`Они не любят ${inf0}`,".",Y("Порядок: кто — «не» — глагол — инфинитив.","Tartib: ega — «не» — feʼl — infinitiv.","Order: who — «не» — verb — infinitive."))}
   case 8:{const inf0=pk(["читать","писать","гулять","спать"]);const pl2=pk(["Здесь","Там"]);const w=pk(["можно","нельзя"]);return ord([pl2,w,inf0],`${pl2} ${w} ${inf0}`,".",Y("Порядок: место — «можно / нельзя» — инфинитив.","Tartib: joy — «можно / нельзя» — infinitiv.","Order: place — «можно / нельзя» — infinitive."))}
   case 9:{const inf0=pk(["читать","писать","гулять","пить"]);return ord(["Ты","можешь",inf0],`Ты можешь ${inf0}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),Wq)}
   case 10:{const fd=pk(FOODS);return ord(["Я","хочу",fd],`Я хочу ${fd}`,".",Y("После «хочу» может стоять слово: чай, сок, хлеб, молоко, яблоко.","«хочу» dan keyin soʻz turishi mumkin: чай, сок, хлеб, молоко, яблоко.","After «хочу» there can be a word: чай, сок, хлеб, молоко, яблоко."))}
   default:{const inf0=pk(["писать","работать","гулять","читать"]);return ord(["Ты","любишь",inf0],`Ты любишь ${inf0}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),Wq)}
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(w[0])+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=findW(x);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(24);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["love","Любить","Любить feʼli","The verb любить"],["wm","Хотеть и мочь","Хотеть va мочь","Хотеть and мочь"],["who","Какая форма?","Qaysi shakl?","Which form?"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["neg","«Не», можно, нельзя","«Не», можно, нельзя","«Не», можно, нельзя"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. любить (14): 8 выбор + 6 ввод
 addN("love",8,()=>BT_.form("любить"));addN("love",6,()=>BT_.formT("любить"));
 // 3. хотеть и мочь (14)
 addN("wm",4,()=>BT_.form("хотеть"));addN("wm",4,()=>BT_.form("мочь"));addN("wm",3,()=>BT_.formT("хотеть"));addN("wm",3,()=>BT_.formT("мочь"));
 // 4. какая форма (14): местоимение к форме, форма к местоимению, верное предложение
 addN("who",6,()=>BT_.pron());addN("who",4,()=>BT_.form());addN("who",4,()=>BT_.fix());
 // 5. вопрос и ответ (14)
 addN("qa",6,()=>BT_.what());addN("qa",8,()=>BT_.ans());
 // 6. не, можно, нельзя (14)
 addN("neg",7,()=>BT_.neg());addN("neg",7,()=>BT_.sign());
 // 7. порядок слов (12: все двенадцать схем)
 addN("ord",12,i=>BT_.ord(i));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 add(()=>B.form("любить"));add(()=>B.form("хотеть"));add(()=>B.form("мочь"));add(()=>B.form());
 add(()=>B.formT("любить"));add(()=>B.formT(rnd(["хотеть","мочь"])));
 add(B.pron);add(B.what);add(B.ans);add(B.ans);add(B.neg);add(B.sign);add(B.fix);
 add(()=>B.ord(rnd([0,1,2,3,4,5,6,7,8,9,10,11])));
 add(()=>B.blank());add(()=>B.stress());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Алишер. Я студент. Я люблю читать. Я не люблю гулять. Я хочу пить. Меня зовут Анна. Я учительница. Я люблю гулять. Я не люблю читать. Я хочу есть. Меня зовут Мария. Я врач. Я люблю спать. Я не могу говорить по-русски.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Алишер любит читать.",0,Y("В тексте: «Меня зовут Алишер … Я люблю читать».","Matnda: «Меня зовут Алишер … Я люблю читать».","In the text: «Меня зовут Алишер … Я люблю читать»."));
 tf("Анна любит читать.",1,Y("В тексте: «Я не люблю читать».","Matnda: «Я не люблю читать».","In the text: «Я не люблю читать»."));
 tf("Мария любит спать.",0,Y("В тексте: «Меня зовут Мария … Я люблю спать».","Matnda: «Меня зовут Мария … Я люблю спать».","In the text: «Меня зовут Мария … Я люблю спать»."));
 tf("Анна хочет пить.",1,Y("В тексте: «Я хочу есть».","Matnda: «Я хочу есть».","In the text: «Я хочу есть»."));
 tf("Алишер не любит гулять.",0,Y("В тексте: «Я не люблю гулять».","Matnda: «Я не люблю гулять».","In the text: «Я не люблю гулять»."));
 tf("Мария может говорить по-русски.",1,Y("В тексте: «Я не могу говорить по-русски».","Matnda: «Я не могу говорить по-русски».","In the text: «Я не могу говорить по-русски»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const WHO=I("Bu kim?","Who is this?","Кто это?");
 c(["«Я хочу пить.»",WHO],["Алишер","Анна","Мария"],0,Y("Пить хочет Алишер.","Alisher ichishni xohlaydi.","Alisher wants to drink."));
 c(["«Я хочу есть.»",WHO],["Алишер","Анна","Мария"],1,Y("Есть хочет Анна.","Anna yeyishni xohlaydi.","Anna wants to eat."));
 c(["«Я люблю спать.»",WHO],["Алишер","Анна","Мария"],2,Y("Спать любит Мария.","Mariya uxlashni yaxshi koʻradi.","Maria likes to sleep."));
 c(["Кто любит гулять?"],["Алишер","Анна","Мария"],1,Y("Гулять любит Анна.","Sayr qilishni Anna yaxshi koʻradi.","Anna likes to walk."));
 c(["Что Алишер любит?"],["читать","гулять","спать"],0,Y("Алишер любит читать.","Alisher oʻqishni yaxshi koʻradi.","Alisher likes to read."));
 c(["Что Анна хочет?"],["пить","есть","спать"],1,Y("Анна хочет есть.","Anna yeyishni xohlaydi.","Anna wants to eat."));
 c(["Кто не может говорить по-русски?"],["Алишер","Анна","Мария"],2,Y("Не может Мария.","Qila olmaydi — Mariya.","Maria cannot."));
 c(["Мария — ___."],["врач","студентка","учительница"],0,Y("Мария — врач.","Mariya — shifokor.","Maria is a doctor."));
 return T;
}
/* задания «слово → перевод» строятся при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${P(q.w)}» nimani anglatadi?`,`What does «${P(q.w)}» mean?`,`Что значит «${P(q.w)}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${P(q.w)} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${P(q.tw)}» nimani anglatadi?`,`What does «${P(q.tw)}» mean?`,`Что значит «${P(q.tw)}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${P(q.tw)} — ${tl(q.tw)}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала прочитайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,BL,F,FOODS,buildTRKI,TRKI_TXT,SUBJ,INF2}
};
});

/* Генераторы урока A1-2.1: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Формы «говорю, говоришь, говорит, говорите» — готовые модели только для «говорить» (урок учит модели, а не спряжение). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NAMES=["Азиз","Тимур","Вера","Ольга","Зарина","Лола"];                      // имена-примеры без биографии: в них любой язык
const HEROES=["Алишер","Анна","Нодира","Кейт"];                                  // герои: только факт «национальность → язык» (верный по базе)
const PEOPLE={Алишер:{g:"m",nat:"узбек",L:0},Азиз:{g:"m",nat:"узбек",L:0},Анна:{g:"f",nat:"русская",L:1},Ольга:{g:"f",nat:"русская",L:1},Нодира:{g:"f",nat:"узбечка",L:0},Кейт:{g:"f",nat:"англичанка",L:2}};
const LANGS=["по-узбекски","по-русски","по-английски"];                    // индекс: 0 узбекский, 1 русский, 2 английский
const LU=["oʻzbekcha","ruscha","inglizcha"],LE=["Uzbek","Russian","English"];
const FORMS=["говорю","говоришь","говорит","говорите"];
const COUNTRY={"Узбекистан":["Узбекистана",0],"Россия":["России",1],"Англия":["Англии",2],"США":["США",2]};
const KTO=["врач","друг","сосед","студент","мама","брат"],CHTO=["школа","парк","дом","университет","окно","книга"],INF=["читать","писать","говорить","слушать","учить","знать","делать"];
// проверено словарём pymorphy3: пропуск в этих позициях даёт только исходное слово (двойных ответов нет)
const BL={"делать":[1,5],"читать":[1,3,4,5],"писать":[0,1,3,5],"говорить":[0,1,2,3,4,5],"слушать":[0,4,5,6],"учить":[0,2],"сосед":[0,1,2],"соседка":[0,1,2,3,5],"немного":[3,4,5],"плохо":[0,1,2,3],"знать":[2]};
const STRESSW=["делать","читать","писать","говорить","слушать","учить","немного","плохо","сосед","соседка","по-русски","по-узбекски","по-английски"];
const lu=i=>Y(`${LANGS[i]}`,`${LU[i]}`,`${LE[i]}`);
const whyLang=(i,x)=>Y(`${x} — ${LANGS[i]}.`,`${x} — ${LANGS[i]} (${LU[i]}).`,`${x} — ${LANGS[i]} (${LE[i]}).`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- На каком языке говорит человек
 B.lang=()=>{const k=pk(Object.keys(PEOPLE).concat(["m","f","m"]));let q,L,x;
  if(PEOPLE[k]){const p=PEOPLE[k];L=p.L;x=p.nat;q=`${k} — ${p.nat}. ${p.g==="m"?"Он":"Она"} говорит ___.`}
  else if(k==="m"){const t=pk([["американец",2],["узбек",0]]);L=t[1];x=t[0];q=`Он ${t[0]}. Он говорит ___.`}
  else{const t=pk([["англичанка",2],["узбечка",0],["американка",2]]);L=t[1];x=t[0];q=`Она ${t[0]}. Она говорит ___.`}
  const m=mk(LANGS,LANGS[L]);
  return {t:"choice",q,o:m.o,a:m.a,why:whyLang(L,x)}};
 B.lang2=()=>{const c=pk(Object.keys(COUNTRY));const [gen,L]=COUNTRY[c];const m=mk(LANGS,LANGS[L]);
  return {t:"choice",q:`Я из ${gen}. Я говорю ___.`,o:m.o,a:m.a,why:Y(`Из ${gen} — ${LANGS[L]}.`,`${gen} — ${LANGS[L]} (${LU[L]}).`,`${gen} — ${LANGS[L]} (${LE[L]}).`)}};
 // --- говорю / говоришь / говорит / говорите
 B.form=()=>{const k=pk([["Я","говорю"],["Ты","говоришь"],["Вы","говорите"],["Он","говорит"],["Она","говорит"],["N","говорит"],["N2","говоришь"],["N3","говорите"],["Я","говорю"]]);
  const L=pk(LANGS);let s=k[0],f=k[1],pre="",post=".";
  const nm=pk(NAMES);
  if(s==="N"){s=nm}else if(s==="N2"){s="ты";pre=`${nm}, `;post="?"}else if(s==="N3"){s="вы";pre=`${nm}, `;post="?"}
  else if(s==="Ты"||s==="Вы"){post=pk([".","?"])}
  const q=`${pre}${pre?s:s} ___ ${L}${post}`;
  const sub=pre?s:s;
  const m=mk(FORMS,f);
  const whyS={говорю:["я","men","I"],говоришь:["ты","sen","you (friend)"],говорит:["он, она, имя","u, ism","he, she, a name"],говорите:["вы","siz","you (polite)"]}[f];
  return {t:"choice",q,o:m.o,a:m.a,why:Y(`«${whyS[0]}» — «${f}».`,`«${whyS[0]}» (${whyS[1]}) — «${f}».`,`«${whyS[0]}» (${whyS[2]}) — «${f}».`)}};
 // --- Кто это? Что это? Что делать?
 B.q3=()=>{const k=pk(["kto","chto","inf","inf"]);const w=k==="kto"?pk(KTO):k==="chto"?pk(CHTO):pk(INF);const r=k==="kto"?"Кто это?":k==="chto"?"Что это?":"Что делать?";
  const m=mk(["Кто это?","Что это?","Что делать?"],r);
  return {t:"choice",q:[I("Savolni tanlang:","Choose the question:","Выберите вопрос:"),`«${w}»`],o:m.o,a:m.a,why:k==="inf"?Y(`«${w}» — на -ть: «Что делать?».`,`«${w}» -ть bilan tugaydi: «Что делать?» (nima qilish kerak?).`,`«${w}» ends in -ть: «Что делать?» (what to do?).`):k==="kto"?Y(`«${w}» — человек: «Кто это?».`,`«${w}» — odam: «Кто это?» (kim?).`,`«${w}» is a person: «Кто это?» (who?).`):Y(`«${w}» — вещь или место: «Что это?».`,`«${w}» — narsa yoki joy: «Что это?» (nima?).`,`«${w}» is a thing or a place: «Что это?» (what?).`)}};
 B.inf=()=>{const w=pk(INF);const a=pk(KTO.concat(CHTO));let b=pk(KTO.concat(CHTO));if(b===a)b=a===KTO[0]?CHTO[0]:KTO[0];
  const m=mk([w,a,b],w);
  return {t:"choice",q:["Что делать?",I("Qaysi soʻz javob boʻladi?","Which word answers?","Какое слово отвечает?")],o:m.o,a:m.a,why:Y(`«${w}» — «Что делать?» (-ть).`,`«${w}» — «Что делать?» (-ть).`,`«${w}» — «Что делать?» (-ть).`)}};
 // --- вопрос и ответ
 B.ansYes=()=>{const i=pk([0,1,2]);const ty=pk([0,1]);const L=LANGS[i];
  const q=ty?`— Ты говоришь ${L}?`:`— Вы говорите ${L}?`;const good=`Да, я говорю ${L}.`;
  const m=mk([good,`Да, ${ty?"ты говоришь":"вы говорите"} ${L}.`,`Да, я говорит ${L}.`],good);
  return {t:"choice",q,o:m.o,a:m.a,why:Y(`Отвечаем «я говорю»: «${good}»`,`«я говорю» deb javob beramiz: «${good}»`,`We answer «я говорю»: «${good}»`)}};
 B.ansNo=()=>{const i=pk([0,1,2]);const ty=pk([0,1]);const L=LANGS[i];
  const q=ty?`— Ты говоришь ${L}?`:`— Вы говорите ${L}?`;const good=`Нет, я не говорю ${L}.`;
  const m=mk([good,`Нет, я говорю ${L} не.`,`Нет, я нет говорю ${L}.`],good);
  return {t:"choice",q,o:m.o,a:m.a,why:Y("«не» стоит перед глаголом: «я не говорю».","«не» feʼldan oldin turadi: «я не говорю».","«не» stands before the verb: «я не говорю».")}};
 B.ansFact=()=>{const n=pk(Object.keys(PEOPLE));const p=PEOPLE[n];const he=p.g==="m"?"Он":"Она",he2=p.g==="m"?"Она":"Он";const L=LANGS[p.L];
  const good=`Да, ${he.toLowerCase()} говорит ${L}.`;const m=mk([good,`Нет, ${he.toLowerCase()} не говорит ${L}.`,`Да, ${he2.toLowerCase()} говорит ${L}.`],good);
  return {t:"choice",q:[`${n} — ${p.nat}.`,`— ${n} говорит ${L}?`],o:m.o,a:m.a,why:Y(`${n} — ${p.nat}: «${good}»`,`${n} — ${p.nat}: «${good}»`,`${n} is ${p.nat}: «${good}»`)}};
 B.neg=()=>{const L=pk(LANGS);const good=`Я не говорю ${L}.`;
  const m=mk([good,`Я говорю ${L} не.`,`Я нет говорю ${L}.`],good);
  return {t:"choice",q:I("Toʻgʻri gapni tanlang. «Men … gapirmayman.»","Choose the correct sentence: «I do not speak …».","Выберите правильное предложение: «Я не говорю …»."),o:m.o,a:m.a,why:Y("«не» — перед глаголом.","«не» — feʼldan oldin.","«не» — before the verb.")}};
 B.adv=()=>{const k=pk([["немного","biroz","a little"],["плохо","yomon","badly"],["хорошо","yaxshi","well"]]);const L=pk(LANGS);
  const m=mk(["немного","плохо","хорошо"],k[0]);
  return {t:"choice",q:[`Я ___ говорю ${L}.`,I(`«${k[1]}»`,`“${k[2]}”`,`«${k[0]}»`)],o:m.o,a:m.a,why:Y(`«${k[0]}» — перед глаголом.`,`«${k[0]}» (${k[1]}) — feʼldan oldin.`,`«${k[0]}» (${k[2]}) — before the verb.`)}};
 B.spell=()=>{const L=pk(LANGS);const nm=pk(NAMES);const good=pk([`Я говорю ${L}.`,`${nm} говорит ${L}.`]);
  const bad1=good.replace("по-","по ");const bad2=good.replace(/по-(\p{L})/u,(x,c)=>"по-"+c.toUpperCase());
  const m=mk([good,bad1,bad2],good);
  return {t:"choice",q:I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."),o:m.o,a:m.a,ns:1,why:Y("«по-русски»: чёрточка и маленькая буква.","«по-русски»: chiziqcha va kichik harf.","«по-русски»: a hyphen and a small letter.")}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const Wn=Y("Порядок: кто + (не) + глагол + по-… .","Tartib: kim + (не) + feʼl + по-… .","Order: who + (не) + verb + по-… .");
 const QI=I("Savol tuzing.","Make a question.","Составьте вопрос.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;const L=pk(LANGS);const n=pk(NAMES);const L2=pk(LANGS.filter(x=>x!==L));
  switch(k){
   case 0:return ord(["Я","говорю",L],[`Я говорю ${L}`,`${L[0].toUpperCase()+L.slice(1)} я говорю`],".",Wn);
   case 1:return ord([n,"говорит",L],[`${n} говорит ${L}`,`${L[0].toUpperCase()+L.slice(1)} ${n} говорит`],".",Wn);
   case 2:return ord(["Вы","говорите",L],[`Вы говорите ${L}`,`${L[0].toUpperCase()+L.slice(1)} вы говорите`],"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),QI);
   case 3:return ord(["Ты","говоришь",L],[`Ты говоришь ${L}`,`${L[0].toUpperCase()+L.slice(1)} ты говоришь`],"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),QI);
   case 4:return ord(["Я","не","говорю",L],[`Я не говорю ${L}`,`Я ${L} не говорю`],".",Y("«не» — перед глаголом: «Я не говорю …».","«не» — feʼldan oldin: «Я не говорю …».","«не» — before the verb: «Я не говорю …»."));
   case 5:return ord(["Он","не","говорит",L],[`Он не говорит ${L}`,`Он ${L} не говорит`],".",Y("«не» — перед глаголом: «Он не говорит …».","«не» — feʼldan oldin: «Он не говорит …».","«не» — before the verb: «Он не говорит …»."));
   case 6:return ord(["Что","делать"],"Что делать","?",Y("Готовая фраза: «Что делать?»","Tayyor ibora: «Что делать?»","A ready phrase: «Что делать?»"),QI);
   case 7:return ord(["Читать","и","писать"],["Читать и писать","Писать и читать"],".",Y("«Читать и писать»: два глагола с «и».","«Читать и писать»: «и» bilan ikki feʼl.","«Читать и писать»: two verbs with «и»."));
   case 8:return ord(["Я","немного","говорю",L],[`Я немного говорю ${L}`,`Я говорю ${L} немного`,`Я говорю немного ${L}`],".",Y("«немного» — перед глаголом.","«немного» — feʼldan oldin.","«немного» — before the verb."));
   case 9:return ord([n,"плохо","говорит",L2],[`${n} плохо говорит ${L2}`,`${n} говорит ${L2} плохо`,`${n} говорит плохо ${L2}`],".",Y("«плохо» — перед глаголом.","«плохо» — feʼldan oldin.","«плохо» — before the verb."));
   case 10:return ord(["Вы","не","говорите",L],[`Вы не говорите ${L}`,`Вы ${L} не говорите`],".",Y("«не» — перед глаголом: «Вы не говорите …».","«не» — feʼldan oldin: «Вы не говорите …».","«не» — before the verb: «Вы не говорите …»."));
   default:return ord([n,"не","говорит",L],[`${n} не говорит ${L}`,`${n} ${L} не говорит`],".",Wn);
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(findW(x)[0])+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=findW(x);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(21);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["inf","Что делать?","Nima qilish kerak?","What to do?"],["lang","Язык: по-…","Til: по-…","Language: по-…"],["form","Говорю, говоришь, говорит","Men gapiraman, sen gapirasan, u gapiradi","I speak, you speak, he speaks"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<500){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. что делать? (14)
 addN("inf",8,()=>BT_.q3());addN("inf",6,()=>BT_.inf());
 // 3. язык: по-… (14)
 addN("lang",6,()=>BT_.lang());addN("lang",4,()=>BT_.lang2());addN("lang",4,()=>BT_.spell());
 // 4. говорю, говоришь, говорит (14)
 addN("form",14,()=>BT_.form());
 // 5. вопрос и ответ (14)
 addN("qa",3,()=>BT_.ansYes());addN("qa",3,()=>BT_.ansNo());addN("qa",3,()=>BT_.ansFact());addN("qa",2,()=>BT_.neg());addN("qa",3,()=>BT_.adv());
 // 6. порядок слов (12: все двенадцать схем)
 addN("ord",12,i=>BT_.ord(i));
 // 7. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [B.q3,B.inf,B.lang,B.lang2,B.form,B.form,B.form,B.ansYes,B.ansNo,B.ansFact,B.neg,B.adv,B.spell].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,4,5,8,10])));
 add(()=>B.ord(rnd([6,7,9,11])));
 {const x=rnd(Object.keys(BL).filter(k=>BL[k]));const w=findW(x);T.push({t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(w[0])+".")})}
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Привет! Меня зовут Нодира. Я из Узбекистана. Я говорю по-узбекски и по-русски. Я немного говорю по-английски. Это Кейт. Она из Англии. Она говорит по-английски. Она плохо говорит по-русски. Это Ахмад. Он мой друг. Он говорит по-узбекски и по-русски.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира говорит по-русски.",0,Y("В тексте: «Я говорю по-узбекски и по-русски».","Matnda: «Я говорю по-узбекски и по-русски».","In the text: «Я говорю по-узбекски и по-русски»."));
 tf("Нодира хорошо говорит по-английски.",1,Y("В тексте: «Я немного говорю по-английски».","Matnda: «Я немного говорю по-английски».","In the text: «Я немного говорю по-английски»."));
 tf("Кейт из России.",1,Y("В тексте: «Она из Англии».","Matnda: «Она из Англии».","In the text: «Она из Англии»."));
 tf("Кейт говорит по-английски.",0,Y("В тексте: «Она говорит по-английски».","Matnda: «Она говорит по-английски».","In the text: «Она говорит по-английски»."));
 tf("Ахмад говорит по-узбекски.",0,Y("В тексте: «Он говорит по-узбекски и по-русски».","Matnda: «Он говорит по-узбекски и по-русски».","In the text: «Он говорит по-узбекски и по-русски»."));
 tf("Ахмад плохо говорит по-русски.",1,Y("В тексте: «Он говорит по-узбекски и по-русски». Слова «плохо» про Ахмада нет.","Matnda: «Он говорит по-узбекски и по-русски». Ахмад haqida «плохо» yoʻq.","In the text: «Он говорит по-узбекски и по-русски». There is no «плохо» about Ahmad."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто из Англии?"],["Кейт","Нодира","Ахмад"],0,Y("Из Англии — Кейт.","Angliyadan — Keyt.","Kate is from England."));
 c(["Кто немного говорит по-английски?"],["Нодира","Ахмад","Кейт"],0,Y("«Я немного говорю по-английски» — Нодира.","«Я немного говорю по-английски» — Nodira.","«Я немного говорю по-английски» — Nodira."));
 c(["Нодира из ___."],["Англии","Узбекистана","России"],1,Y("«Я из Узбекистана» — Нодира.","«Я из Узбекистана» — Nodira.","«Я из Узбекистана» — Nodira."));
 c(["Кто Ахмад?"],["друг","сосед","врач"],0,Y("«Он мой друг».","«Он мой друг».","«Он мой друг»."));
 c(["Как Нодира говорит по-английски?"],["плохо","немного","хорошо"],1,Y("«Я немного говорю по-английски».","«Я немного говорю по-английски».","«Я немного говорю по-английски»."));
 c(["Кто говорит по-узбекски?"],["Нодира и Ахмад","Кейт","Кейт и Ахмад"],0,Y("По-узбекски говорят Нодира и Ахмад.","Oʻzbekcha Nodira va Ahmad gapiradi.","Nodira and Ahmad speak Uzbek."));
 c(["Кейт плохо говорит ___."],["по-русски","по-английски","по-узбекски"],0,Y("«Она плохо говорит по-русски».","«Она плохо говорит по-русски».","«Она плохо говорит по-русски»."));
 c(["Кто плохо говорит по-русски?"],["Кейт","Нодира","Ахмад"],0,Y("«Она плохо говорит по-русски» — Кейт.","«Она плохо говорит по-русски» — Keyt.","«Она плохо говорит по-русски» — Kate."));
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
 debug:{bank,BL,buildTRKI}
};
});

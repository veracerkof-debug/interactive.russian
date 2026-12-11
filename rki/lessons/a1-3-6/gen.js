/* Генераторы урока A1-3.6: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — явно неподходящие по роду, числу или лицу.
   Числа — цифрами; слово «год / года / лет» считает функция YW. Ответ по ударению не выдаётся: варианты с «ё»/ударением одинаковы во всех пунктах. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl,nat}=E;
const plain=s=>String(s).replace(/['́]/g,"");
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// слова семьи: [слово, род: m — он, f — она, p — они]
const FAM=[["папа","m"],["мама","f"],["брат","m"],["сестра","f"],["бабушка","f"],["дедушка","m"],["отец","m"],["жена","f"],["муж","m"],["сын","m"],["дочь","f"],["друг","m"],["подруга","f"],["дядя","m"],["тётя","f"],["родители","p"],["дети","p"],["друзья","p"],["братья","p"],["сёстры","p"]];
const THIS=[["мальчик","m"],["девочка","f"],["отец","m"],["жена","f"],["муж","m"],["родители","p"],["дети","p"],["люди","p"],["друзья","p"],["дедушка","m"],["бабушка","f"],["брат","m"],["сестра","f"]];
const POSS={m:"мой",f:"моя",p:"мои"},THS={m:"этот",f:"эта",p:"эти"};
const PR3={m:"он",f:"она",p:"они"};
// год / года / лет по числу
const YW=n=>{const m=n%100;if(m>=11&&m<=14)return"лет";const d=n%10;return d===1?"год":(d>=2&&d<=4?"года":"лет")};
const NUMS=[1,2,3,4,5,8,10,11,12,13,14,15,17,19,20,21,22,23,24,25,30,31,32,33,41,42,44,45,51,52,60,61,64,70,72,81];
// возраст по роли: ученику («мне», «тебе») — от 11 до 60 лет; бабушке и дедушке — 60+; родителям, дяде и тёте — 30–60; детям — до 17
const NUMS_ME=[11,12,13,14,15,17,19,20,21,22,23,24,25,30,31,32,33,41,42,44,45,51,52,60];
const AGE_OF={"брат":[3,4,8,10,11,12,13,14,15,17,21,22,24],"сестра":[3,4,8,10,11,12,13,14,15,17,21,22,24],"дедушка":[61,62,64,65,70,71,72,73,81],"бабушка":[61,62,64,65,70,71,72,73,81],"дядя":[31,32,33,41,42,44,45,51,52,60],"тётя":[31,32,33,41,42,44,45,51,52,60],"папа":[33,41,42,44,45,51,52,60],"мама":[32,33,41,42,44,45,51,52],"отец":[41,42,44,45,51,52,60],"жена":[22,24,31,33,41,44,52]};
const PRON4=["Мне","Тебе","Ему","Ей"];
// ударение слов урока (для задания «Где ударение»)
const STRW={родители:"роди'тели",отец:"оте'ц",жена:"жена'",сколько:"ско'лько",возраст:"во'зраст",года:"го'да",мои:"мои'",этот:"э'тот",тебе:"тебе'",ему:"ему'",семья:"семья'",эти:"э'ти"};
const STRESSW=Object.keys(STRW);
// буквы для пропусков: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"родители":[2,4],"отец":[2],"сколько":[3,5],"возраст":[2,5],"жена":[2],"этот":[1],"семья":[2]};
const TYPEW=["родители","отец","муж","жена","возраст","сколько"];
const WHYYW=n=>{const m=n%100,d=n%10,r=YW(n);
 if(m>=11&&m<=14)return Y(`${n} → ${r}: 11–14 — всегда «лет».`,`${n} → ${r}: 11–14 doim «лет».`,`${n} → ${r}: 11–14 is always «лет».`);
 return Y(`${n} → ${r}: последняя цифра ${d}.`,`${n} → ${r}: oxirgi raqam ${d}.`,`${n} → ${r}: the last digit is ${d}.`)};
// глаголы: [он / она, они]
const VERB=[["любит играть","любят играть"],["любит читать","любят читать"],["любит гулять","любят гулять"],["работает в школе","работают в школе"],["работает в больнице","работают в больнице"],["читает журнал","читают журнал"],["играет в парке","играют в парке"],["гуляет в парке","гуляют в парке"]];
const PROF_M=["врач","инженер","водитель","студент","учитель","повар"],PROF_F=["врач","инженер","студентка","учительница","повар"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const INS1=I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.");
 // --- мой / моя / мои
 B.pos=(f0)=>{const f=f0||pk(FAM);const m=mk(["мой","моя","мои"],POSS[f[1]]);
  return {t:"choice",q:[INS1,`___ ${f[0]}`],o:m.o,a:m.a,why:Y(`«${f[0]}» — ${PR3[f[1]]}: ${POSS[f[1]]} ${f[0]}.`)}};
 // --- этот / эта / эти
 B.this_=(f0)=>{const f=f0||pk(THIS);const m=mk(["этот","эта","эти"],THS[f[1]]);
  return {t:"choice",q:[INS1,`___ ${f[0]}`],o:m.o,a:m.a,why:Y(`«${f[0]}» — ${PR3[f[1]]}: ${THS[f[1]]} ${f[0]}.`)}};
 // --- год / года / лет
 B.yr=(n0,p0)=>{const p=p0||pk(PRON4);const n=n0||pk(p==="Мне"||p==="Тебе"?NUMS_ME:NUMS);const r=YW(n);const m=mk(["год","года","лет"],r);
  return {t:"choice",q:[`${p} ${n} ___.`,INS1],o:m.o,a:m.a,why:WHYYW(n)}};
 // --- мне / тебе / ему / ей в мини-диалоге
 const MALE=["брат","дедушка","дядя","папа","отец"],FEMALE=["сестра","бабушка","тётя","мама","жена"];
 B.pr=(k0)=>{const k=k0===undefined?pk([0,1,2,3,4,5]):k0%6;let n=pk(NUMS),w;let q,r,opts;if(k<2)n=pk(NUMS_ME);
  w=YW(n);switch(k){
   case 0:q=`— Сколько тебе лет? — ___ ${n} ${w}.`;r="Мне";opts=["Мне","Ему","Ей"];break;
   case 1:q=`— Сколько ___ лет? — Мне ${n} ${w}.`;r="тебе";opts=["тебе","ему","ей"];break;
   case 2:{const x=pk(MALE);n=pk(AGE_OF[x]);w=YW(n);q=`— Это твой ${x}? — Да. ___ ${n} ${w}.`};r="Ему";opts=["Ему","Ей","Тебе"];break;
   case 3:{const x=pk(FEMALE);n=pk(AGE_OF[x]);w=YW(n);q=`— Это твоя ${x}? — Да. ___ ${n} ${w}.`};r="Ей";opts=["Ей","Ему","Тебе"];break;
   case 4:q=`— Сколько ___ лет? — Ему ${n} ${w}.`;r="ему";opts=["ему","ей","тебе"];break;
   default:q=`— Сколько ___ лет? — Ей ${n} ${w}.`;r="ей";opts=["ей","ему","тебе"];
  }
  const m=mk(opts,r);
  return {t:"choice",q:[q,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.")],o:m.o,a:m.a,
   why:Y(`${k===0?"я":k===1?"ты":k===2||k===4?"он":"она"} → ${r.toLowerCase()}.`)}};
 // --- вопрос и ответ
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1,2,3,4,5,6,7]):k0%8;const n=pk(k===0?NUMS_ME:NUMS),w=YW(n);let q,r,wr;
  const age=(p)=>`${p} ${n} ${w}.`;
  switch(k){
   case 0:q="Сколько тебе лет?";r=age("Мне");wr=[age("Ему"),age("Ей")];break;
   case 1:q="Сколько ему лет?";r=age("Ему");wr=[age("Мне"),age("Ей")];break;
   case 2:q="Сколько ей лет?";r=age("Ей");wr=[age("Мне"),age("Ему")];break;
   case 3:{const x=pk(["брат","сын","друг"]);q="Кто этот мальчик?";r=`Это мой ${x}.`;wr=["Это моя сестра.","Это мои родители."];break}
   case 4:{const x=pk(["сестра","подруга","дочь"]);q="Кто эта девочка?";r=`Это моя ${x}.`;wr=["Это мой брат.","Это мои дети."];break}
   case 5:{const x=pk(["родители","друзья"]);q="Кто эти люди?";r=`Это мои ${x}.`;wr=["Это мой папа.","Это моя мама."];break}
   case 6:{const x=pk(PROF_M);q="Кто он?";r=`Он ${x}.`;wr=[`Она ${x==="студент"?"студентка":x==="учитель"?"учительница":x}.`,"Он в школе."];break}
   default:{const x=pk(["учительница","студентка","врач","повар"]);q="Кто она?";r=`Она ${x}.`;wr=[`Он ${x==="студентка"?"студент":x==="учительница"?"учитель":x}.`,"Она в парке."]}
  }
  const m=mk([r,...wr],r);
  return {t:"choice",q:[q,I("Qaysi javob mos keladi?","Which answer fits?","Какой ответ подходит?")],o:m.o,a:m.a,why:Y(`${q} — ${r}`)}};
 // --- он / она / они
 B.who=(f0,v0)=>{const f=f0||pk(FAM);const v=v0||pk(VERB);const m=mk(["Он","Она","Они"],Cap(PR3[f[1]]));
  const vv=f[1]==="p"?v[1]:v[0];
  return {t:"choice",q:[`Это ${POSS[f[1]]} ${f[0]}. ___ ${vv}.`,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.")],o:m.o,a:m.a,why:Y(`«${f[0]}» — ${PR3[f[1]]}: «${Cap(PR3[f[1]])}».`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11,12]):i%13;const n=pk(k===4?NUMS_ME:NUMS),w=YW(n);
  switch(k){
   case 0:return ord(["Это","моя","семья"],"Это моя семья",".",Y("Порядок: «Это» + «моя» + слово.","Tartib: «Это» + «моя» + soʻz.","Order: «Это» + «моя» + the word."));
   case 1:return ord(["Это","мой","папа"],"Это мой папа",".",Y("Порядок: «Это» + «мой» + слово.","Tartib: «Это» + «мой» + soʻz.","Order: «Это» + «мой» + the word."));
   case 2:return ord(["Ему",String(n),w],`Ему ${n} ${w}`,".",Y("Порядок: «Ему» + число + слово.","Tartib: «Ему» + son + soʻz.","Order: «Ему» + the number + the word."));
   case 3:return ord(["Ей",String(n),w],`Ей ${n} ${w}`,".",Y("Порядок: «Ей» + число + слово.","Tartib: «Ей» + son + soʻz.","Order: «Ей» + the number + the word."));
   case 4:return ord(["Мне",String(n),w],`Мне ${n} ${w}`,".",Y("Порядок: «Мне» + число + слово.","Tartib: «Мне» + son + soʻz.","Order: «Мне» + the number + the word."));
   case 5:return ord(["Сколько","тебе","лет"],"Сколько тебе лет","?",Y("Порядок: «Сколько» + «тебе» + «лет».","Tartib: «Сколько» + «тебе» + «лет».","Order: «Сколько» + «тебе» + «лет»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 6:return ord(["Сколько","ему","лет"],"Сколько ему лет","?",Y("Порядок: «Сколько» + «ему» + «лет».","Tartib: «Сколько» + «ему» + «лет».","Order: «Сколько» + «ему» + «лет»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 7:return ord(["Папа","работает","в больнице"],["Папа работает в больнице","В больнице работает папа"],".",Y("Порядок: кто — глагол — где.","Tartib: kim — feʼl — qayerda.","Order: who — verb — where."));
   case 8:return ord(["Мама","любит","читать"],"Мама любит читать",".",Y("Порядок: кто — «любит» — глагол.","Tartib: kim — «любит» — feʼl.","Order: who — «любит» — the verb."));
   case 9:return ord(["Эта","девочка —","моя","сестра"],"Эта девочка — моя сестра",".",Y("Порядок: «Эта» + слово — «моя» + слово.","Tartib: «Эта» + soʻz — «моя» + soʻz.","Order: «Эта» + the word — «моя» + the word."));
   case 10:return ord(["Этот","мальчик —","мой","брат"],"Этот мальчик — мой брат",".",Y("Порядок: «Этот» + слово — «мой» + слово.","Tartib: «Этот» + soʻz — «мой» + soʻz.","Order: «Этот» + the word — «мой» + the word."));
   case 11:return ord(["Это","мои","родители"],"Это мои родители",".",Y("Порядок: «Это» + «мои» + слово.","Tartib: «Это» + «мои» + soʻz.","Order: «Это» + «мои» + the word."));
   default:return ord(["Она","учительница"],"Она учительница",".",Y("Порядок: «Она» + профессия.","Tartib: «Она» + kasb.","Order: «Она» + the profession."));
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);
  const hx=idxW(x==="этот"?"этот / эта / эти":x);
  return Object.assign({t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,why:Y(ac(STRW[x]||x)+".")},hx>=0?{hi:hx}:{});};
 B.stress=(x)=>{x=x||pk(STRESSW);const st=STRW[x];const at=st.indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 B.typ=()=>{const x=pk(TYPEW);return {t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(STRW[x]||x)+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(36);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pos","Мой, моя, мои","Мой, моя, мои","Мой, моя, мои"],["this","Этот, эта, эти","Этот, эта, эти","Этот, эта, эти"],["yr","Год, года, лет","Год, года, лет","Год, года, лет"],["pr","Мне, тебе, ему, ей","Мне, тебе, ему, ей","Мне, тебе, ему, ей"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["who","Он, она, они","Он, она, они","Он, она, они"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (13)
 shT(WORDS).forEach((w,i)=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);others.splice(i%3,0,w);out.push({g:"tr",t:"tr",w,opts:others.map(v=>WORDS.indexOf(v))})});
 // 2. мой / моя / мои (13)
 shT(FAM).slice(0,13).forEach(f=>out.push(Object.assign({g:"pos"},BT_.pos(f))));
 // 3. этот / эта / эти (13)
 shT(THIS).forEach(f=>out.push(Object.assign({g:"this"},BT_.this_(f))));
 // 4. год / года / лет (14): числа подряд по всем случаям
 [[1,"Ему"],[21,"Тебе"],[2,"Ей"],[4,"Ему"],[22,"Мне"],[5,"Ей"],[11,"Ему"],[12,"Ей"],[14,"Тебе"],[17,"Мне"],[24,"Ей"],[31,"Мне"],[43,"Ему"],[60,"Ей"]].forEach(([n,pr])=>out.push(Object.assign({g:"yr"},BT_.yr(n,pr))));
 // 5. мне / тебе / ему / ей (14)
 addN("pr",14,i=>BT_.pr(i));
 // 6. вопрос и ответ (13)
 addN("qa",13,i=>BT_.qa(i));
 // 7. он / она / они (13)
 addN("who",13,i=>BT_.who());
 // 8. порядок слов (13)
 addN("ord",13,i=>BT_.ord(i));
 // 9. буквы и ударение (14)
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
 [()=>B.pos(),()=>B.pos(),()=>B.this_(),()=>B.yr(),()=>B.yr(),()=>B.yr(),()=>B.pr(0),()=>B.pr(rnd([1,4,5])),()=>B.pr(rnd([2,3])),()=>B.qa(rnd([0,1,2])),()=>B.qa(rnd([3,4,5,6,7])),()=>B.who()].forEach(add);
 add(()=>B.ord(rnd([2,3,4,5,6,7,8])));
 add(()=>B.ord(rnd([0,1,9,10,11,12])));
 add(()=>rnd([0,1])?B.blank():B.stress());
 add(()=>B.typ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Тимур. Мне 19 лет. Я студент. Это моя семья. Мой папа — врач. Ему 48 лет. Он работает в больнице. Моя мама — учительница. Ей 45 лет. Она работает в школе. Мой брат Руслан любит играть. Ему 12 лет. Моя сестра Дильноза любит читать. Ей 16 лет. Мы часто гуляем вместе в парке.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Тимур студент.",0,Y("В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент»."));
 tf("Папа работает в школе.",1,Y("В тексте: «Он работает в больнице». В школе работает мама.","Matnda: «Он работает в больнице». Maktabda ona ishlaydi.","In the text: «Он работает в больнице». It is mum who works at school."));
 tf("Руслан любит читать.",1,Y("В тексте: «Брат Руслан любит играть». Читать любит Дильноза.","Matnda: «Мой брат Руслан любит играть». Oʻqishni Dilnoza yaxshi koʻradi.","In the text: «Мой брат Руслан любит играть». It is Dilnoza who likes to read."));
 tf("Мама учительница.",0,Y("В тексте: «Моя мама — учительница».","Matnda: «Моя мама — учительница».","In the text: «Моя мама — учительница»."));
 tf("Тимур врач.",1,Y("В тексте: «Я студент». Врач — папа.","Matnda: «Я студент». Shifokor — dada.","In the text: «Я студент». The doctor is dad."));
 tf("Дильноза любит читать.",0,Y("В тексте: «Моя сестра Дильноза любит читать».","Matnda: «Моя сестра Дильноза любит читать».","In the text: «Моя сестра Дильноза любит читать»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто работает в школе?"],["Папа","Мама","Руслан"],1,Y("В школе работает мама.","Maktabda ona ishlaydi.","Mum works at school."));
 c(["Кто врач?"],["Мама","Папа","Тимур"],1,Y("В тексте: «Мой папа — врач».","Matnda: «Мой папа — врач».","In the text: «Мой папа — врач»."));
 c(["Кто любит играть?"],["Дильноза","Тимур","Руслан"],2,Y("В тексте: «Мой брат Руслан любит играть».","Matnda: «Мой брат Руслан любит играть».","In the text: «Мой брат Руслан любит играть»."));
 c(["Мама. Сколько ей лет?"],["45 лет","48 лет","19 лет"],0,Y("В тексте: «Моя мама … Ей 45 лет».","Matnda: «Моя мама … Ей 45 лет».","In the text: «Моя мама … Ей 45 лет»."));
 c(["Руслан. Сколько ему лет?"],["16 лет","19 лет","12 лет"],2,Y("В тексте: «Мой брат Руслан … Ему 12 лет».","Matnda: «Мой брат Руслан … Ему 12 лет».","In the text: «Мой брат Руслан … Ему 12 лет»."));
 c(["Где работает папа?"],["в парке","в больнице","в школе"],1,Y("«Он работает в больнице».","«Он работает в больнице».","«Он работает в больнице»."));
 c(["Где семья часто гуляет?"],["в школе","в больнице","в парке"],2,Y("«Мы часто гуляем вместе в парке».","«Мы часто гуляем вместе в парке».","«Мы часто гуляем вместе в парке»."));
 c(["Кто Тимур?"],["врач","учитель","студент"],2,Y("В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,FAM,THIS,YW,buildTRKI,resolve,NUMS,STRW}
};
});

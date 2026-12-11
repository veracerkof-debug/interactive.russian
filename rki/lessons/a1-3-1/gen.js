/* Генераторы урока A1-3.1: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — таблица LESSON.nouns (data-lesson.js): только слова A1-0, A1-1.1–2.5 и слова этого урока.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — выдуманные формы (книгы, столи) или единственное число. Знак ударения в вариантах не ставим (ns:1): он подсказал бы ответ. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NO=LESSON.nouns.map(r=>({sg:r[0].replace(/'/g,""),pl:r[1].replace(/'/g,""),plS:r[1],uzS:r[2],uzP:r[3],enS:r[4],enP:r[5],an:r[6]}));
const SPL="гкхжшчщ";
const last=s=>s[s.length-1];
// тип слова: c — на согласную, a — на -а, ь, й, я; sp — после г, к, х, ж, ш, ч, щ (пишем и)
const cat=n=>{const l=last(n.sg);if("ьйя".includes(l))return l;if(l==="а")return SPL.includes(n.sg[n.sg.length-2])?"sp":"a";return SPL.includes(l)?"sp":"c"};
NO.forEach(n=>{n.cat=cat(n);n.sl=(n.cat==="sp")?(last(n.sg)==="а"?n.sg[n.sg.length-2]:last(n.sg)):""});
const G1=NO.filter(n=>n.cat==="c"||n.cat==="a");            // -ы
const G2=NO.filter(n=>n.cat==="sp");                         // -и после г, к, х, ж, ш, ч, щ
const G3=NO.filter(n=>"ьйя".includes(n.cat));                // -и после ь, й, я
const ANIM=NO.filter(n=>n.an===1),INAN=NO.filter(n=>n.an===0);
const VOC=new Set(WORDS.map(w=>P(w)));
const swap=s=>s.slice(0,-1)+(last(s)==="ы"?"и":"ы");        // неверная буква: столи, книгы
const RULE={
 c:n=>Y(`«${n.sg}» — на согласную: + ы → ${ac(n.plS)}.`,`«${n.sg}» undosh bilan tugaydi: + ы → ${ac(n.plS)}.`,`«${n.sg}» ends in a consonant: + ы → ${ac(n.plS)}.`),
 a:n=>Y(`-а → -ы: ${ac(n.plS)}.`,`-а → -ы: ${ac(n.plS)}.`,`-а → -ы: ${ac(n.plS)}.`),
 sp:n=>Y(`После «${n.sl}» пишем только и: ${ac(n.plS)}.`,`«${n.sl}» dan keyin faqat и yoziladi: ${ac(n.plS)}.`,`After «${n.sl}» we write only и: ${ac(n.plS)}.`),
 ь:n=>Y(`-ь → -и: ${ac(n.plS)}.`,`-ь → -и: ${ac(n.plS)}.`,`-ь → -и: ${ac(n.plS)}.`),
 й:n=>Y(`-й → -и: ${ac(n.plS)}.`,`-й → -и: ${ac(n.plS)}.`,`-й → -и: ${ac(n.plS)}.`),
 я:n=>Y(`-я → -и: ${ac(n.plS)}.`,`-я → -и: ${ac(n.plS)}.`,`-я → -и: ${ac(n.plS)}.`)
};
const why=n=>RULE[n.cat](n);
const NOWR=NO.filter(n=>n.sg!=="тётя");                     // для заданий «впишите слово»: без ё
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- один → много: выбрать форму (верная, неверная буква, единственное число)
 B.pl=(n)=>{n=n||pk(NO);const m=mk([n.pl,swap(n.pl),n.sg],n.pl);
  return {t:"choice",q:[`«${n.sg}» → 2+`,I("Koʻplik shaklini tanlang.","Choose the plural form.","Выберите форму множественного числа.")],o:m.o,a:m.a,ns:1,why:why(n)}};
 // --- окончание: ы или и
 B.end=(n)=>{n=n||pk(NO);const base=n.pl.slice(0,-1);const m=mk(["ы","и"],last(n.pl));
  return {t:"choice",q:[`«${base}_»`,I("Koʻplik: ы yoki и?","Plural: ы or и?","Множественное число: ы или и?")],o:m.o,a:m.a,ns:1,why:why(n)}};
 // --- один или много?
 B.num=(n,plural)=>{n=n||pk(NO);const isP=plural===undefined?pk([0,1])===1:!!plural;const f=isP?n.pl:n.sg;
  return {t:"choice",q:[`«${f}»`,I("Bittami yoki koʻpmi?","One or many?","Один или много?")],o:["1","2+"],a:isP?1:0,ns:1,pl:1,
   why:isP?Y(`«${f}» — ${last(f)==="ы"?"окончание -ы":"окончание -и"}: много (${n.sg} → ${n.pl}).`,`«${f}» — ${last(f)==="ы"?"-ы":"-и"} bilan tugaydi: koʻp (${n.sg} → ${n.pl}).`,`«${f}» ends in ${last(f)==="ы"?"-ы":"-и"}: many (${n.sg} → ${n.pl}).`):Y(`«${f}» — единственное число: одно (много: ${n.pl}).`,`«${f}» — birlik: bitta (koʻp: ${n.pl}).`,`«${f}» is singular: one (many: ${n.pl}).`)}};
 // --- Кто или Что?
 B.kto=(n)=>{n=n||pk(NO.filter(x=>x.an<2));const fr=pk([["это","Это"],["здесь","Здесь"],["там","Там"]]);
  const m=mk(["Кто","Что","Где"],n.an?"Кто":"Что");
  return {t:"choice",q:[`___ ${fr[0]}? ${fr[1]} ${n.pl}.`,I("Kim yoki nima?","Who or what?","Кто или что?")],o:m.o,a:m.a,ns:1,
   why:n.an?Y(`«${n.pl}» — люди или животные: Кто.`,`«${n.pl}» — odamlar yoki hayvonlar: Кто.`,`«${n.pl}» are people or animals: Кто.`):Y(`«${n.pl}» — вещи: Что.`,`«${n.pl}» — narsalar: Что.`,`«${n.pl}» are things: Что.`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const QQ=I("Savol tuzing.","Make a question.","Составьте вопрос.");
 const OW=Y("Порядок: Это / Здесь / Там / Вот + слово во множественном числе.","Tartib: Это / Здесь / Там / Вот + koʻplikdagi soʻz.","Order: Это / Здесь / Там / Вот + a plural word.");
 const OW2=Y("Два слова с «и» можно поменять местами.","«и» bilan bogʻlangan ikki soʻzning oʻrnini almashtirsa boʻladi.","Two words joined by «и» can swap places.");
 const OQ=Y("В вопросе первое слово — Кто или Что.","Savolda birinchi soʻz — Кто yoki Что.","In a question the first word is Кто or Что.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;const n=pk(NO);const two=sh(INAN).slice(0,2);const A=two[0].pl,Bp=two[1].pl;
  switch(k){
   case 0:return ord(["Это",n.pl],`Это ${n.pl}`,".",OW);
   case 1:return ord(["Здесь",n.pl],[`Здесь ${n.pl}`,`${n.pl} здесь`],".",OW);
   case 2:return ord(["Там",n.pl],[`Там ${n.pl}`,`${n.pl} там`],".",OW);
   case 3:return ord(["Вот",n.pl],`Вот ${n.pl}`,".",OW);
   case 4:return ord(["Здесь",A,"и",Bp],[`Здесь ${A} и ${Bp}`,`Здесь ${Bp} и ${A}`,`${A} и ${Bp} здесь`,`${Bp} и ${A} здесь`],".",OW2);
   case 5:return ord(["Там",A,"и",Bp],[`Там ${A} и ${Bp}`,`Там ${Bp} и ${A}`,`${A} и ${Bp} там`,`${Bp} и ${A} там`],".",OW2);
   case 6:return ord(["Вот",A,"и",Bp],[`Вот ${A} и ${Bp}`,`Вот ${Bp} и ${A}`],".",OW2);
   case 7:return ord(["Что","это"],["Что это","Это что"],"?",OQ,QQ);
   case 8:return ord(["Кто","там"],["Кто там","Там кто"],"?",OQ,QQ);
   case 9:return ord(["Что","здесь"],["Что здесь","Здесь что"],"?",OQ,QQ);
   case 10:return ord(["Кто","это"],["Кто это","Это кто"],"?",OQ,QQ);
   default:return ord(["Это",A,"и",Bp],[`Это ${A} и ${Bp}`,`Это ${Bp} и ${A}`],".",OW2);
  }};
 // --- написать множественное число
 B.wr=(n)=>{n=n||pk(NOWR);
  return {t:"type",q:[`${n.sg} → ___`,I(`Koʻplik shaklini yozing (${n.uzS}).`,`Write the plural (${n.enS}).`,"Напишите множественное число.")],a:[n.pl],ns:1,why:why(n)}};
 // --- выбрать верное предложение (по переводу: что много)
 B.err=(n)=>{n=n||pk(NO.filter(x=>x.an<2));const f=pk(["Это","Здесь","Там","Вот"]);const m=mk([`${f} ${n.pl}.`,`${f} ${swap(n.pl)}.`,`${f} ${n.sg}.`],`${f} ${n.pl}.`);
  return {t:"choice",q:[I(`Koʻp: ${n.uzP}. Toʻgʻri gapni tanlang.`,`Many: ${n.enP}. Choose the correct sentence.`,"Выберите правильное предложение."),],o:m.o,a:m.a,ns:1,why:why(n)}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(31);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pl","Один → много","Bitta → koʻp","One → many"],["end","Окончание: ы или и","Qoʻshimcha: ы yoki и","The ending: ы or и"],["num","Один или много?","Bittami yoki koʻpmi?","One or many?"],["kto","Кто? Что?","Kim? Nima?","Who? What?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["wr","Напишите слово","Soʻzni yozing","Write the word"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:q.a]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. один → много (14): 5 на -ы, 5 на -и (г, к, х, ж, ш, ч, щ), 4 на ь, й, я
 const g1=shT(G1),g2=shT(G2),g3=shT(G3);
 g1.slice(0,5).forEach(n=>addN("pl",1,()=>BT_.pl(n)));g2.slice(0,5).forEach(n=>addN("pl",1,()=>BT_.pl(n)));g3.slice(0,4).forEach(n=>addN("pl",1,()=>BT_.pl(n)));
 // 3. окончание (14): другие слова
 g1.slice(5,10).forEach(n=>addN("end",1,()=>BT_.end(n)));g2.slice(5,10).forEach(n=>addN("end",1,()=>BT_.end(n)));g3.slice(4,8).forEach(n=>addN("end",1,()=>BT_.end(n)));
 // 4. один или много (12): 6 + 6
 shT(NO).slice(0,6).forEach(n=>addN("num",1,()=>BT_.num(n,false)));shT(NO).slice(6,12).forEach(n=>addN("num",1,()=>BT_.num(n,true)));
 // 5. Кто? Что? (12): 6 живых, 6 неживых
 shT(ANIM).slice(0,6).forEach(n=>addN("kto",1,()=>BT_.kto(n)));shT(INAN).slice(0,6).forEach(n=>addN("kto",1,()=>BT_.kto(n)));
 // 6. порядок слов (12: все схемы)
 addN("ord",12,i=>BT_.ord(i));
 // 7. напишите слово (12)
 shT(NOWR).slice(0,12).forEach(n=>addN("wr",1,()=>BT_.wr(n)));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.pl(rnd(G1)),()=>B.pl(rnd(G2)),()=>B.pl(rnd(G3)),()=>B.end(rnd(G1)),()=>B.end(rnd(G2)),()=>B.end(rnd(G3)),()=>B.num(),()=>B.kto(rnd(ANIM)),()=>B.kto(rnd(INAN)),()=>B.ord(rnd([0,1,2,3,4,5,6])),()=>B.ord(rnd([7,8,9,10])),()=>B.wr(rnd(NOWR.filter(n=>n.cat==="c"||n.cat==="a"))),()=>B.wr(rnd(NOWR.filter(n=>n.cat==="sp"))),()=>B.wr(rnd(NOWR.filter(n=>"ьйя".includes(n.cat)))),()=>B.err(),()=>B.err()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Это моя комната. Здесь стол, диван и шкаф. Вот книги, тетради и ручки. Там картины. Меня зовут Ахмад. Это мой двор. Здесь скамейки. Там мальчики и девочки. Вот игрушки. Меня зовут Анна. Это мой альбом. Здесь фотографии. Это тётя и дядя. Это мама и папа.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(who,s,a)=>T.push({t:"choice",p:P1,q:[`${who} говорит: «${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why:a===0?Y(`В тексте: «${s}» — это ${who}.`,`Matnda: «${s}» — bu ${who}.`,`In the text: «${s}» — this is ${who}.`):Y(`В тексте так говорит не ${who}.`,`Matnda bunday gapni ${who} aytmaydi.`,`In the text ${who} does not say this.`)});
 tf("Нодира","Здесь стол, диван и шкаф.",0);
 tf("Ахмад","Вот игрушки.",0);
 tf("Анна","Здесь скамейки.",1);
 tf("Нодира","Там мальчики и девочки.",1);
 tf("Анна","Это тётя и дядя.",0);
 tf("Ахмад","Здесь фотографии.",1);
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const WH=I("Kim aytadi?","Who says it?","Кто говорит?");
 c(["«Это мой двор.»",WH],["Нодира","Ахмад","Анна"],1,Y("«Это мой двор» — говорит Ахмад.","«Это мой двор» — Ahmad aytadi.","«Это мой двор» — Ahmad says it."));
 c(["«Это моя комната.»",WH],["Нодира","Ахмад","Анна"],0,Y("«Это моя комната» — говорит Нодира.","«Это моя комната» — Nodira aytadi.","«Это моя комната» — Nodira says it."));
 c(["«Это мой альбом.»",WH],["Нодира","Ахмад","Анна"],2,Y("«Это мой альбом» — говорит Анна.","«Это мой альбом» — Anna aytadi.","«Это мой альбом» — Anna says it."));
 c(["«Там картины.»",WH],["Нодира","Ахмад","Анна"],0,Y("«Там картины» — говорит Нодира.","«Там картины» — Nodira aytadi.","«Там картины» — Nodira says it."));
 c(["Нодира: «Вот ...»",I("Nima?","What?","Что?")],["книги, тетради и ручки","игрушки","фотографии"],0,Y("Нодира: «Вот книги, тетради и ручки».","Nodira: «Вот книги, тетради и ручки».","Nodira: «Вот книги, тетради и ручки»."));
 c(["Ахмад: «Здесь ...»",I("Nima?","What?","Что?")],["скамейки","картины","фотографии"],0,Y("Ахмад: «Здесь скамейки».","Ahmad: «Здесь скамейки».","Ahmad: «Здесь скамейки»."));
 c(["Ахмад: «Там ...»",I("Kim?","Who?","Кто?")],["мальчики и девочки","тётя и дядя","мама и папа"],0,Y("Ахмад: «Там мальчики и девочки».","Ahmad: «Там мальчики и девочки».","Ahmad: «Там мальчики и девочки»."));
 c(["Анна: «Здесь ...»",I("Nima?","What?","Что?")],["фотографии","скамейки","картины"],0,Y("Анна: «Здесь фотографии».","Anna: «Здесь фотографии».","Anna: «Здесь фотографии»."));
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
 debug:{bank,NO,G1,G2,G3,buildTRKI}
};
});

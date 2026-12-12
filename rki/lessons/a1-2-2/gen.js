/* Генераторы урока A1-2.2: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Формы глаголов строятся моделью LESSON.fp (основа + окончание), поэтому ключи и варианты не расходятся с таблицей в теории. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
const FP=LESSON.fp,VERBS=LESSON.VERBS;
/* ---------- данные ---------- */
const NAMES={m:["Азиз","Тимур"],f:["Вера","Лола","Зарина"]};   // имена-примеры без биографии (глаголы подставляются любые)
const LATN={"Азиз":"Aziz","Тимур":"Timur","Вера":"Vera","Лола":"Lola","Зарина":"Zarina"};
const LATE={"Азиз":"Aziz","Тимур":"Timur","Вера":"Vera","Лола":"Lola","Зарина":"Zarina"};
const ALLN=NAMES.m.concat(NAMES.f);
const TAIL={читать:["журнал","текст","слово","письмо","словарь"],работать:["в школе","в больнице","в университете"],знать:["слово","ответ"],гулять:["в городе","здесь","там"],играть:["здесь","там","дома"],думать:[""],отдыхать:["дома","здесь"]};
const PRU={"я":["men","I"],"ты":["sen","you (friend)"],"он":["u (erkak)","he"],"она":["u (ayol)","she"],"мы":["biz","we"],"вы":["siz","you (polite)"],"они":["ular","they"]};
const ENDU={"я":"ю","ты":"ешь","он":"ет","она":"ет","мы":"ем","вы":"ете","они":"ют"};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const sp=s=>s.replace(/ +/g," ").replace(/ ([.?!,])/g,"$1").trim();
const pron5=["я","ты","мы","вы","они"];
/* подлежащее: {t:текст, p:лицо для окончания, pr:подсказка-местоимение, nm:[имена]} */
function subj(p,pk){
 if(p==="он"){const n=pk(NAMES.m);return {t:n,p:"он",nm:[n]}}
 if(p==="она"){const n=pk(NAMES.f);return {t:n,p:"она",nm:[n]}}
 if(p==="они2"){const a=pk(ALLN);const b=pk(ALLN.filter(x=>x!==a));return {t:`${a} и ${b}`,p:"они",nm:[a,b],two:1}}
 return {t:cap(p),p,nm:[]};
}
const tailOf=(v,pk)=>pk(TAIL[v]);
const verbF=(v,p)=>FP(v,p);
const whyEnd=(S,v,f)=>{const p=S.p;const pn=p==="она"||p==="он"?"он/она":p;return Y(`«${S.t}» — ${pn}: окончание -${ENDU[p]} → ${f}.`,`«${S.nm.length?S.nm.map(n=>LATN[n]).join(" va "):PRU[p][0]}» — «${pn}»: oxiri -${ENDU[p]} → ${f}.`,`«${S.nm.length?S.nm.map(n=>LATE[n]).join(" and "):PRU[p][1]}» — «${pn}»: the ending is -${ENDU[p]} → ${f}.`)};
const PN={"я":"Я","ты":"Ты","мы":"Мы","вы":"Вы","они":"Они"};
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const pickP=()=>pk(["я","ты","он","она","мы","вы","они","они2"]);
 const others=(p,n)=>sh(["я","ты","он","мы","вы","они"].filter(x=>ENDU[x]!==ENDU[p])).slice(0,n);
 const B={};
 // --- форма глагола (выбор)
 B.form=(pp)=>{const v=pk(VERBS);const S=subj(pp||pickP(),pk);const tl_=tailOf(v,pk);const right=verbF(v,S.p);const os=others(S.p,2).map(x=>verbF(v,x));
  const m=mk([right,...os],right);const q=(S.t+" ___ "+tl_+".").replace(/ \./,".");
  const sent=sp(S.t+" ___ "+tl_+((S.p==="ты"||S.p==="вы")&&pk([0,1])?"?":"."));
  return {t:"choice",q:sent,o:m.o,a:m.a,why:whyEnd(S,v,right)}};
 // --- какое местоимение (по окончанию)
 B.pron=()=>{const v=pk(VERBS);const p=pk(["я","ты","он","она","мы","вы","они","я","мы","они"]);
  if(p==="он"||p==="она"){const n=pk(NAMES[p==="он"?"m":"f"]);const f=verbF(v,p);const m=mk(["он","она","они"],p);const t=tailOf(v,pk);
   return {t:"choice",q:sp(`${n}: ___ ${f} ${t}.`),o:m.o,a:m.a,why:Y(`«${f}» (-ет) + имя «${n}»: «${p}».`,`«${f}» (-ет) + «${LATN[n]}» ismi: «${p}» (${PRU[p][0]}).`,`«${f}» (-ет) + the name «${LATE[n]}»: «${p}» (${PRU[p][1]}).`)}}
  const f=verbF(v,p);const t=tailOf(v,pk);const cand=sh(pron5.filter(x=>x!==p)).slice(0,2);const m=mk([p,...cand],p);
  return {t:"choice",q:sp(`___ ${f} ${t}.`),o:m.o,a:m.a,why:Y(`Окончание -${ENDU[p]} — «${p}»: ${p} ${f}.`,`Oxiri -${ENDU[p]} — «${p}» (${PRU[p][0]}): ${p} ${f}.`,`The ending -${ENDU[p]} goes with «${p}» (${PRU[p][1]}): ${p} ${f}.`)}};
 // --- один или двое: -ет / -ют
 B.who=()=>{const v=pk(VERBS);const two=pk([true,false,true]);const S=two?subj("они2",pk):subj(pk(["он","она"]),pk);const t=tailOf(v,pk);
  const ret=verbF(v,"он"),ryut=verbF(v,"они"),rem=verbF(v,"мы");const right=two?ryut:ret;const m=mk([ret,ryut,rem],right);
  return {t:"choice",q:sp(`${S.t} ___ ${t}.`),o:m.o,a:m.a,why:two?Y(`${S.t} — двое: «они», окончание -ют: ${ryut}.`,`${S.nm.map(n=>LATN[n]).join(" va ")} — ikki kishi: «они», oxiri -ют: ${ryut}.`,`${S.nm.map(n=>LATE[n]).join(" and ")} are two people: «они», the ending is -ют: ${ryut}.`):Y(`${S.t} — один человек: -ет: ${ret}.`,`${LATN[S.t]} — bitta odam: -ет: ${ret}.`,`${LATE[S.t]} is one person: -ет: ${ret}.`)}};
 // --- отрицание: «не» перед глаголом
 B.neg=()=>{const v=pk(VERBS);const S=subj(pk(["я","ты","он","она","мы","вы","они","они2"]),pk);const t=tailOf(v,pk);const f=verbF(v,S.p);
  const good=sp(`${S.t} не ${f} ${t}.`);const w1=sp(`${S.t} нет ${f} ${t}.`);const wf=sh(["я","ты","он","мы","вы","они"].filter(x=>ENDU[x]!==ENDU[S.p]))[0];const w2=sp(`${S.t} не ${verbF(v,wf)} ${t}.`);
  const m=mk([good,w1,w2],good);
  return {t:"choice",q:I("Inkor gapni tanlang.","Choose the negative sentence.","Выберите отрицательное предложение."),o:m.o,a:m.a,ns:1,why:Y("«не» стоит перед глаголом, глагол не меняется: «"+good+"».","«не» feʼldan oldin turadi, feʼl oʻzgarmaydi: «"+good+"».","«не» stands before the verb, the verb does not change: «"+good+"».")}};
 // --- вопрос и ответ
 B.qa=()=>{const v=pk(VERBS);const t=tailOf(v,pk);const k=pk([0,1,2]);
  if(k===0){const q=pk(["ты","вы"]);const good=sp(`Да, я ${verbF(v,"я")} ${t}.`);const m=mk([good,sp(`Да, я ${verbF(v,"ты")} ${t}.`),sp(`Да, ты ${verbF(v,"я")} ${t}.`)],good);
   return {t:"choice",q:sp(`— ${PN[q]} ${verbF(v,q)} ${t}?`),o:m.o,a:m.a,why:Y(`Отвечаем о себе: «я» + -ю: «${good.replace(".","")}».`,`Oʻzimiz haqimizda: «я» + -ю: «${good.replace(".","")}».`,`We answer about ourselves: «я» + -ю: «${good.replace(".","")}».`)}}
  if(k===1){const n=pk(ALLN);const g=NAMES.m.includes(n)?"он":"она";const good=sp(`${n} ${verbF(v,g)} ${t}.`);const m=mk([good,sp(`${n} ${verbF(v,"они")} ${t}.`),sp(`${n} ${verbF(v,"ты")} ${t}.`)],good);
   return {t:"choice",q:sp(`— Кто ${verbF(v,"он")} ${t}?`),o:m.o,a:m.a,why:Y(`Одно имя — «он/она», -ет: «${good.replace(".","")}».`,`Bitta ism — «он/она», -ет: «${good.replace(".","")}».`,`One name — «он/она», -ет: «${good.replace(".","")}».`)}}
  const pw=pk(["ты","вы"]);const good=sp(`Я ${verbF(v,"я")} ${t}.`);const m=mk([good,sp(`Я ${verbF(v,"он")} ${t}.`),sp(`Я ${verbF(v,"мы")} ${t}.`)],good);
  const Q=v==="работать"?`— Где ${pw} ${verbF(v,pw)}?`:`— ${PN[pw]} ${verbF(v,pw)}?`;
  return {t:"choice",q:Q,o:m.o,a:m.a,why:Y(`На «${pw}» отвечаем «я»: «${good.replace(".","")}».`,`«${pw}» ga «я» bilan javob beramiz: «${good.replace(".","")}».`,`To «${pw}» we answer with «я»: «${good.replace(".","")}».`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;
  const sj=p=>subj(p,pk);const q2=()=>{const p=pk(["я","ты","мы","вы","они"]);return sj(p)};
  switch(k){
   case 0:{const v="читать",S=q2(),o=pk(TAIL.читать);const f=verbF(v,S.p);return ord([S.t,f,o],[`${S.t} ${f} ${o}`],".",Y("Порядок: кто — глагол — что.","Tartib: kim — feʼl — nima.","Order: who — verb — what."))}
   case 1:{const v="работать",S=q2(),pl_=pk(TAIL.работать);const f=verbF(v,S.p);return ord([S.t,f,"в",pl_.slice(2)],[`${S.t} ${f} ${pl_}`],".",Y("Порядок: кто — глагол — «в» + место.","Tartib: kim — feʼl — «в» + joy.","Order: who — verb — «в» + place."))}
   case 2:{const v=pk(VERBS),S=q2();const f=verbF(v,S.p);return ord([S.t,"не",f],`${S.t} не ${f}`,".",Y("Порядок: кто — «не» — глагол.","Tartib: kim — «не» — feʼl.","Order: who — «не» — verb."))}
   case 3:{const v=pk(["читать","работать","играть","гулять"]);const t=tailOf(v,pk);const f=verbF(v,"он");const w=[ "Кто",f].concat(t?t.split(" "):[]);return ord(w,[sp(`Кто ${f} ${t}`)],"?",Y("Сначала «Кто», потом глагол (-ет).","Avval «Кто», keyin feʼl (-ет).","First «Кто», then the verb (-ет)."),I("Savol tuzing.","Make a question.","Составьте вопрос."))}
   case 4:{const p=pk(["ты","вы"]);const f=verbF("работать",p);return ord(["Где",p,f],`Где ${p} ${f}`,"?",Y("Сначала «Где», потом «"+p+" "+f+"».","Avval «Где», keyin «"+p+" "+f+"».","First «Где», then «"+p+" "+f+"»."),I("Savol tuzing.","Make a question.","Составьте вопрос."))}
   case 5:{const v=pk(VERBS.filter(x=>x!=="думать").concat(["думать"]));const p=pk(["ты","вы"]);const f=verbF(v,p);return ord([PN[p],f],`${PN[p]} ${f}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."))}
   case 6:{const v=pk(VERBS),S=q2();const f=verbF(v,S.p);return ord([S.t,"часто",f],[`${S.t} часто ${f}`],".",Y("«часто» — перед глаголом.","«часто» — feʼldan oldin.","«часто» stands before the verb."))}
   case 7:{const a=pk(ALLN),b=pk(ALLN.filter(x=>x!==a));const v=pk(["читать","работать","играть","гулять","отдыхать","думать"]);const f=verbF(v,"они");return ord([a,"и",b,f],[`${a} и ${b} ${f}`,`${b} и ${a} ${f}`],".",Y("Два имени — «они»: окончание -ют.","Ikki ism — «они»: oxiri -ют.","Two names — «они»: the ending is -ют."))}
   case 8:{const v="отдыхать",S=q2();const f=verbF(v,S.p);return ord([S.t,f,"дома"],[`${S.t} ${f} дома`],".",Y("Порядок: кто — глагол — «дома».","Tartib: kim — feʼl — «дома».","Order: who — verb — «дома»."))}
   case 9:{const v=pk(VERBS);const f=verbF(v,"они");return ord(["Они","не",f],`Они не ${f}`,".",Y("Порядок: «Они» + «не» + глагол (-ют).","Tartib: «Они» + «не» + feʼl (-ют).","Order: «Они» + «не» + verb (-ют)."))}
   case 10:{const v=pk(["читать","знать","думать","играть"]);const f=verbF(v,"я");const o=v==="читать"?"журнал":v==="знать"?"слово":v==="играть"?"здесь":"";return ord([ "Я",f].concat(o?[o]:[]),sp(`Я ${f} ${o}`),".",Y("Порядок: «Я» + глагол (-ю).","Tartib: «Я» + feʼl (-ю).","Order: «Я» + verb (-ю)."))}
   default:{const p=pk(["ты","вы"]);const f=verbF("читать",p);return ord(["Что",p,f],`Что ${p} ${f}`,"?",Y("Сначала «Что», потом «"+p+" "+f+"».","Avval «Что», keyin «"+p+" "+f+"».","First «Что», then «"+p+" "+f+"»."),I("Savol tuzing.","Make a question.","Составьте вопрос."))}
  }};
 // --- окончание (ввод)
 B.end=()=>{const v=pk(VERBS);const S=subj(pk(["я","ты","он","она","мы","вы","они","они2"]),pk);const stem=FP(v,"я").slice(0,-1);const end=ENDU[S.p];
  return {t:"type",q:[I("Feʼlning oxirini yozing:","Type the ending of the verb:","Впишите окончание глагола:"),`${S.t} ${stem}___`],a:[end],ns:1,why:whyEnd(S,v,FP(v,S.p))}};
 // --- форма целиком (ввод)
 B.full=()=>{const v=pk(VERBS);const S=subj(pk(["я","ты","мы","вы","они","они2"]),pk);const f=verbF(v,S.p);const t=tailOf(v,pk);
  return {t:"type",q:[I(`Feʼlni toʻgʻri shaklda yozing (${v}):`,`Type the verb in the right form (${v}):`,`Впишите глагол в нужной форме (${v}):`),sp(`${S.t} ___ ${t}.`)],a:[f],ns:1,why:whyEnd(S,v,f)}};
 // --- ударение
 B.stress=(x)=>{const v=pk(VERBS);const p=pk(["я","ты","он","мы","вы","они"]);const f=x||verbF(v,p);const full=LESSON.fm(v,["я","ты","он","мы","вы","они"].find(pp=>verbF(v,pp)===f)||"я");
  const vows=[...f].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=full.indexOf("'")-1;
  const mark=i=>f.slice(0,i+1)+"́"+f.slice(i+1);const right=mark(at);const oth=sh(vows.map(v2=>v2[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${f}»`],o:sh([right,...oth]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение на основе, как в «я».","Toʻgʻri: "+right+". Urgʻu asosda, «я» dagidek.","Correct: "+right+". The stress is on the stem, as in «я».")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(22);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["form","Форма глагола","Feʼl shakli","The verb form"],["pron","Какое местоимение?","Qaysi olmosh?","Which pronoun?"],["who","Один или двое? (-ет, -ют)","Bitta yoki ikkita? (-ет, -ют)","One or two? (-ет, -ют)"],["neg","Отрицание «не»","Inkor «не»","Negation «не»"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Окончание и ударение","Oxiri va urgʻu","Ending and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (12)
 shT(WORDS).forEach(w=>{const oth=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...oth]).map(v=>WORDS.indexOf(v))})});
 // 2. форма глагола (14)
 addN("form",14,()=>BT_.form());
 // 3. местоимение (14)
 addN("pron",14,()=>BT_.pron());
 // 4. один или двое (14)
 addN("who",14,()=>BT_.who());
 // 5. отрицание (14)
 addN("neg",14,()=>BT_.neg());
 // 6. вопрос и ответ (14)
 addN("qa",14,()=>BT_.qa());
 // 7. порядок слов (12: все двенадцать схем)
 addN("ord",12,i=>BT_.ord(i));
 // 8. окончание и ударение (14)
 addN("let",7,()=>BT_.end());
 addN("let",7,()=>BT_.stress());
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const oth=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...oth]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.form("я"),()=>B.form("ты"),()=>B.form("мы"),()=>B.form("они2")].forEach(add);
 [B.pron,B.pron,B.who,B.who,B.neg,B.neg,B.qa,B.qa].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,4,5,6,7,8,9])));
 add(B.end);add(B.full);add(()=>B.stress());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Я не работаю. Мой друг Ахмад — студент. Он тоже не работает. Сейчас Ахмад дома. Он читает журнал. Алишер и Дилфуза тоже дома. Они отдыхают. Мы часто гуляем в городе.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира работает.",1,Y("В тексте: «Я не работаю».","Matnda: «Я не работаю».","In the text: «Я не работаю»."));
 tf("Ахмад работает.",1,Y("В тексте: «Он тоже не работает».","Matnda: «Он тоже не работает».","In the text: «Он тоже не работает»."));
 tf("Ахмад читает журнал.",0,Y("В тексте: «Он читает журнал».","Matnda: «Он читает журнал».","In the text: «Он читает журнал»."));
 tf("Нодира студентка.",0,Y("В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка»."));
 tf("Алишер и Дилфуза дома.",0,Y("В тексте: «Алишер и Дилфуза тоже дома».","Matnda: «Алишер и Дилфуза тоже дома».","In the text: «Алишер и Дилфуза тоже дома»."));
 tf("Ахмад врач.",1,Y("В тексте: «Мой друг Ахмад — студент».","Matnda: «Мой друг Ахмад — студент».","In the text: «Мой друг Ахмад — студент»."));
 const nTF=T.length;
 const c=(q,o,a,why)=>{const r=o[a];const so=shuffle(o);T.push({t:"choice",p:P1,q,o:so,a:so.indexOf(r),why})};
 c(["Кто читает журнал?"],["Ахмад","Нодира","Дилфуза"],0,Y("«Он читает журнал» — Ахмад.","«Он читает журнал» — Ahmad.","«Он читает журнал» — Ahmad."));
 c(["Кто студентка?"],["Нодира","Ахмад","Дилфуза"],0,Y("«Я студентка» — Нодира.","«Я студентка» — Nodira.","«Я студентка» — Nodira."));
 c(["Кто отдыхает?"],["Алишер и Дилфуза","Нодира","Ахмад и Нодира"],0,Y("«Они отдыхают» — Алишер и Дилфуза.","«Они отдыхают» — Alisher va Dilfuza.","«Они отдыхают» — Alisher and Dilfuza."));
 c(["Ахмад — ___."],["студент","врач","повар"],0,Y("«Мой друг Ахмад — студент».","«Мой друг Ахмад — студент».","«Мой друг Ахмад — студент»."));
 c(["Где Ахмад сейчас?"],["дома","в школе","в городе"],0,Y("«Сейчас Ахмад дома».","«Сейчас Ахмад дома».","«Сейчас Ахмад дома»."));
 c(["«Мы часто гуляем в городе.»",I("Kim aytyapti?","Who is speaking?","Кто говорит?")],["Нодира","Ахмад","Алишер"],0,Y("Говорит Нодира: «Меня зовут Нодира».","Nodira gapiryapti: «Меня зовут Нодира».","Nodira is speaking: «Меня зовут Нодира»."));
 c(["Где сейчас Алишер и Дилфуза?"],["дома","в школе","в городе"],0,Y("«Алишер и Дилфуза тоже дома».","«Алишер и Дилфуза тоже дома».","«Алишер и Дилфуза тоже дома»."));
 c(["Кто не работает?"],["Нодира и Ахмад","Алишер","Дилфуза"],0,Y("«Я не работаю», «Он тоже не работает» — Нодира и Ахмад.","«Я не работаю», «Он тоже не работает» — Nodira va Ahmad.","«Я не работаю», «Он тоже не работает» — Nodira and Ahmad."));
 return shuffle(T.slice(0,nTF)).concat(shuffle(T.slice(nTF)));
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
 debug:{bank,TAIL,buildTRKI}
};
});

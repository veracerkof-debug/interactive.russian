/* Генераторы урока A1-2.7: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; дистракторы — заведомо неверные формы или реплики. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NAMES={m:["Ахмад","Алишер"],f:["Анна","Мария","Нодира"]};
// глаголы: формы я, ты, он/она, мы, вы, они — как в уроках A1-2.2–2.4 (ударение ставит таблица stress.extra в meta-l0.js)
const FM={
 "читать":["читаю","читаешь","читает","читаем","читаете","читают"],
 "работать":["работаю","работаешь","работает","работаем","работаете","работают"],
 "гулять":["гуляю","гуляешь","гуляет","гуляем","гуляете","гуляют"],
 "понимать":["понимаю","понимаешь","понимает","понимаем","понимаете","понимают"],
 "говорить":["говорю","говоришь","говорит","говорим","говорите","говорят"],
 "смотреть":["смотрю","смотришь","смотрит","смотрим","смотрите","смотрят"],
 "хотеть":["хочу","хочешь","хочет","хотим","хотите","хотят"],
 "отдыхать":["отдыхаю","отдыхаешь","отдыхает","отдыхаем","отдыхаете","отдыхают"]
};
const HT={"читать":["oʻqimoq","to read"],"работать":["ishlamoq","to work"],"гулять":["sayr qilmoq","to walk"],"понимать":["tushunmoq","to understand"],"говорить":["gapirmoq","to speak"],"смотреть":["koʻrmoq","to watch"],"хотеть":["xohlamoq","to want"],"отдыхать":["dam olmoq","to rest"]};
const TAIL={"читать":["журнал","текст"],"работать":["дома","в школе","сегодня"],"гулять":["в парке","в городе"],"понимать":["по-русски","слова"],"говорить":["по-русски","по-узбекски","по-английски"],"смотреть":["телевизор","фильм"],"хотеть":["кофе","чай","суп","плов"],"отдыхать":["дома","в парке"]};
const VK=Object.keys(FM);
const SUBJ=[["Я",0],["Ты",1],["Анна",2],["Ахмад",2],["Нодира",2],["Алишер",2],["Кейт",2],["Мы",3],["Вы",4],["Они",5],["Анна и Ахмад",5]];
const SUBJ3=[["Анна",2,"она"],["Мария",2,"она"],["Нодира",2,"она"],["Ахмад",2,"он"],["Алишер",2,"он"],["Кейт",2,"она"]];
// канон героев: работают только взрослые (Кейт — учительница); о языках героев не пишем, только «я, ты, мы, вы, они»
const PRON=["Я","Ты","Мы","Вы","Они"];
const sOK=(v,s)=>v==="работать"?(PRON.includes(s[0])||s[0]==="Кейт"):(v==="говорить"||v==="понимать")?PRON.includes(s[0]):true;
const PAIRS=[["кошка","собака"],["стол","стул"],["окно","дверь"],["врач","инженер"],["чай","кофе"]];
const ABS=[["в парке","кафе"],["в городе","кафе"],["здесь","кофе"],["там","кофе"],["дома","кофе"],["в школе","кафе"]];
// пропуски: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"понимать":[1,3,5,6,7],"всегда":[0,1,2,3,4,5],"никогда":[0,2,3,4,5,6],"сегодня":[0,1,2,3,4,5,6],"извините":[0,1,2,3,4,5,6]};
const STRESSW=["понимать","всегда","никогда","сегодня","кофе","извините","понимаю","работает"];
const cap=s=>s[0].toUpperCase()+s.slice(1);
const frm=(v,p)=>FM[v][p];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const hint=v=>I(`(${HT[v][0]})`,`(${HT[v][1]})`,`(${HT[v][1]})`);
 const B={};
 const pickVT=()=>{const v=pk(VK);return [v,pk(TAIL[v])]};
 const pickVT3=()=>{const v=pk(VK.filter(x=>x!=="говорить"&&x!=="понимать"));return [v,pk(TAIL[v])]};
 const pickFor=s=>{const v=pk(VK.filter(x=>sOK(x,s)));return [v,pk(TAIL[v].filter(x=>x!=="сегодня"))]};
 const pickVT2=()=>{const v=pk(VK);return [v,pk(TAIL[v].filter(x=>x!=="сегодня"))]};
 const INS=I("Toʻgʻri gapni tanlang (inkor).","Choose the correct sentence (negative).","Выберите правильное предложение (отрицание).");
 // --- правильное отрицание: 3 варианта, один верный
 B.neg=()=>{const [v,t]=pickVT();const s=pk(SUBJ.filter(x=>sOK(v,x)));const f=frm(v,s[1]);const good=`${s[0]} не ${f} ${t}.`;
  const wr=sh([`${s[0]} нет ${f} ${t}.`,`${s[0]} ${f} ${t} не.`,`${s[0]} не${f} ${t}.`]).slice(0,2);
  const m=mk([good,...wr],good);
  return {t:"choice",q:[INS],o:m.o,a:m.a,why:Y("«Не» стоит перед глаголом и пишется отдельно. «Нет» перед глаголом не ставим.","«Не» feʼldan oldin turadi va alohida yoziladi. Feʼldan oldin «нет» qoʻymaymiz.","«Не» stands before the verb and is written separately. We do not put «нет» before a verb.")}};
 // --- не или нет (5 видов)
 B.yn=(k0)=>{const k=k0===undefined?pk([0,1,2,3,4]):k0;const [v,t]=pickVT();
  const OPT=["не","нет","но"];
  if(k===0){const s=pk(SUBJ.filter(x=>x[1]===1||x[1]===4));const good="Нет";const m=mk(["Нет","Да","Но"],good);
   return {t:"choice",q:[`— ${s[0]} ${frm(v,s[1])} ${t}? — ___, я не ${frm(v,0)} ${t}.`,I("Javobni tanlang.","Choose the answer.","Выберите ответ.")],o:m.o,a:m.a,why:Y("Начало отрицательного ответа — «Нет».","Inkor javobning boshi — «Нет».","A negative answer starts with «Нет».")}}
  if(k===1){const s=pk(SUBJ.filter(x=>x[1]===1||x[1]===4));const m=mk(OPT,"не");
   return {t:"choice",q:[`— ${s[0]} ${frm(v,s[1])} ${t}? — Нет, я ___ ${frm(v,0)} ${t}.`,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.")],o:m.o,a:m.a,why:Y("Перед глаголом — «не».","Feʼldan oldin — «не».","Before a verb — «не».")}}
  if(k===2){const s=pk(SUBJ.filter(x=>sOK(v,x)));const m=mk(OPT,"не");
   return {t:"choice",q:[`${s[0]} ___ ${frm(v,s[1])} ${t}.`,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.")],o:m.o,a:m.a,why:Y("Перед глаголом — «не»; «нет» перед глаголом не ставим.","Feʼldan oldin — «не»; feʼldan oldin «нет» qoʻymaymiz.","Before a verb — «не»; we do not put «нет» before a verb.")}}
  if(k===3){const p=pk(PAIRS);const m=mk(OPT,"не");
   return {t:"choice",q:[`Это ___ ${p[0]}, а ${p[1]}.`,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите нужное слово.")],o:m.o,a:m.a,why:Y("«Не … , а …»: «не» стоит перед тем словом, которое отрицаем.","«Не … , а …»: «не» inkor qilinayotgan soʻzdan oldin turadi.","«Не … , а …»: «не» goes before the word we deny.")}}
  const a=pk(ABS);const m=mk(["нет","да","но"],"нет");
  return {t:"choice",q:[`${cap(a[0])} ___ ${a[1]}.`,I("(mavjud emas)","(there is none)","(этого нет)")],o:m.o,a:m.a,why:Y("«Нет» значит «нет в этом месте»: «Здесь нет кофе».","«Нет» — «bu yerda yoʻq» degani: «Здесь нет кофе».","«Нет» means «there is none here»: «Здесь нет кофе».")}};
 // --- форма глагола после «не»
 B.form=()=>{const [v,t]=pickVT();const s=pk(SUBJ.filter(x=>sOK(v,x)));const p=s[1];const ps=sh([0,1,2,3,4,5].filter(x=>FM[v][x]!==FM[v][p])).slice(0,2);
  const right=frm(v,p);const m=mk([right,frm(v,ps[0]),frm(v,ps[1])],right);
  return {t:"choice",q:[`${s[0]} не ___ ${t}.`,hint(v)],o:m.o,a:m.a,why:Y(`«Не» не меняет глагол: «${s[0]}» — «${right}».`,`«Не» feʼlni oʻzgartirmaydi: «${s[0]}» — «${right}».`,`«Не» does not change the verb: «${s[0]}» — «${right}».`)}};
 // --- вопрос и ответ
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1]):k0;
  if(k===0){const [v,t]=pickVT3();const s=pk(SUBJ3.filter(x=>sOK(v,x)));const pos=pk([true,false]);const f=frm(v,2);const base=`${s[0]} ${f} ${t}`;
   const fact=pos?`${base}.`:`${s[0]} не ${f} ${t}.`;
   const good=pos?`Да, ${s[2]} ${f} ${t}.`:`Нет, ${s[2]} не ${f} ${t}.`;
   const w1=pos?`Нет, ${s[2]} не ${f} ${t}.`:`Да, ${s[2]} ${f} ${t}.`;
   const w2=`Нет, ${s[2]} ${f} ${t}.`;
   const m=mk([good,w1,w2],good);
   return {t:"choice",q:[fact,`${base}?`],o:m.o,a:m.a,why:pos?Y("В факте нет «не»: отвечаем «Да, …».","Faktda «не» yoʻq: «Да, …» deb javob beramiz.","The fact has no «не»: we answer «Да, …»."):Y("В факте есть «не»: отвечаем «Нет, … не …».","Faktda «не» bor: «Нет, … не …» deb javob beramiz.","The fact has «не»: we answer «Нет, … не …».")}}
  const [v,t]=pickVT();const s=pk(SUBJ.filter(x=>x[1]===1||x[1]===4));const good=`Нет, я не ${frm(v,0)} ${t}.`;
  const o2=frm(v,pk([1,2,3,4,5]));
  const m=mk([good,`Нет, я нет ${frm(v,0)} ${t}.`,`Нет, я не ${o2} ${t}.`],good);
  return {t:"choice",q:`— ${s[0]} ${frm(v,s[1])} ${t}?`,o:m.o,a:m.a,why:Y("«Нет», запятая, «я не» и глагол в форме «я». «Нет» перед глаголом не ставим.","«Нет», vergul, «я не» va «я» shaklidagi feʼl. Feʼldan oldin «нет» qoʻymaymiz.","«Нет», a comma, «я не» and the verb in the «я» form. We do not put «нет» before a verb.")}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const OW=Y("Порядок: кто — (никогда) — «не» — глагол — остальное.","Tartib: kim — (никогда) — «не» — feʼl — qolgani.","Order: who — (никогда) — «не» — verb — the rest.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6]):i)%7;const [v,t]=pickVT();const s=pk(SUBJ.filter(x=>sOK(v,x)));const f=frm(v,s[1]);
  switch(k){
   case 0:return ord([s[0],"не",f,t],`${s[0]} не ${f} ${t}`,".",OW);
   case 1:{const f0=frm(v,0);return ord(["Нет,","я","не",f0],`Нет, я не ${f0}`,".",Y("«Нет», запятая, потом «я не» и глагол.","«Нет», vergul, keyin «я не» va feʼl.","«Нет», a comma, then «я не» and the verb."))}
   case 2:{const p=pk(PAIRS);return ord(["Это","не",p[0]+",","а",p[1]],`Это не ${p[0]}, а ${p[1]}`,".",Y("«Не … , а …»: запятая перед «а».","«Не … , а …»: «а» dan oldin vergul.","«Не … , а …»: a comma before «а»."))}
   case 3:{const [v2,t2]=pickFor(s);const f2=frm(v2,s[1]);return ord([s[0],"никогда","не",f2,t2],[`${s[0]} никогда не ${f2} ${t2}`,`${s[0]} ${t2} никогда не ${f2}`],".",OW)}
   case 4:{const [v2,t2]=pickFor(s);const f2=frm(v2,s[1]);return ord([s[0],"всегда",f2,t2],[`${s[0]} всегда ${f2} ${t2}`,`${s[0]} ${t2} всегда ${f2}`],".",Y("Порядок: кто — «всегда» — глагол — остальное.","Tartib: kim — «всегда» — feʼl — qolgani.","Order: who — «всегда» — verb — the rest."))}
   case 5:{const p=pk([["кофе","чай"],["кофе","суп"],["кофе","плов"],["чай","кофе"]]);return ord(["Я","не","хочу",p[0]+",","но","хочу",p[1]],`Я не хочу ${p[0]}, но хочу ${p[1]}`,".",Y("Запятая перед «но»: «не хочу …, но хочу …».","«но» dan oldin vergul: «не хочу …, но хочу …».","A comma before «но»: «не хочу …, но хочу …»."))}
   default:return ord(["Извините,","вы","говорите","по-английски"],"Извините, вы говорите по-английски","?",Y("После «Извините» — запятая; в конце «?».","«Извините» dan keyin — vergul; oxirida «?».","After «Извините» — a comma; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(w[0])+".")}};
 // индекс ударной гласной (слова урока и две формы вне словаря)
 const AT={"понимать":5,"всегда":5,"никогда":6,"сегодня":3,"кофе":1,"извините":5,"понимаю":5,"работает":3};
 B.stress=(x)=>{x=x||pk(STRESSW);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=AT[x];
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(27);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["yn","Не или нет","Не yoki нет","Не or нет"],["neg","Правильное предложение","Toʻgʻri gap","The right sentence"],["form","Форма глагола","Feʼl shakli","The verb form"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (12)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. не или нет (14): 3+3+3+3+2
 [[0,3],[1,3],[2,3],[3,3],[4,2]].forEach(([k,n])=>addN("yn",n,()=>BT_.yn(k)));
 // 3. правильное предложение (14)
 addN("neg",14,()=>BT_.neg());
 // 4. форма глагола (14)
 addN("form",14,()=>BT_.form());
 // 5. вопрос и ответ (14)
 addN("qa",7,()=>BT_.qa(0));addN("qa",7,()=>BT_.qa(1));
 // 6. порядок слов (14: 7 схем × 2)
 for(let r=0;r<2;r++)addN("ord",7,i=>BT_.ord(i));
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
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.yn(0),()=>B.yn(1),()=>B.yn(2),()=>B.yn(3),()=>B.yn(4),B.neg,B.neg,B.form,B.form,()=>B.qa(0),()=>B.qa(0),()=>B.qa(1)].forEach(add);
 add(()=>B.ord(rnd([0,1,2])));
 add(()=>B.ord(rnd([3,4,5])));
 add(()=>B.ord(rnd([2,5,6])));
 {const x=rnd(Object.keys(BL));const w=findW(x);T.push({t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(w[0])+".")})}
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я люблю читать, но не люблю гулять. Я сегодня не работаю. Я дома. Меня зовут Алишер. Я всегда играю в парке. Я не люблю читать. Я люблю гулять. Я никогда не смотрю телевизор. Меня зовут Кейт. Я не говорю по-узбекски. Но я понимаю по-русски. Я сегодня работаю. Я не хочу кофе. Я хочу чай.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира любит читать.",0,Y("В тексте: «Меня зовут Нодира. Я люблю читать».","Matnda: «Меня зовут Нодира. Я люблю читать».","In the text: «Меня зовут Нодира. Я люблю читать»."));
 tf("Нодира любит гулять.",1,Y("В тексте: «Я не люблю гулять».","Matnda: «Я не люблю гулять».","In the text: «Я не люблю гулять»."));
 tf("Алишер всегда играет в парке.",0,Y("В тексте: «Я всегда играю в парке».","Matnda: «Я всегда играю в парке».","In the text: «Я всегда играю в парке»."));
 tf("Алишер никогда не смотрит телевизор.",0,Y("В тексте: «Я никогда не смотрю телевизор».","Matnda: «Я никогда не смотрю телевизор».","In the text: «Я никогда не смотрю телевизор»."));
 tf("Кейт говорит по-узбекски.",1,Y("В тексте: «Я не говорю по-узбекски».","Matnda: «Я не говорю по-узбекски».","In the text: «Я не говорю по-узбекски»."));
 tf("Кейт хочет кофе.",1,Y("В тексте: «Я не хочу кофе. Я хочу чай».","Matnda: «Я не хочу кофе. Я хочу чай».","In the text: «Я не хочу кофе. Я хочу чай»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто сегодня не работает?"],["Нодира","Алишер","Кейт"],0,Y("«Я сегодня не работаю» — говорит Нодира.","«Я сегодня не работаю» — Nodira aytadi.","«Я сегодня не работаю» — says Nodira."));
 c(["Кто никогда не смотрит телевизор?"],["Нодира","Алишер","Кейт"],1,Y("«Я никогда не смотрю телевизор» — говорит Алишер.","«Я никогда не смотрю телевизор» — Alisher aytadi.","«Я никогда не смотрю телевизор» — says Alisher."));
 c(["Кто не говорит по-узбекски?"],["Нодира","Алишер","Кейт"],2,Y("«Я не говорю по-узбекски» — говорит Кейт.","«Я не говорю по-узбекски» — Keyt aytadi.","«Я не говорю по-узбекски» — says Kate."));
 c(["Кто хочет чай?"],["Нодира","Алишер","Кейт"],2,Y("«Я хочу чай» — говорит Кейт.","«Я хочу чай» — Keyt aytadi.","«Я хочу чай» — says Kate."));
 c(["Где Нодира?"],["дома","в школе","в парке"],0,Y("«Я дома».","«Я дома».","«Я дома»."));
 c(["Где Алишер всегда играет?"],["дома","в школе","в парке"],2,Y("«Я всегда играю в парке».","«Я всегда играю в парке».","«Я всегда играю в парке»."));
 c(["Что любит делать Алишер?"],["читать","гулять","рисовать"],1,Y("«Я люблю гулять».","«Я люблю гулять».","«Я люблю гулять»."));
 c(["Что не любит делать Алишер?"],["читать","гулять","рисовать"],0,Y("«Я не люблю читать».","«Я не люблю читать».","«Я не люблю читать»."));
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
 debug:{bank,BL,FM,buildTRKI}
};
});

/* Генераторы урока A1-5.1: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Тема: форма «Что?» неживых существительных мужского и среднего рода и множественного числа не меняется (Я читаю журнал); «Где?» — в/на + -е.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — формы «Где?» (-е), ошибочные формы на -у и слова не по смыслу.
   Слова на -а/-я как «Что?» не берутся (их форма — в следующих уроках). У масс-слов (чай, сок, суп…) вариант на -у не даётся (частичный -у/-ю: «чаю», «сыру» — другая тема).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму, ввод и ударение (ns:1) знаки не подставляются.
   Ступень Л1: рядом с родным текстом русские команды «Выберите», «Вставьте», «Составьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl,nat}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте"),CO=A("Соста'вьте"),OT=A("Отве'тьте");
/* ---------- данные ---------- */
// слова в роли «Что?»: [Кто? Что?, форма «Где?» (-е), ошибочная форма на -у («журналу»; "" — не даётся), вид: c — счётное (3 варианта), m — вещество/еда (2 варианта), какие глаголы подходят: r читать, w писать, d пить, f есть, b покупать]
const OBJ=[
 ["журнал","журнале","журналу","c","rb"],["текст","тексте","тексту","c","rw"],["словарь","словаре","словарю","c","rb"],["телефон","телефоне","телефону","c","b"],
 ["билет","билете","билету","c","b"],["пакет","пакете","пакету","c","b"],["подарок","подарке","подарку","c","b"],["шарф","шарфе","шарфу","c","b"],
 ["свитер","свитере","свитеру","c","b"],["пирог","пироге","пирогу","c","fb"],["письмо","письме","письму","c","rw"],["яблоко","яблоке","яблоку","c","fb"],
 ["стакан","стакане","стакану","c","b"],["альбом","альбоме","альбому","c","b"],
 ["чай","чае","","m","db"],["сок","соке","","m","db"],["суп","супе","","m","fb"],["сыр","сыре","","m","fb"],["хлеб","хлебе","","m","fb"],["плов","плове","","m","f"],
 ["молоко","молоке","","m","db"],["мясо","мясе","","m","fb"],["масло","масле","","m","b"],["сахар","сахаре","","m","b"],["салат","салате","","m","fb"],["мороженое","мороженом","","m","fb"]
];
// множественное число: [форма, «Где?» ед.ч. (неверно), форма на -у ед.ч. (неверно), глаголы]
const PLU=[["журналы","журнале","журналу","rb"],["билеты","билете","билету","b"],["пакеты","пакете","пакету","b"],["подарки","подарке","подарку","b"],["шарфы","шарфе","шарфу","b"],["свитеры","свитере","свитеру","b"]];
const OB=OBJ.map(o=>({nom:o[0],prep:o[1],dat:o[2],kind:o[3],vs:o[4]})).concat(PLU.map(o=>({nom:o[0],prep:o[1],dat:o[2],kind:"c",vs:o[3],pl:1})));
const PL=OBJ; // (для читаемости)
// места: [Кто? Что?, «Где?», неверная форма, в/на]
const PLC=[["магазин","магазине","магазину","в"],["парк","парке","парку","в"],["банк","банке","банку","в"],["класс","классе","классу","в"],["университет","университете","университету","в"],["вокзал","вокзале","вокзалу","на"],["базар","базаре","базару","на"],["стадион","стадионе","стадиону","на"],
 ["школа","школе","школи","в"],["комната","комнате","комнати","в"],["больница","больнице","больници","в"],["квартира","квартире","квартири","в"],["улица","улице","улици","на"],["станция","станции","станцие","на"]]
 .map(p=>({nom:p[0],prep:p[1],bad:p[2],pp:p[3]}));
// глаголы: [я, ты, он, мы, вы, они]; категория
const VERB={
 покупать:{f:["покупаю","покупаешь","покупает","покупаем","покупаете","покупают"],c:"b"},
 читать:{f:["читаю","читаешь","читает","читаем","читаете","читают"],c:"r"},
 писать:{f:["пишу","пишешь","пишет","пишем","пишете","пишут"],c:"w"},
 пить:{f:["пью","пьёшь","пьёт","пьём","пьёте","пьют"],c:"d"},
 есть:{f:["ем","ешь","ест","едим","едите","едят"],c:"f"},
 хотеть:{f:["хочу","хочешь","хочет","хотим","хотите","хотят"],c:"*"}
};
const VK=Object.keys(VERB);
const PEOPLE=[["Ахмад","m"],["Нодира","f"],["Анна","f"],["Алишер","m"],["Кейт","f"],["Папа","m"],["Мама","f"]];
const SUBJ=[["Я",0],["Ты",1],["Мы",3],["Вы",4],["Они",5],["Нодира и Алишер",5]].concat(PEOPLE.map(p=>[p[0],2]));
const NAMES=PEOPLE.map(p=>p[0]);
const GEN=n=>PEOPLE.find(p=>p[0]===n)[1];
const ROLE={"Ахмад":"студент","Нодира":"студентка","Кейт":"учительница","Алишер":"мальчик","Анна":"девочка"};
const low=n=>/^(Мама|Папа|Я|Ты|Мы|Вы|Они)$/.test(n)?n.toLowerCase():n;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const okV=(v,o)=>VERB[v].c==="*"||o.vs.indexOf(VERB[v].c)>=0;
const VOK=o=>VK.filter(v=>okV(v,o));
const pickSub=(pk,onlyName)=>{const s=pk(onlyName?SUBJ.filter(x=>x[1]===2):SUBJ);return s};
const vform=(v,s)=>VERB[v].f[s[1]];
const objs3=()=>OB.filter(o=>o.kind==="c");
/* ---------- пояснения ---------- */
const whyWhat=(o,v)=>Y(`Слово после глагола не меняется: «${v} ${o.nom}». Не пишите -е («в …») и -у.`,`Feʼldan keyin soʻz oʻzgarmaydi: «${v} ${o.nom}». -е («в …») va -у qoʻshmang.`,`The word after a verb does not change: «${v} ${o.nom}». Do not add -е («в …») or -у.`);
const whyWhere=p=>Y(`«Где?» → ${p.pp} + -е: ${p.pp} ${p.prep}.`,`«Где?» → ${p.pp} + -е: ${p.pp} ${p.prep}.`,`«Где?» → ${p.pp} + -е: ${p.pp} ${p.prep}.`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const optsObj=o=>o.kind==="m"||!o.dat?[o.nom,o.prep]:[o.nom,o.prep,o.dat];
 // --- выбрать форму «Что?»: слово после глагола
 B.frm=(o0)=>{const o=o0||pk(OB.filter(x=>x.kind==="c"||x.kind==="m"));const v=pk(VOK(o));const s=pk(SUBJ);const m=mk(optsObj(o),o.nom);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s[0]} ${vform(v,s)} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:whyWhat(o,vform(v,s))}};
 // --- «Где?» или «Что?»: выбрать форму
 B.gv=(k0,o0)=>{const k=k0===undefined?pk([0,1]):k0;
  if(k===0){const p=pk(PLC);const n=pk(NAMES);const g=GEN(n)==="m"?"Он":"Она";const m=mk([p.prep,p.nom,p.bad],p.prep);
   return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`Где ${n}? — ${g} ${p.pp} ___. (${p.nom})`],o:m.o,a:m.a,ns:1,why:whyWhere(p)}}
  const o=o0||pk(OB.filter(x=>x.kind==="c"||x.kind==="m"));const v=pk(VOK(o).filter(x=>x!=="хотеть"));const n=pk(NAMES);const g=GEN(n)==="m"?"Он":"Она";const f=VERB[v].f[2];const m=mk(optsObj(o),o.nom);
  const qv={покупать:"покупает",читать:"читает",писать:"пишет",пить:"пьёт",есть:"ест"}[v];
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`Что ${qv} ${n}? — ${g} ${f} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:whyWhat(o,f)}};
 // --- вписать слово
 B.wh=(k0,x0)=>{const k=k0===undefined?pk([0,1]):k0;
  if(k===0){const p=x0||pk(PLC);const n=pk(NAMES);
   return {t:"type",q:[I(VS+". Soʻzni «Где?» shaklida yozing.",VS+". Write the word in the «Где?» form.",VS+". Впишите слово в форме «Где?»."),`${n} сейчас ${p.pp} ___. (${p.nom})`],a:[p.prep],ns:1,why:whyWhere(p)}}
  const o=x0||pk(OB.filter(x=>x.kind==="c"||x.kind==="m").concat(OB.filter(x=>x.pl)));const v=pk(VOK(o));const s=pk(SUBJ);
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`${s[0]} ${vform(v,s)} ___. (${o.nom})`],a:[o.nom],ns:1,why:whyWhat(o,vform(v,s))}};
 // --- форма глагола
 B.vb=()=>{const v=pk(VK);const s=pk(SUBJ);const cand=OB.filter(o=>okV(v,o)&&o.kind!=="x"&&!/мороженое/.test(o.nom));const o=pk(cand);
  const right=vform(v,s);const others=sh(VERB[v].f.filter((f,i)=>i!==s[1])).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[I(CH+". Feʼl shaklini tanlang.",CH+". Choose the verb form.",CH+". Выберите форму глагола."),`${s[0]} ___ ${o.nom}. (${v})`],o:m.o,a:m.a,ns:1,
   why:Y(`${s[0]} → ${right} (${v}).`,`${s[0]} → ${right} (${v}).`,`${s[0]} → ${right} (${v}).`)}};
 // --- слово по смыслу
 const GOOD={пить:["чай","сок","молоко"],есть:["хлеб","суп","сыр","плов","мясо","салат","пирог","яблоко","мороженое"],читать:["журнал","текст","словарь","письмо"],писать:["письмо","текст"]};
 const BAD={пить:["хлеб","пирог","салат","мясо","сыр","журнал","шарф","свитер","письмо","пакет","билет"],есть:["журнал","шарф","свитер","письмо","пакет","билет","словарь","телефон","подарок","текст"],читать:["чай","сок","хлеб","суп","сыр","шарф","свитер","пакет","масло","молоко"],писать:["чай","сок","хлеб","суп","шарф","свитер","пакет","молоко","салат"]};
 B.obj=()=>{const v=pk(Object.keys(GOOD));const s=pk(SUBJ);const r=pk(GOOD[v]);const bad=sh(BAD[v]).slice(0,2);const m=mk([r,...bad],r);
  return {t:"choice",q:[I(CH+". Mos soʻzni tanlang.",CH+". Choose the word that fits.",CH+". Выберите подходящее слово."),`${s[0]} ${vform(v,s)} ___.`],o:m.o,a:m.a,
   why:Y(`«${v}» + ${r}: слово после глагола не меняется.`,`«${v}» + ${r}: feʼldan keyin soʻz oʻzgarmaydi.`,`«${v}» + ${r}: the word after the verb does not change.`)}};
 // --- ответ на вопрос
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1,2]):k0;const n=pk(Object.keys(ROLE));const g=GEN(n)==="m"?"Он":"Она";let q,right,w1,w2;
  if(k===0){const o=pk(OB.filter(x=>x.kind==="c"||x.kind==="m"));const v=pk(VOK(o).filter(x=>x!=="хотеть"));const f=VERB[v].f[2];
   const qv={покупать:"покупает",читать:"читает",писать:"пишет",пить:"пьёт",есть:"ест"}[v];const p=pk(PLC);
   q=`Что ${qv} ${n}?`;right=`${g} ${f} ${o.nom}.`;w1=`${g} ${p.pp} ${p.prep}.`;w2=`${g} ${ROLE[n]}.`}
  else if(k===1){const p=pk(PLC);const o=pk(OB.filter(x=>x.kind==="c"));const v=pk(VOK(o).filter(x=>x!=="хотеть"));
   q=`Где ${n}?`;right=`${g} ${p.pp} ${p.prep}.`;w1=`${g} ${VERB[v].f[2]} ${o.nom}.`;w2=`${g} ${ROLE[n]}.`}
  else{const p=pk(PLC);const o=pk(OB.filter(x=>x.kind==="c"));const v=pk(VOK(o).filter(x=>x!=="хотеть"));
   q=`Кто ${n}?`;right=`${g} ${ROLE[n]}.`;w1=`${g} ${p.pp} ${p.prep}.`;w2=`${g} ${VERB[v].f[2]} ${o.nom}.`}
  const m=mk([right,w1,w2],right);
  return {t:"choice",q:[I(OT+". Javobni tanlang.",OT+". Choose the answer.",OT+". Выберите ответ."),`— ${q} — ___`],o:m.o,a:m.a,
   why:Y(["«Что?» — слово после глагола.","«Где?» — в/на + -е.","«Кто?» — человек."][k],["«Что?» — feʼldan keyingi soʻz.","«Где?» — в/на + -е.","«Кто?» — odam."][k],["«Что?» — the word after the verb.","«Где?» — в/на + -е.","«Кто?» — a person."][k])}};
 // --- порядок слов
 const ordQ=I(CO+". Soʻzlardan gap tuzing.",CO+". Make a sentence.",CO+". Составьте предложение.");
 B.ord=()=>{const o=pk(OB.filter(x=>x.kind==="c"||x.kind==="m"));const v=pk(VOK(o).filter(x=>x!=="хотеть"));const s=pk(SUBJ.filter(x=>x[0]!=="Нодира и Алишер"));const f=vform(v,s);const S=s[0];
  const a=[`${S} ${f} ${o.nom}`,`${S} ${o.nom} ${f}`];if(S!=="Я"&&S!=="Ты"&&S!=="Мы"&&S!=="Вы"&&S!=="Они")a.push(`${cap(o.nom)} ${f} ${S}`);
  return {t:"order",q:ordQ,w:[low(S),f,o.nom],a,end:".",why:Y("Порядок: кто — что делает — что. Другой порядок тоже бывает, но начните так.","Tartib: kim — nima qiladi — nima. Boshqa tartib ham boʻladi, lekin shunday boshlang.","Order: who — what they do — what. Another order exists, but start like this.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(PSTR);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение остаётся на том же слоге в других формах.","Toʻgʻri: "+right+". Boshqa shakllarda urgʻu shu boʻgʻinda qoladi.","Correct: "+right+". In other forms the stress stays on the same syllable.")}};
 return B;
}
const PSTR=["покупа'ть","продаве'ц","пожа'луйста","спаси'бо","паке'т","сала'т","пиро'г","ма'сло","са'хар","мороже'ное","пече'нье","пода'рок","сви'тер","цветы'","покупа'ю","покупа'ет"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(51);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["frm","Слово после глагола","Feʼldan keyingi soʻz","The word after a verb"],["gv","Где? или Что?","Где? yoki Что?","Где? or Что?"],["wh","Впиши слово","Soʻzni yozing","Type the word"],["vb","Форма глагола","Feʼl shakli","The verb form"],["obj","Слово по смыслу","Maʼnosiga koʻra soʻz","The word that fits"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<800){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (15)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. слово после глагола (14: счётные, вещества, множественное число)
 {const c=shT(OB.filter(x=>x.kind==="c"&&!x.pl)).slice(0,6),m=shT(OB.filter(x=>x.kind==="m")).slice(0,5),p=shT(OB.filter(x=>x.pl)).slice(0,3);shT(c.concat(m,p)).forEach(o=>out.push(Object.assign({g:"frm"},BT_.frm(o))))}
 // 3. Где? или Что? (14: 7 + 7)
 addN("gv",14,i=>BT_.gv(i%2));
 // 4. впиши слово (14)
 addN("wh",14,i=>BT_.wh(i%2));
 // 5. форма глагола (12)
 addN("vb",12,()=>BT_.vb());
 // 6. слово по смыслу (12)
 addN("obj",12,()=>BT_.obj());
 // 7. вопрос и ответ (12)
 addN("qa",12,i=>BT_.qa(i%3));
 // 8. порядок слов (12)
 addN("ord",12,()=>BT_.ord());
 // 9. ударение (12)
 shT(PSTR).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.frm(),()=>B.frm(),()=>B.frm(),()=>B.frm(),()=>B.gv(0),()=>B.gv(1),()=>B.gv(1),()=>B.wh(0),()=>B.wh(1),()=>B.vb(),()=>B.vb(),()=>B.obj(),()=>B.qa(0),()=>B.qa(1),()=>B.qa(2),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Сегодня праздник. Нодира и Алишер в магазине. Нодира покупает подарок: шарф и цветы. Алишер хочет мороженое и печенье. Он очень любит мороженое. Мама дома. Она читает журнал и пьёт чай. Папа пишет письмо. Продавец говорит: «Вот, пожалуйста!» Нодира говорит: «Спасибо!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира покупает шарф и цветы.",0,Y("В тексте: «Нодира покупает подарок: шарф и цветы».","Matnda: «Нодира покупает подарок: шарф и цветы».","In the text: «Нодира покупает подарок: шарф и цветы»."));
 tf("Алишер хочет пирог.",1,Y("В тексте: «Алишер хочет мороженое и печенье».","Matnda: «Алишер хочет мороженое и печенье».","In the text: «Алишер хочет мороженое и печенье»."));
 tf("Папа читает журнал.",1,Y("В тексте: «Папа пишет письмо». Журнал читает мама.","Matnda: «Папа пишет письмо». Jurnalni onasi oʻqiydi.","In the text: «Папа пишет письмо». Mum reads the magazine."));
 tf("Мама пьёт чай.",0,Y("В тексте: «Она читает журнал и пьёт чай».","Matnda: «Она читает журнал и пьёт чай».","In the text: «Она читает журнал и пьёт чай»."));
 tf("Продавец говорит: «Спасибо!»",1,Y("В тексте: продавец говорит «Вот, пожалуйста!», а «Спасибо!» говорит Нодира.","Matnda: sotuvchi «Вот, пожалуйста!» deydi, «Спасибо!» ni Nodira aytadi.","In the text: the shop assistant says «Вот, пожалуйста!»; Nodira says «Спасибо!»."));
 tf("Алишер любит мороженое.",0,Y("В тексте: «Он очень любит мороженое».","Matnda: «Он очень любит мороженое».","In the text: «Он очень любит мороженое»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Что покупает Нодира?"],["Шарф и цветы.","Мороженое и печенье.","Журнал и чай."],0,W("В тексте: «Нодира покупает подарок: шарф и цветы».","Matnda: «Нодира покупает подарок: шарф и цветы».","In the text: «Нодира покупает подарок: шарф и цветы»."));
 c(["Что хочет Алишер?"],["Шарф.","Мороженое и печенье.","Цветы."],1,W("В тексте: «Алишер хочет мороженое и печенье».","Matnda: «Алишер хочет мороженое и печенье».","In the text: «Алишер хочет мороженое и печенье»."));
 c(["Что пьёт мама?"],["Сок.","Кофе.","Чай."],2,W("В тексте: «Она читает журнал и пьёт чай».","Matnda: «Она читает журнал и пьёт чай».","In the text: «Она читает журнал и пьёт чай»."));
 c(["Что читает мама?"],["Журнал.","Письмо.","Текст."],0,W("В тексте: «Она читает журнал».","Matnda: «Она читает журнал».","In the text: «Она читает журнал»."));
 c(["Что пишет папа?"],["Журнал.","Письмо.","Словарь."],1,W("В тексте: «Папа пишет письмо».","Matnda: «Папа пишет письмо».","In the text: «Папа пишет письмо»."));
 c(["Где Нодира и Алишер?"],["Дома.","В школе.","В магазине."],2,W("В тексте: «Нодира и Алишер в магазине».","Matnda: «Нодира и Алишер в магазине».","In the text: «Нодира и Алишер в магазине»."));
 c(["Где мама?"],["В магазине.","В парке.","Дома."],2,W("В тексте: «Мама дома».","Matnda: «Мама дома».","In the text: «Мама дома»."));
 c(["Что говорит продавец?"],["«Спасибо!»","«Здравствуйте!»","«Вот, пожалуйста!»"],2,W("В тексте: «Продавец говорит: «Вот, пожалуйста!»».","Matnda: «Продавец говорит: «Вот, пожалуйста!»».","In the text: «Продавец говорит: «Вот, пожалуйста!»»."));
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
 debug:{bank,buildTRKI,resolve,OB,PLC,VERB,PSTR,SUBJ,PEOPLE}
};
});

/* Генераторы урока B1-2.4 «Управление глагола» (модуль B1-2 «Предлоги и значения падежей»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблицы «Слова для моделей».
   Правило: в каждом задании ровно один верный ответ. Падеж определяет стимул: вопрос в скобках («чем?», «от чего?»), предлог («от», «в», «о») и глагол. Неверные варианты — формы того же слова в других падежах; строки, совпадающие с верной формой (маме = дательный = предложный), из вариантов убираются. В режиме «Глагол и падеж» среди вариантов ровно один глагол нужного управления; глаголы, которые с данным падежом могут быть верны в другом значении (помогать + творительный, помогать + «от» или «в», заниматься + «в»), в неверные варианты не берутся.
   Формы предлогов о/об выбираются по первой букве слова (об экзамене, об успехе, о друзьях). Омографы в генераторах не используются: ударение ставится по форме (словарь stress.extra в meta-l0.js).
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; друзья, студенты разных вузов), Реза 34 (переводчик), Кейт 24 (учительница), Алишер 12 и Саша 5 (только в домашних сценах); безымянные: ребёнок, мама, учитель, ученик. Дети в деловых сценах не участвуют.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
// форма предлога по первой букве следующего слова: о/об (об экзамене, об успехе, об Алишере; о друзьях, о музыке)
const PRE=(p,w)=>{w=w.toLowerCase();return p==="о"?(/^[аоуэи]/.test(w)?"об":"о"):p};
const FP=(fr,lem)=>fr.replace(/(^|\s)о(?= …)/,(m,a)=>a+PRE("о",lem));
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INV=IN("Выберите глагол. Смотрите на вопрос и слово.","Feʼlni tanlang. Savolga va soʻzga qarang.","Choose the verb. Look at the question and the word.");
const INQ=IN("Выберите слово. Смотрите на вопрос.","Soʻzni tanlang. Savolga qarang.","Choose the word. Look at the question.");
const INP=IN("Нужен предлог? Выберите.","Predlog kerakmi? Tanlang.","Is a preposition needed? Choose.");
const INE=IN("Выберите окончание. Смотрите на вопрос.","Oxirini (qoʻshimchani) tanlang. Savolga qarang.","Choose the ending. Look at the question.");
const INK=IN("Выберите вопрос к слову.","Soʻzga savolni tanlang.","Choose the question to the word.");
const INQV=IN("Выберите вопрос к глаголу.","Feʼlga savolni tanlang.","Choose the question for the verb.");
const INR=IN("Выберите верное предложение.","Toʻgʻri gapni tanlang.","Choose the right sentence.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы: [именительный, винительный, родительный, дательный, творительный, предложный, живое]
const N={
 sport:["спорт","спорт","спорта","спорту","спортом","спорте",0],
 futbol:["футбол","футбол","футбола","футболу","футболом","футболе",0],
 muzyka:["музыка","музыку","музыки","музыке","музыкой","музыке",0],
 foto:["фотография","фотографию","фотографии","фотографии","фотографией","фотографии",0],
 lit:["литература","литературу","литературы","литературе","литературой","литературе",0],
 shahmaty:["шахматы","шахматы","шахмат","шахматам","шахматами","шахматах",0],
 temnota:["темнота","темноту","темноты","темноте","темнотой","темноте",0],
 sobaka:["собака","собаку","собаки","собаке","собакой","собаке",1],
 ekzamen:["экзамен","экзамен","экзамена","экзамену","экзаменом","экзамене",0],
 vrach:["врач","врача","врача","врачу","врачом","враче",1],
 pogoda:["погода","погоду","погоды","погоде","погодой","погоде",0],
 pomoshch:["помощь","помощь","помощи","помощи","помощью","помощи",0],
 podderzhka:["поддержка","поддержку","поддержки","поддержке","поддержкой","поддержке",0],
 opyt:["опыт","опыт","опыта","опыту","опытом","опыте",0],
 uspekh:["успех","успех","успеха","успеху","успехом","успехе",0],
 rezultat:["результат","результат","результата","результату","результатом","результате",0],
 rabota:["работа","работу","работы","работе","работой","работе",0],
 vremya:["время","время","времени","времени","временем","времени",0],
 semya:["семья","семью","семьи","семье","семьёй","семье",0],
 drug:["друг","друга","друга","другу","другом","друге",1],
 syn:["сын","сына","сына","сыну","сыном","сыне",1],
 brat:["брат","брата","брата","брату","братом","брате",1],
 sestra:["сестра","сестру","сестры","сестре","сестрой","сестре",1],
 mama:["мама","маму","мамы","маме","мамой","маме",1],
 kollega:["коллега","коллегу","коллеги","коллеге","коллегой","коллеге",1],
 uchenik:["ученик","ученика","ученика","ученику","учеником","ученике",1],
 deti:["дети","детей","детей","детям","детьми","детях",1],
 roditeli:["родители","родителей","родителей","родителям","родителями","родителях",1],
 druzya:["друзья","друзей","друзей","друзьям","друзьями","друзьях",1],
 nodira:["Нодира","Нодиру","Нодиры","Нодире","Нодирой","Нодире",1],
 ahmad:["Ахмад","Ахмада","Ахмада","Ахмаду","Ахмадом","Ахмаде",1],
 alisher:["Алишер","Алишера","Алишера","Алишеру","Алишером","Алишере",1]
};
const NOM=0,ACC=1,GEN=2,DAT=3,INS=4,PRP=5;
const PLURAL=new Set(["shahmaty","deti","roditeli","druzya"]);
const NOEND=new Set(["semya","vremya","shahmaty","deti","roditeli","druzya","nodira","ahmad","alisher"]);   // в режим «Окончание» не берутся
const POOL=(...a)=>a;
// слово вопроса по падежу, предлогу и одушевлённости
const QW=(c,live,prep)=>{
 if(prep==="от")return live?"от кого?":"от чего?";
 if(prep==="в")return "в чём?";
 if(prep==="о")return live?"о ком?":"о чём?";
 return c===INS?(live?"кем?":"чем?"):c===GEN?(live?"кого?":"чего?"):c===DAT?(live?"кому?":"чему?"):"";
};
// рамки: [падеж, предложение с пропуском (предлог, если есть, стоит в рамке), слова]
const FR=[
 [INS,"Я интересуюсь … .",POOL("sport","futbol","muzyka","foto","lit","shahmaty")],
 [INS,"Нодира интересуется … .",POOL("lit","muzyka","foto")],
 [INS,"Ахмад интересуется … .",POOL("foto","sport")],
 [INS,"Алишер занимается … .",POOL("futbol","sport","muzyka")],
 [INS,"Они занимаются … .",POOL("sport","muzyka","shahmaty","futbol")],
 [INS,"Я занимаюсь … .",POOL("sport","muzyka","futbol","shahmaty","lit")],
 [INS,"Кейт увлекается … .",POOL("muzyka","foto")],
 [INS,"Реза увлекается … .",POOL("shahmaty","foto")],
 [INS,"Нодира увлекается … .",POOL("lit","muzyka")],
 [INS,"Родители гордятся … .",POOL("nodira","alisher","syn","brat")],
 [INS,"Друзья гордятся … .",POOL("ahmad","nodira")],
 [INS,"Я горжусь … .",POOL("uspekh","rezultat","drug","brat","sestra")],
 [INS,"Мы гордимся … .",POOL("syn","uspekh","rezultat","druzya","deti")],
 [INS,"Учитель гордится … .",POOL("uchenik","uspekh")],
 [GEN,"Результат зависит от … .",POOL("rabota","opyt","podderzhka","pogoda","vremya")],
 [GEN,"Всё зависит от … .",POOL("pogoda","vremya","opyt","rabota","pomoshch")],
 [GEN,"Успех зависит от … .",POOL("rabota","opyt","podderzhka")],
 [GEN,"Поездка зависит от … .",POOL("pogoda","vremya")],
 [GEN,"Отпуск зависит от … .",POOL("rabota","vremya")],
 [GEN,"Ребёнок боится … .",POOL("temnota","sobaka","vrach")],
 [GEN,"Алишер боится … .",POOL("ekzamen","sobaka","temnota")],
 [GEN,"Ахмад боится … .",POOL("ekzamen")],
 [GEN,"Саша боится … .",POOL("vrach","sobaka","temnota")],
 [GEN,"Я боюсь … .",POOL("temnota","ekzamen","sobaka","vrach")],
 [DAT,"Я помогаю … .",POOL("drug","mama","brat","sestra","kollega","syn","roditeli","druzya","deti")],
 [DAT,"Нодира помогает … .",POOL("brat","mama","druzya","sestra")],
 [DAT,"Кейт помогает … .",POOL("drug","kollega","druzya")],
 [DAT,"Ахмад помогает … .",POOL("drug","brat","roditeli")],
 [PRP,"Он нуждается в … .",POOL("pomoshch","podderzhka","opyt")],
 [PRP,"Ахмад нуждается в … .",POOL("podderzhka","pomoshch")],
 [PRP,"Ребёнок нуждается в … .",POOL("pomoshch","podderzhka")],
 [PRP,"Они нуждаются в … .",POOL("pomoshch","podderzhka")],
 [PRP,"Я нуждаюсь в … .",POOL("pomoshch","opyt","podderzhka")],
 [PRP,"Мама думает о … .",POOL("syn","brat","deti","semya","rabota")],
 [PRP,"Ахмад думает о … .",POOL("ekzamen","rabota","druzya","semya","uspekh")],
 [PRP,"Я думаю о … .",POOL("druzya","semya","rabota","roditeli","muzyka","futbol","ekzamen")],
 [PRP,"Нодира думает о … .",POOL("brat","roditeli","rabota","ekzamen")]
];
const prepOf=fr=>{const m=fr.match(/ (от|в|о) …/);return m?m[1]:""};
const CLASSQ={[INS]:"чем? кем?",[GEN]:"чего? от чего?",[DAT]:"кому?",[PRP]:"в чём? о ком?"};
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const BADC={[INS]:[NOM,GEN,DAT,PRP],[GEN]:[NOM,DAT,INS],[DAT]:[NOM,GEN,INS],[PRP]:[NOM,GEN,INS,ACC]};
 // одна строка: верная форма и две неверные формы того же слова (без совпадающих строк); null, если различных форм мало
 const forms=(k,c)=>{const f=N[k];const r=f[c];const bad=[];BADC[c].forEach(i=>{if(f[i]&&f[i]!==r&&bad.indexOf(f[i])<0)bad.push(f[i])});return bad.length>=2?{r,bad:sh(bad).slice(0,2)}:null};
 const pickFrame=()=>{for(let t=0;t<80;t++){const x=pk(FR);const k=pk(x[2]);const fm=forms(k,x[0]);if(fm)return {x,k,fm}}return null};
 const B={};
 const WHYC={
  [INS]:Y("Интересоваться, заниматься, увлекаться, гордиться — творительный: чем? кем?","Интересоваться, заниматься, увлекаться, гордиться — творительный: чем? кем?","Интересоваться, заниматься, увлекаться, гордиться — the instrumental: чем? кем?"),
  [GEN]:Y("Бояться, зависеть от — родительный: чего? от чего?","Бояться, зависеть от — родительный: чего? от чего?","Бояться, зависеть от — the genitive: чего? от чего?"),
  [DAT]:Y("Помогать — дательный: кому?","Помогать — дательный: кому?","Помогать — the dative: кому?"),
  [PRP]:Y("Нуждаться в, думать о — предложный: в чём? о ком? о чём?","Нуждаться в, думать о — предложный: в чём? о ком? о чём?","Нуждаться в, думать о — the prepositional: в чём? о ком? о чём?")
 };
 // --- вопрос + глагол → форма слова
 B.vf=()=>{const {x,k,fm}=pickFrame();const f=N[k];const p=prepOf(x[1]);
  const m=mk([fm.r,...fm.bad],fm.r);
  return {t:"choice",q:[INQ,`(${QW(x[0],f[6],p)}) ${FP(x[1],f[NOM])} (${f[NOM]})`],o:m.o,a:m.a,why:WHYC[x[0]]};
 };
 // --- предлог: нужен ли
 const PNAMES=["в","от","о","без предлога"];
 B.pr=()=>{const {x,k}=pickFrame();const f=N[k];const p=prepOf(x[1]);
  const right=p?(p==="о"?PRE("о",f[NOM]):p):"без предлога";
  const others=sh(PNAMES.filter(v=>v!==p&&!(p===""&&v==="без предлога")&&!(p==="о"&&v==="о")).map(v=>v==="о"?PRE("о",f[NOM]):v)).filter(v=>v!==right).slice(0,2);
  const m=mk([right,...others],right);
  const gap=x[1].replace(/ (от|в|о) …/," …").replace("…","… "+f[x[0]]).replace(" .",".");
  const full=FP(x[1],f[NOM]).replace("…",f[x[0]]).replace(" .",".");
  return {t:"choice",q:[INP,gap],o:m.o,a:m.a,why:p?Y(`${full} — предлог «${right}».`,`${full} — predlog «${right}».`,`${full} — the preposition «${right}».`):Y("Без предлога: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать.","Predlogsiz: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать.","No preposition: интересоваться, заниматься, увлекаться, гордиться, бояться, помогать.")};
 };
 // --- верное предложение
 B.rd=()=>{const {x,k,fm}=pickFrame();const f=N[k];
  const sent=s=>FP(x[1],f[NOM]).replace("…",s).replace(" .",".");
  const m=mk([sent(fm.r),...fm.bad.map(sent)],sent(fm.r));
  return {t:"choice",q:[INR],o:m.o,a:m.a,why:WHYC[x[0]]};
 };
 // --- окончание: корень общий у всех форм слова, в вариантах — только окончания
 const stemOf=f=>{const s=f.slice(0,6).filter(Boolean);let p=s[0];s.forEach(x=>{while(x.indexOf(p)!==0)p=p.slice(0,-1)});return p};
 B.ok=()=>{let x,k,f,st,r,c;for(let t=0;t<200;t++){x=pk(FR);k=pk(x[2]);if(NOEND.has(k))continue;f=N[k];st=stemOf(f);if(st.length<3)continue;
   const en=i=>"-"+f[i].slice(st.length);r=en(x[0]);c=[];
   BADC[x[0]].forEach(i=>{const e=en(i);if(e!=="-"&&e!==r&&c.indexOf(e)<0)c.push(e)});
   if(c.length>=2)break}
  const m=mk([r,...sh(c).slice(0,2)],r);const p=prepOf(x[1]);
  return {t:"choice",q:[INE,`(${QW(x[0],f[6],p)}) ${FP(x[1],f[NOM]).replace("…",st+"…")} (${f[NOM]})`],o:m.o,a:m.a,why:Y(`${f[NOM]} → ${f[x[0]]}: окончание ${r}.`,`${f[NOM]} → ${f[x[0]]}: oxiri ${r}.`,`${f[NOM]} → ${f[x[0]]}: the ending ${r}.`)};
 };
 // --- глагол по падежу и предлогу: среди вариантов ровно один глагол нужного управления
 // [класс, подлежащее, число, слово, верный глагол (ед.), верный глагол (мн.), предлог, неверные классы]
 const VS={ins:["интересуется","занимается","увлекается","гордится"],insP:["интересуются","занимаются","увлекаются","гордятся"]};
 const VERBS={
  boy:["боится","боятся"],zav:["зависит","зависят"],pom:["помогает","помогают"],nuzh:["нуждается","нуждаются"],dum:["думает","думают"],ins:["интересуется","интересуются"],gord:["гордится","гордятся"]
 };
 const GV=[
  ["ins","Нодира","lit",0,"",["zav","boy","nuzh"]],["ins","Ахмад","foto",0,"",["zav","boy","nuzh"]],["gord","Родители","nodira",1,"",["zav","boy","nuzh"]],["gord","Друзья","ahmad",1,"",["zav","boy","nuzh"]],["ins","Алишер","futbol",0,"",["zav","boy","nuzh"]],["gord","Учитель","uchenik",0,"",["zav","boy","nuzh"]],
  ["boy","Алишер","ekzamen",0,"",["ins","pom","nuzh","dum"]],["boy","Ребёнок","temnota",0,"",["ins","pom","nuzh","dum"]],["boy","Саша","vrach",0,"",["ins","gord","nuzh","dum"]],["boy","Дети","temnota",1,"",["ins","pom","gord","dum"]],
  ["zav","Результат","rabota",0,"от",["ins","gord","boy","dum"]],["zav","Поездка","pogoda",0,"от",["ins","gord","boy","dum"]],["zav","Отпуск","vremya",0,"от",["ins","gord","boy","dum"]],["zav","Успех","opyt",0,"от",["ins","gord","boy","dum"]],
  ["pom","Нодира","brat",0,"",["ins","gord","zav","boy"]],["pom","Кейт","kollega",0,"",["ins","gord","zav","boy"]],["pom","Ахмад","drug",0,"",["ins","gord","zav","boy"]],["pom","Они","roditeli",1,"",["ins","gord","zav","boy"]],
  ["nuzh","Ахмад","podderzhka",0,"в",["boy","gord","ins"]],["nuzh","Ребёнок","pomoshch",0,"в",["boy","gord","ins"]],["nuzh","Они","opyt",1,"в",["boy","gord","ins"]],
  ["dum","Мама","deti",0,"о",["ins","gord","boy","zav"]],["dum","Ахмад","ekzamen",0,"о",["ins","gord","boy","zav"]],["dum","Нодира","roditeli",0,"о",["ins","gord","boy","zav"]]
 ];
 const caseOfVerb={ins:INS,gord:INS,boy:GEN,zav:GEN,pom:DAT,nuzh:PRP,dum:PRP};
 B.gv=()=>{const x=pk(GV);const f=N[x[2]];const c=caseOfVerb[x[0]];const pl=x[3];const p=x[4];
  const vb=cl=>{const o=VERBS[cl];return pl?o[1]:o[0]};
  const wrong=sh(x[5]).slice(0,2).map(vb);
  const right=vb(x[0]);const m=mk([right,...wrong],right);
  const form=f[c];const pre=p?(p==="о"?PRE("о",f[NOM]):p)+" ":"";
  return {t:"choice",q:[INV,`(${QW(c,f[6],p)}) ${x[1]} … ${pre}${form}.`],o:m.o,a:m.a,why:WHYC[c]};
 };
 // --- глагол → вопрос
 const VQ=[["интересоваться","чем?"],["заниматься","чем?"],["увлекаться","чем?"],["гордиться","кем? чем?"],["зависеть","от чего?"],["бояться","чего?"],["помогать","кому?"],["нуждаться","в чём?"],["думать","о ком? о чём?"],["звонить","кому?"],["любить","кого?"]];
 // вопросы, которые у глагола тоже возможны (в другом значении или с другим словом), в неверные варианты не берутся
 const VXC={"бояться":["кого?"],"помогать":["чем?","кем? чем?","в чём?","от чего?"],"думать":["чем?","кем? чем?"],"заниматься":["в чём?"],"звонить":["в чём?","о ком? о чём?"],"любить":["чем?","кем? чем?"]};
 const QPOOL=["чем?","кем? чем?","от чего?","чего?","кому?","в чём?","о ком? о чём?","кого?"];
 const toks=s=>s.split(" ");
 B.vq=()=>{const x=pk(VQ);const xc=VXC[x[0]]||[];const bad=sh(QPOOL.filter(q=>q!==x[1]&&xc.indexOf(q)<0&&!toks(q).some(t=>toks(x[1]).indexOf(t)>=0))).slice(0,2);
  const m=mk([x[1],...bad],x[1]);
  return {t:"choice",q:[INQV,`«${x[0]}»`],o:m.o,a:m.a,why:Y(`${x[0]} + ${x[1]}`,`${x[0]} + ${x[1]}`,`${x[0]} + ${x[1]}`)};
 };
 // --- вопрос к слову
 const KQ=[
  ["Нодира интересуется литературой. (литературой)","чем?",["кого?","чем?","кому?"]],
  ["Родители гордятся сыном. (сыном)","кем?",["кем?","кому?","чего?"]],
  ["Всё зависит от погоды. (от погоды)","от чего?",["от чего?","в чём?","о чём?"]],
  ["Алишер боится экзамена. (экзамена)","чего?",["чего?","чему?","чем?"]],
  ["Ахмад нуждается в поддержке. (в поддержке)","в чём?",["о чём?","в чём?","чем?"]],
  ["Нодира помогает брату. (брату)","кому?",["кого?","кому?","кем?"]],
  ["Мама думает о детях. (о детях)","о ком?",["о ком?","кому?","кем?"]],
  ["Кейт занимается музыкой. (музыкой)","чем?",["чему?","чем?","чего?"]],
  ["Реза увлекается шахматами. (шахматами)","чем?",["кем?","чем?","кому?"]],
  ["Друзья гордятся Ахмадом. (Ахмадом)","кем?",["чем?","кому?","кем?"]],
  ["Результат зависит от работы. (от работы)","от чего?",["чего?","от чего?","в чём?"]],
  ["Саша боится врача. (врача)","кого?",["кому?","кого?","кем?"]],
  ["Я помогаю другу. (другу)","кому?",["кого?","кому?","о ком?"]],
  ["Она нуждается в помощи. (в помощи)","в чём?",["в чём?","чему?","чего?"]],
  ["Мы думаем об экзамене. (об экзамене)","о чём?",["о чём?","чему?","чем?"]],
  ["Ахмад интересуется фотографией. (фотографией)","чем?",["кем?","чем?","чего?"]]
 ];
 B.qq=()=>{const x=pk(KQ);const m=mk(x[2],x[1]);
  return {t:"choice",q:[INK,x[0]],o:m.o,a:m.a,why:Y(`Вопрос: ${x[1]}`,`Savol: ${x[1]}`,`The question: ${x[1]}`)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Нодира","интересуется","литературой"],["Нодира интересуется литературой"]],
  [["Ахмад","занимается","фотографией"],["Ахмад занимается фотографией"]],
  [["Результат","зависит","от","работы"],["Результат зависит от работы"]],
  [["Алишер","боится","экзамена"],["Алишер боится экзамена"]],
  [["Родители","гордятся","сыном"],["Родители гордятся сыном"]],
  [["Нодира","помогает","брату"],["Нодира помогает брату"]],
  [["Ахмад","нуждается","в","поддержке"],["Ахмад нуждается в поддержке"]],
  [["Мама","думает","о","детях"],["Мама думает о детях"]],
  [["Кейт","увлекается","музыкой"],["Кейт увлекается музыкой"]],
  [["Друзья","гордятся","Ахмадом"],["Друзья гордятся Ахмадом"]],
  [["Реза","увлекается","шахматами"],["Реза увлекается шахматами"]],
  [["Алишер","занимается","футболом"],["Алишер занимается футболом"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глагол + чем? кого? кому? в чём? Слово после глагола — в нужном падеже.","Kim? + feʼl + чем? кого? кому? в чём? Feʼldan keyingi soʻz — kerakli kelishikda.","Who? + a verb + чем? кого? кому? в чём? The word after the verb is in the right case.")};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["интересова'ться","занима'ться","увлека'ться","горди'ться","зави'сеть","нужда'ться","управле'ние","успе'х","результа'т","о'пыт","подде'ржка","темнота'","фотогра'фия","литерату'ра","футбо'л","ша'хматы"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(742);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["vq","Глагол → вопрос","Feʼl → savol","Verb → question"],["gv","Глагол и падеж","Feʼl va kelishik","Verb and case"],["vf","Вопрос → форма","Savol → shakl","Question → form"],["pr","Предлог или нет","Predlog yoki predlogsiz","A preposition or none"],["ok","Окончание","Oxiri (qoʻshimcha)","Ending"],["rd","Верное предложение","Toʻgʻri gap","The right sentence"],["qq","Вопрос к слову","Soʻzga savol","Question to the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0].split(" / ")[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vq",12,()=>BT_.vq());
 addN("gv",16,()=>BT_.gv());
 addN("vf",22,()=>BT_.vf());
 addN("pr",14,()=>BT_.pr());
 addN("ok",14,()=>BT_.ok());
 addN("rd",14,()=>BT_.rd());
 addN("qq",12,()=>BT_.qq());
 addN("ord",10,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.vq(),()=>B.vq(),()=>B.gv(),()=>B.gv(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.pr(),()=>B.pr(),()=>B.ok(),()=>B.rd(),()=>B.rd(),()=>B.qq(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира, Ахмад и Кейт — друзья.",0,"В тексте: «Нодира, Ахмад и Кейт — друзья».","Matnda: «Нодира, Ахмад и Кейт — друзья».","In the text: «Нодира, Ахмад и Кейт — друзья».");
 tf("Кейт увлекается музыкой.",1,"В тексте: «Кейт … увлекается фотографией».","Matnda: «Кейт … увлекается фотографией».","In the text: «Кейт … увлекается фотографией».");
 tf("Нодира нуждается в поддержке.",1,"В тексте: «Ахмад нуждается в поддержке».","Matnda: «Ахмад нуждается в поддержке».","In the text: «Ахмад нуждается в поддержке».");
 tf("Результат зависит от работы Ахмада.",0,"В тексте: «Результат зависит от его работы».","Matnda: «Результат зависит от его работы».","In the text: «Результат зависит от его работы».");
 tf("Кейт даёт Ахмаду книгу.",1,"В тексте: «… она даёт ему совет».","Matnda: «… она даёт ему совет».","In the text: «… она даёт ему совет».");
 tf("Друзья гордятся Ахмадом.",0,"В тексте: «Друзья гордятся Ахмадом».","Matnda: «Друзья гордятся Ахмадом».","In the text: «Друзья гордятся Ахмадом».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Чем увлекается Нодира?",["Музыкой.","Литературой.","Фотографией."],1,"В тексте: «Нодира увлекается литературой».","Matnda: «Нодира увлекается литературой».","In the text: «Нодира увлекается литературой».");
 c("Чем интересуется Ахмад?",["Фотографией.","Музыкой.","Литературой."],0,"В тексте: «Ахмад интересуется фотографией».","Matnda: «Ахмад интересуется фотографией».","In the text: «Ахмад интересуется фотографией».");
 c("Чем увлекается Кейт?",["Литературой.","Шахматами.","Фотографией."],2,"В тексте: «Кейт … увлекается фотографией».","Matnda: «Кейт … увлекается фотографией».","In the text: «Кейт … увлекается фотографией».");
 c("Чего боится Ахмад?",["Собаки.","Темноты.","Экзамена."],2,"В тексте: «… и он боится экзамена».","Matnda: «… и он боится экзамена».","In the text: «… и он боится экзамена».");
 c("В чём нуждается Ахмад?",["В поддержке.","В работе.","В книге."],0,"В тексте: «Ахмад нуждается в поддержке».","Matnda: «Ахмад нуждается в поддержке».","In the text: «Ахмад нуждается в поддержке».");
 c("Кому помогает Нодира?",["Кейт.","Ахмаду.","Алишеру."],1,"В тексте: «Нодира помогает ему».","Matnda: «Нодира помогает ему».","In the text: «Нодира помогает ему».");
 c("С кем Нодира читает конспект?",["С Кейт.","С Алишером.","С Ахмадом."],2,"В тексте: «Нодира помогает ему и читает с ним конспект».","Matnda: «Нодира помогает ему и читает с ним конспект».","In the text: «Нодира помогает ему и читает с ним конспект».");
 c("Кому Ахмад звонит в пятницу?",["Друзьям.","Нодире.","Кейт."],0,"В тексте: «В пятницу Ахмад звонит друзьям».","Matnda: «В пятницу Ахмад звонит друзьям».","In the text: «В пятницу Ахмад звонит друзьям».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,A("Что значит")+` «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,A("Что значит")+` «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,HS:N,STRS}
};
});

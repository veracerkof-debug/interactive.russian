/* Генераторы урока B1-1.1 «Таблица шести падежей: вопросы и окончания» (модуль B1-1 «Падежи: система»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (образцы: стол, студент, учитель, окно, море, женщина, неделя, тетрадь, дверь).
   Правило: в каждом задании ровно один верный ответ. Падеж определяет стимул: вопрос в скобках («кому?», «с кем?»), предлог («из», «к», «над») или глагол («звонить», «видеть», «работать с»). Неверные варианты — формы того же слова в других падежах; строки, совпадающие с верной формой (женщине = дательный = предложный), из вариантов убираются. Живое и неживое в винительном различаются: студента, но стол; режим «Окончание» даёт только окончание (корень общий у всех форм слова); режим «Множественное число» — только формы таблицы урока (студенты, женщины, тетради), в стимуле — слово во множественном числе.
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; друзья, студенты разных вузов), Реза 34 (переводчик), Кейт 24 (учительница); безымянные: клиент, директор, сотрудник, преподаватель. Дети в деловых сценах не участвуют.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
// форма предлога по первой букве слова: о/об, с/со (верно: «об учителе», «об отчёте», «со студентом»)
const PRE=(p,w)=>{w=w.toLowerCase();return p==="о"?(/^[аоуэи]/.test(w)?"об":"о"):p==="с"?(/^(?:[сзшж][бвгджзклмнпрстфхцчшщ]|вс|мн)/.test(w)?"со":"с"):p};
const FP=(fr,lem)=>fr.replace(/(^|\s)(о|с)(?= …)/,(m,a,p)=>a+PRE(p,lem));
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INQ=IN("Вы'берите сло'во. Смотри'те на вопро'с.","Soʻzni tanlang. Savolga qarang.","Choose the word. Look at the question.");
const INP=IN("Вы'берите сло'во. Смотри'те на предло'г.","Soʻzni tanlang. Predlogga qarang.","Choose the word. Look at the preposition.");
const INV=IN("Вы'берите сло'во. Смотри'те на глаго'л.","Soʻzni tanlang. Fe'lga qarang.","Choose the word. Look at the verb.");
const INW=IN("Вы'берите сло'во. Куда'? Где?","Soʻzni tanlang. Qayerga? Qayerda?","Choose the word. Where to? Where?");
const INA=IN("Вы'берите сло'во. Жи'вое и'ли нежи'вое?","Soʻzni tanlang. Jonli yoki jonsiz?","Choose the word. Living or non-living?");
const INK=IN("Вы'берите вопро'с к сло'ву.","Soʻzga savolni tanlang.","Choose the question to the word.");
const INE=IN("Вы'берите оконча'ние. Смотри'те на вопро'с.","Oxirini (qoʻshimchani) tanlang. Savolga qarang.","Choose the ending. Look at the question.");
const INL=IN("Вы'берите сло'во во мно'жественном числе'.","Soʻzni koʻplikda tanlang.","Choose the word in the plural.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы: [именительный, винительный, родительный, дательный, творительный, предложный, живое, им.мн., род.мн., дат.мн., твор.мн., предл.мн.]
const N={
 stol:["стол","стол","стола","столу","столом","столе",0],
 student:["студент","студента","студента","студенту","студентом","студенте",1,"студенты","студентов","студентам","студентами","студентах"],
 uchitel:["учитель","учителя","учителя","учителю","учителем","учителе",1],
 okno:["окно","окно","окна","окну","окном","окне",0],
 more:["море","море","моря","морю","морем","море",0],
 zhenshchina:["женщина","женщину","женщины","женщине","женщиной","женщине",1,"женщины","женщин","женщинам","женщинами","женщинах"],
 nedelya:["неделя","неделю","недели","неделе","неделей","неделе",0],
 tetrad:["тетрадь","тетрадь","тетради","тетради","тетрадью","тетради",0,"тетради","тетрадей","тетрадям","тетрадями","тетрадях"],
 dver:["дверь","дверь","двери","двери","дверью","двери",0],
 brat:["брат","брата","брата","брату","братом","брате",1],
 sestra:["сестра","сестру","сестры","сестре","сестрой","сестре",1],
 drug:["друг","друга","друга","другу","другом","друге",1],
 podruga:["подруга","подругу","подруги","подруге","подругой","подруге",1],
 mama:["мама","маму","мамы","маме","мамой","маме",1],
 vrach:["врач","врача","врача","врачу","врачом","враче",1],
 kollega:["коллега","коллегу","коллеги","коллеге","коллегой","коллеге",1],
 direktor:["директор","директора","директора","директору","директором","директоре",1],
 sotrudnik:["сотрудник","сотрудника","сотрудника","сотруднику","сотрудником","сотруднике",1],
 klient:["клиент","клиента","клиента","клиенту","клиентом","клиенте",1],
 uchitelnitsa:["учительница","учительницу","учительницы","учительнице","учительницей","учительнице",1],
 otdel:["отдел","отдел","отдела","отделу","отделом","отделе",0],
 seminar:["семинар","семинар","семинара","семинару","семинаром","семинаре",0],
 zachet:["зачёт","зачёт","зачёта","зачёту","зачётом","зачёте",0],
 konspekt:["конспект","конспект","конспекта","конспекту","конспектом","конспекте",0],
 uchebnik:["учебник","учебник","учебника","учебнику","учебником","учебнике",0],
 dokument:["документ","документ","документа","документу","документом","документе",0],
 otchet:["отчёт","отчёт","отчёта","отчёту","отчётом","отчёте",0],
 univer:["университет","университет","университета","университету","университетом","университете",0],
 park:["парк","парк","парка","парку","парком","парке",0],
 shkola:["школа","школу","школы","школе","школой","школе",0],
 pochta:["почта","почту","почты","почте",null,"почте",0],
 rabota:["работа","работу","работы","работе","работой","работе",0]
};
const NOM=0,ACC=1,GEN=2,DAT=3,INS=4,PRP=5,PL=7;   // PL + 0..4: И, Р, Д, Т, П во множественном числе
const POOL=(...a)=>a;
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // три варианта: верная форма и две неверные из списка падежей bad (без совпадающих строк)
 const three=(k,ok,bad)=>{const f=N[k];const r=f[ok];const c=[];bad.forEach(i=>{if(f[i]&&f[i]!==r&&c.indexOf(f[i])<0)c.push(f[i])});return mk([r,...sh(c).slice(0,2)],r)};
 const B={};
 // --- вопрос → форма: сила — в стимуле «(кому?)»
 const QF=[
  [ACC,"кого?","Я вижу … .",POOL("student","uchitel","sotrudnik","vrach","zhenshchina","brat","sestra")],
  [ACC,"кого?","Мы ждём … .",POOL("uchitel","kollega","student","podruga","zhenshchina","klient")],
  [ACC,"кого?","Я люблю … .",POOL("mama","brat","sestra","drug","podruga")],
  [DAT,"кому?","Я звоню … .",POOL("vrach","sotrudnik","uchitel","student","podruga","zhenshchina","klient")],
  [DAT,"кому?","Я помогаю … .",POOL("sotrudnik","student","mama","zhenshchina","kollega","brat")],
  [DAT,"кому?","Преподаватель даёт задание … .",POOL("student")],
  [DAT,"кому?","Сотрудник даёт отчёт … .",POOL("direktor")],
  [DAT,"кому?","Нодира пишет письмо … .",POOL("podruga","uchitel","sestra","drug")],
  [INS,"с кем?","Я иду с … .",POOL("uchitel","kollega","sotrudnik","student","zhenshchina","drug","podruga")],
  [INS,"с кем?","Реза говорит с … .",POOL("klient","direktor","sotrudnik")],
  [INS,"кем?","Кейт работает … .",POOL("uchitelnitsa")],
  [PRP,"о ком?","Мы говорим о … .",POOL("vrach","sotrudnik","student","uchitel","zhenshchina","klient")],
  [PRP,"о ком?","Я думаю о … .",POOL("kollega","student","uchitel","zhenshchina","brat","sestra","drug","podruga")],
  [GEN,"кого?","В отделе нет … .",POOL("direktor","sotrudnik","student","zhenshchina","uchitel")],
  [GEN,"кого?","Это документ для … .",POOL("direktor","sotrudnik","student","uchitel","klient")],
  [GEN,"кого?","Учебник у … .",POOL("student","uchitel","sotrudnik","brat","podruga")],
  [GEN,"кого?","Я иду от … .",POOL("vrach","sotrudnik","uchitel","student","klient")]
 ];
 const BADQ={[ACC]:[NOM,DAT,INS],[DAT]:[NOM,ACC,INS],[INS]:[NOM,ACC,DAT],[PRP]:[NOM,ACC,INS],[GEN]:[NOM,DAT,PRP]};
 const WHYQ={
  [ACC]:Y("Вижу, люблю, жду — кого? Живое: форма как в родительном (студента), слова на -а — на -у (женщину).","Вижу, люблю, жду — кого? Jonli: shakli qaratqichdagidek (студента), -а bilan tugagan soʻz — -у (женщину).","Вижу, люблю, жду — кого? Living: like the genitive (студента), words in -а — -у (женщину)."),
  [DAT]:Y("Звонить, помогать, писать, давать — кому? Дательный.","Звонить, помогать, писать, давать — кому? Дательный.","Звонить, помогать, писать, давать — кому? The dative."),
  [INS]:Y("С кем? Работать кем? — творительный: с директором, учительницей.","С кем? Работать кем? — творительный: с директором, учительницей.","С кем? Работать кем? — the instrumental: с директором, учительницей."),
  [PRP]:Y("О ком? — после «о» предложный: о директоре, о студенте.","О ком? — «о» dan keyin предложный: о директоре, о студенте.","О ком? — after «о» the prepositional: о директоре, о студенте."),
  [GEN]:Y("Нет, для, у, от — родительный: кого? — директора, студента.","Нет, для, у, от — родительный: кого? — директора, студента.","Нет, для, у, от — the genitive: кого? — директора, студента.")
 };
 B.q=()=>{const x=pk(QF);const k=pk(x[3]);const f=N[k];
  const m=three(k,x[0],BADQ[x[0]]);
  return {t:"choice",q:[INQ,`(${x[1]}) ${FP(x[2],f[NOM])} (${f[NOM]})`],o:m.o,a:m.a,why:WHYQ[x[0]]};
 };
 // --- предлог → форма
 const PF=[
  [GEN,"Я иду из … .",POOL("otdel","univer","shkola","park")],
  [GEN,"Мы идём до … .",POOL("otdel","univer","park","pochta")],
  [GEN,"Нодира идёт на семинар без … .",POOL("konspekt","uchebnik")],
  [GEN,"Это документ для … .",POOL("direktor","sotrudnik","klient")],
  [GEN,"Откуда? Студент идёт с … .",POOL("seminar","rabota","pochta")],
  [GEN,"Учебник у … .",POOL("student","uchitel","sotrudnik")],
  [GEN,"Я иду от … .",POOL("vrach","uchitel","klient")],
  [DAT,"Я иду к … .",POOL("vrach","uchitel","sotrudnik","student","dver","more")],
  [DAT,"Сотрудник идёт к … .",POOL("direktor","uchitel","klient")],
  [INS,"(с кем?) Я иду с … .",POOL("kollega","uchitel","student","zhenshchina","sotrudnik")],
  [INS,"Где? Лампа над … .",POOL("stol","okno","dver")],
  [INS,"Где? Кошка под … .",POOL("stol","okno")],
  [INS,"Где? Машина перед … .",POOL("otdel","univer","shkola")],
  [INS,"Где? Парк за … .",POOL("shkola","univer")],
  [PRP,"Мы говорим о … .",POOL("kollega","student","uchitel","zhenshchina","zachet","otchet")],
  [PRP,"Учебник лежит на … .",POOL("stol")],
  [PRP,"Где? Нодира пишет в … .",POOL("tetrad")]
 ];
 const BADP={[ACC]:[NOM,DAT,INS],[DAT]:[NOM,ACC,PRP,INS],[INS]:[NOM,ACC,DAT],[PRP]:[NOM,ACC,DAT,INS],[GEN]:[NOM,DAT,PRP]};
 const WHYP={
  [GEN]:Y("Из, до, без, для, у, от, с (откуда?) — родительный.","Из, до, без, для, у, от, с (откуда?) — родительный.","Из, до, без, для, у, от, с (откуда?) — the genitive."),
  [DAT]:Y("К — дательный: к директору, к двери, к морю.","К — дательный: к директору, к двери, к морю.","К — the dative: к директору, к двери, к морю."),
  [INS]:Y("С (с кем?), над, под, перед, за — творительный.","С (с кем?), над, под, перед, за — творительный.","С (с кем?), над, под, перед, за — the instrumental."),
  [PRP]:Y("О и в, на (где?) — предложный: о директоре, на столе, в тетради.","О va в, на (где?) — предложный: о директоре, на столе, в тетради.","О and в, на (где?) — the prepositional: о директоре, на столе, в тетради.")
 };
 B.pr=()=>{const x=pk(PF);const k=pk(x[2]);const f=N[k];
  const m=three(k,x[0],BADP[x[0]]);
  return {t:"choice",q:[INP,`${FP(x[1],f[NOM])} (${f[NOM]})`],o:m.o,a:m.a,why:WHYP[x[0]]};
 };
 // --- в и на: куда? где?
 const WH=[
  ["Сотрудник","идёт",["otdel","seminar","rabota","pochta"]],["Студенты","идут",["seminar","univer","park","pochta"]],["Нодира","идёт",["univer","pochta","seminar","park"]],["Ахмад","идёт",["univer","park","seminar","pochta"]],["Директор","идёт",["otdel","rabota","pochta"]]
 ];
 const PREP2={otdel:"в",seminar:"на",univer:"в",park:"в",pochta:"на",rabota:"на",shkola:"в"};
 B.vp=()=>{const w=pk(WH);const k=pk(w[2]);const f=N[k];const pr=PREP2[k];
  const goes=pk([0,1]);
  const bad=f[ACC]===f[NOM]?f[GEN]:f[NOM];
  if(goes){const m=mk([f[ACC],f[PRP],bad],f[ACC]);
   return {t:"choice",q:[INW,`Куда? ${w[0]} ${w[1]} ${pr} … . (${f[NOM]})`],o:m.o,a:m.a,why:Y(`Куда? — ${pr} + винительный: ${pr} ${f[ACC]}.`,`Куда? — ${pr} + винительный: ${pr} ${f[ACC]}.`,`Куда? — ${pr} + accusative: ${pr} ${f[ACC]}.`)}}
  const m=mk([f[PRP],f[ACC],bad],f[PRP]);
  return {t:"choice",q:[INW,`Где? ${w[0]} ${pr} … . (${f[NOM]})`],o:m.o,a:m.a,why:Y(`Где? — ${pr} + предложный: ${pr} ${f[PRP]}.`,`Где? — ${pr} + предложный: ${pr} ${f[PRP]}.`,`Где? — ${pr} + prepositional: ${pr} ${f[PRP]}.`)};
 };
 // --- живое и неживое
 const AN=[
  ["student",["Я вижу … .","Мы ждём … ."]],["uchitel",["Я вижу … .","Мы ждём … ."]],["vrach",["Я вижу … .","Мы ждём … ."]],["sotrudnik",["Я вижу … ."]],["zhenshchina",["Я вижу … .","Мы ждём … ."]],
  ["stol",["Я вижу … .","Я покупаю … ."]],["uchebnik",["Я читаю … .","Я покупаю … ."]],["konspekt",["Я пишу … .","Я читаю … ."]],["otchet",["Я пишу … .","Я читаю … ."]],["dokument",["Я читаю … .","Я вижу … ."]],["okno",["Я вижу … .","Он открывает … ."]]
 ];
 B.an=()=>{const x=pk(AN);const k=x[0];const f=N[k];const fr=pk(x[1]);
  const m=three(k,ACC,[NOM,DAT,PRP,GEN]);
  const live=f[6];
  return {t:"choice",q:[INA,`${fr} (${f[NOM]})`],o:m.o,a:m.a,why:live?Y("Живое (кто?): форма как в родительном — студента, учителя; слова на -а — на -у: женщину.","Jonli (кто?): shakli qaratqichdagidek — студента, учителя; -а bilan tugagan soʻz — -у: женщину.","Living (кто?): like the genitive — студента, учителя; words in -а — -у: женщину."):Y("Неживое (что?): форма как в именительном — стол, учебник, отчёт.","Jonsiz (что?): shakli bosh kelishikdagidek — стол, учебник, отчёт.","Non-living (что?): like the nominative — стол, учебник, отчёт.")};
 };
 // --- глагол → форма (готовые пары: падеж, стимул, ключ слова)
 const VB=[
  [DAT,"Нодира звонит … . (врач)","vrach"],
  [DAT,"Преподаватель даёт учебник … . (студент)","student"],
  [DAT,"Реза звонит … . (клиент)","klient"],
  [DAT,"Сотрудник пишет … . (директор)","direktor"],
  [DAT,"Ахмад помогает … . (сотрудник)","sotrudnik"],
  [INS,"Реза работает с … . (документ)","dokument"],
  [INS,"Кейт работает … . (учительница)","uchitelnitsa"],
  [INS,"Директор говорит с … . (сотрудник)","sotrudnik"],
  [PRP,"Мы думаем об … . (отчёт)","otchet"],
  [PRP,"Ахмад думает о … . (зачёт)","zachet"],
  [PRP,"Мы говорим о … . (семинар)","seminar"],
  [ACC,"Мы ждём … . (учитель)","uchitel"],
  [ACC,"Я вижу … . (женщина)","zhenshchina"],
  [ACC,"Нодира читает … . (учебник)","uchebnik"],
  [GEN,"В тетради нет … . (конспект)","konspekt"],
  [GEN,"В отделе нет … . (директор)","direktor"]
 ];
 const WHYV={[DAT]:Y("Звонить, помогать, писать, давать — кому? Дательный.","Звонить, помогать, писать, давать — кому? Дательный.","Звонить, помогать, писать, давать — кому? The dative."),[INS]:Y("Работать с, говорить с, работать кем — творительный.","Работать с, говорить с, работать кем — творительный.","Работать с, говорить с, работать кем — the instrumental."),[PRP]:Y("Думать, говорить о (об) — предложный.","Думать, говорить о (об) — предложный.","Думать, говорить о (об) — the prepositional."),[ACC]:Y("Любить, видеть, ждать, читать — кого? что? Живое: студента, учителя; неживое: учебник.","Любить, видеть, ждать, читать — кого? что? Jonli: студента, учителя; jonsiz: учебник.","Любить, видеть, ждать, читать — кого? что? Living: студента, учителя; non-living: учебник."),[GEN]:Y("«Нет» — родительный: нет конспекта, нет директора.","«Нет» — родительный: нет конспекта, нет директора.","«Нет» — the genitive: нет конспекта, нет директора.")};
 const BADV={[DAT]:[NOM,ACC,PRP],[INS]:[NOM,ACC,DAT],[PRP]:[NOM,ACC,DAT],[ACC]:[NOM,DAT,PRP,GEN],[GEN]:[NOM,DAT,PRP]};
 B.vb=()=>{const x=pk(VB);const m=three(x[2],x[0],BADV[x[0]]);
  return {t:"choice",q:[INV,x[1]],o:m.o,a:m.a,why:WHYV[x[0]]};
 };
 // --- вопрос к слову
 const KQ=[
  ["Нодира пишет конспект. (конспект)","что?",["кого?","что?","кому?"]],
  ["Нодира пишет письмо подруге. (подруге)","кому?",["кого?","кому?","с кем?"]],
  ["Мы говорим о враче. (о враче)","о ком?",["кому?","о ком?","кого?"]],
  ["Я жду учителя. (учителя)","кого?",["кому?","кого?","кем?"]],
  ["Кейт работает учительницей. (учительницей)","кем?",["кого?","кем?","кому?"]],
  ["Нодира идёт с подругой. (с подругой)","с кем?",["кому?","кого?","с кем?"]],
  ["В тетради нет конспекта. (конспекта)","чего?",["чему?","чего?","чем?"]],
  ["Ахмад думает о зачёте. (о зачёте)","о чём?",["о чём?","чему?","чего?"]],
  ["Реза работает с документом. (с документом)","с чем?",["с чем?","чему?","чего?"]],
  ["Сотрудник идёт к директору. (к директору)","к кому?",["к кому?","кого?","с кем?"]],
  ["Студент звонит врачу. (врачу)","кому?",["кого?","кому?","о ком?"]],
  ["Это документ для сотрудника. (для сотрудника)","для кого?",["с кем?","о ком?","для кого?"]],
  ["Преподаватель даёт студентам задание. (студентам)","кому?",["кому?","кого?","кем?"]],
  ["Учебник лежит на столе. (на столе)","где?",["куда?","где?","откуда?"]],
  ["Сотрудник идёт в отдел. (в отдел)","куда?",["где?","куда?","откуда?"]],
  ["Сотрудник идёт из отдела. (из отдела)","откуда?",["куда?","где?","откуда?"]]
 ];
 B.qq=()=>{const x=pk(KQ);const m=mk(x[2],x[1]);
  return {t:"choice",q:[INK,x[0]],o:m.o,a:m.a,why:Y(`Вопрос: ${x[1]}`,`Savol: ${x[1]}`,`The question: ${x[1]}`)};
 };
 // --- окончание: корень общий у всех форм слова, в вариантах — только окончания
 const stemOf=f=>{const s=f.slice(0,6).filter(Boolean);let p=s[0];s.forEach(x=>{while(x.indexOf(p)!==0)p=p.slice(0,-1)});return p};
 const OKQ=[
  [ACC,"кого?","Я вижу … .",POOL("student","uchitel","sotrudnik","vrach","zhenshchina")],
  [GEN,"кого?","В отделе нет … .",POOL("direktor","sotrudnik","student","zhenshchina","uchitel")],
  [GEN,"чего?","В комнате нет … .",POOL("okno","stol","tetrad","dver","nedelya")],
  [DAT,"кому?","Я звоню … .",POOL("vrach","sotrudnik","uchitel","student","zhenshchina")],
  [DAT,"к чему?","Нодира идёт к … .",POOL("dver","okno","more","stol")],
  [INS,"с кем?","Я иду с … .",POOL("kollega","uchitel","student","zhenshchina","sotrudnik")],
  [INS,"чем?","Лампа над … .",POOL("stol","okno","dver")],
  [PRP,"о ком?","Мы говорим о … .",POOL("vrach","uchitel","student","zhenshchina","sotrudnik")],
  [PRP,"о чём?","Мы говорим о … .",POOL("tetrad","nedelya","more","okno","zachet","otchet")],
  [PRP,"где?","Нодира пишет в … .",POOL("tetrad")]
 ];
 B.ok=()=>{const x=pk(OKQ);const k=pk(x[3]);const f=N[k];const st=stemOf(f);
  const en=i=>"-"+f[i].slice(st.length);
  const r=en(x[0]);const c=[];[NOM,ACC,GEN,DAT,INS,PRP].forEach(i=>{if(i===NOM)return;const e=en(i);if(e!=="-"&&e!==r&&c.indexOf(e)<0)c.push(e)});
  const m=mk([r,...sh(c).slice(0,2)],r);
  return {t:"choice",q:[INE,`(${x[1]}) ${FP(x[2],f[NOM]).replace("…",st+"…")} (${f[NOM]})`],o:m.o,a:m.a,why:Y(`${f[NOM]} → ${f[x[0]]}: окончание ${r}.`,`${f[NOM]} → ${f[x[0]]}: oxiri ${r}.`,`${f[NOM]} → ${f[x[0]]}: the ending ${r}.`)};
 };
 // --- множественное число: только формы таблицы урока
 const PLQ=[
  [1,"чего?","В отделе нет … .",POOL("student","zhenshchina")],
  [1,"чего?","В комнате нет … .",POOL("tetrad")],
  [2,"кому?","Я звоню … .",POOL("student","zhenshchina")],
  [2,"кому?","Преподаватель даёт тетради … .",POOL("student")],
  [3,"с кем?","Нодира идёт с … .",POOL("zhenshchina","student")],
  [3,"с кем?","Он работает со … .",POOL("student")],
  [4,"о ком?","Мы говорим о … .",POOL("student","zhenshchina")],
  [4,"в чём?","Мы пишем в … .",POOL("tetrad")]
 ];
 B.pl=()=>{const x=pk(PLQ);const k=pk(x[3]);const f=N[k];
  const r=f[PL+x[0]];const sg=f[[0,GEN,DAT,INS,PRP][x[0]]];
  const others=sh([1,2,3,4].filter(i=>i!==x[0]).map(i=>f[PL+i]).filter(s=>s!==r));
  const c=[others[0]];if(sg&&sg!==r&&sg!==f[PL]&&c.indexOf(sg)<0)c.push(sg);else c.push(others[1]);
  const m=mk([r,...c.filter(Boolean)],r);
  return {t:"choice",q:[INL,`(${x[1]}) ${FP(x[2],f[NOM])} (${f[PL]} — мн. ч.)`],o:m.o,a:m.a,why:Y(`${f[PL]} → ${r}: множественное число, ${x[1]}`,`${f[PL]} → ${r}: koʻplik, ${x[1]}`,`${f[PL]} → ${r}: the plural, ${x[1]}`)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Нодира","пишет","конспект","в","тетради"],["Нодира пишет конспект в тетради"]],
  [["Преподаватель","даёт","студентам","задание"],["Преподаватель даёт студентам задание","Преподаватель даёт задание студентам"]],
  [["Сотрудник","звонит","директору"],["Сотрудник звонит директору"]],
  [["Реза","работает","с","документом"],["Реза работает с документом"]],
  [["Нодира","идёт","на","семинар"],["Нодира идёт на семинар"]],
  [["Ахмад","думает","о","зачёте"],["Ахмад думает о зачёте"]],
  [["Сотрудник","идёт","из","отдела"],["Сотрудник идёт из отдела"]],
  [["Это","документ","для","директора"],["Это документ для директора"]],
  [["Учебник","лежит","на","столе"],["Учебник лежит на столе"]],
  [["Лампа","над","окном"],["Лампа над окном"]],
  [["Нодира","даёт","тетрадь","Ахмаду"],["Нодира даёт тетрадь Ахмаду","Нодира даёт Ахмаду тетрадь"]],
  [["Мы","идём","к","врачу"],["Мы идём к врачу"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глагол + кому? кого? куда? с кем? Слова после предлога — в нужном падеже.","Kim? + fe'l + кому? кого? куда? с кем? Predlogdan keyingi soʻz — kerakli kelishikda.","Who? + a verb + кому? кого? куда? с кем? A word after a preposition is in the right case.")};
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
const STRS=["склоня'ться","оконча'ние","семина'р","конспе'кт","уче'бник","докуме'нт","отде'л","сотру'дник","дире'ктор","преподава'тель","же'нщина","неде'ля","тетра'дь","студе'нт","учи'тель","университе'т","табли'ца","вопро'с","паде'ж"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(731);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["q","Вопрос → форма","Savol → shakl","Question → form"],["pr","Предлог → форма","Predlog → shakl","Preposition → form"],["vp","В и на: куда? где?","В va на: qayerga? qayerda?","В and на: where to? where?"],["an","Живое и неживое","Jonli va jonsiz","Living and non-living"],["vb","Глагол → форма","Fe'l → shakl","Verb → form"],["ok","Окончание","Oxiri (qoʻshimcha)","Ending"],["pl","Множественное число","Koʻplik","Plural"],["qq","Вопрос к слову","Soʻzga savol","Question to the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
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
 addN("q",16,()=>BT_.q());
 addN("pr",14,()=>BT_.pr());
 addN("vp",12,()=>BT_.vp());
 addN("an",10,()=>BT_.an());
 addN("vb",14,()=>BT_.vb());
 addN("ok",14,()=>BT_.ok());
 addN("pl",10,()=>BT_.pl());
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
 [()=>B.q(),()=>B.q(),()=>B.q(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.vp(),()=>B.an(),()=>B.vb(),()=>B.qq(),()=>B.ok(),()=>B.ok(),()=>B.pl(),()=>B.pl(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира — студентка.",0,"В тексте: «Нодира — студентка университета».","Matnda: «Нодира — студентка университета».","In the text: «Нодира — студентка университета».");
 tf("Семинар в среду.",1,"В тексте: «В понедельник у неё семинар».","Matnda: «В понедельник у неё семинар».","In the text: «В понедельник у неё семинар».");
 tf("Нодира пишет конспект в учебнике.",1,"В тексте: «Нодира пишет конспект в тетради…».","Matnda: «Нодира пишет конспект в тетради…».","In the text: «Нодира пишет конспект в тетради…».");
 tf("Во вторник Ахмад звонит Нодире.",0,"В тексте: «Во вторник вечером Ахмад звонит Нодире».","Matnda: «Во вторник вечером Ахмад звонит Нодире».","In the text: «Во вторник вечером Ахмад звонит Нодире».");
 tf("Ахмад идёт в кафе с подругой.",1,"В тексте: «Ахмад идёт в кафе с друзьями».","Matnda: «Ахмад идёт в кафе с друзьями».","In the text: «Ахмад идёт в кафе с друзьями».");
 tf("Тетрадь лежит на столе.",0,"В тексте: «… а тетрадь лежит на столе».","Matnda: «… а тетрадь лежит на столе».","In the text: «… а тетрадь лежит на столе».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто даёт студентам задание?",["Директор.","Преподаватель.","Сотрудник."],1,"В тексте: «Преподаватель даёт студентам задание и учебник».","Matnda: «Преподаватель даёт студентам задание и учебник».","In the text: «Преподаватель даёт студентам задание и учебник».");
 c("Когда зачёт?",["В понедельник.","Во вторник.","В среду."],2,"В тексте: «Зачёт в среду».","Matnda: «Зачёт в среду».","In the text: «Зачёт в среду».");
 c("О чём думает Ахмад?",["О зачёте.","О семинаре.","О кафе."],0,"В тексте: «Ахмад читает учебник и думает о зачёте».","Matnda: «Ахмад читает учебник и думает о зачёте».","In the text: «Ахмад читает учебник и думает о зачёте».");
 c("Где Нодира пишет конспект?",["В учебнике.","В тетради.","В кафе."],1,"В тексте: «Нодира пишет конспект в тетради».","Matnda: «Нодира пишет конспект в тетради».","In the text: «Нодира пишет конспект в тетради».");
 c("Кому Ахмад звонит во вторник?",["Друзьям.","Подруге.","Нодире."],2,"В тексте: «Ахмад звонит Нодире».","Matnda: «Ахмад звонит Нодире».","In the text: «Ахмад звонит Нодире».");
 c("О чём спрашивает Ахмад?",["О тетради.","О конспекте.","О зачёте."],1,"В тексте: «Ахмад … спрашивает о конспекте».","Matnda: «Ахмад … спрашивает о конспекте».","In the text: «Ахмад … спрашивает о конспекте».");
 c("Кому Нодира даёт тетрадь?",["Ахмаду.","Подруге.","Друзьям."],0,"В тексте: «Нодира даёт тетрадь Ахмаду».","Matnda: «Нодира даёт тетрадь Ахмаду».","In the text: «Нодира даёт тетрадь Ахмаду».");
 c("С кем Нодира идёт домой?",["С Ахмадом.","С друзьями.","С подругой."],2,"В тексте: «Нодира идёт домой с подругой».","Matnda: «Нодира идёт домой с подругой».","In the text: «Нодира идёт домой с подругой».");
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

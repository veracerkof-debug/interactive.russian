/* Генераторы урока B1-1.3 «Множественное число: друзья, дети, люди, имена» (модуль B1-1 «Падежи: система»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих; формы множественного числа — из таблиц теории (друзья, дети, люди, братья, сёстры, соседи, родители, сотрудники, родственники, знакомые, имена, города, глаза, уши).
   Правило: в каждом задании ровно один верный ответ. Падеж определяет стимул: вопрос в скобках («кому?», «с кем?»), предлог («от», «к», «о», «без») или глагол («звонить», «навещать», «мешать»). Неверные варианты — формы того же слова в других падежах; строки, совпадающие с верной формой, из вариантов убираются. Живое и неживое в винительном различаются: друзей, но города. Все слова-подсказки в скобках — именительный падеж (множественное число) или единственное число для режима «Один → много».
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты), Алишер 12 (Самарканд; школьник), Кейт 24 и Реза 34 (Ташкент; на «вы»), мама, родители. Дети — дом, школа, друзья; на работу ходят только взрослые. Новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INQ=IN("Вы'берите сло'во. Смотри'те на вопро'с.","Soʻzni tanlang. Savolga qarang.","Choose the word. Look at the question.");
const INP=IN("Вы'берите сло'во. Смотри'те на предло'г.","Soʻzni tanlang. Predlogga qarang.","Choose the word. Look at the preposition.");
const INV=IN("Вы'берите сло'во. Смотри'те на глаго'л.","Soʻzni tanlang. Fe'lga qarang.","Choose the word. Look at the verb.");
const INA=IN("Вы'берите сло'во. Жи'вое и'ли нежи'вое?","Soʻzni tanlang. Jonli yoki jonsiz?","Choose the word. Living or non-living?");
const INL=IN("Вы'берите сло'во. Оди'н — мно'го.","Soʻzni tanlang. Bitta — koʻp.","Choose the word. One — many.");
const INK=IN("Вы'берите вопро'с к сло'ву.","Soʻzga savolni tanlang.","Choose the question to the word.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы множественного числа: [именительный, родительный, дательный, творительный, предложный], живое, единственное число
const N={
 drug:{f:["друзья","друзей","друзьям","друзьями","друзьях"],live:1,sg:"друг"},
 deti:{f:["дети","детей","детям","детьми","детях"],live:1,sg:"ребёнок"},
 lyudi:{f:["люди","людей","людям","людьми","людях"],live:1,sg:"человек"},
 brat:{f:["братья","братьев","братьям","братьями","братьях"],live:1,sg:"брат"},
 sestra:{f:["сёстры","сестёр","сёстрам","сёстрами","сёстрах"],live:1,sg:"сестра"},
 sosed:{f:["соседи","соседей","соседям","соседями","соседях"],live:1,sg:"сосед"},
 roditeli:{f:["родители","родителей","родителям","родителями","родителях"],live:1,sg:""},
 sotrudnik:{f:["сотрудники","сотрудников","сотрудникам","сотрудниками","сотрудниках"],live:1,sg:"сотрудник"},
 rodstv:{f:["родственники","родственников","родственникам","родственниками","родственниках"],live:1,sg:"родственник"},
 znakomye:{f:["знакомые","знакомых","знакомым","знакомыми","знакомых"],live:1,sg:"знакомый"},
 imya:{f:["имена","имён","именам","именами","именах"],live:0,sg:"имя"},
 gorod:{f:["города","городов","городам","городами","городах"],live:0,sg:"город"},
 glaz:{f:["глаза","глаз","глазам","глазами","глазах"],live:0,sg:"глаз"},
 ukho:{f:["уши","ушей","ушам","ушами","ушах"],live:0,sg:"ухо"}
};
const NOM=0,GEN=1,DAT=2,INS=3,PRP=4,ACC=5;
// форма предлога по первой букве следующего слова: о/об, с/со, в/во, к/ко
const PF_=(p,w)=>{const x=w.toLowerCase();if(p==="о")return /^[аиоуэ]/.test(x)?"об":"о";if(p==="с")return /^(?:[сзшжв]|мн)[^аеёиоуыэюя]/.test(x)?"со":"с";if(p==="в")return /^(?:[вф]|мн)[^аеёиоуыэюя]/.test(x)?"во":"в";if(p==="к")return /^(?:мн|вс|вз)/.test(x)?"ко":"к";return p};
const PV=(fr,ans)=>fr.replace(/(^|\s)(о|с|в|к)( … )/g,(m,a,p,r)=>a+PF_(p,ans)+r);
const fm=(k,c)=>{const n=N[k];return n.f[c===ACC?(n.live?GEN:NOM):c]};
const ALLC=[NOM,GEN,DAT,INS,PRP];
const POOL=(...a)=>a;
// вопросительные слова по падежу и одушевлённости
const QW=(c,live)=>({[NOM]:live?"кто?":"что?",[GEN]:live?"кого?":"чего?",[DAT]:live?"кому?":"чему?",[INS]:live?"кем?":"чем?",[PRP]:live?"о ком?":"о чём?",[ACC]:live?"кого?":"что?"})[c];
const QWP=(c,live,pre)=>pre?({[INS]:live?"с кем?":"с чем?",[PRP]:live?"о ком?":"о чём?"})[c]||QW(c,live):QW(c,live);
const NOMS=k=>N[k].f[NOM];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // три варианта: верная форма и две неверные из списка падежей bad (без совпадающих строк)
 const three=(k,ok,bad)=>{const r=fm(k,ok);const c=[];bad.forEach(i=>{const x=fm(k,i);if(x!==r&&c.indexOf(x)<0)c.push(x)});return mk([r,...sh(c).slice(0,2)],r)};
 const B={};
 // кому «что» — полный набор: [падеж, пометка с предлогом (для вопроса), рамка, пул слов]
 const FR=[
  [ACC,0,"Я вижу … .",POOL("drug","deti","lyudi","brat","sestra","sosed","roditeli","sotrudnik","rodstv","znakomye")],
  [ACC,0,"Я люблю … .",POOL("drug","deti","brat","sestra","roditeli")],
  [ACC,0,"Мы ждём … .",POOL("drug","roditeli","rodstv","znakomye","deti")],
  [ACC,0,"Мы приглашаем … .",POOL("drug","rodstv","sosed","znakomye","deti")],
  [ACC,0,"Нодира навещает … .",POOL("rodstv","znakomye","drug","sosed")],
  [DAT,0,"Я звоню … .",POOL("drug","rodstv","roditeli","znakomye","sosed","sotrudnik","brat","sestra","deti")],
  [DAT,0,"Я помогаю … .",POOL("drug","roditeli","sosed","deti","brat","sestra","lyudi")],
  [DAT,0,"Мы пишем письма … .",POOL("drug","rodstv","roditeli","znakomye")],
  [DAT,0,"Я верю … .",POOL("drug","lyudi","roditeli","brat","sestra")],
  [DAT,0,"Шум мешает … .",POOL("sosed","deti","lyudi","sotrudnik")],
  [DAT,0,"Мама читает … .",POOL("deti")],
  [INS,1,"Я иду с … .",POOL("drug","roditeli","deti","brat","sestra","sosed","znakomye","rodstv","sotrudnik")],
  [INS,1,"Мы гуляем с … .",POOL("drug","roditeli","deti","brat","sestra","znakomye")],
  [INS,1,"Я работаю с … .",POOL("sotrudnik","lyudi","deti")],
  [INS,1,"Мы знакомимся с … .",POOL("sosed","sotrudnik","znakomye","lyudi")],
  [INS,1,"Алишер прощается с … .",POOL("drug","roditeli","sosed","rodstv")],
  [PRP,1,"Мы говорим о … .",POOL("drug","deti","lyudi","brat","sestra","sosed","roditeli","sotrudnik","rodstv","znakomye","gorod")],
  [PRP,1,"Я думаю о … .",POOL("drug","roditeli","deti","brat","sestra","rodstv","sosed")],
  [PRP,1,"Дети заботятся о … .",POOL("roditeli")],
  [PRP,1,"Мама заботится о … .",POOL("deti")],
  [PRP,1,"Он рассказывает о … .",POOL("drug","lyudi","brat","sestra","sosed","rodstv","gorod")],
  [PRP,1,"Мы говорим об … .",POOL("imya")],
  [GEN,0,"У меня нет … .",POOL("brat","sestra","deti","rodstv")],
  [GEN,0,"В городе много … .",POOL("lyudi","deti")],
  [GEN,0,"Это письмо от … .",POOL("drug","roditeli","rodstv","znakomye","sotrudnik")],
  [GEN,0,"Это подарок для … .",POOL("deti","roditeli","drug","sosed","rodstv","sotrudnik")],
  [GEN,0,"Мы живём без … .",POOL("roditeli","rodstv")],
  [GEN,0,"В Узбекистане много … .",POOL("gorod")],
  [GEN,0,"В письме нет … .",POOL("imya")],
  [GEN,0,"В письме много … .",POOL("imya")],
  [ACC,0,"Мы знаем … .",POOL("imya","gorod")],
  [ACC,0,"Он открывает … .",POOL("glaz")],
  [ACC,0,"Мы любим … .",POOL("gorod")],
  [NOM,0,"У меня болят … .",POOL("glaz","ukho")]
 ];
 const BADQ={[ACC]:[NOM,DAT,INS],[DAT]:[NOM,GEN,INS],[INS]:[NOM,GEN,DAT],[PRP]:[NOM,GEN,DAT],[GEN]:[NOM,DAT,INS],[NOM]:[GEN,DAT,INS]};
 const WHYQ={
  [ACC]:Y("Вижу, люблю, жду, приглашаю, навещаю — кого? Живое: как в родительном (друзей, детей). Неживое — что? — как в именительном (города, имена).","Вижу, люблю, жду, приглашаю, навещаю — кого? Jonli: qaratqichdagidek (друзей, детей). Jonsiz — что? — bosh kelishikdagidek (города, имена).","Вижу, люблю, жду, приглашаю, навещаю — кого? Living: like the genitive (друзей, детей). Non-living — что? — like the nominative (города, имена)."),
  [DAT]:Y("Звонить, помогать, писать, верить, мешать, читать — кому? Дательный: -ам / -ям.","Звонить, помогать, писать, верить, мешать, читать — кому? Дательный: -ам / -ям.","Звонить, помогать, писать, верить, мешать, читать — кому? The dative: -ам / -ям."),
  [INS]:Y("С кем? — после «с» творительный: -ами / -ями (с друзьями, с детьми, с людьми).","С кем? — «с» dan keyin творительный: -ами / -ями (с друзьями, с детьми, с людьми).","С кем? — after «с» the instrumental: -ами / -ями (с друзьями, с детьми, с людьми)."),
  [PRP]:Y("О ком? О чём? — после «о» предложный: -ах / -ях (о друзьях, о детях). Перед гласной — «об».","О ком? О чём? — «о» dan keyin предложный: -ах / -ях (о друзьях, о детях). Unlidan oldin — «об».","О ком? О чём? — after «о» the prepositional: -ах / -ях (о друзьях, о детях). Before a vowel — «об»."),
  [GEN]:Y("Нет, много, от, для, без — родительный: кого? чего? — друзей, детей, людей, городов, имён.","Нет, много, от, для, без — родительный: кого? чего? — друзей, детей, людей, городов, имён.","Нет, много, от, для, без — the genitive: кого? чего? — друзей, детей, людей, городов, имён."),
  [NOM]:Y("Болят — что? Именительный: глаза, уши.","Болят — что? Именительный: глаза, уши.","Болят — что? The nominative: глаза, уши.")
 };
 B.q=()=>{const x=pk(FR);const k=pk(x[3]);const n=N[k];
  const m=three(k,x[0],BADQ[x[0]]);
  const qw=x[1]?QWP(x[0],n.live,1):QW(x[0],n.live);
  return {t:"choice",q:[INQ,`(${qw}) ${PV(x[2],fm(k,x[0]))} (${NOMS(k)})`],o:m.o,a:m.a,why:WHYQ[x[0]]};
 };
 // --- предлог → форма (без вопроса в скобках)
 const PF=[
  [GEN,"Это письмо от … .",POOL("drug","roditeli","rodstv","znakomye","sotrudnik")],
  [GEN,"Это подарок для … .",POOL("deti","roditeli","drug","sosed","rodstv","sotrudnik")],
  [GEN,"Мы живём без … .",POOL("roditeli","rodstv")],
  [GEN,"Книга лежит у … .",POOL("drug","roditeli","sosed")],
  [DAT,"Мы идём к … .",POOL("rodstv","drug","roditeli","znakomye","sosed")],
  [DAT,"Мы гуляем по … .",POOL("gorod")],
  [INS,"Я иду с … .",POOL("drug","roditeli","deti","brat","sestra","sosed","znakomye","rodstv")],
  [INS,"Мы гуляем с … .",POOL("drug","roditeli","deti","brat","sestra")],
  [PRP,"Мы говорим о … .",POOL("drug","deti","lyudi","brat","sestra","sosed","roditeli","rodstv","znakomye","gorod")],
  [PRP,"Они живут в … .",POOL("gorod")],
  [PRP,"Мы говорим об … .",POOL("imya")]
 ];
 const BADP={[DAT]:[NOM,GEN,INS],[INS]:[NOM,GEN,DAT],[PRP]:[NOM,GEN,DAT],[GEN]:[NOM,DAT,INS]};
 const WHYP={
  [GEN]:Y("От, для, без, у — родительный: -ей / -ов / нулевое окончание (друзей, родителей, городов).","От, для, без, у — родительный: -ей / -ов / nol qoʻshimcha (друзей, родителей, городов).","От, для, без, у — the genitive: -ей / -ов / no ending (друзей, родителей, городов)."),
  [DAT]:Y("К и по — дательный: -ам / -ям (к родственникам, по городам).","К va по — дательный: -ам / -ям (к родственникам, по городам).","К and по — the dative: -ам / -ям (к родственникам, по городам)."),
  [INS]:Y("С (с кем?) — творительный: -ами / -ями (с друзьями, с детьми).","С (с кем?) — творительный: -ами / -ями (с друзьями, с детьми).","С (с кем?) — the instrumental: -ами / -ями (с друзьями, с детьми)."),
  [PRP]:Y("О, в (где?) — предложный: -ах / -ях (о друзьях, в городах). Перед гласной — «об».","О, в (где?) — предложный: -ах / -ях (о друзьях, в городах). Unlidan oldin — «об».","О, в (where?) — the prepositional: -ах / -ях (о друзьях, в городах). Before a vowel — «об».")
 };
 B.pr=()=>{const x=pk(PF);const k=pk(x[2]);
  const m=three(k,x[0],BADP[x[0]]);
  return {t:"choice",q:[INP,`${PV(x[1],fm(k,x[0]))} (${NOMS(k)})`],o:m.o,a:m.a,why:WHYP[x[0]]};
 };
 // --- живое и неживое (винительный)
 const AN=[
  ["drug",["Я вижу … .","Я люблю … .","Я жду … ."]],["deti",["Я вижу … .","Я люблю … .","Я жду … ."]],["lyudi",["Я вижу … ."]],["sosed",["Я вижу … .","Мы знаем … ."]],["roditeli",["Я жду … .","Я люблю … ."]],["brat",["Я вижу … .","Я люблю … ."]],["rodstv",["Я жду … .","Мы приглашаем … ."]],["znakomye",["Я вижу … .","Мы приглашаем … ."]],
  ["gorod",["Я вижу … .","Мы знаем … .","Мы любим … ."]],["imya",["Мы знаем … ."]],["glaz",["Он открывает … ."]]
 ];
 B.an=()=>{const x=pk(AN);const k=x[0];const n=N[k];const fr=pk(x[1]);
  const m=three(k,ACC,[NOM,DAT,INS]);
  return {t:"choice",q:[INA,`${fr} (${NOMS(k)})`],o:m.o,a:m.a,why:n.live?Y("Живое (кто?): как в родительном — друзей, детей, людей, соседей.","Jonli (кто?): qaratqichdagidek — друзей, детей, людей, соседей.","Living (кто?): like the genitive — друзей, детей, людей, соседей."):Y("Неживое (что?): как в именительном — города, имена, глаза.","Jonsiz (что?): bosh kelishikdagidek — города, имена, глаза.","Non-living (что?): like the nominative — города, имена, глаза.")};
 };
 // --- один → много (именительный множественного)
 const PL=[
  ["drug","Это мои … ."],["brat","Это мои … ."],["sestra","Это мои … ."],["sosed","Это мои … ."],["znakomye","Это мои … ."],["sotrudnik","Это мои … ."],["rodstv","Это мои … ."],["deti","Это мои … ."],
  ["lyudi","Здесь живут … ."],["imya","Это красивые … ."],["gorod","Это красивые … ."],["glaz","Это красивые … ."],["ukho","У меня болят … ."]
 ];
 B.pl=()=>{const x=pk(PL);const k=x[0];const n=N[k];
  const m=three(k,NOM,[GEN,DAT,INS]);
  return {t:"choice",q:[INL,`${x[1]} (${n.sg})`],o:m.o,a:m.a,why:Y(`Один — много: ${n.sg} — ${n.f[NOM]}. Слово в именительном падеже множественного числа.`,`Bitta — koʻp: ${n.sg} — ${n.f[NOM]}. Soʻz koʻplikdagi bosh kelishikda.`,`One — many: ${n.sg} — ${n.f[NOM]}. The word is in the nominative plural.`)};
 };
 // --- глагол → форма
 const VB=[
  ["Мама заботится о … .","deti",PRP,"p"],["Дети заботятся о … .","roditeli",PRP,"p"],["Нодира навещает … .","rodstv",ACC,"a"],["Мы навещаем … .","znakomye",ACC,"a"],
  ["Шум мешает … .","sosed",DAT,"d"],["Алишер прощается с … .","drug",INS,"i"],["Я верю … .","lyudi",DAT,"d"],["Я знакомлюсь с … .","sotrudnik",INS,"i"],
  ["Я звоню … .","drug",DAT,"d"],["Мы помогаем … .","brat",DAT,"d"],["Он рассказывает о … .","gorod",PRP,"p"],["Мы приглашаем … .","drug",ACC,"a"],["Мы работаем с … .","sotrudnik",INS,"i"],["Я пишу письма … .","rodstv",DAT,"d"]
 ];
 const BADV={d:[NOM,GEN,INS],a:[NOM,DAT,INS],i:[NOM,GEN,DAT],p:[NOM,GEN,DAT]};
 const WHYV={d:Y("Звонить, помогать, верить, мешать, писать — кому? Дательный.","Звонить, помогать, верить, мешать, писать — кому? Дательный.","Звонить, помогать, верить, мешать, писать — кому? The dative."),a:Y("Навещать, приглашать — кого? Живое: как в родительном.","Навещать, приглашать — кого? Jonli: qaratqichdagidek.","Навещать, приглашать — кого? Living: like the genitive."),i:Y("Прощаться с, знакомиться с, работать с — с кем? Творительный.","Прощаться с, знакомиться с, работать с — с кем? Творительный.","Прощаться с, знакомиться с, работать с — с кем? The instrumental."),p:Y("Заботиться о, рассказывать о — о ком? о чём? Предложный.","Заботиться о, рассказывать о — о ком? о чём? Предложный.","Заботиться о, рассказывать о — о ком? о чём? The prepositional.")};
 B.vb=()=>{const x=pk(VB);const k=x[1];const m=three(k,x[2],BADV[x[3]]);
  return {t:"choice",q:[INV,`${PV(x[0],fm(k,x[2]))} (${NOMS(k)})`],o:m.o,a:m.a,why:WHYV[x[3]]};
 };
 // --- вопрос к слову
 const KQ=[
  ["Нодира звонит родственникам. (родственникам)","кому?",["кого?","кому?","с кем?"]],
  ["Мы говорим о соседях. (о соседях)","о ком?",["кому?","о ком?","кого?"]],
  ["Я жду друзей. (друзей)","кого?",["кому?","кого?","кем?"]],
  ["Алишер идёт с друзьями. (с друзьями)","с кем?",["кому?","кого?","с кем?"]],
  ["У меня нет братьев. (братьев)","кого?",["кому?","кого?","с кем?"]],
  ["Мама помогает детям. (детям)","кому?",["кому?","кого?","о ком?"]],
  ["Это письмо от родителей. (от родителей)","от кого?",["от кого?","кому?","с кем?"]],
  ["Мы говорим об именах. (об именах)","о чём?",["о чём?","чему?","чего?"]],
  ["В Узбекистане много городов. (городов)","чего?",["чего?","чему?","чем?"]],
  ["Мы любим города. (города)","что?",["что?","чего?","чему?"]],
  ["Он идёт с детьми. (с детьми)","с кем?",["с кем?","кому?","кого?"]],
  ["Мы пишем родителям. (родителям)","кому?",["кого?","кому?","о ком?"]],
  ["Это подарок для детей. (для детей)","для кого?",["для кого?","кому?","с кем?"]],
  ["Мы навещаем родственников. (родственников)","кого?",["кому?","с кем?","кого?"]],
  ["Реза работает с людьми. (с людьми)","с кем?",["кого?","с кем?","кому?"]]
 ];
 B.qq=()=>{const x=pk(KQ);const m=mk(x[2],x[1]);
  return {t:"choice",q:[INK,x[0]],o:m.o,a:m.a,why:Y(`Вопрос: ${x[1]}`,`Savol: ${x[1]}`,`The question: ${x[1]}`)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Нодира","звонит","друзьям"],["Нодира звонит друзьям"]],
  [["Алишер","идёт","с","друзьями"],["Алишер идёт с друзьями"]],
  [["Мы","говорим","о","родителях"],["Мы говорим о родителях"]],
  [["Ахмад","помогает","соседям"],["Ахмад помогает соседям"]],
  [["Мама","заботится","о","детях"],["Мама заботится о детях"]],
  [["Реза","работает","с","людьми"],["Реза работает с людьми"]],
  [["Нодира","приглашает","родственников"],["Нодира приглашает родственников"]],
  [["Кейт","пишет","письмо","родителям"],["Кейт пишет письмо родителям"]],
  [["Гости","говорят","о","городах"],["Гости говорят о городах"]],
  [["Дети","заботятся","о","родителях"],["Дети заботятся о родителях"]],
  [["Нодира","навещает","знакомых"],["Нодира навещает знакомых"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глагол + кому? кого? с кем? о ком? Слова после предлога — в нужном падеже.","Kim? + fe'l + кому? кого? с кем? о ком? Predlogdan keyingi soʻz — kerakli kelishikda.","Who? + a verb + кому? кого? с кем? о ком? A word after a preposition is in the right case.")};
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
const STRS=["друзья'","друзе'й","де'ти","дете'й","люде'й","бра'тья","бра'тьев","сосе'ди","сосе'дей","роди'тели","роди'телей","сотру'дники","ро'дственники","знако'мые","имена'","городо'в","уше'й","навеща'ть","собира'ться","забо'титься","приглаше'ние","фами'лия","гру'ппа"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(947);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pl","Один → много","Bitta → koʻp","One → many"],["q","Вопрос → форма","Savol → shakl","Question → form"],["pr","Предлог → форма","Predlog → shakl","Preposition → form"],["an","Живое и неживое","Jonli va jonsiz","Living and non-living"],["vb","Глагол → форма","Fe'l → shakl","Verb → form"],["qq","Вопрос к слову","Soʻzga savol","Question to the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pl",12,()=>BT_.pl());
 addN("q",16,()=>BT_.q());
 addN("pr",14,()=>BT_.pr());
 addN("an",12,()=>BT_.an());
 addN("vb",14,()=>BT_.vb());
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
 [()=>B.pl(),()=>B.q(),()=>B.q(),()=>B.q(),()=>B.q(),()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.an(),()=>B.an(),()=>B.vb(),()=>B.vb(),()=>B.qq(),()=>B.qq(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("В субботу у Нодиры будет праздник.",0,"В тексте: «В субботу у Нодиры будет праздник».","Matnda: «В субботу у Нодиры будет праздник».","In the text: «В субботу у Нодиры будет праздник».");
 tf("Нодира приглашает только друзей.",1,"В тексте: «Она приглашает друзей, соседей и родственников».","Matnda: «Она приглашает друзей, соседей и родственников».","In the text: «Она приглашает друзей, соседей и родственников».");
 tf("Алишер звонит родителям.",1,"В тексте: «Алишер звонит друзьям».","Matnda: «Алишер звонит друзьям».","In the text: «Алишер звонит друзьям».");
 tf("Ахмад помогает Нодире.",0,"В тексте: «Ахмад помогает Нодире».","Matnda: «Ахмад помогает Нодире».","In the text: «Ахмад помогает Нодире».");
 tf("Гости собираются в доме утром.",1,"В тексте: «Гости собираются в доме днём».","Matnda: «Гости собираются в доме днём».","In the text: «Гости собираются в доме днём».");
 tf("Нодира прощается с друзьями и родственниками.",0,"В тексте: «Вечером она прощается с друзьями и родственниками».","Matnda: «Вечером она прощается с друзьями и родственниками».","In the text: «Вечером она прощается с друзьями и родственниками».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кого приглашает Нодира?",["Друзей, соседей и родственников.","Только друзей и соседей.","Только родителей."],0,"В тексте: «Она приглашает друзей, соседей и родственников».","Matnda: «Она приглашает друзей, соседей и родственников».","In the text: «Она приглашает друзей, соседей и родственников».");
 c("Кому звонит Алишер?",["Родственникам.","Друзьям.","Соседям."],1,"В тексте: «Алишер звонит друзьям».","Matnda: «Алишер звонит друзьям».","In the text: «Алишер звонит друзьям».");
 c("О ком заботится мама?",["О друзьях.","О гостях.","О родителях."],1,"В тексте: «Мама готовит обед и заботится о гостях».","Matnda: «Мама готовит обед и заботится о гостях».","In the text: «Мама готовит обед и заботится о гостях».");
 c("Откуда приезжают родственники?",["Из разных городов.","Из дома.","Из одного города."],0,"В тексте: «Родственники приезжают из разных городов».","Matnda: «Родственники приезжают из разных городов».","In the text: «Родственники приезжают из разных городов».");
 c("Кого давно ждёт Нодира?",["Друзей.","Соседей.","Родственников."],2,"В тексте: «Нодира давно ждёт родственников».","Matnda: «Нодира давно ждёт родственников».","In the text: «Нодира давно ждёт родственников».");
 c("Что делают дети?",["Играют во дворе.","Говорят о работе.","Приглашают гостей."],0,"В тексте: «Дети играют во дворе».","Matnda: «Дети играют во дворе».","In the text: «Дети играют во дворе».");
 c("О чём говорят родители?",["О письме.","О работе, о городах и о друзьях.","О празднике."],1,"В тексте: «Родители говорят о работе, о городах и о друзьях».","Matnda: «Родители говорят о работе, о городах и о друзьях».","In the text: «Родители говорят о работе, о городах и о друзьях».");
 c("Кому Нодира пишет письмо?",["Родителям.","Друзьям.","Алишеру."],1,"В тексте: «Потом она пишет друзьям письмо о празднике».","Matnda: «Потом она пишет друзьям письмо о празднике».","In the text: «Потом она пишет друзьям письмо о празднике».");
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

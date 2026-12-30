/* Генераторы урока A2-9.5 «Куда? Откуда? Где?» (модуль A2-9 «Идти и ехать»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Вопрос (где? куда? откуда?) всегда назван в задании или выводится из глагола и предлога; неверные варианты — настоящие формы того же слова (предложный, винительный, родительный; для людей — именительный, родительный, дательный), а не неслова.
   Не берутся: слова «в/на» с двумя нормами; пустые и обрезанные варианты; «о ком / о чём», положение (стоит, лежит), множественное число; изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира и Алишер (Самарканд), Ахмад, Реза, Кейт, Анна, Мария, мама и папа Нодиры и Алишера; детали вне базы не выдуманы; Алишер и Анна — школьники (в школу, на урок, в парк), взрослые — на работу, на почту, на вокзал.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к предложению.","Gapga savolni tanlang.","Choose the question for the sentence.");
const INFM=IN("Выберите форму.","Shaklni tanlang.","Choose the form.");
const INSN=IN("Выберите слово. Вопрос — в начале.","Soʻzni tanlang. Savol — boshida.","Choose the word. The question is at the beginning.");
const INV=IN("Вставьте предлог и слово. Вопрос — в начале. В скобках — слово «что?» или «кто?».","Predlog va soʻzni yozing. Savol — boshida. Qavsda — «что?» yoki «кто?» soʻzi.","Type the preposition and the word. The question is at the beginning. In brackets — the «что?» or «кто?» word.");
const INPR=IN("Выберите предлог. Вопрос — в начале.","Predlogni tanlang. Savol — boshida.","Choose the preposition. The question is at the beginning.");
const INAN=IN("Выберите ответ на вопрос.","Savolga javobni tanlang.","Choose the answer to the question.");
const INDM=IN("Дома, домой или из дома? Выберите слово.","Дома, домой yoki из дома? Soʻzni tanlang.","Дома, домой or из дома? Choose the word.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// n — слово «что?» / «кто?»; pw w — «где?»; pk k — «куда?»; pf f — «откуда?»; x — неверные формы того же слова (для людей — именительный); p — человек (1) или место (0); fr — подлежащие и глаголы: [подлежащее, глагол]
const PL=[
 {n:"школа",pw:"в",w:"школе",pk:"в",k:"школу",pf:"из",f:"школы",fr:[["Алишер","идёт"],["Анна","идёт"],["Кейт","идёт"],["Я","иду"],["Мы","идём"]]},
 {n:"университет",pw:"в",w:"университете",pk:"в",k:"университет",pf:"из",f:"университета",fr:[["Нодира","идёт"],["Ахмад","идёт"],["Мария","идёт"],["Я","иду"]]},
 {n:"парк",pw:"в",w:"парке",pk:"в",k:"парк",pf:"из",f:"парка",fr:[["Анна","идёт"],["Алишер","идёт"],["Нодира","идёт"],["Мы","идём"]]},
 {n:"магазин",pw:"в",w:"магазине",pk:"в",k:"магазин",pf:"из",f:"магазина",fr:[["Мама","идёт"],["Анна","идёт"],["Мария","идёт"],["Я","иду"]]},
 {n:"библиотека",pw:"в",w:"библиотеке",pk:"в",k:"библиотеку",pf:"из",f:"библиотеки",fr:[["Нодира","идёт"],["Мария","идёт"],["Анна","идёт"]]},
 {n:"музей",pw:"в",w:"музее",pk:"в",k:"музей",pf:"из",f:"музея",fr:[["Кейт","идёт"],["Реза","идёт"],["Ахмад","идёт"],["Мы","идём"]]},
 {n:"работа",pw:"на",w:"работе",pk:"на",k:"работу",pf:"с",f:"работы",fr:[["Мама","едет"],["Папа","едет"],["Реза","идёт"],["Кейт","идёт"],["Я","еду"]]},
 {n:"урок",pw:"на",w:"уроке",pk:"на",k:"урок",pf:"с",f:"урока",fr:[["Анна","идёт"],["Алишер","идёт"],["Кейт","идёт"],["Я","иду"]]},
 {n:"почта",pw:"на",w:"почте",pk:"на",k:"почту",pf:"с",f:"почты",fr:[["Нодира","идёт"],["Кейт","идёт"],["Реза","идёт"],["Мама","идёт"]]},
 {n:"рынок",pw:"на",w:"рынке",pk:"на",k:"рынок",pf:"с",f:"рынка",fr:[["Мама","идёт"],["Нодира","идёт"],["Ахмад","идёт"],["Мы","идём"]]},
 {n:"вокзал",pw:"на",w:"вокзале",pk:"на",k:"вокзал",pf:"с",f:"вокзала",fr:[["Ахмад","идёт"],["Реза","едет"],["Кейт","едет"],["Мы","едем"]]},
 {n:"улица",pw:"на",w:"улице",pk:"на",k:"улицу",pf:"с",f:"улицы",fr:[["Алишер","идёт"],["Анна","идёт"],["Мы","идём"],["Я","иду"]]},
 {n:"площадь",pw:"на",w:"площади",pk:"на",k:"площадь",pf:"с",f:"площади",fr:[["Реза","идёт"],["Кейт","идёт"],["Ахмад","идёт"],["Мы","идём"]]},
 {n:"врач",p:1,pw:"у",w:"врача",pk:"к",k:"врачу",pf:"от",f:"врача",x:["врач"],fr:[["Анна","идёт"],["Нодира","идёт"],["Алишер","идёт"],["Мама","идёт"]]},
 {n:"друг",p:1,pw:"у",w:"друга",pk:"к",k:"другу",pf:"от",f:"друга",x:["друг"],fr:[["Ахмад","идёт"],["Реза","идёт"],["Алишер","идёт"],["Нодира","идёт"],["Кейт","идёт"]]}
];
const byN={};PL.forEach(x=>{byN[x.n]=x});
const QW={w:"Где",k:"Куда",f:"Откуда"};
const QL={w:"где?",k:"куда?",f:"откуда?"};
const KS=["w","k","f"];
// список форм слова для выбора: для мест — предложный, винительный, родительный; для людей — именительный, родительный, дательный
const forms=x=>{const a=x.p?[x.w,x.k,x.x[0]]:[x.w,x.k,x.f];return a.filter((v,i)=>a.indexOf(v)===i)};
// предложение: подлежащее, вид («w» — где, «k» — куда, «f» — откуда), слово
const full=(s,v,x,k)=>k==="w"?`${s} ${x.pw} ${x.w}.`:`${s} ${v} ${x["p"+(k==="k"?"k":"f")]} ${x[k]}.`;
const hole=(s,v,x,k)=>k==="w"?`${s} …`:`${s} ${v} …`;
const holeP=(s,v,x,k)=>{const pre=x["p"+k];return k==="w"?`${s} ${pre} …`:`${s} ${v} ${pre} …`};
const phr=(x,k)=>x["p"+k]+" "+x[k];
const frs=x=>x.fr.filter(z=>z[0]!=="Я"&&z[0]!=="Мы");
const rule=x=>Y(`${x.n}: где? — ${x.pw} ${x.w}; куда? — ${x.pk} ${x.k}; откуда? — ${x.pf} ${x.f}.`,`${x.n}: qayerda? — ${x.pw} ${x.w}; qayerga? — ${x.pk} ${x.k}; qayerdan? — ${x.pf} ${x.f}.`,`${x.n}: where? — ${x.pw} ${x.w}; where to? — ${x.pk} ${x.k}; where from? — ${x.pf} ${x.f}.`);
// дом: дома — домой — из дома
const DM={w:"дома",k:"домой",f:"из дома"};
const DMS=[["Алишер","идёт"],["Анна","идёт"],["Мама","идёт"],["Нодира","идёт"],["Реза","идёт"],["Ахмад","идёт"]];
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["рабо'ту","по'чту","ры'нок","вокза'л","у'лицу","пло'щадь","уро'к","врачу'","дру'гу","домо'й","отку'да","библиоте'ку","музе'й","шко'лу","университе'т","куда'"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pick=()=>{const x=pk(PL);const f=pk(x.fr.filter(z=>true));const k=pk(KS);return {x,s:f[0],v:f[1],k}};
 const pickN=()=>{const x=pk(PL);const f=pk(frs(x));const k=pk(KS);return {x,s:f[0],v:f[1],k}};
 // --- вопрос к предложению
 B.ky=()=>{const {x,s,v,k}=pick();const ph=phr(x,k);
  const txt=k==="w"?`${s} «${ph}».`:`${s} ${v} «${ph}».`;
  const m=mk(["где?","куда?","откуда?"],QL[k]);
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,why:rule(x)}};
 // --- форма слова после предлога
 B.fm=()=>{const x=pk(PL);const k=pk(KS);const m=mk(forms(x),x[k]);
  return {t:"choice",q:[INFM,`«${x.n}» → ${QL[k]} ${x["p"+k]} …`],o:m.o,a:m.a,why:rule(x)}};
 // --- слово в предложении (вопрос в начале)
 B.sn=()=>{const {x,s,v,k}=pick();const m=mk(forms(x),x[k]);
  return {t:"choice",q:[INSN,`${QW[k]}? ${holeP(s,v,x,k)} (${x.n})`],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь предлог и слово (ввод)
 B.vf=()=>{const {x,s,v,k}=pick();
  return {t:"type",q:[INV,`${QW[k]}? ${hole(s,v,x,k)} (${x.n})`],a:[phr(x,k)],why:rule(x)}};
 // --- предлог
 B.pr=()=>{let c=pick();while(c.x.n==="работа"&&c.k==="w")c=pick();const {x,s,v,k}=c;const ops=x.p?["у","к","от"]:["в","на","из","с"];const m=mk(ops,x["p"+k]);
  const sent=k==="w"?`${s} … ${x.w}.`:`${s} ${v} … ${x[k]}.`;
  return {t:"choice",q:[INPR,`${QW[k]}? ${sent}`],o:m.o,a:m.a,why:rule(x)}};
 // --- ответ на вопрос
 B.an=()=>{const {x,s,v,k}=pickN();
  const ls=/^(Мама|Папа)$/.test(s)?s.toLowerCase():s;
  const qt=k==="w"?`${QW.w} ${ls}?`:`${QW[k]} ${v} ${ls}?`;
  const sents=KS.map(z=>full(s,v,x,z));const m=mk(sents,full(s,v,x,k));
  return {t:"choice",q:[INAN,qt],o:m.o,a:m.a,why:rule(x)}};
 // --- дома, домой или из дома
 B.dm=()=>{const d=pk(DMS);const k=pk(KS);
  const txt=k==="w"?`${QW.w}? ${d[0]} … .`:`${QW[k]}? ${d[0]} ${d[1]} … .`;
  const m=mk([DM.w,DM.k,DM.f],DM[k]);
  return {t:"choice",q:[INDM,txt],o:m.o,a:m.a,
   why:Y(`дом: где? — дома; куда? — домой; откуда? — из дома.`,`дом: qayerda? — дома; qayerga? — домой; qayerdan? — из дома.`,`дом: where? — дома; where to? — домой; where from? — из дома.`)}};
 // --- порядок слов
 B.ord=()=>{const {x,s,v,k}=pick();const pre=x["p"+k],fo=x[k];
  const tiles=k==="w"?[s,pre,fo]:[s,v,pre,fo];
  const as=k==="w"?[`${s} ${pre} ${fo}`,`${pre} ${fo} ${s}`]:[`${s} ${v} ${pre} ${fo}`,`${pre} ${fo} ${s} ${v}`,`${s} ${pre} ${fo} ${v}`];
  return {t:"order",q:INO,w:sh(tiles),a:as,end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(295);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ky","Вопрос: где? куда? откуда?","Savol: где? куда? откуда?","Question: где? куда? откуда?"],["fm","Форма слова","Soʻz shakli","The form of the word"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте предлог и слово","Predlog va soʻzni yozing","Type the preposition and the word"],["pr","Предлог: в, на, из, с","Predlog: в, на, из, с","The preposition: в, на, из, с"],["an","Ответ на вопрос","Savolga javob","The answer to the question"],["dm","Дома, домой, из дома","Дома, домой, из дома","Дома, домой, из дома"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("pr",14,()=>BT_.pr());
 addN("an",14,()=>BT_.an());
 addN("dm",14,()=>BT_.dm());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.pr(),()=>B.pr(),()=>B.an(),()=>B.an(),()=>B.dm(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира идёт из дома в университет.",0,"В тексте: «Утром я иду из дома в университет».","Matnda: «Утром я иду из дома в университет».","In the text: «Утром я иду из дома в университет».");
 tf("Алишер едет на работу.",1,"В тексте: «Алишер идёт в школу, а мама едет на работу».","Matnda: «Алишер идёт в школу, а мама едет на работу».","In the text: «Алишер идёт в школу, а мама едет на работу».");
 tf("Нодира идёт из университета на рынок.",1,"В тексте: «Я иду из университета на почту».","Matnda: «Я иду из университета на почту».","In the text: «Я иду из университета на почту».");
 tf("Мама едет на работу.",0,"В тексте: «Алишер идёт в школу, а мама едет на работу».","Matnda: «Алишер идёт в школу, а мама едет на работу».","In the text: «Алишер идёт в школу, а мама едет на работу».");
 tf("Вечером Нодира идёт от врача домой.",1,"В тексте: «Вечером я иду от друга домой».","Matnda: «Вечером я иду от друга домой».","In the text: «Вечером я иду от друга домой».");
 tf("Нодира идёт к другу.",0,"В тексте: «Потом я иду к другу».","Matnda: «Потом я иду к другу».","In the text: «Потом я иду к другу».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Куда идёт Алишер?",["В школу.","На работу.","На почту."],0,"В тексте: «Алишер идёт в школу».","Matnda: «Алишер идёт в школу».","In the text: «Алишер идёт в школу».");
 c("Откуда Нодира идёт на почту?",["От друга.","Из университета.","Из дома."],1,"В тексте: «Я иду из университета на почту».","Matnda: «Я иду из университета на почту».","In the text: «Я иду из университета на почту».");
 c("Куда едет мама?",["Домой.","На работу.","В школу."],1,"В тексте: «мама едет на работу».","Matnda: «мама едет на работу».","In the text: «мама едет на работу».");
 c("Как зовут друга?",["Реза.","Ахмад.","Алишер."],1,"В тексте: «Его зовут Ахмад».","Matnda: «Его зовут Ахмад».","In the text: «Его зовут Ахмад».");
 c("Какой сегодня день?",["Вторник.","Воскресенье.","Понедельник."],2,"В тексте: «Сегодня понедельник».","Matnda: «Сегодня понедельник».","In the text: «Сегодня понедельник».");
 c("Откуда Нодира идёт домой?",["От друга.","С почты.","Из школы."],0,"В тексте: «Вечером я иду от друга домой».","Matnda: «Вечером я иду от друга домой».","In the text: «Вечером я иду от друга домой».");
 c("Куда Нодира идёт после почты?",["К врачу.","К другу.","На рынок."],1,"В тексте: «Потом я иду к другу».","Matnda: «Потом я иду к другу».","In the text: «Потом я иду к другу».");
 c("Где вечером Нодира, Алишер и мама?",["В университете.","На почте.","Дома."],2,"В тексте: «Вечером мы все дома».","Matnda: «Вечером мы все дома».","In the text: «Вечером мы все дома».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «где?» в вопросе «Что значит «…»?»: без второго знака вопроса
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${hd(q.w[0])}» nimani anglatadi?`,`What does «${hd(q.w[0])}» mean?`,`Что значит «${hd(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${hd(q.tw[0])}» nimani anglatadi?`,`What does «${hd(q.tw[0])}» mean?`,`Что значит «${hd(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,PL,STRS}
};
});

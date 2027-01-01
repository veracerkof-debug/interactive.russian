/* Генераторы урока B1-3.5 «Вид в отрицании» (модуль B1-3 «Вид глагола в контексте»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (видовые пары A2-4 и слова урока).
   Правило: в каждом задании ровно один верный ответ. Вид глагола определяет жёсткий сигнал: «никогда не», «весь день / весь вечер / целый день / целый вечер не» — только «что делал?»; «хотел, но так и не» — только «что сделал?»; в диалоге «вопрос — ответ» вид ответа — как в вопросе (правило записано в инструкции). «Ни разу не» в заданиях нет: с ним возможны оба вида. «Ещё не» без вопроса «уже?» как единственный сигнал не берётся (возможны оба вида).
   Сцены — по базе героев: Реза 34 (переводчик), Нодира 21 (студентка), Ахмад 22 (студент), Кейт 24 (учительница), Мария 23 (студентка), Алишер 12 (школьник: только уроки, книги, письма, звонки домой, окно, дверь; без счетов и посылок). Дети в деловых сценах не участвуют.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); омографы — явным знаком. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INS=IN("Вы'берите фо'рму. Смотри'те на сигна'л.","Shaklni tanlang. Signalga qarang.","Choose the form. Look at the signal.");
const INQ=IN("Вы'берите глаго'л. Вид отве'та — как в вопро'се.","Feʼlni tanlang. Javobning turi — savoldagidek.","Choose the verb. The aspect of the answer is the same as in the question.");
const INE=IN("Вы'берите слова'. Смотри'те на сигна'л.","Soʻzlarni tanlang. Signalga qarang.","Choose the words. Look at the signal.");
const INP=IN("Вы'берите па'ру. Смотри'те на сигна'л.","Juftlikni tanlang. Signalga qarang.","Choose the pair. Look at the signal.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// люди: [имя, род (0 — он, 1 — она)]
const S={reza:["Ре'за",0],nodira:["Ноди'ра",1],ahmad:["Ахма'д",0],keit:["Кейт",1],maria:["Мари'я",1],alisher:["Алише'р",0]};
const ALL=["reza","nodira","ahmad","keit","maria","alisher"];
const AD=["reza","nodira","ahmad","keit","maria"];      // взрослые: деловые сцены
const ST=["nodira","ahmad","maria","alisher"];          // учатся
// глаголы: imp — что делал? (м, ж), pf — что сделал? (м, ж), inf — что сделать?; nev — «никогда не» (предмет, кто), dur — «весь день не», want — «хотел … но так и не»
const V={
 chit:{imp:["чита'л","чита'ла"],pf:["прочита'л","прочита'ла"],inf:"прочита'ть",nw:0,
  nev:[["э'ту кни'гу",ALL],["э'тот рома'н",ALL],["э'тот журна'л",ALL],["э'тот реце'пт",ALL]],dur:[["кни'гу",ALL],["журна'л",ALL]],want:[["э'ту кни'гу",ALL],["письмо'",ALL],["реце'пт",ALL]]},
 pis:{imp:["писа'л","писа'ла"],pf:["написа'л","написа'ла"],inf:"написа'ть",nw:0,
  nev:[["пи'сьма",ALL]],dur:[["письмо'",ALL],["пи'сьма",ALL]],want:[["письмо'",ALL]]},
 zvon:{imp:["звони'л","звони'ла"],pf:["позвони'л","позвони'ла"],inf:"позвони'ть",nw:0,
  nev:[["дире'ктору",AD],["в банк",AD],["врачу'",AD]],dur:[["ма'ме",ALL],["врачу'",AD]],want:[["врачу'",ALL],["в банк",AD],["ма'ме",ALL]]},
 pok:{imp:["покупа'л","покупа'ла"],pf:["купи'л","купи'ла"],inf:"купи'ть",nw:0,
  nev:[["биле'ты",ALL],["журна'лы",ALL]],dur:[],want:[["биле'т",ALL],["журна'л",ALL]]},
 del:{imp:["де'лал","де'лала"],pf:["сде'лал","сде'лала"],inf:"сде'лать",nw:0,
  nev:[["уро'ки",["alisher"]],["зада'ние",["nodira","ahmad","maria"]]],dur:[["уро'ки",["alisher"]],["зада'ние",["nodira","ahmad","maria"]]],want:[["уро'ки",["alisher"]],["зада'ние",["nodira","ahmad","maria"]]]},
 opl:{imp:["опла'чивал","опла'чивала"],pf:["оплати'л","оплати'ла"],inf:"оплати'ть",nw:1,
  nev:[["счета'",AD]],dur:[],want:[["счёт",AD],["квита'нцию",AD]]},
 zab:{imp:["забира'л","забира'ла"],pf:["забра'л","забрала'"],inf:"забра'ть",nw:1,
  nev:[["посы'лки",AD]],dur:[],want:[["посы'лку",AD]]},
 zam:{imp:["замеча'л","замеча'ла"],pf:["заме'тил","заме'тила"],inf:"заме'тить",nw:1,
  nev:[["оши'бки",AD]],dur:[],want:[]},
 prop:{imp:["пропуска'л","пропуска'ла"],pf:["пропусти'л","пропусти'ла"],inf:"пропусти'ть",nw:1,
  nev:[["уро'ки",["alisher"]],["ле'кции",["nodira","ahmad","maria"]]],dur:[],want:[]},
 otk:{imp:["открыва'л","открыва'ла"],pf:["откры'л","откры'ла"],inf:"откры'ть",nw:0,
  nev:[],dur:[["окно'",ALL],["по'чту",ALL],["сайт",ALL],["конве'рт",ALL]],want:[["окно'",ALL],["дверь",ALL],["сайт",ALL],["конве'рт",ALL]]},
 pit:{imp:["пил","пила'"],pf:["вы'пил","вы'пила"],inf:"вы'пить",nw:0,
  nev:[["табле'тки",ALL]],dur:[],want:[["табле'тку",ALL]]},
 zak:{imp:["закрыва'л","закрыва'ла"],pf:["закры'л","закры'ла"],inf:"закры'ть",nw:0,
  nev:[],dur:[["окно'",ALL]],want:[["окно'",ALL],["дверь",ALL]]}
};
// дочитать — только результат (пара «читать» — для неверного варианта)
const DOCH={pf:["дочита'л","дочита'ла"],inf:"дочита'ть",imp:["чита'л","чита'ла"],want:[["кни'гу",["nodira","ahmad","maria","keit","reza"]],["текст",ALL]]};
const DUR=["весь день","весь ве'чер","це'лый день","це'лый ве'чер"];
const WANT=["хоте'л","хоте'ла"];
const VK=Object.keys(V);
const pickS=(pk,who)=>pk(who);
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const pair=(v,g)=>v.imp[g]+" / "+v.pf[g];
 // три варианта: верный, другой вид, тот же вид другого рода
 const opts3=(v,g,ok)=>{const right=ok==="imp"?v.imp[g]:v.pf[g];const other=ok==="imp"?v.pf[g]:v.imp[g];const wrongG=ok==="imp"?v.imp[1-g]:v.pf[1-g];return {right,list:[right,other,wrongG]}};
 const WHY_IMP=Y("Сигнал: действия не было — «не» + «что делал?».","Signal: harakat boʻlmagan — «не» + «что делал?».","The signal: the action did not happen — «не» + «что делал?».");
 const WHY_PF=Y("«Хотел, но так и не» — результата не было: «так и не» + «что сделал?».","«Хотел, но так и не» — natija boʻlmagan: «так и не» + «что сделал?».","«Хотел, но так и не» — there was no result: «так и не» + «что сделал?».");
 // --- сигнал → форма
 const mkNev=(k)=>{const v=V[k];const ob=pk(v.nev);const s=pk(ob[1]);const g=S[s][1];const t=opts3(v,g,"imp");const m=mk(t.list,t.right);
  return {t:"choice",q:[INS,`${S[s][0]} никогда не … ${ob[0]}. (${pair(v,g)})`],o:m.o,a:m.a,why:Y(`«Никогда не» + «что делал?»: ${t.right}.`,`«Никогда не» + «что делал?»: ${t.right}.`,`«Никогда не» + «что делал?»: ${t.right}.`)}};
 const mkDur=(k)=>{const v=V[k];const ob=pk(v.dur);const s=pk(ob[1]);const g=S[s][1];const d=pk(DUR);const t=opts3(v,g,"imp");const m=mk(t.list,t.right);
  return {t:"choice",q:[INS,`${S[s][0]} ${d} не … ${ob[0]}. (${pair(v,g)})`],o:m.o,a:m.a,why:Y(`«${ac(d)} не» + «что делал?»: ${t.right}.`,`«${ac(d)} не» + «что делал?»: ${t.right}.`,`«${ac(d)} не» + «что делал?»: ${t.right}.`)}};
 const mkWant=(k)=>{const v=V[k];const ob=pk(v.want);const s=pk(ob[1]);const g=S[s][1];const t=opts3(v,g,"pf");const m=mk(t.list,t.right);
  return {t:"choice",q:[INS,`${S[s][0]} ${WANT[g]} ${v.inf} ${ob[0]}, но так и не … . (${pair(v,g)})`],o:m.o,a:m.a,why:WHY_PF};};
 const mkDoch=()=>{const ob=pk(DOCH.want);const s=pk(ob[1]);const g=S[s][1];const list=[DOCH.pf[g],DOCH.imp[g],DOCH.imp[1-g]];const m=mk(list,DOCH.pf[g]);
  return {t:"choice",q:[INS,`${S[s][0]} ${WANT[g]} ${DOCH.inf} ${ob[0]}, но так и не … . (${DOCH.imp[g]} / ${DOCH.pf[g]})`],o:m.o,a:m.a,why:WHY_PF};};
 const B={};
 const NEVK=VK.filter(k=>V[k].nev.length),DURK=VK.filter(k=>V[k].dur.length),WANTK=VK.filter(k=>V[k].want.length);
 B.sg=()=>{const r=pk([0,1,2,3]);if(r===0)return mkNev(pk(NEVK));if(r===1)return mkDur(pk(DURK));if(r===2)return mkWant(pk(WANTK));return mkDoch()};
 // --- новые слова
 const NWK=VK.filter(k=>V[k].nw);
 B.nw=()=>{const k=pk(NWK);const v=V[k];const opts=[];if(v.nev.length)opts.push("n");if(v.want.length)opts.push("w");const x=pk(opts);if(x==="n")return mkNev(k);return mkWant(k)};
 // --- вопрос и ответ: вид ответа — как в вопросе
 const QK=VK.filter(k=>V[k].nev.length);
 B.qa=()=>{const k=pk(QK);const v=V[k];const ob=pk(v.nev);const s=pk(ob[1]);const g=S[s][1];const n=S[s][0];
  const ty=k==="prop"?0:pk([0,1]);
  if(ty===0){const t=opts3(v,g,"imp");const m=mk(t.list,t.right);
   return {t:"choice",q:[INQ,`— ${n}, ты ${v.imp[g]} ${ob[0]}? — Нет, не … .`],o:m.o,a:m.a,why:Y("В вопросе «что делал?» — в ответе «не» + «что делал?».","Savolda «что делал?» — javobda «не» + «что делал?».","The question has «что делал?» — the answer has «не» + «что делал?».")}}
  const t=opts3(v,g,"pf");const m=mk(t.list,t.right);
  return {t:"choice",q:[INQ,`— ${n}, ты уже ${v.pf[g]} ${ob[0]}? — Нет, ещё не … .`],o:m.o,a:m.a,why:Y("В вопросе «уже + что сделал?» — в ответе «ещё не» + «что сделал?».","Savolda «уже + что сделал?» — javobda «ещё не» + «что сделал?».","The question has «уже + что сделал?» — the answer has «ещё не» + «что сделал?».")}};
 // --- ещё / так и / никогда
 const ESK=VK.filter(k=>V[k].want.length&&V[k].nev.length);
 B.es=()=>{const x=pk([0,1,2]);const k=pk(ESK);const v=V[k];
  if(x===0){const ob=pk(v.want.filter(w=>w[1].length));const s=pk(ob[1]);const g=S[s][1];const m=mk(["так и","никогда"],"так и");
   return {t:"choice",q:[INE,`${S[s][0]} ${WANT[g]} ${v.inf} ${ob[0]}, но … не ${v.pf[g]}.`],o:m.o,a:m.a,why:Y("«Хотел, но» — результата не было: «так и не».","«Хотел, но» — natija boʻlmagan: «так и не».","«Хотел, но» — there was no result: «так и не».")}}
  const ob=pk(v.nev);const s=pk(ob[1]);const g=S[s][1];const n=S[s][0];
  if(x===1){const m=mk(["ещё","никогда"],"ещё");
   return {t:"choice",q:[INE,`— ${n}, ты уже ${v.pf[g]} ${ob[0]}? — Нет, … не ${v.pf[g]}.`],o:m.o,a:m.a,why:Y("Вопрос «уже?» — ответ «ещё не».","«Уже?» savoli — «ещё не» javobi.","The question «уже?» — the answer «ещё не».")}}
  const m=mk(["никогда","так и"],"никогда");
  return {t:"choice",q:[INE,`— ${n}, ты когда'-нибудь ${v.imp[g]} ${ob[0]}? — Нет, … не ${v.imp[g]}.`],o:m.o,a:m.a,why:Y("Вопрос «когда-нибудь?» — ответ «никогда не»; «так и не» — только с «что сделал?».","«Когда-нибудь?» savoli — «никогда не» javobi; «так и не» — faqat «что сделал?» bilan.","The question «когда-нибудь?» — the answer «никогда не»; «так и не» goes only with «что сделал?».")}};
 // --- пара: что делал? → что сделал?
 const PRK=VK.filter(k=>k!=="prop");
 B.pr=()=>{const k=pk(PRK);const v=V[k];const others=sh(PRK.filter(x=>x!==k)).slice(0,2);const list=[v.pf[0],...others.map(x=>V[x].pf[0])];const m=mk(list,v.pf[0]);
  return {t:"choice",q:[INP,`(что де'лал? → что сде'лал?) не ${v.imp[0]} — не …`],o:m.o,a:m.a,why:Y(`Пара: ${v.imp[0]} — ${v.pf[0]}.`,`Juftlik: ${v.imp[0]} — ${v.pf[0]}.`,`The pair: ${v.imp[0]} — ${v.pf[0]}.`)}};
 // --- порядок слов
 const OR=[
  [["Кейт","так","и","не","позвонила","врачу"],["Кейт так и не позвонила врачу"]],
  [["Алишер","весь","день","не","делал","уроки"],["Алишер весь день не делал уроки"]],
  [["Реза","никогда","не","читал","этот","роман"],["Реза никогда не читал этот роман"]],
  [["Нодира","целый","вечер","не","читала","книгу"],["Нодира целый вечер не читала книгу"]],
  [["Ахмад","так","и","не","купил","билет"],["Ахмад так и не купил билет"]],
  [["Мария","никогда","не","писала","письма"],["Мария никогда не писала письма"]],
  [["Реза","так","и","не","оплатил","счёт"],["Реза так и не оплатил счёт"]],
  [["Нодира","так","и","не","дочитала","книгу"],["Нодира так и не дочитала книгу"]],
  [["Ахмад","весь","вечер","не","звонил","маме"],["Ахмад весь вечер не звонил маме"]],
  [["Кейт","никогда","не","забирала","посылки"],["Кейт никогда не забирала посылки"]],
  [["Ахмад","весь","день","не","открывал","окно"],["Ахмад весь день не открывал окно"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Порядок: кто? + сигнал + «не» + глагол + что? «Не» стоит перед глаголом.","Tartib: kim? + signal + «не» + feʼl + nima? «Не» feʼldan oldin turadi.","The order: who? + signal + «не» + verb + what? «Не» stands before the verb.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["зарпла'та","реце'пт","табле'тка","конве'рт","квита'нция","пропусти'ть","заме'тить","дочита'ть","оплати'ть","забра'ть","прочита'ть","позвони'ть","написа'ть","купи'ть","сде'лать","откры'ть"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(953);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["sg","Сигнал: выберите форму","Signal: shaklni tanlang","Signal: choose the form"],["nw","Новые слова","Yangi soʻzlar","New words"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["es","Ещё, так и, никогда","Ещё, так и, никогда","Ещё, так и, никогда"],["pr","Пара: делал — сделал","Juftlik: делал — сделал","Pair: делал — сделал"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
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
 addN("sg",26,()=>BT_.sg());
 addN("nw",14,()=>BT_.nw());
 addN("qa",22,()=>BT_.qa());
 addN("es",16,()=>BT_.es());
 addN("pr",12,()=>BT_.pr());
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
 [()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.nw(),()=>B.nw(),()=>B.qa(),()=>B.qa(),()=>B.qa(),()=>B.es(),()=>B.es(),()=>B.pr(),()=>B.pr(),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Реза работает в Ташкенте.",0,"В тексте: «Он работает в Ташкенте».","Matnda: «Он работает в Ташкенте».","In the text: «Он работает в Ташкенте».");
 tf("Письмо клиента Реза уже прочитал.",1,"В тексте: «Письмо клиента он ещё не прочитал».","Matnda: «Письмо клиента он ещё не прочитал».","In the text: «Письмо клиента он ещё не прочитал».");
 tf("Отчёт Реза хотел закончить до обеда.",0,"В тексте: «Отчёт он хотел закончить до обеда, но так и не закончил».","Matnda: «Отчёт он хотел закончить до обеда, но так и не закончил».","In the text: «Отчёт он хотел закончить до обеда, но так и не закончил».");
 tf("Счёт за телефон Реза уже оплатил.",1,"В тексте: «Счёт за телефон он ещё не оплатил».","Matnda: «Счёт за телефон он ещё не оплатил».","In the text: «Счёт за телефон он ещё не оплатил».");
 tf("В четверг Реза весь день звонил домой.",1,"В тексте: «В четверг Реза весь день не звонил домой».","Matnda: «В четверг Реза весь день не звонил домой».","In the text: «В четверг Реза весь день не звонил домой».");
 tf("Вечером в пятницу Реза позвонил жене.",0,"В тексте: «Вечером в пятницу он позвонил жене».","Matnda: «Вечером в пятницу он позвонил жене».","In the text: «Вечером в пятницу он позвонил жене».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто спросил Резу: «Вы всё сделали?»",["Жена.","Начальник.","Клиент."],1,"В тексте: «В пятницу начальник спросил его».","Matnda: «В пятницу начальник спросил его».","In the text: «В пятницу начальник спросил его».");
 c("Почему Реза ещё не прочитал письмо клиента?",["Он болел.","Письма не было.","Утром у него была встреча."],2,"В тексте: «…потому что утром у него была встреча».","Matnda: «…потому что утром у него была встреча».","In the text: «…потому что утром у него была встреча».");
 c("Что Реза сделал с отчётом?",["Хотел закончить до обеда, но так и не закончил.","Закончил до обеда.","Не начинал."],0,"В тексте: «Отчёт он хотел закончить до обеда, но так и не закончил».","Matnda: «Отчёт он хотел закончить до обеда, но так и не закончил».","In the text: «Отчёт он хотел закончить до обеда, но так и не закончил».");
 c("Почему Реза ещё не оплатил счёт за телефон?",["Он был на почте.","Он ждёт зарплату.","Он весь день звонил."],1,"В тексте: «…он ждёт зарплату».","Matnda: «…он ждёт зарплату».","In the text: «…он ждёт зарплату».");
 c("Почему Реза так и не забрал посылку?",["Почта была закрыта.","Он не знал адрес.","Посылки не было."],0,"В тексте: «…почта была закрыта».","Matnda: «…почта была закрыта».","In the text: «…почта была закрыта».");
 c("Где живут жена и дочь Резы?",["В Ташкенте.","В Самарканде.","В Тегеране."],2,"В тексте: «Его жена и дочь живут в Тегеране».","Matnda: «Его жена и дочь живут в Тегеране».","In the text: «Его жена и дочь живут в Тегеране».");
 c("Кому Реза позвонил вечером в пятницу?",["Жене.","Начальнику.","Клиенту."],0,"В тексте: «Вечером в пятницу он позвонил жене».","Matnda: «Вечером в пятницу он позвонил жене».","In the text: «Вечером в пятницу он позвонил жене».");
 c("Где Реза будет в субботу?",["В офисе.","Дома.","На почте."],1,"В тексте: «В субботу я буду дома».","Matnda: «В субботу я буду дома».","In the text: «В субботу я буду дома».");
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
 debug:{bank,buildTRKI,resolve,V,STRS}
};
});

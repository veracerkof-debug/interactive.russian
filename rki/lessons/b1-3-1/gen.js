/* Генераторы урока B1-3.1 «Вид в прошедшем: процесс, результат, повторяемость» (модуль B1-3 «Вид глагола в контексте»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (видовые пары, объекты, сигналы).
   Правило: в каждом задании ровно один верный ответ. Вид определяет ОДИН сигнал в предложении: процесс (весь вечер, целый день, долго, два часа) и повтор (каждый день, часто, редко, всегда, обычно, иногда) — НСВ; результат (за час, за два дня, наконец) — СВ. «Уже», «ещё не», «сначала … потом» как сигналы не берутся. Вопрос «что делал?/что сделал?» в диалоге тоже даёт вид.
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты, учатся в разных вузах), Реза 34 (переводчик), Кейт 24 (учительница), Алишер 12 (школьник), Мария 23 (студентка). Дети — только в домашних и школьных сценах (уроки, слова, кухня, посуда); объекты «отчёт», «график», «перевод» — только взрослые.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после ударной гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите фо'рму. Смотри'те на сигна'л.","Shaklni tanlang. Signalga qarang.","Choose the form. Look at the signal.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INM=IN("Вы'берите: проце'сс, результа'т и'ли повто'р.","Tanlang: jarayon, natija yoki takror.","Choose: process, result or repetition.");
const INP=IN("Вы'берите па'ру.","Juftni tanlang.","Choose the pair.");
const ING=IN("Вы'берите глаго'л. Смотри'те на слово «кто».","Feʼlni tanlang. «Kim» soʻziga qarang.","Choose the verb. Look at the word «who».");
const INA=IN("Вы'берите глаго'л в отве'те. Смотри'те на вопро'с.","Javobdagi feʼlni tanlang. Savolga qarang.","Choose the verb in the answer. Look at the question.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы прошедшего: n — НСВ [м, ж, мн], s — СВ [м, ж, мн]; i — инфинитивы [НСВ, СВ]
/*M*/
const V={
 chit:{n:["чита'л","чита'ла","чита'ли"],s:["прочита'л","прочита'ла","прочита'ли"],i:["чита'ть","прочита'ть"]},
 pis:{n:["писа'л","писа'ла","писа'ли"],s:["написа'л","написа'ла","написа'ли"],i:["писа'ть","написа'ть"]},
 del:{n:["де'лал","де'лала","де'лали"],s:["сде'лал","сде'лала","сде'лали"],i:["де'лать","сде'лать"]},
 smo:{n:["смотре'л","смотре'ла","смотре'ли"],s:["посмотре'л","посмотре'ла","посмотре'ли"],i:["смотре'ть","посмотре'ть"]},
 got:{n:["гото'вил","гото'вила","гото'вили"],s:["пригото'вил","пригото'вила","пригото'вили"],i:["гото'вить","пригото'вить"]},
 res:{n:["реша'л","реша'ла","реша'ли"],s:["реши'л","реши'ла","реши'ли"],i:["реша'ть","реши'ть"]},
 pok:{n:["покупа'л","покупа'ла","покупа'ли"],s:["купи'л","купи'ла","купи'ли"],i:["покупа'ть","купи'ть"]},
 prov:{n:["проверя'л","проверя'ла","проверя'ли"],s:["прове'рил","прове'рила","прове'рили"],i:["проверя'ть","прове'рить"]},
 isp:{n:["исправля'л","исправля'ла","исправля'ли"],s:["испра'вил","испра'вила","испра'вили"],i:["исправля'ть","испра'вить"]},
 ub:{n:["убира'л","убира'ла","убира'ли"],s:["убра'л","убрала'","убра'ли"],i:["убира'ть","убра'ть"]},
 sti:{n:["стира'л","стира'ла","стира'ли"],s:["постира'л","постира'ла","постира'ли"],i:["стира'ть","постира'ть"]},
 pov:{n:["повторя'л","повторя'ла","повторя'ли"],s:["повтори'л","повтори'ла","повтори'ли"],i:["повторя'ть","повтори'ть"]},
 per:{n:["переводи'л","переводи'ла","переводи'ли"],s:["перевёл","перевела'","перевели'"],i:["переводи'ть","перевести'"]},
 zap:{n:["заполня'л","заполня'ла","заполня'ли"],s:["запо'лнил","запо'лнила","запо'лнили"],i:["заполня'ть","запо'лнить"]},
 myt:{n:["мыл","мы'ла","мы'ли"],s:["помы'л","помы'ла","помы'ли"],i:["мыть","помы'ть"]}
};
// объекты: o — винительный; k — можно ребёнку (Алишер); h — «большое» дело (можно «за два дня»); w — только эти подлежащие; noR — без повтора; noZ — без «за …» (только «наконец»)
const OB={
 chit:[{o:"кни'гу",k:1,h:1},{o:"статью'",h:1},{o:"письмо'",k:1},{o:"отчёт",h:1},{o:"текст",k:1}],
 pis:[{o:"письмо'",k:1},{o:"статью'",h:1},{o:"отчёт",h:1},{o:"докла'д",h:1}],
 del:[{o:"уро'ки",ko:1},{o:"рабо'ту",h:1},{o:"презента'цию",h:1},{o:"про'ект",h:1},{o:"докла'д",h:1}],
 smo:[{o:"фильм",k:1,noZ:1}],
 got:[{o:"у'жин"},{o:"обе'д"},{o:"суп"},{o:"сала'т"},{o:"пиро'г"}],
 res:[{o:"зада'чу",k:1},{o:"зада'чи",k:1}],
 pok:[{o:"пода'рок"},{o:"цветы'"},{o:"биле'ты"}],
 prov:[{o:"отчёт",h:1},{o:"перево'д",h:1},{o:"тетра'ди",w:["Кейт"]},{o:"гра'фик",w:["Кейт","Ре'за","Ре'за и Кейт"]},{o:"текст"}],
 isp:[{o:"текст"},{o:"перево'д",h:1},{o:"отчёт",h:1},{o:"гра'фик",w:["Кейт","Ре'за","Ре'за и Кейт"]}],
 ub:[{o:"ко'мнату",k:1},{o:"ку'хню",k:1},{o:"кварти'ру",h:1}],
 sti:[{o:"ве'щи"},{o:"оде'жду"}],
 pov:[{o:"слова'",k:1},{o:"уро'к",k:1}],
 per:[{o:"статью'",h:1},{o:"текст"},{o:"письмо'"}],
 zap:[{o:"анке'ту",noR:1}],
 myt:[{o:"посу'ду",k:1}]
};
const SUBJ=[{n:"Ноди'ра",g:1},{n:"Ахма'д",g:0},{n:"Кейт",g:1},{n:"Ре'за",g:0},{n:"Алише'р",g:0,kid:1},{n:"Мари'я",g:1},{n:"Друзья'",g:2},{n:"Ре'за и Кейт",g:2}];
// сигналы: P — процесс (НСВ), R — повтор (НСВ), S — результат (СВ)
const SP=["весь ве'чер","весь день","це'лый день","це'лый ве'чер","до'лго","два часа'","три часа'"];
const SR=["ка'ждый день","ка'ждый ве'чер","ча'сто","ре'дко","всегда'","обы'чно","иногда'"];
const SSL=["за час","за полчаса'","за два часа'","наконе'ц"];      // результат: «лёгкое» дело
const SSH=["за два дня","за три дня"];                             // результат: «большое» дело
const TYPE={P:["процесс","jarayon","process"],R:["повтор","takror","repetition"],S:["результат","natija","result"]};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // случайное предложение: {text(gap) , form, other, subj, verb, obj, sig, t}
 const sent=(force)=>{
  let v,ob,su,t,sg,tries=0;
  do{
   v=pk(Object.keys(V));ob=pk(OB[v]);su=pk(ob.w?SUBJ.filter(x=>ob.w.indexOf(x.n)>=0):ob.ko?SUBJ.filter(x=>x.kid):SUBJ);
   if(su.kid&&!ob.k&&!ob.ko)continue;
   t=force||pk(["P","R","S","P","R","S"]);
   if(t==="R"&&ob.noR)continue;
   if(t==="S"&&ob.noZ){sg="наконе'ц"}
   else if(t==="S"){sg=pk(ob.h?SSL.concat(SSH,SSH):SSL)}
   else sg=pk(t==="P"?SP:SR);
   break;
  }while(++tries<200);
  const aspS=t==="S";const F=aspS?V[v].s:V[v].n,O=aspS?V[v].n:V[v].s;
  const form=F[su.g],other=O[su.g];
  const wg=[0,1,2].filter(x=>x!==su.g).map(x=>F[x]).filter(x=>x!==form);
  const ADV=["до'лго","ча'сто","ре'дко","всегда'","обы'чно","иногда'","наконе'ц"];   // наречия-сигналы стоят в начале или после подлежащего
  const place=ADV.indexOf(sg)>=0?pk(["pre","mid"]):pk(["pre","post"]);
  const sn=place==="pre"&&su.n==="Друзья'"?"друзья'":su.n;
  const build=w=>place==="pre"?`${cap(sg)} ${sn} ${w} ${ob.o}.`:place==="mid"?`${su.n} ${sg} ${w} ${ob.o}.`:`${su.n} ${w} ${ob.o} ${sg}.`;
  return {v,ob,su,t,sg,form,other,wg,gap:build("…"),full:build(form),fullOther:build(other)};
 };
 const whyS=(s)=>Y(`«${s.sg}» — ${TYPE[s.t][0]}: ${s.form}.`,`«${s.sg}» — ${TYPE[s.t][1]}: ${s.form}.`,`«${s.sg}» — ${TYPE[s.t][2]}: ${s.form}.`);
 const B={};
 // --- выбор формы по сигналу
 B.sig=()=>{const s=sent();const opts=[s.form,s.other];
  if(pk([0,1])&&s.wg.length)opts.push(pk(s.wg));
  const m=mk(opts,s.form);
  return {t:"choice",q:[INF,s.gap],o:m.o,a:m.a,why:whyS(s)};
 };
 // --- вопрос к предложению
 B.q=()=>{const s=sent();const nsv=s.t!=="S";
  const qn=["что делал?","что делала?","что делали?"][s.su.g],qs=["что сделал?","что сделала?","что сделали?"][s.su.g];
  const m=mk([qn,qs],nsv?qn:qs);
  return {t:"choice",q:[INQ,s.full],o:m.o,a:m.a,why:Y(`${nsv?s.form:s.form}: ${nsv?"проце'сс или повто'р — что де'лал?":"результа'т — что сде'лал?"}`,`${s.form}: ${nsv?"jarayon yoki takror — что де'лал?":"natija — что сде'лал?"}`,`${s.form}: ${nsv?"process or repetition — что де'лал?":"result — что сде'лал?"}`)};
 };
 // --- процесс, результат или повтор
 B.mean=()=>{const s=sent();const opts=["процесс","результат","повтор"];
  const right=TYPE[s.t][0];const m=mk(opts,right);
  return {t:"choice",q:[INM,s.full],o:m.o,a:m.a,why:whyS(s)};
 };
 // --- пара
 const VK=Object.keys(V);
 B.pair=()=>{const v=pk(VK);const toS=pk([0,1]);const src=toS?V[v].n[0]:V[v].s[0],right=toS?V[v].s[0]:V[v].n[0];
  const others=sh(VK.filter(x=>x!==v)).slice(0,2).map(x=>toS?V[x].s[0]:V[x].n[0]);
  const m=mk([right,...others],right);
  return {t:"choice",q:[INP,`${src} → … ${toS?"(что сде'лал?)":"(что де'лал?)"}`],o:m.o,a:m.a,why:Y(`${V[v].n[0]} — ${V[v].s[0]}: готовая па'ра.`,`${V[v].n[0]} — ${V[v].s[0]}: tayyor juft.`,`${V[v].n[0]} — ${V[v].s[0]}: a ready pair.`)};
 };
 // --- род: -л, -ла, -ли (инфинитив задаёт вид)
 B.gen=()=>{const s=sent();const asp=s.t==="S"?1:0;const F=asp?V[s.v].s:V[s.v].n;
  const m=mk([F[0],F[1],F[2]],F[s.su.g]);
  const stem=s.gap.replace("…","… ("+V[s.v].i[asp]+")").replace(/\.$/,".");
  const sg=["erkak: «-л»","ayol: «-ла»","koʻplik: «-ли»"][s.su.g],en=["masculine: «-л»","feminine: «-ла»","plural: «-ли»"][s.su.g],ru=["м. р.: «-л»","ж. р.: «-ла»","мн. ч.: «-ли»"][s.su.g];
  return {t:"choice",q:[ING,stem],o:m.o,a:m.a,why:Y(`${s.su.n}: ${ru} — ${F[s.su.g]}.`,`${s.su.n}: ${sg} — ${F[s.su.g]}.`,`${s.su.n}: ${en} — ${F[s.su.g]}.`)};
 };
 // --- диалог: вопрос и ответ
 const QS=[["Ноди'ра",1],["Ахма'д",0],["Кейт",1],["Ре'за",0],["Мари'я",1],["Алише'р",0]];
 const QP=["весь ве'чер","це'лый день","два часа'","ка'ждый день","до'лго"],QSR=["за час","за день","за полчаса'","за два часа'"];
 const QV=["chit","pis","res","got","prov","ub","pov","per","isp","sti"];
 const QOB={chit:["статью'","кни'гу"],pis:["письмо'","статью'"],res:["зада'чи"],got:["у'жин","обе'д"],prov:["перево'д","отчёт"],ub:["кварти'ру","ко'мнату"],pov:["слова'"],per:["текст","статью'"],isp:["текст","перево'д"],sti:["ве'щи"]};
 const KIDQ={res:1,pov:1,ub:1};
 B.qa=()=>{let who,v;do{who=pk(QS);v=pk(QV)}while(who[0]==="Алише'р"&&!KIDQ[v]);
  const res=pk([0,1]);const g=who[1];
  const sig=res?pk(QSR):pk(QP);
  const qv=res?["сде'лал","сде'лала"][g]:["де'лал","де'лала"][g];
  const o=pk(QOB[v]);const F=V[v];
  const right=res?F.s[g]:F.n[g],other=res?F.n[g]:F.s[g];
  const m=mk([right,other],right);
  return {t:"choice",q:[INA,`— ${who[0]}, что ты ${qv} ${sig}? — Я … ${o}.`],o:m.o,a:m.a,why:Y(`Вопрос «что ты ${qv}?» — отве'т ${right}.`,`Savol «что ты ${qv}?» — javob ${right}.`,`The question «что ты ${qv}?» — the answer ${right}.`)};
 };
 // --- какое предложение верное
 B.sent=()=>{const s=sent();const m=mk([s.full,s.fullOther],s.full);
  return {t:"choice",q:INS,o:m.o,a:m.a,why:whyS(s)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Кейт","читала","статью","весь","вечер"],["Кейт читала статью весь вечер"]],
  [["Реза","перевёл","текст","за","два","дня"],["Реза перевёл текст за два дня"]],
  [["Алишер","каждый","день","повторял","слова"],["Алишер каждый день повторял слова"]],
  [["Нодира","наконец","написала","письмо"],["Нодира наконец написала письмо"]],
  [["Мария","долго","готовила","обед"],["Мария долго готовила обед"]],
  [["Друзья","убрали","квартиру","за","час"],["Друзья убрали квартиру за час"]],
  [["Ахмад","два","часа","смотрел","фильм"],["Ахмад два часа смотрел фильм"]],
  [["Кейт","часто","проверяла","тетради"],["Кейт часто проверяла тетради"]],
  [["Реза","исправил","текст","за","час"],["Реза исправил текст за час"]],
  [["Нодира","целый","день","убирала","комнату"],["Нодира целый день убирала комнату"]],
  [["Алишер","наконец","решил","задачу"],["Алишер наконец решил задачу"]],
  [["Мария","заполнила","анкету","за","полчаса"],["Мария заполнила анкету за полчаса"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глаго'л + что? + сигна'л. Сигна'л может стоя'ть в нача'ле.","Kim? + feʼl + nima? + signal. Signal gapning boshida ham turishi mumkin.","Who? + a verb + what? + a signal. The signal can stand at the beginning.")};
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
const STRS=["проверя'ть","исправля'ть","убира'ть","стира'ть","повторя'ть","переводи'ть","заполня'ть","презента'ция","статья'","гра'фик","анке'та","це'лый","про'ект","реша'ть","гото'вить","посмотре'ть","прочита'ть","написа'ть","пригото'вить","сде'лать"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(331);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["sig","Форма по сигналу","Signal boʻyicha shakl","Form by the signal"],["q","Вопрос к предложению","Gapga savol","Question to the sentence"],["mean","Процесс, результат, повтор","Jarayon, natija, takror","Process, result, repetition"],["pair","Пары","Juftlar","Pairs"],["gen","Род: -л, -ла, -ли","Jins: -л, -ла, -ли","Gender: -л, -ла, -ли"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["sent","Верное предложение","Toʻgʻri gap","The correct sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(g==="sent"&&o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("sig",22,()=>BT_.sig());
 addN("q",14,()=>BT_.q());
 addN("mean",16,()=>BT_.mean());
 addN("pair",14,()=>BT_.pair());
 addN("gen",12,()=>BT_.gen());
 addN("qa",14,()=>BT_.qa());
 addN("sent",12,()=>BT_.sent());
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
 [()=>B.sig(),()=>B.sig(),()=>B.sig(),()=>B.q(),()=>B.q(),()=>B.mean(),()=>B.mean(),()=>B.pair(),()=>B.pair(),()=>B.gen(),()=>B.gen(),()=>B.qa(),()=>B.qa(),()=>B.sent(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Реза работает в Ташкенте.",0,"В тексте: «Он работает в Ташкенте».","Matnda: «Он работает в Ташкенте».","In the text: «Он работает в Ташкенте».");
 tf("В среду начальник дал Резе статью.",1,"В тексте: «В понедельник начальник дал ему статью».","Matnda: «В понедельник начальник дал ему статью».","In the text: «В понедельник начальник дал ему статью».");
 tf("Реза переводил статью три дня.",0,"В тексте: «Реза переводил её три дня».","Matnda: «Реза переводил её три дня».","In the text: «Реза переводил её три дня».");
 tf("Реза проверял перевод утром.",1,"В тексте: «Вечером он долго проверял перевод».","Matnda: «Вечером он долго проверял перевод».","In the text: «Вечером он долго проверял перевод».");
 tf("Реза исправил текст за два часа.",1,"В тексте: «Он исправил текст за час».","Matnda: «Он исправил текст за час».","In the text: «Он исправил текст за час».");
 tf("В пятницу вечером Реза играл в шахматы.",0,"В тексте: «В пятницу вечером Реза играл в шахматы с другом».","Matnda: «В пятницу вечером Реза играл в шахматы с другом».","In the text: «В пятницу вечером Реза играл в шахматы с другом».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто дал Резе статью?",["Друг.","Начальник.","Коллега."],1,"В тексте: «В понедельник начальник дал ему статью».","Matnda: «В понедельник начальник дал ему статью».","In the text: «В понедельник начальник дал ему статью».");
 c("Сколько дней Реза переводил статью?",["Три дня.","Два дня.","Пять дней."],0,"В тексте: «Реза переводил её три дня».","Matnda: «Реза переводил её три дня».","In the text: «Реза переводил её три дня».");
 c("До какого часа Реза работал каждый день?",["До пяти часов.","До шести часов.","До семи часов."],1,"В тексте: «…работал в офисе до шести часов…».","Matnda: «…работал в офисе до шести часов…».","In the text: «…работал в офисе до шести часов…».");
 c("Что Реза часто пил в офисе?",["Кофе.","Воду.","Чай."],2,"В тексте: «…часто пил чай».","Matnda: «…часто пил чай».","In the text: «…часто пил чай».");
 c("Когда Реза перевёл статью?",["В понедельник.","В среду.","В пятницу."],1,"В тексте: «В среду Реза наконец перевёл статью».","Matnda: «В среду Реза наконец перевёл статью».","In the text: «В среду Реза наконец перевёл статью».");
 c("За сколько времени Реза исправил текст?",["За час.","За два часа.","За весь вечер."],0,"В тексте: «Он исправил текст за час».","Matnda: «Он исправил текст за час».","In the text: «Он исправил текст за час».");
 c("Кому Реза показал перевод?",["Другу.","Коллеге.","Начальнику."],2,"В тексте: «В четверг Реза показал перевод начальнику».","Matnda: «В четверг Реза показал перевод начальнику».","In the text: «В четверг Реза показал перевод начальнику».");
 c("Что Реза делал в пятницу вечером?",["Переводил статью.","Играл в шахматы.","Проверял перевод."],1,"В тексте: «В пятницу вечером Реза играл в шахматы с другом».","Matnda: «В пятницу вечером Реза играл в шахматы с другом».","In the text: «В пятницу вечером Реза играл в шахматы с другом».");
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
 debug:{bank,buildTRKI,resolve,V,OB,STRS}
};
});

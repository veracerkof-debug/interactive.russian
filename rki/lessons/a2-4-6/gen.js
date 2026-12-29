/* Генераторы урока A2-4.6 «Другие пары и итог модуля» (итог модуля A2-4 «Делаю и сделал»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих (A1-0 … A2-4.3).
   Правило: в каждом задании ровно один верный ответ. Вид выбирается ТОЛЬКО по сигналу в предложении: «каждый день», «часто», «всегда», «обычно», «долго» — процесс; «сначала … а потом …» (второе действие — результат), «за час», «за пять минут» — результат; «вчера» + «за …» — прошедшее СВ; «завтра» — будущее СВ.
   Будущее СВ — «как настоящее»: возьму, скажу, положу, поймаю, сяду, лягу (+ прочитает, напишет …). «Буду + СВ» не используется. Вид в инфинитиве — только по сигналам «начал», «закончил», «весь вечер», «за час».
   Ударение: знак подставляет словарь LESSON.stress (одно ударение на слово); в вариантах «Что делал?» и подсказках исходные слова — без знаков. Не берутся: омографы (письма, окна, слова, дома), слова с двумя допустимыми ударениями.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INT=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INW=IN("Напиши'те глаго'л в бу'дущем вре'мени.","Feʼlni kelasi zamonda yozing.","Write the verb in the future.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const PP=["Вы'берите па'ру.","Juftlikni tanlang.","Choose the pair."];
/* ---------- данные ---------- */
const SUBJ=[{n:"Нодира",f:1},{n:"Ахмад"},{n:"Алишер"},{n:"Мария",f:1},{n:"Кейт",f:1},{n:"Ержан"}];
const PLS=[{n:"Нодира и Ахмад",pl:1},{n:"Ахмад и Алишер",pl:1},{n:"Мария и Кейт",pl:1}];
const ALLS=[...SUBJ,...PLS];
const idx=s=>s.pl?2:(s.f?1:0);
// шесть пар урока: ns/sv — [инфинитив, он, она, они]; fu — будущее СВ (я, ты, он, мы, вы, они)
const N6=[
 {id:"take",ns:["брать","брал","брала","брали"],sv:["взять","взял","взяла","взяли"],fu:["возьму","возьмёшь","возьмёт","возьмём","возьмёте","возьмут"],o:["книгу в библиотеке","хлеб в магазине","билет на вокзале"],oF:[]},
 {id:"say",ns:["говорить","говорил","говорила","говорили"],sv:["сказать","сказал","сказала","сказали"],fu:["скажу","скажешь","скажет","скажем","скажете","скажут"],o:["«привет»","«спасибо»","«до свидания»"],oF:[]},
 {id:"put",ns:["класть","клал","клала","клали"],sv:["положить","положил","положила","положили"],fu:["положу","положишь","положит","положим","положите","положат"],o:["ключ на стол","книгу на стол","сумку на диван"],oF:[]},
 {id:"catch",ns:["ловить","ловил","ловила","ловили"],sv:["поймать","поймал","поймала","поймали"],fu:["поймаю","поймаешь","поймает","поймаем","поймаете","поймают"],o:["мяч","такси"],oF:[]},
 {id:"sit",ns:["садиться","садился","садилась","садились"],sv:["сесть","сел","села","сели"],fu:["сяду","сядешь","сядет","сядем","сядете","сядут"],o:["на стул","на диван","за стол","в автобус"],oF:[]},
 {id:"lie",ns:["ложиться","ложился","ложилась","ложились"],sv:["лечь","лёг","легла","легли"],fu:["лягу","ляжешь","ляжет","ляжем","ляжете","лягут"],o:["на диван","на кровать"],oF:["спать в 10 часов"]}
];
// пять пар из 4.1 (для вопросов о времени и инфинитиве): 3 л. будущего — fu3
const OV=[
 {id:"read",ns:["читать","читал","читала"],sv:["прочитать","прочитал","прочитала"],fu3:"прочитает",o:["книгу","рассказ"],dur:["час","два часа","три часа"],long:1},
 {id:"write",ns:["писать","писал","писала"],sv:["написать","написал","написала"],fu3:"напишет",o:["письмо"],dur:["час","два часа","десять минут"],long:1},
 {id:"do",ns:["делать","делал","делала"],sv:["сделать","сделал","сделала"],fu3:"сделает",o:["упражнение","работу"],dur:["час","два часа","десять минут"],long:1},
 {id:"look",ns:["смотреть","смотрел","смотрела"],sv:["посмотреть","посмотрел","посмотрела"],fu3:"посмотрит",o:["фильм"],dur:["два часа","три часа"],long:1},
 {id:"buy",ns:["покупать","покупал","покупала"],sv:["купить","купил","купила"],fu3:"купит",o:["билет","хлеб"],dur:["пять минут","десять минут"],long:0}
];
// пары для вопроса «выберите пару» (включая пары 4.4–4.5 — готовыми парами)
const ALLP=[...N6.map(v=>[v.ns[0],v.sv[0]]),...OV.map(v=>[v.ns[0],v.sv[0]]),["звонить","позвонить"],["платить","заплатить"],["решать","решить"],["открывать","открыть"]];
// второе действие в цепочке «сначала … а потом …»: [он, она, они, объект]
const SA=[["открыл","открыла","открыли","окно"],["прочитал","прочитала","прочитали","письмо"],["написал","написала","написали","письмо"],["сделал","сделала","сделали","упражнение"]];
// «я, ты, он, мы, вы, они» для будущего: t — слово, i — номер формы
const FS=[{t:"я",i:0},{t:"ты",i:1},{t:"он",i:2},{t:"она",i:2},{t:"мы",i:3},{t:"вы",i:4},{t:"они",i:5},{t:"Нодира",i:2},{t:"Алишер",i:2},{t:"Кейт",i:2},{t:"Нодира и Ахмад",i:5}];
const form6=(v,asp,s)=>(asp?v.sv:v.ns)[1+idx(s)];
// предложение с глаголом из N6: {t с «{V}», v, s, o, asp, sg}
function sent6(pk,asp,opt){
 opt=opt||{};
 const v=pk(opt.v?N6.filter(x=>x.id===opt.v):N6);
 const s=pk(ALLS);
 const o=pk(v.o);
 if(asp===0){
  const sg=pk(["каждый день","часто","всегда","обычно"]);
  const t=sg==="каждый день"?`Каждый день ${s.n} {V} ${o}.`:sg==="часто"?`${s.n} часто {V} ${o}.`:sg==="всегда"?`${s.n} всегда {V} ${o}.`:`Обычно ${s.n} {V} ${o}.`;
  return {t,v,s,o,asp,sg};
 }
 const a=pk(SA);
 return {t:`Сначала ${s.n} {V} ${o}, а потом ${a[idx(s)]} ${a[3]}.`,v,s,o,asp,sg:"сначала … а потом …"};
}
const fill6=x=>x.t.replace("{V}",form6(x.v,x.asp,x.s));
const hole=x=>x.t.replace("{V}","…");
const SIGWHY=x=>x.asp===0
 ?Y(`«${x.sg}» — процесс, повторение: ${form6(x.v,0,x.s)}.`,`«${x.sg}» — jarayon, takrorlanish: ${form6(x.v,0,x.s)}.`,`«${x.sg}» — a process, repetition: ${form6(x.v,0,x.s)}.`)
 :Y(`«сначала … а потом …» — результат: ${form6(x.v,1,x.s)}.`,`«сначала … а потом …» — natija: ${form6(x.v,1,x.s)}.`,`«сначала … а потом …» — a result: ${form6(x.v,1,x.s)}.`);
// ударение: слова без омографов и без двух допустимых ударений (знаки стоят в самих словах)
const STRS=["взяла'","сказа'л","положи'л","пойма'л","легла'","ся'дет","ля'жет","возьму'","скажу'","положу'","пойма'ю","ложи'ться","сади'ться","кла'сть","лови'ть","сказа'ть","положи'ть","пойма'ть"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- форма по сигналу (процесс / результат), пары урока
 B.sg=(asp)=>{const a=asp===undefined?pk([0,1]):asp;const x=sent6(pk,a);const m=mk([form6(x.v,0,x.s),form6(x.v,1,x.s)],form6(x.v,a,x.s));
  return {t:"choice",q:[INF,hole(x)],o:m.o,a:m.a,why:SIGWHY(x)}};
 // --- прошедшее: он, она, они (один вид в рамке)
 B.ps=()=>{const a=pk([0,1]);const v=pk(N6);const s=pk(ALLS);const o=pk(v.o);const fr=a===0?`Каждый день ${s.n} … ${o}.`:`Вчера ${s.n} … ${o}.`;
  const forms=[1,2,3].map(i=>(a?v.sv:v.ns)[i]);const m=mk(forms,(a?v.sv:v.ns)[1+idx(s)]);
  const who=s.pl?["они","-ли"]:s.f?["она","-ла"]:["он","-л"];
  return {t:"choice",q:[INF,fr],o:m.o,a:m.a,why:Y(`${s.n} — ${who[0]}: ${(a?v.sv:v.ns)[1+idx(s)]}.`,`${s.n} — ${who[0]}: ${(a?v.sv:v.ns)[1+idx(s)]}.`,`${s.n} — ${who[0]}: ${(a?v.sv:v.ns)[1+idx(s)]}.`)}};
 // --- будущее: выбор формы
 B.fc=()=>{const v=pk(N6);const p=pk(FS);const o=pk([...v.o,...v.oF]);const right=v.fu[p.i];
  const others=sh([...new Set(v.fu.filter(f=>f!==right))]).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[INF,`Завтра ${p.t} … ${o}.`],o:m.o,a:m.a,why:Y(`«Завтра» — будущее; «${p.t}»: ${right}.`,`«Завтра» — kelasi zamon; «${p.t}»: ${right}.`,`«Завтра» — the future; «${p.t}»: ${right}.`)}};
 // --- будущее: ввод
 B.fu=()=>{const v=pk(N6);const p=pk(FS);const o=pk([...v.o,...v.oF]);const right=v.fu[p.i];
  return {t:"type",q:[INW,`Завтра ${p.t} … ${o}. (${v.sv[0]})`],a:[right],why:Y(`«Завтра» — будущее; «${p.t}»: ${right}.`,`«Завтра» — kelasi zamon; «${p.t}»: ${right}.`,`«Завтра» — the future; «${p.t}»: ${right}.`)}};
 // --- вчера, завтра, каждый день: три формы (пары 4.1)
 B.vt=(k0)=>{const k=k0!==undefined?k0%3:pk([0,1,2]);const v=pk(OV);const s=pk(SUBJ);const o=pk(v.o);const f=s.f?2:1;const d=pk(v.dur);
  const ns=v.ns[f],sv=v.sv[f],fu=v.fu3;let fr,right,why;
  if(k===0){if(v.long){fr=`Вчера ${s.n} долго … ${o}.`;why=Y(`«вчера … долго» — процесс: ${ns}.`,`«вчера … долго» — jarayon: ${ns}.`,`«вчера … долго» — a process: ${ns}.`)}else{fr=`Каждый день ${s.n} … ${o}.`;why=Y(`«каждый день» — процесс: ${ns}.`,`«каждый день» — jarayon: ${ns}.`,`«каждый день» — a process: ${ns}.`)}right=ns}
  else if(k===1){fr=`Вчера ${s.n} … ${o} за ${d}.`;right=sv;why=Y(`«вчера … за ${d}» — результат в прошлом: ${sv}.`,`«вчера … за ${d}» — oʻtgan zamondagi natija: ${sv}.`,`«вчера … за ${d}» — a result in the past: ${sv}.`)}
  else{fr=`Завтра ${s.n} … ${o} за ${d}.`;right=fu;why=Y(`«завтра» — будущее: ${fu}.`,`«завтра» — kelasi zamon: ${fu}.`,`«завтра» — the future: ${fu}.`)}
  const m=mk([ns,sv,fu],right);return {t:"choice",q:[INF,fr],o:m.o,a:m.a,why}};
 // --- вид в инфинитиве: начал, закончил, весь вечер, за час
 B.inf=()=>{const v=pk(OV.filter(x=>x.id!=="buy"));const s=pk(SUBJ);const o=pk(v.o);const k=pk([0,1,2,3]);let fr,asp,why;
  const nach=s.f?"начала":"начал",zak=s.f?"закончила":"закончил";
  if(k===0){fr=`${s.n} ${nach} … ${o}.`;asp=0;why=Y(`После «${nach}» — что делать: ${v.ns[0]}.`,`«${nach}» dan keyin — «что делать?»: ${v.ns[0]}.`,`After «${nach}» — «что делать?»: ${v.ns[0]}.`)}
  else if(k===1){fr=`${s.n} ${zak} … ${o}.`;asp=0;why=Y(`После «${zak}» — что делать: ${v.ns[0]}.`,`«${zak}» dan keyin — «что делать?»: ${v.ns[0]}.`,`After «${zak}» — «что делать?»: ${v.ns[0]}.`)}
  else if(k===2){fr=`${s.n} хочет … ${o} весь вечер.`;asp=0;why=Y(`«весь вечер» — процесс: ${v.ns[0]}.`,`«весь вечер» — jarayon: ${v.ns[0]}.`,`«весь вечер» — a process: ${v.ns[0]}.`)}
  else{const d=pk(v.dur);fr=`${s.n} хочет … ${o} за ${d}.`;asp=1;why=Y(`«за ${d}» — результат: ${v.sv[0]}.`,`«за ${d}» — natija: ${v.sv[0]}.`,`«за ${d}» — a result: ${v.sv[0]}.`)}
  const m=mk([v.ns[0],v.sv[0]],asp?v.sv[0]:v.ns[0]);return {t:"choice",q:[INF,fr],o:m.o,a:m.a,why}};
 // --- пара: вторая форма
 B.pr=()=>{const p=pk(ALLP);const dir=pk([0,1]);const from=p[dir],to=p[1-dir];
  const others=sh(ALLP.filter(x=>x!==p)).slice(0,2).map(x=>x[1-dir]);
  const m=mk([to,...others],to);
  return {t:"choice",q:[IN(PP[0],PP[1],PP[2]),`${from} — …`],o:m.o,a:m.a,why:Y(`Пара: ${p[0]} — ${p[1]}.`,`Juftlik: ${p[0]} — ${p[1]}.`,`The pair: ${p[0]} — ${p[1]}.`)}};
 // --- впиши глагол (ввод): в скобках — пара
 B.vf=()=>{const a=pk([0,1]);const x=sent6(pk,a);const f=form6(x.v,a,x.s);
  return {t:"type",q:[INV,`${hole(x)} (${x.v.ns[0]} / ${x.v.sv[0]})`],a:[f],why:SIGWHY(x)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0%3:pk([0,1,2]);const v=pk(N6);const o=pk(v.o);
  if(k===0){const s=pk(ALLS);const f=form6(v,0,s);return {t:"order",q:INO,w:["Каждый день",s.n,f,o],a:[`Каждый день ${s.n} ${f} ${o}`,`${s.n} каждый день ${f} ${o}`],end:".",why:Y(`«каждый день» — процесс: ${f}.`,`«каждый день» — jarayon: ${f}.`,`«каждый день» — a process: ${f}.`)}}
  if(k===1){const s=pk(ALLS);const f=form6(v,1,s);return {t:"order",q:INO,w:["Вчера",s.n,f,o],a:[`Вчера ${s.n} ${f} ${o}`,`${s.n} вчера ${f} ${o}`],end:".",why:Y(`«вчера» — результат: ${f}.`,`«вчера» — natija: ${f}.`,`«вчера» — a result: ${f}.`)}}
  const p=pk(FS.filter(x=>x.t!=="ты"));const f=v.fu[p.i];return {t:"order",q:INO,w:["Завтра",p.t,f,o],a:[`Завтра ${p.t} ${f} ${o}`,`${p.t} завтра ${f} ${o}`],end:".",why:Y(`«завтра» — будущее: ${f}.`,`«завтра» — kelasi zamon: ${f}.`,`«завтра» — the future: ${f}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеёиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(246);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const M=m=>m.map((s,i)=>i?s:s).map(s=>A(s));
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["sg","Фо'рма по сигна'лу","Signal boʻyicha shakl","The form by the signal"],["ps","Проше'дшее: он, она', они'","Oʻtgan zamon: он, она', они'","The past: он, она', они'"],["fc","Бу'дущее: вы'берите фо'рму","Kelasi zamon: shaklni tanlang","The future: choose the form"],["fu","Бу'дущее: напиши'те","Kelasi zamon: yozing","The future: type"],["vt","Вчера', за'втра, ка'ждый день","Kecha, ertaga, har kuni","Yesterday, tomorrow, every day"],["inf","Хочу', нача'л","Хочу', нача'л","Хочу', нача'л"],["pr","Па'ра глаго'лов","Feʼllar juftligi","The verb pair"],["vf","Впиши'те глаго'л","Feʼlni yozing","Type the verb"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]].map(m=>m.map(A));
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("sg",14,k=>BT_.sg(k%2));
 addN("ps",14,()=>BT_.ps());
 addN("fc",14,()=>BT_.fc());
 addN("fu",14,()=>BT_.fu());
 addN("vt",14,k=>BT_.vt(k));
 addN("inf",14,()=>BT_.inf());
 addN("pr",14,()=>BT_.pr());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord(k));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 // позиция верного ответа в тренажёре — по кругу, а не как выпало
 const cnt={};
 out.forEach(q=>{if(q.t==="choice"&&Array.isArray(q.o)&&q.a!=null&&q.a>=0&&!q.ns){const k=q.g+":"+q.o.length;const t=(cnt[k]=(cnt[k]||0))%q.o.length;cnt[k]++;const o=q.o.slice();const v=o[q.a];o[q.a]=o[t];o[t]=v;q.o=o;q.a=t}});
 return out;
}
/* ---------- тест урока: 17 вопросов на весь модуль (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<80;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.sg(0),()=>B.sg(1),()=>B.ps(),()=>B.ps(),()=>B.fc(),()=>B.fc(),()=>B.vt(0),()=>B.vt(1),()=>B.vt(2),()=>B.inf(),()=>B.inf(),()=>B.pr(),()=>B.vf(),()=>B.fu(),()=>B.ord(rnd([0,1,2])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ержан. Я работаю в Ташкенте. Каждый день я говорил по телефону. Вчера я долго делал работу. Потом я взял ключ и положил его на стол. Сегодня я поймал такси за пять минут. Завтра я скажу «до свидания» и лягу спать в 10 часов.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ержан работает в Ташкенте.",0,"В тексте: «Я работаю в Ташкенте».","Matnda: «Я работаю в Ташкенте».","In the text: «Я работаю в Ташкенте».");
 tf("Вчера Ержан поймал такси.",1,"В тексте: «Сегодня я поймал такси за пять минут».","Matnda: «Сегодня я поймал такси за пять минут».","In the text: «Сегодня я поймал такси за пять минут».");
 tf("Каждый день Ержан говорил по телефону.",0,"В тексте: «Каждый день я говорил по телефону».","Matnda: «Каждый день я говорил по телефону».","In the text: «Каждый день я говорил по телефону».");
 tf("Ержан положил ключ на диван.",1,"В тексте: «Я взял ключ и положил его на стол».","Matnda: «Я взял ключ и положил его на стол».","In the text: «Я взял ключ и положил его на стол».");
 tf("Завтра Ержан ляжет спать в 11 часов.",1,"В тексте: «Завтра я … лягу спать в 10 часов».","Matnda: «Завтра я … лягу спать в 10 часов».","In the text: «Завтра я … лягу спать в 10 часов».");
 tf("Ержан поймал такси за пять минут.",0,"В тексте: «Я поймал такси за пять минут».","Matnda: «Я поймал такси за пять минут».","In the text: «Я поймал такси за пять минут».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где работает Ержан?",["В Самарканде.","В Ташкенте.","В Лондоне."],1,"В тексте: «Я работаю в Ташкенте».","Matnda: «Я работаю в Ташкенте».","In the text: «Я работаю в Ташкенте».");
 c("Что Ержан делал каждый день?",["Говорил по телефону.","Ловил такси.","Читал книгу."],0,"В тексте: «Каждый день я говорил по телефону».","Matnda: «Каждый день я говорил по телефону».","In the text: «Каждый день я говорил по телефону».");
 c("Что Ержан долго делал вчера?",["Читал книгу.","Смотрел фильм.","Делал работу."],2,"В тексте: «Вчера я долго делал работу».","Matnda: «Вчера я долго делал работу».","In the text: «Вчера я долго делал работу».");
 c("Что Ержан положил на стол?",["Телефон.","Ключ.","Книгу."],1,"В тексте: «Я взял ключ и положил его на стол».","Matnda: «Я взял ключ и положил его на стол».","In the text: «Я взял ключ и положил его на стол».");
 c("Что Ержан поймал сегодня?",["Мяч.","Билет.","Такси."],2,"В тексте: «Сегодня я поймал такси за пять минут».","Matnda: «Сегодня я поймал такси за пять минут».","In the text: «Сегодня я поймал такси за пять минут».");
 c("За сколько минут Ержан поймал такси?",["За три минуты.","За пять минут.","За десять минут."],1,"В тексте: «за пять минут».","Matnda: «за пять минут».","In the text: «за пять минут».");
 c("Что Ержан скажет завтра?",["«Привет».","«Спасибо».","«До свидания»."],2,"В тексте: «Завтра я скажу «до свидания»».","Matnda: «Завтра я скажу «до свидания»».","In the text: «Завтра я скажу «до свидания»».");
 c("Во сколько Ержан ляжет спать завтра?",["В 9 часов.","В 11 часов.","В 10 часов."],2,"В тексте: «лягу спать в 10 часов».","Matnda: «лягу спать в 10 часов».","In the text: «лягу спать в 10 часов».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что зна́чит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что зна́чит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,N6,OV,SUBJ,ALLP,STRS,sent6,FS}
};
});

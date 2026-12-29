/* Генераторы урока A2-4.4 «Приставка делает результат» (модуль A2-4 «Делаю и сделал»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Форма глагола выбирается ТОЛЬКО по словам в предложении: «долго», «каждый день», «часто», «час/два часа» (без «за») — процесс (читала); «за час», «за пять минут» — результат (прочитала); «уже» берётся только с «готово/готов/чистая»; «завтра» + форма «что сделать?» — будущее («приготовлю»).
   Видовые пары — только готовыми парами по приставкам; «буду + СВ» и спряжение СВ (кроме готовых форм «я») не используются.
   Не берутся: «долго» и длительность с «платить», «звонить» (результат у них — только «Билет готов. … уже заплатила за него» и диалоги); «Сначала … а потом …» как сигнал результата не используется; изолированные вопросы на ударение с омографами и двумя допустимыми ударениями; задания на выбор приставки из нескольких (почитать, вычитать, причитать, считать — настоящие слова): приставку ученик пишет сам.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); в вариантах и подсказках исходные слова — без знаков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INPF=IN("Напиши'те приста'вку.","Old qoʻshimchani yozing.","Type the prefix.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// герои: f — женщина (-ла); рабочие — безымянные, мн. ч. (-ли); nl — написание в середине предложения
const SUBJ=[{n:"Нодира",f:1},{n:"Ахмад"},{n:"Алишер"},{n:"Мария",f:1},{n:"Кейт",f:1},{n:"Ержан"}];
const PLS=[{n:"Рабочие",nl:"рабочие",pl:1}];
const NL=s=>s.nl||s.n;
const IDX=s=>s.pl?3:s.f?2:1;
// nores — глагол без предложения «за N минут» (платить, звонить): результат — только в упражнениях с «готов» и в диалогах; alt — другие верные приставки (принимаются при вводе)
// пары: nsv/sv — [инфинитив, он, она, они]; pf — приставка; o — объекты; dur — «за …» (СВ); ndur — длительность без «за» (НСВ); sg — разрешённые слова процесса; s — кто делает; fut — форма «я»
const SIG4=["dolgo","kazhd","chasto","dur"];
const V=[
 {id:"read",nsv:["читать","читал","читала","читали"],sv:["прочитать","прочитал","прочитала","прочитали"],pf:"про",alt:[],fut:"прочитаю",s:SUBJ,o:["книгу","рассказ"],dur:["час","два часа","три часа"],ndur:["час","два часа","три часа","весь вечер","весь день"],sg:SIG4},
 {id:"write",nsv:["писать","писал","писала","писали"],sv:["написать","написал","написала","написали"],pf:"на",alt:["за"],fut:"напишу",s:SUBJ,o:["письмо"],dur:["час","два часа","десять минут"],ndur:["час","два часа","весь вечер","весь день"],sg:SIG4},
 {id:"do",nsv:["делать","делал","делала","делали"],sv:["сделать","сделал","сделала","сделали"],pf:"с",fut:"сделаю",s:SUBJ,o:["упражнение","работу","задание"],dur:["час","два часа","десять минут"],ndur:["час","два часа","три часа","весь вечер","весь день"],sg:SIG4},
 {id:"look",nsv:["смотреть","смотрел","смотрела","смотрели"],sv:["посмотреть","посмотрел","посмотрела","посмотрели"],pf:"по",alt:["про"],fut:"посмотрю",s:SUBJ,o:["фильм","фотографии"],dur:["час","два часа","три часа"],ndur:["час","два часа","три часа","весь вечер"],sg:SIG4},
 {id:"learn",nsv:["учить","учил","учила","учили"],sv:["выучить","выучил","выучила","выучили"],pf:"вы",alt:["за"],fut:"выучу",s:SUBJ,o:["слова","стихотворение"],dur:["час","два часа","день"],ndur:["час","два часа","весь вечер"],sg:SIG4},
 {id:"build",nsv:["строить","строил","строила","строили"],sv:["построить","построил","построила","построили"],pf:"по",alt:["вы"],fut:"построю",s:PLS,o:["мост","дом"],dur:["год","два года","три года"],ndur:["два года","три года"],sg:["dolgo","kazhd","dur"],nofut:1},
 {id:"cook",nsv:["готовить","готовил","готовила","готовили"],sv:["приготовить","приготовил","приготовила","приготовили"],pf:"при",fut:"приготовлю",s:SUBJ,o:["обед","ужин","пирог"],dur:["час","два часа","сорок минут"],ndur:["час","два часа","весь день"],sg:SIG4},
 {id:"pay",nsv:["платить","платил","платила","платили"],sv:["заплатить","заплатил","заплатила","заплатили"],pf:"за",alt:["о"],fut:"заплачу",s:SUBJ,o:["за билет","за обед","за чай"],dur:[],ndur:[],sg:["kazhd","chasto"],nores:1},
 {id:"call",nsv:["звонить","звонил","звонила","звонили"],sv:["позвонить","позвонил","позвонила","позвонили"],pf:"по",fut:"позвоню",s:SUBJ,o:["маме и папе"],dur:[],ndur:[],sg:["kazhd","chasto"],nores:1},
 {id:"wash",nsv:["мыть","мыл","мыла","мыли"],sv:["помыть","помыл","помыла","помыли"],pf:"по",alt:["вы"],fut:"помою",s:SUBJ,o:["посуду","окно","машину"],dur:["десять минут","двадцать минут","час"],ndur:["десять минут","двадцать минут","час"],sg:SIG4},
 {id:"photo",nsv:["фотографировать","фотографировал","фотографировала","фотографировали"],sv:["сфотографировать","сфотографировал","сфотографировала","сфотографировали"],pf:"с",fut:"сфотографирую",s:SUBJ,o:["мост","вокзал","парк","площадь"],dur:["пять минут","десять минут","час"],ndur:["час","два часа","весь день"],sg:SIG4}
];
const form=(v,asp,s)=>(asp?v.sv:v.nsv)[IDX(s)];
// предложение: возвращает {t:строка с «{V}», v, s, o, asp:0|1, sg}
function sent(pk,asp,opt){
 opt=opt||{};
 const v=pk(V.filter(x=>opt.v?x.id===opt.v:(asp===1?!x.nores:true)));
 const s=pk(v.s);
 const o=pk(v.o);
 if(asp===0){
  const fr=pk(v.sg);
  let t,sg;
  if(fr==="dolgo"){t=`Вчера ${NL(s)} долго {V} ${o}.`;sg="долго"}
  else if(fr==="kazhd"){t=`Каждый день ${NL(s)} {V} ${o}.`;sg="каждый день"}
  else if(fr==="chasto"){t=`${s.n} часто {V} ${o}.`;sg="часто"}
  else{const d=pk(v.ndur);t=`${s.n} {V} ${o} ${d}.`;sg=d}
  return {t,v,s,o,asp,sg};
 }
 const d=pk(v.dur);
 return {t:`${s.n} {V} ${o} за ${d}.`,v,s,o,asp,sg:"за "+d,d};
}
const fill=(x,asp)=>x.t.replace("{V}",form(x.v,asp===undefined?x.asp:asp,x.s));
const hole=x=>x.t.replace("{V}","…");
const SIGWHY=(x)=>{
 if(x.asp===0)return Y(`«${x.sg}» — процесс, повторение: ${form(x.v,0,x.s)}.`,`«${x.sg}» — jarayon, takrorlanish: ${form(x.v,0,x.s)}.`,`«${x.sg}» — a process, repetition: ${form(x.v,0,x.s)}.`);
 return Y(`«${x.sg}» — результат: ${form(x.v,1,x.s)}.`,`«${x.sg}» — natija: ${form(x.v,1,x.s)}.`,`«${x.sg}» — a result: ${form(x.v,1,x.s)}.`);
};
// «уже» только вместе с «готово»: rd — готовый результат; pr — местоимение; s — кто
const UR=[
 {v:"write",o:"письмо",pr:"его",rd:"Письмо готово."},
 {v:"do",o:"работу",pr:"её",rd:"Работа готова."},
 {v:"do",o:"упражнение",pr:"его",rd:"Упражнение готово."},
 {v:"do",o:"задание",pr:"его",rd:"Задание готово."},
 {v:"cook",o:"обед",pr:"его",rd:"Обед готов."},
 {v:"cook",o:"ужин",pr:"его",rd:"Ужин готов."},
 {v:"cook",o:"пирог",pr:"его",rd:"Пирог готов."},
 {v:"build",o:"мост",pr:"его",rd:"Мост готов."},
 {v:"build",o:"дом",pr:"его",rd:"Дом готов."},
 {v:"wash",o:"посуду",pr:"её",rd:"Посуда чистая."},
 {v:"pay",o:"билет",pr:"за него",rd:"Билет готов."}
];
const VBY=Object.fromEntries(V.map(v=>[v.id,v]));
// «завтра я …»: объекты для глаголов с формой «я»
const FUTV=V.filter(v=>!v.nofut);
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["звони'ть","позвони'ть","плати'ть","заплати'ть","гото'вить","пригото'вить","стро'ить","постро'ить","помы'ть","фотографи'ровать","сфотографи'ровать","вы'учить","прочита'ть","написа'ть"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- выбор формы по словам: две формы (нсв / св)
 B.sg=(asp)=>{const a=asp===undefined?pk([0,1]):asp;const x=sent(pk,a);const o=[form(x.v,0,x.s),form(x.v,1,x.s)];const m=mk(o,form(x.v,a,x.s));
  return {t:"choice",q:[INF,hole(x)],o:m.o,a:m.a,why:SIGWHY(x)}};
 // --- вопрос к предложению: что делал / что сделал / что делает (3 варианта)
 B.qv=()=>{const a=pk([0,1]);const x=sent(pk,a);const s=x.s;
  const qd=s.pl?"Что делали?":s.f?"Что делала?":"Что делал?",qs=s.pl?"Что сделали?":s.f?"Что сделала?":"Что сделал?",qn=s.pl?"Что делают?":"Что делает?";
  const m=mk([qd,qs,qn],a===0?qd:qs);
  return {t:"choice",q:[INQ,fill(x)],o:m.o,a:m.a,why:a===0?Y(`«${x.sg}» — процесс: ${qd}`,`«${x.sg}» — jarayon: ${qd}`,`«${x.sg}» — a process: ${qd}`):Y(`«${x.sg}» — результат: ${qs}`,`«${x.sg}» — natija: ${qs}`,`«${x.sg}» — a result: ${qs}`)}};
 // --- пара: вторая форма
 B.pr=()=>{const v=pk(V);const dir=pk([0,1]);const from=v[dir===0?"nsv":"sv"][0],to=v[dir===0?"sv":"nsv"][0];
  const others=sh(V.filter(x=>x!==v)).slice(0,2).map(x=>x[pk([0,1])===0?"nsv":"sv"][0]);
  const m=mk([to,...others],to);
  return {t:"choice",q:[IN("Вы'берите па'ру.","Juftlikni tanlang.","Choose the pair."),`${from} — …`],o:m.o,a:m.a,
   why:Y(`Пара: ${v.nsv[0]} — ${v.sv[0]}.`,`Juftlik: ${v.nsv[0]} — ${v.sv[0]}.`,`The pair: ${v.nsv[0]} — ${v.sv[0]}.`)}};
 // --- приставка: ученик пишет сам (выбор из нескольких дал бы настоящие слова: почитать, вычитать, причитать …)
 B.pf=()=>{const v=pk(V);const w=v.nsv[0];
  return {t:"type",q:[INPF,`${w} — …${w}`],a:[v.pf,v.pf+"-",...(v.alt||[]),...(v.alt||[]).map(x=>x+"-")],ns:1,
   why:Y(`Пара: ${w} — ${v.sv[0]} (${v.pf}-).`,`Juftlik: ${w} — ${v.sv[0]} (${v.pf}-).`,`The pair: ${w} — ${v.sv[0]} (${v.pf}-).`)}};
 // --- процесс или результат
 B.rs=()=>{const a=pk([0,1]);const x=sent(pk,a);const m=mk(["процесс","результат"],a===0?"процесс":"результат");
  return {t:"choice",q:[IN("Вы'берите: проце'сс и'ли результа'т?","Tanlang: jarayonmi yoki natijami?","Choose: a process or a result?"),fill(x)],o:m.o,a:m.a,why:SIGWHY(x)}};
 // --- «уже» + «готово»
 B.ur=()=>{const u=pk(UR);const v=VBY[u.v];const s=pk(v.s);const o=[form(v,0,s),form(v,1,s)];const m=mk(o,form(v,1,s));
  return {t:"choice",q:[INF,`${u.rd} ${s.n} уже … ${u.pr}.`],o:m.o,a:m.a,
   why:Y(`«${u.rd.replace(".","")}» и «уже» — результат: ${form(v,1,s)}.`,`«${u.rd.replace(".","")}» va «уже» — natija: ${form(v,1,s)}.`,`«${u.rd.replace(".","")}» and «уже» — a result: ${form(v,1,s)}.`)}};
 // --- завтра: готовая форма «я» (3 варианта: будущее СВ, прошедшее СВ, прошедшее НСВ)
 B.ft=()=>{const v=pk(FUTV);const o=pk(v.o);
  const m=mk([v.fut,v.sv[1],v.nsv[1]],v.fut);
  return {t:"choice",q:[INF,`Завтра я … ${o}.`],o:m.o,a:m.a,
   why:Y(`«Завтра» — будущее: ${v.fut}.`,`«Завтра» — kelasi zamon: ${v.fut}.`,`«Завтра» — the future: ${v.fut}.`)}};
 // --- впиши глагол (ввод): в скобках — пара
 B.vf=()=>{const a=pk([0,1]);const x=sent(pk,a);const f=form(x.v,a,x.s);
  return {t:"type",q:[INV,`${hole(x)} (${x.v.nsv[0]} / ${x.v.sv[0]})`],a:[f],why:SIGWHY(x)}};
 // --- порядок слов
 B.ord=(k0)=>{const a=k0!==undefined?k0%2:pk([0,1]);const x=sent(pk,a);const f=form(x.v,a,x.s);const n=x.s.n,nl=NL(x.s);
  if(a===0){
   if(x.sg==="долго"){const w=[n,"долго",f,x.o];return {t:"order",q:INO,w,a:[`${n} долго ${f} ${x.o}`],end:".",why:SIGWHY(x)}}
   if(x.sg==="каждый день"){const w=["Каждый день",nl,f,x.o];return {t:"order",q:INO,w,a:[`Каждый день ${nl} ${f} ${x.o}`],end:".",why:SIGWHY(x)}}
   if(x.sg==="часто"){const w=[n,"часто",f,x.o];return {t:"order",q:INO,w,a:[`${n} часто ${f} ${x.o}`,`${n} ${f} часто ${x.o}`],end:".",why:SIGWHY(x)}}
   const w=[n,f,x.o,x.sg];return {t:"order",q:INO,w,a:[`${n} ${f} ${x.o} ${x.sg}`,`${n} ${x.sg} ${f} ${x.o}`],end:".",why:SIGWHY(x)};
  }
  const w=[n,f,x.o,x.sg];
  return {t:"order",q:INO,w,a:[`${n} ${f} ${x.o} ${x.sg}`,`${n} ${x.sg} ${f} ${x.o}`,`${x.sg[0].toUpperCase()+x.sg.slice(1)} ${nl} ${f} ${x.o}`],end:".",why:SIGWHY(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(447);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада́ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова́ и перево́д","Soʻzlar va tarjima","Words and translation"],["sg","Фо́рма по слова́м","Soʻzlarga qarab shakl","The form by the words"],["qv","Что де́лал? Что сде́лал?","Что де́лал? Что сде́лал?","Что де́лал? Что сде́лал?"],["pr","Па́ра глаго́лов","Feʼllar juftligi","The verb pair"],["pf","Приста́вка","Old qoʻshimcha","The prefix"],["rs","Проце́сс и́ли результа́т?","Jarayonmi yoki natijami?","A process or a result?"],["ur","Уже́ и «гото́во»","Уже́ va «гото́во»","Уже́ and «гото́во»"],["ft","За́втра я …","Ertaga men …","За́втра я …"],["vf","Впиши́ глаго́л","Feʼlni yozing","Type the verb"],["ord","Поря́док слов","Soʻzlar tartibi","Word order"],["st","Ударе́ние","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("sg",14,k=>BT_.sg(k%2));
 addN("qv",14,()=>BT_.qv());
 addN("pr",14,()=>BT_.pr());
 addN("pf",11,()=>BT_.pf());
 addN("rs",14,()=>BT_.rs());
 addN("ur",14,()=>BT_.ur());
 addN("ft",14,()=>BT_.ft());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord(k));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.sg(0),()=>B.sg(1),()=>B.sg(),()=>B.rs(),()=>B.rs(),()=>B.qv(),()=>B.pr(),()=>B.pf(),()=>B.pf(),()=>B.ur(),()=>B.ft(),()=>B.ft(),()=>B.vf(),()=>B.vf(),()=>B.ord(0),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Алишер. Я школьник. Я живу в Самарканде. Каждый день я мыл посуду. Вчера я два часа учил слова, а сегодня выучил их за час. Потом я позвонил маме. Завтра я помою окно.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Алишер школьник.",0,"В тексте: «Я школьник».","Matnda: «Я школьник».","In the text: «Я школьник».");
 tf("Вчера Алишер час учил слова.",1,"В тексте: «Вчера я два часа учил слова».","Matnda: «Вчера я два часа учил слова».","In the text: «Вчера я два часа учил слова».");
 tf("Алишер выучил слова за час.",0,"В тексте: «Сегодня выучил их за час».","Matnda: «Сегодня выучил их за час».","In the text: «Сегодня выучил их за час».");
 tf("Алишер позвонил папе.",1,"В тексте: «Потом я позвонил маме».","Matnda: «Потом я позвонил маме».","In the text: «Потом я позвонил маме».");
 tf("Завтра Алишер помоет посуду.",1,"В тексте: «Завтра я помою окно».","Matnda: «Завтра я помою окно».","In the text: «Завтра я помою окно».");
 tf("Каждый день Алишер мыл посуду.",0,"В тексте: «Каждый день я мыл посуду».","Matnda: «Каждый день я мыл посуду».","In the text: «Каждый день я мыл посуду».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где живёт Алишер?",["В Ташкенте.","В Самарканде.","В парке."],1,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 c("Что Алишер делал каждый день?",["Готовил обед.","Звонил маме.","Мыл посуду."],2,"В тексте: «Каждый день я мыл посуду».","Matnda: «Каждый день я мыл посуду».","In the text: «Каждый день я мыл посуду».");
 c("Сколько часов Алишер учил слова вчера?",["Час.","Три часа.","Два часа."],2,"В тексте: «Вчера я два часа учил слова».","Matnda: «Вчера я два часа учил слова».","In the text: «Вчера я два часа учил слова».");
 c("За сколько Алишер выучил слова сегодня?",["За час.","За два часа.","За день."],0,"В тексте: «Сегодня выучил их за час».","Matnda: «Сегодня выучил их за час».","In the text: «Сегодня выучил их за час».");
 c("Что Алишер выучил за час?",["Стихотворение.","Слова.","Письмо."],1,"В тексте: «Выучил их» — слова.","Matnda: «Выучил их» — soʻzlar.","In the text: «Выучил их» — the words.");
 c("Кому Алишер позвонил?",["Папе.","Сестре.","Маме."],2,"В тексте: «Потом я позвонил маме».","Matnda: «Потом я позвонил маме».","In the text: «Потом я позвонил маме».");
 c("Что Алишер помоет завтра?",["Окно.","Посуду.","Машину."],0,"В тексте: «Завтра я помою окно».","Matnda: «Завтра я помою окно».","In the text: «Завтра я помою окно».");
 c("Что Алишер сделал потом?",["Выучил слова.","Позвонил маме.","Помыл окно."],1,"В тексте: «Потом я позвонил маме».","Matnda: «Потом я позвонил маме».","In the text: «Потом я позвонил маме».");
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
 debug:{bank,buildTRKI,resolve,V,SUBJ,UR,STRS,sent}
};
});

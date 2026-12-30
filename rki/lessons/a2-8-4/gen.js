/* Генераторы урока A2-8.4 «В новых домах, о хороших друзьях» (итог модуля A2-8 «Где и как?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов, весь модуль) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, предложный другого числа), а не неслова. Число задаёт слово в скобках (дом — дома) или прилагательное (новом — новых).
   «Где?» — после «в» и «на», «о ком? о чём?» — после «о»; в предложном падеже множественного числа: -ах / -ях. Прилагательные — готовыми сочетаниями (в новом доме, в большой комнате, о хорошем друге, в новых домах). Формы -у (в саду) и «лежит, стоит, висит» здесь не берутся: они только в итоговой таблице.
   Сцены — по базе героев: Нодира 21, Алишер 12, Ахмад 22, Анна 15, Кейт 24 (учительница), Реза 34 (переводчик); новых героев и подробностей биографий нет. Множественное число — только с множественным подлежащим там, где это естественно (Туристы живут в гостиницах; Дети гуляют на улицах).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFT=IN("Вы'берите сло'во в ну'жной фо'рме. Смотри'те на ско'бки.","Soʻzni kerakli shaklda tanlang. Qavsga qarang.","Choose the word in the right form. Look at the brackets.");
const INAD=IN("Вы'берите сло'во. Смотри'те на существи'тельное.","Soʻzni tanlang. Otga qarang.","Choose the word. Look at the noun.");
const INPH=IN("Вы'берите слова' в ну'жной фо'рме. Смотри'те на ско'бки.","Soʻzlarni kerakli shaklda tanlang. Qavsga qarang.","Choose the words in the right form. Look at the brackets.");
const INQS=IN("Вы'берите вопро'с к сло'ву в «…».","«…» ichidagi soʻzga savolni tanlang.","Choose the question for the word in «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// лица: 0 я, 1 ты, 2 он/она, 3 мы, 4 вы, 5 они
const SS=[["Я",0],["Ты",1],["Нодира",2],["Алишер",2],["Ахмад",2],["Анна",2],["Кейт",2],["Реза",2]];       // единственное число
const SPL=[["Мы",3],["Вы",4],["Они",5],["Туристы",5],["Дети",5],["Студенты",5],["Друзья",5]];             // множественное число
const SUBJ=SS.concat(SPL);
const VF={
 жить:["живу","живёшь","живёт","живём","живёте","живут"],
 гулять:["гуляю","гуляешь","гуляет","гуляем","гуляете","гуляют"],
 работать:["работаю","работаешь","работает","работаем","работаете","работают"],
 думать:["думаю","думаешь","думает","думаем","думаете","думают"],
 говорить:["говорю","говоришь","говорит","говорим","говорите","говорят"],
 рассказывать:["рассказываю","рассказываешь","рассказывает","рассказываем","рассказываете","рассказывают"],
 мечтать:["мечтаю","мечтаешь","мечтает","мечтаем","мечтаете","мечтают"]
};
// существительные: s — «кто/что?» ед., p — мн., ps — «где/о ком?» ед., pp — мн., g — род (м/ж), pr — предлог, an — человек (о ком?) или предмет (о чём?)
const N={
 дом:{s:"дом",p:"дома",ps:"доме",pp:"домах",g:"м",pr:"в",an:0},
 город:{s:"город",p:"города",ps:"городе",pp:"городах",g:"м",pr:"в",an:0},
 школа:{s:"школа",p:"школы",ps:"школе",pp:"школах",g:"ж",pr:"в",an:0},
 улица:{s:"улица",p:"улицы",ps:"улице",pp:"улицах",g:"ж",pr:"на",an:0},
 гостиница:{s:"гостиница",p:"гостиницы",ps:"гостинице",pp:"гостиницах",g:"ж",pr:"в",an:0},
 комната:{s:"комната",p:"комнаты",ps:"комнате",pp:"комнатах",g:"ж",pr:"в",an:0},
 квартира:{s:"квартира",p:"квартиры",ps:"квартире",pp:"квартирах",g:"ж",pr:"в",an:0},
 парк:{s:"парк",p:"парки",ps:"парке",pp:"парках",g:"м",pr:"в",an:0},
 магазин:{s:"магазин",p:"магазины",ps:"магазине",pp:"магазинах",g:"м",pr:"в",an:0},
 друг:{s:"друг",p:"друзья",ps:"друге",pp:"друзьях",g:"м",pr:"о",an:1},
 подруга:{s:"подруга",p:"подруги",ps:"подруге",pp:"подругах",g:"ж",pr:"о",an:1},
 студент:{s:"студент",p:"студенты",ps:"студенте",pp:"студентах",g:"м",pr:"о",an:1},
 турист:{s:"турист",p:"туристы",ps:"туристе",pp:"туристах",g:"м",pr:"о",an:1},
 люди:{s:"",p:"люди",ps:"",pp:"людях",g:"",pr:"о",an:1,mn:1},
 дети:{s:"",p:"дети",ps:"",pp:"детях",g:"",pr:"о",an:1,mn:1},
 родители:{s:"",p:"родители",ps:"",pp:"родителях",g:"",pr:"о",an:1,mn:1}
};
// прилагательные: i — именительный, m / f / p — предложный (м. р., ж. р., мн. ч.); n — с какими существительными сочетаются
const AJ=[
 {i:"новый",ip:"новые",m:"новом",f:"новой",p:"новых",n:["дом","город","школа","улица","гостиница","комната","квартира","парк","магазин","друг","подруга","студент","турист","люди"]},
 {i:"большой",ip:"большие",m:"большом",f:"большой",p:"больших",n:["дом","город","школа","улица","гостиница","комната","квартира","парк","магазин"]},
 {i:"хороший",ip:"хорошие",m:"хорошем",f:"хорошей",p:"хороших",n:["дом","город","школа","гостиница","комната","квартира","парк","магазин","друг","подруга","студент","турист","люди","дети","родители"]},
 {i:"красивый",ip:"красивые",m:"красивом",f:"красивой",p:"красивых",n:["дом","город","улица","гостиница","комната","квартира","парк","люди","дети"]}
];
const ajF=(a,k,sg)=>sg?(N[k].g==="м"?a.m:a.f):a.p;
const ajI=(a,k,sg)=>sg?(N[k].g==="м"?a.i:a.i==="новый"?"новая":a.i==="большой"?"большая":a.i==="хороший"?"хорошая":"красивая"):a.ip;
const SG=k=>!N[k].mn;
// глаголы «где?»: какие существительные подходят; кто не может быть подлежащим
const VP=[
 {inf:"жить",nn:["дом","город","гостиница","квартира"],no:[]},
 {inf:"гулять",nn:["парк","город","улица"],no:[]},
 {inf:"работать",nn:["школа","магазин","гостиница"],no:["Алишер","Анна","Дети","Туристы","Нодира","Ахмад","Студенты"]}
];
// глаголы «о ком? о чём?»: любое подлежащее
const VO=["думать","говорить","рассказывать","мечтать"];
const NO_P=["дом","город","школа","гостиница","комната","квартира","парк","магазин"];     // «о чём?» (улицу не берём: «об улице» — вне границы знаний)
const NO_H=["друг","подруга","студент","турист","люди","дети","родители"];                         // «о ком?»
// неверный вариант для слов без единственного числа (люди, дети, родители): настоящая форма другого слова того же числа
const altPP=(k,pk)=>pk(NO_H.filter(z=>!N[z].mn&&z!==k).map(z=>N[z].pp));
// существительное единственного числа для неверного варианта «один вместо много»
const altSg=(a,pk)=>pk(a.n.filter(z=>!N[z].mn));
// предложение «где?»: {s,v,k,sg,form}
function wh(pk,opt){
 opt=opt||{};let v,s,k,sg,t=0;
 do{v=pk(VP);k=pk(v.nn);sg=opt.sg===1?true:opt.sg===0?false:pk([true,false]);
  const pool=sg?SUBJ:SPL;s=pk(pool.filter(z=>!v.no.includes(z[0])));t++}while((!s||(!sg&&SPL.indexOf(s)<0))&&t<200);
 return {s:s[0],v,k,sg,form:VF[v.inf][s[1]],pr:N[k].pr};
}
// предложение «о ком? о чём?»
function ab(pk,opt){
 opt=opt||{};let s,k,t=0;const v=pk(opt.an===1?VO.filter(z=>z!=="мечтать"):VO);   // «мечтать о» — только о местах и вещах (мечтать о людях — вне границы)
 
 do{s=pk(SUBJ);k=pk(v==="мечтать"?NO_P:opt.an===1?NO_H:opt.an===0?NO_P:NO_H.concat(NO_P));t++}while(s[0].toLowerCase()===N[k].p&&t<50);
 const sg=N[k].mn?false:(opt.sg===1?true:opt.sg===0?false:pk([true,false]));
 return {s:s[0],v,k,sg,form:VF[v][s[1]]};
}
const rulePl=(w,nm,sg)=>Y(`«${sg?"где? о ком?":"где? о ком? (много)"}»: ${w}. ${sg?"Один: -е.":"Много: -ах / -ях."}`,`«${sg?"где? о ком?":"где? о ком? (koʻp)"}»: ${w}. ${sg?"Bitta: -е.":"Koʻp: -ах / -ях."}`,`«${sg?"где? о ком?":"где? о ком? (many)"}»: ${w}. ${sg?"One: -е.":"Many: -ах / -ях."}`);
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["гости'ницах","краси'вых","хоро'ших","большо'й","друзья'х","шко'лах","у'лицах","ко'мнатах","студе'нтах","тури'стах","роди'телях","де'тях","лю'дях","дома'х","города'х","па'рках","магази'нах","кварти'рах","но'вых","но'вом"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- форма «где?»: один или много (по слову в скобках)
 B.wh=()=>{const x=wh(pk,{});const k=x.k,n=N[k];const right=x.sg?n.ps:n.pp;const base=x.sg?n.s:n.p;
  const o=x.sg?[n.ps,n.pp,n.s]:[n.pp,n.ps,n.p];const m=mk(o,right);
  return {t:"choice",q:[INFT,`${x.s} ${x.form} ${x.pr} … (${base}).`],o:m.o,a:m.a,why:rulePl(`${x.pr} ${right}`,k,x.sg)}};
 // --- форма «о ком? о чём?»
 B.ab=()=>{const x=ab(pk,{});const k=x.k,n=N[k];const right=x.sg?n.ps:n.pp;const base=x.sg?n.s:n.p;
  const o=x.sg?[n.ps,n.pp,n.s]:[n.pp,n.mn?altPP(k,pk):n.ps,n.p];const m=mk(o,right);
  return {t:"choice",q:[INFT,`${x.s} ${x.form} о … (${base}).`],o:m.o,a:m.a,why:rulePl(`о ${right}`,k,x.sg)}};
 // --- прилагательное: смотрим на существительное
 B.ad=()=>{const t=pk([0,1]);let s,v,k,sg,pr,verb;
  if(t===0){const x=wh(pk,{});s=x.s;k=x.k;sg=x.sg;pr=x.pr;verb=x.form}else{const x=ab(pk,{});s=x.s;k=x.k;sg=x.sg;pr="о";verb=x.form}
  const cand=AJ.filter(a=>a.n.includes(k));const a=pk(cand);const n=N[k];const right=ajF(a,k,sg);const noun=sg?n.ps:n.pp;
  const m=mk([a.m,a.f,a.p],right);
  return {t:"choice",q:[INAD,`${s} ${verb} ${pr} … ${noun}. (${a.i})`],o:m.o,a:m.a,
   why:sg?(n.g==="м"?Y(`${noun} — м. р., один: -ом (-ем): ${right}.`,`${noun} — erkak, bitta: -ом (-ем): ${right}.`,`${noun} — masculine, one: -ом (-ем): ${right}.`):Y(`${noun} — ж. р., один: -ой: ${right}.`,`${noun} — ayol, bitta: -ой: ${right}.`,`${noun} — feminine, one: -ой: ${right}.`)):Y(`${noun} — много: -ых (-их): ${right}.`,`${noun} — koʻp: -ых (-их): ${right}.`,`${noun} — many: -ых (-их): ${right}.`)}};
 // --- слова целиком: прилагательное и существительное
 B.ph=()=>{const t=pk([0,1]);let s,k,sg,pr,verb;
  if(t===0){const v=pk([VP[0],VP[2]]);k=pk(v.nn);sg=pk([true,false]);const pool=sg?SUBJ:SPL;s=pk(pool.filter(z=>!v.no.includes(z[0])));pr=N[k].pr;verb=VF[v.inf][s[1]];s=s[0]}
  else{const x=ab(pk,{});s=x.s;k=x.k;sg=x.sg;pr="о";verb=x.form}
  const cand=AJ.filter(a=>a.n.includes(k));const a=pk(cand);const n=N[k];
  const base=ajI(a,k,sg)+" "+(sg?n.s:n.p);
  const right=`${pr} ${ajF(a,k,sg)} ${sg?n.ps:n.pp}`;
  const k2=n.mn?altSg(a,pk):k;const other=n.mn?`${pr} ${ajF(a,k2,true)} ${N[k2].ps}`:`${pr} ${ajF(a,k,!sg)} ${!sg?n.ps:n.pp}`;
  const nom=`${pr} ${ajI(a,k,sg)} ${sg?n.s:n.p}`;
  const m=mk([right,other,nom],right);
  return {t:"choice",q:[INPH,`${s} ${verb} … (${base}).`],o:m.o,a:m.a,
   why:Y(`После «${pr}» — «где?» / «о ком? о чём?»: ${right}.`,`«${pr}» dan keyin — «где?» / «о ком? о чём?»: ${right}.`,`After «${pr}» — «где?» / «о ком? о чём?»: ${right}.`)}};
 // --- вопрос к слову: где? о ком? о чём? / в каком?
 B.qs=()=>{const k0=pk([0,1,2,3]);let txt,ans,why,opts;
  if(k0===3){const t=pk([0,1]);let s,v,k,sg,pr,verb;
   if(t===0){const x=wh(pk,{});s=x.s;k=x.k;sg=x.sg;pr=x.pr;verb=x.form}else{const x=ab(pk,{});s=x.s;k=x.k;sg=x.sg;pr="о";verb=x.form}
   const a=pk(AJ.filter(z=>z.n.includes(k)));const n=N[k];const w=ajF(a,k,sg);
   const q=sg?(n.g==="м"?"каком":"какой"):"каких";ans=`${pr} ${q}?`;
   txt=`${s} ${verb} ${pr} «${w}» ${sg?n.ps:n.pp}.`;
   opts=[`${pr} каком?`,`${pr} какой?`,`${pr} каких?`];
   why=Y(`«${w}» — прилагательное: ${ans}`,`«${w}» — sifat: ${ans}`,`«${w}» — an adjective: ${ans}`)}
  else{
   if(k0===0){const x=wh(pk,{});const n=N[x.k];const w=x.sg?n.ps:n.pp;txt=`${x.s} ${x.form} «${x.pr} ${w}».`;ans="где?"}
   else{const x=ab(pk,{an:k0===1?1:0});const n=N[x.k];const w=x.sg?n.ps:n.pp;txt=`${x.s} ${x.form} «о ${w}».`;ans=k0===1?"о ком?":"о чём?"}
   opts=["где?","о ком?","о чём?","куда?"];
   why=ans==="где?"?Y(`«в», «на» + место: «где?»`,`«в», «на» + joy: «где?» (qayerda?)`,`«в», «на» + a place: «где?» (where?)`):ans==="о ком?"?Y(`«о» + человек: «о ком?»`,`«о» + odam: «о ком?» (kim haqida?)`,`«о» + a person: «о ком?» (about whom?)`):Y(`«о» + предмет: «о чём?»`,`«о» + narsa: «о чём?» (nima haqida?)`,`«о» + a thing: «о чём?» (about what?)`)}
  const m=mk(opts,ans);return {t:"choice",q:[INQS,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const k0=pk([0,1]);let s,verb,pr,k,sg;
  if(k0===0){const x=wh(pk,{});s=x.s;verb=x.form;pr=x.pr;k=x.k;sg=x.sg}else{const x=ab(pk,{});s=x.s;verb=x.form;pr="о";k=x.k;sg=x.sg}
  const a=pk(AJ.filter(z=>z.n.includes(k)));const n=N[k];const tiles=[s,verb,pr,ajF(a,k,sg),sg?n.ps:n.pp];
  const L=[pr,ajF(a,k,sg),sg?n.ps:n.pp];const PRON=["Я","Ты","Мы","Вы","Они"];
  const A_=[[s,verb,...L],[s,...L,verb],[...L,s,verb]];if(!PRON.includes(s))A_.push([...L,verb,s]);
  return {t:"order",q:INO,w:sh(tiles),a:A_.map(z=>z.join(" ")),end:".",why:Y("Кто — глагол — «в / на / о» — прилагательное — слово.","Kim — feʼl — «в / на / о» — sifat — soʻz.","Who — verb — «в / на / о» — adjective — noun.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударе'ние?")+" — Urgʻu qayerda?",A("Где ударе'ние?")+" — Where is the stress?",A("Где ударе'ние?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(284);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["wh","Где? Много или один","Где? Koʻp yoki bitta","Where? Many or one"],["ab","О ком? О чём?","О ком? О чём?","О ком? О чём?"],["ad","Какой? Прилагательное","Qanday? Sifat","What kind? The adjective"],["ph","Слова целиком","Soʻzlar butunicha","Whole phrases"],["qs","Вопрос к слову","Soʻzga savol","A question to the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» и итог модуля в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,13).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("wh",14,()=>BT_.wh());
 addN("ab",14,()=>BT_.ab());
 addN("ad",14,()=>BT_.ad());
 addN("ph",14,()=>BT_.ph());
 addN("qs",14,()=>BT_.qs());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно, весь модуль) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.wh(),()=>B.wh(),()=>B.wh(),()=>B.ab(),()=>B.ab(),()=>B.ab(),()=>B.ad(),()=>B.ad(),()=>B.ad(),()=>B.ph(),()=>B.ph(),()=>B.ph(),()=>B.qs(),()=>B.qs(),()=>B.qs(),()=>B.ord()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Нодира живёт в Самарканде.",0,"В тексте: «Я пишу тебе из Самарканда».","Matnda: «Я пишу тебе из Самарканда».","In the text: «Я пишу тебе из Самарканда».");
 tf("Нодира живёт в маленькой квартире.",1,"В тексте: «Я живу в большой квартире».","Matnda: «Я живу в большой квартире».","In the text: «Я живу в большой квартире».");
 tf("Нодира рисует красивые улицы.",1,"В тексте: «Я люблю рисовать красивые дома».","Matnda: «Я люблю рисовать красивые дома».","In the text: «Я люблю рисовать красивые дома».");
 tf("В Самарканде красивые улицы.",0,"В тексте: «В городе красивые улицы».","Matnda: «В городе красивые улицы».","In the text: «В городе красивые улицы».");
 tf("Нодира думает о хороших друзьях.",0,"В тексте: «Я часто думаю о хороших друзьях».","Matnda: «Я часто думаю о хороших друзьях».","In the text: «Я часто думаю о хороших друзьях».");
 tf("Анна живёт в Самарканде.",1,"В тексте: «Ты живёшь в Ташкенте».","Matnda: «Ты живёшь в Ташкенте».","In the text: «Ты живёшь в Ташкенте».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто пишет письмо?",["Анна.","Нодира.","Кейт."],1,"В конце письма: «Нодира».","Xatning oxirida: «Нодира».","At the end of the letter: «Нодира».");
 c("Кому пишет Нодира?",["Анне.","Резе.","Алишеру."],0,"Письмо начинается: «Привет, Анна!»","Xat shunday boshlanadi: «Привет, Анна!»","The letter begins: «Привет, Анна!»");
 c("Где живёт Нодира?",["В новом доме.","В гостинице.","В школе."],0,"В тексте: «Я живу в большой квартире, в новом доме».","Matnda: «Я живу в большой квартире, в новом доме».","In the text: «Я живу в большой квартире, в новом доме».");
 c("Какой город Самарканд?",["Новый.","Очень старый.","Маленький."],1,"В тексте: «Самарканд — очень старый город».","Matnda: «Самарканд — очень старый город».","In the text: «Самарканд — очень старый город».");
 c("Где всегда много людей?",["В домах.","В школах.","На улицах."],2,"В тексте: «на улицах всегда много людей».","Matnda: «на улицах всегда много людей».","In the text: «на улицах всегда много людей».");
 c("Что любит рисовать Нодира?",["Красивые дома.","Старые города.","Новых друзей."],0,"В тексте: «Я люблю рисовать красивые дома».","Matnda: «Я люблю рисовать красивые дома».","In the text: «Я люблю рисовать красивые дома».");
 c("О ком Нодира часто думает?",["О детях.","О хороших друзьях.","О туристах."],1,"В тексте: «Я часто думаю о хороших друзьях».","Matnda: «Я часто думаю о хороших друзьях».","In the text: «Я часто думаю о хороших друзьях».");
 c("«Пиши мне …» — о чём?",["О Ташкенте, о школе и о друзьях.","О Самарканде и о парках.","Только о друзьях."],0,"В тексте: «Пиши мне о Ташкенте, о школе и о друзьях!»","Matnda: «Пиши мне о Ташкенте, о школе и о друзьях!»","In the text: «Пиши мне о Ташкенте, о школе и о друзьях!»");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,A("Что зна'чит")+` «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,A("Что зна'чит")+` «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,N,AJ,VP,STRS,wh,ab}
};
});

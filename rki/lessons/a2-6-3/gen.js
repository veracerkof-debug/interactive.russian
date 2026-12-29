/* Генераторы урока A2-6.3 «Сколько тебе лет?» (модуль A2-6 «Кому?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Слово год / года / лет выбирается ТОЛЬКО по последней цифре числа (11–14 — лет). «Кому?» — только готовые формы имён и членов семьи из словаря урока.
   Возраст героев — по базе docs/rki-geroi: Алишер 12, Анна 15, Нодира 21, Ахмад 22, Мария 23, Ержан 30, Данил 6, Саша 5. «Вчера было» — на год меньше (день рождения сегодня), «завтра будет» — на год больше (день рождения завтра). У вымышленных чисел (с «мне, тебе, ему, ей») имена героев не ставятся.
   Не берутся: слова с двумя допустимыми ударениями («года» — только в словаре и теории), имена в изолированных вопросах на ударение; «Кейт» (не склоняется).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INYR=IN("Выберите слово: год, года или лет?","Soʻzni tanlang: год, года yoki лет?","Choose the word: год, года or лет?");
const INEX=IN("Вставьте слово: год, года или лет.","Soʻzni yozing: год, года yoki лет.","Type the word: год, года or лет.");
const INDT=IN("Выберите слово. Смотрите: кому?","Soʻzni tanlang. Qarang: кому? (kimga?).","Choose the word. Look: кому? (to whom?).");
const INSC=IN("Выберите правильное предложение.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INPR=IN("Выберите слово. Смотрите: кто → с кем.","Soʻzni tanlang. Qarang: kim → kim bilan.","Choose the word. Look: who → with whom.");
const INWB=IN("Выберите слово: было или будет?","Soʻzni tanlang: было yoki будет?","Choose the word: было or будет?");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// слово после числа: по последней цифре (11–14 — лет)
const yw=n=>{const a=n%100,b=n%10;if(a>=11&&a<=14)return"лет";if(b===1)return"год";if(b>=2&&b<=4)return"года";return"лет"};
// герои (возраст — по базе); nom — «кто?», dat — «кому?», bad — форма, неверная после «Сколько лет …?» (родительный или винительный)
const PP=[
 {nom:"Алишер",dat:"Алишеру",bad:"Алишера",age:12},{nom:"Нодира",dat:"Нодире",bad:"Нодиры",age:21},{nom:"Ахмад",dat:"Ахмаду",bad:"Ахмада",age:22},
 {nom:"Мария",dat:"Марии",bad:"Марию",age:23},{nom:"Анна",dat:"Анне",bad:"Анну",age:15},{nom:"Ержан",dat:"Ержану",bad:"Ержана",age:30},
 {nom:"Данил",dat:"Данилу",bad:"Данила",age:6},{nom:"Саша",dat:"Саше",bad:"Сашу",age:5}
];
// семья Нодиры (говорит Нодира: «У меня есть мама …»)
const FM=[{nom:"мама",dat:"маме",bad:"маму",age:45},{nom:"папа",dat:"папе",bad:"папу",age:48},{nom:"бабушка",dat:"бабушке",bad:"бабушку",age:71},{nom:"дедушка",dat:"дедушке",bad:"дедушку",age:80},{nom:"брат",dat:"брату",bad:"брата",age:12},{nom:"сестра",dat:"сестре",bad:"сестру",age:21}];
const WORDS3=["год","года","лет"];
// числа по классам: 1 → год; 2–4 → года; остальное → лет; 11–14 — отдельный класс
const NUMS={y1:[1,21,31,41,51,61,71,81,91],y2:[2,3,4,22,23,24,32,33,34,42,43,44,52,63,74,84,92,94],y5:[5,6,7,8,9,10,15,16,17,18,19,20,25,26,27,28,29,30,35,36,37,38,39,40,45,46,47,48,49,50,55,60,65,70,75,80,85,90,95,99,100],y11:[11,12,13,14]};
const ALLN=[].concat(NUMS.y1,NUMS.y2,NUMS.y5,NUMS.y11);
const PRON=[["Мне"],["Тебе"],["Ему"],["Ей"]];
// ударение: слова без омографов, без имён и без двух допустимых ударений
const STRS=["ма'ме","па'пе","ба'бушке","де'душке","бра'ту","сестре'","ско'лько","бы'ло","бу'дет","вчера'","за'втра","сего'дня","рожде'ния","тебе'","ему'","во'зраст"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const yrWhy=(n)=>{const w=yw(n);const a=n%100;return a>=11&&a<=14?Y(`${n} — это 11–14: всегда «лет».`,`${n} — 11–14: doim «лет».`,`${n} is 11–14: always «лет».`):Y(`${n}: последняя цифра ${n%10} → «${w}».`,`${n}: oxirgi raqam ${n%10} → «${w}».`,`${n}: the last digit is ${n%10} → «${w}».`)};
 // случайное число из нужного класса + подпись (кому)
 const numPick=()=>{const cls=pk(["y1","y2","y5","y5","y11"]);return pk(NUMS[cls])};
 const stim=()=>{ // возвращает {text, n}
  if(pk([0,1])){const p=pk(PP);return {t:`${p.dat} ${p.age} …`,n:p.age,k:p.nom}}
  const n=numPick();const pr=pk(PRON)[0];return {t:`${pr} ${n} …`,n,k:pr}};
 // --- год / года / лет (выбор)
 B.yr=()=>{const x=stim();const m=mk(WORDS3,yw(x.n));
  return {t:"choice",q:[INYR,`${x.t}`],o:m.o,a:m.a,why:yrWhy(x.n)}};
 // --- год / года / лет (ввод)
 B.ex=()=>{const x=stim();
  return {t:"type",q:[INEX,`${x.t}`],a:[yw(x.n)],why:yrWhy(x.n)}};
 // --- кому? (выбор формы имени)
 B.dt=()=>{const fam=pk([0,1]);const p=fam?pk(FM):pk(PP);const f=pk([0,1]);
  const n=p.age;
  const frame=fam?(f?`У меня есть ${p.nom}. Сколько лет … ?`:`У меня есть ${p.nom}. … ${n} ${yw(n)}.`):(f?`Сколько лет … ?`:`… ${n} ${yw(n)}.`);
  const m=mk([p.nom,p.bad,p.dat],p.dat);
  return {t:"choice",q:[INDT,frame],o:m.o,a:m.a,why:Y(`«Кому?» — ${p.dat} (нужно -у, -е или -и), а не «${p.nom}», «${p.bad}».`,`«Кому?» (kimga?) — ${p.dat}, «${p.nom}» va «${p.bad}» emas.`,`«Кому?» (to whom?) — ${p.dat}, not «${p.nom}» or «${p.bad}».`)}};
 // --- выберите правильное предложение
 B.sc=()=>{const kind=pk([0,1,2]);
  if(kind===1){const n=numPick();const w=yw(n);const pr=pk(["Мне","Тебе"]);const lo=pr==="Мне"?["Я","У меня"]:["Ты","У тебя"];
   const c=`${pr} ${n} ${w}.`;const m=mk([c,`${lo[0]} ${n} ${w}.`,`${lo[1]} ${n} ${w}.`],c);
   return {t:"choice",q:INSC,o:m.o,a:m.a,why:Y(`Возраст — «кому?»: «${c}»`,`Yosh — «кому?»: «${c}»`,`Age is «кому?»: «${c}»`)}}
  const p=pk(PP.concat(FM));const n=p.age;const w=yw(n);const bw=sh(WORDS3.filter(x=>x!==w));
  const c=`${cap(p.dat)} ${n} ${w}.`;
  const o=kind===0?[c,`${cap(p.nom)} ${n} ${w}.`,`${cap(p.dat)} ${n} ${bw[0]}.`]:[c,`${cap(p.dat)} ${n} ${bw[0]}.`,`${cap(p.dat)} ${n} ${bw[1]}.`];
  const m=mk(o,c);
  return {t:"choice",q:INSC,o:m.o,a:m.a,why:Y(`Правильно: «${c}» (${n} → ${w}; кому? — ${p.dat}).`,`Toʻgʻri: «${c}» (${n} → ${w}; кому? — ${p.dat}).`,`Correct: «${c}» (${n} → ${w}; кому? — ${p.dat}).`)}};
 // --- мне, тебе, вам: «Сколько … лет?»
 const TY=["Нодира → Алишер (брат)","Ахмад → Ержан (друг)","Алишер → Нодира (сестра)","Ахмад → Нодира (подруга)","Нодира → Ахмад (друг)"];
 const VY=["Врач → Нодира","Врач → Ахмад","Врач → Ержан","Врач → Мария"];
 B.pr=()=>{const kind=pk([0,1,2]);
  if(kind===2){const p=pk(PP);const c="Мне";const m=mk(["Мне","Я","У меня"],c);
   return {t:"choice",q:[INPR,`${p.nom}: «… ${p.age} ${yw(p.age)}.»`],o:m.o,a:m.a,why:Y(`${p.nom} говорит о себе: «Мне ${p.age} ${yw(p.age)}.»`,`${p.nom} oʻzi haqida: «Мне ${p.age} ${yw(p.age)}.»`,`${p.nom} speaks about himself or herself: «Мне ${p.age} ${yw(p.age)}.»`)}}
  const ty=kind===0;const fr=ty?pk(TY):pk(VY);const c=ty?"тебе":"вам";
  const m=mk(ty?["тебе","ты","у тебя"]:["вам","вы","у вас"],c);
  return {t:"choice",q:[INPR,`${fr}: «Сколько … лет?»`],o:m.o,a:m.a,why:ty?Y(`Друг, брат, сестра — «ты»: «Сколько тебе лет?»`,`Doʻst, aka-uka, opa-singil — «ты»: «Сколько тебе лет?»`,`A friend, a brother, a sister — «ты»: «Сколько тебе лет?»`):Y(`Врач говорит «вы»: «Сколько вам лет?»`,`Shifokor «вы» deydi: «Сколько вам лет?»`,`A doctor says «вы»: «Сколько вам лет?»`)}};
 // --- было или будет
 B.wb=()=>{const p=pk(PP);const dir=pk([0,1]);const n=p.age+(dir?1:-1);
  const m=mk(["было","будет","был"],dir?"будет":"было");
  return {t:"choice",q:[INWB,`${dir?"Завтра":"Вчера"} ${p.dat} … ${n} ${yw(n)}.`],o:m.o,a:m.a,
   why:dir?Y(`Завтра — «будет»: «Завтра ${p.dat} будет ${n} ${yw(n)}.»`,`Ertaga — «будет»: «Завтра ${p.dat} будет ${n} ${yw(n)}.»`,`Tomorrow — «будет»: «Завтра ${p.dat} будет ${n} ${yw(n)}.»`):Y(`Вчера — «было»: «Вчера ${p.dat} было ${n} ${yw(n)}.»`,`Kecha — «было»: «Вчера ${p.dat} было ${n} ${yw(n)}.»`,`Yesterday — «было»: «Вчера ${p.dat} было ${n} ${yw(n)}.»`)}};
 // --- порядок слов
 B.ord=()=>{const kind=pk([0,1,2,3]);let w,a,end;
  if(kind===0){const p=pk(PP.concat(FM));w=[cap(p.dat),String(p.age),yw(p.age)];a=[w.join(" ")];end="."}
  else if(kind===1){const p=pk(PP.concat(FM));w=["Сколько","лет",p.dat];a=[`Сколько лет ${p.dat}`,`Сколько ${p.dat} лет`];end="?"}
  else if(kind===2){const t=pk(["тебе","вам"]);w=["Сколько",t,"лет"];a=[`Сколько ${t} лет`,`Сколько лет ${t}`];end="?"}
  else{const p=pk(PP);const dir=pk([0,1]);const n=p.age+(dir?1:-1);const v=dir?"будет":"было";const d=dir?"Завтра":"Вчера";
   w=[d,p.dat,v,String(n),yw(n)];a=[`${d} ${p.dat} ${v} ${n} ${yw(n)}`,`${p.dat} ${d.toLowerCase()} ${v} ${n} ${yw(n)}`];end="."}
  return {t:"order",q:INO,w:sh(w),a,end,why:Y(`Порядок: ${a[0]}${end}`,`Tartib: ${a[0]}${end}`,`The order: ${a[0]}${end}`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(263);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["yr","Год, года или лет?","Год, года yoki лет?","Год, года or лет?"],["ex","Вста'вьте сло'во","Soʻzni yozing","Type the word"],["dt","Кому'?","Кому? (kimga?)","Кому? (to whom?)"],["sc","Пра'вильное предложе'ние","Toʻgʻri gap","The correct sentence"],["pr","Мне, тебе', вам","Мне, тебе, вам","Мне, тебе, вам"],["wb","Бы'ло и'ли бу'дет?","Было yoki будет?","Было or будет?"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]].map(m=>[m[0],A(m[1]),m[2],m[3]]);
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// класс слова (w[4]: 0 — формы «кому?», 1 — прочее): отвлекающие варианты перевода берём из того же класса
const nm=w=>ac(w[0]).replace(/\?$/,"");
const pickOthers=(w,shf)=>{const rest=TRW.filter(v=>v!==w&&tg(v)!==tg(w));return shf(rest.filter(v=>v[4]===w[4])).concat(shf(rest.filter(v=>v[4]!==w[4]))).slice(0,2)};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=pickOthers(w,shT);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("yr",14,()=>BT_.yr());
 addN("ex",14,()=>BT_.ex());
 addN("dt",14,()=>BT_.dt());
 addN("sc",14,()=>BT_.sc());
 addN("pr",14,()=>BT_.pr());
 addN("wb",14,()=>BT_.wb());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=pickOthers(w,shuffle);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.yr(),()=>B.yr(),()=>B.yr(),()=>B.ex(),()=>B.ex(),()=>B.dt(),()=>B.dt(),()=>B.sc(),()=>B.sc(),()=>B.pr(),()=>B.pr(),()=>B.wb(),()=>B.wb(),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Мне 21 год. Я студентка. У меня есть брат Алишер. Брату 12 лет. Он школьник. Маме 45 лет, папе 48 лет. Бабушке 71 год, дедушке 80 лет. Сегодня день рождения Ахмада. Вчера ему было 21 год. Сегодня ему 22 года. Завтра Алишеру будет 13 лет.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Нодире 21 год.",0,"В тексте: «Мне 21 год».","Matnda: «Мне 21 год».","In the text: «Мне 21 год».");
 tf("Алишеру 13 лет.",1,"В тексте: «Брату 12 лет». «13 лет» — завтра.","Matnda: «Брату 12 лет». «13 лет» — ertaga.","In the text: «Брату 12 лет». «13 лет» is tomorrow.");
 tf("Бабушке 70 лет.",1,"В тексте: «Бабушке 71 год».","Matnda: «Бабушке 71 год».","In the text: «Бабушке 71 год».");
 tf("Папе 48 лет.",0,"В тексте: «Папе 48 лет».","Matnda: «Папе 48 лет».","In the text: «Папе 48 лет».");
 tf("Вчера Ахмаду было 21 год.",0,"В тексте: «Вчера ему было 21 год».","Matnda: «Вчера ему было 21 год».","In the text: «Вчера ему было 21 год».");
 tf("Завтра Нодире будет 22 года.",1,"В тексте: «Завтра Алишеру будет 13 лет».","Matnda: «Завтра Алишеру будет 13 лет».","In the text: «Завтра Алишеру будет 13 лет».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько лет Нодире?",["20 лет.","21 год.","22 года."],1,"В тексте: «Мне 21 год».","Matnda: «Мне 21 год».","In the text: «Мне 21 год».");
 c("Кто школьник?",["Нодира.","Алишер.","Ахмад."],1,"В тексте: «Брат Алишер … Он школьник».","Matnda: «Брат Алишер … Он школьник».","In the text: «Брат Алишер … Он школьник».");
 c("Кому 80 лет?",["Бабушке.","Папе.","Дедушке."],2,"В тексте: «Дедушке 80 лет».","Matnda: «Дедушке 80 лет».","In the text: «Дедушке 80 лет».");
 c("Сколько лет маме?",["45 лет.","48 лет.","71 год."],0,"В тексте: «Маме 45 лет».","Matnda: «Маме 45 лет».","In the text: «Маме 45 лет».");
 c("Что сегодня?",["День рождения Ахмада.","День рождения Алишера.","День рождения Нодиры."],0,"В тексте: «Сегодня день рождения Ахмада».","Matnda: «Сегодня день рождения Ахмада».","In the text: «Сегодня день рождения Ахмада».");
 c("Сколько лет Ахмаду сегодня?",["21 год.","22 года.","23 года."],1,"В тексте: «Сегодня ему 22 года».","Matnda: «Сегодня ему 22 года».","In the text: «Сегодня ему 22 года».");
 c("Кому завтра будет 13 лет?",["Ахмаду.","Нодире.","Алишеру."],2,"В тексте: «Завтра Алишеру будет 13 лет».","Matnda: «Завтра Алишеру будет 13 лет».","In the text: «Завтра Алишеру будет 13 лет».");
 c("Сколько лет бабушке?",["70 лет.","71 год.","72 года."],1,"В тексте: «Бабушке 71 год».","Matnda: «Бабушке 71 год».","In the text: «Бабушке 71 год».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${nm(q.w)}» nimani anglatadi?`,`What does «${nm(q.w)}» mean?`,`Что значит «${nm(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${nm(q.tw)}» nimani anglatadi?`,`What does «${nm(q.tw)}» mean?`,`Что значит «${nm(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,PP,FM,STRS,yw}
};
});

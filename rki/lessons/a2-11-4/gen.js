/* Генераторы урока A2-11.4 «Что и ли: Он сказал, что…» (модуль A2-11 «Потому что, чтобы, если»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. «Что или ли?» — только по месту пропуска: после глагола речи и знания пропуск стоит перед фактом (знает, ___ Нодира дома → что), после слова, о котором спрашивают, — перед остальным (дома ___ папа → ли); так «ли» и «что» не могут оба подойти. Глагол речи в «выберите глагол» — только пары «сказал/спросил» с третьим вариантом другого рода (сказал при женском подлежащем), чтобы «знает», «ответил» и другие допустимые глаголы не попадали в варианты.
   Сцены: словарь пар «человек — место» и «человек — действие»: самаркандцы (Нодира, Ахмад, Алишер, мама, папа) говорят друг о друге, ташкентцы (Кейт, Мария, Реза) — друг о друге; Алишер (12) — не на работе и не в кафе; в Бухару и другие города здесь не едут. Время глагола после «что» — как в прямой речи; «придёт», «приедет», «если», «когда» не берутся.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); формы слов в данных записаны полностью. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INCH=IN("Вы'берите сло'во: что и'ли ли?","Soʻzni tanlang: что yoki ли?","Choose the word: что or ли?");
const INVB=IN("Вы'берите глаго'л.","Feʼlni tanlang.","Choose the verb.");
const INTN=IN("Вы'берите сло'во: како'е вре'мя?","Soʻzni tanlang: qaysi zamon?","Choose the word: which tense?");
const INPN=IN("Вы'берите сло'во: он и'ли она'?","Soʻzni tanlang: он yoki она?","Choose the word: он or она?");
const INV=IN("Напиши'те сло'во: что и'ли ли.","Soʻzni yozing: что yoki ли.","Type the word: что or ли.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri boʻlishi mumkin; asosiylari qabul qilinadi.","Make a sentence. Several orders may be right; the main ones are accepted.");
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// люди: n — имя в начале предложения, nl — имя внутри предложения, g — род, kid — ребёнок, grp — город, pl — места («дома», «в парке»)
const PE=[
 {n:"Нодира",nl:"Нодира",g:"f",grp:1,pl:["дома","в университете","в библиотеке","в кафе","в парке"]},
 {n:"Ахмад",nl:"Ахмад",g:"m",grp:1,pl:["дома","в университете","в библиотеке","в кафе","в парке"]},
 {n:"Алишер",nl:"Алишер",g:"m",grp:1,kid:1,pl:["дома","в школе","в парке"]},
 {n:"Мама",nl:"мама",g:"f",grp:1,pl:["дома","в магазине","на рынке"]},
 {n:"Папа",nl:"папа",g:"m",grp:1,pl:["дома","на работе"]},
 {n:"Кейт",nl:"Кейт",g:"f",grp:2,pl:["дома","в школе","в кафе","в парке"]},
 {n:"Мария",nl:"Мария",g:"f",grp:2,pl:["дома","в университете","в кафе","в библиотеке"]},
 {n:"Реза",nl:"Реза",g:"m",grp:2,pl:["дома","в кафе","в парке","на работе"]}
];
// пара «говорящий — о ком говорит»: из одной группы и разные люди
function pair(pk){let a,b;do{a=pk(PE);b=pk(PE.filter(x=>x.grp===a.grp))}while(a===b);return [a,b]}
const SAY=p=>p.g==="f"?"сказала":"сказал",ASK=p=>p.g==="f"?"спросила":"спросил",HEAR=p=>p.g==="f"?"слышала":"слышал",LEARN=p=>p.g==="f"?"узнала":"узнал";
const BYL=p=>p.g==="f"?"была":"был";
const PRON=p=>p.g==="f"?"она":"он";
// глаголы для «что»: знает, думает, сказал(а), слышал(а), узнал(а)
const VCH=[p=>"знает",p=>"думает",p=>SAY(p),p=>HEAR(p),p=>LEARN(p)];
// «ли»: спросил(а), не знает, хочет узнать
const VLI=[p=>ASK(p),p=>"не знает",p=>"хочет узнать"];
const THING=["урок","экзамен","дождь","концерт"];
const DAY=["завтра","в субботу","в воскресенье"];
const DEST=["в кино","в парк","в театр","в кафе"];
const WORK=["аптека","банк","почта","библиотека","кафе"];
// факт: [фраза после «что», вид]; a — говорящий, b — о ком
function FACT(pk,b){
 const k=pk([1,2,3,4]);
 if(k===1)return {s:`${b.nl} ${pk(b.pl)}`,p:b};
 if(k===2){const d=pk(DAY),t=pk(THING);return {s:`${d} будет ${t}`,p:b,day:d,thing:t}}
 if(k===3)return {s:`${b.nl} будет ${pk(b.pl)}`,p:b};
 if(k===4)return {s:`${b.nl} ${BYL(b)} ${pk(b.pl)}`,p:b};
 return {s:`${b.nl} ${BYL(b)} ${pk(b.pl)}`,p:b};
}
// вопрос: key — слово перед «ли», rest — остальное; direct — прямой вопрос; ord — слова для сборки
function QLI(pk,b){
 const k=pk([1,2,3,4,5]);
 if(k===1)return {key:"дома",rest:b.nl,direct:`${cap(b.nl)} дома?`,pre:[],post:[b.nl]};
 if(k===2){const t=pk([["билеты","на завтра"],["места","в кафе"]]);return {key:"есть",rest:`${t[0]} ${t[1]}`,direct:`Есть ${t[0]} ${t[1]}?`,post:[t[0],t[1]]}}
 if(k===3){const t=pk(THING),d=pk(DAY);return {key:"будет",rest:`${d} ${t}`,direct:`${cap(d)} будет ${t}?`,post:[...d.split(" "),t],alt:[[t,...d.split(" ")]]}}
 if(k===4){const d=pk(DEST);return {key:"пойдёт",rest:`${b.nl} ${d}`,direct:`${cap(b.nl)} пойдёт ${d}?`,post:[b.nl,...d.split(" ")]}}
 const w=pk(WORK);return {key:"работает",rest:w,direct:`${cap(w)} работает?`,post:[w]};
}
// глаголы для «времени»: [настоящее, прошедшее м., прошедшее ж., будущее, 1-е лицо, 1-е лицо м. прош., ж. прош., будущее 1-е]; obj — для кого что
const VT=[
 {pr:"читает",pm:"читал",pf:"читала",fu:"будет читать",d1:"читаю",obj:"книгу",who:["Нодира","Ахмад","Алишер","Кейт","Мария","Реза"]},
 {pr:"пишет",pm:"писал",pf:"писала",fu:"будет писать",d1:"пишу",obj:"письмо",who:["Нодира","Ахмад","Кейт","Мария","Реза"]},
 {pr:"играет",pm:"играл",pf:"играла",fu:"будет играть",d1:"играю",obj:"в футбол",who:["Ахмад","Алишер"]},
 {pr:"работает",pm:"работал",pf:"работала",fu:"будет работать",d1:"работаю",obj:"в школе",who:["Кейт"]},
 {pr:"работает",pm:"работал",pf:"работала",fu:"будет работать",d1:"работаю",obj:"дома",who:["Реза"]}
];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const B={};
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const SK={"Мама":"мама","Папа":"папа"};
 // --- что или ли (по месту пропуска)
 B.ch=()=>{
  const [a,b]=pair(pk);
  if(pk([0,1])===0){
   const f=FACT(pk,b);const v=pk(VCH)(a);
   const m=mk(["что","ли"],"что");
   return {t:"choice",q:[INCH,`${a.n} ${v}, … ${f.s}.`],o:m.o,a:m.a,
    why:Y(`После «${v}» идёт факт: «${v}, что …». «Ли» здесь нельзя: «ли» стоит после слова, о котором спрашивают.`,`«${v}» dan keyin fakt keladi: «${v}, что …». Bu yerda «ли» boʻlmaydi: «ли» soʻroq soʻzdan keyin turadi.`,`After «${v}» comes a fact: «${v}, что …». «Ли» does not fit here: «ли» stands after the word you ask about.`)};
  }
  const q=QLI(pk,b);const v=pk(VLI)(a);const m=mk(["что","ли"],"ли");
  return {t:"choice",q:[INCH,`${a.n} ${v}, ${q.key} … ${q.rest}.`],o:m.o,a:m.a,
   why:Y(`Это вопрос: «${q.direct}» → «${q.key} ли». «Ли» стоит после слова «${q.key}».`,`Bu savol: «${q.direct}» → «${q.key} ли». «Ли» «${q.key}» soʻzidan keyin turadi.`,`This is a question: «${q.direct}» → «${q.key} ли». «Ли» stands after the word «${q.key}».`)};
 };
 // --- напишите «что» или «ли»
 B.ty=()=>{
  const [a,b]=pair(pk);
  if(pk([0,1])===0){const f=FACT(pk,b);const v=pk(VCH)(a);
   return {t:"type",q:[INV,`${a.n} ${v}, … ${f.s}. (что / ли)`],a:["что"],
    why:Y(`После «${v}» — факт: «что».`,`«${v}» dan keyin — fakt: «что».`,`After «${v}» there is a fact: «что».`)}}
  const q=QLI(pk,b);const v=pk(VLI)(a);
  return {t:"type",q:[INV,`${a.n} ${v}, ${q.key} … ${q.rest}. (что / ли)`],a:["ли"],
   why:Y(`Вопрос: «${q.direct}» → «${q.key} ли».`,`Savol: «${q.direct}» → «${q.key} ли».`,`A question: «${q.direct}» → «${q.key} ли».`)};
 };
 // --- глагол: сказал или спросил
 B.vb=()=>{
  const [a,b]=pair(pk);
  const wrong=a.g==="f"?(r=>r.replace(/а$/,"")):(r=>r+"а");
  if(pk([0,1])===0){const f=FACT(pk,b);const r=SAY(a);const m=mk([r,wrong(r),ASK(a)],r);
   return {t:"choice",q:[INVB,`${a.n} …, что ${f.s}.`],o:m.o,a:m.a,
    why:Y(`Факт: «${r}, что …». «Спросил» нужен для вопроса: «спросил, дома ли …». ${a.g==="f"?`${a.n} — она: «${r}».`:`${a.n} — он: «${r}».`}`,`Fakt: «${r}, что …». «Спросил» savol uchun: «спросил, дома ли …». ${a.g==="f"?`${a.n} — ayol: «${r}».`:`${a.n} — erkak: «${r}».`}`,`A fact: «${r}, что …». «Спросил» is for a question: «спросил, дома ли …». ${a.g==="f"?`${a.n} is a woman: «${r}».`:`${a.n} is a man: «${r}».`}`)};
  }
  const q=QLI(pk,b);const r=ASK(a);const m=mk([r,wrong(r),"спросили"],r);
  return {t:"choice",q:[INVB,`${a.n} …, ${q.key} ли ${q.rest}.`],o:m.o,a:m.a,
   why:Y(`Вопрос: «${r}, ${q.key} ли …». «Сказал» нужен, когда это факт: «сказал, что …».`,`Savol: «${r}, ${q.key} ли …». «Сказал» fakt uchun: «сказал, что …».`,`A question: «${r}, ${q.key} ли …». «Сказал» is for a fact: «сказал, что …».`)};
 };
 // --- время глагола: как в прямой речи
 B.tn=()=>{
  let v,p;do{v=pk(VT);p=PE.find(x=>x.n===pk(v.who))}while(!p);
  const t=pk([0,1,2]);
  const d=t===0?`Я ${v.d1} ${v.obj}.`:t===1?`Я ${p.g==="f"?v.pf:v.pm} ${v.obj}.`:`Я буду ${v.fu.replace("будет ","")} ${v.obj}.`;
  const forms=[v.pr,p.g==="f"?v.pf:v.pm,v.fu];const r=forms[t];const m=mk(forms,r);
  const tn=["настоящее: читает","прошедшее: читал","будущее: будет читать"];
  return {t:"choice",q:[INTN,`${p.n} ${SAY(p)}: «${d}» → ${p.n} ${SAY(p)}, что ${PRON(p)} … ${v.obj}.`],o:m.o,a:m.a,
   why:Y(`Время то же, что в словах человека: «${d}» → «${r}».`,`Zamon toʻgʻri nutqdagi bilan bir xil: «${d}» → «${r}».`,`The tense is the same as in the direct speech: «${d}» → «${r}».`)};
 };
 // --- он или она
 B.pn=()=>{
  const sp=pk(PE);const t=pk([0,1,2]);const pl=pk(sp.pl);
  const d=t===0?`Я ${pl}.`:t===1?`Я буду ${pl}.`:`Я ${BYL(sp)} ${pl}.`;
  const tail=t===0?pl:t===1?`будет ${pl}`:`${BYL(sp)} ${pl}`;
  const m=mk(["он","она","они"],PRON(sp));
  return {t:"choice",q:[INPN,`${sp.n} ${SAY(sp)}: «${d}» → ${sp.n} ${SAY(sp)}, что … ${tail}.`],o:m.o,a:m.a,
   why:Y(`«Я» — это ${sp.n}: ${PRON(sp)}.`,`Toʻgʻri nutqdagi «Я» — bu ${sp.n}: ${sp.g==="f"?"она (ayol)":"он (erkak)"}.`,`The «Я» in the direct speech is ${sp.n}: ${sp.g==="f"?"она (a woman)":"он (a man)"}.`)};
 };
 // --- порядок слов
 B.ord=()=>{
  const [a,b]=pair(pk);
  if(pk([0,1,1])===0){
   const f=FACT(pk,b);const v=pk(VCH)(a);const w=f.s.split(" ");
   const t=[a.n,v,"что",...w];const ans=`${a.n} ${v}, что ${f.s}`;
   const alts=[ans];if(f.day)alts.push(`${a.n} ${v}, что ${f.thing} будет ${f.day}`);
   const NEU=["знает","думает"];if(f.s.startsWith(b.nl+" ")&&(a.g===b.g||(NEU.includes(v)&&!/ (была|был) /.test(f.s))))alts.push(`${cap(b.nl)} ${v}, что ${a.nl} ${f.s.slice(b.nl.length+1)}`);
   return {t:"order",q:INO,w:sh(t),a:alts,end:".",why:Y(`Правильно: ${ans}.`,`Toʻgʻri: ${ans}.`,`Right: ${ans}.`)};
  }
  const q=QLI(pk,b);const v=pk(VLI)(a);const vw=v.split(" ");
  const t=[a.n,...vw,q.key,"ли",...q.post];
  const ans=`${a.n} ${v}, ${q.key} ли ${q.post.join(" ")}`;
  const alts=[ans];if(q.alt)alts.push(`${a.n} ${v}, ${q.key} ли ${q.alt[0].join(" ")}`);
  const NEU2=["не знает","хочет узнать"];if(q.post.includes(b.nl)&&(NEU2.includes(v)||a.g===b.g))alts.push(`${cap(b.nl)} ${v}, ${q.key} ли ${q.post.map(x=>x===b.nl?a.nl:x).join(" ")}`);
  return {t:"order",q:INO,w:sh(t),a:alts,end:".",why:Y(`Правильно: ${ans}. «Ли» — сразу после «${q.key}».`,`Toʻgʻri: ${ans}. «Ли» — «${q.key}» dan keyin darrov.`,`Right: ${ans}. «Ли» comes right after «${q.key}».`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")};};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["сказа'ла","спроси'ла","отве'тила","узнала'","слы'шала","обеща'ла","наде'юсь","ка'жется","наве'рное","ра'дио","ду'мала","знала'"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(2114);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["ch","Что и'ли ли?","что yoki ли?","что or ли?"],["vb","Сказа'л и'ли спроси'л?","Сказа'л yoki спроси'л?","Сказа'л or спроси'л?"],["tn","Вре'мя глаго'ла","Feʼl zamoni","The tense of the verb"],["pn","Он и'ли она'?","Он yoki она'?","Он or она'?"],["ty","Напиши'те «что» и'ли «ли»","«что» yoki «ли» ni yozing","Type «что» or «ли»"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Где ударе'ние?","Urgʻu qayerda?","Where is the stress?"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ch",16,()=>BT_.ch());
 addN("vb",12,()=>BT_.vb());
 addN("tn",12,()=>BT_.tn());
 addN("pn",12,()=>BT_.pn());
 addN("ty",14,()=>BT_.ty());
 addN("ord",12,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ch(),()=>B.ch(),()=>B.ch(),()=>B.ch(),()=>B.vb(),()=>B.vb(),()=>B.tn(),()=>B.tn(),()=>B.tn(),()=>B.pn(),()=>B.pn(),()=>B.ty(),()=>B.ty(),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ахмад сказал, что завтра будет экзамен.",0,"В тексте: «Он сказал, что завтра будет экзамен».","Matnda: «Он сказал, что завтра будет экзамен».","In the text: «Он сказал, что завтра будет экзамен».");
 tf("Нодира знала, что экзамен завтра.",1,"В тексте: «Я не знала, что экзамен завтра».","Matnda: «Я не знала, что экзамен завтра».","In the text: «Я не знала, что экзамен завтра».");
 tf("Нодира ответила, что она не готова.",1,"В тексте: «Я ответила, что готова».","Matnda: «Я ответила, что готова».","In the text: «Я ответила, что готова».");
 tf("По радио сказали, что завтра будет дождь.",0,"В тексте: «По радио сказали, что завтра будет дождь».","Matnda: «По радио сказали, что завтра будет дождь».","In the text: «По радио сказали, что завтра будет дождь».");
 tf("Алишер обещал, что будет дома в шесть.",1,"В тексте: «Он обещал, что будет дома в пять».","Matnda: «Он обещал, что будет дома в пять».","In the text: «Он обещал, что будет дома в пять».");
 tf("Мама спросила, дома ли Алишер.",0,"В тексте: «Мама спросила, дома ли Алишер».","Matnda: «Мама спросила, дома ли Алишер».","In the text: «Мама спросила, дома ли Алишер».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто спросил Нодиру, готова ли она?",["Мама.","Ахмад.","Алишер."],1,"В тексте: «Ахмад спросил, готова ли я».","Matnda: «Ахмад спросил, готова ли я».","In the text: «Ахмад спросил, готова ли я».");
 c("Что Нодира ответила Ахмаду?",["Что экзамен завтра.","Что завтра будет хорошая погода.","Что она готова."],2,"В тексте: «Я ответила, что готова».","Matnda: «Я ответила, что готова».","In the text: «Я ответила, что готова».");
 c("Что сказали по радио?",["Что завтра будет дождь.","Что завтра будет экзамен.","Что Алишер дома."],0,"В тексте: «По радио сказали, что завтра будет дождь».","Matnda: «По радио сказали, что завтра будет дождь».","In the text: «По радио сказали, что завтра будет дождь».");
 c("Кто сказал, что завтра будет экзамен?",["Алишер.","Мама.","Ахмад."],2,"В тексте: «Вчера мне позвонил Ахмад. Он сказал, что завтра будет экзамен».","Matnda: «Вчера мне позвонил Ахмад. Он сказал, что завтра будет экзамен».","In the text: «Вчера мне позвонил Ахмад. Он сказал, что завтра будет экзамен».");
 c("Что Нодира не знала?",["Что экзамен завтра.","Что Алишер дома.","Что Ахмад готов."],0,"В тексте: «Я не знала, что экзамен завтра».","Matnda: «Я не знала, что экзамен завтра».","In the text: «Я не знала, что экзамен завтра».");
 c("Когда Алишер обещал быть дома?",["В шесть.","В семь.","В пять."],2,"В тексте: «Он обещал, что будет дома в пять».","Matnda: «Он обещал, что будет дома в пять».","In the text: «Он обещал, что будет дома в пять».");
 c("Что знал Алишер?",["Что завтра будет дождь.","Что у Нодиры завтра экзамен.","Что Нодира готова."],1,"В тексте: «Он знал, что у меня завтра экзамен».","Matnda: «Он знал, что у меня завтра экзамен».","In the text: «Он знал, что у меня завтра экзамен».");
 c("Где был Алишер, когда мама спросила?",["Дома.","В школе.","В парке."],2,"В тексте: «Мама спросила, дома ли Алишер. Он был в парке».","Matnda: «Мама спросила, дома ли Алишер. Он был в парке».","In the text: «Мама спросила, дома ли Алишер. Он был в парке».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // слово в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,PE,FACT,QLI,VT,STRS}
};
});

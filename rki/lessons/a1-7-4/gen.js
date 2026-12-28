/* Генераторы урока A1-7.4 «Числа и даты»: тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — явные ошибки (простое число вместо порядкового, месяц без формы даты), а не «ещё одна дата».
   Ответы с вводом — одно слово (для 21–29 и 31 спрашиваем только последнее слово). Родительный падеж не объясняется: «пятого мая» — готовая форма.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ударение (ns:1) знаки не подставляются. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const ORD=LESSON.ord;                                  // 31 порядковое (ср. р.): первое … тридцать первое
const ORDG=ORD.map(LESSON.ordG);                       // форма «когда?»: первого …
const MON=LESSON.mon;                                  // [им., в дате, uz, en]
const CARD=["один","два","три","четыре","пять","шесть","семь","восемь","девять","десять","одиннадцать","двенадцать","тринадцать","четырнадцать","пятнадцать","шестнадцать","семнадцать","восемнадцать","девятнадцать","двадцать","двадцать один","двадцать два","двадцать три","двадцать четыре","двадцать пять","двадцать шесть","двадцать семь","двадцать восемь","двадцать девять","тридцать","тридцать один"];
const MD=[31,28,31,30,31,30,31,31,30,31,30,31];       // дней в месяце (февраль — 28: дата 29 не берётся)
const HOL=[["Новый год",1,0],["Навруз",21,2],["День независимости",1,8],["День учи'теля и наста'вников",1,9]];   // [название, число, индекс месяца]
const dateOf=(d,m)=>`${d} ${MON[m][1]}`;
const last=s=>s.split(" ").pop();
const head=s=>s.split(" ").slice(0,-1).join(" ");
const STRS=["пе'рвое","второ'е","тре'тье","четвё'ртое","пя'тое","седьмо'е","деся'тое","одинна'дцатое","двена'дцатое","двадца'тое","тридца'тое","апре'ля","ию'ля","сентября'","число'","Навру'з"];
const whyOrd=(d)=>Y(`${d} → ${ORD[d-1]} (какое число? → -ое).`,`${d} → ${ORD[d-1]} (какое число? → -ое).`,`${d} → ${ORD[d-1]} (which date? → -ое).`);
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const rd=()=>{const m=pk([0,1,2,3,4,5,6,7,8,9,10,11]);return {d:pk(Array.from({length:MD[m]},(_,i)=>i+1)),m}};
 const insO=I(CH+". Toʻgʻri soʻzni tanlang.",CH+". Choose the correct word.",CH+". Выберите правильное слово.");
 // --- цифра → порядковое (выбор): «Сегодня 7 мая. Сегодня … мая.»
 B.od=(d0)=>{const r=rd();const d=d0||r.d;const m=d0?pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d)):r.m;
  const n=d-1;const nb=n===0?1:n===30?29:pk([n-1,n+1]);
  const right=ORD[n];const wrong=[ORD[nb],CARD[n]];
  const hd0=head(right);const t=`Сегодня ${d} ${MON[m][1]}. Сегодня … ${MON[m][1]}.`;
  const o=mk([right,...wrong],right);
  return {t:"choice",q:[insO,t],o:o.o,a:o.a,ns:1,why:whyOrd(d)}};
 // --- порядковое → цифра
 B.dw=(d0)=>{const d=d0||pk(Array.from({length:31},(_,i)=>i+1));const n=d-1;
  const w1=pk(Array.from({length:31},(_,i)=>i+1).filter(x=>x!==d&&Math.abs(x-d)<=3&&x!==d));const w2=pk(Array.from({length:31},(_,i)=>i+1).filter(x=>x!==d&&x!==w1&&(x%10===d%10||Math.abs(x-d)<=6)));
  const o=mk([String(d),String(w1),String(w2)],String(d));
  return {t:"choice",q:[I(CH+". Raqamni tanlang.",CH+". Choose the digit.",CH+". Выберите цифру."),`«${ORD[n]}»`],o:o.o,a:o.a,ns:1,why:Y(`${ORD[n]} = ${d}.`,`${ORD[n]} = ${d}.`,`${ORD[n]} = ${d}.`)}};
 // --- ввод порядкового (одно слово): «Сегодня 23 мая. Сегодня двадцать … мая.»
 B.vf=(d0)=>{const d=d0||pk(Array.from({length:31},(_,i)=>i+1));const n=d-1;const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));
  const o=ORD[n];const hd=head(o);
  return {t:"type",q:[I(VS+". Soʻzni yozing.",VS+". Type the word.",VS+". Впишите слово."),`Сегодня ${d} ${MON[m][1]}. Сегодня ${hd?hd+" ":""}… ${MON[m][1]}.`],a:[last(o)],ns:1,why:whyOrd(d)}};
 // --- месяц в дате (выбор): «Сегодня пятое … (май).»
 B.mo=(m0)=>{const m=m0!==undefined?m0:pk([0,1,2,3,4,5,6,7,8,9,10,11]);const d=pk(Array.from({length:MD[m]},(_,i)=>i+1));
  const other=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>x!==m));
  const o=mk([MON[m][1],MON[m][0],MON[other][1]],MON[m][1]);
  return {t:"choice",q:[I(CH+". Oy nomini tanlang.",CH+". Choose the month.",CH+". Выберите месяц."),`Сегодня ${ORD[d-1]} … (${MON[m][0]}).`],o:o.o,a:o.a,ns:1,
   why:Y(`В дате: ${MON[m][0]} → ${MON[m][1]}.`,`Sanada: ${MON[m][0]} → ${MON[m][1]}.`,`In a date: ${MON[m][0]} → ${MON[m][1]}.`)}};
 // --- месяц в дате (ввод)
 B.mt=(m0)=>{const m=m0!==undefined?m0:pk([0,1,2,3,4,5,6,7,8,9,10,11]);const d=pk(Array.from({length:MD[m]},(_,i)=>i+1));
  return {t:"type",q:[I(VS+". Oy nomini sanadagi shaklda yozing.",VS+". Write the month in the form used in a date.",VS+". Впишите месяц в форме даты."),`Сегодня ${ORD[d-1]} … (${MON[m][0]}).`],a:[MON[m][1]],ns:1,
   why:Y(`В дате: ${MON[m][0]} → ${MON[m][1]}.`,`Sanada: ${MON[m][0]} → ${MON[m][1]}.`,`In a date: ${MON[m][0]} → ${MON[m][1]}.`)}};
 // --- «когда?» (ввод, одно слово): «Мой день рождения — 12 мая. Когда? — … мая.»
 B.kd=(d0)=>{const d=d0||pk(Array.from({length:31},(_,i)=>i+1));const n=d-1;const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));
  const g=ORDG[n];const hd=head(g);
  return {t:"type",q:[I(VS+". «Когда?» savoliga javob yozing (bitta soʻz).",VS+". Answer «Когда?» (one word).",VS+". Ответьте на вопрос «Когда?» (одно слово)."),`Когда твой день рождения? — ${d} ${MON[m][1]}. — ${hd?cap(hd)+" ":""}… ${MON[m][1]}.`],a:[last(g)],ns:1,
   why:Y(`«Когда?» → -ого: ${ORD[n]} → ${g}.`,`«Когда?» → -ого: ${ORD[n]} → ${g}.`,`«Когда?» → -ого: ${ORD[n]} → ${g}.`)}};
 // --- «Какое число?» или «Когда?» (выбор формы)
 B.kk=()=>{const d=pk(Array.from({length:31},(_,i)=>i+1));const n=d-1;const isK=pk([true,false]);const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));
  const right=isK?ORDG[n]:ORD[n];const wrong=isK?ORD[n]:ORDG[n];const o=mk([right,wrong],right);
  const q=isK?`— Когда твой день рождения? — … ${MON[m][1]}.`:`— Какое сегодня число? — Сегодня … ${MON[m][1]}.`;
  const hd=head(right);
  return {t:"choice",q:[insO,hd?q.replace("…",hd+" …"):q],o:o.o.map(x=>last(x)),a:o.a,ns:1,
   why:isK?Y("«Когда?» → -ого.","«Когда?» → -ого.","«Когда?» → -ого."):Y("«Какое число?» → -ое.","«Какое число?» → -ое.","«Какое число?» → -ое.")}};
 // --- праздник ↔ дата
 B.ho=(i0,way0)=>{const i=i0!==undefined?i0:pk([0,1,2,3]);const way=way0!==undefined?way0:pk([0,1]);const h=HOL[i];
  const dstr=x=>`${cap(ORDG[x[1]-1])} ${MON[x[2]][1]}`;
  const others=sh(HOL.filter((_,k)=>k!==i)).slice(0,2);
  if(way===0){const o=mk([dstr(h),...others.map(dstr)],dstr(h));
   return {t:"choice",q:[insO,`Когда ${h[0]}?`],o:o.o,a:o.a,ns:1,why:Y(`${h[0]} — ${dstr(h).toLowerCase()}.`,`${h[0]} — ${dstr(h).toLowerCase()}.`,`${h[0]} — ${dstr(h).toLowerCase()}.`)}}
  const o=mk([h[0],...others.map(x=>x[0])],h[0]);
  return {t:"choice",q:[insO,`Какой праздник ${ORDG[h[1]-1]} ${MON[h[2]][1]}?`],o:o.o,a:o.a,ns:1,why:Y(`${cap(ORDG[h[1]-1])} ${MON[h[2]][1]} — ${h[0]}.`,`${cap(ORDG[h[1]-1])} ${MON[h[2]][1]} — ${h[0]}.`,`${cap(ORDG[h[1]-1])} ${MON[h[2]][1]} — ${h[0]}.`)}};
 // --- вопрос и ответ (выбор): неверные варианты — простое число или месяц без формы даты
 B.qa=(k0)=>{const k=k0!==undefined?k0:pk([0,1]);const d=pk(Array.from({length:31},(_,i)=>i+1));const n=d-1;const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));
  if(k===0){const r=`Сегодня ${ORD[n]} ${MON[m][1]}.`;const o=mk([r,`Сегодня ${CARD[n]} ${MON[m][1]}.`,`Сегодня ${ORD[n]} ${MON[m][0]}.`],r);
   return {t:"choice",q:[I(CH+". Javobni tanlang.",CH+". Choose the answer.",CH+". Выберите ответ."),"Какое сегодня число?"],o:o.o,a:o.a,ns:1,why:Y("«Какое число?» → порядковое число и месяц в форме даты.","«Какое число?» → tartib son va sanadagi oy shakli.","«Какое число?» → an ordinal and the month in the date form.")}}
  const r=`${cap(ORDG[n])} ${MON[m][1]}.`;const o=mk([r,`${cap(CARD[n])} ${MON[m][1]}.`,`${cap(ORDG[n])} ${MON[m][0]}.`],r);
  return {t:"choice",q:[I(CH+". Javobni tanlang.",CH+". Choose the answer.",CH+". Выберите ответ."),"Когда твой день рождения?"],o:o.o,a:o.a,ns:1,why:Y("«Когда?» → «-ого» и месяц в форме даты.","«Когда?» → «-ого» va sanadagi oy shakli.","«Когда?» → «-ого» and the month in the date form.")}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const d=pk(Array.from({length:31},(_,i)=>i+1));const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));const w=["Сегодня",...ORD[d-1].split(" "),MON[m][1]];
   return {t:"order",q:ordQ,w,a:[w.join(" ")],end:".",why:Y("Порядок: Сегодня — число — месяц.","Tartib: Сегодня — son — oy.","Order: Сегодня — the date — the month.")}}
  if(k===1){const x=pk(["сегодня","завтра"]);return {t:"order",q:ordQ,w:["Какое",x,"число"],a:[`Какое ${x} число`,`Какое число ${x}`],end:"?",why:Y("Вопрос: «Какое сегодня число?» (можно и «Какое число сегодня?»).","Savol: «Какое сегодня число?» («Какое число сегодня?» ham boʻladi).","A question: «Какое сегодня число?» («Какое число сегодня?» is also possible).")}}
  if(k===2){const h=pk([["твой","день","рождения"],["Новый","год"],["Навруз"],["День","независимости"]]);return {t:"order",q:ordQ,w:["Когда",...h],a:[`Когда ${h.join(" ")}`],end:"?",why:Y("Вопрос: «Когда …?».","Savol: «Когда …?».","A question: «Когда …?».")}}
  const d=pk(Array.from({length:31},(_,i)=>i+1));const m=pk([0,1,2,3,4,5,6,7,8,9,10,11].filter(x=>MD[x]>=d));const pl=pk([8,9,10,1,2,3].includes(m)?["в школу","в магазин","в парк"]:["в магазин","в парк"]);
  const dt=`${ORDG[d-1]} ${MON[m][1]}`;const w=[...dt.split(" "),"я","иду",...pl.split(" ")];w[0]=cap(w[0]);
  return {t:"order",q:ordQ,w,a:[`${cap(dt)} я иду ${pl}`,`Я иду ${pl} ${dt}`],end:".",why:Y("Порядок: когда — я иду — куда (можно и «Я иду … когда»).","Tartib: qachon — я иду — qayerga («Я иду … qachon» ham boʻladi).","Order: when — я иду — where to («Я иду … when» is also possible).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеёиоуыэюя]/i.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(74);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["od","Цифра → слово","Raqam → soʻz","Digit → word"],["dw","Слово → цифра","Soʻz → raqam","Word → digit"],["vf","Впиши число","Sonni yozing","Type the number"],["mo","Месяц в дате","Sanadagi oy","The month in a date"],["kd","Когда? Форма -ого","Когда? -ого shakli","Когда? The -ого form"],["kk","Какое число? или Когда?","Какое число? yoki Когда?","Какое число? or Когда?"],["ho","Праздники","Bayramlar","Holidays"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("od",14,i=>BT_.od());
 addN("dw",14,i=>BT_.dw());
 addN("vf",14,i=>BT_.vf());
 addN("mo",12,i=>BT_.mo(i%12));
 addN("kd",14,i=>BT_.kd());
 addN("kk",12,i=>BT_.kk());
 addN("ho",12,i=>BT_.ho(i%4,i<4?0:i<8?1:undefined));
 addN("qa",12,i=>BT_.qa(i%2));
 addN("ord",12,i=>BT_.ord(i%4));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.od(),()=>B.od(),()=>B.dw(),()=>B.vf(),()=>B.vf(),()=>B.mo(),()=>B.mt(),()=>B.kd(),()=>B.kk(),()=>B.ho(),()=>B.ho(),()=>B.qa(0),()=>B.qa(1),()=>B.ord(0),()=>B.ord(rnd([1,2,3])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Я живу в Самарканде. Алишер — мой брат. Сегодня тридцатое сентября. Завтра первое октября. Это День учи'теля и наста'вников. Мама — учительница, папа — учитель. Первого октября Алишер и я идём в магазин. Мы покупаем цветы.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Сегодня тридцатое сентября.",0,Y("В тексте: «Сегодня тридцатое сентября».","Matnda: «Сегодня тридцатое сентября».","In the text: «Сегодня тридцатое сентября»."));
 tf("Завтра второе октября.",1,Y("В тексте: «Завтра первое октября».","Matnda: «Завтра первое октября».","In the text: «Завтра первое октября»."));
 tf("Алишер — брат Нодиры.",0,Y("В тексте: «Алишер — мой брат».","Matnda: «Алишер — мой брат».","In the text: «Алишер — мой брат»."));
 tf("Нодира живёт в Ташкенте.",1,Y("В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде»."));
 tf("Мама — студентка.",1,Y("В тексте: «Мама — учительница».","Matnda: «Мама — учительница».","In the text: «Мама — учительница»."));
 tf("Завтра День учи'теля и наста'вников.",0,Y("В тексте: «Завтра первое октября. Это День учи'теля и наста'вников».","Matnda: «Завтра первое октября. Это День учи'теля и наста'вников».","In the text: «Завтра первое октября. Это День учи'теля и наста'вников»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Кто Нодира?"],["Студентка.","Учительница.","Врач."],0,W("В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка»."));
 c(["Где живёт Нодира?"],["В Ташкенте.","В Самарканде.","В Лондоне."],1,W("В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде»."));
 c(["Какое сегодня число?"],["Первое октября.","Двадцать девятое сентября.","Тридцатое сентября."],2,W("В тексте: «Сегодня тридцатое сентября».","Matnda: «Сегодня тридцатое сентября».","In the text: «Сегодня тридцатое сентября»."));
 c(["Какой завтра праздник?"],["Навруз.","День учи'теля и наста'вников.","Новый год."],1,W("В тексте: «Это День учи'теля и наста'вников».","Matnda: «Это День учи'теля и наста'вников».","In the text: «Это День учи'теля и наста'вников»."));
 c(["Кто папа?"],["Студент.","Врач.","Учитель."],2,W("В тексте: «Папа — учитель».","Matnda: «Папа — учитель».","In the text: «Папа — учитель»."));
 c(["Куда идут Алишер и Нодира?"],["В магазин.","В школу.","В парк."],0,W("В тексте: «Алишер и я идём в магазин».","Matnda: «Алишер и я идём в магазин».","In the text: «Алишер и я идём в магазин»."));
 c(["Когда они идут в магазин?"],["Тридцатого сентября.","Первого октября.","Двадцать первого марта."],1,W("В тексте: «Первого октября Алишер и я идём в магазин».","Matnda: «Первого октября Алишер и я идём в магазин».","In the text: «Первого октября Алишер и я идём в магазин»."));
 c(["Что они покупают?"],["Цветы.","Подарки.","Ёлку."],0,W("В тексте: «Мы покупаем цветы».","Matnda: «Мы покупаем цветы».","In the text: «Мы покупаем цветы»."));
 return T;
}
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала прочитайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,STRS,HOL,ORD,ORDG,MON,CARD}
};
});

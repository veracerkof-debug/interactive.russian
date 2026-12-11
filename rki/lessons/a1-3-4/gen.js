/* Генераторы урока A1-3.4: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — неподходящие формы слова этот / эта / это / эти или глагола.
   «дома'» (мн. число) пишется только с явным знаком ударения; мн. число среднего рода (окна) не используется (оно не изучалось). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl,nat}=E;
/* ---------- данные ---------- */
// g — род: m «он», f «она», n «оно», p «они» (только мн. число); sg/ss — единственное (без знака / со знаком), pl/ps — множественное (null — нет),
// an — «Кто?» (1) или «Что?» (0), v — какие глаголы подходят: per (люди), obj (стоят), kr (кресло, молоко: стоит), none (без глагола)
const NOUNS=[
 {sg:"стол",ss:"стол",pl:"столы",ps:"столы'",g:"m",an:0,v:"obj"},
 {sg:"стакан",ss:"стака'н",pl:"стаканы",ps:"стака'ны",g:"m",an:0,v:"obj"},
 {sg:"холодильник",ss:"холоди'льник",pl:"холодильники",ps:"холоди'льники",g:"m",an:0,v:"obj"},
 {sg:"телефон",ss:"телефо'н",pl:"телефоны",ps:"телефо'ны",g:"m",an:0,v:"obj"},
 {sg:"словарь",ss:"слова'рь",pl:"словари",ps:"словари'",g:"m",an:0,v:"obj"},
 {sg:"дом",ss:"дом",pl:"дома",ps:"дома'",g:"m",an:0,v:"dom"},
 {sg:"брат",ss:"брат",pl:"братья",ps:"бра'тья",g:"m",an:1,v:"per"},
 {sg:"друг",ss:"друг",pl:"друзья",ps:"друзья'",g:"m",an:1,v:"per"},
 {sg:"студент",ss:"студе'нт",pl:"студенты",ps:"студе'нты",g:"m",an:1,v:"per"},
 {sg:"мальчик",ss:"ма'льчик",pl:"мальчики",ps:"ма'льчики",g:"m",an:1,v:"per"},
 {sg:"ребёнок",ss:"ребёнок",pl:"дети",ps:"де'ти",g:"m",an:1,v:"per"},
 {sg:"человек",ss:"челове'к",pl:"люди",ps:"лю'ди",g:"m",an:1,v:"per"},
 {sg:"учитель",ss:"учи'тель",pl:"учителя",ps:"учителя'",g:"m",an:1,v:"per"},
 {sg:"книга",ss:"кни'га",pl:"книги",ps:"кни'ги",g:"f",an:0,v:"obj"},
 {sg:"комната",ss:"ко'мната",pl:"комнаты",ps:"ко'мнаты",g:"f",an:0,v:"obj"},
 {sg:"кухня",ss:"ку'хня",pl:"кухни",ps:"ку'хни",g:"f",an:0,v:"obj"},
 {sg:"квартира",ss:"кварти'ра",pl:"квартиры",ps:"кварти'ры",g:"f",an:0,v:"obj"},
 {sg:"полка",ss:"по'лка",pl:"полки",ps:"по'лки",g:"f",an:0,v:"obj"},
 {sg:"тарелка",ss:"таре'лка",pl:"тарелки",ps:"таре'лки",g:"f",an:0,v:"obj"},
 {sg:"лампа",ss:"ла'мпа",pl:"лампы",ps:"ла'мпы",g:"f",an:0,v:"obj"},
 {sg:"тетрадь",ss:"тетра'дь",pl:"тетради",ps:"тетра'ди",g:"f",an:0,v:"obj"},
 {sg:"дверь",ss:"дверь",pl:"двери",ps:"две'ри",g:"f",an:0,v:"obj"},
 {sg:"вещь",ss:"вещь",pl:"вещи",ps:"ве'щи",g:"f",an:0,v:"obj"},
 {sg:"сестра",ss:"сестра'",pl:"сёстры",ps:"сёстры",g:"f",an:1,v:"per"},
 {sg:"девочка",ss:"де'вочка",pl:"девочки",ps:"де'вочки",g:"f",an:1,v:"per"},
 {sg:"подруга",ss:"подру'га",pl:"подруги",ps:"подру'ги",g:"f",an:1,v:"per"},
 {sg:"студентка",ss:"студе'нтка",pl:"студентки",ps:"студе'нтки",g:"f",an:1,v:"per"},
 {sg:"тётя",ss:"тётя",pl:"тёти",ps:"тёти",g:"f",an:1,v:"per"},
 {sg:"окно",ss:"окно'",pl:null,ps:null,g:"n",an:0,v:"none"},
 {sg:"кресло",ss:"кре'сло",pl:null,ps:null,g:"n",an:0,v:"kr"},
 {sg:"место",ss:"ме'сто",pl:null,ps:null,g:"n",an:0,v:"none"},
 {sg:"молоко",ss:"молоко'",pl:null,ps:null,g:"n",an:0,v:"kr"},
 {sg:"яблоко",ss:"я'блоко",pl:null,ps:null,g:"n",an:0,v:"none"},
 {sg:"родители",ss:null,pl:"родители",ps:"роди'тели",g:"p",an:1,v:"per"}
];
const DEM={m:"этот",f:"эта",n:"это",p:"эти"};
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const plain=s=>String(s).replace(/['́]/g,"");
const HAVEPL=NOUNS.filter(n=>n.pl&&n.sg&&n.g!=="p");               // есть и ед., и мн. число
const SGONLY=NOUNS.filter(n=>n.g!=="p");                  // есть ед. число
const PERS=NOUNS.filter(n=>n.v==="per"), OBJ=NOUNS.filter(n=>n.v==="obj"||n.v==="dom"||n.v==="kr");
// род → слово «он, она, оно, они» (с ударением)
const PRON={m:"он",f:"она'",n:"оно'",p:"они'"};
// глаголы: [они, он, мы, продолжение, место?]; place = 1 — продолжение «в парке / здесь» (можно переставить)
const VB_PER=[["работают","работает","работаем","в школе",1],["играют","играет","играем","в парке",1],["читают","читает","читаем","журнал",0],["говорят","говорит","говорим","по-русски",0],["гуляют","гуляет","гуляем","в парке",1],["смотрят","смотрит","смотрим","фильм",0]];
const VB_OBJ=[["стоят","стоит","стоим","здесь",1],["стоят","стоит","стоим","там",1]];
const VB_DOM=[["стоят","стоит","стоим","в городе",1]];
const VB_KR=[["стоят","стоит","стоим","здесь",1],["стоят","стоит","стоим","там",1]];
const vbOf=n=>n.v==="per"?VB_PER:n.v==="dom"?VB_DOM:n.v==="kr"?VB_KR:n.v==="obj"?VB_OBJ:[];
// буквы для пропусков: проверено словарём pymorphy3 — другая буква не даёт слова
const BL={"квартира":[1,2,3,4],"кухня":[0,1,3],"кресло":[1,2,4],"полка":[],"тарелка":[2,3,4,5],"стакан":[1,4,5],"холодильник":[1,2,3,4,5,6,7,9,10],"родители":[2,3,4,5,6],"место":[1,2,3],"вещь":[1]};
const STRESSW=["квартира","кухня","кресло","полка","тарелка","стакан","холодильник","родители","место","стаканы","тарелки","холодильники"];
const STRESSF={"квартира":"кварти'ра","кухня":"ку'хня","кресло":"кре'сло","полка":"по'лка","тарелка":"таре'лка","стакан":"стака'н","холодильник":"холоди'льник","родители":"роди'тели","место":"ме'сто","стаканы":"стака'ны","тарелки":"таре'лки","холодильники":"холоди'льники"};
const NAMES=["Алишер","Ахмад","Анна","Мария"];
const mkShow=(n,pk)=>{ // как показать слово: ед. или мн. число; правильное слово этот/эта/это/эти
 if(n.g==="p")return {s:n.ps,g:"p"};
 if(n.pl&&pk([0,1])===1)return {s:n.ps,g:"p"};
 return {s:n.ss,g:n.g};
};
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- какое слово: этот / эта / это / эти (перед словом в ед. или мн. числе)
 B.form=(n0)=>{const n=n0||pk(NOUNS);const d=mkShow(n,pk);const right=DEM[d.g];const m=mk(["этот","эта","это","эти"],right);
  return {t:"choice",q:[I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите правильное слово."),`___ ${d.s}`],o:m.o,a:m.a,
   why:Y(`${d.s} — ${PRON[d.g]}: ${right} ${d.s}.`,`${d.s} — ${PRON[d.g]}: ${right} ${d.s}.`,`${d.s} — ${PRON[d.g]}: ${right} ${d.s}.`)}};
 // --- род: он, она, оно или они
 B.rod=(n0)=>{const n=n0||pk(NOUNS);const d=mkShow(n,pk);const right=PRON[d.g];const m=mk(["он","она'","оно'","они'"],right);
  return {t:"choice",q:[I("Qaysi soʻz mos keladi?","Which word fits?","Какое слово подходит?"),`«${d.s}»`],o:m.o,a:m.a,
   why:Y(`${d.s} — ${right}.`,`${d.s} — ${right}.`,`${d.s} — ${right}.`)}};
 // --- один → много: этот стол → ?
 B.pl=(n0)=>{const n=n0||pk(HAVEPL);const d=DEM[n.g];
  const m=mk([`эти ${n.ps}`,`${d} ${n.ps}`,`эти ${n.ss}`],`эти ${n.ps}`);
  return {t:"choice",q:[I("Koʻplikni tanlang.","Choose the plural.","Выберите множественное число."),`«${d} ${n.ss}»`],o:m.o,a:m.a,
   why:Y(`${d} ${n.ss} → эти ${n.ps}.`,`${d} ${n.ss} → эти ${n.ps}.`,`${d} ${n.ss} → эти ${n.ps}.`)}};
 // --- много → один: эти столы → ?
 B.sg=(n0)=>{const n=n0||pk(HAVEPL);const d=DEM[n.g];const others=["этот","эта","это"].filter(x=>x!==d);
  const m=mk([`${d} ${n.ss}`,`${others[0]} ${n.ss}`,`${others[1]} ${n.ss}`],`${d} ${n.ss}`);
  return {t:"choice",q:[I("Birlikni tanlang.","Choose the singular.","Выберите единственное число."),`«эти ${n.ps}»`],o:m.o,a:m.a,
   why:Y(`эти ${n.ps} → ${d} ${n.ss}.`,`эти ${n.ps} → ${d} ${n.ss}.`,`эти ${n.ps} → ${d} ${n.ss}.`)}};
 // --- «Это» или этот / эта / это / эти
 B.eto=(n0,kind)=>{
  const k=kind===undefined?pk([0,1]):kind;
  if(k===0){ // ответ на вопрос «Кто это? / Что это?»: «Это …» — слово не меняется (только слова, у которых форма «этот…» отличается от «это»)
   const pool=NOUNS.filter(x=>x.g!=="n");const n=n0&&n0.g!=="n"?n0:pk(pool);const d=n.g==="p"?{s:n.ps,g:"p"}:{s:n.ss,g:n.g};
   const dm=Cap(DEM[d.g]);const oth=["Этот","Эта","Эти"].filter(x=>x!==dm);const m=mk(["Это",dm,oth[0]],"Это");
   return {t:"choice",q:[`— ${n.an?"Кто это?":"Что это?"}`,`— ___ ${d.s}.`],o:m.o,a:m.a,why:Y(`«Кто это? Что это?» — отвечаем: «Это ${d.s}.» Слово «это» не меняется.`,`«Кто это? Что это?» — javob: «Это ${d.s}.» «Это» soʻzi oʻzgarmaydi.`,`«Кто это? Что это?» — we answer: «Это ${d.s}.» The word «это» does not change.`)}}
  // слово перед существительным с глаголом: этот / эта / это / эти
  const pool=NOUNS.filter(x=>vbOf(x).length);const n=n0&&vbOf(n0).length?n0:pk(pool);const v=pk(vbOf(n));
  const d=n.g==="p"?{s:n.ps,g:"p"}:(n.pl&&pk([0,1])===1?{s:n.ps,g:"p"}:{s:n.ss,g:n.g});
  const right=Cap(DEM[d.g]);const oth=["Это","Этот","Эта","Эти"].filter(x=>x!==right);const m=mk([right,oth[0],oth[1]],right);
  const verb=d.g==="p"?v[0]:v[1];
  return {t:"choice",q:[`___ ${d.s} ${verb} ${v[3]}.`,I("Toʻgʻri soʻzni tanlang.","Choose the right word.","Выберите правильное слово.")],o:m.o,a:m.a,why:Y(`${d.s} — ${PRON[d.g]}: ${right} ${d.s} ${verb}.`,`${d.s} — ${PRON[d.g]}: ${right} ${d.s} ${verb}.`,`${d.s} — ${PRON[d.g]}: ${right} ${d.s} ${verb}.`)}};
 // --- глагол после этот / эта / эти + слово
 B.verb=(n0,pl0)=>{const pool=NOUNS.filter(x=>vbOf(x).length);const n=n0&&vbOf(n0).length?n0:pk(pool);const v=pk(vbOf(n));
  const many=n.g==="p"?true:(n.pl?(pl0===undefined?pk([0,1])===1:pl0):false);
  const S0=many?`Эти ${n.ps}`:`${Cap(DEM[n.g])} ${n.ss}`;const right=many?v[0]:v[1];
  const m=mk(many?[v[0],v[1],v[2]]:[v[1],v[0],v[2]],right);
  return {t:"choice",q:[`${S0} ___ ${v[3]}.`,I("Feʼlni tanlang.","Choose the verb.","Выберите глагол.")],o:m.o,a:m.a,
   why:Y(many?`«${S0}» — много, это «они»: ${v[0]}.`:`«${S0}» — один, это «${PRON[n.g]}»: ${v[1]}.`,many?`«${S0}» — koʻp, bu «они»: ${v[0]}.`:`«${S0}» — bitta, bu «${PRON[n.g]}»: ${v[1]}.`,many?`«${S0}» is many, it is «они»: ${v[0]}.`:`«${S0}» is one, it is «${PRON[n.g]}»: ${v[1]}.`)}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const A=t=>plain(t.join(" "));                                   // верная строка: плитки через пробел без знаков ударения
 const OP=()=>I("Savol tuzing.","Make a question.","Составьте вопрос.");
 B.ord=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5,6,7]):i%8;
  switch(k){
   case 0:{const n=pk(NOUNS.filter(x=>x.g!=="p"));const w=pk(["здесь","там"]);const t=[Cap(DEM[n.g]),n.ss,w];return ord(t,A(t),".",Y("Порядок: этот — слово — где.","Tartib: этот — soʻz — qayerda.","Order: этот — the noun — where."))}
   case 1:{const n=pk(PERS.filter(x=>x.g!=="p"));const t=["Кто",DEM[n.g],n.ss];return ord(t,A(t),"?",Y("Сначала «Кто», потом этот / эта + слово.","Avval «Кто», keyin этот / эта + soʻz.","First «Кто», then этот / эта + the noun."),OP())}
   case 2:{const n=pk(NOUNS.filter(x=>x.g!=="p"));const t=["Где",DEM[n.g],n.ss];return ord(t,A(t),"?",Y("Сначала «Где», потом этот / эта / это + слово.","Avval «Где», keyin этот / эта / это + soʻz.","First «Где», then этот / эта / это + the noun."),OP())}
   case 3:{const x=pk([["Этот","мальчик","брат"],["Эта","девочка","сестра"],["Эти","дети","друзья"],["Этот","человек","учитель"],["Эта","подруга","студентка"],["Эти","люди","родители"]]);
    const nn=NOUNS.find(z=>z.sg===x[1]||z.pl===x[1]);const w1=nn.sg===x[1]?nn.ss:nn.ps;const nn2=NOUNS.find(z=>z.sg===x[2]||z.pl===x[2]);const w2=(nn2.sg===x[2]&&nn2.ss)?nn2.ss:nn2.ps;
    const t=[x[0],w1+" —",w2];return ord(t,A(t),".",Y("Порядок: этот + слово — тире — кто это.","Tartib: этот + soʻz — tire — kim.","Order: этот + noun — a dash — who."))}
   case 4:{const n=pk(NOUNS.filter(x=>vbOf(x).length&&x.pl&&x.sg));const v=pk(vbOf(n).filter(x=>x[4]));const t=["Эти",n.ps,v[0],v[3]];const t2=["Эти",n.ps,v[3],v[0]];
    return ord(t,[A(t),A(t2)],".",Y("Порядок: эти + слово — глагол «они» — где.","Tartib: эти + soʻz — «они» feʼli — qayerda.","Order: эти + noun — the «они» verb — where."))}
   case 5:{const n=pk(NOUNS.filter(x=>vbOf(x).length&&x.g!=="p"));const v=pk(vbOf(n).filter(x=>x[4]));const t=[Cap(DEM[n.g]),n.ss,v[1],v[3]];const t2=[Cap(DEM[n.g]),n.ss,v[3],v[1]];
    return ord(t,[A(t),A(t2)],".",Y("Порядок: этот / эта / это + слово — глагол — где.","Tartib: этот / эта / это + soʻz — feʼl — qayerda.","Order: этот / эта / это + noun — verb — where."))}
   case 6:{const n=pk(NOUNS.filter(x=>x.pl&&x.an));const t=["Кто","эти",n.ps];return ord(t,A(t),"?",Y("Сначала «Кто», потом эти + слово.","Avval «Кто», keyin эти + soʻz.","First «Кто», then эти + the noun."),OP())}
   default:{const n=pk(NOUNS.filter(x=>x.pl&&!x.an));const t=["Где","эти",n.ps];return ord(t,A(t),"?",Y("Сначала «Где», потом эти + слово.","Avval «Где», keyin эти + soʻz.","First «Где», then эти + the noun."),OP())}
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]&&BL[x].length);const x=pk(ws);const i=pk(BL[x]);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(STRESSF[x]||x)+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const f=STRESSF[x];const at=f.indexOf("'")-1;
  const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 // --- ввод: слово этот / эта / это / эти (русская клавиатура на экране)
 B.typ=(n0)=>{const n=n0||pk(NOUNS);const d=mkShow(n,pk);const right=DEM[d.g];
  return {t:"type",q:[I("Rus tilida yozing:","Write in Russian:","Напишите по-русски:"),`___ ${d.s}`],a:[right],why:Y(`${right} ${d.s}.`)}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(34);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["rod","Он, она, оно, они","Он, она, оно, они","Он, она, оно, они"],["form","Этот, эта, это, эти","Этот, эта, это, эти","Этот, эта, это, эти"],["pl","Один и много","Bitta va koʻp","One and many"],["eto","Это или этот?","Это yoki этот?","Это or этот?"],["verb","Глагол","Feʼl","The verb"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
const isDem=w=>w[3]===0;
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14); неверные варианты — из того же вида слов (указательные или существительные)
 shT(WORDS).forEach(w=>{const same=WORDS.filter(v=>v!==w&&tl(v)!==tl(w)&&isDem(v)===isDem(w));const others=shT(same).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. он, она, оно, они (12)
 const nr=shT(NOUNS);
 addN("rod",12,i=>BT_.rod(nr[i%nr.length]));
 // 3. этот, эта, это, эти (14)
 const nf=shT(NOUNS);
 addN("form",14,i=>BT_.form(nf[i%nf.length]));
 // 4. один и много: 7 + 6
 const hp=shT(HAVEPL);
 addN("pl",7,i=>BT_.pl(hp[i]));
 addN("pl",6,i=>BT_.sg(hp[7+i]));
 // 5. «Это» или этот (14): 6 — ответ на вопрос, 8 — перед словом
 addN("eto",6,()=>BT_.eto(undefined,0));
 addN("eto",8,()=>BT_.eto(undefined,1));
 // 6. глагол (14)
 addN("verb",14,()=>BT_.verb());
 // 7. порядок слов (13)
 addN("ord",13,i=>BT_.ord(i));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const same=WORDS.filter(v=>v!==w&&tl(v)!==tl(w)&&isDem(v)===isDem(w));const others=sample(same,2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.rod(),()=>B.form(),()=>B.form(),()=>B.form(),()=>B.pl(),()=>B.sg(),()=>B.eto(undefined,0),()=>B.eto(undefined,1),()=>B.verb(),()=>B.verb()].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3])));
 add(()=>B.ord(rnd([4,5,6,7])));
 add(()=>B.blank());
 add(()=>B.stress());
 add(()=>B.typ());
 add(()=>B.typ());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Это фото. Этот мальчик — Алишер. Эта девочка — Анна. Они дети. Эти люди — родители. Они учителя. Они работают в школе. Это квартира. Здесь кухня. Этот холодильник стоит здесь. Эта тарелка и этот стакан тоже здесь. Там комната. Это кресло стоит там. Эти книги тоже там.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Этот мальчик — Алишер.",0,Y("В тексте: «Этот мальчик — Алишер».","Matnda: «Этот мальчик — Алишер».","In the text: «Этот мальчик — Алишер»."));
 tf("Эта девочка — Мария.",1,Y("В тексте: «Эта девочка — Анна».","Matnda: «Эта девочка — Анна».","In the text: «Эта девочка — Анна»."));
 tf("Эти люди — учителя.",0,Y("В тексте: «Эти люди — родители. Они учителя».","Matnda: «Эти люди — родители. Они учителя».","In the text: «Эти люди — родители. Они учителя»."));
 tf("Этот холодильник стоит там.",1,Y("В тексте: «Этот холодильник стоит здесь».","Matnda: «Этот холодильник стоит здесь».","In the text: «Этот холодильник стоит здесь»."));
 tf("Это кресло стоит там.",0,Y("В тексте: «Это кресло стоит там».","Matnda: «Это кресло стоит там».","In the text: «Это кресло стоит там»."));
 tf("Эти книги здесь.",1,Y("В тексте: «Эти книги тоже там».","Matnda: «Эти книги тоже там».","In the text: «Эти книги тоже там»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто этот мальчик?"],["Алишер","Анна","Ахмад"],0,Y("«Этот мальчик — Алишер».","«Этот мальчик — Алишер».","«Этот мальчик — Алишер»."));
 c(["Кто эта девочка?"],["Мария","Анна","Кейт"],1,Y("«Эта девочка — Анна».","«Эта девочка — Анна».","«Эта девочка — Анна»."));
 c(["Кто эти люди?"],["дети","друзья","родители"],2,Y("«Эти люди — родители».","«Эти люди — родители».","«Эти люди — родители»."));
 c(["Где работают родители?"],["в школе","в парке","в городе"],0,Y("«Они работают в школе».","«Они работают в школе».","«Они работают в школе»."));
 c(["Где этот холодильник?"],["здесь","там","в парке"],0,Y("«Этот холодильник стоит здесь».","«Этот холодильник стоит здесь».","«Этот холодильник стоит здесь»."));
 c(["Где это кресло?"],["здесь","там","в школе"],1,Y("«Это кресло стоит там».","«Это кресло стоит там».","«Это кресло стоит там»."));
 c(["Что тоже здесь?"],["эта тарелка и этот стакан","это кресло","эти книги"],0,Y("«Эта тарелка и этот стакан тоже здесь».","«Эта тарелка и этот стакан тоже здесь».","«Эта тарелка и этот стакан тоже здесь»."));
 c(["Что там?"],["комната","кухня","школа"],0,Y("«Там комната».","«Там комната».","«Там комната»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,NOUNS,buildTRKI,resolve,DEM,PRON,STRESSF}
};
});

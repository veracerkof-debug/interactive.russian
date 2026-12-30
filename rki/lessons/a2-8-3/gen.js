/* Генераторы урока A2-8.3 «Что где стоит, лежит, висит?» (модуль A2-8 «Где и как?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, родительный, форма «куда?» или «где?»), а не неслова. «Где?» — положение (стоит, лежит, висит) и «куда?» — действие (ставлю, кладу, вешаю): в, на + предложный (-е, -и, -у) и в, на + винительный (без «стену»: у «стены» два ударения, в урок не входит).
   Не берутся: «положу», «поставлю», множественное число после «в, на» (городах), «на стену», «книга + полка» в выборе стоит/лежит (оба глагола допустимы); изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира (21, Самарканд), Алишер (12, брат Нодиры), Ахмад (22), Анна (15, Ташкент), Кейт (24), Мария (23); новых подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INVB=IN("Выберите глагол.","Feʼlni tanlang.","Choose the verb.");
const INKD=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFW=IN("Выберите форму «где?».","«Где?» shaklini tanlang.","Choose the form «где?».");
const INFT=IN("Выберите форму «куда?».","«Куда?» shaklini tanlang.","Choose the form «куда?».");
const INVF=IN("Вставьте слово в нужной форме. В скобках — слово «что?».","Soʻzni kerakli shaklda yozing. Qavsda — «что?» soʻzi.","Type the word in the right form. In brackets — the «что?» word.");
const INVV=IN("Вставьте глагол в нужной форме. В скобках — начальная форма.","Feʼlni kerakli shaklda yozing. Qavsda — boshlangʻich shakl.","Type the verb in the right form. In brackets — the basic form.");
const INIK=IN("Выберите просьбу: поставь, положи или повесь. Смотрите на глагол в скобках.","Iltimosni tanlang: поставь, положи yoki повесь. Qavsdagi feʼlga qarang.","Choose the request: поставь, положи or повесь. Look at the verb in brackets.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// места: p — «в» или «на», w — «где?» (предложный), t — «куда?» (винительный; null — в задания «куда?» не берётся), x — настоящие неверные формы (родительный и др.), n — словарная форма
const PL={
 стол:{n:"стол",p:"на",w:"столе",t:"стол",x:["стола"],r:"+ -е"},
 диван:{n:"диван",p:"на",w:"диване",t:"диван",x:["дивана"],r:"+ -е"},
 полка:{n:"полка",p:"на",w:"полке",t:"полку",x:["полки"],r:"-а → -е"},
 сумка:{n:"сумка",p:"в",w:"сумке",t:"сумку",x:["сумки"],r:"-а → -е"},
 кровать:{n:"кровать",p:"на",w:"кровати",t:"кровать",x:[],r:"-ь → -и"},
 шкаф:{n:"шкаф",p:"в",w:"шкафу",t:"шкаф",x:["шкафа"],r:"+ -у"},
 пол:{n:"пол",p:"на",w:"полу",t:"пол",x:[],r:"+ -у"},
 угол:{n:"угол",p:"в",w:"углу",t:"угол",x:["угла"],r:"-ол → -у"},
 ваза:{n:"ваза",p:"в",w:"вазе",t:"вазу",x:[],r:"-а → -е"},
 окно:{n:"окно",p:"на",w:"окне",t:"окно",x:[],r:"-о → -е"},
 стул:{n:"стул",p:"на",w:"стуле",t:"стул",x:["стула"],r:"+ -е"},
 стена:{n:"стена",p:"на",w:"стене",t:null,x:[],r:"-а → -е"}
};
// предметы: n — «что?», acc — «что?» (винительный), v — st / lg / hg, pl — много, at — где можно, vat — где однозначно (для выбора стоит / лежит / висит)
const OBJ=[
 {n:"ваза",acc:"вазу",v:"st",pl:0,at:["стол","окно"],vat:["стол","окно"]},
 {n:"лампа",acc:"лампу",v:"st",pl:0,at:["стол","угол","пол"],vat:["стол","угол"]},
 {n:"цветы",acc:"цветы",v:"st",pl:1,at:["ваза","стол","окно"],vat:["ваза"]},
 {n:"чашка",acc:"чашку",v:"st",pl:0,at:["стол","окно","полка"],vat:["стол","окно","полка"]},
 {n:"книга",acc:"книгу",v:"lg",pl:0,at:["стол","диван","кровать","сумка","полка"],vat:[]},
 {n:"журнал",acc:"журнал",v:"lg",pl:0,at:["стол","диван","полка"],vat:["стол","диван"]},
 {n:"телефон",acc:"телефон",v:"lg",pl:0,at:["стол","диван","кровать","сумка"],vat:[]},
 {n:"ключи",acc:"ключи",v:"lg",pl:1,at:["стол","диван","сумка"],vat:["стол","диван","сумка"]},
 {n:"тетрадь",acc:"тетрадь",v:"lg",pl:0,at:["стол","сумка","полка","кровать"],vat:["стол","сумка","кровать"]},
 {n:"мяч",acc:"мяч",v:"lg",pl:0,at:["пол","диван","кровать"],vat:["пол","диван","кровать"]},
 {n:"ручка",acc:"ручку",v:"lg",pl:0,at:["стол","сумка"],vat:["стол","сумка"]},
 {n:"сумка",acc:"сумку",v:"lg",pl:0,at:["диван","стул","кровать","пол"],vat:[]},
 {n:"куртка",acc:"куртку",v:"hg",pl:0,at:["шкаф","стул"],vat:[]},
 {n:"картина",acc:"картину",v:"hg",pl:0,at:["стена"],vat:["стена"]},
 {n:"часы",acc:"часы",v:"hg",pl:1,at:["стена"],vat:["стена"]}
];
const VS={st:{one:"стоит",many:"стоят"},lg:{one:"лежит",many:"лежат"},hg:{one:"висит",many:"висят"}};
const VA={st:["ставлю","ставит","ставить"],lg:["кладу","кладёт","класть"],hg:["вешаю","вешает","вешать"]};
const IMP={st:"поставь",lg:"положи",hg:"повесь"};
// императив: предметы, у которых глагол однозначен (книгу можно и поставить, и положить — не берётся)
const IMPOBJ=["ваза","лампа","цветы","чашка","ключи","куртка"];
const SUBJ=["Я","Нодира","Алишер","Ахмад","Анна","Кейт","Мария"];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const withTo=o=>o.at.filter(k=>PL[k].t);
const objs=(f)=>OBJ.filter(f);
// сцена «где?»: {o,k,full,hole,verb}
function sceneW(pk,strict){
 const o=pk(strict?OBJ.filter(z=>z.vat.length):OBJ),ks=strict?o.vat:o.at;const k=pk(ks);const pl=PL[k];
 const verb=VS[o.v][o.pl?"many":"one"];
 const mk=w=>cap(o.n)+" "+verb+" "+pl.p+" "+w+".";
 return {o,k,pl,verb,full:mk(pl.w),hole:mk("…"),mk,tiles:[cap(o.n),verb,pl.p,pl.w]};
}
// сцена «куда?»: {s,o,k,full,hole}
function sceneT(pk){
 let o,ks;do{o=pk(OBJ);ks=withTo(o)}while(!ks.length);
 const k=pk(ks);const pl=PL[k];const s=pk(SUBJ);
 const form=s==="Я"?VA[o.v][0]:VA[o.v][1];
 const mk=w=>[s,form,o.acc,pl.p,w].join(" ")+".";
 return {s,o,k,pl,form,full:mk(pl.t),hole:mk("…"),mk,tiles:[s,form,o.acc,pl.p,pl.t]};
}
const ruleW=x=>Y(`${x.o.n} ${x.verb} — «где?»: ${x.pl.p} ${x.pl.n} → ${x.pl.p} ${x.pl.w} (${x.pl.r}).`,`${x.o.n} ${x.verb} — «где?» (qayerda?): ${x.pl.p} ${x.pl.n} → ${x.pl.p} ${x.pl.w} (${x.pl.r}).`,`${x.o.n} ${x.verb} — «где?» (where?): ${x.pl.p} ${x.pl.n} → ${x.pl.p} ${x.pl.w} (${x.pl.r}).`);
const ruleT=x=>Y(`${x.form} — «куда?»: ${x.pl.p} ${x.pl.t}.`,`${x.form} — «куда?» (qayerga?): ${x.pl.p} ${x.pl.t}.`,`${x.form} — «куда?» (where to?): ${x.pl.p} ${x.pl.t}.`);
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["стои'т","лежи'т","виси'т","ста'влю","кладу'","ве'шаю","поста'вь","положи'","пове'сь","ва'за","крова'ть","ла'мпа","журна'л","по'лка","су'мка","карти'на","шкафу'","углу'","ко'мната","дива'н"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- стоит, лежит или висит
 B.vb=()=>{const x=sceneW(pk,true);const o=x.o;const forms=o.pl?["стоят","лежат","висят"]:["стоит","лежит","висит"];const m=mk(forms,x.verb);
  return {t:"choice",q:[INVB,`${cap(o.n)} … ${x.pl.p} ${x.pl.w}.`],o:m.o,a:m.a,why:Y(`${cap(o.n)}: ${x.verb} ${x.pl.p} ${x.pl.w}.`,`${cap(o.n)}: ${x.verb} ${x.pl.p} ${x.pl.w}.`,`${cap(o.n)}: ${x.verb} ${x.pl.p} ${x.pl.w}.`)}};
 // --- вопрос к слову: что?, где? или куда?
 B.kd=()=>{const k=pk([0,1,2]);let txt,ans,why;
  if(k===0){const x=sceneW(pk);txt=`«${cap(x.o.n)}» ${x.verb} ${x.pl.p} ${x.pl.w}.`;ans="что?";why=Y(`«${cap(x.o.n)}» — предмет: «что?».`,`«${cap(x.o.n)}» — narsa: «что?» (nima?).`,`«${cap(x.o.n)}» is a thing: «что?» (what?).`)}
  else if(k===1){const x=sceneW(pk);txt=`${cap(x.o.n)} ${x.verb} «${x.pl.p} ${x.pl.w}».`;ans="где?";why=Y(`${x.verb} — «где?»: ${x.pl.p} ${x.pl.w}.`,`${x.verb} — «где?» (qayerda?): ${x.pl.p} ${x.pl.w}.`,`${x.verb} — «где?» (where?): ${x.pl.p} ${x.pl.w}.`)}
  else{const x=sceneT(pk);txt=`${x.s} ${x.form} ${x.o.acc} «${x.pl.p} ${x.pl.t}».`;ans="куда?";why=Y(`${x.form} — «куда?»: ${x.pl.p} ${x.pl.t}.`,`${x.form} — «куда?» (qayerga?): ${x.pl.p} ${x.pl.t}.`,`${x.form} — «куда?» (where to?): ${x.pl.p} ${x.pl.t}.`)}
  const m=mk(["что?","где?","куда?"],ans);return {t:"choice",q:[INKD,txt],o:m.o,a:m.a,why}};
 // --- форма «где?» после стоит / лежит / висит
 B.fm=()=>{const x=sceneW(pk);const wr=[];[x.pl.t,x.pl.n,...x.pl.x].forEach(v=>{if(v&&v!==x.pl.w&&!wr.includes(v))wr.push(v)});
  const m=mk([x.pl.w,...sh(wr).slice(0,2)],x.pl.w);
  return {t:"choice",q:[INFW,`${cap(x.o.n)} ${x.verb} ${x.pl.p} …`],o:m.o,a:m.a,why:ruleW(x)}};
 // --- форма «куда?» после ставлю / кладу / вешаю
 B.ac=()=>{const x=sceneT(pk);const wr=[];[x.pl.w,x.pl.n,...x.pl.x].forEach(v=>{if(v&&v!==x.pl.t&&!wr.includes(v))wr.push(v)});
  const m=mk([x.pl.t,...sh(wr).slice(0,2)],x.pl.t);
  return {t:"choice",q:[INFT,`${x.s} ${x.form} ${x.o.acc} ${x.pl.p} …`],o:m.o,a:m.a,why:ruleT(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{if(pk([0,1])===0){const x=sceneW(pk);return {t:"type",q:[INVF,`${cap(x.o.n)} ${x.verb} ${x.pl.p} … (${x.pl.n})`],a:[x.pl.w],why:ruleW(x)}}
  const x=sceneT(pk);return {t:"type",q:[INVF,`${x.s} ${x.form} ${x.o.acc} ${x.pl.p} … (${x.pl.n})`],a:[x.pl.t],why:ruleT(x)}};
 // --- вставь глагол (ввод)
 B.vv=()=>{if(pk([0,1])===0){const x=sceneW(pk,true);const inf=x.o.v==="st"?"стоять":x.o.v==="lg"?"лежать":"висеть";
   return {t:"type",q:[INVV,`${cap(x.o.n)} … ${x.pl.p} ${x.pl.w}. (${inf})`],a:[x.verb],why:Y(`${cap(x.o.n)}: ${x.verb}.`,`${cap(x.o.n)}: ${x.verb}.`,`${cap(x.o.n)}: ${x.verb}.`)}}
  const x=sceneT(pk);const inf=VA[x.o.v][2];
  return {t:"type",q:[INVV,`${x.s} … ${x.o.acc} ${x.pl.p} ${x.pl.t}. (${inf})`],a:[x.form],why:Y(`${x.s} — ${x.form}.`,`${x.s} — ${x.form}.`,`${x.s} — ${x.form}.`)}};
 // --- поставь / положи / повесь
 B.ik=()=>{const o=pk(OBJ.filter(z=>IMPOBJ.includes(z.n)));const k=pk(withTo(o).filter(z=>!(o.v==="lg"&&z==="полка")));const pl=PL[k];const right=IMP[o.v];
  const m=mk(["поставь","положи","повесь"],right);const st=cap(o.n)+" "+VS[o.v][o.pl?"many":"one"];
  return {t:"choice",q:[INIK,`… ${o.acc} ${pl.p} ${pl.t}. (${st})`],o:m.o,a:m.a,why:Y(`${right} ${o.acc} ${pl.p} ${pl.t}.`,`${right} ${o.acc} ${pl.p} ${pl.t}.`,`${right} ${o.acc} ${pl.p} ${pl.t}.`)}};
 // --- порядок слов
 B.ord=()=>{if(pk([0,1])===0){const x=sceneW(pk);const t=x.tiles;
   return {t:"order",q:INO,w:sh(t),a:[t.join(" "),[t[2],t[3],t[1],t[0]].join(" "),[t[0],t[2],t[3],t[1]].join(" "),[t[2],t[3],t[0],t[1]].join(" ")],end:".",why:ruleW(x)}}
  const x=sceneT(pk);const t=x.tiles;
  return {t:"order",q:INO,w:sh(t),a:[t.join(" "),[t[0],t[1],t[3],t[4],t[2]].join(" "),[t[3],t[4],t[0],t[1],t[2]].join(" ")],end:".",why:ruleT(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(283);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["vb","Стоит, лежит, висит","Стоит, лежит, висит","Стоит, лежит, висит"],["kd","Что? Где? Куда?","Что? Где? Куда?","Что? Где? Куда?"],["fm","Форма «где?»","«Где?» shakli","The form «где?»"],["ac","Форма «куда?»","«Куда?» shakli","The form «куда?»"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["vv","Вставьте глагол","Feʼlni yozing","Type the verb"],["ik","Поставь, положи, повесь","Поставь, положи, повесь","Поставь, положи, повесь"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vb",14,()=>BT_.vb());
 addN("kd",14,()=>BT_.kd());
 addN("fm",14,()=>BT_.fm());
 addN("ac",14,()=>BT_.ac());
 addN("vf",14,()=>BT_.vf());
 addN("vv",14,()=>BT_.vv());
 addN("ik",12,()=>BT_.ik());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.vb(),()=>B.vb(),()=>B.kd(),()=>B.kd(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.ac(),()=>B.ac(),()=>B.vf(),()=>B.vf(),()=>B.vv(),()=>B.vv(),()=>B.ik(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Лампа стоит на столе.",0,"В тексте: «Лампа стоит на столе».","Matnda: «Лампа стоит на столе».","In the text: «Лампа стоит на столе».");
 tf("Картина висит на столе.",1,"В тексте: «Картина висит на стене».","Matnda: «Картина висит на стене».","In the text: «Картина висит на стене».");
 tf("Куртка висит в шкафу.",0,"В тексте: «Куртка висит в шкафу».","Matnda: «Куртка висит в шкафу».","In the text: «Куртка висит в шкафу».");
 tf("Сумка лежит на диване.",1,"В тексте: «Сумка лежит на стуле».","Matnda: «Сумка лежит на стуле».","In the text: «Сумка лежит на стуле».");
 tf("Вечером Анна кладёт тетрадь на стол.",1,"В тексте: «Вечером я кладу тетрадь в сумку».","Matnda: «Вечером я кладу тетрадь в сумку».","In the text: «Вечером я кладу тетрадь в сумку».");
 tf("Сумка лежит на стуле.",0,"В тексте: «Сумка лежит на стуле».","Matnda: «Сумка лежит на стуле».","In the text: «Сумка лежит на стуле».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Анна?",["Студентка.","Школьница.","Учительница."],1,"В тексте: «Я школьница».","Matnda: «Я школьница».","In the text: «Я школьница».");
 c("Где стоит стол?",["У окна.","У двери.","На стене."],0,"В тексте: «Стол стоит у окна».","Matnda: «Стол стоит у окна».","In the text: «Стол стоит у окна».");
 c("Где стоит лампа?",["В шкафу.","На окне.","На столе."],2,"В тексте: «Лампа стоит на столе».","Matnda: «Лампа стоит на столе».","In the text: «Лампа стоит на столе».");
 c("Где висит картина?",["В шкафу.","На стене.","На столе."],1,"В тексте: «Картина висит на стене».","Matnda: «Картина висит на стене».","In the text: «Картина висит на стене».");
 c("Что висит в шкафу?",["Куртка.","Картина.","Лампа."],0,"В тексте: «Куртка висит в шкафу».","Matnda: «Куртка висит в шкафу».","In the text: «Куртка висит в шкафу».");
 c("Где стоит обувь?",["В шкафу.","На стуле.","У двери."],2,"В тексте: «Обувь стоит у двери».","Matnda: «Обувь стоит у двери».","In the text: «Обувь стоит у двери».");
 c("Куда Анна кладёт тетрадь вечером?",["На стол.","В сумку.","На стул."],1,"В тексте: «Вечером я кладу тетрадь в сумку».","Matnda: «Вечером я кладу тетрадь в сумку».","In the text: «Вечером я кладу тетрадь в сумку».");
 c("Где лежит сумка?",["На стуле.","На диване.","На столе."],0,"В тексте: «Сумка лежит на стуле».","Matnda: «Сумка лежит на стуле».","In the text: «Сумка лежит на стуле».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");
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
 debug:{bank,buildTRKI,resolve,OBJ,PL,STRS,sceneW,sceneT}
};
});

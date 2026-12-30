/* Генераторы урока A2-10.3 «Самый; такой же, как» (модуль A2-10 «Какой? Лучше?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Выбор «самый / такой же» — только по сигналу в предложении (в городе, на рынке, в магазине, из всех — самый; как у … — такой же). Варианты — настоящие формы тех же слов другого рода или числа; сравнительная степень (-ее, лучше) и краткие прилагательные не берутся.
   Сцены: словарь пар «существительное — прилагательное — место» и «вещь — владелец»: женские вещи (сумка, платье) — только у женщин; дети (Алишер 12, Анна 15) только выбирают и хотят, не покупают; нелепых сочетаний нет (холодный чай, свежий хлеб, тяжёлый рюкзак, длинная улица, красивое кафе). Метро и города здесь не нужны.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); формы слов в данных записаны полностью. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INAD=IN("Выберите прилагательное.","Sifatni tanlang.","Choose the adjective.");
const INAC=IN("Выберите слово: что? — винительный падеж.","Soʻzni tanlang: nimani? — vinitelniy.","Choose the word: what? — the accusative.");
const INSG=IN("Выберите слово: самый или такой же?","Soʻzni tanlang: самый yoki такой же?","Choose the word: самый or такой же?");
const INEQ=IN("Выберите слово: такой же.","Soʻzni tanlang: такой же.","Choose the word: такой же.");
const INV=IN("Напишите слово: самый или такой же.","Soʻzni yozing: самый yoki такой же.","Type the word: самый or такой же.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// прилагательные: [м, ж, ср, мн, ж. винительный]; null — формы нет в уроке (свежее, горячее не берутся)
const ADJ={
 "большой":["большой","большая","большое","большие","большую"],
 "маленький":["маленький","маленькая","маленькое","маленькие","маленькую"],
 "красивый":["красивый","красивая","красивое","красивые","красивую"],
 "вкусный":["вкусный","вкусная","вкусное","вкусные","вкусную"],
 "дорогой":["дорогой","дорогая","дорогое","дорогие","дорогую"],
 "дешёвый":["дешёвый","дешёвая","дешёвое","дешёвые","дешёвую"],
 "новый":["новый","новая","новое","новые","новую"],
 "старый":["старый","старая","старое","старые","старую"],
 "интересный":["интересный","интересная","интересное","интересные","интересную"],
 "свежий":["свежий","свежая",null,"свежие","свежую"],
 "тяжёлый":["тяжёлый","тяжёлая","тяжёлое","тяжёлые","тяжёлую"],
 "лёгкий":["лёгкий","лёгкая","лёгкое","лёгкие","лёгкую"],
 "длинный":["длинный","длинная","длинное","длинные","длинную"],
 "холодный":["холодный","холодная","холодное","холодные","холодную"],
 "горячий":["горячий","горячая",null,"горячие","горячую"]
};
const GI={m:0,f:1,n:2,p:3};
const SAM={m:"самый",f:"самая",n:"самое",p:"самые",fa:"самую"};
const SUCH={m:"такой же",f:"такая же",n:"такое же",p:"такие же",fa:"такую же"};
// предметы: w — слово, g — род (m, f, n, p), acc — винительный (для женского рода), adj — подходящие прилагательные, pl — места («в … / на …»), food — еда, f — только женщинам
const NO=[
 {w:"магазин",c:"pv",g:"m",adj:["большой","маленький","красивый","новый","старый","дорогой","дешёвый"],pl:["в городе"]},
 {w:"рынок",c:"p",g:"m",adj:["большой","старый","красивый","новый","интересный"],pl:["в городе"]},
 {w:"торт",g:"m",food:1,adj:["вкусный","большой","дорогой","дешёвый","красивый","свежий"],pl:["в магазине","в кафе"]},
 {w:"хлеб",g:"m",food:1,adj:["свежий","вкусный","горячий","дешёвый"],pl:["на рынке","в магазине"]},
 {w:"чай",g:"m",food:1,adj:["горячий","вкусный","холодный","дешёвый"],pl:["в кафе"]},
 {w:"сок",g:"m",food:1,adj:["вкусный","холодный","свежий","дешёвый"],pl:["в кафе","в магазине"]},
 {w:"рюкзак",g:"m",adj:["тяжёлый","лёгкий","большой","маленький","красивый","дорогой","дешёвый","новый"],pl:["в магазине"]},
 {w:"телефон",g:"m",adj:["новый","дорогой","дешёвый","лёгкий","красивый","маленький"],pl:["в магазине"]},
 {w:"мост",c:"p",g:"m",adj:["длинный","старый","новый","красивый"],pl:["в городе"]},
 {w:"музей",c:"p",g:"m",adj:["большой","старый","новый","интересный"],pl:["в городе"]},
 {w:"парк",c:"p",g:"m",adj:["большой","красивый","старый","новый"],pl:["в городе"]},
 {w:"шарф",g:"m",adj:["длинный","красивый","дорогой","дешёвый","новый"],pl:["в магазине"]},
 {w:"мяч",g:"m",adj:["большой","маленький","лёгкий","тяжёлый","новый"],pl:["в магазине"]},
 {w:"дыня",g:"f",acc:"дыню",food:1,adj:["большой","вкусный","свежий","дорогой","дешёвый","маленький","тяжёлый"],pl:["на рынке"]},
 {w:"сумка",g:"f",acc:"сумку",f:1,adj:["тяжёлый","лёгкий","красивый","новый","большой","маленький","дорогой","дешёвый"],pl:["в магазине"]},
 {w:"куртка",g:"f",acc:"куртку",adj:["красивый","новый","дорогой","дешёвый","длинный","лёгкий"],pl:["в магазине"]},
 {w:"шапка",g:"f",acc:"шапку",adj:["красивый","новый","дорогой","дешёвый"],pl:["в магазине"]},
 {w:"футболка",g:"f",acc:"футболку",adj:["красивый","новый","дорогой","дешёвый","длинный"],pl:["в магазине"]},
 {w:"улица",c:"p",g:"f",acc:"улицу",adj:["длинный","красивый","старый","новый"],pl:["в городе"]},
 {w:"площадь",c:"p",g:"f",acc:"площадь",adj:["большой","красивый","старый","новый"],pl:["в городе"]},
 {w:"гостиница",noacc:1,g:"f",acc:"гостиницу",adj:["большой","новый","красивый","дорогой","дешёвый","старый","маленький"],pl:["в городе"]},
 {w:"вода",g:"f",adj:["холодный","свежий","горячий"],pl:["в кафе"],noacc:1},
 {w:"книга",bk:1,g:"f",acc:"книгу",adj:["интересный","новый","старый","большой"],pl:["в магазине"]},
 {w:"окно",noacc:1,g:"n",adj:["большой","маленький","новый","красивый"],pl:["в доме"]},
 {w:"кафе",c:"pv",g:"n",adj:["красивый","большой","маленький","новый","старый","дорогой","дешёвый","интересный"],pl:["в городе"]},
 {w:"платье",g:"n",f:1,adj:["красивый","новый","дорогой","дешёвый","длинный","лёгкий"],pl:["в магазине"]},
 {w:"мороженое",g:"n",food:1,adj:["вкусный","дорогой","дешёвый"],pl:["в кафе","в магазине"]},
 {w:"часы",g:"p",adj:["дорогой","красивый","дешёвый","новый","старый","большой","маленький"],pl:["в магазине"]},
 {w:"яблоки",g:"p",food:1,adj:["вкусный","свежий","красивый","дорогой","дешёвый","большой","маленький"],pl:["на рынке"]},
 {w:"цветы",g:"p",adj:["красивый","свежий","дорогой","дешёвый"],pl:["на рынке"]},
 {w:"джинсы",g:"p",adj:["красивый","новый","дорогой","дешёвый","длинный"],pl:["в магазине"]},
 {w:"кроссовки",g:"p",adj:["новый","красивый","дорогой","дешёвый"],pl:["в магазине"]}
];
// люди: n — имя, g — род, kid — ребёнок (выбирает и хочет, не покупает), у — «у …», pf — выбрал(а), bf — купил(а)
const PE=[{n:"Нодира",g:"f",у:"у Нодиры",pf:"выбрала",bf:"купила"},{n:"Ахмад",g:"m",у:"у Ахмада",pf:"выбрал",bf:"купил"},{n:"Кейт",g:"f",у:"у Кейт",pf:"выбрала",bf:"купила"},{n:"Реза",g:"m",у:"у Резы",pf:"выбрал",bf:"купил"},{n:"Мария",g:"f",у:"у Марии",pf:"выбрала",bf:"купила"},{n:"Алишер",g:"m",kid:1,у:"у Алишера",pf:"выбрал"},{n:"Анна",g:"f",kid:1,у:"у Анны",pf:"выбрала"}];
const PR=[{у:"у меня"},{у:"у тебя"},{у:"у нас"},{у:"у вас"}];
// вещи для «такой же»: ж — только женщинам
const TH=[{w:"телефон",g:"m"},{w:"рюкзак",g:"m"},{w:"мяч",g:"m"},{w:"шарф",g:"m"},{w:"велосипед",g:"m"},{w:"куртка",g:"f",acc:"куртку"},{w:"шапка",g:"f",acc:"шапку"},{w:"футболка",g:"f",acc:"футболку"},{w:"сумка",g:"f",acc:"сумку",f:1},{w:"платье",g:"n",f:1},{w:"часы",g:"p"},{w:"джинсы",g:"p"},{w:"кроссовки",g:"p"}];
/* ---------- фабрики сцен ---------- */
const af=(a,g)=>ADJ[a][GI[g]];
const adjOk=(a,g)=>af(a,g)!==null;
// сцена «самый»: Это самый большой магазин в городе.
function SC(pk){
 const n=pk(NO);let a;do{a=pk(n.adj)}while(!adjOk(a,n.g));
 return {n,a,pl:pk(n.pl),form:af(a,n.g),sam:SAM[n.g]};
}
// сцена винительного: Нодира выбрала самую красивую шапку. Места — только «любит» (магазин, кафе, гостиница — ещё «выбрал»); дети не покупают
function AC(pk){
 let x,p,verb;
 for(let i=0;i<300;i++){
  x=SC(pk);if(x.n.noacc)continue;
  p=pk(PE);if(x.n.f&&p.g!=="f")continue;
  let vs;
  if(x.n.c==="p")vs=["любит"];
  else if(x.n.c==="pv")vs=p.kid?["любит"]:["любит",p.pf];
  else vs=p.kid?["хочет",p.pf]:["хочет",p.pf,p.bf];
  if(x.n.food||x.n.bk)vs=vs.concat(["любит"]);
  verb=pk(vs);break;
 }
 const g=x.n.g;const fa=g==="f";
 const s=fa?SAM.fa:SAM[g];const ad=fa?ADJ[x.a][4]:af(x.a,g);const nn=fa?x.n.acc:x.n.w;
 return {p,verb,n:x.n,a:x.a,sam:s,adjf:ad,noun:nn,txt:`${p.n} ${verb} … ${ad} ${nn}.`,right:s,g,fa};
}
// сцена «как у …»: У меня такой же телефон, как у тебя. / Анна хочет такую же сумку, как у Марии.
function KC(pk){
 for(let i=0;i<300;i++){
  const t=pk(TH);const acc=pk([0,0,1]);
  const ow=PE.concat(PR);
  const A_=pk(ow),B_=pk(ow);
  if(A_.у===B_.у)continue;
  if(t.f){if(A_.n&&A_.g!=="f")continue;if(B_.n&&B_.g!=="f")continue}
  if(acc){const P_=pk(PE);if(t.f&&P_.g!=="f")continue;if(P_.у===B_.у)continue;
   const g=t.g,fa=g==="f";const sw=fa?SUCH.fa:SUCH[g];const nn=fa?t.acc:t.w;
   return {t,txt:`${P_.n} хочет … ${nn}, ${"как "+B_.у}.`,right:sw,g,fa,acc:1}}
  const g=t.g;const sw=SUCH[g];
  return {t,txt:`${A_.у[0].toUpperCase()+A_.у.slice(1)} … ${t.w}, как ${B_.у}.`,right:sw,g,fa:0};
 }
}
const OTH={m:"f",f:"m",n:"p",p:"n"};
// ударение: слова без омографов, без «ё» и с двумя допустимыми ударениями
const STRS=["са'мый","са'мая","тако'й","така'я","лу'чший","друго'й","све'жий","холо'дный","горя'чий","дли'нный","вы'брать","больша'я","дорога'я","краси'вая"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const B={};
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const whyS=(f,g)=>Y(`Это ${g==="m"?"он (магазин, дом)":g==="f"?"она (дыня, сумка)":g==="n"?"оно (кафе, окно)":"они (часы, яблоки)"} → ${f}.`,`Ot ${g==="m"?"erkak jinsida":g==="f"?"ayol jinsida":g==="n"?"oʻrta jinsda":"koʻplikda"} → ${f}.`,`The noun is ${g==="m"?"masculine":g==="f"?"feminine":g==="n"?"neuter":"plural"} → ${f}.`);
 // --- форма «самый» по роду и числу
 B.fm=()=>{const x=SC(pk);const g=x.n.g;const m=mk([SAM.m,SAM.f,SAM.n,SAM.p],SAM[g]);
  return {t:"choice",q:[INFM,`Это … ${x.form} ${x.n.w} ${x.pl}.`],o:m.o,a:m.a,why:whyS(SAM[g],g)}};
 // --- прилагательное по роду и числу
 B.ad=()=>{const x=SC(pk);const g=x.n.g;const f=ADJ[x.a];const idx=f[2]===null?[0,1,3,4]:[0,1,2,3];
  const forms=idx.map(i=>f[i]);const m=mk(forms,af(x.a,g));
  return {t:"choice",q:[INAD,`Это ${SAM[g]} … ${x.n.w} ${x.pl}.`],o:m.o,a:m.a,
   why:Y(`«${SAM[g]}» и прилагательное — одинаковые окончания: ${SAM[g]} ${af(x.a,g)}.`,`«${SAM[g]}» va sifat bir xil qoʻshimchali: ${SAM[g]} ${af(x.a,g)}.`,`«${SAM[g]}» and the adjective have the same endings: ${SAM[g]} ${af(x.a,g)}.`)}};
 // --- винительный: самую / самый
 B.ac=()=>{const x=AC(pk);const key=x.fa?"fa":x.g;const forms=["m","f","n","p","fa"].filter(k=>k!==key);
  const others=sh(forms).slice(0,2).map(k=>SAM[k]);const m=mk([x.sam,...others],x.sam);
  return {t:"choice",q:[INAC,x.txt],o:m.o,a:m.a,
   why:x.fa?Y(`${x.noun} — женский род, после глагола: «самую».`,`${x.noun} — ayol jinsi, feʼldan keyin: «самую».`,`${x.noun} is feminine, after a verb: «самую».`):Y(`${x.noun}: форма «${x.sam}» (как в именительном падеже).`,`${x.noun}: «${x.sam}» shakli (bosh kelishikdagi kabi).`,`${x.noun}: the form «${x.sam}» (as in the nominative).`)}};
 // --- «самый» или «такой же» по сигналу
 B.sg=()=>{
  if(pk([0,1])===0){const x=SC(pk);const g=x.n.g;const right=SAM[g];const m=mk([right,SUCH[g],SAM[OTH[g]]],right);
   return {t:"choice",q:[INSG,`Это … ${x.form} ${x.n.w} из всех.`],o:m.o,a:m.a,
    why:Y(`Подсказка «из всех»: самый → ${right}.`,`Maslahat «из всех»: самый → ${right}.`,`The hint «из всех»: самый → ${right}.`)}}
  const k=KC(pk);const wrong=k.fa?SUCH.f:k.acc?SUCH.fa:SUCH[OTH[k.g]];const m=mk([k.right,k.fa?SAM.fa:SAM[k.g],wrong],k.right);
  return {t:"choice",q:[INSG,k.txt],o:m.o,a:m.a,
   why:Y(`Подсказка «как у …»: такой же → ${k.right}.`,`Maslahat «как у …»: такой же → ${k.right}.`,`The hint «как у …»: такой же → ${k.right}.`)}};
 // --- «такой же» по роду и числу
 B.eq=()=>{const k=KC(pk);const key=k.fa?"fa":k.g;const forms=["m","f","n","p","fa"].filter(z=>z!==key);
  const others=sh(forms).slice(0,2).map(z=>SUCH[z]);const m=mk([k.right,...others],k.right);
  return {t:"choice",q:[INEQ,k.txt],o:m.o,a:m.a,
   why:k.fa?Y(`«Хочу такую же …» — женский род, винительный: ${k.right}.`,`«Хочу такую же …» — ayol jinsi, vinitelniy: ${k.right}.`,`«Хочу такую же …» is feminine, the accusative: ${k.right}.`):whyS(k.right,k.g)}};
 // --- напишите слово
 B.vf=()=>{
  if(pk([0,1])===0){const x=SC(pk);const g=x.n.g;
   return {t:"type",q:[INV,`Это … ${x.form} ${x.n.w} ${x.pl}. (самый)`],a:[SAM[g]],
    why:Y(`Подсказка «${x.pl}»: ${SAM[g]}.`,`Maslahat «${x.pl}»: ${SAM[g]}.`,`The hint «${x.pl}»: ${SAM[g]}.`)}}
  const k=KC(pk);
  return {t:"type",q:[INV,`${k.txt} (такой же)`],a:[k.right],
   why:Y(`Подсказка «как у …»: ${k.right}.`,`Maslahat «как у …»: ${k.right}.`,`The hint «как у …»: ${k.right}.`)}};
 // --- порядок слов
 B.ord=()=>{
  if(pk([0,1])===0){const x=SC(pk);const g=x.n.g;const t=["Это",SAM[g],x.form,x.n.w,x.pl];
   const a1=`Это ${SAM[g]} ${x.form} ${x.n.w} ${x.pl}`;const cap=x.pl[0].toUpperCase()+x.pl.slice(1);
   return {t:"order",q:INO,w:sh(t),a:[a1,`${cap} это ${SAM[g]} ${x.form} ${x.n.w}`],end:".",why:Y(`Правильно: ${a1}.`,`Toʻgʻri: ${a1}.`,`Right: ${a1}.`)}}
  let k;do{k=KC(pk)}while(k.acc);
  const parts=k.txt.replace(/\.$/,"").split(" … ");const lead=parts[0];const rest=parts[1].split(", ");
  const tiles=[lead,k.right,...rest[0].split(" "),rest[1]];
  const a1=`${lead} ${k.right} ${rest[0]}, ${rest[1]}`;
  return {t:"order",q:INO,w:sh(tiles),a:[a1],end:".",join:" ",why:Y(`Правильно: ${a1}.`,`Toʻgʻri: ${a1}.`,`Right: ${a1}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(2103);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["fm","Са'мый по ро'ду","Jins boʻyicha са'мый","Са'мый by gender"],["ad","Прилага'тельное","Sifat","The adjective"],["ac","Са'мую и са'мый","Са'мую va са'мый","Са'мую and са'мый"],["sg","Са'мый и'ли тако'й же?","Са'мый yoki тако'й же?","Са'мый or тако'й же?"],["eq","Тако'й же по ро'ду","Тако'й же jins boʻyicha","Тако'й же by gender"],["vf","Напиши'те сло'во","Soʻzni yozing","Type the word"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// «самый» и «лучший» в одном вопросе не берём: оба переводятся «eng …», «the most … / the best»
const clash=(a,b)=>/^(самый|лучший)/.test(P(a))&&/^(самый|лучший)/.test(P(b));
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&!clash(v,w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",12,()=>BT_.fm());
 addN("ad",12,()=>BT_.ad());
 addN("ac",14,()=>BT_.ac());
 addN("sg",14,()=>BT_.sg());
 addN("eq",12,()=>BT_.eq());
 addN("vf",14,()=>BT_.vf());
 addN("ord",12,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&!clash(v,w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.ad(),()=>B.ad(),()=>B.ac(),()=>B.ac(),()=>B.ac(),()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.sg(),()=>B.eq(),()=>B.eq(),()=>B.vf(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира и Ахмад были на рынке.",0,"В тексте: «Вчера мы с Ахмадом были на рынке».","Matnda: «Вчера мы с Ахмадом были на рынке».","In the text: «Вчера мы с Ахмадом были на рынке».");
 tf("Нодира выбрала самую маленькую дыню.",1,"В тексте: «Мы выбрали самую большую дыню».","Matnda: «Мы выбрали самую большую дыню».","In the text: «Мы выбрали самую большую дыню».");
 tf("У Нодиры другой рюкзак.",1,"В тексте: «У меня такой же рюкзак, как у него».","Matnda: «У меня такой же рюкзак, как у него».","In the text: «У меня такой же рюкзак, как у него».");
 tf("Ахмад — лучший друг Нодиры.",0,"В тексте: «Ахмад — мой лучший друг».","Matnda: «Ахмад — мой лучший друг».","In the text: «Ахмад — мой лучший друг».");
 tf("Дома они пили холодный чай.",1,"В тексте: «Дома мы пили горячий чай».","Matnda: «Дома мы пили горячий чай».","In the text: «Дома мы пили горячий чай».");
 tf("Продавец сказал: это самая свежая дыня на рынке.",0,"В тексте: «Это самая свежая дыня на рынке».","Matnda: «Это самая свежая дыня на рынке».","In the text: «Это самая свежая дыня на рынке».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где были Нодира и Ахмад вчера?",["В кафе.","На рынке.","В магазине."],1,"В тексте: «Вчера мы с Ахмадом были на рынке».","Matnda: «Вчера мы с Ахмадом были на рынке».","In the text: «Вчера мы с Ахмадом были на рынке».");
 c("Какую дыню они выбрали?",["Самую маленькую.","Самую большую.","Самую дешёвую."],1,"В тексте: «Мы выбрали самую большую дыню».","Matnda: «Мы выбрали самую большую дыню».","In the text: «Мы выбрали самую большую дыню».");
 c("Какая дыня, по словам продавца?",["Самая свежая.","Самая дорогая.","Самая маленькая."],0,"В тексте: «Это самая свежая дыня на рынке».","Matnda: «Это самая свежая дыня на рынке».","In the text: «Это самая свежая дыня на рынке».");
 c("Какой рюкзак у Нодиры?",["Другой.","Старый.","Такой же, как у Ахмада."],2,"В тексте: «У меня такой же рюкзак, как у него».","Matnda: «У меня такой же рюкзак, как у него».","In the text: «У меня такой же рюкзак, как у него».");
 c("Что у Ахмада новое?",["Телефон.","Рюкзак.","Сумка."],1,"В тексте: «У Ахмада новый рюкзак».","Matnda: «У Ахмада новый рюкзак».","In the text: «У Ахмада новый рюкзак».");
 c("Какой чай они пили дома?",["Холодный.","Свежий.","Горячий."],2,"В тексте: «Дома мы пили горячий чай».","Matnda: «Дома мы пили горячий чай».","In the text: «Дома мы пили горячий чай».");
 c("Что Нодира сказала про чай?",["Это самый вкусный чай.","Это самый дорогой чай.","Это самый холодный чай."],0,"В тексте: «Это был самый вкусный чай!»","Matnda: «Это был самый вкусный чай!»","In the text: «Это был самый вкусный чай!»");
 c("Кто такой Ахмад для Нодиры?",["Лучший друг.","Продавец.","Брат."],0,"В тексте: «Ахмад — мой лучший друг».","Matnda: «Ахмад — мой лучший друг».","In the text: «Ахмад — мой лучший друг».");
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
 debug:{bank,buildTRKI,resolve,SC,AC,KC,STRS,NO,TH,PE}
};
});

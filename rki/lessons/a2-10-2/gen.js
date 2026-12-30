/* Генераторы урока A2-10.2 «Лучше, быстрее, больше» (модуль A2-10 «Какой? Лучше?»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Сравнение строится только по ЯВНЫМ фактам в самом задании (числа: часы, цены, возраст, количество; прилагательные высокий / низкий) или по слову в скобках («быстрый» → быстрее); мнения и «правда жизни» (самолёт дороже поезда) в ключи не берутся. Вопросы «Кто? Что?» — два варианта из текста, без третьего (иначе мир подсказывал бы другой ответ). Дистракторы падежа — настоящие формы того же слова (именительный, родительный, дательный; творительный не берётся: он вне границы для слов на -я и -ь), равные верной форме исключаются (тетради = род. = дат.).
   Герои по базе docs/rki-geroi: возраст — строго по базе (Нодира 21, Алишер 12, Ахмад 22, Анна 15, Саша 5, Данил 6, Кейт 24, Реза 34); покупают (книги, тетради, журналы) только Нодира, Алишер, Ахмад, Анна, Кейт и Реза; Саша и Данил — только в сравнении возраста. Цены — условные круглые числа без скидок. «Более/менее», «самый», краткие формы здесь не берутся.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INFM=IN("Выберите слово. В скобках — слово без сравнения.","Soʻzni tanlang. Qavsda — qiyoslashsiz soʻz.","Choose the word. In brackets — the word without comparison.");
const INWH=IN("Выберите ответ. Ответ — по тексту.","Javobni tanlang. Javob — matnga qarab.","Choose the answer. The answer is in the text.");
const INCH=IN("Выберите слово. Ответ — по тексту.","Soʻzni tanlang. Javob — matnga qarab.","Choose the word. The answer is in the text.");
const INGN=IN("Выберите слово. После «чем» — в начальной форме; без «чем» — родительный падеж.","Soʻzni tanlang. «Чем»dan keyin — boshlangʻich shakl; «чем»siz — qaratqich kelishigi.","Choose the word. After «чем» — the base form; without «чем» — the genitive.");
const INV=IN("Напишите нужное слово. В скобках — слово без сравнения.","Kerakli soʻzni yozing. Qavsda — qiyoslashsiz soʻz.","Type the right word. In brackets — the word without comparison.");
const INO=IN("Соста'вьте предложе'ние. Фа'кты — в зада'нии.","Soʻzlardan gap tuzing. Faktlar — topshiriqda.","Make a sentence. The facts are in the task.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// люди: род, формы, возраст (по базе героев); buy — покупают в заданиях
const PE={
 "Нодира":{g:"f",gen:"Нодиры",dat:"Нодире",age:21,buy:1},
 "Алишер":{g:"m",gen:"Алишера",dat:"Алишеру",age:12,buy:1},
 "Ахмад":{g:"m",gen:"Ахмада",dat:"Ахмаду",age:22,buy:1},
 "Анна":{g:"f",gen:"Анны",dat:"Анне",age:15,buy:1},
 "Саша":{g:"m",gen:"Саши",dat:"Саше",age:5,buy:0},
 "Данил":{g:"m",gen:"Данила",dat:"Данилу",age:6,buy:0},
 "Реза":{g:"m",gen:"Резы",dat:"Резе",age:34,buy:1},
 "Кейт":{g:"f",gen:"Кейт",dat:"Кейт",age:24,buy:1,fixed:1}
};
const NAMES=Object.keys(PE);
const BUYERS=NAMES.filter(n=>PE[n].buy);
const BUY={m:"купил",f:"купила"};
const yr=n=>{const m=n%100,k=n%10;return n+" "+((m>10&&m<20)?"лет":k===1?"год":(k>1&&k<5)?"года":"лет")};
const hr=n=>{const m=n%100,k=n%10;return n+" "+((m>10&&m<20)?"часов":k===1?"час":(k>1&&k<5)?"часа":"часов")};
// существительные: формы (именительный, родительный, дательный, творительный)
const NO={
 "автобус":{n:"автобус",g:"автобуса",d:"автобусу"},
 "поезд":{n:"поезд",g:"поезда",d:"поезду"},
 "самолёт":{n:"самолёт",g:"самолёта",d:"самолёту"},
 "шкаф":{n:"шкаф",g:"шкафа",d:"шкафу"},
 "стол":{n:"стол",g:"стола",d:"столу"},
 "дом":{n:"дом",g:"дома",d:"дому"},
 "машина":{n:"машина",g:"машины",d:"машине"},
 "школа":{n:"школа",g:"школы",d:"школе"},
 "магазин":{n:"магазин",g:"магазина",d:"магазину"},
 "хлеб":{n:"хлеб",g:"хлеба",d:"хлебу"},
 "чай":{n:"чай",g:"чая",d:"чаю"},
 "дыня":{n:"дыня",g:"дыни",d:"дыне"},
 "торт":{n:"торт",g:"торта",d:"торту"},
 "ручка":{n:"ручка",g:"ручки",d:"ручке"},
 "тетрадь":{n:"тетрадь",g:"тетради",d:"тетради"},
 "журнал":{n:"журнал",g:"журнала",d:"журналу"},
 "книга":{n:"книга",g:"книги",d:"книге"},
 "Ташкент":{n:"Ташкент",g:"Ташкента",d:"Ташкенту"},
 "Самарканд":{n:"Самарканд",g:"Самарканда",d:"Самарканду"},
 "Бухара":{n:"Бухара",g:"Бухары",d:"Бухаре"}
};
const TK={"билет на автобус":{n:"билет на автобус",g:"билета на автобус"},"билет на поезд":{n:"билет на поезд",g:"билета на поезд"},"билет на самолёт":{n:"билет на самолёт",g:"билета на самолёт"}};
const PEF=n=>({n,g:PE[n].gen,d:PE[n].dat});
const FORM=x=>NO[x]||TK[x]||PEF(x);
// цены (сум): группы однородных вещей
const PRICE=[
 {k:"food",it:[["хлеб",5000],["чай",20000],["дыня",25000],["торт",100000]]},
 {k:"study",it:[["ручка",3000],["тетрадь",5000],["журнал",20000],["книга",50000]]},
 {k:"ticket",it:[["билет на автобус",70000],["билет на поезд",150000],["билет на самолёт",400000]]}
];
const price=n=>{const s=String(n);return s.length>3?s.slice(0,s.length-3)+" "+s.slice(-3):s};
// высота: пары (высокое — низкое), прилагательные по роду
const HEI=[{hi:["шкаф","высокий"],lo:["стол","низкий"]},{hi:["дом","высокий"],lo:["машина","низкая"]},{hi:["школа","высокая"],lo:["магазин","низкий"]}];
// скорость: маршруты (часы)
const ROUTE=[{d:"В Самарканд",v:[["самолёт","летит",1],["поезд","едет",2],["автобус","едет",5]]},{d:"В Бухару",v:[["самолёт","летит",1],["поезд","едет",4],["автобус","едет",8]]}];
// количество: предметы (форма числа)
const THING={"книга":["книга","книги","книг"],"тетрадь":["тетрадь","тетради","тетрадей"],"билет":["билет","билета","билетов"]};
const cnt=(t,n)=>{const m=n%100,k=n%10,f=THING[t];return n+" "+((m>10&&m<20)?f[2]:k===1?f[0]:(k>1&&k<5)?f[1]:f[2])};
// города по размеру (больше → меньше)
const CITY=["Ташкент","Самарканд","Бухара"];
// сравнительные формы
const COMPS=["быстрее","интереснее","красивее","лучше","хуже","больше","меньше","дороже","дешевле","выше","ниже","старше"];
// предложения для «слово в скобках → сравнение»: [основа, сравнение, предложение с «…»]
const SB=[
 ["быстрый","быстрее","Самолёт (быстрый) …, чем поезд."],["быстрый","быстрее","Поезд (быстрый) …, чем автобус."],["быстрый","быстрее","Автобус едет (быстрый) …, чем велосипед."],
 ["интересный","интереснее","Книга (интересный) …, чем журнал."],["интересный","интереснее","Для Алишера футбол (интересный) …, чем урок."],["интересный","интереснее","Фильм (интересный) …, чем урок."],
 ["красивый","красивее","Парк (красивый) …, чем улица."],["красивый","красивее","Сад (красивый) …, чем двор."],["красивый","красивее","Площадь (красивый) …, чем рынок."],
 ["хороший","лучше","Сегодня погода (хороший) …, чем вчера."],["хороший","лучше","Этот телефон (хороший) …, чем тот."],["хороший","лучше","Дыни здесь (хороший) …, чем там."],
 ["плохой","хуже","Вчера погода (плохой) …, чем сегодня."],["плохой","хуже","Эта дорога (плохой) …, чем та."],["плохой","хуже","Этот чай (плохой) …, чем тот."],
 ["большой","больше","Ташкент (большой) …, чем Самарканд."],["большой","больше","Самарканд (большой) …, чем Бухара."],["большой","больше","Дом (большой) …, чем школа."],
 ["маленький","меньше","Бухара (маленький) …, чем Самарканд."],["маленький","меньше","Самарканд (маленький) …, чем Ташкент."],["маленький","меньше","Магазин (маленький) …, чем школа."],
 ["дорогой","дороже","Билет на самолёт (дорогой) …, чем билет на поезд."],["дорогой","дороже","Торт (дорогой) …, чем хлеб."],["дорогой","дороже","Кофе (дорогой) …, чем чай."],
 ["дешёвый","дешевле","Автобус (дешёвый) …, чем такси."],["дешёвый","дешевле","Хлеб (дешёвый) …, чем торт."],["дешёвый","дешевле","Тетрадь (дешёвый) …, чем книга."],
 ["высокий","выше","Шкаф (высокий) …, чем стол."],["высокий","выше","Дом (высокий) …, чем машина."],["высокий","выше","Школа (высокий) …, чем магазин."],
 ["низкий","ниже","Стол (низкий) …, чем шкаф."],["низкий","ниже","Машина (низкий) …, чем дом."],["низкий","ниже","Магазин (низкий) …, чем школа."],
 ["старый","старше","Дом (старый) …, чем школа."],["старый","старше","Магазин (старый) …, чем школа."],["старый","старше","Автобус (старый) …, чем машина."],["старый","старше","Стол (старый) …, чем шкаф."]
];
/* ---------- факты и пары ---------- */
// факт: {dim, a, b (имена или вещи), comp (верное слово), opp (противоположное или null), stim (текст фактов), who: true если это люди}
function FACT(pk,dim){
 dim=dim||pk(["price","price","qty","hei","spd","age"]);
 let a,b,comp,opp,stim,who=false,q;
 if(dim==="price"){
  const g=pk(PRICE);let [x,y]=shuf2(pk,g.it);if(x[1]<y[1]){const t=x;x=y;y=t}   // x дороже y
  const asc=pk([0,1]);
  const first=asc?x:y,second=asc?y:x;
  stim=`${cap(first[0])} стоит ${price(first[1])} сум. ${cap(second[0])} стоит ${price(second[1])} сум.`;
  a=x[0];b=y[0];comp="дороже";opp="дешевле";
 }else if(dim==="hei"){
  const h=pk(HEI);
  const hiF=`${cap(h.hi[0])} ${h.hi[1]}.`,loF=`${cap(h.lo[0])} ${h.lo[1]}.`;
  stim=pk([0,1])?`${hiF} ${loF}`:`${loF} ${hiF}`;
  a=h.hi[0];b=h.lo[0];comp="выше";opp="ниже";
 }else if(dim==="spd"){
  const r=pk(ROUTE);let [x,y]=shuf2(pk,r.v);if(x[2]>y[2]){const t=x;x=y;y=t}   // x быстрее y (меньше часов)
  const fast=pk([0,1]);const f1=fast?x:y,f2=fast?y:x;
  stim=`${r.d} ${f1[0]} ${f1[1]} ${hr(f1[2])}, а ${f2[0]} — ${hr(f2[2])}.`;
  a=x[0];b=y[0];comp="быстрее";opp=null;
 }else if(dim==="age"){
  let [x,y]=shuf2(pk,NAMES);if(PE[x].age<PE[y].age){const t=x;x=y;y=t}   // x старше y
  const o=pk([0,1]);const f1=o?x:y,f2=o?y:x;
  stim=`${PE[f1].dat} ${yr(PE[f1].age)}. ${PE[f2].dat} ${yr(PE[f2].age)}.`;
  a=x;b=y;comp="старше";opp=null;who=true;
 }else{ // qty
  let [x,y]=shuf2(pk,BUYERS);const kids=[x,y].some(n=>n==="Алишер"||n==="Анна");const th=pk(kids?["книга","тетрадь"]:Object.keys(THING));
  let nx=pk([3,4,5,6,7,8,9]),ny=pk([2,3,4,5,6,7,8]);if(nx===ny)nx=ny+1;
  // x покупает больше
  const cx=cnt(th,Math.max(nx,ny)),cy=cnt(th,Math.min(nx,ny));
  const o=pk([0,1]);
  const s1=`${x} ${BUY[PE[x].g]} ${cx}.`,s2=`${y} ${BUY[PE[y].g]} ${cy}.`;
  stim=o?`${s1} ${s2}`:`${s2} ${s1}`;
  a=x;b=y;comp="больше";opp="меньше";who=true;q="buy";
 }
 return {dim,a,b,comp,opp,stim,who,q};
}
function shuf2(pk,arr){const x=pk(arr);let y;do{y=pk(arr)}while(y===x);return [x,y]}
// «Кто?» / «Что?» и верный ответ: сравнение comp у a, либо противоположное opp у b
function QUEST(pk,f){
 const flip=f.opp&&pk([0,1])===1;
 const word=flip?f.opp:f.comp,ans=flip?f.b:f.a,other=flip?f.a:f.b;
 const q=f.q==="buy"?`Кто купил ${word}?`:f.who?`Кто ${word}?`:`Что ${word}?`;
 return {q,word,ans,other};
}
/* ---------- порядок слов ---------- */
function OR(pk){
 let f;do{f=FACT(pk,pk(["price","hei","spd","age"]))}while(/билет/.test(f.a+f.b));
 const useCh=pk([0,1])===1;
 let aN=f.a,bN=f.b;let word=f.comp;
 if(f.opp&&pk([0,1])===1){aN=f.b;bN=f.a;word=f.opp}
 const fa=FORM(aN),fb=FORM(bN);
 const cA=cap(aN);
 if(useCh){return {tiles:[cA,word+",","чем",bN],a:[`${cA} ${word}, чем ${bN}`],stim:f.stim}}
 return {tiles:[cA,word,fb.g],a:[`${cA} ${word} ${fb.g}`],stim:f.stim};
}
// ударение: слова без омографов, без «ё» и с двумя допустимыми ударениями
const STRS=["быстре'е","интере'снее","краси'вее","лу'чше","ху'же","бо'льше","ме'ньше","деше'вле","вы'ше","ни'же","ста'рше","дороже'","ды'ня","журна'л","тетра'дь","биле'т","авто'бус","по'езд","маши'на","шко'ла","магази'н"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const B={};
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // --- слово в скобках → сравнение (выбор)
 B.fm=()=>{const s=pk(SB);const city=/Ташкент|Самарканд|Бухара/.test(s[2]);const others=sh(COMPS.filter(c=>c!==s[1]&&!(city&&/^(красивее|хуже|лучше|интереснее)$/.test(c)))).slice(0,2);const m=mk([s[1],...others],s[1]);
  return {t:"choice",q:[INFM,s[2]],o:m.o,a:m.a,
   why:Y(`${s[0]} → ${s[1]}.`,`${s[0]} → ${s[1]}.`,`${s[0]} → ${s[1]}.`)}};
 // --- слово в скобках → сравнение (ввод)
 B.vf=()=>{const s=pk(SB);return {t:"type",q:[INV,s[2]],a:[s[1]],why:Y(`${s[0]} → ${s[1]}.`,`${s[0]} → ${s[1]}.`,`${s[0]} → ${s[1]}.`)}};
 // --- «Кто? Что?» по фактам: два варианта из текста
 B.wh=()=>{const f=FACT(pk);const qs=QUEST(pk,f);const m=mk([qs.ans,qs.other],qs.ans);
  return {t:"choice",q:[INWH,`${f.stim} ${qs.q}`],o:m.o,a:m.a,
   why:Y(`По тексту: ${qs.word} — ${qs.ans}.`,`Matnga koʻra: ${qs.word} — ${qs.ans}.`,`By the text: ${qs.word} is ${qs.ans}.`)}};
 // --- слово сравнения по фактам (два слова: противоположные)
 B.ch=()=>{
  let f;do{f=FACT(pk,pk(["price","price","hei","qty"]))}while(!f.opp);
  const flip=pk([0,1])===1;
  const sub=flip?f.b:f.a,obj=flip?f.a:f.b,right=flip?f.opp:f.comp,wrong=flip?f.comp:f.opp;
  const useCh=pk([0,1])===1;
  const fo=FORM(obj);
  let sent;
  if(f.q==="buy"){sent=useCh?`${sub} ${BUY[PE[sub].g]} …, чем ${obj}.`:`${sub} ${BUY[PE[sub].g]} … ${PE[obj]?PE[obj].gen:obj}.`}
  else sent=useCh?`${cap(sub)} …, чем ${obj}.`:`${cap(sub)} … ${fo.g}.`;
  const m=mk([right,wrong],right);
  return {t:"choice",q:[INCH,`${f.stim} ${sent}`],o:m.o,a:m.a,
   why:Y(`По тексту: ${sub} → ${right}.`,`Matnga koʻra: ${sub} → ${right}.`,`By the text: ${sub} → ${right}.`)}};
 // --- «чем» + в начальной форме / без «чем» — родительный
 B.gn=()=>{
  const f=FACT(pk,pk(["age","spd","price","hei","qty"]));
  const useCh=pk([0,1])===1;
  let aN=f.a,bN=f.b,word=f.comp;
  if(f.opp&&pk([0,1])===1){aN=f.b;bN=f.a;word=f.opp}
  if(f.dim==="price"&&/билет/.test(aN+bN))return B.gn();   // фразы «билет на …» — только в других заданиях
  if(PE[bN]&&PE[bN].fixed)return B.gn();                    // «Кейт» не склоняется: форма совпадает
  const fb=FORM(bN);
  const right=useCh?fb.n:fb.g;
  const pool=[fb.n,fb.g,fb.d].filter(x=>x&&x!==right);const distinct=[...new Set(pool)];
  if(distinct.length<2)return B.gn();
  const wrong=sh(distinct).slice(0,2);
  const m=mk([right,...wrong],right);
  const lead=f.q==="buy"?`${aN} ${BUY[PE[aN].g]} ${word}`:`${cap(aN)} ${word}`;
  const txt=useCh?`${lead}, чем …`:`${lead} …`;
  return {t:"choice",q:[INGN,txt+"."],o:m.o,a:m.a,
   why:useCh?Y(`После «чем» слово не меняется: чем ${right}.`,`«Чем»dan keyin soʻz oʻzgarmaydi: чем ${right}.`,`After «чем» the word does not change: чем ${right}.`)
            :Y(`Без «чем» — родительный падеж: ${right}.`,`«Чем»siz — qaratqich kelishigi: ${right}.`,`Without «чем» — the genitive: ${right}.`)}};
 // --- порядок слов
 B.ord=()=>{const x=OR(pk);return {t:"order",q:[INO,x.stim],w:sh(x.tiles),a:x.a,end:".",
  why:Y(`Правильно: ${x.a[0]}.`,`Toʻgʻri: ${x.a[0]}.`,`Right: ${x.a[0]}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(4172);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["fm","Фо'рма: сло'во в ско'бках","Shakl: qavsdagi soʻz","The form: the word in brackets"],["wh","Кто? Что? По те'ксту","Kim? Nima? Matn boʻyicha","Who? What? By the text"],["ch","Дороже' и'ли деше'вле?","Дороже' yoki деше'вле?","Дороже' or деше'вле?"],["gn","«Чем» и'ли роди'тельный","«Чем» yoki qaratqich","«Чем» or the genitive"],["vf","Напиши'те сло'во","Soʻzni yozing","Type the word"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,()=>BT_.fm());
 addN("wh",14,()=>BT_.wh());
 addN("ch",14,()=>BT_.ch());
 addN("gn",14,()=>BT_.gn());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.wh(),()=>B.wh(),()=>B.wh(),()=>B.ch(),()=>B.ch(),()=>B.gn(),()=>B.gn(),()=>B.gn(),()=>B.vf(),()=>B.vf(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Кейт едет в Самарканд завтра.",0,"В тексте: «Завтра я еду в Самарканд».","Matnda: «Завтра я еду в Самарканд».","In the text: «Завтра я еду в Самарканд».");
 tf("Автобус едет 2 часа.",1,"В тексте: «Поезд едет 2 часа, а автобус — 5 часов».","Matnda: «Поезд едет 2 часа, а автобус — 5 часов».","In the text: «Поезд едет 2 часа, а автобус — 5 часов».");
 tf("Билет на автобус дороже, чем билет на поезд.",1,"В тексте: «Билет на поезд дороже, чем билет на автобус, но…».","Matnda: «Билет на поезд дороже, чем билет на автобус, но…».","In the text: «Билет на поезд дороже, чем билет на автобус, но…».");
 tf("Поезд быстрее автобуса.",0,"В тексте: «…но поезд быстрее автобуса».","Matnda: «…но поезд быстрее автобуса».","In the text: «…но поезд быстрее автобуса».");
 tf("Самарканд больше Ташкента.",1,"В тексте: «Самарканд меньше Ташкента».","Matnda: «Самарканд меньше Ташкента».","In the text: «Самарканд меньше Ташкента».");
 tf("Кейт едет на поезде.",0,"В тексте: «Поэтому я еду на поезде».","Matnda: «Поэтому я еду на поезде».","In the text: «Поэтому я еду на поезде».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько часов едет поезд?",["5 часов.","2 часа.","3 часа."],1,"В тексте: «Поезд едет 2 часа».","Matnda: «Поезд едет 2 часа».","In the text: «Поезд едет 2 часа».");
 c("Сколько часов едет автобус?",["2 часа.","8 часов.","5 часов."],2,"В тексте: «автобус — 5 часов».","Matnda: «автобус — 5 часов».","In the text: «автобус — 5 часов».");
 c("Что быстрее?",["Поезд.","Автобус."],0,"В тексте: «…но поезд быстрее автобуса».","Matnda: «…но поезд быстрее автобуса».","In the text: «…но поезд быстрее автобуса».");
 c("Что дороже?",["Билет на автобус.","Билет на поезд."],1,"В тексте: «Билет на поезд дороже, чем билет на автобус, но…».","Matnda: «Билет на поезд дороже, чем билет на автобус, но…».","In the text: «Билет на поезд дороже, чем билет на автобус, но…».");
 c("Кто Кейт?",["Студентка.","Продавец.","Учительница."],2,"В тексте: «Я учительница».","Matnda: «Я учительница».","In the text: «Я учительница».");
 c("Когда Кейт едет в Самарканд?",["Вчера.","В прошлом году.","Завтра."],2,"В тексте: «Завтра я еду в Самарканд».","Matnda: «Завтра я еду в Самарканд».","In the text: «Завтра я еду в Самарканд».");
 c("Что меньше?",["Самарканд.","Ташкент."],0,"В тексте: «Самарканд меньше Ташкента».","Matnda: «Самарканд меньше Ташкента».","In the text: «Самарканд меньше Ташкента».");
 c("Как Кейт едет в Самарканд?",["На автобусе.","На поезде.","На самолёте."],1,"В тексте: «Поэтому я еду на поезде».","Matnda: «Поэтому я еду на поезде».","In the text: «Поэтому я еду на поезде».");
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
 debug:{bank,buildTRKI,resolve,FACT,QUEST,OR,STRS,SB,COMPS,PE,NO}
};
});

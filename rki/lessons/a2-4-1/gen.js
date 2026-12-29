/* Генераторы урока A2-4.1 «Процесс и результат» (модуль A2-4 «Делаю и сделал»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Вид глагола выбирается ТОЛЬКО по сигналу в предложении: «долго», «каждый день», «часто», «два часа», «весь день» — процесс (читала); «за час», «за пять минут» — результат (прочитала); «уже» берётся только с подсказкой «готово».
   Видовые пары — только готовыми парами (читать — прочитать …); «буду + СВ» и спряжение СВ не используются.
   Не берутся: «долго» и длительность с покупать/открывать; «за» + время с «читать …» без подходящего объекта; изолированные вопросы на ударение с омографами и двумя допустимыми ударениями («уже», «звонит» и др.).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); в вариантах «Что делал?» и подсказках исходные слова — без знаков.
   Вопрос — «Что делал/сделал + имя?» в задании «Задайте вопрос» не генерируется (только ручные упражнения). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INT=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INR=IN("Вы'берите отве'т.","Javobni tanlang.","Choose the answer.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// герои: f — женщина (-ла)
const SUBJ=[{n:"Нодира",f:1},{n:"Ахмад"},{n:"Алишер"},{n:"Мария",f:1},{n:"Кейт",f:1},{n:"Ержан"}];
// пары: [нсв, св] — формы м. р. / ж. р.; o — объекты (вин. п.); r — формы для вопроса о результате; dur — «за …»; long — можно ли «долго» и длительность
const V=[
 {id:"read",nsv:["читать","читал","читала"],sv:["прочитать","прочитал","прочитала"],o:[{w:"книгу"},{w:"письмо"},{w:"рассказ"}],dur:["час","два часа","три часа","день"],long:1},
 {id:"write",nsv:["писать","писал","писала"],sv:["написать","написал","написала"],o:[{w:"письмо"}],dur:["час","два часа","день","десять минут"],long:1},
 {id:"do",nsv:["делать","делал","делала"],sv:["сделать","сделал","сделала"],o:[{w:"упражнение"},{w:"работу"},{w:"задание"}],dur:["час","два часа","день","десять минут"],long:1},
 {id:"look",nsv:["смотреть","смотрел","смотрела"],sv:["посмотреть","посмотрел","посмотрела"],o:[{w:"фильм"},{w:"фотографии"}],dur:["час","два часа","три часа"],long:1},
 {id:"buy",nsv:["покупать","покупал","покупала"],sv:["купить","купил","купила"],o:[{w:"билет"},{w:"хлеб"},{w:"чай"}],dur:["пять минут","десять минут"],long:0},
 {id:"open",nsv:["открывать","открывал","открывала"],sv:["открыть","открыл","открыла"],o:[{w:"окно"},{w:"дверь"}],dur:["минуту","пять минут"],long:0}
];
// длительность для процесса: «два часа» (час, два часа, три часа — без «за»)
const NDUR=["час","два часа","три часа","весь вечер","весь день"];
const form=(v,asp,s)=>(asp?v.sv:v.nsv)[s.f?2:1];
// предложение: возвращает {t:строка с «{V}», v, s, o, asp:0|1, sig, pre}
function sent(pk,asp,opt){
 opt=opt||{};
 const s=pk(SUBJ);
 const v=pk(V.filter(x=>opt.v?x.id===opt.v:true));
 const o=pk(v.o).w;
 if(asp===0){
  const fr=pk(v.long?["dolgo","kazhd","chasto","dur"]:["kazhd","chasto"]);
  let t,sg;
  if(fr==="dolgo"){t=`Вчера ${s.n} долго {V} ${o}.`;sg="долго"}
  else if(fr==="kazhd"){t=`Каждый день ${s.n} {V} ${o}.`;sg="каждый день"}
  else if(fr==="chasto"){t=`${s.n} часто {V} ${o}.`;sg="часто"}
  else{const d=pk(NDUR);t=`${s.n} {V} ${o} ${d}.`;sg=d}
  return {t,v,s,o,asp,sg};
 }
 const d=pk(v.dur);
 return {t:`${s.n} {V} ${o} за ${d}.`,v,s,o,asp,sg:"за "+d,d};
}
const fill=(x,asp)=>x.t.replace("{V}",form(x.v,asp===undefined?x.asp:asp,x.s));
const hole=x=>x.t.replace("{V}","…");
const kind=(a,u,e)=>[a,u,e];
const SIGWHY=(x)=>{
 if(x.asp===0)return Y(`«${x.sg}» — процесс, повторение: ${form(x.v,0,x.s)}.`,`«${x.sg}» — jarayon, takrorlanish: ${form(x.v,0,x.s)}.`,`«${x.sg}» — a process, repetition: ${form(x.v,0,x.s)}.`);
 return Y(`«${x.sg}» — результат: ${form(x.v,1,x.s)}.`,`«${x.sg}» — natija: ${form(x.v,1,x.s)}.`,`«${x.sg}» — a result: ${form(x.v,1,x.s)}.`);
};
// «уже» только вместе с «готово»
const UR=[
 {v:"write",o:"письмо",pr:"его",rd:"Письмо готово."},
 {v:"do",o:"работу",pr:"её",rd:"Работа готова."},
 {v:"do",o:"упражнение",pr:"его",rd:"Упражнение готово."},
 {v:"do",o:"задание",pr:"его",rd:"Задание готово."}
];
const VBY=Object.fromEntries(V.map(v=>[v.id,v]));
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["чита'л","прочита'л","писа'л","написа'л","де'лал","сде'лал","смотре'л","посмотре'л","покупа'л","купи'л","открыва'л","откры'л","проце'сс","результа'т","до'лго","гото'во","ча'сто","ка'ждый"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- выбор формы по сигналу: две формы (нсв / св)
 B.sg=(asp)=>{const a=asp===undefined?pk([0,1]):asp;const x=sent(pk,a);const o=[form(x.v,0,x.s),form(x.v,1,x.s)];const m=mk(o,form(x.v,a,x.s));
  return {t:"choice",q:[INF,hole(x)],o:m.o,a:m.a,why:SIGWHY(x)}};
 // --- вопрос к предложению: что делал / что сделал / что делает (3 варианта)
 B.qv=()=>{const a=pk([0,1]);const x=sent(pk,a);const f=x.s.f;
  const qd=f?"Что делала?":"Что делал?",qs=f?"Что сделала?":"Что сделал?";const m=mk([qd,qs,"Что делает?"],a===0?qd:qs);
  return {t:"choice",q:[INQ,fill(x)],o:m.o,a:m.a,why:a===0?Y(`«${x.sg}» — процесс: ${qd}`,`«${x.sg}» — jarayon: ${qd}`,`«${x.sg}» — a process: ${qd}`):Y(`«${x.sg}» — результат: ${qs}`,`«${x.sg}» — natija: ${qs}`,`«${x.sg}» — a result: ${qs}`)}};
 // --- пара: вторая форма
 B.pr=()=>{const v=pk(V);const dir=pk([0,1]);const from=v[dir===0?"nsv":"sv"][0],to=v[dir===0?"sv":"nsv"][0];
  const others=sh(V.filter(x=>x!==v)).slice(0,2).map(x=>x[pk([0,1])===0?"nsv":"sv"][0]);
  const m=mk([to,...others],to);
  return {t:"choice",q:[IN("Вы'берите па'ру.","Juftlikni tanlang.","Choose the pair."),`${from} — …`],o:m.o,a:m.a,
   why:Y(`Пара: ${v.nsv[0]} — ${v.sv[0]}.`,`Juftlik: ${v.nsv[0]} — ${v.sv[0]}.`,`The pair: ${v.nsv[0]} — ${v.sv[0]}.`)}};
 // --- процесс или результат
 B.rs=()=>{const a=pk([0,1]);const x=sent(pk,a);const m=mk(["процесс","результат"],a===0?"процесс":"результат");
  return {t:"choice",q:[IN("Вы'берите: проце'сс и'ли результа'т?","Tanlang: jarayonmi yoki natijami?","Choose: a process or a result?"),fill(x)],o:m.o,a:m.a,why:SIGWHY(x)}};
 // --- «уже» + «готово»
 B.ur=()=>{const u=pk(UR);const v=VBY[u.v];const s=pk(SUBJ);const o=[form(v,0,s),form(v,1,s)];const m=mk(o,form(v,1,s));
  return {t:"choice",q:[INF,`${u.rd} ${s.n} уже … ${u.pr}.`],o:m.o,a:m.a,
   why:Y(`«${u.rd.replace(".","")}» и «уже» — результат: ${form(v,1,s)}.`,`«${u.rd.replace(".","")}» va «уже» — natija: ${form(v,1,s)}.`,`«${u.rd.replace(".","")}» and «уже» — a result: ${form(v,1,s)}.`)}};
 // --- впиши глагол (ввод): в скобках — пара
 B.vf=()=>{const a=pk([0,1]);const x=sent(pk,a);const f=form(x.v,a,x.s);
  return {t:"type",q:[INV,`${hole(x)} (${x.v.nsv[0]} / ${x.v.sv[0]})`],a:[f],why:SIGWHY(x)}};
 // --- порядок слов
 B.ord=(k0)=>{const a=k0!==undefined?k0%2:pk([0,1]);const x=sent(pk,a);const f=form(x.v,a,x.s);
  if(a===0){
   if(x.sg==="долго"){const w=[x.s.n,"долго",f,x.o];return {t:"order",q:INO,w:sh(w).length?w:w,a:[`${x.s.n} долго ${f} ${x.o}`,`Вчера ${x.s.n} долго ${f} ${x.o}`].slice(0,1),end:".",why:SIGWHY(x)}}
   if(x.sg==="каждый день"){const w=["Каждый день",x.s.n,f,x.o];return {t:"order",q:INO,w,a:[`Каждый день ${x.s.n} ${f} ${x.o}`],end:".",why:SIGWHY(x)}}
   if(x.sg==="часто"){const w=[x.s.n,"часто",f,x.o];return {t:"order",q:INO,w,a:[`${x.s.n} часто ${f} ${x.o}`,`${x.s.n} ${f} часто ${x.o}`],end:".",why:SIGWHY(x)}}
   const w=[x.s.n,f,x.o,x.sg];return {t:"order",q:INO,w,a:[`${x.s.n} ${f} ${x.o} ${x.sg}`],end:".",why:SIGWHY(x)};
  }
  const w=[x.s.n,f,x.o,x.sg];
  return {t:"order",q:INO,w,a:[`${x.s.n} ${f} ${x.o} ${x.sg}`,`${x.s.n} ${x.sg} ${f} ${x.o}`,`${x.sg[0].toUpperCase()+x.sg.slice(1)} ${x.s.n} ${f} ${x.o}`],end:".",why:SIGWHY(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(211);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова\u0301 и перевод","Soʻzlar va tarjima","Words and translation"],["sg","Вид по сигналу","Signal boʻyicha vid","The aspect by the signal"],["qv","Что делал? Что сделал?","Что делал? Что сделал?","Что делал? Что сделал?"],["pr","Пара глаголов","Feʼllar juftligi","The verb pair"],["rs","Процесс или результат?","Jarayonmi yoki natija?","A process or a result?"],["ur","Уже и «готово»","Уже va «готово»","Уже and «готово»"],["vf","Впиши глагол","Feʼlni yozing","Type the verb"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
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
 addN("rs",14,()=>BT_.rs());
 addN("ur",14,()=>BT_.ur());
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
 [()=>B.sg(0),()=>B.sg(1),()=>B.sg(),()=>B.rs(),()=>B.rs(),()=>B.qv(),()=>B.qv(),()=>B.pr(),()=>B.ur(),()=>B.ur(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.ord(0),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Я люблю фотографии. Каждый день я смотрел фотографии. Вчера я два часа смотрел фотографии. Сегодня я написал письмо за час. Потом я купил билет за пять минут. Завтра я иду на вокзал.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ахмад студент.",0,"В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент».");
 tf("Вчера Ахмад час смотрел фотографии.",1,"В тексте: «Вчера я два часа смотрел фотографии».","Matnda: «Вчера я два часа смотрел фотографии».","In the text: «Вчера я два часа смотрел фотографии».");
 tf("Ахмад купил билет за пять минут.",0,"В тексте: «Я купил билет за пять минут».","Matnda: «Я купил билет за пять минут».","In the text: «Я купил билет за пять минут».");
 tf("Ахмад написал письмо за два часа.",1,"В тексте: «Я написал письмо за час».","Matnda: «Я написал письмо за час».","In the text: «Я написал письмо за час».");
 tf("Завтра Ахмад идёт в магазин.",1,"В тексте: «Завтра я иду на вокзал».","Matnda: «Завтра я иду на вокзал».","In the text: «Завтра я иду на вокзал».");
 tf("Ахмад любит фотографии.",0,"В тексте: «Я люблю фотографии».","Matnda: «Я люблю фотографии».","In the text: «Я люблю фотографии».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Что любит Ахмад?",["Книги.","Фотографии.","Фильмы."],1,"В тексте: «Я люблю фотографии».","Matnda: «Я люблю фотографии».","In the text: «Я люблю фотографии».");
 c("Сколько часов Ахмад смотрел фотографии вчера?",["Час.","Три часа.","Два часа."],2,"В тексте: «Вчера я два часа смотрел фотографии».","Matnda: «Вчера я два часа смотрел фотографии».","In the text: «Вчера я два часа смотрел фотографии».");
 c("Что Ахмад делал каждый день?",["Смотрел фотографии.","Писал пи́сьма.","Покупал билеты."],0,"В тексте: «Каждый день я смотрел фотографии».","Matnda: «Каждый день я смотрел фотографии».","In the text: «Каждый день я смотрел фотографии».");
 c("Что Ахмад написал за час?",["Книгу.","Письмо.","Упражнение."],1,"В тексте: «Сегодня я написал письмо за час».","Matnda: «Сегодня я написал письмо за час».","In the text: «Сегодня я написал письмо за час».");
 c("Ахмад купил билет за …",["час.","два часа.","пять минут."],2,"В тексте: «Я купил билет за пять минут».","Matnda: «Я купил билет за пять минут».","In the text: «Я купил билет за пять минут».");
 c("Куда Ахмад идёт завтра?",["В магазин.","На вокзал.","В офис."],1,"В тексте: «Завтра я иду на вокзал».","Matnda: «Завтра я иду на вокзал».","In the text: «Завтра я иду на вокзал».");
 c("Что Ахмад сделал потом?",["Написал письмо.","Купил билет.","Посмотрел фильм."],1,"В тексте: «Потом я купил билет за пять минут».","Matnda: «Потом я купил билет за пять минут».","In the text: «Потом я купил билет за пять минут».");
 c("Когда Ахмад написал письмо?",["Вчера.","Сегодня.","Завтра."],1,"В тексте: «Сегодня я написал письмо за час».","Matnda: «Сегодня я написал письмо за час».","In the text: «Сегодня я написал письмо за час».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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

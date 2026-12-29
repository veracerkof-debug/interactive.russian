/* Генераторы урока A2-4.5 «Решить — решать» (модуль A2-4 «Делаю и сделал»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Форму глагола выбирает ТОЛЬКО сигнал в предложении: «каждый день», «часто», «всегда», «обычно» — «что делать?» (решала); «за час», «наконец», «вдруг» — «что сделать?» (решила); «уже» берётся только с подсказкой «готово».
   Пары — только готовыми списками; «буду + СВ» и спряжение СВ не используются. У СВ при сигнале «за час» берутся только глаголы, у которых так говорят (решить, закончить).
   Не берутся: изолированные вопросы на ударение с омографами и двумя допустимыми ударениями; слова «слова», «письма» в изолированных вопросах.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); в вариантах «Что делал?» и подсказках исходные слова — без знаков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// герои: f — женщина (-ла)
const SUBJ=[{n:"Нодира",f:1},{n:"Ахмад"},{n:"Алишер"},{n:"Мария",f:1},{n:"Кейт",f:1},{n:"Ержан"}];
const NS=["каждый день","часто","всегда","обычно"];
// пары: [инфинитив, форма м. р., форма ж. р.]; o — объекты (s — для результата, p — для процесса); sg — сигналы результата, подходящие к глаголу; ns — сигналы процесса
const V=[
 {id:"reshit",nsv:["решать","решал","решала"],sv:["решить","решил","решила"],o:[{s:"задачу",p:"задачи"},{s:"тест",p:"тесты"}],sg:["за час","за два часа","наконец"],ns:NS},
 {id:"otkryt",nsv:["открывать","открывал","открывала"],sv:["открыть","открыл","открыла"],o:[{s:"окно",p:"окна"},{s:"дверь",p:"двери"}],sg:["наконец","вдруг"],ns:NS},
 {id:"poluchit",nsv:["получать","получал","получала"],sv:["получить","получил","получила"],o:[{s:"письмо",p:"письма"},{s:"деньги",p:"деньги"}],sg:["наконец","вдруг"],ns:NS},
 {id:"zakonchit",nsv:["заканчивать","заканчивал","заканчивала"],sv:["закончить","закончил","закончила"],o:[{s:"работу",p:"работу"},{s:"урок",p:"урок"}],sg:["за час","за два часа","наконец"],ns:NS},
 {id:"nachat",nsv:["начинать","начинал","начинала"],sv:["начать","начал","начала"],o:[{s:"урок",p:"урок"},{s:"работу",p:"работу"}],sg:["наконец"],ns:NS},
 {id:"ponyat",nsv:["понимать","понимал","понимала"],sv:["понять","понял","поняла"],o:[{s:"вопрос",p:"вопросы"},{s:"задание",p:"задания"},{s:"правило",p:"правила"}],sg:["наконец","вдруг"],ns:NS}
];
// все пары урока для режима «Пара глаголов»
const PAIRS=[["решать","решить"],["спрашивать","спросить"],["рассказывать","рассказать"],["показывать","показать"],["получать","получить"],["встречать","встретить"],["заканчивать","закончить"],["начинать","начать"],["понимать","понять"],["забывать","забыть"],["вставать","встать"],["открывать","открыть"]];
const form=(v,asp,s)=>(asp?v.sv:v.nsv)[s.f?2:1];
// предложение: возвращает {t:строка с «{V}», v, s, o, asp:0|1, sg}
function sent(pk,asp){
 const s=pk(SUBJ);
 const v=pk(V);
 const ob=pk(v.o);
 if(asp===0){
  const sg=pk(v.ns);const o=ob.p;
  const t=sg==="каждый день"?`Каждый день ${s.n} {V} ${o}.`:`${s.n} ${sg} {V} ${o}.`;
  return {t,v,s,o,asp,sg};
 }
 const sg=pk(v.sg);const o=ob.s;
 const t=/^за /.test(sg)?`${s.n} {V} ${o} ${sg}.`:`${cap(sg)} ${s.n} {V} ${o}.`;
 return {t,v,s,o,asp,sg};
}
const fill=(x,asp)=>x.t.replace("{V}",form(x.v,asp===undefined?x.asp:asp,x.s));
const hole=x=>x.t.replace("{V}","…");
const SIGWHY=(x)=>{
 if(x.asp===0)return Y(`«${x.sg}» — процесс, повторение: ${form(x.v,0,x.s)}.`,`«${x.sg}» — jarayon, takrorlanish: ${form(x.v,0,x.s)}.`,`«${x.sg}» — a process, repetition: ${form(x.v,0,x.s)}.`);
 return Y(`«${x.sg}» — результат: ${form(x.v,1,x.s)}.`,`«${x.sg}» — natija: ${form(x.v,1,x.s)}.`,`«${x.sg}» — a result: ${form(x.v,1,x.s)}.`);
};
// «уже» только вместе с «готово»
const UR=[
 {v:"reshit",o:"задачу",pr:"её",rd:"Задача готова."},
 {v:"reshit",o:"тест",pr:"его",rd:"Тест готов."},
 {v:"zakonchit",o:"работу",pr:"её",rd:"Работа готова."}
];
const VBY=Object.fromEntries(V.map(v=>[v.id,v]));
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["реши'ть","реша'ть","реши'л","реша'л","получи'л","получа'л","спроси'л","спра'шивал","показа'л","пока'зывал","откры'л","открыва'л","зако'нчил","зака'нчивал","на'чал","начина'л","по'нял","понима'л","забы'л","забыва'л","вста'л","встава'л","наконе'ц","зада'чу"];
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
 // --- вопрос в инфинитиве: что делать? / что сделать?
 B.sp=()=>{const a=pk([0,1]);const x=sent(pk,a);const m=mk(["Что делать?","Что сделать?"],a===0?"Что делать?":"Что сделать?");
  return {t:"choice",q:[INQ,fill(x)],o:m.o,a:m.a,why:a===0?Y(`«${x.sg}» — процесс, повторение: что делать?`,`«${x.sg}» — jarayon, takrorlanish: что делать?`,`«${x.sg}» — a process, repetition: что делать?`):Y(`«${x.sg}» — результат: что сделать?`,`«${x.sg}» — natija: что сделать?`,`«${x.sg}» — a result: что сделать?`)}};
 // --- пара: вторая форма (чаще от «что сделать?» к «что делать?»)
 B.pr=()=>{const p=pk(PAIRS);const dir=pk([0,1,1]);const from=p[dir],to=p[1-dir];
  const others=sh(PAIRS.filter(x=>x!==p)).slice(0,2).map(x=>x[pk([0,1])]);
  const m=mk([to,...others],to);
  return {t:"choice",q:[IN("Вы'берите па'ру.","Juftlikni tanlang.","Choose the pair."),`${from} — …`],o:m.o,a:m.a,
   why:Y(`Пара: ${p[1]} — ${p[0]}.`,`Juftlik: ${p[1]} — ${p[0]}.`,`The pair: ${p[1]} — ${p[0]}.`)}};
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
   if(x.sg==="каждый день"){const w=["Каждый день",x.s.n,f,x.o];return {t:"order",q:INO,w,a:[`Каждый день ${x.s.n} ${f} ${x.o}`,`${x.s.n} каждый день ${f} ${x.o}`],end:".",why:SIGWHY(x)}}
   const w=[x.s.n,x.sg,f,x.o];return {t:"order",q:INO,w,a:[`${x.s.n} ${x.sg} ${f} ${x.o}`,`${cap(x.sg)} ${x.s.n} ${f} ${x.o}`],end:".",why:SIGWHY(x)};
  }
  if(/^за /.test(x.sg)){const w=[x.s.n,f,x.o,x.sg];return {t:"order",q:INO,w,a:[`${x.s.n} ${f} ${x.o} ${x.sg}`,`${x.s.n} ${x.sg} ${f} ${x.o}`,`${cap(x.sg)} ${x.s.n} ${f} ${x.o}`],end:".",why:SIGWHY(x)}}
  const w=[cap(x.sg),x.s.n,f,x.o];return {t:"order",q:INO,w,a:[`${cap(x.sg)} ${x.s.n} ${f} ${x.o}`,`${x.s.n} ${x.sg} ${f} ${x.o}`],end:".",why:SIGWHY(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(245);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада́ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова́ и перево́д","Soʻzlar va tarjima","Words and translation"],["sg","Фо́рма по сигна́лу","Signal boʻyicha shakl","The form by the signal"],["qv","Что де́лал? Что сде́лал?","Что де́лал? Что сде́лал?","Что де́лал? Что сде́лал?"],["sp","Что де́лать? Что сде́лать?","Что де́лать? Что сде́лать?","Что де́лать? Что сде́лать?"],["pr","Па́ра глаго́лов","Feʼllar juftligi","The verb pair"],["ur","Уже́ и «гото́во»","Уже́ va «гото́во»","Уже́ and «гото́во»"],["vf","Впиши́ глаго́л","Feʼlni yozing","Type the verb"],["ord","Поря́док слов","Soʻzlar tartibi","Word order"],["st","Ударе́ние","Urgʻu","Stress"]];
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
 addN("sp",14,()=>BT_.sp());
 addN("pr",14,()=>BT_.pr());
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
 [()=>B.sg(0),()=>B.sg(1),()=>B.sg(),()=>B.sp(),()=>B.sp(),()=>B.qv(),()=>B.qv(),()=>B.pr(),()=>B.pr(),()=>B.ur(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.ord(0),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ержан. Я программист. Каждый день я начинаю работу в девять часов. Вчера я получил письмо от Кейт. Я наконец понял вопрос и решил задачу за час. Потом я забыл дома телефон. Завтра я встану в семь часов.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ержан программист.",0,"В тексте: «Я программист».","Matnda: «Я программист».","In the text: «Я программист».");
 tf("Ержан начинает работу в восемь часов.",1,"В тексте: «Каждый день я начинаю работу в девять часов».","Matnda: «Каждый день я начинаю работу в девять часов».","In the text: «Каждый день я начинаю работу в девять часов».");
 tf("Ержан получил письмо от Ахмада.",1,"В тексте: «Я получил письмо от Кейт».","Matnda: «Я получил письмо от Кейт».","In the text: «Я получил письмо от Кейт».");
 tf("Ержан решил задачу за час.",0,"В тексте: «Я решил задачу за час».","Matnda: «Я решил задачу за час».","In the text: «Я решил задачу за час».");
 tf("Ержан забыл дома книгу.",1,"В тексте: «Я забыл дома телефон».","Matnda: «Я забыл дома телефон».","In the text: «Я забыл дома телефон».");
 tf("Завтра Ержан встанет в семь часов.",0,"В тексте: «Завтра я встану в семь часов».","Matnda: «Завтра я встану в семь часов».","In the text: «Завтра я встану в семь часов».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Что Ержан делает каждый день?",["Начинает работу в девять часов.","Решает задачи.","Получает письма."],0,"В тексте: «Каждый день я начинаю работу в девять часов».","Matnda: «Каждый день я начинаю работу в девять часов».","In the text: «Каждый день я начинаю работу в девять часов».");
 c("От кого Ержан получил письмо?",["От Ахмада.","От Кейт.","От Марии."],1,"В тексте: «Я получил письмо от Кейт».","Matnda: «Я получил письмо от Кейт».","In the text: «Я получил письмо от Кейт».");
 c("Что Ержан наконец понял?",["Вопрос.","Урок.","Задачу."],0,"В тексте: «Я наконец понял вопрос».","Matnda: «Я наконец понял вопрос».","In the text: «Я наконец понял вопрос».");
 c("За сколько времени Ержан решил задачу?",["За час.","За два часа.","За пять минут."],0,"В тексте: «Я решил задачу за час».","Matnda: «Я решил задачу за час».","In the text: «Я решил задачу за час».");
 c("Что Ержан забыл дома?",["Билет.","Телефон.","Книгу."],1,"В тексте: «Я забыл дома телефон».","Matnda: «Я забыл дома телефон».","In the text: «Я забыл дома телефон».");
 c("Когда Ержан встанет в семь часов?",["Вчера.","Сегодня.","Завтра."],2,"В тексте: «Завтра я встану в семь часов».","Matnda: «Завтра я встану в семь часов».","In the text: «Завтра я встану в семь часов».");
 c("Кто Ержан?",["Учитель.","Студент.","Программист."],2,"В тексте: «Я программист».","Matnda: «Я программист».","In the text: «Я программист».");
 c("Что Ержан сделал потом?",["Забыл дома телефон.","Получил письмо.","Решил задачу."],0,"В тексте: «Потом я забыл дома телефон».","Matnda: «Потом я забыл дома телефон».","In the text: «Потом я забыл дома телефон».");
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
 debug:{bank,buildTRKI,resolve,V,SUBJ,UR,STRS,sent,PAIRS}
};
});

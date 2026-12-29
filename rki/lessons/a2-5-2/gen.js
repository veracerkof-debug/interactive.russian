/* Генераторы урока A2-5.2 «Не читай! Не открывай!» (модуль A2-5 «Просьбы и советы»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Форму выбирает ТОЛЬКО сигнал: «не» — «что делать?» (не открывай, не открой — нельзя); «сейчас, пожалуйста» — «что сделать?» (открой); «каждый день», «всегда» — «что делать?» (открывай); «ты» или «вы» — по тому, кому говорят (друг, брат — «ты»; начальник, учитель, «дети» — «вы»).
   Императив — только готовыми образцами: «неправильные» формы не берутся (кроме «не забудь / не забудьте»); СВ-просьбы — открой, прочитай, возьми, напиши (и «вы»: откройте, прочитайте, возьмите, напишите).
   Не берутся: изолированные вопросы на ударение с омографами и двумя допустимыми ударениями; слова «слова», «письма».
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово); в вариантах и подсказках исходные слова — без знаков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INP=IN("Вы'берите: про'сьба и'ли запре'т?","Tanlang: iltimosmi yoki taqiqmi?","Choose: a request or a ban?");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// кому говорят: «ты» — друг, брат, сестра; «вы» — начальник, учитель, «дети» (много людей)
const TYC=[{sp:"Нодира",l:" (сестра)",ad:"Алишер"},{sp:"Алишер",l:" (брат)",ad:"Нодира"},{sp:"Ахмад",l:" (друг)",ad:"Нодира"},{sp:"Нодира",l:" (подруга)",ad:"Ахмад"}];
const VYC=[{sp:"Начальник",l:"",ad:"Ержан"},{sp:"Кейт",l:" (учительница)",ad:"Дети"},{sp:"Учитель",l:"",ad:"Дети"}];
// запреты «не + что делать?»: ty / vy — формы; o — слова после глагола (функция от адресата)
const work=c=>c.ad==="Ержан"?"на работу":"на урок";
const NV=[
 {id:"kr",inf:"кричать",ty:"кричи",vy:"кричите",o:()=>["","здесь"]},
 {id:"sh",inf:"шуметь",ty:"шуми",vy:"шумите",o:()=>[", пожалуйста"]},
 {id:"sp",inf:"спешить",ty:"спеши",vy:"спешите",o:()=>[""]},
 {id:"op",inf:"опаздывать",ty:"опаздывай",vy:"опаздывайте",o:c=>[work(c)]},
 {id:"te",inf:"терять",ty:"теряй",vy:"теряйте",o:()=>["ключи","телефон","билет","паспорт"]},
 {id:"tg",inf:"трогать",ty:"трогай",vy:"трогайте",o:()=>["телефон","сумку"]},
 {id:"ot",inf:"открывать",ty:"открывай",vy:"открывайте",o:()=>["окно","дверь"]},
 {id:"br",inf:"брать",ty:"бери",vy:"берите",o:()=>["сумку","телефон"]},
 {id:"za",inf:"забыть",ty:"забудь",vy:"забудьте",o:()=>["паспорт","билет","ключи","телефон"]},
 {id:"vo",ty:"волнуйся",vy:"волнуйтесь",o:()=>[""]}
];
const tail=o=>o===""?"":(o[0]===","?o:" "+o);
// пары «что сделать? — что делать?» в императиве: [нсв ты, св ты, нсв вы, св вы]; o — слова после глагола
const PV=[
 {id:"ot",pt:1,f:{ty:["открывай","открой"],vy:["открывайте","откройте"]},o:["окно","дверь"]},
 {id:"ch",f:{ty:["читай","прочитай"],vy:["читайте","прочитайте"]},o:["текст","письмо"]},
 {id:"br",pt:1,f:{ty:["бери","возьми"],vy:["берите","возьмите"]},o:["сумку","ключи"]},
 {id:"pi",f:{ty:["пиши","напиши"],vy:["пишите","напишите"]},o:["слова"]},
 {id:"za",pt:1,f:{ty:["закрывай","закрой"],vy:["закрывайте","закройте"]},o:["тетрадь","книгу"]},
 {id:"ku",pt:1,f:{ty:["покупай","купи"],vy:["покупайте","купите"]},o:["воду","хлеб"]}
];
// глаголы «сейчас, пожалуйста»: действие на один момент, без второго допустимого вида (читай/пиши — «сейчас» двузначно)
const PVP=PV.filter(p=>["ot","br","za","ku"].includes(p.id));
// просьбы (СВ, «сейчас») для режима «просьба или запрет?»
const REQ=["Открой окно, пожалуйста.","Возьми сумку, пожалуйста.","Прочитай текст, пожалуйста.","Напиши письмо, пожалуйста.","Купи воду, пожалуйста.","Откройте дверь, пожалуйста.","Возьмите телефон, пожалуйста.","Прочитайте текст, пожалуйста.","Закрой дверь, пожалуйста.","Закройте окно, пожалуйста.","Купите билет, пожалуйста.","Напишите письмо, пожалуйста.","Возьми билет, пожалуйста."];
// ударение: слова без омографов и без двух допустимых ударений
const STRS=["чита'й","открыва'й","опа'здывай","тро'гай","теря'й","спеши'","кричи'","шуми'","говори'","смотри'","бери'","волну'йся","забу'дь","опа'сно","па'спорт","осторо'жно","гро'мко"];
const NEG="не ";
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // контекст запрета: кому говорят
 function ctx(typ){const c=typ==="vy"?pk(VYC):pk(TYC);const v=pk(NV);const o=pk(v.o(c));return {c,v,o,typ}}
 const say=(x,w)=>`${x.c.sp}${x.c.l} говорит: «${x.c.ad}, ${w}${tail(x.o)}!»`;
 // --- «ты» или «вы»? (две формы)
 B.ty=(k0)=>{const typ=k0===undefined?pk(["ty","vy"]):(k0%2?"vy":"ty");const x=ctx(typ);const o=[NEG+x.v.ty,NEG+x.v.vy];const m=mk(o,NEG+x.v[typ]);
  const hole=`${x.c.sp}${x.c.l} говорит: «${x.c.ad}, …${tail(x.o)}!»`;
  return {t:"choice",q:[INF,hole],o:m.o,a:m.a,why:typ==="ty"?Y(`${x.c.sp} и ${x.c.ad}: «ты» — ${NEG+x.v.ty}.`,`${x.c.sp} va ${x.c.ad}: «ты» — ${NEG+x.v.ty}.`,`${x.c.sp} and ${x.c.ad}: «ты» — ${NEG+x.v.ty}.`):Y(`${x.c.sp} — ${x.c.ad}: «вы» — ${NEG+x.v.vy}.`,`${x.c.sp} — ${x.c.ad}: «вы» — ${NEG+x.v.vy}.`,`${x.c.sp} — ${x.c.ad}: «вы» — ${NEG+x.v.vy}.`)}};
 // --- «не» + что делать? (нельзя СВ после «не»)
 B.ne=()=>{const p=pk(PV);const typ=pk(["ty","vy"]);const c=typ==="vy"?pk(VYC):pk(TYC);const f=p.f[typ];const o=pk(p.o);const m=mk([f[0],f[1]],f[0]);
  return {t:"choice",q:[INF,`${c.sp}${c.l} говорит: «${c.ad}, не … ${o}!»`],o:m.o,a:m.a,why:Y(`После «не» — «что делать?»: не ${f[0]}. «Не ${f[1]}» — неверно.`,`«Не» dan keyin — «что делать?»: не ${f[0]}. «Не ${f[1]}» — xato.`,`After «не» — «что делать?»: не ${f[0]}. «Не ${f[1]}» is wrong.`)}};
 // --- сейчас или каждый день?
 B.vd=(k0)=>{const a=k0===undefined?pk([0,1]):k0%2;const p=pk(a?PVP:PV);const typ=pk(["ty","vy"]);const f=p.f[typ];const o=pk(p.o);const m=mk([f[0],f[1]],f[a?1:0]);
  const c=typ==="vy"?pk(VYC):pk(TYC);const sg=a?"сейчас, пожалуйста,":pk(["каждый день","всегда"]);
  const q=`${c.sp}${c.l} говорит: «${c.ad}, ${sg} … ${o}${sg==="всегда"?"!":"."}»`;
  return {t:"choice",q:[INF,q],o:m.o,a:m.a,why:a?Y(`«Сейчас, пожалуйста» — «что сделать?»: ${f[1]}.`,`«Сейчас, пожалуйста» — natija feʼli: ${f[1]}.`,`«Сейчас, пожалуйста» — a result verb: ${f[1]}.`):Y(`«${sg}» — «что делать?»: ${f[0]}.`,`«${sg}» — jarayon feʼli: ${f[0]}.`,`«${sg}» — a process verb: ${f[0]}.`)}};
 // --- просьба или запрет?
 B.pz=(k0)=>{const ban=k0===undefined?pk([0,1]):k0%2;let s,r;
  if(ban){let x=ctx("ty");while(x.v.id==="vo"||x.v.id==="za")x=ctx("ty");s=`Не ${x.v.ty}${tail(x.o)}.`;r="запрет"}else{s=pk(REQ);r="просьба"}
  const m=mk(["просьба","запрет"],r);
  return {t:"choice",q:[INP,s],o:m.o,a:m.a,why:ban?Y("Есть «не» — запрет.","«Не» bor — taqiq.","With «не» — a ban."):Y("Нет «не» — просьба.","«Не» yoʻq — iltimos.","Without «не» — a request.")}};
 // --- впиши форму (ввод)
 B.vf=()=>{const typ=pk(["ty","vy"]);let x=ctx(typ);while(x.v.id==="vo")x=ctx(typ);const w=x.v[typ];
  return {t:"type",q:[INV,`${x.c.sp}${x.c.l} говорит: «${x.c.ad}, не …${tail(x.o)}!» (${x.v.inf})`],a:[w],why:Y(typ==="ty"?`«Ты»: не ${w}.`:`«Вы»: не ${w}.`,typ==="ty"?`«Ты»: не ${w}.`:`«Вы»: не ${w}.`,typ==="ty"?`«Ты»: не ${w}.`:`«Вы»: не ${w}.`)}};
 // --- порядок слов
 B.ord=()=>{const v=pk(NV.filter(n=>["op","te","tg","ot","br","za"].includes(n.id)));const typ=pk(["ty","vy"]);const c=typ==="ty"?pk(TYC):pk(VYC);const o=pk(v.o(c));const f=v[typ];
  const w=["Не",f,...o.split(" ")];return {t:"order",q:INO,w,a:[`Не ${f} ${o}`],end:"!",why:Y(`Правильно: Не ${f} ${o}!`,`Toʻgʻri: Не ${f} ${o}!`,`Correct: Не ${f} ${o}!`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(252);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада́ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова́ и перево́д","Soʻzlar va tarjima","Words and translation"],["pz","Про́сьба и́ли запре́т?","Iltimosmi yoki taqiqmi?","A request or a ban?"],["ty","«Ты» и́ли «вы»?","«Ты» yoki «вы»?","«Ты» or «вы»?"],["ne","«Не» + что де́лать?","«Не» + что де́лать?","«Не» + что де́лать?"],["vd","Сейча́с и́ли ка́ждый день?","Hozirmi yoki har kunmi?","Now or every day?"],["vf","Впиши́ фо́рму","Shaklni yozing","Type the form"],["ord","Поря́док слов","Soʻzlar tartibi","Word order"],["st","Ударе́ние","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pz",14,k=>BT_.pz(k));
 addN("ty",14,k=>BT_.ty(k));
 addN("ne",14,()=>BT_.ne());
 addN("vd",14,k=>BT_.vd(k));
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
// микс: 20 заданий без повторов видимого стимула и не больше 3 «Слов и перевода»
const stim=q=>q.t==="tr"?"tr:"+q.w[0]:JSON.stringify(Array.isArray(q.q)?q.q[1]:q.q)+(q.w?q.w.join("|"):"");
function mixTR(E2,all){
 const out=[],seen=new Set();let ntr=0;
 for(const q of shuffle(all)){if(out.length>=20)break;const s=stim(q);if(seen.has(s))continue;if(q.t==="tr"&&ntr>=3)continue;seen.add(s);if(q.t==="tr")ntr++;out.push(q)}
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.vd(0),()=>B.vd(1),()=>B.ne(),()=>B.ne(),()=>B.ne(),()=>B.ty(0),()=>B.ty(1),()=>B.ty(),()=>B.pz(0),()=>B.pz(1),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Сегодня я на вокзале с Нодирой. Поезд в девять часов. Я говорю: «Нодира, не спеши! Мы вовремя». Потом я говорю: «Не забудь паспорт и не теряй билет!» Нодира говорит: «Не волнуйся! Паспорт и билет в сумке». Потом она говорит: «Возьми, пожалуйста, сумку».";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ахмад студент.",0,"В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент».");
 tf("Поезд в десять часов.",1,"В тексте: «Поезд в девять часов».","Matnda: «Поезд в девять часов».","In the text: «Поезд в девять часов».");
 tf("Ахмад говорит: «Не опаздывай!»",1,"В тексте: «Нодира, не спеши!»","Matnda: «Нодира, не спеши!»","In the text: «Нодира, не спеши!»");
 tf("Нодира говорит: «Не волнуйся!»",0,"В тексте: «Нодира говорит: «Не волнуйся!»»","Matnda: «Нодира говорит: «Не волнуйся!»»","In the text: «Нодира говорит: «Не волнуйся!»»");
 tf("Ахмад говорит: «Не волнуйся!»",1,"В тексте «Не волнуйся!» говорит Нодира.","Matnda «Не волнуйся!» deb Nodira aytadi.","In the text it is Nodira who says «Не волнуйся!».");
 tf("Паспорт и билет в сумке.",0,"В тексте: «Паспорт и билет в сумке».","Matnda: «Паспорт и билет в сумке».","In the text: «Паспорт и билет в сумке».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Ахмад?",["Учитель.","Студент.","Программист."],1,"В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент».");
 c("Где Ахмад сегодня?",["Дома.","В офисе.","На вокзале."],2,"В тексте: «Сегодня я на вокзале».","Matnda: «Сегодня я на вокзале».","In the text: «Сегодня я на вокзале».");
 c("Когда поезд?",["В девять часов.","В десять часов.","В восемь часов."],0,"В тексте: «Поезд в девять часов».","Matnda: «Поезд в девять часов».","In the text: «Поезд в девять часов».");
 c("Что Ахмад говорит сначала?",["Не кричи!","Не спеши!","Не шуми!"],1,"В тексте: «Нодира, не спеши!»","Matnda: «Нодира, не спеши!»","In the text: «Нодира, не спеши!»");
 c("Что нельзя забыть?",["Телефон.","Ключи.","Паспорт."],2,"В тексте: «Не забудь паспорт».","Matnda: «Не забудь паспорт».","In the text: «Не забудь паспорт».");
 c("Что нельзя терять?",["Билет.","Сумку.","Телефон."],0,"В тексте: «Не теряй билет».","Matnda: «Не теряй билет».","In the text: «Не теряй билет».");
 c("Где паспорт и билет?",["Дома.","В сумке.","На вокзале."],1,"В тексте: «Паспорт и билет в сумке».","Matnda: «Паспорт и билет в сумке».","In the text: «Паспорт и билет в сумке».");
 c("Кто говорит: «Не волнуйся!»?",["Ахмад.","Мария.","Нодира."],2,"В тексте: «Нодира говорит: «Не волнуйся!»»","Matnda: «Нодира говорит: «Не волнуйся!»»","In the text: «Нодира говорит: «Не волнуйся!»»");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что зна́чит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что зна́чит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve,mix:mixTR},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,NV,PV,TYC,VYC,REQ,STRS,sent:null}
};
});

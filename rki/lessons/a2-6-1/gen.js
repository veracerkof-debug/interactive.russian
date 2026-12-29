/* Генераторы урока A2-6.1 «Кому? Подруге, брату» (модуль A2-6 «Кому?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, винительный = родительный у одушевлённых), а не неслова. Глагол выбирает «кому?»: звонить, писать, помогать, давать, дарить, показывать, отправлять, объяснять, покупать.
   Не берутся: «к + дательный», «по», возраст, «нужно/нравится» с существительными, множественное число в вопросах на форму (только «детям, друзьям» в замене на «им»); изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира — брат Алишер; сестра — только у Алишера; бабушка и дедушка — у Нодиры и Алишера; ученик — у Кейт; новых родственников и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «кому?».","«Кому?» shaklini tanlang.","Choose the form «кому?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «кто?».","Soʻzni kerakli shaklda yozing. Qavsda — «кто?» soʻzi.","Type the word in the right form. In brackets — the «кто?» word.");
const INK2=IN("Кого? или кому? Выберите вопрос к слову в «…».","Кого? yoki кому? «…» ichidagi soʻzga savolni tanlang.","Кого? or кому? Choose the question for the word in «…».");
const INPN=IN("Выберите слово вместо «кому?».","«Кому?» oʻrniga soʻzni tanlang.","Choose the word instead of «кому?».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// получатели: n — «кто?», d — «кому?», a — «кого?» (винительный; у одушевлённых), r — как меняется; who — кто может быть подлежащим («Я» — всегда); tch — можно объяснять правило
const NN=[
 {n:"подруга",d:"подруге",a:"подругу",g:"f",r:"-а → -е",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"],tch:1},
 {n:"сестра",d:"сестре",a:"сестру",g:"f",r:"-а → -е",who:["Алишер"],tch:1},
 {n:"мама",d:"маме",a:"маму",g:"f",r:"-а → -е",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"]},
 {n:"бабушка",d:"бабушке",a:"бабушку",g:"f",r:"-а → -е",who:["Нодира","Алишер"]},
 {n:"учительница",d:"учительнице",a:"учительницу",g:"f",r:"-а → -е",who:["Нодира","Алишер","Ахмад","Анна"]},
 {n:"Нодира",d:"Нодире",a:"Нодиру",g:"f",r:"-а → -е",who:["Алишер","Ахмад","Анна"],tch:1},
 {n:"Анна",d:"Анне",a:"Анну",g:"f",r:"-а → -е",who:["Нодира"],tch:1},
 {n:"брат",d:"брату",a:"брата",g:"m",r:"+ -у",who:["Нодира"],tch:1},
 {n:"друг",d:"другу",a:"друга",g:"m",r:"+ -у",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"],tch:1},
 {n:"папа",d:"папе",a:"папу",g:"m",r:"-а → -е",who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"]},
 {n:"дедушка",d:"дедушке",a:"дедушку",g:"m",r:"-а → -е",who:["Нодира","Алишер"]},
 {n:"учитель",d:"учителю",a:"учителя",g:"m",r:"-ь → -ю",who:["Нодира","Алишер","Ахмад","Анна"]},
 {n:"ученик",d:"ученику",a:"ученика",g:"m",r:"+ -у",who:["Кейт"],tch:1},
 {n:"Алишер",d:"Алишеру",a:"Алишера",g:"m",r:"+ -у",who:["Нодира","Ахмад"],tch:1},
 {n:"Ахмад",d:"Ахмаду",a:"Ахмада",g:"m",r:"+ -у",who:["Нодира","Алишер"],tch:1}
];
const PLR=[{d:"детям"},{d:"друзьям"}];     // только для замены на «им»
// глаголы: [инфинитив, «я», «он/она», дополнение «что?» (или null)]
const V=[
 {inf:"звонить",f1:"звоню",f3:"звонит",obj:null},
 {inf:"помогать",f1:"помогаю",f3:"помогает",obj:null},
 {inf:"писать",f1:"пишу",f3:"пишет",obj:["письмо","сообщение"]},
 {inf:"давать",f1:"даю",f3:"даёт",obj:["книгу","чай","хлеб"]},
 {inf:"дарить",f1:"дарю",f3:"дарит",obj:["цветы","открытку","конфеты"]},
 {inf:"показывать",f1:"показываю",f3:"показывает",obj:["фотографии"]},
 {inf:"отправлять",f1:"отправляю",f3:"отправляет",obj:["письмо","открытку","сообщение"]},
 {inf:"объяснять",f1:"объясняю",f3:"объясняет",obj:["правило"],tch:1},
 {inf:"покупать",f1:"покупаю",f3:"покупает",obj:["подарок"]}
];
// глаголы «кого?»
const VA=[["люблю","любит"],["вижу","видит"],["знаю","знает"]];
const SUBJ=["Я","Нодира","Алишер","Ахмад","Анна","Кейт","Мария"];
const okRec=(s,r,v)=>(s==="Я"||r.who.includes(s))&&r.n!==s&&(!v||!v.tch||r.tch);
// предложение: возвращает {s,v,r,o,form,dat,full(...),hole(...)}
function sent(pk,opt){
 opt=opt||{};
 let v,s,r,t=0;
 do{v=pk(opt.obj?V.filter(x=>x.obj):V);s=pk(SUBJ);const pool=NN.filter(x=>okRec(s,x,v));r=pool.length?pk(pool):null;t++}while(!r&&t<50);
 const o=v.obj?pk(v.obj):null;const form=s==="Я"?v.f1:v.f3;
 const mk=(dat,ord)=>{const parts=[s,form,...(o?(ord?[dat,o]:[o,dat]):[dat])];return parts.join(" ")+"."};
 return {s,v,r,o,form,mk,full:mk(r.d),hole:mk("…"),holeR:ord=>mk("…",ord),subjRu:s};
}
const rule=x=>Y(`«${x.v.inf}» → «кому?»: ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`,`${x.v.inf} → «кому?» (kimga?): ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`,`${x.v.inf} → «кому?» (to whom?): ${x.r.d}. ${x.r.n} → ${x.r.d}: ${x.r.r}.`);
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["подру'ге","бра'ту","сестре'","ма'ме","па'пе","ба'бушке","де'душке","дру'гу","учи'телю","учи'тельнице","помога'ет","дарю'","отправля'ю","объясня'ю","откры'тка","конфе'ты"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «кому?» или «что?»
 B.ky=()=>{const x=sent(pk,{});const toDat=!x.o||pk([0,1])===0;
  const txt=x.s+" "+x.form+" "+(x.o?(toDat?x.o+" «"+x.r.d+"»":"«"+x.o+"» "+x.r.d):"«"+x.r.d+"»")+".";
  const m=mk(["кому?","что?"],toDat?"кому?":"что?");
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,
   why:toDat?Y(`«${x.r.d}» — человек: «кому?».`,`«${x.r.d}» — odam: «кому?» (kimga?).`,`«${x.r.d}» is a person: «кому?» (to whom?).`):Y(`«${x.o}» — вещь: «что?».`,`«${x.o}» — narsa: «что?» (nima?).`,`«${x.o}» is a thing: «что?» (what?).`)}};
 // --- форма «кому?» по слову «кто?»
 B.fm=()=>{const r=pk(NN);const m=mk([r.d,r.a,r.n],r.d);
  return {t:"choice",q:[INFM,`«${r.n}» → кому? …`],o:m.o,a:m.a,
   why:Y(`${r.n} → ${r.d}: ${r.r}.`,`${r.n} → ${r.d}: ${r.r}.`,`${r.n} → ${r.d}: ${r.r}.`)}};
 // --- слово в предложении: «кому?» / «кого?» / «кто?»
 B.sn=()=>{const x=sent(pk,{});const m=mk([x.r.d,x.r.a,x.r.n],x.r.d);
  return {t:"choice",q:[INSN,x.hole+" ("+x.r.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=sent(pk,{});
  return {t:"type",q:[INV,`${x.hole} (${x.r.n})`],a:[x.r.d],why:rule(x)}};
 // --- кого? или кому?
 B.ky2=()=>{const dat=pk([0,1])===0;let txt,why,ans;
  if(dat){const x=sent(pk,{});txt=x.s+" "+x.form+" "+(x.o?x.o+" ":"")+"«"+x.r.d+"».";ans="кому?";why=Y(`«${x.v.inf}» → «кому?»: ${x.r.d}.`,`«${x.v.inf}» → «кому?» (kimga?): ${x.r.d}.`,`«${x.v.inf}» → «кому?» (to whom?): ${x.r.d}.`)}
  else{const s=pk(SUBJ);const pool=NN.filter(z=>okRec(s,z,null));const r=pk(pool);const va=pk(VA);const f=s==="Я"?va[0]:va[1];
   txt=s+" "+f+" «"+r.a+"».";ans="кого?";why=Y(`Любить, видеть, знать → «кого?»: ${r.a}.`,`Любить, видеть, знать → «кого?» (kimni?): ${r.a}.`,`To love, to see, to know → «кого?» (whom?): ${r.a}.`)}
  const m=mk(["кого?","кому?"],ans);return {t:"choice",q:[INK2,txt],o:m.o,a:m.a,why}};
 // --- ему / ей / им
 B.pn=()=>{const usePl=pk([0,0,1])===1;let txt,ans,why;
  if(usePl){const v=pk(V.filter(z=>!z.tch));const s=pk(SUBJ);const d=pk(PLR).d;const form=s==="Я"?v.f1:v.f3;const o=v.obj?pk(v.obj):null;
   const base=(w)=>[s,form,...(o?[o,w]:[w])].join(" ")+".";txt=base(d)+" → "+base("…");ans="им";
   why=Y(`${d} — «им» (много людей).`,`${d} — «им» (koʻp odam).`,`${d} — «им» (many people).`)}
  else{const x=sent(pk,{});txt=x.full+" → "+x.hole;ans=x.r.g==="f"?"ей":"ему";
   why=ans==="ей"?Y(`${x.r.d} — женщина: «ей».`,`${x.r.d} — ayol: «ей».`,`${x.r.d} is a woman: «ей».`):Y(`${x.r.d} — мужчина: «ему».`,`${x.r.d} — erkak: «ему».`,`${x.r.d} is a man: «ему».`)}
  const m=mk(["ему","ей","им"],ans);return {t:"choice",q:[INPN,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk,{});const tiles=[x.s,x.form,...(x.o?[x.o]:[]),x.r.d];
  const a1=[x.s,x.form,...(x.o?[x.o]:[]),x.r.d].join(" ");const a2=x.o?[x.s,x.form,x.r.d,x.o].join(" "):null;
  return {t:"order",q:INO,w:sh(tiles),a:a2?[a1,a2]:[a1],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(263);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ky","Кому? или что?","Kimga? yoki nima?","Кому? or что?"],["fm","Форма «кому?»","«Кому?» shakli","The form «кому?»"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["ky2","Кого? или кому?","Кого? yoki кому?","Кого? or кому?"],["pn","Ему, ей, им","Ему, ей, им","Ему, ей, им"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("ky2",14,()=>BT_.ky2());
 addN("pn",14,()=>BT_.pn());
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
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.ky2(),()=>B.ky2(),()=>B.pn(),()=>B.pn(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 0, 1, 1
 tf("Нодира дома.",0,"В тексте: «Я дома».","Matnda: «Я дома».","In the text: «Я дома».");
 tf("Нодира пишет письмо подруге.",1,"В тексте: «Я пишу письмо бабушке и дедушке».","Matnda: «Я пишу письмо бабушке и дедушке».","In the text: «Я пишу письмо бабушке и дедушке».");
 tf("Нодира звонит подруге.",0,"В тексте: «Потом я звоню подруге».","Matnda: «Потом я звоню подруге».","In the text: «Потом я звоню подруге».");
 tf("Нодира даёт чай маме.",0,"В тексте: «Маме я даю чай».","Matnda: «Маме я даю чай».","In the text: «Маме я даю чай».");
 tf("Алишер объясняет правило Нодире.",1,"В тексте: «Я объясняю ему правило» — это Нодира объясняет Алишеру.","Matnda: «Я объясняю ему правило» — Nodira Alisherga tushuntiradi.","In the text: «Я объясняю ему правило» — Nodira explains to Alisher.");
 tf("Нодира отправляет сообщение Алишеру.",1,"В тексте: «Ахмаду я отправляю сообщение».","Matnda: «Ахмаду я отправляю сообщение».","In the text: «Ахмаду я отправляю сообщение».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Понедельник."],1,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 c("Кому Нодира пишет письмо?",["Подруге.","Бабушке и дедушке.","Маме."],1,"В тексте: «Я пишу письмо бабушке и дедушке».","Matnda: «Я пишу письмо бабушке и дедушке».","In the text: «Я пишу письмо бабушке и дедушке».");
 c("Кому Нодира потом звонит?",["Ахмаду.","Брату.","Подруге."],2,"В тексте: «Потом я звоню подруге».","Matnda: «Потом я звоню подруге».","In the text: «Потом я звоню подруге».");
 c("Кто Алишер?",["Брат Нодиры.","Друг Нодиры.","Дедушка Нодиры."],0,"В тексте: «Алишер — мой брат».","Matnda: «Алишер — мой брат».","In the text: «Алишер — мой брат».");
 c("Что Нодира объясняет Алишеру?",["Письмо.","Правило.","Сообщение."],1,"В тексте: «Я объясняю ему правило».","Matnda: «Я объясняю ему правило».","In the text: «Я объясняю ему правило».");
 c("Кому Нодира даёт чай?",["Маме.","Бабушке.","Дедушке."],0,"В тексте: «Маме я даю чай».","Matnda: «Маме я даю чай».","In the text: «Маме я даю чай».");
 c("Кому Нодира отправляет сообщение?",["Алишеру.","Анне.","Ахмаду."],2,"В тексте: «Ахмаду я отправляю сообщение».","Matnda: «Ахмаду я отправляю сообщение».","In the text: «Ахмаду я отправляю сообщение».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «кому?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,NN,V,STRS,sent}
};
});

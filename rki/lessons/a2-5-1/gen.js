/* Генераторы урока A2-5.1 «Читай! Читайте!» (модуль A2-5 «Просьбы и советы»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Форма команды выбирается ТОЛЬКО по тому, кто говорит и с кем («ты»: друг, брат, сестра, ученик; «вы»: учитель, кассир, продавец, начальник, класс). Неверный вариант — всегда другая форма той же команды или форма «они» (читают), а не неслово.
   Вид (открой — открывай) и запрет («не читай») здесь не проверяются. Не берутся: изолированные вопросы на ударение с «смотрите» (команда смотри́те и «вы смо́трите» — омограф); дательный падеж существительных (кто → с кем — стрелкой).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INT=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INAD=IN("Выберите слово. Смотрите: кто → с кем.","Soʻzni tanlang. Qarang: kim → kim bilan.","Choose the word. Look: who → with whom.");
const INTV=IN("Выберите: «ты» или «вы»?","Tanlang: «ты» yoki «вы»?","Choose: «ты» or «вы»?");
const INPR=IN("Выберите пару.","Juftlikni tanlang.","Choose the pair.");
const INV=IN("Вставьте команду. В скобках — глагол.","Buyruqni yozing. Qavsda — feʼl.","Type the command. In brackets — the verb.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// команды: [инфинитив, «ты», «вы», «они» (настоящее — неверный вариант)]
const F={
 read:["читать","читай","читайте","читают"],write:["писать","пиши","пишите","пишут"],look:["смотреть","смотри","смотрите","смотрят"],
 listen:["слушать","слушай","слушайте","слушают"],repeat:["повторять","повторяй","повторяйте","повторяют"],speak:["говорить","говори","говорите","говорят"],
 open:["открыть","открой","откройте","откроют"],close:["закрыть","закрой","закройте","закроют"],take:["взять","возьми","возьмите","возьмут"],
 wait:["ждать","жди","ждите","ждут"],do:["делать","делай","делайте","делают"],call:["звонить","звони","звоните","звонят"],
 sit:["садиться","садись","садитесь","садятся"],go:["идти","иди","идите","идут"]
};
// сцены: a — «кто → с кем»; t — 1 «ты», 0 «вы»; n — имя в начале (или null); ph — [глагол, остаток предложения, 1 — можно в «Порядок слов»]
const SC=[
 {a:"Нодира → Алишер (брат)",t:1,n:"Алишер",ph:[["open","{V} окно, пожалуйста.",1],["close","{V} дверь, пожалуйста.",1],["do","{V} упражнение.",1],["read","{V} текст.",1],["write","{V} письмо.",1],["go","{V} сюда!"]]},
 {a:"Алишер → Нодира (сестра)",t:1,n:"Нодира",ph:[["open","{V} окно, пожалуйста.",1],["close","{V} дверь, пожалуйста.",1],["wait","{V} здесь, пожалуйста."],["go","{V} сюда!"],["look","{V} сюда!"]]},
 {a:"Нодира → Ахмад (друг)",t:1,n:"Ахмад",ph:[["sit","{V}, пожалуйста."],["take","{V} чай.",1],["wait","{V} здесь, пожалуйста."],["go","{V} сюда."],["look","{V} фотографии!",1]]},
 {a:"Ахмад → Ержан (друг)",t:1,n:"Ержан",ph:[["look","{V} фотографии!",1],["take","{V} билет, пожалуйста.",1],["wait","{V} здесь."],["call","{V} мне каждый день."],["listen","{V}!"]]},
 {a:"Ержан → Ахмад (друг)",t:1,n:"Ахмад",ph:[["take","{V} билет.",1],["call","{V} мне каждый день, пожалуйста."],["wait","{V} здесь."],["listen","{V}!"]]},
 {a:"Учитель → Алишер (ученик)",t:1,n:"Алишер",ph:[["read","{V} текст.",1],["write","{V} упражнение.",1],["repeat","{V} слова.",1],["open","{V} тетрадь.",1],["listen","{V}, пожалуйста."],["sit","{V}, пожалуйста."]]},
 {a:"Алишер → учитель",t:0,n:null,ph:[["open","{V} окно, пожалуйста.",1],["close","{V} дверь, пожалуйста.",1],["close","{V} окно, пожалуйста.",1]]},
 {a:"Учитель → класс",t:0,n:null,ph:[["read","{V} текст.",1],["write","{V} упражнение.",1],["repeat","{V} слова.",1],["open","{V} тетрадь.",1],["close","{V} тетрадь.",1],["listen","{V} текст.",1],["speak","{V} по-русски."]]},
 {a:"Кассир → Кейт",t:0,n:null,ph:[["wait","{V} здесь, пожалуйста."],["take","{V} билет, пожалуйста.",1],["go","{V} сюда, пожалуйста."],["sit","{V}, пожалуйста."]]},
 {a:"Начальник → Ержан",t:0,n:"Ержан",ph:[["read","{V} письмо.",1],["write","{V} письмо.",1],["call","{V} мне каждый день, пожалуйста."],["wait","{V} здесь."],["sit","{V}, пожалуйста."],["do","{V} работу.",1]]},
 {a:"Ержан → начальник",t:0,n:null,ph:[["open","{V} окно, пожалуйста.",1],["close","{V} дверь, пожалуйста.",1]]},
 {a:"Продавец → Ахмад",t:0,n:null,ph:[["wait","{V} здесь, пожалуйста."],["take","{V} хлеб, пожалуйста.",1],["go","{V} сюда, пожалуйста."]]}
];
const WHO1=["друг","брат","сестра"],WHO0=["учитель","кассир","продавец","начальник"];
const ftxt=(f,x)=>f[x];            // x: 0 инфинитив, 1 «ты», 2 «вы», 3 «они»
// предложение сцены: возвращает {s,ph,v,t,f(форма),start,txt}
function sent(pk,opt){
 opt=opt||{};
 const s=pk(SC.filter(x=>opt.t===undefined||x.t===opt.t));
 const ph=pk(s.ph.filter(p=>!opt.ordOnly||p[2]));
 const v=F[ph[0]];const form=v[s.t?1:2];
 const startV=!s.n;                         // команда стоит в начале предложения
 const body=ph[1];
 const mk=w=>{const t=body.replace("{V}",w);return s.n?`${s.n}, ${t}`:cap(t)};
 return {s,ph,v,t:s.t,form,startV,full:mk(form),hole:mk("…"),inf:v[0],mk};
}
const optForm=(x,w)=>x.startV?cap(w):w;      // регистр варианта — как у пропуска
const WHYAD=x=>x.t?Y(`${x.s.a}: «ты» (друг, брат, сестра, ученик) — ${x.form}.`,`${x.s.a}: «ты» (doʻst, aka-uka, opa-singil, oʻquvchi) — ${x.form}.`,`${x.s.a}: «ты» (a friend, a brother, a sister, a pupil) — ${x.form}.`):Y(`${x.s.a}: «вы» (учитель, кассир, начальник, класс) — ${x.form}.`,`${x.s.a}: «вы» (oʻqituvchi, kassir, boshliq, sinf) — ${x.form}.`,`${x.s.a}: «вы» (a teacher, a cashier, a boss, a class) — ${x.form}.`);
// ударение: слова без омографов и без двух допустимых ударений («смотрите» — омограф с «вы смо́трите»: не берётся)
const STRS=["чита'йте","пиши'те","откро'йте","закро'йте","возьми'те","повторя'йте","слу'шайте","де'лайте","говори'те","звони'те","сади'тесь","иди'те","жди'те","чита'й","пиши'","откро'й","закро'й","возьми'","повторя'й","слу'шай","де'лай","звони'","сади'сь","иди'","говори'"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- кому говорим: два варианта («ты» / «вы») по сцене
 B.ad=(t)=>{const x=sent(pk,{t});const m=mk([optForm(x,x.v[1]),optForm(x,x.v[2])],optForm(x,x.form));
  return {t:"choice",q:[INAD,`${x.s.a}: «${x.hole}»`],o:m.o,a:m.a,why:WHYAD(x)}};
 // --- вставь команду (ввод): в скобках — глагол
 B.vf=(t)=>{const x=sent(pk,{t});
  return {t:"type",q:[INV,`${x.s.a}: «${x.hole}» (${x.inf})`],a:[x.form],why:WHYAD(x)}};
 // --- ты или вы? по окончанию
 B.ty=()=>{const v=F[pk(Object.keys(F))];const w=pk([1,2]);const m=mk(["ты","вы"],w===1?"ты":"вы");
  return {t:"choice",q:[INTV,`«${cap(v[w])}!»`],o:m.o,a:m.a,
   why:w===1?Y(`«${cap(v[1])}!» — без -те: «ты».`,`«${cap(v[1])}!» — «-те» yoʻq: «ты».`,`«${cap(v[1])}!» — no -те: «ты».`):Y(`«${cap(v[2])}!» — с -те: «вы».`,`«${cap(v[2])}!» — «-те» bor: «вы».`,`«${cap(v[2])}!» — with -те: «вы».`)}};
 // --- форма по инфинитиву: «ты» / «вы» / «они»
 B.fm=()=>{const k=pk(Object.keys(F));const v=F[k];const t=pk([1,0]);const who=t?pk(WHO1):pk(WHO0);
  const m=mk([v[1],v[2],v[3]],t?v[1]:v[2]);
  return {t:"choice",q:[INAD,`Я → ${who}: ${v[0]} → …!`],o:m.o,a:m.a,
   why:Y(`${who} — «${t?"ты":"вы"}»: ${t?v[1]:v[2]}.`,`${who} — «${t?"ты":"вы"}»: ${t?v[1]:v[2]}.`,`${who} — «${t?"ты":"вы"}»: ${t?v[1]:v[2]}.`)}};
 // --- пара: «ты» — «вы» (в обе стороны)
 B.pr=()=>{const ks=Object.keys(F);const k=pk(ks);const v=F[k];const dir=pk([0,1]);
  const others=sh(ks.filter(x=>x!==k)).slice(0,2).map(x=>F[x][dir===0?2:1]);
  const to=v[dir===0?2:1];const from=v[dir===0?1:2];const m=mk([to,...others],to);
  return {t:"choice",q:[INPR,`${from} — …`],o:m.o,a:m.a,
   why:Y(`Пара: ${v[1]} — ${v[2]} («вы» = «ты» + -те).`,`Juftlik: ${v[1]} — ${v[2]} («вы» = «ты» + -те).`,`The pair: ${v[1]} — ${v[2]} («вы» = «ты» + -те).`)}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk,{ordOnly:1});const body=x.ph[1];
  const hasP=/пожалуйста\.$/.test(body);
  const core=body.replace(", пожалуйста.","").replace(/[.!]$/,"").replace("{V}",x.form).split(" ");
  let w=[...(x.s.n?[x.s.n]:[]),...core.map((c,i)=>i===0&&!x.s.n?cap(c):c),...(hasP?["пожалуйста"]:[])];
  const base=[...(x.s.n?[x.s.n]:[]),...core,...(hasP?["пожалуйста"]:[])].join(" ");
  const alt=hasP?(()=>{const pre=x.s.n?[x.s.n]:[];const r=[];for(let i=0;i<=core.length;i++){const c=core.slice();c.splice(i,0,"пожалуйста");r.push([...pre,...c].join(" "))}return r.filter(z=>z!==base)})():[];
  // имя можно поставить и в конец: «Делайте работу, Ержан»
  if(x.s.n){const c0=[...core,...(hasP?["пожалуйста"]:[])];alt.push([...c0,x.s.n].join(" "));if(hasP){const c1=[...core];alt.push([...c1,x.s.n,"пожалуйста"].join(" "))}}
  const tiles=w;
  return {t:"order",q:INO,w:sh(tiles),a:[base,...alt],end:/!$/.test(body)?"!":".",why:WHYAD(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(251);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ty","Ты или вы?","«ты» yoki «вы»?","«ты» or «вы»?"],["ad","Кому говорим?","Kimga aytamiz?","Who do we speak to?"],["fm","Форма по глаголу","Feʼl boʻyicha shakl","The form by the verb"],["pr","Пара: ты — вы","Juftlik: ты — вы","The pair: ты — вы"],["vf","Вставьте команду","Buyruqni yozing","Type the command"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ty",14,()=>BT_.ty());
 addN("ad",14,k=>BT_.ad(k%2));
 addN("fm",14,()=>BT_.fm());
 addN("pr",14,()=>BT_.pr());
 addN("vf",14,k=>BT_.vf(k%2));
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
 [()=>B.ty(),()=>B.ty(),()=>B.ad(1),()=>B.ad(0),()=>B.ad(1),()=>B.ad(0),()=>B.fm(),()=>B.fm(),()=>B.pr(),()=>B.pr(),()=>B.vf(1),()=>B.vf(0),()=>B.vf(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Сегодня у нас дома Ахмад. Он мой друг. Я говорю: «Ахмад, садись, пожалуйста. Возьми чай.» Потом я говорю брату: «Алишер, открой окно, пожалуйста.» Алишер говорит: «Хорошо. Сейчас.» В школе учитель говорит: «Откройте тетрадь! Читайте текст!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 0, 1
 tf("Нодира студентка.",0,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 tf("Ахмад — брат Нодиры.",1,"В тексте: «Он мой друг».","Matnda: «Он мой друг».","In the text: «Он мой друг».");
 tf("Нодира говорит: «Ахмад, садитесь, пожалуйста».",1,"В тексте: «Ахмад, садись, пожалуйста». Ахмад — друг: «ты».","Matnda: «Ахмад, садись, пожалуйста». Ahmad — doʻst: «ты».","In the text: «Ахмад, садись, пожалуйста». Ахмад is a friend: «ты».");
 tf("Нодира говорит: «Возьми чай».",0,"В тексте: «Возьми чай».","Matnda: «Возьми чай».","In the text: «Возьми чай».");
 tf("Алишер говорит: «Хорошо. Сейчас».",0,"В тексте: «Алишер говорит: «Хорошо. Сейчас.»»","Matnda: «Алишер говорит: «Хорошо. Сейчас.»»","In the text: «Алишер говорит: «Хорошо. Сейчас.»»");
 tf("Учитель говорит: «Закройте тетрадь!»",1,"В тексте: «Откройте тетрадь!»","Matnda: «Откройте тетрадь!»","In the text: «Откройте тетрадь!»");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("Кто сегодня у Нодиры дома?",["Ержан.","Ахмад.","Кейт."],1,"В тексте: «Сегодня у нас дома Ахмад».","Matnda: «Сегодня у нас дома Ахмад».","In the text: «Сегодня у нас дома Ахмад».");
 c("Нодира говорит: «Ахмад, садись, пожалуйста». Это «ты» или «вы»?",["«Ты».","«Вы»."],0,"В тексте: «садись», «возьми» — без -те: «ты».","Matnda: «садись», «возьми» — «-те» yoʻq: «ты».","In the text: «садись», «возьми» — no -те: «ты».");
 c("Что Нодира просит взять?",["Хлеб.","Чай.","Билет."],1,"В тексте: «Возьми чай».","Matnda: «Возьми чай».","In the text: «Возьми чай».");
 c("Что Нодира просит открыть?",["Дверь.","Окно.","Тетрадь."],1,"В тексте: «Алишер, открой окно, пожалуйста».","Matnda: «Алишер, открой окно, пожалуйста».","In the text: «Алишер, открой окно, пожалуйста».");
 c("Кто говорит: «Откройте тетрадь!»?",["Нодира.","Алишер.","Учитель."],2,"В тексте: «Учитель говорит: «Откройте тетрадь!»»","Matnda: «Учитель говорит: «Откройте тетрадь!»»","In the text: «Учитель говорит: «Откройте тетрадь!»»");
 c("Учитель говорит: «Откройте тетрадь! Читайте текст!» Это «ты» или «вы»?",["«Ты».","«Вы»."],1,"В тексте: «Откройте», «Читайте» — с -те: «вы».","Matnda: «Откройте», «Читайте» — «-те» bor: «вы».","In the text: «Откройте», «Читайте» — with -те: «вы».");
 c("Что говорит Алишер?",["Хорошо. Сейчас.","До свидания.","Спасибо."],0,"В тексте: «Алишер говорит: «Хорошо. Сейчас.»»","Matnda: «Алишер говорит: «Хорошо. Сейчас.»»","In the text: «Алишер говорит: «Хорошо. Сейчас.»»");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,F,SC,STRS,sent}
};
});

/* Генераторы урока A2-8.2 «О ком? О чём?» (модуль A2-8 «Где и как?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, винительный, родительный), а не неслова. «О ком?» — люди, «о чём?» — вещи и темы. После «о» всегда -е (мн. ч. -ах/-ях в готовых словах); «об» — перед гласной; «обо мне» — готовая форма.
   Не берутся: «в/на + -у» (в саду), положение предметов, прилагательные, «обо всём», «о себе», слова с двумя нормами; изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: брат — у Нодиры (Алишер) и у Анны (Саша, 5 лет, в тексте «брат»); сестра — у Алишера (Нодира); родители у всех, у Кейт — в Англии; Нодира, Алишер, Ахмад живут в Самарканде, Анна, Мария, Кейт, Реза — в Ташкенте; новых родственников и биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «о ком? о чём?».","«О ком? о чём?» shaklini tanlang.","Choose the form «о ком? о чём?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «кто? что?».","Soʻzni kerakli shaklda yozing. Qavsda — «кто? что?» soʻzi.","Type the word in the right form. In brackets — the «кто? что?» word.");
const INOB=IN("Выберите: о, об или обо.","Tanlang: о, об yoki обо.","Choose: о, об or обо.");
const INPN=IN("Выберите слово вместо «о ком?».","«О ком?» oʻrniga soʻzni tanlang.","Choose the word instead of «о ком?».");
const INK2=IN("Выберите вопрос к слову в «…».","«…» ichidagi soʻzga savolni tanlang.","Choose the question for the words in «…».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// n — «кто? что?», p — «о ком? о чём?» (форма после «о»), x — неверные варианты (именительный, винительный или родительный), k — kind: p (человек) / t (вещь, тема), g — m, f, pl (для «о нём, о ней, о них»), who — кто может быть подлежащим («Я» — всегда), vs — глаголы, которые подходят
const NN=[
 {n:"мама",p:"маме",x:["мама","маму"],k:"p",g:"f",who:["Нодира","Алишер","Ахмад","Анна","Мария","Кейт"]},
 {n:"брат",p:"брате",x:["брат","брата"],k:"p",g:"m",who:["Нодира","Анна"]},
 {n:"сестра",p:"сестре",x:["сестра","сестру"],k:"p",g:"f",who:["Алишер"]},
 {n:"подруга",p:"подруге",x:["подруга","подругу"],k:"p",g:"f",who:["Нодира","Анна","Мария","Кейт"]},
 {n:"друг",p:"друге",x:["друг","друга"],k:"p",g:"m",who:["Нодира","Алишер","Ахмад","Анна","Мария","Кейт","Реза"]},
 {n:"Алишер",p:"Алишере",x:["Алишер","Алишера"],k:"p",g:"m",who:["Нодира","Ахмад"],ob:1},
 {n:"Ахмад",p:"Ахмаде",x:["Ахмад","Ахмада"],k:"p",g:"m",who:["Нодира","Алишер"],ob:1},
 {n:"Анна",p:"Анне",x:["Анна","Анну"],k:"p",g:"f",who:["Нодира"],ob:1},
 {n:"Нодира",p:"Нодире",x:["Нодира","Нодиру"],k:"p",g:"f",who:["Ахмад","Анна","Алишер"]},
 {n:"Мария",p:"Марии",x:["Мария","Марию"],k:"p",g:"f",who:[]},
 {n:"работа",p:"работе",x:["работа","работу"],k:"t"},
 {n:"школа",p:"школе",x:["школа","школу"],k:"t"},
 {n:"город",p:"городе",x:["город","города"],k:"t"},
 {n:"погода",p:"погоде",x:["погода","погоду"],k:"t"},
 {n:"музыка",p:"музыке",x:["музыка","музыку"],k:"t"},
 {n:"фильм",p:"фильме",x:["фильм","фильма"],k:"t"},
 {n:"книга",p:"книге",x:["книга","книгу"],k:"t"},
 {n:"поездка",p:"поездке",x:["поездка","поездку"],k:"t"},
 {n:"семья",p:"семье",x:["семья","семью"],k:"t",nq:1},
 {n:"футбол",p:"футболе",x:["футбол","футбола"],k:"t"},
 {n:"Самарканд",p:"Самарканде",x:["Самарканд","Самарканда"],k:"t"},
 {n:"Ташкент",p:"Ташкенте",x:["Ташкент","Ташкента"],k:"t"},
 {n:"письмо",p:"письме",x:["письмо","письма"],k:"t"},
 {n:"отпуск",p:"отпуске",x:["отпуск","отпуска"],k:"t",ob:1},
 {n:"учёба",p:"учёбе",x:["учёба","учёбу"],k:"t",ob:1},
 {n:"гостиница",p:"гостинице",x:["гостиница","гостиницу"],k:"t"},
 {n:"детство",p:"детстве",x:["детство","детства"],k:"t"},
 {n:"шахматы",p:"шахматах",x:["шахматы","шахматам"],k:"t",pl:1},
 {n:"друзья",p:"друзьях",x:["друзья","друзьям"],k:"p",g:"pl",pl:1,who:["Нодира","Алишер","Ахмад","Анна","Мария","Кейт","Реза"]},
 {n:"родители",p:"родителях",x:["родители","родителям"],k:"p",g:"pl",pl:1,who:["Нодира","Алишер","Ахмад","Анна","Мария","Кейт"]},
 {n:"дети",p:"детях",x:["дети","детям"],k:"p",g:"pl",pl:1,who:["Кейт"]},
 {n:"люди",p:"людях",x:["люди","людям"],k:"p",g:"pl",pl:1,who:["Нодира","Ахмад","Анна","Мария","Кейт","Реза"]},
 {n:"каникулы",p:"каникулах",x:["каникулы","каникулам"],k:"t",pl:1}
];
// глаголы: f1 («я»), f3 («он/она»), ok — что можно брать после «о»: p — людей, t — вещи, темы
const V=[
 {inf:"говорить",f1:"говорю",f3:"говорит",ok:["p","t"]},
 {inf:"думать",f1:"думаю",f3:"думает",ok:["p","t"]},
 {inf:"рассказывать",f1:"рассказываю",f3:"рассказывает",ok:["p","t"]},
 {inf:"спрашивать",f1:"спрашиваю",f3:"спрашивает",ok:["p","t"]},
 {inf:"мечтать",f1:"мечтаю",f3:"мечтает",ok:["t"],only:["поездка","отпуск","каникулы","семья","музыка","футбол"]},
 {inf:"читать",f1:"читаю",f3:"читает",ok:["t"],only:["Самарканд","Ташкент","город","книга","погода","музыка","футбол","шахматы","поездка","школа","гостиница","каникулы"]},
 {inf:"вспоминать",f1:"вспоминаю",f3:"вспоминает",ok:["p","t"],only:["детство","друг","друзья","родители","мама","семья","отпуск","поездка","школа","каникулы","брат","сестра","подруга"]}
];
const SUBJ=["Я","Нодира","Алишер","Ахмад","Анна","Кейт","Мария","Реза"];
const okRec=(s,r,v)=>{
 if(r.n===s)return false;
 if(!v.ok.includes(r.k))return false;
 if(v.only&&!v.only.includes(r.n))return false;
 if(r.k==="p"){if(s==="Я")return true;if(!(r.who&&r.who.includes(s)))return false}
 else{
  if(s==="Реза"&&!["шахматы","семья","город","Самарканд","Ташкент","погода","музыка","книга","письмо"].includes(r.n))return false;
  if(r.n==="учёба"&&!["Нодира","Алишер","Анна","Мария","Ахмад","Я"].includes(s))return false;
  if(r.n==="работа"&&["Алишер","Анна"].includes(s))return false;
  if(r.n==="школа"&&["Ахмад","Нодира","Мария","Реза"].includes(s)&&false)return false}
 if(s==="Кейт"&&["брат","сестра"].includes(r.n))return false;
 if(s==="Реза"&&r.k==="p"&&!["друг","друзья"].includes(r.n))return false;
 return true;
};
// «о» или «об»: перед гласной (А, О, У, И, Э) — «об»
const pre=r=>/^[АОУИЭаоуиэ]/.test(r.n)?"об":"о";
const wrongs=r=>r.x;
// предложение: {s,v,r,form,full,hole,tiles}
function sent(pk,o){
 o=o||{};let v,s,r,t=0;
 do{v=pk(V);s=pk(SUBJ);const pool=NN.filter(x=>x.n!=="Мария"||s==="Я").filter(x=>!(o.q&&x.nq)).filter(x=>!(o.ob&&!x.ob)).filter(x=>okRec(s,x,v));r=pool.length?pk(pool):null;t++}while(!r&&t<200);
 const form=s==="Я"?v.f1:v.f3;
 const op=pre(r);
 const mk=w=>[s,form,op,w].join(" ")+".";
 return {s,v,r,form,op,full:mk(r.p),hole:mk("…"),mk};
}
const rule=x=>Y(`${x.v.inf} о ком? о чём? — ${x.op} ${x.r.p}. ${x.r.n} → ${x.op} ${x.r.p}.${x.op==="об"?" Перед гласной — «об».":""}`,`${x.v.inf} о ком? о чём? (kim haqida? nima haqida?) — ${x.op} ${x.r.p}. ${x.r.n} → ${x.op} ${x.r.p}.${x.op==="об"?" Unlidan oldin — «об».":""}`,`${x.v.inf} о ком? о чём? (about whom? about what?) — ${x.op} ${x.r.p}. ${x.r.n} → ${x.op} ${x.r.p}.${x.op==="об"?" Before a vowel — «об».":""}`);
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["ма'ме","подру'ге","бра'те","рабо'те","шко'ле","го'роде","кни'ге","пого'де","му'зыке","фи'льме","о'тпуске","друзья'х","роди'телях","ша'хматах","де'тях","лю'дях","пое'здке","футбо'ле","семье'","письме'","расска'зывать","вспомина'ть","администра'тор"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «о ком?» или «о чём?»
 B.ky=()=>{const x=sent(pk,{q:1});const q=x.r.k==="p"?"о ком?":"о чём?";
  const txt=`${[x.s,x.form,x.op].join(" ")} «${x.r.p}».`;
  const m=mk(["о ком?","о чём?"],q);
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,
   why:x.r.k==="p"?Y(`«${x.r.p}» — человек: «о ком?».`,`«${x.r.p}» — odam: «о ком?» (kim haqida?).`,`«${x.r.p}» is a person: «о ком?» (about whom?).`):Y(`«${x.r.p}» — вещь или тема: «о чём?».`,`«${x.r.p}» — narsa yoki mavzu: «о чём?» (nima haqida?).`,`«${x.r.p}» is a thing or a topic: «о чём?» (about what?).`)}};
 // --- форма «о ком? о чём?» по слову «кто? что?»
 B.fm=()=>{const pool=NN.filter(r=>r.n!=="Мария");const r=pk(pool);const m=mk([r.p,...wrongs(r)],r.p);
  return {t:"choice",q:[INFM,`«${r.n}» → ${pre(r)} …`],o:m.o,a:m.a,
   why:Y(`${r.n} → ${pre(r)} ${r.p}.`,`${r.n} → ${pre(r)} ${r.p}.`,`${r.n} → ${pre(r)} ${r.p}.`)}};
 // --- слово в предложении после «о»
 B.sn=()=>{const x=sent(pk);const m=mk([x.r.p,...wrongs(x.r)],x.r.p);
  return {t:"choice",q:[INSN,x.hole.replace("…","… ("+x.r.n+")")],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=sent(pk);
  return {t:"type",q:[INV,`${x.hole} (${x.r.n})`],a:[x.r.p],why:rule(x)}};
 // --- о, об или обо
 B.ob=()=>{
  if(pk([0,1,2,3])===0){
   const subs=["Мама","Подруга","Друг","Брат"];const vs=["думает","говорит","спрашивает","рассказывает"];
   const s=pk(subs),v=pk(vs);const m=mk(["о","об","обо"],"обо");
   return {t:"choice",q:[INOB,`${s} ${v} … мне.`],o:m.o,a:m.a,
    why:Y(`«Мне» — особая форма: «обо мне».`,`«Мне» — alohida shakl: «обо мне».`,`«Мне» is a special form: «обо мне».`)}}
  const x=sent(pk,{ob:pk([0,1,2])===0});const m=mk(["о","об","обо"],x.op);
  return {t:"choice",q:[INOB,[x.s,x.form,"…",x.r.p].join(" ")+"."],o:m.o,a:m.a,
   why:x.op==="об"?Y(`${x.r.p} — слово начинается с гласной: «об ${x.r.p}».`,`${x.r.p} — unli bilan boshlanadi: «об ${x.r.p}».`,`${x.r.p} starts with a vowel: «об ${x.r.p}».`):Y(`${x.r.p} — слово начинается с согласной: «о ${x.r.p}».`,`${x.r.p} — undosh bilan boshlanadi: «о ${x.r.p}».`,`${x.r.p} starts with a consonant: «о ${x.r.p}».`)}};
 // --- о нём / о ней / о них / обо мне
 B.pn=()=>{
  if(pk([0,1,2,3,4])===0){
   const ps=NN.filter(z=>z.n==="Нодира"||z.n==="Алишер"||z.n==="Ахмад"||z.n==="Анна");const sp=pk(ps);
   const WHO={"Нодира":["Ахмад","Анна","Алишер"],"Алишер":["Нодира","Ахмад"],"Ахмад":["Нодира","Алишер"],"Анна":["Нодира"]};
   const vs=["рассказывает","думает","говорит","спрашивает"];const v=pk(vs);
   const sub=pk(WHO[sp.n]);const m=mk(["обо мне","о нём","о ней","о них"],"обо мне");
   return {t:"choice",q:[INPN,`${sp.n}: «${sub} ${v} ${pre(sp)} ${sp.p}». → ${sp.n}: «${sub} ${v} … .»`],o:m.o,a:m.a,
    why:Y(`${sp.n} говорит о себе: «обо мне».`,`${sp.n} oʻzi haqida gapiradi: «обо мне».`,`${sp.n} speaks about himself or herself: «обо мне».`)}}
  const x=(()=>{let v,s,r,t=0;do{v=pk(V);s=pk(SUBJ);const pool=NN.filter(z=>z.k==="p"&&z.g&&z.n!=="Мария"&&okRec(s,z,v));r=pool.length?pk(pool):null;t++}while(!r&&t<200);return {s,v,r,form:s==="Я"?v.f1:v.f3}})();
  const ans=x.r.g==="pl"?"о них":x.r.g==="f"?"о ней":"о нём";
  const base=[x.s,x.form,pre(x.r),x.r.p].join(" ")+".";
  const hole=[x.s,x.form,"…"].join(" ")+".";
  const why=ans==="о ней"?Y(`${x.r.n} — женщина: «о ней».`,`${x.r.n} — ayol: «о ней».`,`${x.r.n} is a woman: «о ней».`):ans==="о них"?Y(`${x.r.n} — много людей: «о них».`,`${x.r.n} — koʻp odam: «о них».`,`${x.r.n} — many people: «о них».`):Y(`${x.r.n} — мужчина: «о нём».`,`${x.r.n} — erkak: «о нём».`,`${x.r.n} is a man: «о нём».`);
  const m=mk(["о нём","о ней","о них"],ans);return {t:"choice",q:[INPN,base+" → "+hole],o:m.o,a:m.a,why}};
 // --- где? о ком? о чём? с кем?
 B.ky2=()=>{
  const k=pk([0,1,2,3]);let txt,ans,why;
  if(k===0){const x=sent(pk,{q:1});txt=`${[x.s,x.form,x.op].join(" ")} «${x.r.p}».`;ans=x.r.k==="p"?"о ком?":"о чём?";why=ans==="о ком?"?Y(`«${x.op} ${x.r.p}» — человек, о котором говорят: «о ком?».`,`«${x.op} ${x.r.p}» — odam haqida: «о ком?» (kim haqida?).`,`«${x.op} ${x.r.p}» is a person we talk about: «о ком?» (about whom?).`):Y(`«${x.op} ${x.r.p}» — тема: «о чём?».`,`«${x.op} ${x.r.p}» — mavzu: «о чём?» (nima haqida?).`,`«${x.op} ${x.r.p}» is a topic: «о чём?» (about what?).`)}
  else if(k===1){
   const place=pk([["живёт","Самарканде",["Нодира","Алишер","Ахмад"]],["живёт","Ташкенте",["Анна","Мария","Кейт","Реза"]],["работает","гостинице",["Администратор"]],["работает","школе",["Кейт"]],["играет","парке",["Алишер"]],["гуляет","парке",["Нодира","Ахмад","Анна","Мария"]]]);
   const s=pk(place[2]);txt=`${s} ${place[0]} «в ${place[1]}».`;ans="где?";why=Y(`«в ${place[1]}» — место: «где?».`,`«в ${place[1]}» — joy: «где?» (qayerda?).`,`«в ${place[1]}» is a place: «где?» (where?).`)}
  else if(k===2){
   const s=pk(["Нодира","Алишер","Ахмад","Анна"]);const fr=(s==="Нодира"||s==="Анна")?"подругой":"другом";const ps=[["гуляет",fr],["обедает","мамой"],["разговаривает",fr]];
   const c=pk(ps);txt=`${s} ${c[0]} «с ${c[1]}».`;ans="с кем?";why=Y(`«с ${c[1]}» — вместе: «с кем?».`,`«с ${c[1]}» — birga: «с кем?» (kim bilan?).`,`«с ${c[1]}» is together: «с кем?» (with whom?).`)}
  else{const x=sent(pk,{q:1});txt=`${[x.s,x.form,x.op].join(" ")} «${x.r.p}».`;ans=x.r.k==="p"?"о ком?":"о чём?";why=ans==="о ком?"?Y(`«${x.op} ${x.r.p}» — человек, о котором говорят: «о ком?».`,`«${x.op} ${x.r.p}» — odam haqida: «о ком?» (kim haqida?).`,`«${x.op} ${x.r.p}» is a person we talk about: «о ком?» (about whom?).`):Y(`«${x.op} ${x.r.p}» — тема: «о чём?».`,`«${x.op} ${x.r.p}» — mavzu: «о чём?» (nima haqida?).`,`«${x.op} ${x.r.p}» is a topic: «о чём?» (about what?).`)}
  const m=mk(["о ком?","о чём?","с кем?","где?"],ans);return {t:"choice",q:[INK2,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk);const base=[x.s,x.form];const tiles=[...base,x.op,x.r.p];
  const a1=[...base,x.op,x.r.p].join(" ");const a2=[x.op,x.r.p,...base].join(" ");const a3=[x.s,x.op,x.r.p,x.form].join(" ");
  return {t:"order",q:INO,w:sh(tiles),a:[a1,a2,a3],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(282);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ky","О ком? или о чём?","Kim haqida? yoki nima haqida?","О ком? or о чём?"],["fm","Форма «о ком? о чём?»","«О ком? о чём?» shakli","The form «о ком? о чём?»"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["ob","О, об или обо","О, об yoki обо","О, об or обо"],["pn","О нём, о ней, о них","О нём, о ней, о них","О нём, о ней, о них"],["ky2","Где? О ком? С кем?","Где? О ком? С кем?","Где? О ком? С кем?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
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
 addN("ob",14,()=>BT_.ob());
 addN("pn",14,()=>BT_.pn());
 addN("ky2",14,()=>BT_.ky2());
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
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.ob(),()=>B.ob(),()=>B.pn(),()=>B.pn(),()=>B.ky2(),()=>B.ky2(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира читает книгу о Самарканде.",0,"В тексте: «Утром я читаю книгу о Самарканде».","Matnda: «Утром я читаю книгу о Самарканде».","In the text: «Утром я читаю книгу о Самарканде».");
 tf("Нодира говорит с мамой о работе.",1,"В тексте: «Днём я говорю с мамой о брате».","Matnda: «Днём я говорю с мамой о брате».","In the text: «Днём я говорю с мамой о брате».");
 tf("Алишер рассказывает о семье.",1,"В тексте: «Алишер рассказывает о футболе и об одноклассниках».","Matnda: «Алишер рассказывает о футболе и об одноклассниках».","In the text: «Алишер рассказывает о футболе и об одноклассниках».");
 tf("Нодира думает об учёбе и о каникулах.",0,"В тексте: «Вечером я думаю об учёбе и о каникулах».","Matnda: «Вечером я думаю об учёбе и о каникулах».","In the text: «Вечером я думаю об учёбе и о каникулах».");
 tf("Ахмад пишет Нодире о книге.",1,"В тексте: «Ахмад пишет мне о поездке».","Matnda: «Ахмад пишет мне о поездке».","In the text: «Ахмад пишет мне о поездке».");
 tf("Алишер рассказывает об одноклассниках.",0,"В тексте: «Алишер рассказывает о футболе и об одноклассниках».","Matnda: «Алишер рассказывает о футболе и об одноклассниках».","In the text: «Алишер рассказывает о футболе и об одноклассниках».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Пятница."],1,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 c("О чём Нодира читает утром?",["О погоде.","О футболе.","О Самарканде."],2,"В тексте: «Утром я читаю книгу о Самарканде».","Matnda: «Утром я читаю книгу о Самарканде».","In the text: «Утром я читаю книгу о Самарканде».");
 c("О ком Нодира говорит с мамой?",["О подруге.","Об Ахмаде.","О брате."],2,"В тексте: «Днём я говорю с мамой о брате».","Matnda: «Днём я говорю с мамой о брате».","In the text: «Днём я говорю с мамой о брате».");
 c("О чём рассказывает Алишер?",["О футболе и об одноклассниках.","О школе и о семье.","О погоде и о поездке."],0,"В тексте: «Алишер рассказывает о футболе и об одноклассниках».","Matnda: «Алишер рассказывает о футболе и об одноклассниках».","In the text: «Алишер рассказывает о футболе и об одноклассниках».");
 c("О чём Нодира думает вечером?",["О работе и о книге.","О поездке и о футболе.","Об учёбе и о каникулах."],2,"В тексте: «Вечером я думаю об учёбе и о каникулах».","Matnda: «Вечером я думаю об учёбе и о каникулах».","In the text: «Вечером я думаю об учёбе и о каникулах».");
 c("Кто пишет Нодире о поездке?",["Алишер.","Мама.","Ахмад."],2,"В тексте: «Ахмад пишет мне о поездке».","Matnda: «Ахмад пишет мне о поездке».","In the text: «Ахмад пишет мне о поездке».");
 c("С кем Нодира говорит днём?",["С подругой.","С мамой.","С Ахмадом."],1,"В тексте: «Днём я говорю с мамой о брате».","Matnda: «Днём я говорю с мамой о брате».","In the text: «Днём я говорю с мамой о брате».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «о чём?» в вопросе «Что значит «…»?»: без второго знака вопроса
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

/* Генераторы урока A1-4.6: тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — неправильные формы или другие предлоги.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ввод и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl,nat}=E;
const A=s=>s.replace(/'/g,"́");                       // команды с ударением: Вы'берите → Вы́берите
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// кто говорит: [имя, род, взрослый]
const SUBJ=[["Ахмад","m",1],["Нодира","f",1],["Кейт","f",1],["Анна","f",0],["Алишер","m",0],["Тимур","m",1],["Мария","f",1],["Мама","f",1],["Папа","m",1]];
const GEN=n=>SUBJ.find(p=>p[0]===n)[1];
const low=n=>/^(Мама|Папа)$/.test(n)?n.toLowerCase():n;      // «мама», «папа» — с маленькой буквы не в начале предложения
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
// о ком? о чём?: [Кто? Что?, форма после «о» (с «о»/«об»), вид: p — человек, c — место, t — вещь, a — только для взрослых]
const OBJ=[
 ["мама","о маме","p"],["папа","о папе","p"],["брат","о брате","p"],["сестра","о сестре","p"],["друг","о друге","p"],["подруга","о подруге","p"],["бабушка","о бабушке","p"],["дедушка","о дедушке","p"],
 ["Анна","об Анне","p"],["Ахмад","об Ахмаде","p"],["Алишер","об Алишере","p"],["Нодира","о Нодире","p"],["Тимур","о Тимуре","p"],["Мария","о Марии","p"],["учитель","об учителе","p"],
 ["Москва","о Москве","c"],["Ташкент","о Ташкенте","c"],["Самарканд","о Самарканде","c"],["Лондон","о Лондоне","c"],["Россия","о России","c"],["Англия","об Англии","c"],["Италия","об Италии","c"],
 ["Германия","о Германии","c"],["Индия","об Индии","c"],["Армения","об Армении","c"],["Турция","о Турции","c"],["Узбекистан","об Узбекистане","c"],["школа","о школе","c"],["город","о городе","c"],["парк","о парке","c"],["университет","об университете","c"],["лес","о лесе","c"],
 ["книга","о книге","t"],["фильм","о фильме","t"],["урок","об уроке","t"],["песня","о песне","t"],["газета","о газете","t"],["журнал","о журнале","t"],["письмо","о письме","t"],["слово","о слове","t"],["работа","о работе","a"],["семья","о семье","t"]
].map(x=>({nom:x[0],o:x[1],k:x[2],pre:x[1].split(" ")[0],form:x[1].split(" ")[1]}));
const DREAM=["Москва","Лондон","Самарканд","Россия","Англия","Италия","Германия","Индия","Армения","Турция","семья"];
// глаголы: форма 3 лица ед. ч. и что можно: p — о человеке, c — о месте, t — о вещи, m — о мечте (только DREAM)
const VERB=[["говорит","pct"],["думает","pc"],["читает","c"],["рассказывает","pct"],["мечтает","m"]];
const okFor=(vb,o,s)=>{
 if(o.nom===s[0]||(s[0]==="Мама"&&o.nom==="мама")||(s[0]==="Папа"&&o.nom==="папа"))return false;
 if(vb[1]==="m")return DREAM.indexOf(o.nom)>=0;
 if(o.k==="a")return s[2]===1&&vb[0]!=="читает";
 return vb[1].indexOf(o.k)>=0;
};
const PRO=[["я","обо мне"],["ты","о тебе"],["он","о нём"],["она","о ней"],["мы","о нас"],["вы","о вас"],["они","о них"]];
const WRONG={"я":["о мне","о я"],"ты":["о ты","о тебя"],"он":["о его","о он"],"она":["о её","о она"],"мы":["о мы","о вас"],"вы":["о вы","о нас"],"они":["о их","о они"]};
// прилагательные урока 4.4–4.5: [м, ж, ср, предл. м/ср, предл. ж]
const ADJ=[["новый","новая","новое","новом","новой"],["большой","большая","большое","большом","большой"],["красивый","красивая","красивое","красивом","красивой"],["светлый","светлая","светлое","светлом","светлой"],["маленький","маленькая","маленькое","маленьком","маленькой"],["старый","старая","старое","старом","старой"]];
// существительные: [слово, род, предлог, форма «Где?»]
const NN=[["дом","m","в","доме"],["парк","m","в","парке"],["квартира","f","в","квартире"],["комната","f","в","комнате"],["школа","f","в","школе"],["станция","f","на","станции"],["кафе","n","в","кафе"]];
// «Где?» и «о чём?» для режимов lw и rev: [Кто? Что?, Где?, о чём?]
const LW=[["лес","в лесу","о лесе"],["берег","на берегу","о береге"],["мост","на мосту","о мосте"]];
// четыре контекста на слово: первые два — «Где?», вторые два — «о чём?»
const LWC={"лес":[["Мы гуляем","Мы гуляем в ___."],["Бабушка","Бабушка в ___."],["Это фильм","Это фильм о ___."],["Анна читает","Анна читает о ___."]],
 "берег":[["Папа отдыхает","Папа отдыхает на ___."],["Мария стоит","Мария стоит на ___."],["Это рассказ","Это рассказ о ___."],["Мама говорит","Мама говорит о ___."]],
 "мост":[["Брат стоит","Брат стоит на ___."],["Мы гуляем","Мы гуляем на ___."],["Это песня","Это песня о ___."],["Мы говорим","Мы говорим о ___."]]};
const REV=[["школа","в школе","о школе"],["парк","в парке","о парке"],["Москва","в Москве","о Москве"],["Россия","в России","о России"],["Италия","в Италии","об Италии"],["Англия","в Англии","об Англии"],
 ["лес","в лесу","о лесе"],["берег","на берегу","о береге"],["мост","на мосту","о мосте"],["станция","на станции","о станции"],["почта","на почте","о почте"],["вокзал","на вокзале","о вокзале"],["университет","в университете","об университете"],["Ташкент","в Ташкенте","о Ташкенте"]];
const PSTR=["Росси'и","Ита'лии","Али'шере","Ахма'де","газе'те","подру'ге","Ноди'ре","Ту'рции","Герма'нии","Арме'нии","А'нглии","Узбекиста'не","университе'те","Ташке'нте","Самарка'нде","Ло'ндоне","ба'бушке","де'душке","журна'ле"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pairs=(kinds)=>{for(let t=0;t<200;t++){const s=pk(SUBJ),vb=pk(VERB),o=pk(OBJ);if((!kinds||kinds.indexOf(o.k)>=0||(o.k==="a"&&kinds.indexOf("p")>=0))&&okFor(vb,o,s))return {s,vb,o}}return {s:SUBJ[0],vb:VERB[0],o:OBJ[0]}};
 const he=s=>GEN(s[0])==="m"?"Он":"Она";
 const sent=(s,vb,o)=>`${s[0]} ${vb[0]} ${o.o}.`;
 const qwQ=I(CH+". Soʻrov soʻzini tanlang.",CH+". Choose the question word.",CH+". Выберите вопросительное слово.");
 // --- «о ком?» или «о чём?»
 B.qw=()=>{const {s,vb,o}=pairs();const right=o.k==="p"?"О ком":"О чём";const m=mk(["О ком","О чём","Где"],right);
  return {t:"choice",q:[qwQ,`— ___ ${vb[0]} ${low(s[0])}? — ${he(s)} ${vb[0]} ${o.o}.`],o:m.o,a:m.a,
   why:o.k==="p"?Y("Человек — «О ком?».","Odam — «О ком?».","A person — «О ком?»."):Y("Место, вещь, город — «О чём?».","Joy, narsa, shahar — «О чём?».","A place, a thing, a city — «О чём?».")}};
 // --- о, об или обо
 B.ob=(pro)=>{const mne=pro===undefined?(Math.random()<0.15||false):pro;
  if(mne){const s=pk(SUBJ);const vb=pk(VERB.filter(v=>v[0]!=="читает"&&v[0]!=="мечтает"));const m=mk(["о","об","обо"],"обо");
   return {t:"choice",q:[I(CH+". «о», «об» yoki «обо».",CH+". «о», «об» or «обо».",CH+". «о», «об» или «обо»."),`${s[0]} ${vb[0]} ___ мне.`],o:m.o,a:m.a,ns:1,why:Y("Перед «мне» — «обо»: обо мне.","«мне» dan oldin — «обо»: обо мне.","Before «мне» — «обо»: обо мне.")}}
  const {s,vb,o}=pairs();const m=mk(["о","об","обо"],o.pre);
  return {t:"choice",q:[I(CH+". «о», «об» yoki «обо».",CH+". «о», «об» or «обо».",CH+". «о», «об» или «обо»."),`${s[0]} ${vb[0]} ___ ${o.form}.`],o:m.o,a:m.a,ns:1,
   why:o.pre==="об"?Y("Слово начинается на а, и, у, э, о: «об».","Soʻz а, и, у, э, о bilan boshlanadi: «об».","The word starts with а, и, у, э, о: «об»."):Y("Слово начинается на согласную (или я, е, ё, ю): «о».","Soʻz undosh (yoki я, е, ё, ю) bilan boshlanadi: «о».","The word starts with a consonant (or я, е, ё, ю): «о».")}};
 // --- форма слова после «о»
 const wrongEnd=o=>/ия$/.test(o.nom)?o.nom.slice(0,-2)+"ие":/а$/.test(o.nom)?o.nom.slice(0,-1)+"и":o.nom+"у";
 const FRM=OBJ.filter(o=>!/[оеёиьйя]$/.test(o.nom)||/ия$/.test(o.nom));
 B.frm=(o0)=>{const o=o0||pk(FRM);const s=pk(SUBJ.filter(x=>x[0]!==o.nom));const vb=pk(VERB.filter(v=>okFor(v,o,s)));const vv=vb||VERB[0];
  const m=mk([o.form,o.nom,wrongEnd(o)],o.form);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s[0]} ${vv[0]} ${o.pre} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,
   why:/ия$/.test(o.nom)?Y(`-ия → -ии: ${o.o}.`,`-ия → -ии: ${o.o}.`,`-ия → -ии: ${o.o}.`):Y(`После «о» -е: ${o.o}.`,`«о» dan keyin -е: ${o.o}.`,`After «о» -е: ${o.o}.`)}};
 // --- местоимение: выбрать
 const proCtx=p=>{for(let t=0;t<100;t++){const s=pk(SUBJ),vb=pk(VERB.filter(v=>v[0]==="говорит"||v[0]==="думает"||v[0]==="рассказывает"));
   if((p==="он"&&GEN(s[0])==="m")||(p==="она"&&GEN(s[0])==="f"))continue;return {s,vb}}return {s:SUBJ[0],vb:VERB[0]}};
 B.pro=(p0)=>{const pr=p0||pk(PRO);const {s,vb}=proCtx(pr[0]);const m=mk([pr[1],WRONG[pr[0]][0],WRONG[pr[0]][1]],pr[1]);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s[0]} ${vb[0]} ___. (${pr[0]})`],o:m.o,a:m.a,ns:1,
   why:Y(`${pr[0]} → ${pr[1]}. После «о» в «нём, ней, них» есть н-.`,`${pr[0]} → ${pr[1]}. «о» dan keyin «нём, ней, них» da н- bor.`,`${pr[0]} → ${pr[1]}. After «о» there is н- in «нём, ней, них».`)}};
 // --- местоимение: вписать
 B.pw=(p0)=>{const pr=p0||pk(PRO);const {s,vb}=proCtx(pr[0]);const pp=pr[1].split(" ");const ans=[pp[1]];if(/ё/.test(pp[1]))ans.push(pp[1].replace(/ё/g,"е"));
  return {t:"type",q:[I(VS+". Olmosh shaklini yozing.",VS+". Write the pronoun form.",VS+". Впишите форму местоимения."),`${s[0]} ${vb[0]} ${pp[0]} ___. (${pr[0]})`],a:ans,ns:1,
   why:Y(`${pr[0]} → ${pr[1]}.`,`${pr[0]} → ${pr[1]}.`,`${pr[0]} → ${pr[1]}.`)}};
 // --- «Где?» (-у) и «о чём?» (-е)
 B.lw=(i0)=>{const det=i0!==undefined;const w=det?LW[i0%3]:pk(LW);const ci=det?Math.floor(i0/3)%4:pk([0,1,2,3]);const wh=ci<2;
  const c=LWC[w[0]][ci];
  const right=wh?w[1].split(" ")[1]:w[2].split(" ")[1];const other=wh?w[2].split(" ")[1]:w[1].split(" ")[1];
  const m=mk([right,other,w[0]],right);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${c[1]} (${w[0]})`],o:m.o,a:m.a,ns:1,
   why:wh?Y(`«Где?» — ${w[1]} (-у).`,`«Где?» — ${w[1]} (-у).`,`«Где?» — ${w[1]} (-у).`):Y(`После «о» -е: ${w[2]}.`,`«о» dan keyin -е: ${w[2]}.`,`After «о» -е: ${w[2]}.`)}};
 // --- итог: Где? или о чём? (фраза целиком)
 B.rev=(r0,k0)=>{const r=r0||pk(REV);const k=k0===undefined?(Math.random()<0.5?0:1):k0;const s=pk(SUBJ.filter(x=>x[0]!==r[0]));
  const vb=pk(VERB.filter(v=>v[0]==="говорит"||v[0]==="думает"||v[0]==="рассказывает"));
  let o,rt,line,why;
  // в основе всегда вопрос («Где?» или «О чём?»): тогда «в/на + место» и «о + место» не конкурируют
  if(k===0){const pp=r[1].split(" ")[0];const sw=pp==="в"?"на":"в";o=[r[1],r[2],`${sw} ${r[1].split(" ")[1]}`];rt=r[1];line=`— Где ${low(s[0])}? — ${he(s)} сейчас ___. (${r[0]})`;
   why=Y(`«Где?» — ${r[1]}.`,`«Где?» — ${r[1]}.`,`«Где?» — ${r[1]}.`)}
  else{o=[r[2],r[1],`о ${r[0]}`];rt=r[2];line=`— О чём ${vb[0]} ${low(s[0])}? — ${he(s)} ${vb[0]} ___. (${r[0]})`;
   why=Y(`«О чём?» — ${r[2]}.`,`«О чём?» — ${r[2]}.`,`«О чём?» — ${r[2]}.`)}
  const m=mk(o,rt);
  return {t:"choice",q:[I(CH+". Toʻgʻri iborani tanlang.",CH+". Choose the correct phrase.",CH+". Выберите правильную фразу."),line],o:m.o,a:m.a,ns:1,why}};
// --- прилагательное в форме «Где?» (повторение 4.4–4.5): в новом парке, в большой школе
 B.ad=()=>{const a=pk(ADJ),n=pk(NN);const g=n[1];const nom=g==="m"?a[0]:g==="f"?a[1]:a[2];const pr=g==="f"?a[4]:a[3];const wrongG=g==="f"?a[3]:a[4];
  const third=[nom,a[0],a[1],a[2]].filter(x=>x!==pr&&x!==wrongG)[0];const right=`${pr} ${n[3]}`;const m=mk([right,`${wrongG} ${n[3]}`,`${third} ${n[3]}`],right);const s=pk(SUBJ);
  return {t:"choice",q:[I(CH+". Toʻgʻri iborani tanlang.",CH+". Choose the correct phrase.",CH+". Выберите правильную фразу."),`${s[0]} сейчас ${n[2]} ___. (${nom} ${n[0]})`],o:m.o,a:m.a,ns:0,
   why:Y(`${nom} ${n[0]} → ${n[2]} ${right}. Мужской и средний род: -ом; женский род: -ой.`,`${nom} ${n[0]} → ${n[2]} ${right}. Erkak va oʻrta jins: -ом; ayol jinsi: -ой.`,`${nom} ${n[0]} → ${n[2]} ${right}. Masculine and neuter: -ом; feminine: -ой.`)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Kim qilsa, oʻshandan boshlang.","Make a sentence. Start with the one who does it.","Составьте предложение. Начните с того, кто это делает.");
 B.ord=()=>{const {s,vb,o}=pairs();const a=[`${s[0]} ${vb[0]} ${o.o}`,`${s[0]} ${o.o} ${vb[0]}`];
  return {t:"order",q:ordQ,w:[low(s[0]),vb[0],o.o],a,end:".",why:Y("Порядок: кто — что делает — о ком (о чём).","Tartib: kim — nima qiladi — kim (nima) haqida.","Order: who — what he does — about whom (what).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(PSTR);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение остаётся на том же слоге: Италия → об Италии.","Toʻgʻri: "+right+". Urgʻu oʻsha boʻgʻinda qoladi: Италия → об Италии.","Correct: "+right+". The stress stays on the same syllable: Италия → об Италии.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(46);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["qw","О ком? О чём?","О ком? О чём?","О ком? О чём?"],["ob","о, об или обо","о, об yoki обо","о, об or обо"],["frm","Форма слова","Soʻz shakli","The form of the word"],["pro","Местоимение: выбор","Olmosh: tanlash","Pronoun: choose"],["pw","Местоимение: впиши","Olmosh: yozing","Pronoun: type"],["lw","в лесу — о лесе","в лесу — о лесе","в лесу — о лесе"],["rev","Итог: Где? и о чём?","Yakun: Где? va о чём?","Review: Где? and о чём?"],["ad","Где? Какой?","Qayerda? Qanday?","Where? What kind?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<1500){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("qw",12,()=>BT_.qw());
 addN("ob",12,i=>BT_.ob(i%6===5));
 { // форма слова: 12 разных слов
  const pool=shT(OBJ.filter(o=>!/[оеёиьйя]$/.test(o.nom)||/ия$/.test(o.nom)));const ii=pool.filter(o=>/ия$/.test(o.nom)).slice(0,4),rest=pool.filter(o=>!/ия$/.test(o.nom)).slice(0,8);
  shT(ii.concat(rest)).forEach(o=>out.push(Object.assign({g:"frm"},BT_.frm(o)))) }
 shT(PRO).forEach(p=>out.push(Object.assign({g:"pro"},BT_.pro(p))));
 shT(PRO).forEach(p=>out.push(Object.assign({g:"pro"},BT_.pro(p))));
 addN("pw",12,i=>BT_.pw(PRO[i%7]));
 addN("lw",12,i=>BT_.lw(i));
 addN("rev",12,i=>BT_.rev(undefined,i%2));
 addN("ad",12,()=>BT_.ad());
 addN("ord",12,()=>BT_.ord());
 shT(PSTR).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 const prs=shuffle(PRO.slice());
 [()=>B.qw(),()=>B.ad(),()=>B.ob(false),()=>B.ob(true),()=>B.frm(),()=>B.frm(),()=>B.pro(prs[0]),()=>B.pro(prs[1]),()=>B.pro(prs[2]),()=>B.pw(prs[3]),()=>B.lw(),()=>B.lw(),()=>B.rev(undefined,0),()=>B.rev(undefined,1),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Сейчас я в Самарканде. Я часто думаю о семье. Мама работает в школе. Она думает обо мне. Папа часто читает о Москве. Бабушка мечтает об Италии. Дедушка рассказывает о фильме. Мы много говорим о семье.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 0, 1, 0, 1, 1
 tf("Нодира студентка.",0,Y("В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка»."));
 tf("Мама работает в школе.",0,Y("В тексте: «Мама работает в школе».","Matnda: «Мама работает в школе».","In the text: «Мама работает в школе»."));
 tf("Нодира сейчас в Москве.",1,Y("В тексте: «Сейчас я в Самарканде». О Москве читает папа.","Matnda: «Сейчас я в Самарканде». Moskva haqida dadasi oʻqiydi.","In the text: «Сейчас я в Самарканде». Dad reads about Moscow."));
 tf("Бабушка мечтает об Италии.",0,Y("В тексте: «Бабушка мечтает об Италии».","Matnda: «Бабушка мечтает об Италии».","In the text: «Бабушка мечтает об Италии»."));
 tf("Папа часто читает о Лондоне.",1,Y("В тексте: «Папа часто читает о Москве».","Matnda: «Папа часто читает о Москве».","In the text: «Папа часто читает о Москве»."));
 tf("Дедушка мечтает о фильме.",1,Y("В тексте: «Дедушка рассказывает о фильме».","Matnda: «Дедушка рассказывает о фильме».","In the text: «Дедушка рассказывает о фильме»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["О чём Нодира часто думает?"],["О школе.","О семье.","О Москве."],1,W("В тексте: «Я часто думаю о семье».","Matnda: «Я часто думаю о семье».","In the text: «Я часто думаю о семье»."));
 c(["Кто думает о Нодире?"],["Мама.","Папа.","Бабушка."],0,W("В тексте: «Она думает обо мне» (мама).","Matnda: «Она думает обо мне» (onasi).","In the text: «Она думает обо мне» (mum)."));
 c(["Где работает мама?"],["На почте.","В Москве.","В школе."],2,W("В тексте: «Мама работает в школе».","Matnda: «Мама работает в школе».","In the text: «Мама работает в школе»."));
 c(["О чём папа часто читает?"],["О Москве.","Об Италии.","О школе."],0,W("В тексте: «Папа часто читает о Москве».","Matnda: «Папа часто читает о Москве».","In the text: «Папа часто читает о Москве»."));
 c(["Кто мечтает об Италии?"],["Дедушка.","Бабушка.","Папа."],1,W("В тексте: «Бабушка мечтает об Италии».","Matnda: «Бабушка мечтает об Италии».","In the text: «Бабушка мечтает об Италии»."));
 c(["О чём рассказывает дедушка?"],["О фильме.","О книге.","О песне."],0,W("В тексте: «Дедушка рассказывает о фильме».","Matnda: «Дедушка рассказывает о фильме».","In the text: «Дедушка рассказывает о фильме»."));
 c(["Где сейчас Нодира?"],["В Москве.","В Италии.","В Самарканде."],2,W("В тексте: «Сейчас я в Самарканде».","Matnda: «Сейчас я в Самарканде».","In the text: «Сейчас я в Самарканде»."));
 c(["О ком думает мама?"],["О Москве.","О Нодире.","Об Италии."],1,W("В тексте: «Она думает обо мне» — мама думает о Нодире.","Matnda: «Она думает обо мне» — onasi Nodira haqida oʻylaydi.","In the text: «Она думает обо мне» — mum thinks about Nodira."));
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
 debug:{bank,buildTRKI,resolve,OBJ,SUBJ,VERB,PRO,LW,REV,PSTR,okFor}
};
});

/* Генераторы урока B1-4.4 «Приставки пере-, про-, об-, с-» (модуль B1-4 «Приставочные глаголы движения»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (пары глаголов, места, формы).
   Правило: в каждом задании ровно один верный ответ. Предлог и падеж задают ОДНУ приставку: через + В.п. — пере-; мимо + Р.п. — про-; вокруг + Р.п. — об-; с + Р.п. — с- (сойти). В выборе приставки «прошёл» не предлагается к «через» и «вокруг» (двойные ответы), «через» не берётся у про-. В выборе предлога слово стоит в падеже: В.п. — через; Р.п. — мимо, вокруг, с; Д.п. — по; слова с одинаковыми формами Р.п. и Д.п. (площади) в такие задания не берутся. Сходил — пешком, близко; съездил — на поезде, в другой город.
   Сцены — по базе героев: самаркандцы Нодира 21, Ахмад 22, Алишер 12 (только близкие места) ездят в Ташкент и Бухару; ташкентцы Кейт 24, Реза 34, Мария 23 — в Самарканд и Бухару; никто не «едет» в свой город; метро — не берётся; дети — только близкие места.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после ударной гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INP=IN("Вы'берите предло'г.","Predlogni tanlang.","Choose the preposition.");
const INF=IN("Вы'берите фо'рму. Смотри'те на предло'г.","Shaklni tanlang. Predlogga qarang.","Choose the form. Look at the preposition.");
const ING=IN("Вы'берите фо'рму. Смотри'те на слово «кто».","Shaklni tanlang. «Kim» soʻziga qarang.","Choose the form. Look at the word «who».");
const INA=IN("Вы'берите па'ру.","Juftni tanlang.","Choose the pair.");
const INQ=IN("Вы'берите отве'т. Смотри'те на вопро'с.","Javobni tanlang. Savolga qarang.","Choose the answer. Look at the question.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INX=IN("Вы'берите глаго'л. Смотри'те на слова' «пешко'м» и «на по'езде».","Feʼlni tanlang. «Пешко'м» va «на по'езде» soʻzlariga qarang.","Choose the verb. Look at the words «пешко'м» and «на по'езде».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// виды пути: THR — через + В.п.; MIM — мимо + Р.п.; VOK — вокруг + Р.п.; SOI — с + Р.п.
// формы прошедшего [м, ж, мн]: f — пешком, v — на транспорте; i — инфинитивы [НСВ, СВ]
/*M*/
const K={
 THR:{prep:"че'рез",cs:"B",f:["перешёл","перешла'","перешли'"],v:["перее'хал","перее'хала","перее'хали"],fi:["переходи'ть","перейти'"],vi:["переезжа'ть","перее'хать"],
  opt:["THR","VOK","SOI"],optv:["THR","VOK"],pfx:"пере-"},
 MIM:{prep:"ми'мо",cs:"R",f:["прошёл","прошла'","прошли'"],v:["прое'хал","прое'хала","прое'хали"],fi:["проходи'ть","пройти'"],vi:["проезжа'ть","прое'хать"],
  opt:["MIM","THR","VOK"],optv:["MIM","THR","VOK"],pfx:"про-"},
 VOK:{prep:"вокру'г",cs:"R",f:["обошёл","обошла'","обошли'"],v:["объе'хал","объе'хала","объе'хали"],fi:["обходи'ть","обойти'"],vi:["объезжа'ть","объе'хать"],
  opt:["VOK","THR","SOI"],optv:["VOK","THR"],pfx:"об-"},
 SOI:{prep:"с",cs:"R",f:["сошёл","сошла'","сошли'"],fi:["сходи'ть","сойти'"],
  opt:["SOI","MIM","THR"],pfx:"с-"}
};
// места: B — винительный, R — родительный; d — дательный (по …); к — какие виды пути возможны пешком; w — можно только этим (kid — ребёнку)
const PL=[
 {B:"доро'гу",R:"доро'ги",D:"доро'ге",k:["THR"],np:1,kid:1},
 {B:"у'лицу",R:"у'лицы",D:"у'лице",k:["THR"],kid:1},
 {B:"мост",R:"моста'",D:"мосту'",k:["THR"],kid:1},
 {B:"пло'щадь",R:"пло'щади",k:["THR","VOK"],np:1,kid:1},
 {B:"шко'лу",R:"шко'лы",k:["MIM","VOK"],kid:1},
 {B:"апте'ку",R:"апте'ки",k:["MIM"],kid:1},
 {B:"вокза'л",R:"вокза'ла",k:["MIM","VOK"]},
 {B:"магази'н",R:"магази'на",k:["MIM","VOK"],kid:1},
 {B:"фонта'н",R:"фонта'на",k:["MIM","VOK"],kid:1},
 {B:"по'чту",R:"по'чты",k:["MIM"],kid:1},
 {B:"о'зеро",R:"о'зера",k:["MIM","VOK"],kid:1},
 {B:"парк",R:"па'рка",D:"па'рку",k:["MIM","VOK"],kid:1}
];
const DPL=["па'рку","тротуа'ру","у'лице","мосту'","доро'ге"];
// транспорт: места для автобуса и водителя
const PLV=[
 {B:"мост",R:"моста'",k:["THR"]},{B:"ре'ку",R:"реки'",k:["THR"]},{B:"доро'гу",R:"доро'ги",k:["THR"]},
 {B:"вокза'л",R:"вокза'ла",k:["MIM"]},{B:"шко'лу",R:"шко'лы",k:["MIM"]},{B:"по'чту",R:"по'чты",k:["MIM"]},{B:"ры'нок",R:"ры'нка",k:["MIM"]},{B:"остано'вку",R:"остано'вки",k:["MIM"]},
 {B:"парк",R:"па'рка",k:["MIM","VOK"]},{B:"магази'н",R:"магази'на",k:["MIM"]},{B:"апте'ку",R:"апте'ки",k:["MIM"]},
 {B:"пло'щадь",R:"пло'щади",k:["VOK"],np:1},{B:"о'зеро",R:"о'зера",k:["VOK"]}
];
const SOBJ=[{B:"авто'бус",R:"авто'буса"},{B:"трамва'й",R:"трамва'я"},{B:"по'езд",R:"по'езда",adult:1}];
const SUBJ=[{n:"Ноди'ра",g:1,c:"s"},{n:"Ахма'д",g:0,c:"s"},{n:"Алише'р",g:0,c:"s",kid:1},{n:"Кейт",g:1,c:"t"},{n:"Ре'за",g:0,c:"t"},{n:"Мари'я",g:1,c:"t"},{n:"Друзья'",g:2,c:"x"},{n:"Мари'я и Кейт",g:2,c:"t"},{n:"Мы",g:2,c:"x"}];
const VEH=[{n:"Авто'бус",g:0},{n:"Трамва'й",g:0},{n:"Води'тель",g:0}];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const COMMON=["Друзья'","Мы","Авто'бус","Трамва'й","Води'тель"];
const nmOf=(su,pre)=>pre&&COMMON.indexOf(su.n)>=0?su.n.charAt(0).toLowerCase()+su.n.slice(1):su.n;
const PNAME={THR:["через","qarama-qarshi tomonga (через)","across"],MIM:["мимо","yonidan (мимо)","past"],VOK:["вокруг","atrofida (вокруг)","around"],SOI:["с","dan, tushish (с)","off, from"]};
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 // случайная сцена: {kind, veh, subj, form, obj, gap, ...}
 const scene=(kindReq,vehReq)=>{
  let kind,veh,su,pl,o,tries=0;
  do{
   kind=kindReq||pk(["THR","MIM","VOK","SOI","THR","MIM","VOK"]);
   veh=vehReq!==undefined?vehReq:(kind!=="SOI"&&pk([0,0,0,1]));
   if(kind==="SOI"){veh=0;}
   if(veh){
    su=pk(VEH);const c=PLV.filter(p=>p.k.indexOf(kind)>=0);if(!c.length)continue;pl=pk(c);o=pl;
   }else{
    if(kind==="SOI"){const sx=pk(SUBJ);if(sx.kid&&false)continue;su=sx;const so=pk(SOBJ.filter(x=>!(su.kid&&x.adult)));o=so;pl=so}
    else{su=pk(SUBJ);const c=PL.filter(p=>p.k.indexOf(kind)>=0&&(!su.kid||p.kid));if(!c.length)continue;pl=pk(c);o=pl}
   }
   break;
  }while(++tries<300);
  const F=veh?K[kind].v:K[kind].f;const form=F[su.g];
  const obj=K[kind].cs==="B"?o.B:o.R;
  const pre=pk([0,0,1]);const pfx=pre?pk(["Вчера' ","Сего'дня "]):"";
  const nm=nmOf(su,pre);
  const build=(w,p)=>`${pfx}${nm} ${w} ${p===undefined?K[kind].prep:p} ${obj}.`.replace(/^(.)/,c=>c.toUpperCase());
  return {kind,veh,su,pl,form,F,obj,gap:build("…"),full:build(form),build,pfx,pre};
 };
 const B={};
 // --- выбор формы по предлогу (приставка)
 B.pre=()=>{const s=scene();const kinds=s.veh?K[s.kind].optv:K[s.kind].opt;
  const forms=kinds.map(k=>(s.veh?K[k].v:K[k].f)[s.su.g]);
  const m=mk(forms,s.form);
  return {t:"choice",q:[INF,s.gap],o:m.o,a:m.a,why:Y(`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`,`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`,`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`)};
 };
 // --- выбор предлога по падежу слова
 B.prep=()=>{
  if(pk([0,0,0,1])){ // по + Д.п.
   const veh=pk([0,0,1]);const su=veh?pk(VEH):pk(SUBJ);
   const d=veh?pk(["мосту'","доро'ге","у'лице"]):pk(DPL);
   const F=veh?K.MIM.v:K.MIM.f;const form=F[su.g];
   const m=mk(["по","ми'мо","че'рез"],"по");
   return {t:"choice",q:[INP,`${su.n} ${form} … ${d}.`],o:m.o,a:m.a,why:Y(`«${d}» — дательный (чему?): по ${d}.`,`«${d}» — joʻnalish kelishigi (чему?): по ${d}.`,`«${d}» is dative (чему?): по ${d}.`)};
  }
  const s=scene();const prep=K[s.kind].prep;
  const pool={THR:["че'рез","ми'мо","вокру'г"],MIM:["ми'мо","че'рез","по"],VOK:["вокру'г","че'рез","по"],SOI:["с","по","че'рез"]}[s.kind];
  if(s.pl.np&&(s.kind==="MIM"||s.kind==="VOK"))return B.prep();
  const m=mk(pool,prep);
  const cs={B:["винительный (что?)","tushum kelishigi (что?)","accusative (что?)"],R:["родительный (чего?)","qaratqich kelishigi (чего?)","genitive (чего?)"]}[K[s.kind].cs];
  return {t:"choice",q:[INP,s.build(s.form,"…")],o:m.o,a:m.a,why:Y(`«${s.obj}» — ${cs[0]}: ${prep} ${s.obj}.`,`«${s.obj}» — ${cs[1]}: ${prep} ${s.obj}.`,`«${s.obj}» is ${cs[2]}: ${prep} ${s.obj}.`)};
 };
 // --- род: -л, -ла, -ли
 B.gen=()=>{const s=scene();const F=s.F;const m=mk([F[0],F[1],F[2]],F[s.su.g]);
  const sg=["erkak: «-л»","ayol: «-ла»","koʻplik: «-ли»"][s.su.g],en=["masculine: «-л»","feminine: «-ла»","plural: «-ли»"][s.su.g],ru=["м. р.: «-л»","ж. р.: «-ла»","мн. ч.: «-ли»"][s.su.g];
  return {t:"choice",q:[ING,s.gap],o:m.o,a:m.a,why:Y(`${s.su.n}: ${ru} — ${F[s.su.g]}.`,`${s.su.n}: ${sg} — ${F[s.su.g]}.`,`${s.su.n}: ${en} — ${F[s.su.g]}.`)};
 };
 // --- пара НСВ — СВ и наоборот
 const PK=["THR","MIM","VOK","SOI"];
 const allI=()=>{const r=[];PK.forEach(k=>{r.push({n:K[k].fi[0],s:K[k].fi[1],k});if(K[k].vi)r.push({n:K[k].vi[0],s:K[k].vi[1],k:k+"v"})});return r};
 B.pair=(rev)=>{const L=allI();const x=pk(L);const others=sh(L.filter(y=>y!==x)).slice(0,2);
  const src=rev?x.s:x.n,right=rev?x.n:x.s;
  const mkO=y=>rev?y.n:y.s;
  const m=mk([right,...others.map(mkO)],right);
  const lab=x.k==="SOI"&&!rev?`${src} (с авто'буса)`:src;
  return {t:"choice",q:[INA,`${lab} → … ${rev?"(что де'лать?)":"(что сде'лать?)"}`],o:m.o,a:m.a,why:Y(`${x.n} — ${x.s}: готовая па'ра.`,`${x.n} — ${x.s}: tayyor juft.`,`${x.n} — ${x.s}: a ready pair.`)};
 };
 // --- вопрос и ответ
 B.qa=()=>{const s=scene();
  const sn=nmOf(s.su,1);
  const qw={THR:"Че'рез что",MIM:"Ми'мо чего'",VOK:"Вокру'г чего'",SOI:"Отку'да"}[s.kind];
  const q=`— ${qw} ${sn} ${s.form}?`;
  let opts;
  if(s.kind==="SOI"){opts=[`С ${s.pl.R}.`,`Че'рез ${s.pl.B}.`,`Ми'мо ${s.pl.R}.`]}
  else if(s.kind==="THR"){opts=[`Че'рез ${s.pl.B}.`,`Ми'мо ${s.pl.R}.`,`Вокру'г ${s.pl.R}.`]}
  else if(s.kind==="MIM"){opts=[`Ми'мо ${s.pl.R}.`,`Че'рез ${s.pl.B}.`,`Вокру'г ${s.pl.R}.`]}
  else{opts=[`Вокру'г ${s.pl.R}.`,`Ми'мо ${s.pl.R}.`,`Че'рез ${s.pl.B}.`]}
  const right=opts[0];const m=mk(opts,right);
  return {t:"choice",q:[INQ,q],o:m.o,a:m.a,why:Y(`Вопро'с «${qw}?» — отве'т: ${right}`,`Savol «${qw}?» — javob: ${right}`,`The question «${qw}?» — the answer: ${right}`)};
 };
 // --- какое предложение верное
 B.sent=()=>{const s=scene();const kinds=s.veh?K[s.kind].optv:K[s.kind].opt;
  const others=kinds.filter(k=>k!==s.kind);const wk=pk(others);const wrong=(s.veh?K[wk].v:K[wk].f)[s.su.g];
  const m=mk([s.full,s.build(wrong)],s.full);
  return {t:"choice",q:INS,o:m.o,a:m.a,why:Y(`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`,`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`,`«${K[s.kind].prep}» — ${K[s.kind].pfx}: ${s.form}.`)};
 };
 // --- сходил или съездил
 const NEAR=[["в магази'н"],["в апте'ку"],["на по'чту"],["на ры'нок"]];
 B.sx=()=>{let su;do{su=pk(SUBJ)}while(false);
  const far=su.kid?0:pk([0,1]);
  let place,cue;
  if(far){const cities=su.c==="s"?["в Ташке'нт","в Бухару'"]:su.c==="t"?["в Самарка'нд","в Бухару'"]:["в Бухару'"];place=pk(cities);cue="на по'езде"}
  else{place=pk(NEAR)[0];cue="пешко'м"}
  const F=far?[["съе'здил","съе'здила","съе'здили"]][0]:["сходи'л","сходи'ла","сходи'ли"];const O=far?["сходи'л","сходи'ла","сходи'ли"]:["съе'здил","съе'здила","съе'здили"];
  const pre=pk([0,1]);const pfx=pre?pk(["Вчера' ","Сего'дня "]):"";
  const stem=`${pfx}${nmOf(su,pre)} … ${place} ${cue}.`.replace(/^(.)/,c=>c.toUpperCase());
  const m=mk([F[su.g],O[su.g]],F[su.g]);
  return {t:"choice",q:[INX,stem],o:m.o,a:m.a,why:far?Y(`«На по'езде», ${place}: далеко' — ${F[su.g]}.`,`«На по'езде», ${place}: uzoq — ${F[su.g]}.`,`«На по'езде», ${place}: far — ${F[su.g]}.`):Y(`«Пешко'м», ${place}: бли'зко — ${F[su.g]}.`,`«Пешко'м», ${place}: yaqin — ${F[su.g]}.`,`«Пешко'м», ${place}: near — ${F[su.g]}.`)};
 };
 // --- порядок слов (основные порядки принимаются)
 const OR=[
  [["Нодира","перешла","через","мост"],["Нодира перешла через мост"]],
  [["Ахмад","прошёл","мимо","школы"],["Ахмад прошёл мимо школы"]],
  [["Друзья","обошли","вокруг","озера"],["Друзья обошли вокруг озера"]],
  [["Кейт","сошла","с","автобуса"],["Кейт сошла с автобуса"]],
  [["Автобус","проехал","мимо","вокзала"],["Автобус проехал мимо вокзала"]],
  [["Реза","перешёл","через","дорогу"],["Реза перешёл через дорогу"]],
  [["Алишер","сходил","в","магазин"],["Алишер сходил в магазин"]],
  [["Нодира","съездила","в","Бухару"],["Нодира съездила в Бухару"]],
  [["Мария","обошла","вокруг","фонтана"],["Мария обошла вокруг фонтана"]],
  [["Водитель","объехал","вокруг","площади"],["Водитель объехал вокруг площади"]],
  [["Мы","прошли","по","па'рку"],["Мы прошли по па'рку"]],
  [["Автобус","переехал","через","мост"],["Автобус переехал через мост"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глаго'л + предло'г + сло'во. Предло'г и сло'во стоя'т вме'сте.","Kim? + feʼl + predlog + soʻz. Predlog va soʻz yonma-yon turadi.","Who? + a verb + a preposition + a word. The preposition and its word stand together.")};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I(A("Где ударение?")+" — Urgʻu qayerda?",A("Где ударение?")+" — Where is the stress?",A("Где ударение?")),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов и без двух допустимых ударений (односложные и слова с «ё» не берутся)
const STRS=["переходи'ть","проходи'ть","обходи'ть","переезжа'ть","проезжа'ть","объезжа'ть","сходи'ть","перее'хать","прое'хать","объе'хать","съе'здить","светофо'р","перехо'д","о'зеро","фонта'н","тротуа'р","перейти'","пройти'","обойти'","сойти'"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(441);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pre","Приставка по предлогу","Predlog boʻyicha qoʻshimcha","Prefix by the preposition"],["prep","Предлог по падежу","Kelishik boʻyicha predlog","Preposition by the case"],["gen","Род: -л, -ла, -ли","Jins: -л, -ла, -ли","Gender: -л, -ла, -ли"],["pair","Пары: что делать? — что сделать?","Juftlar: что делать? — что сделать?","Pairs: что делать? — что сделать?"],["pair2","Пары наоборот","Teskari juftlar","Pairs the other way"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["sent","Верное предложение","Toʻgʻri gap","The correct sentence"],["sx","Сходил или съездил?","Сходил yoki съездил?","Сходил or съездил?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let k=1;k<m.length;k++)m[k]=E.stressify(m[k])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter(w=>w[4]===0);   // «повторите» в задания «слова и перевод» не берутся
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const qw=w=>ac(w[0]).replace(/\?$/,"");
const cls=w=>w[0].indexOf(":")>=0?"v":E.isCore(w)?"n":"o";
const near=(w)=>{const same=TRW.filter(v=>v!==w&&tg(v)!==tg(w)&&cls(v)===cls(w));return same.length>=2?same:TRW.filter(v=>v!==w&&tg(v)!==tg(w))};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(g==="sent"&&o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,11).forEach(w=>{const others=shT(near(w)).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pre",22,()=>BT_.pre());
 addN("prep",20,()=>BT_.prep());
 addN("gen",12,()=>BT_.gen());
 addN("pair",12,()=>BT_.pair(false));
 addN("pair2",12,()=>BT_.pair(true));
 addN("qa",14,()=>BT_.qa());
 addN("sent",12,()=>BT_.sent());
 addN("sx",14,()=>BT_.sx());
 addN("ord",10,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(near(w),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.pre(),()=>B.pre(),()=>B.prep(),()=>B.prep(),()=>B.prep(),()=>B.gen(),()=>B.gen(),()=>B.pair(false),()=>B.pair(true),()=>B.qa(),()=>B.qa(),()=>B.sent(),()=>B.sx(),()=>B.sx(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Кейт работает в Ташкенте.",0,"В те'ксте: «Она работает в Ташкенте».","Matnda: «Она работает в Ташкенте».","In the text: «Она работает в Ташкенте».");
 tf("Каждый день Кейт ездит на работу на автобусе.",1,"В те'ксте: «Каждый день она ходит на работу пешком».","Matnda: «Каждый день она ходит на работу пешком».","In the text: «Каждый день она ходит на работу пешком».");
 tf("Кейт проходит мимо аптеки.",0,"В те'ксте: «Потом она проходит мимо аптеки и идёт по па'рку».","Matnda: «Потом она проходит мимо аптеки и идёт по па'рку».","In the text: «Потом она проходит мимо аптеки и идёт по па'рку».");
 tf("В па'рке Кейт обходит вокруг фонтана.",1,"В те'ксте: «Кейт обходит вокруг озера».","Matnda: «Кейт обходит вокруг озера».","In the text: «Кейт обходит вокруг озера».");
 tf("Вчера Кейт поехала домой на трамвае.",1,"В те'ксте: «Вчера после работы она поехала домой на автобусе».","Matnda: «Вчера после работы она поехала домой на автобусе».","In the text: «Вчера после работы она поехала домой на автобусе».");
 tf("Вчера Кейт сходила в магазин.",0,"В те'ксте: «Потом она сходила в магазин и купила воду».","Matnda: «Потом она сходила в магазин и купила воду».","In the text: «Потом она сходила в магазин и купила воду».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где работает Кейт?",["В Самарканде.","В Ташкенте.","В Бухаре."],1,"В те'ксте: «Она работает в Ташкенте».","Matnda: «Она работает в Ташкенте».","In the text: «Она работает в Ташкенте».");
 c("Как Кейт ходит на работу каждый день?",["На автобусе.","Пешком.","На машине."],1,"В те'ксте: «Каждый день она ходит на работу пешком».","Matnda: «Каждый день она ходит на работу пешком».","In the text: «Каждый день она ходит на работу пешком».");
 c("Что есть там, где Кейт переходит через дорогу?",["Светофор.","Мост.","Озеро."],0,"В те'ксте: «Сначала она переходит через дорогу: там есть светофор».","Matnda: «Сначала она переходит через дорогу: там есть светофор».","In the text: «Сначала она переходит через дорогу: там есть светофор».");
 c("Мимо чего проходит Кейт?",["Мимо школы.","Мимо аптеки.","Мимо магазина."],1,"В те'ксте: «Потом она проходит мимо аптеки и идёт по па'рку».","Matnda: «Потом она проходит мимо аптеки и идёт по па'рку».","In the text: «Потом она проходит мимо аптеки и идёт по па'рку».");
 c("Что есть в па'рке?",["Школа и магазин.","Мост и аптека.","Озеро и фонтан."],2,"В те'ксте: «В па'рке есть озеро и фонтан».","Matnda: «В па'рке есть озеро и фонтан».","In the text: «В па'рке есть озеро и фонтан».");
 c("Вокруг чего обходит Кейт?",["Вокруг па'рка.","Вокруг озера.","Вокруг школы."],1,"В те'ксте: «Кейт обходит вокруг озера».","Matnda: «Кейт обходит вокруг озера».","In the text: «Кейт обходит вокруг озера».");
 c("Где Кейт сошла с автобуса?",["У магазина.","Около па'рка.","Около школы."],1,"В те'ксте: «Она сошла с автобуса около па'рка».","Matnda: «Она сошла с автобуса около па'рка».","In the text: «Она сошла с автобуса около па'рка».");
 c("Что Кейт купила в магазине?",["Хлеб.","Чай.","Воду."],2,"В те'ксте: «Потом она сходила в магазин и купила воду».","Matnda: «Потом она сходила в магазин и купила воду».","In the text: «Потом она сходила в магазин и купила воду».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${qw(q.w)}» nimani anglatadi?`,`What does «${qw(q.w)}» mean?`,A("Что значит")+` «${qw(q.w)}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${qw(q.tw)}» nimani anglatadi?`,`What does «${qw(q.tw)}» mean?`,A("Что значит")+` «${qw(q.tw)}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,K,PL,PLV,STRS}
};
});

/* Генераторы урока A2-9.6 «Пришёл — ушёл, вошёл — вышел» (модуль A2-9 «Идти и ехать»): тренажёр (6 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Направление задаёт сигнал «здесь / не здесь» (при- или у-), способ — «пешком» (-шёл-) или «на поезде» (-ехал-); в-/вы- — предлог «в + что?» или «из + чего?»; вид — сигнал «каждый день» (повторение) или «наконец / вдруг» (результат).
   Варианты — настоящие формы тех же шести глаголов в нужном роде и числе, а не неслова; пары вроде «пришёл / вошёл в школу» и «ушёл / вышел из дома» в задания не берутся (оба допустимы). Сигнал «уже» для вида не берётся: «уже приходил» тоже верно.
   Не берутся: приставки по-, пере-, про-, за-; настоящее и будущее время глаголов с приставками; изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира, Алишер, Ахмад, Кейт, Реза, Анна; безымянные пассажиры; новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INDR=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вста'вьте сло'во в ну'жной фо'рме. В ско'бках — сло'во «что де'лать?» и'ли «что сде'лать?».","Soʻzni kerakli shaklda yozing. Qavsda — «что делать?» yoki «что сделать?» soʻzi.","Type the word in the right form. In brackets — the word «что делать?» or «что сделать?».");
/* ---------- данные ---------- */
// шесть глаголов: n — несовершенный вид (что делать?), s — совершенный вид (что сделать?); m / f / p — он / она / они; inf — инфинитивы
const V={
 PR:{inf:["приходи'ть","прийти'"],n:{m:"приходи'л",f:"приходи'ла",p:"приходи'ли"},s:{m:"пришёл",f:"пришла'",p:"пришли'"}},
 UX:{inf:["уходи'ть","уйти'"],n:{m:"уходи'л",f:"уходи'ла",p:"уходи'ли"},s:{m:"ушёл",f:"ушла'",p:"ушли'"}},
 VH:{inf:["входи'ть","войти'"],n:{m:"входи'л",f:"входи'ла",p:"входи'ли"},s:{m:"вошёл",f:"вошла'",p:"вошли'"}},
 VY:{inf:["выходи'ть","вы'йти"],n:{m:"выходи'л",f:"выходи'ла",p:"выходи'ли"},s:{m:"вы'шел",f:"вы'шла",p:"вы'шли"}},
 PE:{inf:["приезжа'ть","прие'хать"],n:{m:"приезжа'л",f:"приезжа'ла",p:"приезжа'ли"},s:{m:"прие'хал",f:"прие'хала",p:"прие'хали"}},
 UE:{inf:["уезжа'ть","уе'хать"],n:{m:"уезжа'л",f:"уезжа'ла",p:"уезжа'ли"},s:{m:"уе'хал",f:"уе'хала",p:"уе'хали"}}
};
// подлежащие: n — слово, lc — в середине предложения, g — m/f/p, p — местоимение; foot — может идти пешком, tr — может ехать, aw — может быть «не здесь»
const TP="на по'езде",TB="на авто'бусе",TX="на такси'",TM="на метро'";
const SB={
 Алишер:{n:"Алише'р",lc:"Алише'р",g:"m",p:"Он",foot:1,trs:[TB],aw:1},
 Ахмад:{n:"Ахма'д",lc:"Ахма'д",g:"m",p:"Он",foot:1,trs:[TP,TB,TX],aw:1},
 Реза:{n:"Ре'за",lc:"Ре'за",g:"m",p:"Он",foot:1,trs:[TP,TB,TX,TM],aw:1},
 Нодира:{n:"Ноди'ра",lc:"Ноди'ра",g:"f",p:"Она'",foot:1,trs:[TP,TB,TX],aw:1},
 Кейт:{n:"Кейт",lc:"Кейт",g:"f",p:"Она'",foot:1,trs:[TP,TB,TX,TM],aw:1},
 Анна:{n:"А'нна",lc:"А'нна",g:"f",p:"Она'",foot:1,trs:[],aw:1},
 Пассажиры:{n:"Пассажи'ры",lc:"пассажи'ры",g:"p",p:"Они'",foot:0,trs:[TP,TB],aw:1},
 Мы:{n:"Мы",lc:"мы",g:"p",p:"Мы",foot:1,trs:[TP,TB,TX],aw:0}
};
const SBL=Object.keys(SB).map(k=>SB[k]);
// «здесь / не здесь» + «пешком / на транспорте» → один глагол
const DRK={"1-1":"PR","1-0":"PE","0-1":"UX","0-0":"UE"};   // ключ: здесь-пешком
// места для в-/вы-: подлежащие — у кого есть смысл
const PL=[
 {i:"в ко'мнату",o:"из ко'мнаты",S:["Алишер","Ахмад","Реза","Нодира","Кейт","Анна"]},
 {i:"в авто'бус",o:"из авто'буса",S:["Алишер","Ахмад","Реза","Нодира","Кейт","Анна","Пассажиры","Мы"]},
 {i:"в по'езд",o:"из по'езда",S:["Ахмад","Реза","Нодира","Кейт","Пассажиры","Мы"]},
 {i:"в класс",o:"из кла'сса",S:["Алишер","Анна","Мы"]}
];
// вид: k — глагол, S — подлежащие, ns — рамки «повторение» (НСВ), sv — рамки «результат» (СВ); {S} — подлежащее, … — место глагола
const AF=[
 {k:"PR",S:["Алишер","Анна"],ns:["Ка'ждый день {S} … из шко'лы в три часа'.","Всегда' {S} … из шко'лы пешко'м."],sv:["Наконе'ц {S} … из шко'лы."]},
 {k:"PR",S:["Нодира","Ахмад","Кейт"],ns:["Обы'чно {S} … домо'й пешко'м.","Ка'ждый день {S} … домо'й в пять часо'в."],sv:["Вдруг {S} … домо'й.","Наконе'ц {S} … домо'й."]},
 {k:"UX",S:["Нодира","Ахмад"],ns:["Ка'ждый день {S} … в университе'т в во'семь часо'в.","Обы'чно {S} … в университе'т пешко'м."],sv:["Наконе'ц {S} … в университе'т."]},
 {k:"UX",S:["Алишер","Анна"],ns:["По суббо'там {S} … из до'ма в де'вять часо'в.","Ка'ждый день {S} … в шко'лу в во'семь часо'в."],sv:["Наконе'ц {S} … в шко'лу."]},
 {k:"PE",S:["Кейт","Реза"],ns:["Ча'сто {S} … в Самарка'нд на по'езде.","Ка'ждый ме'сяц {S} … в Самарка'нд на по'езде."],sv:["Наконе'ц {S} … в Самарка'нд на по'езде."]},
 {k:"PE",S:["Ахмад","Нодира"],ns:["Ка'ждый ме'сяц {S} … из Ташке'нта на по'езде."],sv:["Наконе'ц {S} … из Ташке'нта на по'езде."]},
 {k:"UE",S:["Ахмад","Нодира"],ns:["Ча'сто {S} … в Ташке'нт на по'езде.","Ка'ждый ме'сяц {S} … в Ташке'нт."],sv:["Наконе'ц {S} … в Ташке'нт."]},
 {k:"UE",S:["Кейт","Реза"],ns:["Ча'сто {S} … в Самарка'нд на по'езде.","Ка'ждый ме'сяц {S} … в Самарка'нд."],sv:["Наконе'ц {S} … в Самарка'нд."]},
 {k:"UE",S:["Пассажиры"],ns:["Ка'ждый ве'чер {S} … на по'езде."],sv:["Наконе'ц {S} … на по'езде."]},
 {k:"VH",S:["Алишер","Анна"],ns:["Ка'ждый день {S} … в класс в де'вять часо'в."],sv:["Вдруг {S} … в класс."]},
 {k:"VH",S:["Пассажиры","Мы"],ns:["Ка'ждый день {S} … в авто'бус на э'той остано'вке."],sv:["Наконе'ц {S} … в авто'бус."]},
 {k:"VY",S:["Пассажиры","Мы"],ns:["Всегда' {S} … из авто'буса на э'той остано'вке."],sv:["Наконе'ц {S} … из авто'буса."]},
 {k:"VY",S:["Нодира","Ахмад","Алишер"],ns:["Ка'ждый день {S} … из ко'мнаты в семь часо'в."],sv:["Вдруг {S} … из ко'мнаты."]}
];
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["приходи'ть","уходи'ть","входи'ть","выходи'ть","приезжа'ть","прие'хать","уезжа'ть","уе'хать","вы'йти","прийти'","уйти'","войти'","вы'ход","пассажи'р","вокза'л","по'езд","авто'бус","ко'мната","пришла'","ушла'","вошла'","вы'шла","прие'хал","уе'хали"];
// группы слов для «слов и перевода»: слова одной группы вместе в варианты не берутся (значения близки)
const GRP=[[0,1,8,9],[2,3,10,11],[4,5],[6,7],[12],[13]];
const grp=i=>{for(let g=0;g<GRP.length;g++)if(GRP[g].includes(i))return g;return 100+i};
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- пришёл или ушёл? приехал или уехал? (здесь / не здесь, пешком / на транспорте)
 B.dr=()=>{
  const here=pk([0,1])===0?1:0;const foot=pk([0,1])===0?0:1; // foot=1: пешком
  const S=pk(SBL.filter(s=>(foot?s.foot:s.trs.length)&&(here||s.aw)));
  const cue=foot?"пешко'м":pk(S.trs);
  const key=DRK[here+"-"+foot];const right=V[key].s[S.g];
  const m=mk(["PR","UX","PE","UE"].map(k=>V[k].s[S.g]),right);
  const txt=`${S.n} уже' ${here?"":"не "}здесь. ${S.p} … ${cue}.`;
  const why=Y(`«${here?"здесь":"не здесь"}» — ${here?"при-":"у-"}; «${cue}» — ${foot?"идти' (-шёл-, -шла-)":"е'хать (-е'хал-)"}: ${right}.`,
   `«${here?"здесь":"не здесь"}» — ${here?"при- (keldi)":"у- (ketdi)"}; «${cue}» — ${foot?"piyoda (-шёл-)":"transportda (-е'хал-)"}: ${right}.`,
   `«${here?"здесь":"не здесь"}» — ${here?"при- (came)":"у- (left)"}; «${cue}» — ${foot?"on foot (-шёл-)":"by transport (-е'хал-)"}: ${right}.`);
  return {t:"choice",q:[INDR,txt],o:m.o,a:m.a,why};
 };
 // --- вошёл или вышел? (в + что? / из + чего?)
 B.io=()=>{
  const pl=pk(PL);const sn=pk(pl.S);const S=SB[sn];const inn=pk([0,1])===0;
  const right=V[inn?"VH":"VY"].s[S.g];
  const m=mk(["VH","VY","PE","UE"].map(k=>V[k].s[S.g]),right);
  const txt=`${S.n} … ${inn?pl.i:pl.o}.`;
  const why=Y(`«${inn?"в + что?":"из + чего?"}» — ${inn?"в- (в комнату)":"вы- (из комнаты)"}: ${right} ${inn?pl.i:pl.o}.`,
   `«${inn?"в + что?":"из + чего?"}» — ${inn?"в- (в комнату — xonaga)":"вы- (из комнаты — xonadan)"}: ${right} ${inn?pl.i:pl.o}.`,
   `«${inn?"в + что?":"из + чего?"}» — ${inn?"в- (в комнату — into the room)":"вы- (из комнаты — out of the room)"}: ${right} ${inn?pl.i:pl.o}.`);
  return {t:"choice",q:[INDR,txt],o:m.o,a:m.a,why};
 };
 // --- вид: повторение (каждый день) или результат (наконец, вдруг)
 const asPick=()=>{
  const f=pk(AF);const sn=pk(f.S);const S=SB[sn];const rep=pk([0,1])===0;
  const frame=pk(rep?f.ns:f.sv);const cueM=frame.match(/^[^{…]*?(?=\s*\{S\})/);const cue=(cueM?cueM[0]:"").trim();
  const nf=V[f.k].n[S.g],sf=V[f.k].s[S.g];
  return {f,S,rep,frame,cue,nf,sf};
 };
 B.as=()=>{
  const x=asPick();
  const txt=x.frame.replace("{S}",x.S.lc);
  const right=x.rep?x.nf:x.sf;const m=mk([x.nf,x.sf],right);
  const why=x.rep
   ?Y(`«${A(x.cue)}» — повторение, поэтому «${right}» (что де'лать?).`,`«${A(x.cue)}» — takrorlanish, shuning uchun «${right}» (nima qilmoq?).`,`«${A(x.cue)}» shows repetition, so «${right}» (what to do?).`)
   :Y(`«${A(x.cue)}» — результат, поэтому «${right}» (что сде'лать?).`,`«${A(x.cue)}» — natija, shuning uchun «${right}» (nima qilib chiqmoq?).`,`«${A(x.cue)}» shows a result, so «${right}» (what to get done?).`);
  return {t:"choice",q:[INDR,txt],o:m.o,a:m.a,why};
 };
 // --- вставь форму (ввод): глагол в скобках, форма — по роду и числу, вид — по сигналу
 B.vf=()=>{
  const kind=pk([0,1,2]);
  if(kind===0){const x=asPick();const inf=V[x.f.k].inf[x.rep?0:1];const right=x.rep?x.nf:x.sf;
   const txt=x.frame.replace("{S}",x.S.lc).replace("…",`(${inf})`);
   return {t:"type",q:[INV,txt],a:[right],why:Y(`«${A(x.cue)}» — ${x.rep?"повторение":"результат"}: ${right}.`,`«${A(x.cue)}» — ${x.rep?"takrorlanish":"natija"}: ${right}.`,`«${A(x.cue)}» — ${x.rep?"repetition":"a result"}: ${right}.`)};}
  if(kind===1){const here=pk([0,1])===0?1:0;const foot=pk([0,1])===0?0:1;
   const S=pk(SBL.filter(s=>(foot?s.foot:s.trs.length)&&(here||s.aw)));const cue=foot?"пешко'м":pk(S.trs);const key=DRK[here+"-"+foot];const right=V[key].s[S.g];
   const txt=`${S.n} уже' ${here?"":"не "}здесь. ${S.p} (${V[key].inf[1]}) ${cue}.`;
   return {t:"type",q:[INV,txt],a:[right],why:Y(`${S.n} — ${S.g==="m"?"он":S.g==="f"?"она":"они"}: ${right}.`,`${S.n} — ${S.g==="m"?"u (он)":S.g==="f"?"u (она)":"ular (они)"}: ${right}.`,`${S.n} — ${S.g==="m"?"he (он)":S.g==="f"?"she (она)":"they (они)"}: ${right}.`)};}
  const pl=pk(PL);const sn=pk(pl.S);const S=SB[sn];const inn=pk([0,1])===0;const key=inn?"VH":"VY";const right=V[key].s[S.g];
  return {t:"type",q:[INV,`${S.n} (${V[key].inf[1]}) ${inn?pl.i:pl.o}.`],a:[right],why:Y(`«${inn?"в + что?":"из + чего?"}»: ${right}.`,`«${inn?"в + что?":"из + чего?"}»: ${right}.`,`«${inn?"в + что?":"из + чего?"}»: ${right}.`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(396);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["dr","Пришёл и'ли ушёл?","Пришёл yoki ушёл?","Пришёл or ушёл?"],["io","Вошёл и'ли вы'шел?","Вошёл yoki вы'шел?","Вошёл or вы'шел?"],["as","Ка'ждый день — наконе'ц","Ка'ждый день — наконе'ц","Ка'ждый день — наконе'ц"],["vf","Вста'вьте сло'во","Soʻzni yozing","Type the word"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS.filter((w,i)=>i<14);   // новые слова урока (14) — для «слов и перевода»
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const widx=w=>WORDS.indexOf(w);
const trOthers=(w,sh2)=>{const r=[];const used=[tg(w)];sh2(TRW.filter(v=>v!==w&&grp(widx(v))!==grp(widx(w)))).forEach(v=>{if(r.length<2&&!used.includes(tg(v))){used.push(tg(v));r.push(v)}});return r};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,14).forEach(w=>{const others=trOthers(w,shT);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("dr",14,()=>BT_.dr());
 addN("io",14,()=>BT_.io());
 addN("as",14,()=>BT_.as());
 addN("vf",14,()=>BT_.vf());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=trOthers(w,shS);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.dr(),()=>B.dr(),()=>B.dr(),()=>B.dr(),()=>B.io(),()=>B.io(),()=>B.io(),()=>B.as(),()=>B.as(),()=>B.as(),()=>B.as(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира на вокзале.",0,"В тексте: «Я на вокзале в Самарканде».","Matnda: «Я на вокзале в Самарканде».","In the text: «Я на вокзале в Самарканде».");
 tf("Ахмад приехал на автобусе.",1,"В тексте: «Поезд пришёл в девять часов. Пассажиры вышли из поезда. Ахмад тоже вышел».","Matnda: «Поезд пришёл в девять часов. Пассажиры вышли из поезда. Ахмад тоже вышел».","In the text: «Поезд пришёл в девять часов. Пассажиры вышли из поезда. Ахмад тоже вышел».");
 tf("Поезд пришёл в десять часов.",1,"В тексте: «Поезд пришёл в девять часов».","Matnda: «Поезд пришёл в девять часов».","In the text: «Поезд пришёл в девять часов».");
 tf("Пассажиры вышли из поезда.",0,"В тексте: «Пассажиры вышли из поезда».","Matnda: «Пассажиры вышли из поезда».","In the text: «Пассажиры вышли из поезда».");
 tf("Нодира едет домой.",1,"В тексте: «а я еду в университет».","Matnda: «а я еду в университет».","In the text: «а я еду в университет».");
 tf("Ахмад уже здесь.",0,"В тексте: «Он уже здесь!»","Matnda: «Он уже здесь!»","In the text: «Он уже здесь!»");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Откуда приехал Ахмад?",["Из Ташкента.","Из Самарканда.","Из университета."],0,"В тексте: «Сегодня он приехал из Ташкента».","Matnda: «Сегодня он приехал из Ташкента».","In the text: «Сегодня он приехал из Ташкента».");
 c("Когда пришёл поезд?",["В восемь часов.","В девять часов.","В десять часов."],1,"В тексте: «Поезд пришёл в девять часов».","Matnda: «Поезд пришёл в девять часов».","In the text: «Поезд пришёл в девять часов».");
 c("Откуда вышли пассажиры?",["Из автобуса.","Из комнаты.","Из поезда."],2,"В тексте: «Пассажиры вышли из поезда».","Matnda: «Пассажиры вышли из поезда».","In the text: «Пассажиры вышли из поезда».");
 c("Куда вошли Нодира и Ахмад?",["В автобус.","В поезд.","В университет."],0,"В тексте: «Мы вошли в автобус».","Matnda: «Мы вошли в автобус».","In the text: «Мы вошли в автобус».");
 c("Что любит Ахмад?",["Читать.","Путешествовать.","Рисовать."],1,"В тексте: «Ахмад любит путешествовать».","Matnda: «Ахмад любит путешествовать».","In the text: «Ахмад любит путешествовать».");
 c("Куда едет Нодира?",["Домой.","В Ташкент.","В университет."],2,"В тексте: «а я еду в университет».","Matnda: «а я еду в университет».","In the text: «а я еду в университет».");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Пятница."],0,"В тексте: «Сегодня суббота».","Matnda: «Сегодня суббота».","In the text: «Сегодня суббота».");
 c("Как Ахмад уезжал в Ташкент?",["На автобусе.","На такси.","На поезде."],2,"В тексте: «Каждый месяц он уезжал в Ташкент на поезде».","Matnda: «Каждый месяц он уезжал в Ташкент на поезде».","In the text: «Каждый месяц он уезжал в Ташкент на поезде».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");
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
 debug:{bank,buildTRKI,resolve,V,SB,AF,PL,STRS,TRW}
};
});

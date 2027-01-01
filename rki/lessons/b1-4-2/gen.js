/* Генераторы урока B1-4.2 «Приставки в-/вы-/при-/у-» (модуль B1-4 «Приставочные глаголы движения»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока, предыдущих уроков и таблиц урока (пары, формы, места, люди).
   Правило: в каждом задании ровно один верный ответ. Приставку определяют слова «в / из + место», «ко мне / к нам / сюда» (при-), «от меня / от нас / отсюда» (у-); время — слова «вчера», «завтра», «каждый день». Два варианта (вошёл / вышел) — только там, где предлог однозначен; «пришёл к / ушёл от» — только с «ко мне / от меня / к нам / от нас / сюда / отсюда».
   Сцены — по базе героев: Нодира 21, Ахмад 22 (Самарканд; студенты, учатся в разных вузах), Кейт 24, Реза 34, Мария 23, Ержан 30 (Ташкент), Алишер 12 (школьник, Самарканд). Самаркандцы приезжают в Ташкент, ташкентцы — в Самарканд; уезжают — из своего города; аудитория и деканат — только студентам (Нодира, Ахмад, Мария); класс — Кейт и Алишеру; офис — Резе и Ержану; дети — только дом, школа, двор.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения форм и слов ставятся явно (апостроф после ударной гласной); остальное — словарь stress.extra. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const A2=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+A2(uz),A(ru)+" — "+A2(en),A(ru));
const INV=IN("Вы'берите глаго'л. Смотри'те на предло'г.","Feʼlni tanlang. Predlogga qarang.","Choose the verb. Look at the preposition.");
const INP=IN("Вы'берите глаго'л. Смотри'те на слова' «ко мне», «от нас», «сюда'», «отсю'да».","Feʼlni tanlang. «ко мне», «от нас», «сюда'», «отсю'да» soʻzlariga qarang.","Choose the verb. Look at the words «ко мне», «от нас», «сюда'», «отсю'да».");
const INT=IN("Вы'берите фо'рму. Смотри'те на слова' «вчера'», «за'втра», «ка'ждый день», «ка'ждую суббо'ту».","Shaklni tanlang. «вчера'», «за'втра», «ка'ждый день», «ка'ждую суббо'ту» soʻzlariga qarang.","Choose the form. Look at the words «вчера'», «за'втра», «ка'ждый день», «ка'ждую суббо'ту».");
const INC=IN("Вы'берите фо'рму сло'ва по'сле предло'га.","Predlogdan keyingi soʻz shaklini tanlang.","Choose the form of the word after the preposition.");
const INR=IN("Вы'берите па'ру.","Juftni tanlang.","Choose the pair.");
const ING=IN("Вы'берите глаго'л. Смотри'те на подлежа'щее.","Feʼlni tanlang. Egaga qarang.","Choose the verb. Look at the subject.");
const INA=IN("Вы'берите отве'т. Смотри'те на вопро'с.","Javobni tanlang. Savolga qarang.","Choose the answer. Look at the question.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы: past — СВ прошедшее [м, ж, мн]; ipast — НСВ прошедшее; pres — НСВ настоящее [ед, мн]; fut — СВ будущее [ед, мн]
/*M*/
const V={
 vh:{past:["вошёл","вошла'","вошли'"],ipast:["входи'л","входи'ла","входи'ли"],pres:["вхо'дит","вхо'дят"],fut:["войдёт","войду'т"],inf:["войти'","входи'ть"]},
 vy:{past:["вы'шел","вы'шла","вы'шли"],ipast:["выходи'л","выходи'ла","выходи'ли"],pres:["выхо'дит","выхо'дят"],fut:["вы'йдет","вы'йдут"],inf:["вы'йти","выходи'ть"]},
 pr:{past:["пришёл","пришла'","пришли'"],ipast:["приходи'л","приходи'ла","приходи'ли"],pres:["прихо'дит","прихо'дят"],fut:["придёт","приду'т"],inf:["прийти'","приходи'ть"]},
 uh:{past:["ушёл","ушла'","ушли'"],ipast:["уходи'л","уходи'ла","уходи'ли"],pres:["ухо'дит","ухо'дят"],fut:["уйдёт","уйду'т"],inf:["уйти'","уходи'ть"]},
 vz:{past:["въе'хал","въе'хала","въе'хали"],ipast:["въезжа'л","въезжа'ла","въезжа'ли"],pres:["въезжа'ет","въезжа'ют"],fut:["въе'дет","въе'дут"],inf:["въе'хать","въезжа'ть"]},
 vyz:{past:["вы'ехал","вы'ехала","вы'ехали"],ipast:["выезжа'л","выезжа'ла","выезжа'ли"],pres:["выезжа'ет","выезжа'ют"],fut:["вы'едет","вы'едут"],inf:["вы'ехать","выезжа'ть"]},
 pz:{past:["прие'хал","прие'хала","прие'хали"],ipast:["приезжа'л","приезжа'ла","приезжа'ли"],pres:["приезжа'ет","приезжа'ют"],fut:["прие'дет","прие'дут"],inf:["прие'хать","приезжа'ть"]},
 uz:{past:["уе'хал","уе'хала","уе'хали"],ipast:["уезжа'л","уезжа'ла","уезжа'ли"],pres:["уезжа'ет","уезжа'ют"],fut:["уе'дет","уе'дут"],inf:["уе'хать","уезжа'ть"]}
};
// люди (подлежащие): g — 0 м., 1 ж., 2 мн.; c — город (S — Самарканд, T — Ташкент); kid — ребёнок; st — студент
const SUBJ=[{n:"Ноди'ра",g:1,c:"S",st:1},{n:"Ахма'д",g:0,c:"S",st:1},{n:"Кейт",g:1,c:"T"},{n:"Ре'за",g:0,c:"T"},{n:"Алише'р",g:0,c:"S",kid:1},{n:"Мари'я",g:1,c:"T",st:1},{n:"Ержа'н",g:0,c:"T"},{n:"Друзья'",g:2},{n:"Ахма'д и Ержа'н",g:2}];
const PRN=["он","она'","они'"],STJ=["стоя'л","стояла'","стоя'ли"],WAS=["был","была'","бы'ли"];
// места: формы [им., вин., род., дат., предл.]; w — только эти люди; k — можно ребёнку; pl — можно мн. числу
const PL=[
 {f:["аудито'рия","аудито'рию","аудито'рии","аудито'рии","аудито'рии"],w:["Ноди'ра","Ахма'д","Мари'я"]},
 {f:["декана'т","декана'т","декана'та","декана'ту","декана'те"],w:["Ноди'ра","Ахма'д","Мари'я"]},
 {f:["магази'н","магази'н","магази'на","магази'ну","магази'не"],k:1,pl:1},
 {f:["кафе'","кафе'","кафе'","кафе'","кафе'"],pl:1,nc:1,hab:0},
 {f:["апте'ка","апте'ку","апте'ки","апте'ке","апте'ке"],pl:1,hab:0},
 {f:["библиоте'ка","библиоте'ку","библиоте'ки","библиоте'ке","библиоте'ке"],k:1,pl:1},
 {f:["о'фис","о'фис","о'фиса","о'фису","о'фисе"],w:["Ре'за","Ержа'н"]},
 {f:["банк","банк","ба'нка","ба'нку","ба'нке"],pl:1,hab:0},
 {f:["класс","класс","кла'сса","кла'ссу","кла'ссе"],w:["Кейт","Алише'р"],k:1},
 {f:["ко'мната","ко'мнату","ко'мнаты","ко'мнате","ко'мнате"],k:1,pl:1},
 {f:["подъе'зд","подъе'зд","подъе'зда","подъе'зду","подъе'зде"],k:1,pl:1},
 {f:["лифт","лифт","ли'фта","ли'фту","ли'фте"],k:1,pl:1},
 {f:["ваго'н","ваго'н","ваго'на","ваго'ну","ваго'не"],pl:1,hab:0}
];
const placesFor=su=>PL.filter(p=>(!p.w||p.w.indexOf(su.n)>=0)&&(!su.kid||p.k)&&(su.g!==2||(p.pl&&!p.w)));
// люди для «к кому / от кого»: [им., род., дат.]
const PERS=[["друг","дру'га","дру'гу"],["подру'га","подру'ги","подру'ге"],["сосе'д","сосе'да","сосе'ду"],["сосе'дка","сосе'дки","сосе'дке"],["колле'га","колле'ги","колле'ге"],["врач","врача'","врачу'"]];;
const PERS_ADULT=["колле'га","врач"];
const TIME=["в девять часо'в","в де'сять часо'в","в два часа'","в три часа'","в четы'ре часа'","в пять часо'в"];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nl=su=>su.n==="Друзья'"?"друзья'":su.n;
/*E*/
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const forms=(right,pool)=>{const d=[];sh(pool).forEach(x=>{if(x!==right&&d.indexOf(x)<0)d.push(x)});return d.slice(0,2)};
 const B={};
 // контекст действия для глагола и подлежащего (для «время», «род»): возвращает {ctx, su}
 const ctxOf=(v,su,hab)=>{
  if(v==="vh"||v==="vy"){const p=pk(placesFor(su).filter(x=>!hab||x.hab!==0));return v==="vh"?"в "+p.f[1]:"из "+p.f[2]}
  if(v==="pr")return pk(["ко мне","к нам"]);
  if(v==="uh")return pk(["из до'ма в во'семь часо'в","из до'ма в де'вять часо'в"]);
  if(v==="pz")return su.c==="S"?"в Ташке'нт на по'езде":su.c==="T"?"в Самарка'нд на по'езде":"в Ташке'нт на по'езде";
  if(v==="uz")return su.c==="S"?"из Самарка'нда":"из Ташке'нта";
  return "";
 };
 const VS_PERSON=["vh","vy","pr","uh","pz","uz"];
 const okSubj=(v,su)=>{
  if(su.kid)return v==="vh"||v==="vy"||v==="pr"||v==="uh"; // Алишер: только дом, школа, двор
  if((v==="pz"||v==="uz")&&su.n==="Ахма'д и Ержа'н")return false;
  return true;
 };
 const pickSubj=v=>{let su,t=0;do{su=pk(SUBJ)}while(!okSubj(v,su)&&++t<100);return su};
 // подлежащее-транспорт для въехать / выехать
 const MACH=[{n:"Маши'на",g:1},{n:"Авто'бус",g:0},{n:"По'езд",g:0}];
 const mctx=(v,m)=>{const a=m.n==="По'езд"?[{a:"в тонне'ль",g:"из тонне'ля"}]:[{a:"во двор",g:"из двора'"},{a:"в гара'ж",g:"из гаража'"},{a:"в тонне'ль",g:"из тонне'ля"}];const x=pk(a);return v==="vz"?x.a:x.g};
 // --- приставка в- / вы-
 B.pref=()=>{const su=pk(SUBJ);const p=pk(placesFor(su));const inn=pk([0,1]);const g=su.g;
  const F=V.vh.past,G=V.vy.past;
  const stem=inn?`${su.n} ${STJ[g]} у двери'. Пото'м ${PRN[g]} … в ${p.f[1]}.`:`${su.n} ${WAS[g]} в ${p.f[4]}. Пото'м ${PRN[g]} … из ${p.f[2]}.`;
  const m=mk([F[g],G[g]],inn?F[g]:G[g]);
  return {t:"choice",q:[INV,stem],o:m.o,a:m.a,why:Y(inn?`«в ${p.f[1]}» — в-: ${F[g]}.`:`«из ${p.f[2]}» — вы-: ${G[g]}.`,inn?`«в ${p.f[1]}» — в-: ${F[g]}.`:`«из ${p.f[2]}» — вы-: ${G[g]}.`,inn?`«в ${p.f[1]}» — в-: ${F[g]}.`:`«из ${p.f[2]}» — вы-: ${G[g]}.`)};
 };
 // --- приставка при- / у-
 B.pu=()=>{const kind=pk(["ko","ot","sa","so","bk","bo"]);let s=pk(SUBJ);if((kind==="bk"||kind==="bo")&&s.kid)s=pk(SUBJ.filter(x=>!x.kid));
  const g=s.g;const mot=(kind==="bk"||kind==="bo")?"z":"h";
  const Pa=mot==="z"?V.pz.past[g]:V.pr.past[g],Ua=mot==="z"?V.uz.past[g]:V.uh.past[g];
  const time=pk(TIME);let stem,right;
  if(kind==="ko"){stem=`${pk(["Ко мне","К нам"])} … ${nl(s)}.`;right=Pa}
  else if(kind==="ot"){stem=`${pk(["От меня'","От нас"])} … ${nl(s)}.`;right=Ua}
  else if(kind==="sa"){stem=`${s.n} … сюда' ${time}.`;right=Pa}
  else if(kind==="so"){stem=`${s.n} … отсю'да ${time}.`;right=Ua}
  else if(kind==="bk"){stem=`На авто'бусе ко мне … ${nl(s)}.`;right=Pa}
  else{stem=`На авто'бусе от меня' … ${nl(s)}.`;right=Ua}
  const m=mk([Pa,Ua],right);
  const w=right===Pa?`«ко мне / к нам / сюда'» — при-: ${Pa}.`:`«от меня / от нас / отсю'да» — у-: ${Ua}.`;
  return {t:"choice",q:[INP,stem],o:m.o,a:m.a,why:Y(w,w,w)};
 };
 // --- время: вчера / завтра / каждый день
 B.tense=()=>{const cue=pk(["past","fut","hab"]);let v,su,ctx,sn,g=0,pl=false;
  const machine=pk([0,0,1]);
  if(machine){v=pk(["vz","vyz"]);const m=pk(MACH);ctx=mctx(v,m);sn=m.n.toLowerCase();g=m.g;pl=false;}
  else{v=pk(VS_PERSON);su=pickSubj(v);ctx=ctxOf(v,su,cue==="hab");sn=su.n;g=su.g;pl=su.g===2;}
  const F=V[v];const idx=pl?1:0;
  const W=cue==="hab"&&(v==="pz"||v==="uz")?"Ка'ждую суббо'ту":{past:cap("вчера'"),fut:"За'втра",hab:"Ка'ждый день"}[cue];
  const pastF=F.past[g],ipastF=F.ipast[g],presF=F.pres[idx],futF=F.fut[idx];
  let opts,right;
  if(cue==="past"){opts=[pastF,futF,presF];right=pastF}
  else if(cue==="fut"){opts=[futF,pastF,ipastF];right=futF}
  else{opts=[presF,pastF,futF];right=presF}
  const stem=`${W} ${sn.toLowerCase()===sn?sn:(sn==="Друзья'"?"друзья'":sn)} … ${ctx}.`.replace(/\s+\./,".");
  const m=mk(opts,right);
  const why=`«${W.toLowerCase()}» — ${right}.`;
  return {t:"choice",q:[INT,stem],o:m.o,a:m.a,why:Y(why,why,why)};
 };
 // --- форма слова после предлога (в / из / к / от)
 B.kase=()=>{const kind=pk(["v","iz","k","ot"]);
  if(kind==="v"||kind==="iz"){let su,p,t=0;do{su=pk(SUBJ);p=pk(placesFor(su))}while(p.nc&&++t<100);
   const g=su.g;const vf=kind==="v"?V.vh.past[g]:V.vy.past[g];
   const right=kind==="v"?p.f[1]:p.f[2];
   const d=forms(right,kind==="v"?[p.f[0],p.f[2],p.f[3]]:[p.f[0],p.f[1],p.f[3],p.f[4]].filter(x=>x!==p.f[2]));
   const m=mk([right,...d],right);
   return {t:"choice",q:[INC,`${su.n} ${vf} ${kind==="v"?"в":"из"} …`],o:m.o,a:m.a,why:Y(kind==="v"?`в (куда'?) + вин. п.: в ${right}.`:`из + род. п.: из ${right}.`,kind==="v"?`в (куда'?) + вин. п.: в ${right}.`:`из + род. п.: из ${right}.`,kind==="v"?`в (куда'?) + вин. п.: в ${right}.`:`из + род. п.: из ${right}.`)};
  }
  const su=pk(SUBJ.filter(x=>!x.kid));const g=su.g;const pr=pk(PERS.filter(x=>PERS_ADULT.indexOf(x[0])>=0||x[0]!=="врач"));
  const toK=kind==="k";const vf=toK?V.pr.past[g]:V.uh.past[g];
  const right=toK?pr[2]:pr[1];
  const d=forms(right,[pr[0],pr[1],pr[2]]);
  const m=mk([right,...d],right);
  return {t:"choice",q:[INC,`${su.n} ${vf} ${toK?"к":"от"} …`],o:m.o,a:m.a,why:Y(toK?`к + дат. п.: к ${right}.`:`от + род. п.: от ${right}.`,toK?`к + дат. п.: к ${right}.`:`от + род. п.: от ${right}.`,toK?`к + дат. п.: к ${right}.`:`от + род. п.: от ${right}.`)};
 };
 // --- пара: НСВ — СВ
 const VK=Object.keys(V);
 B.pair=()=>{const v=pk(VK);const toPast=pk([0,1]);
  const others=sh(VK.filter(x=>x!==v)).slice(0,2);
  if(toPast){const right=V[v].past[0];const m=mk([right,...others.map(x=>V[x].past[0])],right);
   return {t:"choice",q:[INR,`он ${V[v].pres[0]} → … (вчера')`],o:m.o,a:m.a,why:Y(`${V[v].pres[0]} — ${right}: гото'вая па'ра.`,`${V[v].pres[0]} — ${right}: tayyor juft.`,`${V[v].pres[0]} — ${right}: a ready pair.`)};}
  const right=V[v].pres[0];const m=mk([right,...others.map(x=>V[x].pres[0])],right);
  return {t:"choice",q:[INR,`он ${V[v].past[0]} → … (ка'ждый день)`],o:m.o,a:m.a,why:Y(`${V[v].past[0]} — ${right}: гото'вая па'ра.`,`${V[v].past[0]} — ${right}: tayyor juft.`,`${V[v].past[0]} — ${right}: a ready pair.`)};
 };
 // --- род и число: -л, -ла, -ли
 B.gen=()=>{const v=pk(VS_PERSON);const su=pickSubj(v);const ctx=ctxOf(v,su);const F=V[v].past;
  const m=mk([F[0],F[1],F[2]],F[su.g]);
  const sg=["erkak: «-л»","ayol: «-ла»","koʻplik: «-ли»"][su.g],en=["masculine: «-л»","feminine: «-ла»","plural: «-ли»"][su.g],ru=["м. р.: «-л»","ж. р.: «-ла»","мн. ч.: «-ли»"][su.g];
  return {t:"choice",q:[ING,`${su.n} … ${ctx}. (${V[v].inf[0]})`],o:m.o,a:m.a,why:Y(`${su.n}: ${ru} — ${F[su.g]}.`,`${su.n}: ${sg} — ${F[su.g]}.`,`${su.n}: ${en} — ${F[su.g]}.`)};
 };
 // --- вопрос и ответ
 B.qa=()=>{const kind=pk(["kuda","otk","kk","ok","city","mach"]);let stem,right,wrong;
  if(kind==="kuda"||kind==="otk"){const su=pk(SUBJ);const p=pk(placesFor(su));const g=su.g;
   if(kind==="kuda"){stem=`— Куда' ${V.vh.past[g]} ${nl(su)}? — …`;right="В "+p.f[1];wrong="Из "+p.f[2]}
   else{stem=`— Отку'да ${V.vy.past[g]} ${nl(su)}? — …`;right="Из "+p.f[2];wrong="В "+p.f[1]}}
  else if(kind==="kk"||kind==="ok"){const su=pk(SUBJ.filter(x=>!x.kid));const pr=pk(PERS.filter(x=>x[0]!=="врач"));const g=su.g;
   if(kind==="kk"){stem=`— К кому' ${V.pr.past[g]} ${nl(su)}? — …`;right="К "+pr[2];wrong="От "+pr[1]}
   else{stem=`— От кого' ${V.uh.past[g]} ${nl(su)}? — …`;right="От "+pr[1];wrong="К "+pr[2]}}
  else if(kind==="city"){const su=pk(SUBJ.filter(x=>x.c&&!x.kid));const g=su.g;const toT=su.c==="S";
   if(pk([0,1])){stem=`— Куда' ${V.pz.past[g]} ${su.n}? — …`;right=toT?"В Ташке'нт":"В Самарка'нд";wrong=toT?"Из Ташке'нта":"Из Самарка'нда"}
   else{stem=`— Отку'да ${V.uz.past[g]} ${su.n}? — …`;right=toT?"Из Самарка'нда":"Из Ташке'нта";wrong=toT?"В Самарка'нд":"В Ташке'нт"}}
  else{const m=pk(MACH.slice(0,2));const x=pk([["во двор","из двора'"],["в гара'ж","из гаража'"],["в тонне'ль","из тонне'ля"]]);
   if(pk([0,1])){stem=`— Куда' ${V.vz.past[m.g]} ${m.n.toLowerCase()}? — …`;right=cap(x[0]);wrong=cap(x[1])}
   else{stem=`— Отку'да ${V.vyz.past[m.g]} ${m.n.toLowerCase()}? — …`;right=cap(x[1]);wrong=cap(x[0])}}
  const m=mk([right,wrong],right);
  return {t:"choice",q:[INA,stem],o:m.o,a:m.a,why:Y(`Отве'т: ${right}.`,`Javob: ${right}.`,`The answer: ${right}.`)};
 };
 // --- какое предложение верное
 B.sent=()=>{const kind=pk(["past","fut","ko","hab","mach"]);let good,bad;
  if(kind==="mach"){const m=pk(MACH.slice(0,2));const x=pk([["во двор","из двора'"],["в гара'ж","из гаража'"],["в тонне'ль","из тонне'ля"]]);
   const w=pk(["Вчера'","За'втра"]);const past=w==="Вчера'";const nn=m.n.toLowerCase();
   good=`${w} ${nn} ${past?V.vz.past[m.g]:V.vz.fut[0]} ${x[0]}.`;bad=`${w} ${nn} ${past?V.vz.fut[0]:V.vz.past[m.g]} ${x[0]}.`;}
  else{const su=pk(SUBJ);const g=su.g,pl=g===2;
   if(kind==="past"){good=`Вчера' ${nl(su)} ${V.pr.past[g]} ко мне.`;bad=`Вчера' ${nl(su)} ${V.pr.fut[pl?1:0]} ко мне.`}
   else if(kind==="fut"){good=`За'втра ${nl(su)} ${V.pr.fut[pl?1:0]} ко мне.`;bad=`За'втра ${nl(su)} ${V.pr.past[g]} ко мне.`}
   else if(kind==="ko"){good=`Ко мне ${V.pr.past[g]} ${nl(su)}.`;bad=`Ко мне ${V.uh.past[g]} ${nl(su)}.`}
   else{good=`Ка'ждый день ${nl(su)} ${V.pr.pres[pl?1:0]} ко мне.`;bad=`Ка'ждый день ${nl(su)} ${V.pr.past[g]} ко мне.`}}
  const m=mk([good,bad],good);
  return {t:"choice",q:INS,o:m.o,a:m.a,why:Y(`Пра'вильно: ${good}`,`Toʻgʻri: ${good}`,`Correct: ${good}`)};
 };
 // --- порядок слов
 const OR=[
  [["Ахмад","вышел","из","аудитории"],["Ахмад вышел из аудитории"]],
  [["Кейт","вошла","в","класс"],["Кейт вошла в класс"]],
  [["Реза","пришёл","к","другу"],["Реза пришёл к другу"]],
  [["Мария","ушла","от","подруги"],["Мария ушла от подруги"]],
  [["Машина","въехала","во","двор"],["Машина въехала во двор"]],
  [["Автобус","выехал","из","гаража"],["Автобус выехал из гаража"]],
  [["Ержан","завтра","приедет","в","Самарканд"],["Ержан завтра приедет в Самарканд","Завтра Ержан приедет в Самарканд","Ержан приедет в Самарканд завтра"]],
  [["Нодира","вчера","приехала","в","Ташкент"],["Нодира вчера приехала в Ташкент","Вчера Нодира приехала в Ташкент","Нодира приехала в Ташкент вчера"]],
  [["Алишер","пришёл","домой","в","два","часа"],["Алишер пришёл домой в два часа","В два часа Алишер пришёл домой","Алишер в два часа пришёл домой"]],
  [["Друзья","вошли","в","вагон"],["Друзья вошли в вагон"]],
  [["Поезд","выехал","из","тоннеля"],["Поезд выехал из тоннеля"]],
  [["Реза","ушёл","от","нас","в","пять","часов"],["Реза ушёл от нас в пять часов","В пять часов Реза ушёл от нас","Реза в пять часов ушёл от нас"]]
 ];
 B.ord=()=>{const x=pk(OR);
  return {t:"order",q:INO,w:sh(x[0]),a:x[1],end:".",why:Y("Кто? + глаго'л + предло'г + сло'во. Вре'мя мо'жет стоя'ть в нача'ле.","Kim? + feʼl + predlog + soʻz. Vaqt gapning boshida ham turishi mumkin.","Who? + a verb + a preposition + a word. The time can stand at the beginning.")};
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
const STRS=["входи'ть","выходи'ть","приходи'ть","уходи'ть","въезжа'ть","выезжа'ть","приезжа'ть","уезжа'ть","прие'хать","уе'хать","аудито'рия","декана'т","гара'ж","тонне'ль","отту'да","перро'н","провожа'ть","проводи'ть"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(342);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pref","В- или вы-","в- yoki вы-","в- or вы-"],["pu","При- или у-","при- yoki у-","при- or у-"],["tense","Вчера, завтра, каждый день","Kecha, ertaga, har kuni","Yesterday, tomorrow, every day"],["kase","Форма после предлога","Predlogdan keyingi shakl","The form after the preposition"],["pair","Пары","Juftlar","Pairs"],["gen","Род: -л, -ла, -ли","Jins: -л, -ла, -ли","Gender: -л, -ла, -ли"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["sent","Верное предложение","Toʻgʻri gap","The correct sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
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
 addN("pref",18,()=>BT_.pref());
 addN("pu",18,()=>BT_.pu());
 addN("tense",20,()=>BT_.tense());
 addN("kase",14,()=>BT_.kase());
 addN("pair",14,()=>BT_.pair());
 addN("gen",12,()=>BT_.gen());
 addN("qa",16,()=>BT_.qa());
 addN("sent",12,()=>BT_.sent());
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
 [()=>B.pref(),()=>B.pref(),()=>B.pu(),()=>B.pu(),()=>B.pu(),()=>B.tense(),()=>B.tense(),()=>B.kase(),()=>B.kase(),()=>B.pair(),()=>B.gen(),()=>B.qa(),()=>B.qa(),()=>B.sent(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ахмад живёт в Самарканде.",0,"В тексте: «Ахмад — студент, он живёт в Самарканде».","Matnda: «Ахмад — студент, он живёт в Самарканде».","In the text: «Ахмад — студент, он живёт в Самарканде».");
 tf("В субботу Ахмад поехал в Ташкент.",1,"В тексте: «В пятницу он поехал в Ташкент».","Matnda: «В пятницу он поехал в Ташкент».","In the text: «В пятницу он поехал в Ташкент».");
 tf("Ержан ждал Ахмада дома.",1,"В тексте: «Ержан уже ждал его на перроне».","Matnda: «Ержан уже ждал его на перроне».","In the text: «Ержан уже ждал его на перроне».");
 tf("Через три часа поезд пришёл в Ташкент.",0,"В тексте: «Через три часа поезд пришёл в Ташкент».","Matnda: «Через три часа поезд пришёл в Ташкент».","In the text: «Через три часа поезд пришёл в Ташкент».");
 tf("Такси въехало в гараж.",1,"В тексте: «Такси въехало во двор».","Matnda: «Такси въехало во двор».","In the text: «Такси въехало во двор».");
 tf("В воскресенье Ахмад уехал домой.",0,"В тексте: «В воскресенье Ахмад уехал домой».","Matnda: «В воскресенье Ахмад уехал домой».","In the text: «В воскресенье Ахмад уехал домой».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("К кому поехал Ахмад в Ташкент?",["К брату.","К другу.","К коллеге."],1,"В тексте: «…поехал в Ташкент к другу Ержану».","Matnda: «…поехал в Ташкент к другу Ержану».","In the text: «…поехал в Ташкент к другу Ержану».");
 c("Куда Ахмад пошёл утром?",["На вокзал.","В школу.","В аэропорт."],0,"В тексте: «Утром Ахмад вышел из дома и пошёл на вокзал».","Matnda: «Утром Ахмад вышел из дома и пошёл на вокзал».","In the text: «Утром Ахмад вышел из дома и пошёл на вокзал».");
 c("Когда ушёл поезд?",["В шесть часов.","В восемь часов.","В девять часов."],0,"В тексте: «Поезд ушёл в шесть часов».","Matnda: «Поезд ушёл в шесть часов».","In the text: «Поезд ушёл в шесть часов».");
 c("Где Ержан ждал Ахмада?",["В машине.","На перроне.","Дома."],1,"В тексте: «…Ержан уже ждал его на перроне».","Matnda: «…Ержан уже ждал его на перроне».","In the text: «…Ержан уже ждал его на перроне».");
 c("Куда друзья поехали на такси?",["В гостиницу.","В парк.","К Ержану."],2,"В тексте: «Друзья сели в такси и поехали к Ержану».","Matnda: «Друзья сели в такси и поехали к Ержану».","In the text: «Друзья сели в такси и поехали к Ержану».");
 c("Куда въехало такси?",["В гараж.","Во двор.","В тоннель."],1,"В тексте: «Такси въехало во двор…».","Matnda: «Такси въехало во двор…».","In the text: «Такси въехало во двор…».");
 c("Кто проводил Ахмада на вокзал?",["Нодира.","Кейт.","Ержан."],2,"В тексте: «…а Ержан проводил его на вокзал».","Matnda: «…а Ержан проводил его на вокзал».","In the text: «…а Ержан проводил его на вокзал».");
 c("Кому Ахмад позвонил вечером?",["Ержану.","Нодире.","Брату."],0,"В тексте: «Он позвонил Ержану…».","Matnda: «Он позвонил Ержану…».","In the text: «Он позвонил Ержану…».");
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
 debug:{bank,buildTRKI,resolve,V,PL,PERS,STRS}
};
});

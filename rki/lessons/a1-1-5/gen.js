/* Генераторы урока A1-1.5: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const NAMES={m:["Азиз","Тимур"],f:["Вера","Лола","Зарина"]};   // имена-примеры без биографии (герои курса — только в текстах с их фактами)
const LAT={"Азиз":"Aziz","Тимур":"Timur","Вера":"Vera","Лола":"Lola","Зарина":"Zarina"};
const LATE={"Азиз":"Aziz","Тимур":"Timur","Вера":"Vera","Лола":"Lola","Зарина":"Zarina"};
const INV=["врач","инженер","повар","водитель"];                    // одно слово для мужчины и женщины
const PAIRF={студент:"студентка",учитель:"учительница"};             // есть пара для женщины
const LOC={школа:"школе",больница:"больнице",университет:"университете",банк:"банке",магазин:"магазине",ресторан:"ресторане"};
const WORKP=[["врач","больница"],["учитель","школа"],["учительница","школа"],["повар","ресторан"],["инженер","банк"],["водитель","магазин"]];   // «работаю»
const STUDP=[["студент","университет"],["студентка","университет"]];                                                 // «учусь»
const COUNTRY={"Узбекистан":"Узбекистана","Россия":"России","Англия":"Англии","Китай":"Китая","Турция":"Турции"};   // США не меняется: отдельно (B.iz, k=0)
const COUNTRYK=Object.keys(COUNTRY);
const ALLPROF=["врач","инженер","повар","водитель","студент","студентка","учитель","учительница"];
const MASC=["врач","инженер","повар","водитель","студент","учитель"];
const BL={"врач":[1,2],"учитель":[0,1,2,3,4],"учительница":[0,1,2,3,4,5,6,7,8,9],"студент":[0,1,2,3,4,5],"студентка":[0,1,2,3,4,5,6,7],"инженер":[0,1,2,3,4,5,6],"водитель":[1,2,3,4,5],"повар":[1,3],"профессия":[0,1,2,4,5,6,7],"больница":[1,2,3,4,5,6],"университет":[0,1,2,3,4,5,6,7,8,9,10]};   // проверено словарём pymorphy3: другая буква не даёт слова
const STRESSW=["учитель","учительница","студент","студентка","инженер","водитель","повар","профессия","больница","университет","тоже"];
const gOf=n=>NAMES.m.includes(n)?"m":"f";
const heWho=n=>gOf(n)==="m"?"Он":"Она";
const manWoman=(n)=>gOf(n)==="m"?Y("мужчина","erkak","a man"):Y("женщина","ayol","a woman");
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const pickName=g=>pk(NAMES[g]);
 const formFor=(prof,g)=>g==="f"&&PAIRF[prof]?PAIRF[prof]:prof;
 const B={};
 // --- Он или она: имя + профессия
 B.gName=()=>{const g=pk(["m","f"]);const n=pickName(g);let pr=pk(INV.concat(["студент","студент"]));const w=formFor(pr,g);
  const m=mk(["Он","Она"],g==="m"?"Он":"Она");
  return {t:"choice",q:`${n} — ___ ${w}.`,o:m.o,a:m.a,why:Y(`«${n}» — ${g==="m"?"мужское":"женское"} имя: «${g==="m"?"Он":"Она"}».`,`«${n}» — ${g==="m"?"erkak":"ayol"} ismi: «${g==="m"?"Он":"Она"}» (${g==="m"?"u, erkak":"u, ayol"}).`,`«${n}» is a ${g==="m"?"man's":"woman's"} name: «${g==="m"?"Он":"Она"}» (${g==="m"?"he":"she"}).`)}};
 // --- мужская / женская форма
 B.gForm=()=>{const k=pk([["m","студент"],["f","студент"],["m","студент"],["f","студент"],["m","учитель"]]);const g=k[0],base=k[1];const n=pickName(g);
  const fem=PAIRF[base];const right=g==="m"?base:fem;const m=mk([base,fem],right);
  return {t:"choice",q:`${n} — ___.`,o:m.o,a:m.a,why:Y(`«${n}» — ${g==="m"?"мужчина":"женщина"}: «${right}». (${g==="m"?"Для женщины":"Для мужчины"} — «${g==="m"?fem:base}».)`,`«${n}» — ${g==="m"?"erkak":"ayol"}: «${right}». (${g==="m"?"Ayol":"Erkak"} uchun — «${g==="m"?fem:base}».)`,`«${n}» is ${g==="m"?"a man":"a woman"}: «${right}». (For ${g==="m"?"a woman":"a man"} it is «${g==="m"?fem:base}».)`)}};
 B.gVy=()=>{const g=pk(["m","f"]);const n=pickName(g);const m=mk(["студент","студентка"],g==="m"?"студент":"студентка");
  return {t:"choice",q:`— ${n}, вы ___?`,o:m.o,a:m.a,why:Y(`Вопрос к ${g==="m"?"мужчине":"женщине"}: «${g==="m"?"студент":"студентка"}».`,`${g==="m"?"Erkakka":"Ayolga"} savol: «${g==="m"?"студент":"студентка"}».`,`A question to ${g==="m"?"a man":"a woman"}: «${g==="m"?"студент":"студентка"}».`)}};
 B.gSent=()=>{const k=pk([["m","студент"],["f","студент"],["m","учитель"]]);const g=k[0],base=k[1];const n=pickName(g);const w=g==="m"?base:PAIRF[base];
  const he=g==="m"?"Он":"Она",o2=g==="m"?"Она":"Он";const m=mk([`${he} ${w}.`,`${he} ${g==="m"?PAIRF[base]:base}.`,`${o2} ${PAIRF[base]}.`],`${he} ${w}.`);
  const q=[I(`${LAT[n]} — ${g==="m"?"erkak":"ayol"}, ${base==="студент"?"talaba":"oʻqituvchi"}. Toʻgʻri gapni tanlang.`,`${LATE[n]} is ${g==="m"?"a man":"a woman"}${base==="студент"?" and a student":" and a teacher"}. Choose the correct sentence.`,`${n} — ${g==="m"?"мужчина":"женщина"}. Выберите правильное предложение.`)];
  return {t:"choice",q,o:m.o,a:m.a,why:Y(`«${he}» + «${w}»: ${n} — ${g==="m"?"мужчина":"женщина"}.`,`«${he}» + «${w}»: ${LAT[n]} — ${g==="m"?"erkak":"ayol"}.`,`«${he}» + «${w}»: ${LATE[n]} is ${g==="m"?"a man":"a woman"}.`)}};
 // --- я работаю / я учусь
 B.verb=(stud)=>{const x=stud===undefined?pk([0,0,1]):stud?1:0;const p=x?pk(STUDP):pk(WORKP);const ans=x?"учусь":"работаю";const m=mk(["работаю","учусь"],ans);
  return {t:"choice",q:`Я ${p[0]}. Я ___ в ${LOC[p[1]]}.`,o:m.o,a:m.a,why:x?Y("Студент — «учусь».","Talaba — «учусь» (oʻqiyman).","A student — «учусь» (I study)."):Y(`«${p[0]}» — «работаю».`,`«${p[0]}» — «работаю» (ishlayman).`,`«${p[0]}» — «работаю» (I work).`)}};
 B.place=()=>{const stud=pk([0,0,1]);const pl=stud?"университет":pk(["школа","больница","банк","магазин","ресторан","школа","больница"]);const loc=LOC[pl];
  const other=LOC[pk(Object.keys(LOC).filter(k=>k!==pl))];const m=mk([loc,pl,other],loc);
  return {t:"choice",q:`Я ${stud?"учусь":"работаю"} в ___. (${pl})`,o:m.o,a:m.a,why:Y(`«в» + слово + -е: ${pl} → в ${loc}.`,`«в» + soʻz + -е: ${pl} → в ${loc} (-da).`,`«в» + word + -е: ${pl} → в ${loc}.`)}};
 B.whereAns=()=>{const stud=pk([0,0,1]);const pl=stud?"университет":pk(["школа","больница","банк","магазин","ресторан"]);const pr=stud?pk(["студент","студентка"]):pk(INV);const c=pk(COUNTRYK);
  const good=`Я ${stud?"учусь":"работаю"} в ${LOC[pl]}.`;const m=mk([good,`Я ${pr}.`,`Я из ${COUNTRY[c]}.`],good);
  return {t:"choice",q:`— Где вы ${stud?"учитесь":"работаете"}?`,o:m.o,a:m.a,why:Y(`«Где?» — место: «${good.replace(".","")}».`,`«Где?» — joy: «${good.replace(".","")}».`,`«Где?» asks about a place: «${good.replace(".","")}».`)}};
 B.profAns=()=>{const pr=pk(ALLPROF);const pl=pk(["школа","больница","банк","магазин","ресторан"]);const c=pk(COUNTRYK);const good=`Я ${pr}.`;
  const m=mk([good,`Я работаю в ${LOC[pl]}.`,`Я из ${COUNTRY[c]}.`],good);
  return {t:"choice",q:"— Кто вы по профессии?",o:m.o,a:m.a,why:Y(`«Кто вы по профессии?» — «${good}»: говорим профессию.`,`«Кто вы по профессии?» (kasbingiz nima?) — «${good}»: kasbni aytamiz.`,`«Кто вы по профессии?» (what is your profession?) — «${good}»: we name the profession.`)}};
 B.yes=()=>{const pr=pk(ALLPROF);const good=`Да, я ${pr}.`;const m=mk([good,`Да, вы ${pr}.`,`Да, это ${pr}.`],good);
  return {t:"choice",q:`— Вы ${pr}?`,o:m.o,a:m.a,why:Y(`На вопрос «Вы …?» отвечаем «я»: «${good}»`,`«Вы …?» savoliga «я» bilan javob beramiz: «${good}»`,`We answer «Вы …?» with «я»: «${good}»`)}};
 B.no=()=>{const pr=pk(MASC.filter(x=>x!=="учитель"));const ot=pk(MASC.filter(x=>x!==pr&&x!=="учитель"));const good=`Нет, я не ${pr}. Я ${ot}.`;
  const m=mk([good,`Нет, я ${pr} не. Я ${ot}.`,`Да, я не ${pr}. Я ${ot}.`],good);
  return {t:"choice",q:`— Вы ${pr}?`,o:m.o,a:m.a,why:Y("«не» стоит перед словом; ответ «Нет» и «не» вместе — правильно.","«не» soʻzdan OLDIN turadi; «Нет» va «не» birga — toʻgʻri.","«не» stands before the word; «Нет» and «не» go together.")}};
 B.name=()=>{const n=pk(NAMES.m.concat(NAMES.f));const good=`Меня зовут ${n}.`;const m=mk([good,`Я зовут ${n}.`,`Вас зовут ${n}.`],good);
  return {t:"choice",q:"— Как вас зовут?",o:m.o,a:m.a,why:Y("Говорим о себе: «Меня зовут …».","Oʻzimiz haqimizda: «Меня зовут …» (mening ismim …).","We speak about ourselves: «Меня зовут …» (my name is …).")}};
 B.from=()=>{const c=pk(COUNTRYK);const good=`Да, я из ${COUNTRY[c]}.`;const m=mk([good,`Да, я из ${c}.`,`Да, я не из ${COUNTRY[c]}.`],good);
  return {t:"choice",q:`— Вы из ${COUNTRY[c]}?`,o:m.o,a:m.a,why:Y(`«из» + ${COUNTRY[c]}: форма меняется (${c} → из ${COUNTRY[c]}).`,`«из» + ${COUNTRY[c]}: shakl oʻzgaradi (${c} → из ${COUNTRY[c]}).`,`«из» + ${COUNTRY[c]}: the form changes (${c} → из ${COUNTRY[c]}).`)}};
 // --- повторение модуля
 const KTO=["врач","мама","друг","студентка","кошка","брат","учитель"],CHTO=["стол","окно","школа","книга","дом","больница","университет","банк"];
 B.kto=()=>{const who=pk([true,false]);const w=pk(who?KTO:CHTO);const m=mk(["Кто","Что"],who?"Кто":"Что");
  return {t:"choice",q:`___ это? — Это ${w}.`,o:m.o,a:m.a,why:who?Y(`«${w}» — человек или животное: «Кто это?».`,`«${w}» — odam yoki hayvon: «Кто это?» (kim?).`,`«${w}» is a person or an animal: «Кто это?» (who?).`):Y(`«${w}» — вещь или место: «Что это?».`,`«${w}» — narsa yoki joy: «Что это?» (nima?).`,`«${w}» is a thing or a place: «Что это?» (what?).`)}};
 B.pron=()=>{const k=pk([0,1,2]);
  if(k===0){const pr=pk(MASC);const m=mk(["я","вы","ты"],"я");return {t:"choice",q:`— Вы ${pr}? — Да, ___ ${pr}.`,o:m.o,a:m.a,why:Y("О себе говорим «я».","Oʻzimiz haqimizda «я» deymiz (men).","About ourselves we say «я» (I).")}}
  if(k===1){const m=mk(["вы","я","он"],"вы");return {t:"choice",q:"— Где ___ работаете? — Я работаю в школе.",o:m.o,a:m.a,why:Y("«работаете» — с «вы».","«работаете» — «вы» bilan (siz).","«работаете» goes with «вы» (you).")}}
  const m=mk(["Я","Вы","Он"],"Я");return {t:"choice",q:"— ___ работаю в больнице. А вы?",o:m.o,a:m.a,why:Y("«работаю» — с «я».","«работаю» — «я» bilan (men).","«работаю» goes with «я» (I).")}};
 B.iz=()=>{const k=pk([0,1,2]);const c=pk(COUNTRYK);
  if(k===0){const c6=pk(COUNTRYK.concat(["США"]));const cf=COUNTRY[c6]||c6;const m=mk(["из","не","и"],"из");return {t:"choice",q:[`— Откуда вы? — Я ___ ${cf}.`,I("«Откуда» — qayerdan?","«Откуда» means «where from?»","«Откуда» — «qayerdan?»")],o:m.o,a:m.a,why:Y(`Я из ${cf}.`,`«из» — «-dan»: Я из ${cf}.`,`«из» means «from»: Я из ${cf}.`)}}
  if(k===1){const m=mk(["из","в","не"],"из");return {t:"choice",q:`Вы ___ ${COUNTRY[c]}? — Да, я из ${COUNTRY[c]}.`,o:m.o,a:m.a,why:Y(`«Вы из ${COUNTRY[c]}?»`,`«Вы из ${COUNTRY[c]}?» — «из» = «-dan».`,`«Вы из ${COUNTRY[c]}?» — «из» = «from».`)}}
  const others=COUNTRYK.filter(x=>x!==c);const m=mk([COUNTRY[c],c,COUNTRY[others[0]]],COUNTRY[c]);
  return {t:"choice",q:`Я из ___. (${c})`,o:m.o,a:m.a,why:Y(`После «из» слово меняется: ${c} → ${COUNTRY[c]}.`,`«из» dan keyin soʻz oʻzgaradi: ${c} → ${COUNTRY[c]}.`,`After «из» the word changes: ${c} → ${COUNTRY[c]}.`)}};
 B.zov=()=>{const k=pk([0,1]);const n=pk(NAMES.m.concat(NAMES.f));
  if(k===0){const m=mk(["зовут","я","вы"],"зовут");return {t:"choice",q:`Меня ___ ${n}.`,o:m.o,a:m.a,why:Y("«Меня зовут …» — готовая фраза.","«Меня зовут …» — tayyor ibora (mening ismim …).","«Меня зовут …» is a ready phrase (my name is …).")}}
  const m=mk(["Меня","Я","Вы"],"Меня");return {t:"choice",q:`— Как вас зовут? — ___ зовут ${n}.`,o:m.o,a:m.a,why:Y("О себе: «Меня зовут …».","Oʻzimiz haqimizda: «Меня зовут …».","About myself: «Меня зовут …».")}};
 B.cap=()=>{const k=pk([0,1]);if(k===0){const n=pk(NAMES.m.concat(NAMES.f));const m=mk([`Меня зовут ${n}.`,`Меня зовут ${n.toLowerCase()}.`],`Меня зовут ${n}.`);
   return {t:"choice",q:I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."),o:m.o,a:m.a,ns:1,why:Y("Имя пишем с заглавной буквы.","Ism bosh harf bilan yoziladi.","A name is written with a capital letter.")}}
  const c=pk(COUNTRYK);const m=mk([`Я из ${COUNTRY[c]}.`,`Я из ${COUNTRY[c].toLowerCase()}.`],`Я из ${COUNTRY[c]}.`);
  return {t:"choice",q:I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."),o:m.o,a:m.a,ns:1,why:Y("Страну пишем с заглавной буквы.","Mamlakat bosh harf bilan yoziladi.","A country is written with a capital letter.")}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const Wn=Y("Порядок: «Я» + «не» + профессия.","Tartib: «Я» + «не» + kasb.","Order: «Я» + «не» + profession.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11]):i)%12;const pr=pk(MASC),pl=pk(["школа","больница","банк","магазин","ресторан"]);const n=pk(NAMES.m.concat(NAMES.f));const c=pk(COUNTRYK);
  switch(k){
   case 0:return ord(["Я","не",pr],`Я не ${pr}`,".",Wn);
   case 1:return ord(["Я","работаю","в",LOC[pl]],[`Я работаю в ${LOC[pl]}`,`Я в ${LOC[pl]} работаю`,`В ${LOC[pl]} я работаю`],".",Y("Порядок: «Я» + «работаю» + «в» + место.","Tartib: «Я» + «работаю» + «в» + joy.","Order: «Я» + «работаю» + «в» + place."));
   case 2:return ord(["Я","учусь","в","университете"],["Я учусь в университете","Я в университете учусь","В университете я учусь"],".",Y("Порядок: «Я» + «учусь» + «в» + место.","Tartib: «Я» + «учусь» + «в» + joy.","Order: «Я» + «учусь» + «в» + place."));
   case 3:return ord(["Кто","вы","по","профессии"],"Кто вы по профессии","?",Y("Сначала «Кто», потом «вы по профессии».","Avval «Кто», keyin «вы по профессии».","First «Кто», then «вы по профессии»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 4:return ord(["Где","вы","работаете"],"Где вы работаете","?",Y("Сначала «Где», потом «вы работаете».","Avval «Где», keyin «вы работаете».","First «Где», then «вы работаете»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 5:return ord(["Где","вы","учитесь"],"Где вы учитесь","?",Y("Сначала «Где», потом «вы учитесь».","Avval «Где», keyin «вы учитесь».","First «Где», then «вы учитесь»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 6:return ord(["Меня","зовут",n],`Меня зовут ${n}`,".",Y("Готовая фраза: «Меня зовут» + имя.","Tayyor ibora: «Меня зовут» + ism.","A ready phrase: «Меня зовут» + a name."));
   case 7:return ord(["Я","из",COUNTRY[c]],`Я из ${COUNTRY[c]}`,".",Y("Порядок: «Я» + «из» + страна.","Tartib: «Я» + «из» + mamlakat.","Order: «Я» + «из» + country."));
   case 8:return ord(["Вы",pr],`Вы ${pr}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 9:return ord(["Она","не","учительница"],"Она не учительница",".",Y("Порядок: «Она» + «не» + профессия.","Tartib: «Она» + «не» + kasb.","Order: «Она» + «не» + profession."));
   case 10:return ord(["Я","работаю","в",LOC[pl]],[`Я работаю в ${LOC[pl]}`,`Я в ${LOC[pl]} работаю`,`В ${LOC[pl]} я работаю`],".",Y("Порядок: «Я» + «работаю» + «в» + место.","Tartib: «Я» + «работаю» + «в» + joy.","Order: «Я» + «работаю» + «в» + place."));
   default:return ord(["Как","вас","зовут"],"Как вас зовут","?",Y("Готовая фраза: «Как вас зовут?»","Tayyor ibora: «Как вас зовут?»","A ready phrase: «Как вас зовут?»"),I("Savol tuzing.","Make a question.","Составьте вопрос."));
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x);
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:idxW(x),why:Y(ac(w[0])+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=findW(x);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(15);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["gen","Он или она","U (erkak) yoki u (ayol)","He or she"],["work","Работаю, учусь, где","Ishlayman, oʻqiyman, qayerda","Work, study, where"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"],["rev","Повторение модуля A1-1","1-modulni takrorlash","Module A1-1 review"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<400){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. он или она (14)
 addN("gen",5,()=>BT_.gName());addN("gen",4,()=>BT_.gForm());addN("gen",2,()=>BT_.gVy());addN("gen",3,()=>BT_.gSent());
 // 3. работаю, учусь, где (14): 4 профессии «работаю», 2 студента «учусь», 6 форм «в …е», 2 вопроса «Где?»
 addN("work",4,()=>BT_.verb(false));addN("work",2,()=>BT_.verb(true));addN("work",6,()=>BT_.place());addN("work",2,()=>BT_.whereAns());
 // 4. вопрос и ответ (14)
 addN("qa",4,()=>BT_.profAns());addN("qa",3,()=>BT_.yes());addN("qa",3,()=>BT_.no());addN("qa",2,()=>BT_.name());addN("qa",2,()=>BT_.from());
 // 5. порядок слов (12: все двенадцать схем)
 addN("ord",12,i=>BT_.ord(i));
 // 6. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 // 7. повторение модуля (15)
 addN("rev",5,()=>BT_.kto());addN("rev",2,()=>BT_.gName());addN("rev",3,()=>BT_.pron());addN("rev",3,()=>BT_.iz());addN("rev",2,()=>BT_.zov());
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [B.gName,B.gForm,B.profAns,()=>B.verb(false),()=>B.verb(true),B.place,B.place,B.whereAns,B.no].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,4,5,6,7,8,9])));
 [B.kto,B.pron,B.iz,B.zov].forEach(add);
 {const x=rnd(Object.keys(BL).filter(k=>BL[k]));const w=findW(x);T.push({t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(w[0])+".")})}
 T.push(B.cap());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Кейт. Я из Англии. Я учительница. Я работаю в школе. Меня зовут Ахмад. Я из Узбекистана. Я студент. Я учусь в университете. Меня зовут Елена. Я из Узбекистана. Я не учительница. Я врач. Я работаю в больнице.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Кейт учительница.",0,Y("В тексте: «Меня зовут Кейт … Я учительница».","Matnda: «Меня зовут Кейт … Я учительница».","In the text: «Меня зовут Кейт … Я учительница»."));
 tf("Ахмад студент.",0,Y("В тексте: «Меня зовут Ахмад … Я студент».","Matnda: «Меня зовут Ахмад … Я студент».","In the text: «Меня зовут Ахмад … Я студент»."));
 tf("Елена учительница.",1,Y("В тексте: «Я не учительница. Я врач».","Matnda: «Я не учительница. Я врач».","In the text: «Я не учительница. Я врач»."));
 tf("Кейт из России.",1,Y("В тексте: «Я из Англии».","Matnda: «Я из Англии».","In the text: «Я из Англии»."));
 tf("Елена из Узбекистана.",0,Y("В тексте: «Меня зовут Елена. Я из Узбекистана».","Matnda: «Меня зовут Елена. Я из Узбекистана».","In the text: «Меня зовут Елена. Я из Узбекистана»."));
 tf("Ахмад врач.",1,Y("В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const WHO=["Кейт","Ахмад","Елена"];
 c(["«Я учусь в университете.»",I("Bu kim?","Who is this?","Кто это?")],WHO,1,Y("В университете учится Ахмад.","Universitetda Ahmad oʻqiydi.","Ahmad studies at the university."));
 c(["«Я работаю в школе.»",I("Bu kim?","Who is this?","Кто это?")],WHO,0,Y("В школе работает Кейт.","Maktabda Keyt ishlaydi.","Kate works at the school."));
 c(["«Я работаю в больнице.»",I("Bu kim?","Who is this?","Кто это?")],WHO,2,Y("В больнице работает Елена.","Kasalxonada Yelena ishlaydi.","Elena works at the hospital."));
 c(["«Я из Англии.»",I("Bu kim?","Who is this?","Кто это?")],WHO,0,Y("Из Англии — Кейт.","Angliyadan — Keyt.","Kate is from England."));
 c(["Кто Кейт по профессии?"],["учительница","студентка","врач"],0,Y("Кейт — учительница.","Keyt — oʻqituvchi.","Kate is a teacher."));
 c(["Кто Елена по профессии?"],["врач","учительница","студентка"],0,Y("Елена — врач.","Yelena — shifokor.","Elena is a doctor."));
 c(["Ахмад из ___."],["Англии","Узбекистана","России"],1,Y("«Я из Узбекистана» — Ахмад.","«Я из Узбекистана» — Ahmad.","«Я из Узбекистана» — Ahmad."));
 c(["Ахмад — ___."],["Он","Она"],0,Y("Ахмад — мужчина: «Он».","Ahmad — erkak: «Он».","Ahmad is a man: «Он»."));
 return T;
}
/* задания «слово → перевод» строятся при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${P(q.w)}» nimani anglatadi?`,`What does «${P(q.w)}» mean?`,`Что значит «${P(q.w)}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${P(q.w)} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${P(q.tw)}» nimani anglatadi?`,`What does «${P(q.tw)}» mean?`,`Что значит «${P(q.tw)}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${P(q.tw)} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,BL,COUNTRY,LOC,buildTRKI}
};
});

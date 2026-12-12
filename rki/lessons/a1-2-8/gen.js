/* Генераторы урока A1-2.8: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; дистракторы — неверные формы или явно неподходящие реплики. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NAMES=["Анна","Мария","Нодира","Ахмад","Алишер","Кейт"];
const END1=["ю","ешь","ет","ем","ете","ют"];                      // I группа: я, ты, он/она, мы, вы, они
const END2=["ю","ишь","ит","им","ите","ят"];                      // II группа
const PRON=["я","ты","он/она","мы","вы","они"];
// глаголы: g — группа (1: -ешь, 2: -ишь, 3: -ова-/-ева- → -у-); st — основа форм; tails — что или где (после глагола)
const VERBS={
 "читать":{g:1,st:"чита",tails:["текст","журнал"],uz:"oʻqimoq",en:"to read"},
 "работать":{g:1,st:"работа",tails:["дома","в школе"],uz:"ishlamoq",en:"to work"},
 "завтракать":{g:1,st:"завтрака",tails:["дома"],uz:"nonushta qilmoq",en:"to have breakfast"},
 "обедать":{g:1,st:"обеда",tails:["дома","в университете"],uz:"tushlik qilmoq",en:"to have lunch"},
 "ужинать":{g:1,st:"ужина",tails:["дома"],uz:"kechki ovqat yemoq",en:"to have dinner"},
 "гулять":{g:1,st:"гуля",tails:["в парке","в городе"],uz:"sayr qilmoq",en:"to walk"},
 "говорить":{g:2,st:"говор",tails:["по-русски","по-узбекски"],uz:"gapirmoq",en:"to speak"},
 "смотреть":{g:2,st:"смотр",tails:["кино","фильм"],uz:"qaramoq, koʻrmoq",en:"to watch"},
 "звонить":{g:2,st:"звон",tails:["дома"],uz:"qoʻngʻiroq qilmoq",en:"to call"},
 "рисовать":{g:3,st:"рису",tails:["дома","в парке"],uz:"rasm chizmoq",en:"to draw"},
 "танцевать":{g:3,st:"танцу",tails:["дома"],uz:"raqsga tushmoq",en:"to dance"},
 "фотографировать":{g:3,st:"фотографиру",tails:["в городе","в парке"],uz:"suratga olmoq",en:"to take photos"}
};
const VK=Object.keys(VERBS);
const ENDS=v=>VERBS[v].g===2?END2:END1;
const form=(v,p)=>VERBS[v].st+ENDS(v)[p];
// неверные формы: группа перепутана (p ≥ 1) или не сократили -ова- / -ева-
const wrongG=(v,p)=>VERBS[v].st+(VERBS[v].g===2?END1:END2)[p];
const wrongO=(v,p)=>v.slice(0,-2)+END1[p];
// любить, хотеть, мочь: готовые формы из A1-2.4
const MOD={"любить":["люблю","любишь","любит","любим","любите","любят"],"хотеть":["хочу","хочешь","хочет","хотим","хотите","хотят"],"мочь":["могу","можешь","может","можем","можете","могут"]};
const MODT={"любить":["yaxshi koʻrmoq","to like"],"хотеть":["xohlamoq","to want"],"мочь":["-a olmoq","can"]};
const SUBJ=[["Я",0],["Ты",1],["Анна",2],["Ахмад",2],["Нодира",2],["Алишер",2],["Кейт",2],["Мы",3],["Вы",4],["Они",5],["Анна и Ахмад",5]];
const PL5=["Я","Ты","Мы","Вы","Они"];
// канон героев: работает только Кейт (учительница); по-русски и по-узбекски говорят все, кроме Анны и Кейт; в университете обедают студенты (Нодира, Ахмад, Мария)
const okN=(v,t,n)=>PL5.includes(n)?true:v==="работать"?n==="Кейт":v==="говорить"?["Нодира","Ахмад","Мария","Алишер"].includes(n):(v==="обедать"&&t==="в университете")?["Нодира","Ахмад","Мария"].includes(n):true;
const MEALS=[["завтракать","завтрак","Утром","утром","nonushta","breakfast","ertalab","in the morning","утро"],["обедать","обед","Днём","днём","tushlik","lunch","kunduzi","in the afternoon","день"],["ужинать","ужин","Вечером","вечером","kechki ovqat","dinner","kechqurun","in the evening","вечер"]];
const BL={"завтракать":[1,2,3,4,5,6,7,8],"обедать":[2,4,5,6],"ужинать":[2,4,5,6],"вечером":[1,2,3],"обычно":[1,2,3,4],"всегда":[1,2,3,4,5]};   // проверено словарём pymorphy3: другая буква не даёт слова
const STRESSW=["завтракать","обедать","ужинать","утром","вечером","потом","обычно","всегда","кино"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const hint=v=>I(`(${VERBS[v].uz})`,`(${VERBS[v].en})`,`(${VERBS[v].en})`);
 const tailOf=v=>pk(VERBS[v].tails);
 const B={};
 // --- форма глагола в предложении: 3 варианта, один верный
 B.form=(mode)=>{const v=pk(VK);const t=tailOf(v);const s=pk(SUBJ.filter(x=>(mode!==1||x[1]!==0)&&okN(v,t,x[0])));const p=s[1];const right=form(v,p);
  const wr=VERBS[v].g===3&&mode===1?wrongO(v,p):wrongG(v,p);const ps=sh([0,1,2,3,4,5].filter(x=>x!==p&&form(v,x)!==right));
  const opts=Array.from(new Set(mode===1?[right,wr,form(v,ps[0])]:[right,form(v,ps[0]),form(v,ps[1])]));
  const m=mk(opts,right);
  return {t:"choice",q:[`${s[0]} ___ ${t}.`,hint(v)],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${ENDS(v)[p]}: ${right}.`,`«${s[0]}» — ${ENDS(v)[p]}: ${right}.`,`«${s[0]}» — ${ENDS(v)[p]}: ${right}.`)}};
 // --- окончание (I или II группа)
 B.end=()=>{const v=pk(VK.filter(x=>VERBS[x].g!==3));const t0=tailOf(v);const s=pk(SUBJ.filter(x=>x[1]>0&&okN(v,t0,x[0])));const p=s[1];const right="-"+ENDS(v)[p];
  const pool=Array.from(new Set(END1.concat(END2).map(e=>"-"+e))).filter(e=>e!==right&&e!=="-ю");
  const m=mk([right,...sh(pool).slice(0,2)],right);
  return {t:"choice",q:[`${s[0]} ${VERBS[v].st}___ ${t0}.`,hint(v)],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${ENDS(v)[p]}: ${form(v,p)}. ${VERBS[v].g===2?"II группа: ты — -ишь.":"I группа: ты — -ешь."}`,`«${s[0]}» — ${ENDS(v)[p]}: ${form(v,p)}. ${VERBS[v].g===2?"II guruh: ты — -ишь.":"I guruh: ты — -ешь."}`,`«${s[0]}» — ${ENDS(v)[p]}: ${form(v,p)}. ${VERBS[v].g===2?"Group II: ты — -ишь.":"Group I: ты — -ешь."}`)}};
 // --- кто это делает (по окончанию)
 B.who=()=>{const v=pk(VK);const p=pk([0,1,3,4,5]);const right=PL5[[0,1,3,4,5].indexOf(p)];const m=mk([right,...sh(PL5.filter(x=>x!==right)).slice(0,2)],right);
  return {t:"choice",q:[`___ ${form(v,p)} ${pk(VERBS[v].tails)}.`,I("Kim qiladi?","Who does it?","Кто это делает?")],o:m.o,a:m.a,ns:1,why:Y(`«${form(v,p)}» — это «${right.toLowerCase()}».`,`«${form(v,p)}» — bu «${right.toLowerCase()}».`,`«${form(v,p)}» goes with «${right.toLowerCase()}».`)}};
 // --- любить / хотеть / мочь + инфинитив
 B.mod=(k0)=>{const k=k0===undefined?pk([0,0,1,2]):k0;const mv=pk(Object.keys(MOD));const v=pk(VK);const mt=MODT[mv];
  const whyI=Y("После «любить / хотеть / мочь» — инфинитив (на -ть).","«любить / хотеть / мочь» dan keyin — infinitiv (-ть bilan).","After «любить / хотеть / мочь» — the infinitive (ending in -ть).");
  if(k===0){const s=pk(SUBJ);const p=s[1];const right=MOD[mv][p];const ps=sh([0,1,2,3,4,5].filter(x=>MOD[mv][x]!==right)).slice(0,2);const m=mk([right,...ps.map(x=>MOD[mv][x])],right);
   return {t:"choice",q:[`${s[0]} ___ ${v}.`,I(`(${mt[0]})`,`(${mt[1]})`,`(${mv})`)],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${right}.`,`«${s[0]}» — ${right}.`,`«${s[0]}» — ${right}.`)}}
  if(k===1){const s=pk(SUBJ);const p=s[1];const neg=pk([0,1]);const alt=sh([0,1,2,3,4,5].filter(x=>x!==p)).slice(0,2);const m=mk([v,form(v,alt[0]),form(v,alt[1])],v);
   return {t:"choice",q:[`${s[0]} ${neg?"не ":""}${MOD[mv][p]} ___ .`],o:m.o,a:m.a,ns:1,why:whyI}}
  const nm=pk(NAMES);const m=mk([v,form(v,2),form(v,5)],v);return {t:"choice",q:[`${nm} ${MOD[mv][2]} ___ .`],o:m.o,a:m.a,ns:1,why:whyI}};
 // --- распорядок дня
 B.day=(k0)=>{const k=k0===undefined?pk([0,1,2]):k0;const M=pk(MEALS);
  if(k===0){const s=pk(SUBJ);const p=s[1];const right=form(M[0],p);const opts=MEALS.map(x=>form(x[0],p));const m=mk(opts,right);
   return {t:"choice",q:[`${M[2]} ${PL5.includes(s[0])?s[0].toLowerCase():s[0]} ___ дома.`,I(`(${M[4]})`,`(${M[5]})`,`(${M[1]})`)],o:m.o,a:m.a,ns:1,why:Y(`${M[1]} → ${M[0]}: ${right}.`,`${M[1]} → ${M[0]}: ${right}.`,`${M[1]} → ${M[0]}: ${right}.`)}}
  if(k===1){const m=mk(MEALS.map(x=>x[2]),M[2]);const p=pk([0,3]);
   return {t:"choice",q:[`___ ${p===0?"я":"мы"} ${form(M[0],p)} дома.`,I(`(${M[6]})`,`(${M[7]})`,`(${M[8]})`)],o:m.o,a:m.a,ns:1,why:Y(`${M[1]} — ${M[3]}.`,`${M[1]} — ${M[3]} (${M[6]}).`,`${M[1]} — ${M[3]} (${M[7]}).`)}}
  const v=pk(["гулять","смотреть","читать","работать","рисовать"]);const T=pk(MEALS);const others=MEALS.filter(x=>x!==T);const tail={"гулять":"в парке","смотреть":"кино","читать":"текст","работать":"дома","рисовать":"дома"}[v];
  const ans=(x)=>`${x[2]} я ${form(v,0)} ${tail}.`;const m=mk([ans(T),ans(others[0]),ans(others[1])],ans(T));const tv=pk([0,1]);
  return {t:"choice",q:`— ${tv?"Что вы делаете":"Что ты делаешь"} ${T[3]}?`,o:m.o,a:m.a,ns:1,why:Y(`В вопросе «${T[3]}» — в ответе тоже «${T[3]}».`,`Savolda «${T[3]}» — javobda ham «${T[3]}».`,`The question has «${T[3]}» — the answer has «${T[3]}» too.`)}};
 // --- ты или вы
 const TV=[["Ахмад — друг.","Ahmad — doʻstingiz.","Ahmad is your friend.",0],["Анна — подруга.","Anna — doʻstingiz.","Anna is your friend.",0],["Мама.","Onangiz.","Your mother.",0],["Брат.","Akangiz (ukangiz).","Your brother.",0],["Сестра.","Opangiz (singlingiz).","Your sister.",0],["Учитель.","Oʻqituvchi.","A teacher.",1],["Учительница.","Oʻqituvchi (ayol).","A teacher (a woman).",1],["Врач.","Shifokor.","A doctor.",1],["Анна и Ахмад.","Anna va Ahmad.","Anna and Ahmad.",1],["Мария и Нодира.","Mariya va Nodira.","Maria and Nodira.",1],["Бабушка.","Buvingiz.","Your grandmother.",0],["Папа.","Otangiz.","Your father.",0],["Врач и учитель.","Shifokor va oʻqituvchi.","A doctor and a teacher.",1]];
 const QV=[["Что ты любишь делать?","Что вы любите делать?","Что он любит делать?"],["Что ты делаешь?","Что вы делаете?","Что он делает?"],["Где ты работаешь?","Где вы работаете?","Где он работает?"],["Где ты гуляешь?","Где вы гуляете?","Где он гуляет?"],["Ты хочешь смотреть кино?","Вы хотите смотреть кино?","Он хочет смотреть кино?"]];
 B.tyvy=()=>{const s=pk(TV);const q=pk(QV);const right=q[s[3]];const m=mk([q[0],q[1],q[2]],right);
  return {t:"choice",q:[I(`${s[1]} Savol bering:`,`${s[2]} Ask a question:`,`${s[0]} Задайте вопрос:`)],o:m.o,a:m.a,ns:1,why:Y(s[3]?"«Вы» — учитель, врач или несколько человек.":"«Ты» — друг или член семьи.",s[3]?"«Вы» — oʻqituvchi, shifokor yoki bir nechta odam.":"«Ты» — doʻst yoki oila aʼzosi.",s[3]?"«Вы» — a teacher, a doctor or several people.":"«Ты» — a friend or a family member.")}};
 // --- отрицание «не»
 B.neg=()=>{const v=pk(VK);const p=pk([0,1,3,5]);const s2=PL5[[0,1,3,4,5].indexOf(p)];const t=tailOf(v);const good=`${s2} не ${form(v,p)} ${t}.`;
  const m=mk([good,`${s2} нет ${form(v,p)} ${t}.`,`${s2} ${form(v,p)} ${t} не.`],good);
  return {t:"choice",q:[I("Toʻgʻri gapni tanlang (inkor).","Choose the correct sentence (negative).","Выберите правильное предложение (отрицание).")],o:m.o,a:m.a,ns:1,why:Y("«Не» стоит перед глаголом и не меняется.","«Не» feʼldan oldin turadi va oʻzgarmaydi.","«Не» stands before the verb and never changes.")}};
 // --- знаки
 B.da=()=>{const v=pk(VK);const good=`Да, я ${form(v,0)}.`;const m=mk([good,`Да я ${form(v,0)}.`,`Да, Я ${form(v,0)}.`],good);
  return {t:"choice",q:[I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение.")],o:m.o,a:m.a,ns:1,why:Y("После «Да» — запятая; «я» в середине предложения — с маленькой буквы.","«Да» dan keyin — vergul; gap oʻrtasida «я» — kichik harf bilan.","After «Да» — a comma; «я» in the middle of a sentence has a small letter.")}};
 B.list=()=>{const t=sh(["читать","писать","говорить","гулять","рисовать"]).slice(0,3);const good=`Я люблю ${t[0]}, ${t[1]} и ${t[2]}.`;const m=mk([good,`Я люблю ${t[0]} ${t[1]} и ${t[2]}.`,`Я люблю ${t[0]}, ${t[1]}, и ${t[2]}.`],good);
  return {t:"choice",q:[I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение.")],o:m.o,a:m.a,ns:1,why:Y("Три дела: запятая между первыми двумя, перед последним — «и» (без запятой).","Uchta ish: dastlabki ikkitasi orasida vergul, oxirgisi oldidan «и» (vergulsiz).","Three activities: a comma between the first two, and «и» (no comma) before the last.")}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const QI=I("Savol tuzing.","Make a question.","Составьте вопрос.");
 const OW=Y("Время дня можно поставить в начало или после «я».","Kun vaqti gap boshida yoki «я» dan keyin turishi mumkin.","The time of day can come first or after «я».");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11,12]):i)%13;const v=pk(VK);const t=tailOf(v);const n=pk(NAMES.filter(x=>okN(v,t,x)));const M=pk(MEALS);const mv=M[0];const mt=pk(VERBS[mv].tails);
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  switch(k){
   case 0:return ord(["Я","люблю",v],`Я люблю ${v}`,".",Y("Порядок: «Я» + «люблю» + инфинитив.","Tartib: «Я» + «люблю» + infinitiv.","Order: «Я» + «люблю» + the infinitive."));
   case 1:return ord([M[2],"я",form(mv,0),mt],[`${M[2]} я ${form(mv,0)} ${mt}`,`Я ${M[3]} ${form(mv,0)} ${mt}`],".",OW);
   case 2:return ord(["Что","ты","делаешь",M[3]],[`Что ты делаешь ${M[3]}`,`Ты что делаешь ${M[3]}`,`Что ${M[3]} ты делаешь`],"?",Y("Сначала «Что», потом «ты делаешь».","Avval «Что», keyin «ты делаешь».","First «Что», then «ты делаешь»."),QI);
   case 3:return ord(["Что","вы","делаете",M[3]],[`Что вы делаете ${M[3]}`,`Вы что делаете ${M[3]}`,`Что ${M[3]} вы делаете`],"?",Y("Сначала «Что», потом «вы делаете».","Avval «Что», keyin «вы делаете».","First «Что», then «вы делаете»."),QI);
   case 4:return ord([n,form(v,2),t],/^(в |дома)/.test(t)?[`${n} ${form(v,2)} ${t}`,`${cap(t)} ${n} ${form(v,2)}`]:`${n} ${form(v,2)} ${t}`,".",Y("Порядок: кто — глагол — где / что.","Tartib: kim — feʼl — qayerda / nima.","Order: who — verb — where / what."));
   case 5:return ord([M[2],"мы",form(mv,3),mt],[`${M[2]} мы ${form(mv,3)} ${mt}`,`Мы ${M[3]} ${form(mv,3)} ${mt}`],".",OW);
   case 6:return ord(["Я","каждый день",form(v,0),t],[`Я каждый день ${form(v,0)} ${t}`,`Каждый день я ${form(v,0)} ${t}`],".",Y("«Каждый день» можно поставить в начало или после «я».","«Каждый день» gap boshida yoki «я» dan keyin turishi mumkin.","«Каждый день» can come first or after «я»."));
   case 7:return ord(["Ты","обычно",form(mv,1),mt],[`Ты обычно ${form(mv,1)} ${mt}`,`Обычно ты ${form(mv,1)} ${mt}`],"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),QI);
   case 8:return ord(["Я","не","люблю",v],`Я не люблю ${v}`,".",Y("Порядок: «Я» + «не» + «люблю» + инфинитив.","Tartib: «Я» + «не» + «люблю» + infinitiv.","Order: «Я» + «не» + «люблю» + the infinitive."));
   case 9:return ord(["Они","всегда",form(mv,5),mt],[`Они всегда ${form(mv,5)} ${mt}`,`Всегда они ${form(mv,5)} ${mt}`],".",Y("«Всегда» можно поставить в начало или после «они».","«Всегда» gap boshida yoki «они» dan keyin turishi mumkin.","«Всегда» can come first or after «они»."));
   case 10:return ord([n,"любит",v],`${n} любит ${v}`,".",Y("Порядок: кто + «любит» + инфинитив.","Tartib: ism + «любит» + infinitiv.","Order: a name + «любит» + the infinitive."));
   case 11:return ord(["Вы","хотите",v],`Вы хотите ${v}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),QI);
   default:return ord(["Потом","я",form(v,0),t],[`Потом я ${form(v,0)} ${t}`,`Я потом ${form(v,0)} ${t}`],".",Y("«Потом» можно поставить в начало или после «я».","«Потом» gap boshida yoki «я» dan keyin turishi mumkin.","«Потом» can come first or after «я»."));
  }};
 // --- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x)||null;
  return {t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:w?idxW(x):undefined,why:Y(w?ac(w[0])+".":x+".")}};
 B.stress=(x)=>{x=x||pk(STRESSW);const w=findW(x);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(28);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["end","Окончания и «кто»","Qoʻshimchalar va «kim»","Endings and «who»"],["form","Форма глагола","Feʼl shakli","The verb form"],["mod","Любить, хотеть, мочь","Любить, хотеть, мочь","Любить, хотеть, мочь"],["day","Мой день","Mening kunim","My day"],["tyvy","Ты или вы","«Ты» yoki «вы»","«Ты» or «вы»"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.t==="type"&&q.a?q.a:""]);   // одинаковая «подводка» в одном наборе не повторяется
const sigT=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():Array.isArray(q.o)?q.o.slice().sort():q.tw||"",q.a&&q.t==="type"?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (12)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. окончания и «кто» (14)
 addN("end",7,()=>BT_.end());addN("end",7,()=>BT_.who());
 // 3. форма глагола (14): 6 неверная группа или -ова-, 8 неверное лицо
 addN("form",6,()=>BT_.form(1));addN("form",8,()=>BT_.form(0));
 // 4. любить, хотеть, мочь (14): 7 форма, 7 инфинитив
 addN("mod",7,()=>BT_.mod(0));addN("mod",4,()=>BT_.mod(1));addN("mod",3,()=>BT_.mod(2));
 // 5. мой день (13): 5 глагол по существительному, 4 время дня, 4 вопрос и ответ
 addN("day",5,()=>BT_.day(0));addN("day",4,()=>BT_.day(1));addN("day",4,()=>BT_.day(2));
 // 6. ты или вы (12)
 addN("tyvy",12,()=>BT_.tyvy());
 // 7. порядок слов (13: все схемы)
 addN("ord",13,i=>BT_.ord(i));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sigT(x)===sigT(o)))break}T.push(o)};
 [()=>B.form(1),()=>B.form(0),B.end,B.who,()=>B.mod(0),()=>B.mod(rnd([1,2])),()=>B.day(0),()=>B.day(1),()=>B.day(2),B.neg,B.tyvy,B.list].forEach(add);
 add(()=>B.ord(rnd([1,2,3,5,7,9,12])));
 add(()=>B.ord(rnd([0,4,6,8,10,11])));
 add(B.da);
 {const x=rnd(Object.keys(BL).filter(k=>BL[k]));const i=rnd(BL[x]);const w=findW(x);T.push({t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,hi:w?idxW(x):undefined,why:Y(w?ac(w[0])+".":x+".")})}
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Утром я завтракаю дома и читаю текст. Днём я учусь в университете и обедаю там. Вечером я гуляю в парке и фотографирую. Потом я ужинаю дома и смотрю кино. Я не люблю рисовать. Я очень люблю путешествовать.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Ахмад студент.",0,Y("В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент»."));
 tf("Утром Ахмад завтракает в университете.",1,Y("В тексте: «Утром я завтракаю дома».","Matnda: «Утром я завтракаю дома».","In the text: «Утром я завтракаю дома»."));
 tf("Днём Ахмад обедает в университете.",0,Y("В тексте: «Днём я учусь в университете и обедаю там».","Matnda: «Днём я учусь в университете и обедаю там».","In the text: «Днём я учусь в университете и обедаю там»."));
 tf("Ахмад гуляет в университете.",1,Y("В тексте: «Вечером я гуляю в парке».","Matnda: «Вечером я гуляю в парке».","In the text: «Вечером я гуляю в парке»."));
 tf("Ахмад любит рисовать.",1,Y("В тексте: «Я не люблю рисовать».","Matnda: «Я не люблю рисовать».","In the text: «Я не люблю рисовать»."));
 tf("Ахмад ужинает дома.",0,Y("В тексте: «Потом я ужинаю дома».","Matnda: «Потом я ужинаю дома».","In the text: «Потом я ужинаю дома»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Что Ахмад делает утром?"],["завтракает и читает","обедает и гуляет","ужинает и смотрит кино"],0,Y("«Утром я завтракаю дома и читаю текст».","«Утром я завтракаю дома и читаю текст».","«Утром я завтракаю дома и читаю текст»."));
 c(["Где Ахмад обедает?"],["дома","в университете","в парке"],1,Y("«Днём я учусь в университете и обедаю там».","«Днём я учусь в университете и обедаю там».","«Днём я учусь в университете и обедаю там»."));
 c(["Где Ахмад гуляет?"],["дома","в университете","в парке"],2,Y("«Вечером я гуляю в парке».","«Вечером я гуляю в парке».","«Вечером я гуляю в парке»."));
 c(["Что Ахмад делает вечером?"],["завтракает дома и читает","гуляет в парке и фотографирует","обедает в университете"],1,Y("«Вечером я гуляю в парке и фотографирую».","«Вечером я гуляю в парке и фотографирую».","«Вечером я гуляю в парке и фотографирую»."));
 c(["Что Ахмад делает потом?"],["работает и обедает","завтракает и читает","ужинает и смотрит кино"],2,Y("«Потом я ужинаю дома и смотрю кино».","«Потом я ужинаю дома и смотрю кино».","«Потом я ужинаю дома и смотрю кино»."));
 c(["Что Ахмад смотрит?"],["текст","кино","журнал"],1,Y("«Я смотрю кино».","«Я смотрю кино».","«Я смотрю кино»."));
 c(["Что Ахмад не любит делать?"],["рисовать","путешествовать","гулять"],0,Y("«Я не люблю рисовать».","«Я не люблю рисовать».","«Я не люблю рисовать»."));
 c(["Что Ахмад очень любит делать?"],["рисовать","путешествовать","ужинать"],1,Y("«Я очень люблю путешествовать».","«Я очень люблю путешествовать».","«Я очень люблю путешествовать»."));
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
 debug:{bank,BL,VERBS,buildTRKI}
};
});

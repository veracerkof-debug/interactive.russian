/* Генераторы урока A1-2.6: тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; дистракторы — неверные формы или явно неподходящие реплики. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NAMES={m:["Ахмад","Алишер"],f:["Анна","Нодира","Мария","Кейт"]};
const VN=["в","на"];const okTr=(v,w)=>!((VN.includes(v[0])&&(VN.includes(w[0])||w[0]==="где"))||(VN.includes(w[0])&&v[0]==="где"));
const ALLN=NAMES.m.concat(NAMES.f);
/* канон героев: работает только Кейт (учительница в школе); Алишер, Анна — школьники, Нодира, Ахмад, Мария — студенты; в заданиях с «работать» любое имя героя заменяется на Кейт, место — «в школе» */
const fixN=(v,n)=>(v==="работать"&&/^[А-ЯЁ]/.test(n))?"Кейт":n;
const fixS=(v,s)=>(v==="работать"&&/^[А-ЯЁ]/.test(s[0]))?["Кейт",2]:s;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* канон: на каких языках герой говорит хорошо (остальные — «немного»: Нодира учит английский, Алишер и Анна учат русский/узбекский в школе, Кейт учит русский) */
const FLU={"Нодира":["по-узбекски","по-русски"],"Алишер":["по-узбекски"],"Анна":["по-русски"],"Ахмад":["по-узбекски","по-русски"],"Мария":["по-русски","по-узбекски"],"Кейт":["по-английски"]};
// глаголы: формы я, ты, он/она, мы, вы, они; uz/en — подсказка (перевод инфинитива)
const V={
 "делать":{f:["делаю","делаешь","делает","делаем","делаете","делают"],uz:"qilmoq",en:"to do",e:["ю","ешь","ет","ем","ете","ют"],st:"дела"},
 "читать":{f:["читаю","читаешь","читает","читаем","читаете","читают"],uz:"oʻqimoq",en:"to read",e:["ю","ешь","ет","ем","ете","ют"],st:"чита"},
 "работать":{f:["работаю","работаешь","работает","работаем","работаете","работают"],uz:"ishlamoq",en:"to work",e:["ю","ешь","ет","ем","ете","ют"],st:"работа"},
 "гулять":{f:["гуляю","гуляешь","гуляет","гуляем","гуляете","гуляют"],uz:"sayr qilmoq",en:"to walk",e:["ю","ешь","ет","ем","ете","ют"],st:"гуля"},
 "отдыхать":{f:["отдыхаю","отдыхаешь","отдыхает","отдыхаем","отдыхаете","отдыхают"],uz:"dam olmoq",en:"to rest",e:["ю","ешь","ет","ем","ете","ют"],st:"отдыха"},
 "смотреть":{f:["смотрю","смотришь","смотрит","смотрим","смотрите","смотрят"],uz:"qaramoq, koʻrmoq",en:"to watch"},
 "говорить":{f:["говорю","говоришь","говорит","говорим","говорите","говорят"],uz:"gapirmoq",en:"to speak"},
 "рисовать":{f:["рисую","рисуешь","рисует","рисуем","рисуете","рисуют"],uz:"rasm chizmoq",en:"to draw"},
 "танцевать":{f:["танцую","танцуешь","танцует","танцуем","танцуете","танцуют"],uz:"raqsga tushmoq",en:"to dance"}
};
const VK=Object.keys(V);
const IK=["делать","читать","работать","гулять","отдыхать"];             // глаголы I спряжения с основой + окончание
const fm=(v,p)=>V[v].f[p];
// что можно добавить к глаголу: место, предмет, язык, манера
const CTX={
 "делать":{},
 "работать":{place:["в школе","здесь"],manner:["хорошо","плохо"]},
 "гулять":{place:["в парке","в городе","на улице"]},
 "отдыхать":{place:["дома","в парке"]},
 "читать":{place:["дома","в классе"],obj:["журнал","текст"],manner:["хорошо","плохо"]},
 "смотреть":{place:["дома"],obj:["телевизор","фильм"]},
 "говорить":{lang:["по-русски","по-узбекски","по-английски"],manner:["хорошо","плохо","немного"]},
 "рисовать":{place:["дома","в классе","в парке"],manner:["хорошо","плохо"]},
 "танцевать":{place:["дома","в классе","в парке"],manner:["хорошо","плохо"]}
};
const TIMES=["утром","вечером","сегодня"];
const SUBJ=[["ты",1],["вы",4],["он",2],["она",2],["они",5],["мы",3],["Анна",2],["Ахмад",2],["Нодира",2],["Мария",2],["Алишер",2],["Кейт",2]];
const QW=["Кто","Что","Где","Как","Когда"];
const QWI={"Кто":["Kim","Who","Кто"],"Что":["Nima","What","Что"],"Где":["Qayerda","Where","Где"],"Как":["Qanday","How","Как"],"Когда":["Qachon","When","Когда"]};
const PERSONS=["мама","папа","брат","сестра","друг","подруга","врач","студент","студентка","учитель","мальчик","девочка"];
const THINGS=["стол","стул","книга","тетрадь","ручка","сумка","телефон","окно","дверь","лампа","диван","ключ","журнал","текст"];
const BL={"когда":[1,3,4],"всегда":[1,2,3,4],"сегодня":[2,3,4,5],"вечером":[0,1,2,3],"делаешь":[1,3,5],"работаете":[1,2,3,5,7],"журнал":[1,2,4],"сейчас":[1,2,3,4,5],"телевизор":[2,3,4,6],"здесь":[1,2,3]};   // проверено словарём pymorphy3: другая буква не даёт слова
const STR={"когда":"когда'","всегда":"всегда'","сегодня":"сего'дня","утром":"у'тром","вечером":"ве'чером","делаешь":"де'лаешь","делаете":"де'лаете","работаете":"рабо'таете","говорите":"говори'те","смотрите":"смо'трите","журнал":"журна'л","сейчас":"сейча'с","телевизор":"телеви'зор","здесь":"здесь"};
const STRESSW=["когда","всегда","сегодня","утром","вечером","делаешь","делаете","работаете","говорите","смотрите"];
const VOW=/[аеиоуыэюя]/;
/* ---------- вспомогательное ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const hint=v=>I(`(${V[v].uz})`,`(${V[v].en})`,`(${V[v].en})`);
 const B={};
 // слова-хвосты к глаголу: место / предмет / язык
 const tailOf=(v,kinds)=>{const c=CTX[v]||{};const ks=kinds.filter(k=>c[k]);return ks.length?pk(c[pk(ks)]):""};
 // ---------- вопросительное слово по ответу
 B.qw=(k0)=>{
  const k=k0===undefined?pk(["place","time","manner","person","thing","thingdo"]):k0;
  const names=ALLN;
  let stem,ans,right,why;
  if(k==="place"){const v=pk(VK.filter(x=>CTX[x].place));const s=fixS(v,pk(SUBJ));const pl=pk(CTX[v].place);stem=`— ___ ${s[0]} ${fm(v,s[1])}?`;ans=`${cap(pl)}.`;right="Где";
   why=Y("Ответ — место: «"+pl+"». Значит, «Где?».","Javob — joy: «"+pl+"». Demak, «Где?».","The answer is a place: «"+pl+"». So «Где?».")}
  else if(k==="time"){const v=pk(VK.filter(x=>x!=="делать"));const s=fixS(v,pk(SUBJ));const t=pk(TIMES);const tail=tailOf(v,["obj","lang"]);stem=`— ___ ${s[0]} ${fm(v,s[1])}${tail?" "+tail:""}?`;ans=`${cap(t)}.`;right="Когда";
   why=Y("Ответ — время: «"+t+"». Значит, «Когда?».","Javob — vaqt: «"+t+"». Demak, «Когда?».","The answer is a time: «"+t+"». So «Когда?».")}
  else if(k==="manner"){const v=pk(VK.filter(x=>CTX[x].manner));const s=fixS(v,pk(SUBJ));let m=pk(CTX[v].manner);const tail=tailOf(v,["lang"]);if(v==="говорить"&&FLU[s[0]]){m=FLU[s[0]].includes(tail)?"хорошо":"немного"}stem=`— ___ ${s[0]} ${fm(v,s[1])}${tail?" "+tail:""}?`;ans=`${cap(m)}.`;right="Как";
   why=Y("Ответ — «"+m+"»: так отвечают на «Как?».","Javob — «"+m+"»: «Как?» ga shunday javob beriladi.","The answer is «"+m+"»: this is how we answer «Как?».")}
  else if(k==="person"){const v=pk(VK.filter(x=>x!=="делать"));const n=fixN(v,pk(names));const tail=tailOf(v,["place","obj","lang"]);stem=`— ___ ${fm(v,2)}${tail?" "+tail:""}?`;ans=`${n}.`;right="Кто";
   why=Y("Ответ — имя человека. Значит, «Кто?».","Javob — odamning ismi. Demak, «Кто?».","The answer is a person's name. So «Кто?».")}
  else if(k==="thing"){const v=pk(["читать","смотреть"]);const s=fixS(v,pk(SUBJ));const o=pk(CTX[v].obj);stem=`— ___ ${s[0]} ${fm(v,s[1])}?`;ans=`${cap(o)}.`;right="Что";
   why=Y("Ответ — предмет: «"+o+"». Значит, «Что?».","Javob — narsa: «"+o+"». Demak, «Что?».","The answer is a thing: «"+o+"». So «Что?».")}
  else{const s=pk([["ты",1],["вы",4]]);const v=pk(["читать","смотреть","работать","гулять","отдыхать"]);const o=CTX[v].obj;const a=o?`Я ${fm(v,0)} ${pk(o)}.`:`Я ${fm(v,0)}.`;stem=`— ___ ${s[0]} ${fm("делать",s[1])}?`;ans=a;right="Что";
   why=Y("«Что ты делаешь?» — спрашиваем о действии.","«Что ты делаешь?» — harakat haqida soʻraymiz.","«Что ты делаешь?» asks about an action.")}
  const others=sh(QW.filter(x=>x!==right)).slice(0,2);
  const m=mk([right,...others],right);
  return {t:"choice",q:[`${stem} ${ans}`,I("Soʻroq soʻzni tanlang.","Choose the question word.","Выберите вопросительное слово.")],o:m.o,a:m.a,ns:1,why};
 };
 // ---------- Кто или Что (по слову)
 B.kk=()=>{const per=pk([0,1]);const n=per?pk(PERSONS):pk(THINGS);const right=per?"Кто":"Что";
  const m=mk(["Кто","Что","Где"],right);
  return {t:"choice",q:[`— ___ э'то? — Э'то ${n}.`,I("Soʻroq soʻzni tanlang.","Choose the question word.","Выберите вопросительное слово.")],o:m.o,a:m.a,ns:1,why:per?Y("«"+n+"» — человек. Значит, «Кто?».","«"+n+"» — odam. Demak, «Кто?».","«"+n+"» is a person. So «Кто?».") :Y("«"+n+"» — предмет. Значит, «Что?».","«"+n+"» — narsa. Demak, «Что?».","«"+n+"» is a thing. So «Что?».")}};
 // ---------- форма глагола после вопросительного слова
 B.form=(k0)=>{const k=k0===undefined?pk([0,0,1,2]):k0;
  const hintOf=v=>hint(v);
  const wrong=(p)=>sh([0,1,2,3,4,5].filter(x=>x!==p));
  if(k===1){const v=pk(VK.filter(x=>x!=="делать"));const tail=tailOf(v,["place","obj","lang"]);const right=fm(v,2);const w=wrong(2);const opts=[right,fm(v,w[0]),fm(v,w[1])];const m=mk(opts,right);
   return {t:"choice",q:[`Кто ___ ${tail?tail:"здесь"}?`,hintOf(v)],o:m.o,a:m.a,ns:1,why:Y("После «Кто» — форма «он»: «Кто "+right+"?».","«Кто» dan keyin — «он» shakli: «Кто "+right+"?».","After «Кто» — the «он» form: «Кто "+right+"?».")}}
  if(k===2){const s=pk([["ты",1],["вы",4]]);const right=fm("делать",s[1]);const w=wrong(s[1]);const m=mk([right,fm("делать",w[0]),fm("делать",w[1])],right);
   return {t:"choice",q:[`Что ${s[0]} ___ ?`],o:m.o,a:m.a,ns:1,why:Y("«"+s[0]+"» — "+V["делать"].e[s[1]]+": "+right+".","«"+s[0]+"» — "+V["делать"].e[s[1]]+": "+right+".","«"+s[0]+"» — "+V["делать"].e[s[1]]+": "+right+".")}}
  const v=pk(VK.filter(x=>x!=="делать"));const s=fixS(v,pk(SUBJ));const qs=["Когда"].concat(CTX[v].place?["Где"]:[],CTX[v].manner?["Как"]:[]);const qq=pk(qs);const right=fm(v,s[1]);const w=wrong(s[1]);const m=mk([right,fm(v,w[0]),fm(v,w[1])],right);
  return {t:"choice",q:[`${qq} ${s[0]} ___ ?`,hintOf(v)],o:m.o,a:m.a,ns:1,why:Y("Форма зависит от того, кто делает: «"+s[0]+"» — «"+right+"».","Shakl kim qilishiga bogʻliq: «"+s[0]+"» — «"+right+"».","The form depends on who does it: «"+s[0]+"» — «"+right+"».")}};
 // ---------- окончание
 B.end=()=>{const v=pk(IK);const s=fixS(v,pk(SUBJ.filter(x=>x[1]!==0)));const p=s[1];const re=V[v].e[p];const others=sh(V[v].e.filter((e,i)=>i!==p)).slice(0,2);const m=mk([re,...others].map(e=>"-"+e),"-"+re);
  const q=pk(v==="делать"?["Что"]:(v==="читать"?["Что","Когда","Где"]:["Где","Когда"]));
  return {t:"choice",q:[`${q} ${s[0]} ${V[v].st}___ ?`,I("Qoʻshimchani tanlang.","Choose the ending.","Выберите окончание.")],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${re}: ${fm(v,p)}.`,`«${s[0]}» — ${re}: ${fm(v,p)}.`,`«${s[0]}» — ${re}: ${fm(v,p)}.`)}};
 // ---------- вопрос и ответ: выбрать подходящий ответ
 B.qa=(k0)=>{
  const k=k0===undefined?pk(["Где","Когда","Как","Кто","Что","yn"]):k0;
  const cats={};
  const pickPlace=v=>pk(CTX[v].place);
  if(k==="Где"){const v=pk(VK.filter(x=>CTX[x].place));const s=pk([["ты",1],["вы",4]]);const good=`${cap(pickPlace(v))}.`;const bad=[`${cap(pk(TIMES))}.`,`${pk(["Хорошо","Плохо"])}.`,`${pk(ALLN)}.`];const m=mk([good,...sh(bad).slice(0,2)],good);
   return {t:"choice",q:`— Где ${s[0]} ${fm(v,s[1])}?`,o:m.o,a:m.a,ns:1,why:Y("«Где?» — место: «"+good.slice(0,-1).toLowerCase()+"».","«Где?» — joy: «"+good.slice(0,-1).toLowerCase()+"».","«Где?» asks about a place: «"+good.slice(0,-1).toLowerCase()+"».")}}
  if(k==="Когда"){const v=pk(VK.filter(x=>x!=="делать"));const s=pk([["ты",1],["вы",4]]);const tail=tailOf(v,["obj","lang"]);const good=`${cap(pk(TIMES))}.`;const pv=CTX[v].place?`${cap(pickPlace(v))}.`:`${pk(ALLN)}.`;const m=mk([good,pv,`${pk(["Хорошо","Плохо"])}.`],good);
   return {t:"choice",q:`— Когда ${s[0]} ${fm(v,s[1])}${tail?" "+tail:""}?`,o:m.o,a:m.a,ns:1,why:Y("«Когда?» — время: утром, вечером, сегодня.","«Когда?» — vaqt: утром, вечером, сегодня.","«Когда?» asks about the time: утром, вечером, сегодня.")}}
  if(k==="Как"){const v=pk(VK.filter(x=>CTX[x].manner));const s=pk([["ты",1],["вы",4]]);const tail=tailOf(v,["lang"]);const man=pk(CTX[v].manner);const good=`${cap(man)}.`;const m=mk([good,`${cap(pk(TIMES))}.`,CTX[v].place?`${cap(pickPlace(v))}.`:`${pk(ALLN)}.`],good);
   return {t:"choice",q:`— Как ${s[0]} ${fm(v,s[1])}${tail?" "+tail:""}?`,o:m.o,a:m.a,ns:1,why:Y("«Как?» — «хорошо», «плохо», «немного».","«Как?» — «хорошо», «плохо», «немного».","«Как?» — «хорошо», «плохо», «немного».")}}
  if(k==="Кто"){const v=pk(VK.filter(x=>x!=="делать"&&CTX[x].place));const n=fixN(v,pk(ALLN));const pl=pickPlace(v);const good=`${n}.`;const m=mk([good,`${cap(pk(TIMES))}.`,`${pk(["Хорошо","Плохо"])}.`],good);
   return {t:"choice",q:`— Кто ${fm(v,2)} ${pl}?`,o:m.o,a:m.a,ns:1,why:Y("«Кто?» — отвечаем именем: «"+n+"».","«Кто?» — ism bilan javob beramiz: «"+n+"».","«Кто?» — we answer with a name: «"+n+"».")}}
  if(k==="Что"){const s=pk([["ты",1],["вы",4]]);const v=pk(["читать","смотреть"]);const o=pk(CTX[v].obj);const good=`Я ${fm(v,0)} ${o}.`;const m=mk([good,`${cap(pk(["в парке","в школе","дома"]))}.`,`${pk(ALLN)}.`],good);
   return {t:"choice",q:`— Что ${s[0]} ${fm("делать",s[1])}?`,o:m.o,a:m.a,ns:1,why:Y("«Что ты делаешь?» — отвечаем действием: «Я "+fm(v,0)+" …».","«Что ты делаешь?» — harakat bilan javob beramiz: «Я "+fm(v,0)+" …».","«Что ты делаешь?» — we answer with an action: «Я "+fm(v,0)+" …».")}}
  // вопрос без вопросительного слова: «Да, я …»
  const v=pk(VK.filter(x=>x!=="делать"));const s=pk([["ты",1],["вы",4]]);const tail=tailOf(v,["place","obj","lang"]);const good=`Да, я ${fm(v,0)}${tail?" "+tail:""}.`;const nn2=sh(ALLN).slice(0,2);const bad1=`${nn2[0]}.`;const bad2=`${nn2[1]}.`;const m=mk([good,bad1,bad2],good);
  return {t:"choice",q:`— ${cap(s[0])} ${fm(v,s[1])}${tail?" "+tail:""}?`,o:m.o,a:m.a,ns:1,why:Y("Вопрос без вопросительного слова: отвечаем «Да, я …» или «Нет, я не …».","Soʻroq soʻzsiz savol: «Да, я …» yoki «Нет, я не …» deb javob beramiz.","A question without a question word: we answer «Да, я …» or «Нет, я не …».")}};
 // ---------- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Savol tuzing. Soʻroq soʻz — birinchi.","Make a question. The question word comes first.","Составьте вопрос. Вопросительное слово — первое."),w:tiles,a:answers,end,why});
 const OQ=Y("Сначала вопросительное слово, потом «ты» / «вы» и глагол.","Avval soʻroq soʻz, keyin «ты» / «вы» va feʼl.","First the question word, then «ты» / «вы» and the verb.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8]):i)%9;
  const s=pk([["ты",1],["вы",4]]);const nm=pk(ALLN);
  switch(k){
   case 0:return ord(["Что",s[0],fm("делать",s[1])],[`Что ${s[0]} ${fm("делать",s[1])}`],"?",OQ);
   case 1:{const v=pk(VK.filter(x=>CTX[x].place));return ord(["Где",s[0],fm(v,s[1])],[`Где ${s[0]} ${fm(v,s[1])}`],"?",OQ)}
   case 2:{const v=pk(VK.filter(x=>x!=="делать"&&x!=="говорить"));return ord(["Когда",s[0],fm(v,s[1])],[`Когда ${s[0]} ${fm(v,s[1])}`],"?",OQ)}
   case 3:return ord(["Как",s[0],fm("говорить",s[1]),"по-русски"],[`Как ${s[0]} ${fm("говорить",s[1])} по-русски`],"?",OQ);
   case 4:{const v=pk(VK.filter(x=>CTX[x].place&&x!=="работать"));const pl=pk(CTX[v].place);return ord(["Кто",fm(v,2),pl],[`Кто ${fm(v,2)} ${pl}`],"?",Y("«Кто» — первое слово, потом глагол «он»-формы и место.","«Кто» — birinchi soʻz, keyin «он» shaklidagi feʼl va joy.","«Кто» is first, then the «он»-form verb and the place."))}
   case 5:{const v=pk(VK.filter(x=>x!=="делать"));const q=pk(["Где","Когда"]);const okq=q==="Где"&&!CTX[v].place?"Когда":q;const nm5=fixN(v,nm);return ord([okq,nm5,fm(v,2)],[`${okq} ${nm5} ${fm(v,2)}`,`${okq} ${fm(v,2)} ${nm5}`],"?",Y("С именем возможны оба порядка: «Где Кейт работает?» и «Где работает Кейт?».","Ism bilan ikkala tartib ham mumkin: «Где Кейт работает?» va «Где работает Кейт?».","With a name both orders are possible: «Где Кейт работает?» and «Где работает Кейт?»."))}
   case 6:{const v=pk(VK.filter(x=>CTX[x].place));const pl=pk(CTX[v].place);return ord([s[0].replace(/^./,c=>c.toUpperCase()),fm(v,s[1]),pl],[`${s[0]} ${fm(v,s[1])} ${pl}`,`${s[0]} ${pl} ${fm(v,s[1])}`,`${pl} ${s[0]} ${fm(v,s[1])}`],"?",Y("Вопрос без вопросительного слова: те же слова, что в сообщении; в конце «?».","Soʻroq soʻzsiz savol: xabardagi soʻzlar; oxirida «?».","A question without a question word: the same words as in a statement; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."))}
   case 7:{const v=pk(["гулять","читать","смотреть","отдыхать","рисовать","танцевать"]);const t=pk(["вечером","утром"]);return ord(["Я","всегда",fm(v,0),t],[`Я всегда ${fm(v,0)} ${t}`,`${t} я всегда ${fm(v,0)}`,`Я ${t} всегда ${fm(v,0)}`],".",Y("«всегда» стоит перед глаголом; слово о времени — в начале, после «я» или в конце.","«всегда» feʼldan oldin turadi; vaqt soʻzi — boshda, «я» dan keyin yoki oxirida.","«всегда» stands before the verb; the time word — at the beginning, after «я» or at the end."),I("Gap tuzing.","Make a sentence.","Составьте предложение."))}
   default:{const v=pk(["читать","смотреть"]);const t=pk(TIMES);const o=pk(CTX[v].obj);return ord([t,"я",fm(v,0),o],[`${t} я ${fm(v,0)} ${o}`,`Я ${t} ${fm(v,0)} ${o}`,`Я ${fm(v,0)} ${o} ${t}`],".",Y("Слово о времени — в начале, после «я» или в конце: все порядки верны.","Vaqt soʻzi — boshda, «я» dan keyin yoki oxirida: barcha tartiblar toʻgʻri.","The time word can be at the beginning, after «я» or at the end: all orders are right."),I("Gap tuzing.","Make a sentence.","Составьте предложение."))}
  }};
 // ---------- «в» и «на», слова о времени
 const IN=[["школе","работаю"],["парке","гуляю"],["городе","гуляю"],["классе","читаю"],["университете","работаю"],["больнице","работаю"],["магазине","работаю"]];
 const ON=[["уроке","говорю по-русски"],["улице","гуляю"]];
 const NOM={"школе":"школа","парке":"парк","городе":"город","классе":"класс","университете":"университет","больнице":"больница","магазине":"магазин","уроке":"урок","улице":"улица"};
 B.pl=(k0)=>{const k=k0===undefined?pk([0,1,2]):k0;
  if(k===0){const on=pk([0,1,1]);const it=on?pk(IN):pk(ON);const right=on?"в":"на";
   // предложение строим из подходящего глагола
   const sent=on?`Я ${it[1]} ___ ${it[0]}.`:`Мы ${it[1].replace("гуляю","гуляем").replace("говорю","говорим")} ___ ${it[0]}.`;
   const m=mk(["в","на"],right);
   return {t:"choice",q:[sent,I("«в» yoki «на»?","«в» or «на»?","«в» или «на»?")],o:m.o,a:m.a,ns:1,why:Y(`«${right} ${it[0]}» — готовое сочетание.`,`«${right} ${it[0]}» — tayyor birikma.`,`«${right} ${it[0]}» is a ready-made phrase.`)}}
  if(k===1){const on=pk([0,1,1]);const it=on?pk(IN):pk(ON);const right=(on?"в ":"на ")+it[0];const wrong1=(on?"на ":"в ")+it[0];const wrong2=(on?"в ":"на ")+NOM[it[0]];const m=mk([right,wrong1,wrong2],right);
   return {t:"choice",q:[I("Qayerda? Toʻgʻri birikmani tanlang.","Where? Choose the correct phrase.","Где? Выберите правильное сочетание."),`«${NOM[it[0]]}»`],o:m.o,a:m.a,ns:1,why:Y(`Правильно: «${right}» (с «в» / «на» слово меняет конец).`,`Toʻgʻri: «${right}» («в» / «на» dan keyin soʻz oxiri oʻzgaradi).`,`Correct: «${right}» (after «в» / «на» the word changes its ending).`)}}
  const tw=pk([["утром","ertalab","in the morning"],["вечером","kechqurun","in the evening"],["сегодня","bugun","today"]]);const v=pk(["читать","смотреть","гулять","отдыхать"]);const o=CTX[v].obj?pk(CTX[v].obj):"";
  const m=mk(TIMES,tw[0]);
  return {t:"choice",q:[`___ я ${fm(v,0)}${o?" "+o:""}.`,I(`(${tw[1]})`,`(${tw[2]})`,`(${tw[2]})`)],o:m.o,a:m.a,ns:1,why:Y(`«${tw[0]}» — ${tw[2]}.`,`«${tw[0]}» — ${tw[1]}.`,`«${tw[0]}» — ${tw[2]}.`)}};
 // ---------- интонация и знаки
 B.ik=(k0)=>{const k=k0===undefined?pk([0,1,1,2]):k0;
  if(k===0){const kind=pk(["ик1","ик2","ик3"]);const v=pk(VK.filter(x=>x!=="делать"));const s=pk([["ты",1],["вы",4]]);const tail=tailOf(v,["place","obj","lang"]);let sent,right;
   if(kind==="ик1"){sent=`Я ${fm(v,0)}${tail?" "+tail:""}.`;right="ИК-1"}
   else if(kind==="ик2"){if(pk([0,1])){sent=`Что ${s[0]} ${fm("делать",s[1])}?`}else{const qs=["Когда"].concat(CTX[v].place?["Где"]:[],CTX[v].manner?["Как"]:[]);sent=`${pk(qs)} ${s[0]} ${fm(v,s[1])}?`}right="ИК-2"}
   else{sent=`${cap(s[0])} ${fm(v,s[1])}${tail?" "+tail:""}?`;right="ИК-3"}
   const m=mk(["ИК-1","ИК-2","ИК-3"],right);
   return {t:"choice",q:[`«${sent}»`,I("Qanday ohang?","Which intonation?","Какая интонация?")],o:m.o,a:m.a,ns:1,why:right==="ИК-1"?Y("Сообщение, в конце точка: ИК-1, голос опускается.","Xabar, oxirida nuqta: ИК-1, ovoz pasayadi.","A statement with a full stop: ИК-1, the voice falls."):(right==="ИК-2"?Y("Есть вопросительное слово: ИК-2, голос выше на нём, потом вниз.","Soʻroq soʻz bor: ИК-2, ovoz unda baland, keyin pasayadi.","There is a question word: ИК-2, the voice is highest on it, then falls."):Y("Нет вопросительного слова: ИК-3, голос поднимается на слове, о котором спрашиваем.","Soʻroq soʻz yoʻq: ИК-3, ovoz soʻralayotgan soʻzda koʻtariladi.","No question word: ИК-3, the voice rises on the word we ask about."))}}
  if(k===1){const v=pk(VK.filter(x=>x!=="делать"));const s=pk([["ты",1],["вы",4]]);const tail=tailOf(v,["place","obj","lang"]);const body=n=>`${fm(v,s[1])}${tail?" "+tail:""}`;
   const t=pk([0,1,2,3]);let right,w1,w2;
   if(t===0){right=`Что ${s[0]} ${fm("делать",s[1])}?`;w1=`что ${s[0]} ${fm("делать",s[1])}?`;w2=`Что ${s[0]} ${fm("делать",s[1])}`}
   else if(t===1){right=`${cap(s[0])} ${body()}?`;w1=`${s[0]} ${body()}?`;w2=`${cap(s[0])} ${body()}`}
   else if(t===2){const qs=["Когда"].concat(CTX[v].place?["Где"]:[]);const okq=pk(qs);right=`${okq} ${s[0]} ${fm(v,s[1])}?`;w1=`${okq.toLowerCase()} ${s[0]} ${fm(v,s[1])}?`;w2=`${okq} ${s[0]} ${fm(v,s[1])}`}
   else{right=`Да, я ${fm(v,0)}.`;w1=`Да я ${fm(v,0)}.`;w2=`Да, Я ${fm(v,0)}.`}
   const m=mk([right,w1,w2],right);
   return {t:"choice",q:[t===3?I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение."):I("Toʻgʻri yozilgan savolni tanlang.","Choose the correctly written question.","Выберите правильно написанный вопрос.")],o:m.o,a:m.a,ns:1,why:t===3?Y("После «Да» — запятая; «я» в середине предложения — с маленькой буквы.","«Да» dan keyin — vergul; gap oʻrtasida «я» — kichik harf bilan.","After «Да» — a comma; «я» in the middle of a sentence has a small letter."):Y("Вопрос — с заглавной буквы; в конце знак «?».","Savol bosh harf bilan boshlanadi; oxirida «?» belgisi.","A question starts with a capital letter; «?» at the end.")}}
  // где поднимается голос: слово, которое исправляет ответ «Нет, …»
  const t=pk([0,1,2,3]);let q,a,opts,right;
  if(t===0){const p1=pk(["в школе","в университете","в больнице"]);const p2=pk(["в школе","в университете","в больнице"].filter(x=>x!==p1));q=`— Вы работаете ${p1}?`;a=`— Нет, ${p2}.`;opts=["вы","работаете",p1];right=p1}
  else if(t===1){const o1=pk(["журнал","текст"]);const o2=o1==="журнал"?"текст":"журнал";q=`— Ты читаешь ${o1}?`;a=`— Нет, ${o2}.`;opts=["ты","читаешь",o1];right=o1}
  else if(t===2){const t1=pk(["утром","вечером"]);const t2=t1==="утром"?"вечером":"утром";q=`— Вы гуляете ${t1}?`;a=`— Нет, ${t2}.`;opts=["вы","гуляете",t1];right=t1}
  else{const n1=pk(ALLN);const n2=pk(ALLN.filter(x=>x!==n1));q=`— ${n1} читает дома?`;a=`— Нет, ${n2} читает дома.`;opts=[n1,"читает","дома"];right=n1}
  const m=mk(opts,right);
  return {t:"choice",q:[`${q} ${a}`,I("ИК-3: ovoz qaysi soʻzda koʻtariladi?","ИК-3: on which word does the voice rise?","ИК-3: на каком слове голос поднимается?")],o:m.o,a:m.a,ns:1,why:Y("Голос поднимается на слове, которое исправляет ответ: «"+right+"».","Ovoz javob tuzatayotgan soʻzda koʻtariladi: «"+right+"».","The voice rises on the word that the answer corrects: «"+right+"».")}};
 // ---------- буквы и ударение
 B.blank=(pool)=>{const ws=(pool||Object.keys(BL)).filter(x=>BL[x]);const x=pk(ws);const i=pk(BL[x]);const w=findW(x);
  const o={t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),x.slice(0,i)+"_"+x.slice(i+1)],a:[x[i]],ns:1,why:Y((w?ac(w[0]):STR[x]?ac(STR[x]):x)+".")};
  const hi=idxW(x);if(hi!=null&&hi>=0)o.hi=hi;return o};
 B.stress=(x)=>{x=x||pk(STRESSW);const st=STR[x];const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>VOW.test(c));const at=st.indexOf("'")-1;
  const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(26);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["qw","Вопросительное слово","Soʻroq soʻz","The question word"],["form","Форма глагола","Feʼl shakli","The verb form"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["pl","«В» и «на», время","«В» va «на», vaqt","«В» and «на», time"],["ik","Интонация и знаки","Ohang va belgilar","Intonation and marks"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<600){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (13)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)&&okTr(v,w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. вопросительное слово (14): по ответу 12, кто/что 2
 ["place","time","manner","person","thing","thingdo"].forEach(k=>addN("qw",2,()=>BT_.qw(k)));
 addN("qw",2,()=>BT_.kk());
 // 3. форма глагола (14): «Кто» 3, «Что ты делаешь» 3, другие вопросы 4, окончание 4
 addN("form",3,()=>BT_.form(1));addN("form",3,()=>BT_.form(2));addN("form",4,()=>BT_.form(0));addN("form",4,()=>BT_.end());
 // 4. вопрос и ответ (14)
 ["Где","Когда","Как","Кто","Что","yn"].forEach(k=>addN("qa",2,()=>BT_.qa(k)));addN("qa",2,()=>BT_.qa());
 // 5. порядок слов (13: все 9 схем + 4)
 addN("ord",9,i=>BT_.ord(i));addN("ord",4,()=>BT_.ord());
 // 6. «в» и «на», время (14)
 addN("pl",5,()=>BT_.pl(0));addN("pl",5,()=>BT_.pl(1));addN("pl",4,()=>BT_.pl(2));
 // 7. интонация и знаки (14)
 addN("ik",4,()=>BT_.ik(0));addN("ik",5,()=>BT_.ik(1));addN("ik",5,()=>BT_.ik(2));
 // 8. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)&&okTr(v,w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.qw("place"),()=>B.qw(rnd(["time","manner"])),()=>B.qw(rnd(["person","thing","thingdo"])),()=>B.form(1),()=>B.form(2),()=>B.form(0),B.end,()=>B.qa(rnd(["Где","Когда","Как"])),()=>B.qa(rnd(["Кто","Что","yn"])),()=>B.ord(rnd([0,1,2,3,4])),()=>B.ord(rnd([5,6,7,8])),()=>B.pl(0),()=>B.pl(rnd([1,2])),()=>B.ik(0),()=>B.ik(rnd([1,2]))].forEach(add);
 T.push(B.blank());
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Кейт. Я работаю в школе. Утром я читаю журнал. Вечером я смотрю телевизор. Меня зовут Ахмад. Я учусь в университете. Сегодня я дома. Я всегда гуляю вечером. Меня зовут Мария. Я немного говорю по-английски. Я всегда читаю дома.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Кейт работает в школе.",0,Y("В тексте: «Меня зовут Кейт. Я работаю в школе».","Matnda: «Меня зовут Кейт. Я работаю в школе».","In the text: «Меня зовут Кейт. Я работаю в школе»."));
 tf("Ахмад работает в школе.",1,Y("В тексте: «Я учусь в университете».","Matnda: «Я учусь в университете».","In the text: «Я учусь в университете»."));
 tf("Мария хорошо говорит по-английски.",1,Y("В тексте: «Я немного говорю по-английски».","Matnda: «Я немного говорю по-английски».","In the text: «Я немного говорю по-английски»."));
 tf("Ахмад всегда гуляет вечером.",0,Y("В тексте: «Я всегда гуляю вечером».","Matnda: «Я всегда гуляю вечером».","In the text: «Я всегда гуляю вечером»."));
 tf("Кейт читает журнал вечером.",1,Y("В тексте: «Утром я читаю журнал».","Matnda: «Утром я читаю журнал».","In the text: «Утром я читаю журнал»."));
 tf("Мария всегда читает дома.",0,Y("В тексте: «Меня зовут Мария … Я всегда читаю дома».","Matnda: «Меня зовут Мария … Я всегда читаю дома».","In the text: «Меня зовут Мария … Я всегда читаю дома»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Кто работает в школе?"],["Кейт","Ахмад","Мария"],0,Y("«Меня зовут Кейт. Я работаю в школе».","«Меня зовут Кейт. Я работаю в школе».","«Меня зовут Кейт. Я работаю в школе»."));
 c(["Когда Кейт читает журнал?"],["утром","вечером","сегодня"],0,Y("«Утром я читаю журнал».","«Утром я читаю журнал».","«Утром я читаю журнал»."));
 c(["Что Кейт делает вечером?"],["читает журнал","смотрит телевизор","гуляет"],1,Y("«Вечером я смотрю телевизор».","«Вечером я смотрю телевизор».","«Вечером я смотрю телевизор»."));
 c(["Где Мария всегда читает?"],["в школе","в университете","дома"],2,Y("«Я всегда читаю дома».","«Я всегда читаю дома».","«Я всегда читаю дома»."));
 c(["Когда Ахмад гуляет?"],["утром","вечером","сегодня"],1,Y("«Я всегда гуляю вечером».","«Я всегда гуляю вечером».","«Я всегда гуляю вечером»."));
 c(["Кто немного говорит по-английски?"],["Кейт","Ахмад","Мария"],2,Y("«Меня зовут Мария. Я немного говорю по-английски».","«Меня зовут Мария. Я немного говорю по-английски».","«Меня зовут Мария. Я немного говорю по-английски»."));
 c(["Где работает Кейт?"],["в школе","в университете","дома"],0,Y("«Я работаю в школе».","«Я работаю в школе».","«Я работаю в школе»."));
 c(["Как Мария говорит по-английски?"],["хорошо","немного","плохо"],1,Y("«Я немного говорю по-английски».","«Я немного говорю по-английски».","«Я немного говорю по-английски»."));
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
 debug:{bank,BL,V,buildTRKI,CTX,STR}
};
});

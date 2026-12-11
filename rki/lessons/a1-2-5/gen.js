/* Генераторы урока A1-2.5: тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ; дистракторы — неверные формы или явно неподходящие реплики. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,idxW,tl}=E;
/* ---------- данные ---------- */
const NAMES={m:["Ахмад","Алишер"],f:["Анна","Мария","Нодира"]};
const LAT={"Ахмад":"Ahmad","Алишер":"Alisher","Анна":"Anna","Мария":"Mariya","Нодира":"Nodira"};
const LATE={"Ахмад":"Ahmad","Алишер":"Alisher","Анна":"Anna","Мария":"Maria","Нодира":"Nodira"};
const END=["ю","ешь","ет","ем","ете","ют"];                     // окончания: я, ты, он/она, мы, вы, они
const PRON=["я","ты","он/она","мы","вы","они"];
// глаголы: ключ — инфинитив; st — основа для форм; uz/en — подсказка (перевод); ovat — глагол на -ова-/-ева-
const VERBS={
 "рисовать":{st:"рису",ova:1,uz:"rasm chizmoq",en:"to draw"},
 "танцевать":{st:"танцу",ova:1,uz:"raqsga tushmoq",en:"to dance"},
 "путешествовать":{st:"путешеству",ova:1,uz:"sayohat qilmoq",en:"to travel"},
 "фотографировать":{st:"фотографиру",ova:1,uz:"suratga olmoq",en:"to take photos"},
 "гулять":{st:"гуля",ova:0,uz:"sayr qilmoq",en:"to walk"}
};
const VK=Object.keys(VERBS);
const form=(v,p)=>VERBS[v].st+END[p];
const wrongA=(v,p)=>VERBS[v].ova?v.slice(0,-2)+END[p]:v.slice(0,-3)+END[p];            // рисоваю / гулю
const wrongB=(v,p)=>VERBS[v].ova?v.slice(0,-3)+"у"+END[p]:v.slice(0,-2)+"а"+END[p];    // рисовую / гулаю
const SUBJ=[["Я",0],["Ты",1],["Анна",2],["Ахмад",2],["Нодира",2],["Алишер",2],["Мы",3],["Вы",4],["Они",5],["Мария и Анна",5]];
const TAIL=["дома","в парке","в городе"];
const PL5=["Я","Ты","Мы","Вы","Они"];
const BL={"рисовать":[1,2,3,4,5,6],"танцевать":[2,3,4,5,6],"путешествовать":[2,3,4,5,6,7,8],"фотографировать":[2,3,4,5,6,7,8,9],"гулять":[1,2,3,4],"хобби":[1,2,3],"часто":[2,3],"очень":[2,3]};   // проверено словарём pymorphy3: другая буква не даёт слова
const STRESSW=["рисовать","танцевать","путешествовать","фотографировать","гулять","хобби","часто","очень"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const hint=v=>I(`(${VERBS[v].uz})`,`(${VERBS[v].en})`,`(${VERBS[v].en})`);
 const B={};
 // --- форма глагола в предложении: 3 варианта, один верный
 B.form=(mode)=>{const v=pk(VK);const s=pk(SUBJ);const p=s[1];const t=pk(TAIL);const right=form(v,p);
  const useStem=mode===undefined?pk([0,1]):mode;let opts;
  const ps=sh([0,1,3,4,5,2].filter(x=>x!==p));
  if(useStem&&VERBS[v].ova){opts=[right,wrongA(v,p),form(v,ps[0])];}   // рисоваю: суффикс -ова- не сократили (объяснимая ошибка)
  else{opts=[right,form(v,ps[0]),form(v,ps[1])];}                    // формы других лиц
  opts=Array.from(new Set(opts));
  const m=mk(opts,right);
  return {t:"choice",q:[`${s[0]} ___ ${t}.`,hint(v)],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${END[p]}: ${right}.`,`«${s[0]}» — ${END[p]}: ${right}.`,`«${s[0]}» — ${END[p]}: ${right}.`)}};
 // --- окончание
 B.end=()=>{const v=pk(VK);const s=pk(SUBJ);const p=s[1];const others=sh(END.filter((e,i)=>i!==p&&e!==END[p])).slice(0,2);const m=mk([END[p],...others].map(e=>"-"+e),"-"+END[p]);
  return {t:"choice",q:[`${s[0]} ${VERBS[v].st}___`,I("Qoʻshimchani tanlang.","Choose the ending.","Выберите окончание.")],o:m.o,a:m.a,ns:1,why:Y(`«${s[0]}» — ${END[p]}: ${form(v,p)}.`,`«${s[0]}» — ${END[p]}: ${form(v,p)}.`,`«${s[0]}» — ${END[p]}: ${form(v,p)}.`)}};
 // --- кто это делает (по окончанию)
 B.who=()=>{const v=pk(VK);const p=pk([0,1,3,4,5]);const right=PL5[[0,1,3,4,5].indexOf(p)];const others=sh(PL5.filter(x=>x!==right)).slice(0,2);const m=mk([right,...others],right);
  return {t:"choice",q:[`___ ${form(v,p)} ${pk(TAIL)}.`,I("Kim qiladi?","Who does it?","Кто это делает?")],o:m.o,a:m.a,ns:1,why:Y(`«${form(v,p)}» — это «${right.toLowerCase()}».`,`«${form(v,p)}» — bu «${right.toLowerCase()}».`,`«${form(v,p)}» goes with «${right.toLowerCase()}».`)}};
 // --- я люблю + инфинитив
 B.love=(k0)=>{const k=k0===undefined?pk([0,0,1,2,3]):k0;const v=pk(VK);
  const whyI=Y("После «люблю / любишь / любит» — инфинитив (на -ть).","«люблю / любишь / любит» dan keyin — infinitiv (-ть bilan).","After «люблю / любишь / любит» — the infinitive (ending in -ть).");
  if(k===0){const others=sh(VK.filter(x=>x!==v)).slice(0,2);const m=mk([v,...others],v);return {t:"choice",q:[`Я люблю ___ .`,hint(v)],o:m.o,a:m.a,why:Y(`${v} — ${VERBS[v].en}.`,`${v} — ${VERBS[v].uz}.`,`${v} — ${VERBS[v].en}.`)}}
  if(k===1){const m=mk([v,form(v,0),form(v,3)],v);return {t:"choice",q:["— Что ты любишь делать? — Я люблю ___ ."],o:m.o,a:m.a,ns:1,why:whyI}}
  if(k===2){const n=pk(NAMES.m.concat(NAMES.f));const m=mk([v,form(v,2),form(v,5)],v);return {t:"choice",q:[`${n} любит ___ .`],o:m.o,a:m.a,ns:1,why:whyI}}
  const m=mk([v,form(v,1),form(v,4)],v);return {t:"choice",q:[`Ты любишь ___ ?`],o:m.o,a:m.a,ns:1,why:whyI}};
 // --- вопрос и ответ (только вопросы с Что / Где / Кто; ответы других видов — явно неподходящие)
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1,1,2]):k0;const v=pk(VK);const n1=pk(NAMES.m.concat(NAMES.f));const n2=pk(NAMES.m.concat(NAMES.f).filter(x=>x!==n1));
  if(k===0){const good=`Я люблю ${v}.`;const m=mk([good,`Меня зовут ${n1}.`,`Я врач.`],good);return {t:"choice",q:"— Что ты любишь делать?",o:m.o,a:m.a,why:Y("«Что любишь делать?» — «Я люблю» + инфинитив.","«Что любишь делать?» — «Я люблю» + infinitiv.","«Что любишь делать?» — «Я люблю» + the infinitive.")}}
  if(k===1){const t=pk(["в парке","в городе"]);const good=`Я ${form(v,0)} ${t}.`;const m=mk([good,`Меня зовут ${n1}.`,`Да, я ${form(v,0)}.`],good);return {t:"choice",q:`— Где ты ${form(v,1)}?`,o:m.o,a:m.a,why:Y("«Где?» — место: «в парке», «в городе», «дома».","«Где?» — joy: «в парке», «в городе», «дома».","«Где?» asks about a place: «в парке», «в городе», «дома».")}}
  const good=`${n1} ${form(v,2)} дома.`;const m=mk([good,`Меня зовут ${n2}.`,`Да, я ${form(v,0)}.`],good);return {t:"choice",q:`— Кто ${form(v,2)} дома?`,o:m.o,a:m.a,why:Y("«Кто?» — отвечаем именем: «"+n1+"».","«Кто?» — ism bilan javob beramiz: «"+n1+"».","«Кто?» — we answer with a name: «"+n1+"».")}};
 // --- отрицание «не»
 B.neg=(k0)=>{const k=k0===undefined?pk([0,1]):k0;const v=pk(VK);
  const why=Y("«Не» стоит перед глаголом и не меняется.","«Не» feʼldan oldin turadi va oʻzgarmaydi.","«Не» stands before the verb and never changes.");
  if(k===0){const p=pk([0,1,3,5]);const s2=PL5[[0,1,3,4,5].indexOf(p)];const good=`${s2} не ${form(v,p)} дома.`;const m=mk([good,`${s2} ${form(v,p)} не дома.`,`${s2} нет ${form(v,p)} дома.`],good);return {t:"choice",q:[I("Toʻgʻri gapni tanlang (inkor).","Choose the correct sentence (negative).","Выберите правильное предложение (отрицание).")],o:m.o,a:m.a,ns:1,why}}
  const good=`Я не люблю ${v}.`;const m=mk([good,`Я люблю не ${v}.`,`Я нет люблю ${v}.`],good);return {t:"choice",q:[I("Toʻgʻri gapni tanlang (inkor).","Choose the correct sentence (negative).","Выберите правильное предложение (отрицание).")],o:m.o,a:m.a,ns:1,why}};
 // --- «Да, я …» и список (знаки)
 B.da=()=>{const v=pk(VK);const good=`Да, я ${form(v,0)}.`;const m=mk([good,`Да я ${form(v,0)}.`,`Да, Я ${form(v,0)}.`],good);
  return {t:"choice",q:[I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение.")],o:m.o,a:m.a,ns:1,why:Y("После «Да» — запятая; «я» в середине предложения — с маленькой буквы.","«Да» dan keyin — vergul; gap oʻrtasida «я» — kichik harf bilan.","After «Да» — a comma; «я» in the middle of a sentence has a small letter.")}};
 B.list=()=>{const t=sh(VK).slice(0,3);const good=`Я люблю ${t[0]}, ${t[1]} и ${t[2]}.`;const m=mk([good,`Я люблю ${t[0]} ${t[1]} и ${t[2]}.`,`Я люблю ${t[0]}, ${t[1]}, и ${t[2]}.`],good);
  return {t:"choice",q:[I("Toʻgʻri yozilgan gapni tanlang.","Choose the correctly written sentence.","Выберите правильно написанное предложение.")],o:m.o,a:m.a,ns:1,why:Y("Три дела: запятая между первыми двумя, перед последним — «и» (без запятой).","Uchta ish: dastlabki ikkitasi orasida vergul, oxirgisi oldidan «и» (vergulsiz).","Three activities: a comma between the first two, and «и» (no comma) before the last.")}};
 // --- порядок слов
 const ord=(tiles,answers,end,why,q)=>({t:"order",q:q||I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:tiles,a:answers,end,why});
 const OW=Y("Порядок: кто — часто / очень / тоже — глагол — где.","Tartib: kim — часто / очень / тоже — feʼl — qayerda.","Order: who — часто / очень / тоже — verb — where.");
 B.ord=(i)=>{const k=(i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11,12]):i)%13;const v=pk(VK),n=pk(NAMES.m.concat(NAMES.f));const t=pk(["в парке","в городе"]);
  const tl2=t.split(" ");
  switch(k){
   case 0:return ord(["Я","люблю",v],`Я люблю ${v}`,".",Y("Порядок: «Я» + «люблю» + инфинитив.","Tartib: «Я» + «люблю» + infinitiv.","Order: «Я» + «люблю» + the infinitive."));
   case 1:return ord(["Я","часто",form(v,0),t],[`Я часто ${form(v,0)} ${t}`,`Я ${t} часто ${form(v,0)}`,`${t} я часто ${form(v,0)}`,`Часто я ${form(v,0)} ${t}`],".",OW);
   case 2:return ord(["Что","ты","любишь","делать"],["Что ты любишь делать"],"?",Y("Сначала «Что», потом «ты любишь делать».","Avval «Что», keyin «ты любишь делать».","First «Что», then «ты любишь делать»."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 3:return ord(["Где","ты",form(v,1)],["Где ты "+form(v,1),"Ты где "+form(v,1)],"?",Y("Сначала «Где», потом «ты» и глагол.","Avval «Где», keyin «ты» va feʼl.","First «Где», then «ты» and the verb."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 4:return ord(["Мы",form(v,3),"дома"],[`Мы ${form(v,3)} дома`,`Мы дома ${form(v,3)}`,`Дома мы ${form(v,3)}`],".",OW);
   case 5:return ord([n,"часто",form(v,2),t],[`${n} часто ${form(v,2)} ${t}`,`${n} ${t} часто ${form(v,2)}`,`${t} ${n} часто ${form(v,2)}`],".",OW);
   case 6:return ord(["Я","очень","люблю",v],`Я очень люблю ${v}`,".",Y("«очень» стоит перед «люблю».","«очень» «люблю» dan oldin turadi.","«очень» stands before «люблю»."));
   case 7:return ord(["Они","тоже",form(v,5),t],[`Они тоже ${form(v,5)} ${t}`,`Они ${t} тоже ${form(v,5)}`,`${t} они тоже ${form(v,5)}`],".",OW);
   case 8:return ord(["Ты","любишь",v],`Ты любишь ${v}`,"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 9:return ord(["Вы",form(v,4),"дома"],[`Вы ${form(v,4)} дома`,`Вы дома ${form(v,4)}`,`Дома вы ${form(v,4)}`],"?",Y("В вопросе тот же порядок; в конце «?».","Savolda ham xuddi shu tartib; oxirida «?».","The same order in a question; «?» at the end."),I("Savol tuzing.","Make a question.","Составьте вопрос."));
   case 10:return ord([n,"любит",v],`${n} любит ${v}`,".",Y("Порядок: имя + «любит» + инфинитив.","Tartib: ism + «любит» + infinitiv.","Order: a name + «любит» + the infinitive."));
   case 12:return ord(["Я","не","люблю",v],`Я не люблю ${v}`,".",Y("Порядок: «Я» + «не» + «люблю» + инфинитив.","Tartib: «Я» + «не» + «люблю» + infinitiv.","Order: «Я» + «не» + «люблю» + the infinitive."));
   default:return ord(["Я","люблю",v,"дома"],[`Я люблю ${v} дома`,`Я дома люблю ${v}`,`Дома я люблю ${v}`],".",Y("Порядок: «Я люблю» + инфинитив + место.","Tartib: «Я люблю» + infinitiv + joy.","Order: «Я люблю» + the infinitive + the place."));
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
const R=E.rng(25);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["end","Окончания и «кто»","Qoʻshimchalar va «kim»","Endings and «who»"],["form","Форма глагола","Feʼl shakli","The verb form"],["love","Любить и «не»","Любить va «не»","«Любить» and «не»"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<400){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (13)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. окончания и «кто» (14): 7 окончаний, 7 «кто»
 addN("end",7,()=>BT_.end());addN("end",7,()=>BT_.who());
 // 3. форма глагола (14): 6 неверная основа, 8 неверное лицо
 addN("form",6,()=>BT_.form(1));addN("form",8,()=>BT_.form(0));
 // 4. я люблю + инфинитив (14)
 addN("love",4,()=>BT_.love(0));addN("love",3,()=>BT_.love(1));addN("love",2,()=>BT_.love(2));addN("love",2,()=>BT_.love(3));addN("love",3,()=>BT_.neg());
 // 5. вопрос и ответ (13): Что 4, Где 5, Кто 4
 addN("qa",4,()=>BT_.qa(0));addN("qa",5,()=>BT_.qa(1));addN("qa",4,()=>BT_.qa(2));
 // 6. порядок слов (13: все схемы)
 addN("ord",13,i=>BT_.ord(i));
 // 7. буквы и ударение (14)
 addN("let",7,()=>BT_.blank());
 shT(STRESSW).slice(0,7).forEach(x=>out.push(Object.assign({g:"let"},BT_.stress(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<40;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)))break}T.push(o)};
 [()=>B.form(1),()=>B.form(0),()=>B.form(),B.end,B.who,B.neg,()=>B.love(0),()=>B.love(1),()=>B.love(2),()=>B.qa(1),()=>B.qa(rnd([0,2])),B.da,B.list].forEach(add);
 add(()=>B.ord(rnd([0,1,2,3,4,5,6,7,8,9])));
 add(()=>B.ord(rnd([1,3,4,5,7,10])));
 {const x=rnd(Object.keys(BL).filter(k=>BL[k]));const w=findW(x);T.push({t:"type",q:[I("Rus tilida yozing (maslahat — tarjima):","Write it in Russian (hint — the translation):","Напишите по-русски (подсказка — перевод):"),"___"],a:[x],hi:idxW(x),ns:1,why:Y(ac(w[0])+".")})}
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я люблю рисовать. Я часто рисую дома. Меня зовут Алишер. Я люблю гулять. Я часто гуляю в парке. Я тоже люблю фотографировать. Я не люблю танцевать. Меня зовут Кейт. Я очень люблю путешествовать. Я часто фотографирую в городе.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира любит рисовать.",0,Y("В тексте: «Меня зовут Нодира. Я люблю рисовать».","Matnda: «Меня зовут Нодира. Я люблю рисовать».","In the text: «Меня зовут Нодира. Я люблю рисовать»."));
 tf("Алишер любит танцевать.",1,Y("В тексте: «Я не люблю танцевать».","Matnda: «Я не люблю танцевать».","In the text: «Я не люблю танцевать»."));
 tf("Кейт часто фотографирует дома.",1,Y("В тексте: «Я часто фотографирую в городе».","Matnda: «Я часто фотографирую в городе».","In the text: «Я часто фотографирую в городе»."));
 tf("Алишер любит фотографировать.",0,Y("В тексте: «Меня зовут Алишер … Я тоже люблю фотографировать».","Matnda: «Меня зовут Алишер … Я тоже люблю фотографировать».","In the text: «Меня зовут Алишер … Я тоже люблю фотографировать»."));
 tf("Нодира часто рисует в парке.",1,Y("В тексте: «Я часто рисую дома».","Matnda: «Я часто рисую дома».","In the text: «Я часто рисую дома»."));
 tf("Кейт любит путешествовать.",0,Y("В тексте: «Меня зовут Кейт. Я очень люблю путешествовать».","Matnda: «Меня зовут Кейт. Я очень люблю путешествовать».","In the text: «Меня зовут Кейт. Я очень люблю путешествовать»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["«Я часто гуляю в парке.»",I("Bu kim?","Who is this?","Кто это?")],["Нодира","Алишер","Кейт"],1,Y("В парке гуляет Алишер.","Parkda Alisher sayr qiladi.","Alisher walks in the park."));
 c(["«Я часто рисую дома.»",I("Bu kim?","Who is this?","Кто это?")],["Нодира","Алишер","Кейт"],0,Y("Дома рисует Нодира.","Uyda Nodira rasm chizadi.","Nodira draws at home."));
 c(["«Я часто фотографирую в городе.»",I("Bu kim?","Who is this?","Кто это?")],["Нодира","Алишер","Кейт"],2,Y("В городе фотографирует Кейт.","Shaharda Keyt suratga oladi.","Kate takes photos in the city."));
 c(["Кто очень любит путешествовать?"],["Нодира","Алишер","Кейт"],2,Y("Путешествовать любит Кейт.","Sayohat qilishni Keyt yaxshi koʻradi.","Kate likes to travel."));
 c(["Что любит делать Нодира?"],["рисовать","гулять","путешествовать"],0,Y("Нодира любит рисовать.","Nodira rasm chizishni yaxshi koʻradi.","Nodira likes to draw."));
 c(["Где Алишер часто гуляет?"],["дома","в парке","в городе"],1,Y("«Я часто гуляю в парке».","«Я часто гуляю в парке».","«Я часто гуляю в парке»."));
 c(["Где Нодира часто рисует?"],["в парке","в городе","дома"],2,Y("«Я часто рисую дома».","«Я часто рисую дома».","«Я часто рисую дома»."));
 c(["Где Кейт часто фотографирует?"],["дома","в парке","в городе"],2,Y("«Я часто фотографирую в городе».","«Я часто фотографирую в городе».","«Я часто фотографирую в городе»."));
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

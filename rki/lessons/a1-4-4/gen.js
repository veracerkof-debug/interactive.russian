/* Генераторы урока A1-4.4: тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ; прилагательные только в именительном падеже; сочетания подобраны по смыслу (ADJ → допустимые существительные).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ввод и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");                       // команды с ударением: Вы'берите → Вы́берите
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// существительные: [Кто? Что?, мн. число (или "" — нет), род m/f/n, группа]
// группы: r — комнаты и места, f — мебель, t — техника и лампа, s — мелкие вещи, w — стены, окна, двери, пол
const NO=[
 ["стол","столы","m","f"],["стул","стулья","m","f"],["шкаф","шкафы","m","f"],["диван","","m","f"],["кровать","","f","f"],["кресло","кресла","n","f"],["полка","полки","f","f"],
 ["комната","комнаты","f","r"],["кухня","","f","r"],["спальня","","f","r"],["квартира","квартиры","f","r"],["коридор","","m","r"],["кабинет","","m","r"],["балкон","","m","r"],
 ["телефон","","m","t"],["телевизор","","m","t"],["холодильник","","m","t"],["лампа","лампы","f","t"],
 ["тарелка","тарелки","f","s"],["стакан","стаканы","m","s"],["книга","книги","f","s"],["картина","картины","f","s"],
 ["стена","","f","w"],["окно","окна","n","w"],["дверь","двери","f","w"],["пол","","m","w"]
];
const NN=NO.map(n=>({nom:n[0],pl:n[1],g:n[2],gr:n[3]}));
const nn=nom=>NN.find(n=>n.nom===nom);
const NPL=NN.filter(n=>n.pl);
// прилагательные: [он, она, оно, они, допустимые существительные]
const ROOMS=["комната","кухня","спальня","квартира","коридор","кабинет","балкон"];
const ALLN=NN.map(n=>n.nom);
const AD=[
 ["большой","большая","большое","большие",ALLN],
 ["маленький","маленькая","маленькое","маленькие",ALLN],
 ["новый","новая","новое","новые",ALLN],
 ["старый","старая","старое","старые",ALLN],
 ["красивый","красивая","красивое","красивые",ALLN.filter(x=>x!=="пол")],
 ["хороший","хорошая","хорошее","хорошие",ALLN.filter(x=>x!=="пол")],
 ["плохой","плохая","плохое","плохие",ALLN.filter(x=>x!=="пол")],
 ["светлый","светлая","светлое","светлые",ROOMS.concat(["стол","стул","шкаф","диван","кресло","кровать","полка","стена","дверь","пол"])],
 ["тёмный","тёмная","тёмное","тёмные",ROOMS.concat(["стол","стул","шкаф","диван","кресло","кровать","полка","стена","дверь","пол"])],
 ["чистый","чистая","чистое","чистые",ROOMS.concat(["стол","стул","пол","стена","окно","тарелка","стакан","кровать","дверь"])],
 ["удобный","удобная","удобное","удобные",["кресло","диван","кровать","стул","стол","комната","квартира","кухня","спальня","кабинет"]],
 ["белый","белая","белое","белые",["стена","стол","стул","шкаф","диван","кресло","телефон","телевизор","холодильник","лампа","тарелка","дверь","кровать","полка","окно","стакан"]],
 ["чёрный","чёрная","чёрное","чёрные",["стена","стол","стул","шкаф","диван","кресло","телефон","телевизор","холодильник","лампа","тарелка","дверь","кровать","полка","окно","стакан"]]
];
const AI={m:0,f:1,n:2,p:3};
const QW=["какой","какая","какое","какие"];
const DEM={m:"этот",f:"эта",n:"это",p:"эти"};
const PRON={m:"Он",f:"Она",n:"Оно",p:"Они"};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const gk=(n,pl)=>pl?"p":n.g;                              // род/число формы
const nf=(n,pl)=>pl?n.pl:n.nom;                           // форма существительного
const af=(a,k)=>a[AI[k]];                                 // форма прилагательного
// пары-антонимы (только эти): [слово, наоборот]
const ANT=[["большой","маленький"],["маленький","большой"],["новый","старый"],["старый","новый"],["светлый","тёмный"],["тёмный","светлый"],["хороший","плохой"],["плохой","хороший"],["белый","чёрный"],["чёрный","белый"]];
const ANTBAD={"светлый":["чёрный"],"белый":["тёмный"],"тёмный":["белый"],"чёрный":["светлый"]};   // не ставим в варианты: могут сойти за верные
// слова для задания на ударение
const STW=["красивая","красивое","красивые","большая","большое","большие","плохая","плохое","плохие","хорошая","хорошее","хорошие","удобная","удобное","удобные","светлая","светлое","старая","новая","новое","маленькая","чистая","белая","какая","какое","какие"];
const STP={красивая:"краси'вая",красивое:"краси'вое",красивые:"краси'вые",большая:"больша'я",большое:"большо'е",большие:"больши'е",плохая:"плоха'я",плохое:"плохо'е",плохие:"плохи'е",хорошая:"хоро'шая",хорошее:"хоро'шее",хорошие:"хоро'шие",удобная:"удо'бная",удобное:"удо'бное",удобные:"удо'бные",светлая:"све'тлая",светлое:"све'тлое",старая:"ста'рая",новая:"но'вая",новое:"но'вое",маленькая:"ма'ленькая",чистая:"чи'стая",белая:"бе'лая",какая:"кака'я",какое:"како'е",какие:"каки'е"};
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // случайная пара «прилагательное + существительное» (число — по возможности)
 const pair=(a0,pl0)=>{const a=a0||pk(AD);let nom=pk(a[4]);let n=nn(nom);let pl=pl0===undefined?(n.pl&&pk([0,0,1])===1):pl0&&!!n.pl;if(pl0&&!n.pl){const c=a[4].map(nn).filter(x=>x.pl);n=pk(c);pl=true}return {a,n,pl,k:gk(n,pl)}};
 const whyK=(n,k)=>Y(`«${n.nom}» — ${["он","она","оно","они"][AI[k]]}: ${["какой","какая","какое","какие"][AI[k]]}.`,`«${n.nom}» — ${["он","она","оно","они"][AI[k]]}: ${["какой","какая","какое","какие"][AI[k]]}.`,`«${n.nom}» — ${["он","она","оно","они"][AI[k]]}: ${["какой","какая","какое","какие"][AI[k]]}.`);
 // --- вопросительное слово
 B.qw=(n0,pl0)=>{const n=n0||pk(NN);const pl=pl0===undefined?(!!n.pl&&pk([0,1])===1):pl0&&!!n.pl;const k=gk(n,pl);const m=mk(QW,QW[AI[k]]);
  return {t:"choice",q:[I(CH+". Soʻroq soʻzini tanlang.",CH+". Choose the question word.",CH+". Выберите вопросительное слово."),`___ ${nf(n,pl)}?`],o:m.o,a:m.a,why:whyK({nom:nf(n,pl)},k)}};
 // --- выбрать форму прилагательного
 B.fm=(a0)=>{const {a,n,pl,k}=pair(a0);const forms=[a[0],a[1],a[2],a[3]];const m=mk(forms,af(a,k));const pred=pk([0,1,2])===0;
  const body=pred?`${cap(nf(n,pl))} ___.`:`Это ___ ${nf(n,pl)}.`;
  return {t:"choice",q:[I(CH+". Sifatning toʻgʻri shaklini tanlang.",CH+". Choose the correct form of the adjective.",CH+". Выберите правильную форму прилагательного."),body],o:m.o,a:m.a,
   why:Y(`«${n.nom}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`)}};
 // --- вписать форму прилагательного
 B.wr=(a0)=>{const {a,n,pl,k}=pair(a0);
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`Это ___ ${nf(n,pl)}. (${a[0]})`],a:[af(a,k)],ns:1,
   why:Y(`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${af(a,k)}.`)}};
 // --- вписать окончание
 B.en=(a0)=>{const {a,n,pl,k}=pair(a0);const stem=a[0].replace(/(ый|ой|ий)$/,"");const form=af(a,k);const end=form.slice(stem.length);
  return {t:"type",q:[I(VS+". Oxirini yozing.",VS+". Write the ending.",VS+". Впишите окончание."),`${stem}__ ${nf(n,pl)}`],a:[end],ns:1,
   why:Y(`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${form}. Окончание — -${end}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${form}. Oxiri — -${end}.`,`«${nf(n,pl)}» — ${["он","она","оно","они"][AI[k]]}: ${form}. The ending is -${end}.`)}};
 // --- во множественное число
 B.pl=(a0)=>{const a=a0||pk(AD);const cand=a[4].map(nn).filter(x=>x.pl&&x.g!==undefined);const n=pk(cand);const k=n.g;
  const right=`${a[3]} ${n.pl}`;const opts=[right,`${af(a,k)} ${n.pl}`,`${a[3]} ${n.nom}`,`${a[k==="m"?1:0]} ${n.pl}`];
  const uniq=[...new Set(opts)];while(uniq.length<4){const x=pk(AD);const c=`${x[3]} ${n.nom}`;if(!uniq.includes(c))uniq.push(c)}
  const m=mk(uniq.slice(0,4),right);
  return {t:"choice",q:[I(CH+". Koʻplikni tanlang: "+`${af(a,k)} ${n.nom}`+".",CH+". Choose the plural: "+`${af(a,k)} ${n.nom}`+".",CH+". Выберите множественное число: "+`${af(a,k)} ${n.nom}`+"."),`${af(a,k)} ${n.nom} → ___`],o:m.o,a:m.a,
   why:Y(`Во множественном числе: ${right}. У всех прилагательных — одно окончание: ${a[3]}.`,`Koʻplikda: ${right}. Hamma sifatlarda oxiri bir xil: ${a[3]}.`,`In the plural: ${right}. All adjectives have the same ending: ${a[3]}.`)}};
 // --- вопрос и ответ
 B.qa=(a0)=>{const {a,n,pl,k}=pair(a0);const ans=["m","f","n","p"].map(x=>`${PRON[x]} ${af(a,x)}.`);const r=ans[AI[k]];const m=mk(ans,r);
  return {t:"choice",q:[I(CH+". Javobni tanlang.",CH+". Choose the answer.",CH+". Выберите ответ."),`— ${cap(QW[AI[k]])} это ${nf(n,pl)}? — ___`],o:m.o,a:m.a,
   why:Y(`«${cap(nf(n,pl))}» — ${["он","она","оно","они"][AI[k]]}. Ответ: ${r}`,`«${cap(nf(n,pl))}» — ${["он","она","оно","они"][AI[k]]}. Javob: ${r}`,`«${cap(nf(n,pl))}» — ${["он","она","оно","они"][AI[k]]}. The answer: ${r}`)}};
 // --- наоборот
 B.opp=(x0)=>{const x=x0||pk(ANT);const bad=ANTBAD[x[0]]||[];const pool=AD.map(a=>a[0]).filter(w=>w!==x[0]&&w!==x[1]&&!bad.includes(w)&&!(ANT.find(p=>p[0]===x[0]&&p[1]===w))&&ANT.every(p=>!(p[0]===w&&p[1]===x[0])));
  const m=mk([x[1],...sh(pool).slice(0,3)],x[1]);
  return {t:"choice",q:[I(CH+". Teskari soʻzni tanlang: "+x[0]+".",CH+". Choose the opposite word: "+x[0]+".",CH+". Выберите слово наоборот: "+x[0]+"."),`${x[0]} — ___`],o:m.o,a:m.a,
   why:Y(`${x[0]} — ${x[1]}.`,`${x[0]} — ${x[1]}.`,`${x[0]} — ${x[1]}.`)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing.","Make a sentence.","Составьте предложение.");
 B.ord=(k0)=>{const {a,n,pl,k}=pair();const kk=k0===undefined?pk([0,1]):k0%2;
  const why=Y("Порядок: «Это» + прилагательное + существительное; или «Этот / Эта / Это / Эти» + существительное + прилагательное.","Tartib: «Это» + sifat + ot; yoki «Этот / Эта / Это / Эти» + ot + sifat.","Order: «Это» + adjective + noun; or «Этот / Эта / Это / Эти» + noun + adjective.");
  if(kk===0)return {t:"order",q:ordQ,w:["это",af(a,k),nf(n,pl)],a:[`Это ${af(a,k)} ${nf(n,pl)}`,`Это ${nf(n,pl)} ${af(a,k)}`],end:".",why};
  return {t:"order",q:ordQ,w:[DEM[k],nf(n,pl),af(a,k)],a:[`${cap(DEM[k])} ${nf(n,pl)} ${af(a,k)}`,`${cap(DEM[k])} ${af(a,k)} ${nf(n,pl)}`],end:".",why}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STW);const p=STP[x];const raw=x;const at=p.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:/^(больш|плох|как)/.test(raw)?Y("Правильно: "+right+". Ударение на окончании: большой — большая — большое — большие.","Toʻgʻri: "+right+". Urgʻu oxirida: большой — большая — большое — большие.","Correct: "+right+". The stress is on the ending: большой — большая — большое — большие."):Y("Правильно: "+right+". Ударение не двигается: новый — новая — новое — новые.","Toʻgʻri: "+right+". Urgʻu koʻchmaydi: новый — новая — новое — новые.","Correct: "+right+". The stress does not move: новый — новая — новое — новые.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(44);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["qw","Какой? Какая?","Какой? Какая?","Какой? Какая?"],["fm","Выбери форму","Shaklni tanlang","Choose the form"],["wr","Впиши форму","Shaklni yozing","Type the form"],["en","Окончание","Oxiri","The ending"],["pl","Много предметов","Koʻplik","The plural"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["opp","Наоборот","Teskarisi","The opposite"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<800){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (14)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. какой? какая? (14 разных существительных, 4 — во мн. числе)
 shT(NN).slice(0,14).forEach((n,i)=>out.push(Object.assign({g:"qw"},BT_.qw(n,i%4===3&&!!n.pl))));
 // 3. выбери форму (по одному на прилагательное)
 shT(AD).slice(0,13).forEach(a=>out.push(Object.assign({g:"fm"},BT_.fm(a))));
 // 4. впиши форму
 addN("wr",14,i=>BT_.wr(AD[i%AD.length]));
 // 5. окончание
 addN("en",14,i=>BT_.en(AD[(i+3)%AD.length]));
 // 6. множественное число
 addN("pl",12,i=>BT_.pl(AD[(i+1)%AD.length]));
 // 7. вопрос и ответ
 addN("qa",12,i=>BT_.qa(AD[(i+5)%AD.length]));
 // 8. наоборот (10 пар)
 shT(ANT).forEach(x=>out.push(Object.assign({g:"opp"},BT_.opp(x))));
 // 9. порядок слов
 addN("ord",12,i=>BT_.ord(i));
 // 10. ударение
 shT(STW).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.qw(),()=>B.qw(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.wr(),()=>B.wr(),()=>B.en(),()=>B.en(),()=>B.pl(),()=>B.qa(),()=>B.qa(),()=>B.opp(),()=>B.ord(0),()=>B.ord(1),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Это моя квартира. Она маленькая, но светлая. Кухня большая и красивая. Стол белый, а стулья чёрные. В комнате новый диван и старое кресло. Диван удобный, а кресло плохое. Окна большие. Это мой брат Алишер. Его комната маленькая и тёмная. Стол старый, а лампа новая. Кровать удобная.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Квартира большая.",1,Y("В тексте: «Она маленькая, но светлая».","Matnda: «Она маленькая, но светлая».","In the text: «Она маленькая, но светлая»."));
 tf("Стулья белые.",1,Y("В тексте: «Стол белый, а стулья чёрные».","Matnda: «Стол белый, а стулья чёрные».","In the text: «Стол белый, а стулья чёрные»."));
 tf("Кухня большая и красивая.",0,Y("В тексте: «Кухня большая и красивая».","Matnda: «Кухня большая и красивая».","In the text: «Кухня большая и красивая»."));
 tf("Кресло удобное.",1,Y("В тексте: «Диван удобный, а кресло плохое».","Matnda: «Диван удобный, а кресло плохое».","In the text: «Диван удобный, а кресло плохое»."));
 tf("Диван новый.",0,Y("В тексте: «В комнате новый диван».","Matnda: «В комнате новый диван».","In the text: «В комнате новый диван»."));
 tf("Алишер: комната тёмная.",0,Y("В тексте: «Его комната маленькая и тёмная».","Matnda: «Его комната маленькая и тёмная».","In the text: «Его комната маленькая и тёмная»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Какая квартира?"],["Большая и тёмная.","Маленькая и светлая.","Новая и тёмная."],1,W("В тексте: «Она маленькая, но светлая».","Matnda: «Она маленькая, но светлая».","In the text: «Она маленькая, но светлая»."));
 c(["Какая кухня?"],["Маленькая и белая.","Старая и красивая.","Большая и красивая."],2,W("В тексте: «Кухня большая и красивая».","Matnda: «Кухня большая и красивая».","In the text: «Кухня большая и красивая»."));
 c(["Какой стол на кухне?"],["Чёрный.","Белый.","Старый."],1,W("В тексте: «Стол белый, а стулья чёрные».","Matnda: «Стол белый, а стулья чёрные».","In the text: «Стол белый, а стулья чёрные»."));
 c(["Какое кресло?"],["Новое и удобное.","Белое.","Старое и плохое."],2,W("В тексте: «В комнате новый диван и старое кресло». «Кресло плохое».","Matnda: «В комнате новый диван и старое кресло». «Кресло плохое».","In the text: «В комнате новый диван и старое кресло». «Кресло плохое»."));
 c(["Какие окна?"],["Большие.","Маленькие.","Новые."],0,W("В тексте: «Окна большие».","Matnda: «Окна большие».","In the text: «Окна большие»."));
 c(["Алишер: какая комната?"],["Большая и светлая.","Новая и белая.","Маленькая и тёмная."],2,W("В тексте: «Его комната маленькая и тёмная».","Matnda: «Его комната маленькая и тёмная».","In the text: «Его комната маленькая и тёмная»."));
 c(["Алишер: какая лампа?"],["Старая.","Новая.","Чёрная."],1,W("В тексте: «Стол старый, а лампа новая».","Matnda: «Стол старый, а лампа новая».","In the text: «Стол старый, а лампа новая»."));
 c(["Алишер: какая кровать?"],["Старая.","Удобная.","Плохая."],1,W("В тексте: «Кровать удобная».","Matnda: «Кровать удобная».","In the text: «Кровать удобная»."));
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
 debug:{bank,buildTRKI,resolve,NN,AD,ANT,STW}
};
});

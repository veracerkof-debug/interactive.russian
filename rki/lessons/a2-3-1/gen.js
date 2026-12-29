/* Генераторы урока A2-3.1 «Вижу книги, вижу друзей» (модуль A2-3 «Кого? Что?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Формула урока: вижу: неодушевлённое — как в именительном (книги); одушевлённое — как в родительном (друзей).
   Варианты — только настоящие слова: верная форма, «чужая» форма мн. ч. (для неодушевлённого — родительный, для одушевлённого — именительный) и именительный падеж ед. ч.; в основе вопроса всегда «(мн. ч.)», поэтому единственное число неверно (у неодушевлённых «вижу стол» тоже верно, но здесь требуется множественное). «Искать» с неодушевлёнными не берётся (допустим и родительный).
   Не берутся: «ждать» с неодушевлёнными (ждать письма — родительный), «девушка» с «ждать» (жду девушки — родительный ед.), «учитель» среди неверных вариантов («учителя» — и мн. ч., и вин. ед.), числа при вин. п. (после 5 — родительный), прилагательные и время (уроки 3.2–3.3).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки в словах ставит движок по словарю урока (LESSON.stress); в изолированных вопросах на ударение — явные знаки. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INQ=IN("Вы'берите вопро'с.","Savolni tanlang.","Choose the question.");
const INK=IN("Вы'берите: «кто?» и'ли «что?».","Tanlang: «кто?» (kim?) yoki «что?» (nima?).","Choose: «кто?» (who?) or «что?» (what?).");
const INB=IN("Вы'берите пра'вильную фо'рму глаго'ла.","Felning toʻgʻri shaklini tanlang.","Choose the correct form of the verb.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные: существительные (им. ед. · им. мн. · род. мн.) и глаголы ---------- */
// неодушевлённые: род. мн. из A2-2.3 (книг, столов, окон, слов, тетрадей, билетов, магазинов, уроков, словарей); verbs — какие глаголы с ними по смыслу
const INAN=[
 {s:"книга",n:"книги",g:"книг",v:["читать","покупать","любить","видеть"]},
 {s:"стол",n:"столы",g:"столов",v:["видеть","покупать"]},
 {s:"окно",n:"окна",g:"окон",v:["видеть"]},
 {s:"слово",n:"слова",g:"слов",v:["знать","читать"]},
 {s:"тетрадь",n:"тетради",g:"тетрадей",v:["покупать","видеть"]},
 {s:"билет",n:"билеты",g:"билетов",v:["покупать","видеть"]},
 {s:"магазин",n:"магазины",g:"магазинов",v:["видеть","знать"]},
 {s:"урок",n:"уроки",g:"уроков",v:["знать"]},
 {s:"словарь",n:"словари",g:"словарей",v:["покупать","читать","видеть"]}
];
// одушевлённые: форма вин. мн. = род. мн.; «учитель» — только в заданиях на ввод (ex: nm учителя совпадает с вин. ед.)
const ANIM=[
 {s:"друг",n:"друзья",g:"друзей",v:["видеть","знать","любить","ждать","приглашать","искать"]},
 {s:"студент",n:"студенты",g:"студентов",v:["видеть","знать","ждать","приглашать","искать"]},
 {s:"ребёнок",n:"дети",g:"детей",v:["видеть","знать","любить","ждать"]},
 {s:"человек",n:"люди",g:"людей",v:["видеть","знать","любить","ждать","приглашать"]},
 {s:"врач",n:"врачи",g:"врачей",v:["видеть","знать","ждать","искать"]},
 {s:"ученик",n:"ученики",g:"учеников",v:["видеть","знать","любить","ждать","приглашать"]},
 {s:"девушка",n:"девушки",g:"девушек",v:["видеть","знать","приглашать"]}
];
const ANIM_V=ANIM.concat([{s:"учитель",n:"учителя",g:"учителей",v:["видеть","знать","ждать","приглашать"],vf:1}]);
const CONJ={видеть:["вижу","видишь","видит","видим","видите","видят"],знать:["знаю","знаешь","знает","знаем","знаете","знают"],любить:["люблю","любишь","любит","любим","любите","любят"],покупать:["покупаю","покупаешь","покупает","покупаем","покупаете","покупают"],ждать:["жду","ждёшь","ждёт","ждём","ждёте","ждут"],приглашать:["приглашаю","приглашаешь","приглашает","приглашаем","приглашаете","приглашают"],читать:["читаю","читаешь","читает","читаем","читаете","читают"],искать:["ищу","ищешь","ищет","ищем","ищете","ищут"]};
const SUBJ=[["я",0],["ты",1],["он",2],["она",2],["мы",3],["вы",4],["они",5],["Нодира",2],["Ахмад",2],["Кейт",2],["Мария",2]];
const pairs=(arr)=>{const o=[];arr.forEach(n=>n.v.forEach(v=>o.push([n,v])));return o};
const PI=pairs(INAN),PA=pairs(ANIM);
const STRS=["друзе'й","студе'нтов","дете'й","люде'й","учителе'й","де'вушек","ученико'в","кни'ги","столы'","иска'ть","ищу'","ви'деть","приглаша'ть","враче'й"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const subj=(npair)=>{const sj=pk(SUBJ);const f=CONJ[npair[1]][sj[1]];return {sj:sj[0],f,pe:sj[1]}};
 const pickP=(anim)=>pk(anim?PA:PI);
 const stem=(sj,f)=>`${cap(sj)} ${f} … (мн. ч.)`;
 const whyO=(anim,n)=>anim?Y(`Кто? Люди — как в родительном: ${n.g}.`,`Kim? Jonli — родительный kabi: ${n.g}.`,`Who? An animate word — like the genitive: ${n.g}.`):Y(`Что? Вещи — как в именительном: ${n.n}.`,`Nima? Jonsiz — именительный kabi: ${n.n}.`,`What? A thing — like the nominative: ${n.n}.`);
 const B={};
 // --- кто? или что?
 B.kn=(x)=>{const anim=x!==undefined?x:pk([0,1]);const n=pk(anim?ANIM_V:INAN);const r=anim?"Кто?":"Что?";const o=["Кто?","Что?"];const s=sh(o);
  return {t:"choice",q:[INK,n.s],o:s,a:s.indexOf(r),why:anim?Y(`${cap(n.s)} — это человек: кто?`,`${cap(n.s)} — odam: kim?`,`${cap(n.s)} is a person: who?`):Y(`${cap(n.s)} — это вещь: что?`,`${cap(n.s)} — narsa: nima?`,`${cap(n.s)} is a thing: what?`)}};
 // --- вставь форму после глагола (3 варианта): неодушевлённое / одушевлённое
 const FORM=(anim)=>{const [n,v]=pickP(anim);const x=subj([n,v]);const good=anim?n.g:n.n;const bad=anim?n.n:n.g;const m=mk([good,bad,n.s],good);
  return {t:"choice",q:[INF,stem(x.sj,x.f)],o:m.o,a:m.a,why:whyO(anim,n)}};
 B.ia=()=>FORM(false);
 B.an=()=>FORM(true);
 // --- правильное предложение (3 предложения)
 B.sn=()=>{const anim=pk([0,1]);const [n,v]=pickP(anim);const x=subj([n,v]);const good=anim?n.g:n.n;const bad=anim?n.n:n.g;
  const f=w=>`${cap(x.sj)} ${x.f} ${w}.`;const m=mk([f(good),f(bad),f(n.s)],f(good));
  return {t:"choice",q:[INS,"(мн. ч.)"],o:m.o,a:m.a,why:Y(`${f(good)} ${anim?"Люди — как в родительном.":"Вещи — как в именительном."}`,`${f(good)} ${anim?"Jonli — родительный kabi.":"Jonsiz — именительный kabi."}`,`${f(good)} ${anim?"People — like the genitive.":"Things — like the nominative."}`)}};
 // --- вопрос: кого? что?
 const QV={видеть:"видишь",знать:"знаешь",любить:"любишь",покупать:"покупаешь",приглашать:"приглашаешь",читать:"читаешь",искать:"ищешь"};
 B.qs=()=>{const anim=pk([0,1]);let n,v;do{[n,v]=pickP(anim)}while(!QV[v]);const r=anim?"Кого":"Что";const m=mk(["Что","Кого","Кто"],r);const ans=`Я ${CONJ[v][0]} ${anim?n.g:n.n}.`;
  return {t:"choice",q:[INQ,`— … ты ${QV[v]}? — ${ans}`],o:m.o,a:m.a,why:anim?Y(`${cap(n.g)} — люди: «Кого ты ${QV[v]}?»`,`${cap(n.g)} — odamlar: «Кого ты ${QV[v]}?»`,`${cap(n.g)} are people: «Кого ты ${QV[v]}?»`):Y(`${cap(n.n)} — вещи: «Что ты ${QV[v]}?»`,`${cap(n.n)} — narsalar: «Что ты ${QV[v]}?»`,`${cap(n.n)} are things: «Что ты ${QV[v]}?»`)}};
 // --- форма глагола по подлежащему (3 варианта)
 B.vb=()=>{const anim=pk([0,1]);const [n,v]=pickP(anim);const sj=pk(SUBJ);const f=CONJ[v][sj[1]];const others=sh(CONJ[v].filter((x,i)=>x!==f&&i!==sj[1]&&CONJ[v][sj[1]]!==x)).slice(0,2);const m=mk([f,...others],f);const obj=anim?n.g:n.n;
  return {t:"choice",q:[INB,`${cap(sj[0])} … ${obj}. (${v})`],o:m.o,a:m.a,why:Y(`${cap(sj[0])} → ${f}: ${cap(sj[0])} ${f} ${obj}.`,`${cap(sj[0])} → ${f}: ${cap(sj[0])} ${f} ${obj}.`,`${cap(sj[0])} → ${f}: ${cap(sj[0])} ${f} ${obj}.`)}};
 // --- впиши форму (ввод): слово в скобках — им. мн.
 B.vf=()=>{const anim=pk([0,1]);const arr=anim?ANIM_V:INAN;const n=pk(arr);const v=pk(n.v);const x=subj([n,v]);const ans=anim?n.g:n.n;
  return {t:"type",q:[INV,`${cap(x.sj)} ${x.f} … (${n.n})`],a:[ans],why:whyO(anim,n)}};
 // --- порядок слов (допустимы все естественные порядки)
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2]);
  if(k===0){const anim=pk([0,1]);const [n,v]=pickP(anim);const sj=pk([["я",0],["мы",3],["они",5],["Нодира",2],["Ахмад",2],["Кейт",2],["Мария",2]]);const f=CONJ[v][sj[1]];const o=anim?n.g:n.n;
   return {t:"order",q:INO,w:[cap(sj[0]),f,o],a:[`${cap(sj[0])} ${f} ${o}`,`${cap(sj[0])} ${o} ${f}`,`${cap(o)} ${sj[0]} ${f}`],end:".",why:Y("Порядок: кто + что делает + кого / что.","Tartib: kim + nima qiladi + kimni / nimani.","Order: who + what he does + whom / what.")}}
  if(k===1){let n,v;do{[n,v]=pickP(pk([0,1]))}while(!QV[v]);const anim=ANIM.includes(n);
   return {t:"order",q:INO,w:[anim?"Кого":"Что","ты",QV[v]],a:[`${anim?"Кого":"Что"} ты ${QV[v]}`,`${anim?"Кого":"Что"} ${QV[v]} ты`],end:"?",why:Y("Вопрос: кого / что + ты + глагол.","Savol: кого / что + ты + fel.","A question: кого / что + ты + the verb.")}}
  const a1=pk(ANIM),i1=pk(INAN);const v1=pk(i1.v.filter(x=>CONJ[x])),v2=pk(a1.v);const sj=pk([["я",0],["мы",3],["Нодира",2],["Ахмад",2],["Кейт",2],["Мария",2]]);
  const f1=CONJ[v1][sj[1]],f2=CONJ[v2][sj[1]];
  return {t:"order",q:INO,w:[cap(sj[0]),f1,i1.n,"и",f2,a1.g],a:[`${cap(sj[0])} ${f1} ${i1.n} и ${f2} ${a1.g}`,`${cap(sj[0])} ${f2} ${a1.g} и ${f1} ${i1.n}`],end:".",why:Y("Два действия: вещи — как в именительном, люди — как в родительном.","Ikkita harakat: narsalar — именительный kabi, odamlar — родительный kabi.","Two actions: things — like the nominative, people — like the genitive.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(103);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["kn","Кто? Что?","Kim? Nima?","Who? What?"],["ia","Что? Книги, окна","Nima? Книги, окна (jonsiz)","What? Книги, окна (things)"],["an","Кого? Друзей, студентов","Kimni? Друзей, студентов (jonli)","Whom? Друзей, студентов (people)"],["sn","Выберите предложение","Gapni tanlang","Choose the sentence"],["qs","Кого? Что? Вопрос","Кого? Что? Savol","Кого? Что? The question"],["vb","Глагол: я, ты, он …","Fel: я, ты, он …","The verb: я, ты, он …"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*8){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"")+(o.o?o.o.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("kn",14,k=>BT_.kn(k%2));
 addN("ia",14,()=>BT_.ia());
 addN("an",14,()=>BT_.an());
 addN("sn",14,()=>BT_.sn());
 addN("qs",14,()=>BT_.qs());
 addN("vb",14,()=>BT_.vb());
 addN("vf",14,()=>BT_.vf());
 addN("ord",14,k=>BT_.ord(k%3));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.kn(),()=>B.ia(),()=>B.ia(),()=>B.an(),()=>B.an(),()=>B.sn(),()=>B.sn(),()=>B.qs(),()=>B.qs(),()=>B.vb(),()=>B.vb(),()=>B.vf(),()=>B.vf(),()=>B.ord(0),()=>B.ord(rnd([1,2])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Я студентка. Сегодня я в библиотеке. Я ищу книги и словари. Я читаю книги каждый день. В библиотеке я вижу студентов. Я знаю студентов. Завтра я приглашаю друзей. Я люблю друзей. Я покупаю хлеб и чай.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира в библиотеке.",0,"В тексте: «Сегодня я в библиотеке».","Matnda: «Сегодня я в библиотеке».","In the text: «Сегодня я в библиотеке».");
 tf("Нодира ищет тетради.",1,"В тексте: «Я ищу книги и словари».","Matnda: «Я ищу книги и словари».","In the text: «Я ищу книги и словари».");
 tf("Нодира видит детей.",1,"В тексте: «В библиотеке я вижу студентов».","Matnda: «В библиотеке я вижу студентов».","In the text: «В библиотеке я вижу студентов».");
 tf("Нодира читает книги каждый день.",0,"В тексте: «Я читаю книги каждый день».","Matnda: «Я читаю книги каждый день».","In the text: «Я читаю книги каждый день».");
 tf("Завтра Нодира покупает билеты.",1,"В тексте: «Я покупаю хлеб и чай».","Matnda: «Я покупаю хлеб и чай».","In the text: «Я покупаю хлеб и чай».");
 tf("Нодира любит друзей.",0,"В тексте: «Я люблю друзей».","Matnda: «Я люблю друзей».","In the text: «Я люблю друзей».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где Нодира?",["В магазине.","В библиотеке.","В школе."],1,"В тексте: «Сегодня я в библиотеке».","Matnda: «Сегодня я в библиотеке».","In the text: «Сегодня я в библиотеке».");
 c("Что Нодира ищет?",["Книги и словари.","Хлеб и чай.","Билеты."],0,"В тексте: «Я ищу книги и словари».","Matnda: «Я ищу книги и словари».","In the text: «Я ищу книги и словари».");
 c("Что она читает каждый день?",["Письма.","Словари.","Книги."],2,"В тексте: «Я читаю книги каждый день».","Matnda: «Я читаю книги каждый день».","In the text: «Я читаю книги каждый день».");
 c("Кого она видит в библиотеке?",["Детей.","Студентов.","Учителей."],1,"В тексте: «В библиотеке я вижу студентов».","Matnda: «В библиотеке я вижу студентов».","In the text: «В библиотеке я вижу студентов».");
 c("Кого она знает?",["Врачей.","Друзей.","Студентов."],2,"В тексте: «Я знаю студентов».","Matnda: «Я знаю студентов».","In the text: «Я знаю студентов».");
 c("Кого она приглашает завтра?",["Друзей.","Учеников.","Людей."],0,"В тексте: «Завтра я приглашаю друзей».","Matnda: «Завтра я приглашаю друзей».","In the text: «Завтра я приглашаю друзей».");
 c("Кого Нодира любит?",["Детей.","Друзей.","Учителей."],1,"В тексте: «Я люблю друзей».","Matnda: «Я люблю друзей».","In the text: «Я люблю друзей».");
 c("Что она покупает?",["Билеты.","Тетради.","Хлеб и чай."],2,"В тексте: «Я покупаю хлеб и чай».","Matnda: «Я покупаю хлеб и чай».","In the text: «Я покупаю хлеб и чай».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,CONJ,INAN,ANIM,ANIM_V,STRS}
};
});

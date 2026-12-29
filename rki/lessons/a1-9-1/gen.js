/* Генераторы урока A1-9.1 «У меня есть» (модуль A1-9 «Есть и нет»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — «У + именительный» (у я), «винительный без у» (меня есть), именительный и предложный падеж имени (известные формы);
   родительный (кроме готовых форм у меня, у него, у Нодиры …), дательный, творительный как неверные варианты не берутся. Сочетания — смысловые (футбол — мяч; дождь — зонт).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция Л2: русская команда + перевод
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INV=IN("Вста'вьте сло'во по'сле «У».","«У» dan keyingi soʻzni yozing.","Type the word after «У».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const INE=IN("Вы'берите: есть и'ли ем.","Tanlang: есть yoki ем.","Choose: есть or ем.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// формы после «у»: я, ты, он, она, мы, вы, они
const FM={я:"у меня",ты:"у тебя",он:"у него",она:"у неё",мы:"у нас",вы:"у вас",они:"у них"};
const ALLF=["у меня","у тебя","у него","у неё","у нас","у вас","у них"];
const ACC={я:"меня",ты:"тебя",он:"его",она:"её",мы:"нас",вы:"вас",они:"их"};
// говорящий: [имя, род, роль, вещи (только то, что у героя может быть по базе героев)]
const SPK=[
 ["Нодира","f","студентка",["альбом","книга","брат","карандаш","двор","сад","словарь"]],
 ["Алишер","m","школьник",["мяч","сестра","телефон","двор","сад","велосипед"]],
 ["Ахмад","m","студент",["телефон","карта","друг","ключ","компьютер","велосипед"]],
 ["Анна","f","школьница",["альбом","карандаш","брат","телефон"]],
 ["Кейт","f","учительница",["компьютер","телефон","подруга","карта","зонт"]],
 ["Мария","f","студентка",["зонт","компьютер","телефон","папа","подруга"]]
];
// пары: [имя 1, имя 2, как их назвать, вещи у обоих]
const PAIRS=[
 ["Нодира","Алишер","брат и сестра",["дом","двор","сад"]],
 ["Кейт","Мария","подруги",["зонт","компьютер","телефон"]],
 ["Ахмад","Нодира","друзья",["книга","словарь","телефон"]]
];
// имена после «у»: [именительный, «у»-форма, неверная (предложный)]; женские — неверная форма винительный
// кто говорит о паре (не из пары): иначе «у нас» тоже верно
const SAY={"Нодира":"Ахмад","Кейт":"Анна","Ахмад":"Кейт"};
const NMS=[["Нодира","Нодиры","Нодиру"],["Алишер","Алишера","Алишере"],["Ахмад","Ахмада","Ахмаде"],["Анна","Анны","Анну"],["Мария","Марии","Марию"]];
const NPAIRS=[["Нодира и Алишер","Нодиры и Алишера","Нодиру и Алишера",["дом","двор","сад"]],["Кейт и Мария","Кейт и Марии","Кейт и Марию",["зонт","компьютер","телефон"]]];
// вещи по смыслу: [ситуация, форма «у …», верная вещь, неверные вещи (не подходят по смыслу)]
const FACTS=[
 ["Нодира любит рисовать.","у неё","альбом",["мяч","зонт","карта","компьютер"]],
 ["Анна любит рисовать.","у неё","карандаш",["мяч","зонт","карта","компьютер"]],
 ["Алишер любит футбол.","у него","мяч",["альбом","зонт","компьютер","карта"]],
 ["Ахмад любит путешествовать.","у него","карта",["альбом","мяч","зонт","карандаш"]],
 ["На улице дождь.","у меня","зонт",["альбом","мяч","карандаш","карта"]],
 ["Мария пишет текст.","у неё","компьютер",["мяч","зонт","карта","карандаш"]],
 ["Кейт звонит.","у неё","телефон",["мяч","зонт","альбом","карта"]],
 ["Мы читаем.","у нас","книга",["мяч","зонт","карта","альбом"]],
 ["Они играют в футбол.","у них","мяч",["альбом","зонт","книга","карта"]],
 ["Я рисую.","у меня","альбом",["мяч","зонт","карта","компьютер"]],
 ["Вы читаете.","у вас","книга",["мяч","зонт","карта","альбом"]],
 ["Ты пишешь текст.","у тебя","компьютер",["мяч","зонт","карта","альбом"]],
 ["Мы идём в парк. Идёт дождь.","у нас","зонт",["альбом","мяч","карандаш","карта"]],
 ["Они путешествуют.","у них","карта",["альбом","мяч","зонт","карандаш"]]
];
// «есть» или «ем»: [предложение с пропуском, верное слово]
const YE=[["У меня … яблоко.","есть"],["Я … яблоко.","ем"],["У нас … сыр.","есть"],["Я … сыр и хлеб.","ем"],["У вас … чай?","есть"],["Я … плов.","ем"],["У тебя … хлеб?","есть"],["Я … хлеб.","ем"],["У нас … плов.","есть"],["Я … мясо.","ем"],["У меня … сок.","есть"],["Я … суп.","ем"],["У вас … молоко?","есть"],["Я … яблоко и сыр.","ем"]];
const STRS=["меня'","тебя'","него'","кого'","компью'тер","иде'я","альбо'м","ка'рта","телефо'н","каранда'ш","подру'га","сестра'"];
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn)%BigInt(len));
const WHYF=(f,who)=>Y(`${who} → ${f}.`,`${who} → ${f}.`,`${who} → ${f}.`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- сценарии: [текст с «…», форма «у …», кто, допустимые неверные формы]
 const scen=(k,i)=>{const R=i===undefined?pk:(a,off)=>a[hx(i,a.length,off||1)];
  if(k===0){const s=R(SPK,3);const t=R(s[3],5);return {q:`Я — ${s[0]}. … есть ${t}.`,f:FM.я,who:"я",bad:ALLF.filter(x=>x!==FM.я)}}
  if(k===1){const s=R(SPK,7);const t=R(s[3],9);return {q:`— ${s[0]}, … есть ${t}? — Да, есть.`,f:FM.ты,who:"ты",bad:ALLF.filter(x=>x!==FM.ты&&x!==FM.вы)}}
  if(k===2){const s=R(SPK,11);const t=R(s[3],13);const g=s[1]==="m"?"он":"она";return {q:`${s[0]} — ${s[2]}. … есть ${t}.`,f:FM[g],who:g,bad:ALLF.filter(x=>x!==FM[g])}}
  if(k===3){const p=R(PAIRS,17);const t=R(p[3],19);return {q:`Мы — ${p[0]} и ${p[1]}. … есть ${t}.`,f:FM.мы,who:"мы",bad:ALLF.filter(x=>x!==FM.мы)}}
  if(k===4){const p=R(PAIRS,23);const t=R(p[3],29);const sp=SAY[p[0]];return {q:`Говорит ${sp}. ${p[0]} и ${p[1]} — ${p[2]}. … есть ${t}.`,f:FM.они,who:"они",bad:ALLF.filter(x=>x!==FM.они)}}
  const p=R(PAIRS,31);const t=R(p[3],37);return {q:`— ${p[0]} и ${p[1]}, … есть ${t}? — Да, есть.`,f:FM.вы,who:"вы",bad:ALLF.filter(x=>x!==FM.вы&&x!==FM.ты)}};
 const put=(q,form)=>q.replace(/(^|[.?!] )?…/,(m,p)=>p!==undefined?p+cap(form):form);   // в начале предложения — с большой буквы
 // --- у меня / у тебя / у него …
 B.pn=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5]):i%6;const s=scen(k,i);const wr=i===undefined?sh(s.bad).slice(0,2):s.bad.slice().sort((a,b)=>hx(i*7+a.length+a.charCodeAt(2),97,5)-hx(i*7+b.length+b.charCodeAt(2),97,5)).slice(0,2);
  const m=mk([s.f,...wr],s.f);const fx=x=>s.q.indexOf("…")<=2?cap(x):x;
  return {t:"choice",q:[INW,s.q],o:m.o.map(fx),a:m.a,why:Y(`«${s.who}» → ${s.f}.`,`«${s.who}» → ${s.f}.`,`«${s.who}» → ${s.f}.`)}};
 // --- верное предложение из трёх
 B.sn=(i)=>{const w=i===undefined?pk(["я","ты","он","она","мы","вы","они"]):["я","ты","он","она","мы","вы","они"][i%7];
  const sp=i===undefined?pk(SPK):SPK[hx(i,SPK.length,3)];const t=i===undefined?pk(sp[3]):sp[3][hx(i,sp[3].length,5)];
  const ok=`У ${ACC[w]===w?w:ACC[w]} есть ${t}.`;
  const good=`${cap(FM[w])} есть ${t}.`;const bad1=`У ${w} есть ${t}.`;const bad2=`${cap(ACC[w])} есть ${t}.`;
  const m=mk([good,bad1,bad2],good);
  return {t:"choice",q:[INS,`${w==="я"?"Я":cap(w)} … ${t}.`],o:m.o,a:m.a,why:Y(`«${w}» → ${FM[w]}: ${good}`,`«${w}» → ${FM[w]}: ${good}`,`«${w}» → ${FM[w]}: ${good}`)}};
 // --- у Нодиры / у Алишера …
 B.nm=(i)=>{const one=(i===undefined?pk([0,1,2,3]):i%4)<3;
  if(one){const n=i===undefined?pk(NMS):NMS[hx(i,NMS.length,3)];const sp=SPK.find(s=>s[0]===n[0]);const t=i===undefined?pk(sp[3]):sp[3][hx(i,sp[3].length,5)];
   const m=mk([n[0],n[1],n[2]],n[1]);return {t:"choice",q:[INW,`У … есть ${t}.`],o:m.o,a:m.a,why:Y(`У ${n[1]} (${n[0]} → ${n[1]}).`,`У ${n[1]} (${n[0]} → ${n[1]}).`,`У ${n[1]} (${n[0]} → ${n[1]}).`)}}
  const n=i===undefined?pk(NPAIRS):NPAIRS[hx(i,NPAIRS.length,3)];const t=i===undefined?pk(n[3]):n[3][hx(i,n[3].length,5)];
  const m=mk([n[0],n[1],n[2]],n[1]);return {t:"choice",q:[INW,`У … есть ${t}.`],o:m.o,a:m.a,why:Y(`У ${n[1]}.`,`У ${n[1]}.`,`У ${n[1]}.`)}};
 // --- вещь по смыслу
 B.th=(i)=>{const f=i===undefined?pk(FACTS):FACTS[i%FACTS.length];const wr=i===undefined?sh(f[3]).slice(0,2):f[3].slice(0,2);
  const m=mk([f[2],...wr],f[2]);
  return {t:"choice",q:[INW,`${f[0]} ${cap(f[1])} есть …`],o:m.o,a:m.a,why:Y(`${f[0]} ${cap(f[1])} есть ${f[2]}.`,`${f[0]} ${cap(f[1])} есть ${f[2]}.`,`${f[0]} ${cap(f[1])} есть ${f[2]}.`)}};
 // --- впиши слово после «У»
 B.vf=(i)=>{const k=i===undefined?pk([0,1,2,3,4,5]):i%6;const s=scen(k,i);const w=s.f.slice(2);
  return {t:"type",q:[INV,put(s.q,"у …")],a:[w,s.f],why:Y(`«${s.who}» → ${s.f}.`,`«${s.who}» → ${s.f}.`,`«${s.who}» → ${s.f}.`)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const w=pk(["я","ты","он","она","мы","вы","они"]);const sp=pk(SPK);const t=pk(sp[3]);const f=FM[w].slice(2);
   return {t:"order",q:INO,w:["У",f,"есть",t],a:[`У ${f} есть ${t}`,`${cap(t)} у ${f} есть`,`У ${f} ${t} есть`],end:".",why:Y("Порядок: У + меня / тебя / него … + есть + вещь. Можно и: «Книга у меня есть», «У меня книга есть».","Tartib: У + меня / тебя / него … + есть + narsa. Boshqa tartib ham mumkin: «Книга у меня есть», «У меня книга есть».","Order: У + меня / тебя / него … + есть + a thing. Also possible: «Книга у меня есть», «У меня книга есть».")}}
  if(k===1){const n=pk(NMS);const sp=SPK.find(s=>s[0]===n[0]);const t=pk(sp[3]);
   return {t:"order",q:INO,w:["У",n[1],"есть",t],a:[`У ${n[1]} есть ${t}`,`${cap(t)} у ${n[1]} есть`,`У ${n[1]} ${t} есть`],end:".",why:Y("Порядок: У + имя + есть + вещь. Можно и: «Брат у Нодиры есть».","Tartib: У + ism + есть + narsa. Boshqa tartib ham mumkin: «Брат у Нодиры есть».","Order: У + name + есть + a thing. Also possible: «Брат у Нодиры есть».")}}
  if(k===2){const w=pk(["ты","вы"]);const sp=pk(SPK);const t=pk(sp[3]);const f=FM[w].slice(2);
   return {t:"order",q:INO,w:["У",f,"есть",t],a:[`У ${f} есть ${t}`,`${cap(t)} у ${f} есть`,`У ${f} ${t} есть`],end:"?",why:Y("Вопрос: У + тебя / вас + есть + вещь? Можно и: «Ручка у тебя есть?»","Savol: У + тебя / вас + есть + narsa? Boshqa tartib ham mumkin: «Ручка у тебя есть?»","A question: У + тебя / вас + есть + a thing? Also possible: «Ручка у тебя есть?»")}}
  const sp=pk(SPK);const t=pk(sp[3]);
  return {t:"order",q:INO,w:["У","кого","есть",t],a:[`У кого есть ${t}`],end:"?",why:Y("Вопрос: У кого + есть + вещь?","Savol: У кого + есть + narsa?","A question: У кого + есть + a thing?")}};
 // --- есть или ем
 B.ye=(i)=>{const x=i===undefined?pk(YE):YE[i%YE.length];const m=mk(["есть","ем"],x[1]);
  return {t:"choice",q:[INE,x[0]],o:m.o,a:m.a,why:x[1]==="есть"?Y("«У … есть …» — есть (bor).","«У … есть …» — есть (bor).","«У … есть …» — есть (there is)."):Y("«Я … ем» — ем (yeyman).","«Я … ем» — ем (yeyman).","«Я … ем» — ем (I eat).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(91);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pn","У меня, у тебя, у него…","У меня, у тебя, у него…","У меня, у тебя, у него…"],["sn","Верное предложение","Toʻgʻri gap","The correct sentence"],["nm","У Нодиры есть…","У Нодиры есть…","У Нодиры есть…"],["th","Что у кого есть?","Kimda nima bor?","Who has what?"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ye","Есть или ем?","Есть yoki ем?","Есть or ем?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");at++}while(seen.has(sg)&&at<200);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pn",14,i=>BT_.pn(i));
 addN("sn",14,i=>BT_.sn(i));
 addN("nm",14,i=>BT_.nm(i));
 addN("th",14,i=>BT_.th(i));
 addN("vf",14,i=>BT_.vf(i));
 addN("ye",14,i=>BT_.ye(i));
 addN("ord",13,i=>BT_.ord([0,1,2,3][i%4]));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.pn(),()=>B.pn(),()=>B.pn(),()=>B.sn(),()=>B.sn(),()=>B.nm(),()=>B.nm(),()=>B.th(),()=>B.th(),()=>B.vf(),()=>B.vf(),()=>B.ye(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([2,3])),()=>B.st(),()=>B.th()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Кейт живёт в Ташкенте. Она учительница. У неё есть работа в школе. У неё есть компьютер и телефон. У Кейт есть подруга Мария. Мария — студентка. У Марии есть папа. Кейт любит фотографировать. У неё есть идея: фотографировать город.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("У Кейт есть компьютер.",0,"В тексте: «У неё есть компьютер и телефон».","Matnda: «У неё есть компьютер и телефон».","In the text: «У неё есть компьютер и телефон».");
 tf("У Кейт есть подруга Анна.",1,"В тексте: «У Кейт есть подруга Мария».","Matnda: «У Кейт есть подруга Мария».","In the text: «У Кейт есть подруга Мария».");
 tf("Мария — учительница.",1,"В тексте: «Мария — студентка».","Matnda: «Мария — студентка».","In the text: «Мария — студентка».");
 tf("У Марии есть папа.",0,"В тексте: «У Марии есть папа».","Matnda: «У Марии есть папа».","In the text: «У Марии есть папа».");
 tf("Кейт живёт в Самарканде.",1,"В тексте: «Кейт живёт в Ташкенте».","Matnda: «Кейт живёт в Ташкенте».","In the text: «Кейт живёт в Ташкенте».");
 tf("У Кейт есть телефон.",0,"В тексте: «У неё есть компьютер и телефон».","Matnda: «У неё есть компьютер и телефон».","In the text: «У неё есть компьютер и телефон».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где живёт Кейт?",["В Москве.","В Самарканде.","В Ташкенте."],2,"В тексте: «Кейт живёт в Ташкенте».","Matnda: «Кейт живёт в Ташкенте».","In the text: «Кейт живёт в Ташкенте».");
 c("Кто Кейт?",["Учительница.","Студентка.","Врач."],0,"В тексте: «Она учительница».","Matnda: «Она учительница».","In the text: «Она учительница».");
 c("Где у Кейт работа?",["В больнице.","В школе.","Дома."],1,"В тексте: «У неё есть работа в школе».","Matnda: «У неё есть работа в школе».","In the text: «У неё есть работа в школе».");
 c("Что у Кейт есть?",["Компьютер и телефон.","Мяч и зонт.","Альбом и карандаш."],0,"В тексте: «У неё есть компьютер и телефон».","Matnda: «У неё есть компьютер и телефон».","In the text: «У неё есть компьютер и телефон».");
 c("Кто Мария?",["Врач.","Учительница.","Студентка."],2,"В тексте: «Мария — студентка».","Matnda: «Мария — студентка».","In the text: «Мария — студентка».");
 c("У кого есть папа?",["У Кейт.","У Марии.","У Анны."],1,"В тексте: «У Марии есть папа».","Matnda: «У Марии есть папа».","In the text: «У Марии есть папа».");
 c("Что любит Кейт?",["Фотографировать.","Играть в футбол.","Рисовать."],0,"В тексте: «Кейт любит фотографировать».","Matnda: «Кейт любит фотографировать».","In the text: «Кейт любит фотографировать».");
 c("Кто подруга Кейт?",["Анна.","Мария.","Нодира."],1,"В тексте: «У Кейт есть подруга Мария».","Matnda: «У Кейт есть подруга Мария».","In the text: «У Кейт есть подруга Мария».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,SPK,PAIRS,NMS,FACTS,YE,STRS,FM}
};
});

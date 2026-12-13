/* Генераторы урока A1-5.4: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Объект — человек (имя, мама, папа …) или местоимение; в скобках всегда указано, о ком речь,
   поэтому «его» и «её» различаются однозначно. Любить — только мама и папа (друг друга и детей); приглашать — только мама и папа. Без романтических пар, без пар «взрослый — подросток» и без родственников, которых у героя нет (брат — у Нодиры и Анны, сестра — у Алишера).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму (ns:1) знаки не подставляются,
   чтобы ударение не выдавало ответ («меня́» и «я»). Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте». */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// кто действует: [имя, местоимение «Кто?»]
const SUBJ=[["Ахмад","он"],["Нодира","она"],["Анна","она"],["Кейт","она"],["Алишер","он"],["Ержан","он"],["Мария","она"],["Мама","она"],["Папа","он"]];
// местоимения: [Кто?, Кого?, «Кому?» (для «мне, тебе …»; у «мы» и «они» формы нет в этом уроке)]
const PN=[["я","меня","мне"],["ты","тебя","тебе"],["он","его","ему"],["она","её","ей"],["мы","нас",null],["вы","вас","вам"],["они","их",null]];
const ACC=Object.fromEntries(PN.map(x=>[x[0],x[1]]));
const VI={"я":0,"ты":1,"он":2,"она":2,"мы":3,"вы":4,"они":5};
const VERB_TBL={};LESSON.verbs.forEach(v=>VERB_TBL[v[0]]=v[1]);
// глаголы: [инфинитив, подлежащие (если не любое)]
const VB=[["видеть"],["слышать"],["знать"],["ждать"],["слушать"],["понимать"],["помнить"],["встречать"],["спрашивать"],["поздравлять"],
 ["любить",["Мама","Папа"]],["приглашать",["Мама","Папа"]]];
// объекты: [форма «Кого?», местоимение «Кого?», кто не может быть подлежащим, кто один может быть подлежащим (если задано)]
// Герои: Анна (15) знакома только с Нодирой (по переписке) — Алишер, Ахмад и Ержан с ней не в парах; брат — у Нодиры и Анны, сестра — у Алишера.
const OBJ=[["Ахмада","его",["Ахмад","Анна"]],["Алишера","его",["Алишер","Анна"]],["Ержана","его",["Ержан","Анна"]],["папу","его",["Папа"]],["брата","его",[],["Нодира","Анна"]],["друга","его",[]],["учителя","его",[]],
 ["Нодиру","её",["Нодира"]],["Анну","её",["Анна","Ержан","Ахмад","Алишер"]],["Марию","её",["Мария"]],["маму","её",["Мама"]],["сестру","её",[],["Алишер"]],["подругу","её",[],["Нодира","Анна","Мария","Кейт"]],
 ["Ахмада и Ержана","их",["Ахмад","Ержан","Анна"]],["Нодиру и Анну","их",["Нодира","Анна","Ержан","Ахмад","Алишер"]],["маму и папу","их",["Мама","Папа"]],["друга и учителя","их",[]],["Алишера и Нодиру","их",["Алишер","Нодира","Анна"]]];
const nomOfObj={}; // форма «Кто?» объекта для подсказки в скобках
const NOM={"Ахмада":"Ахмад","Алишера":"Алишер","Ержана":"Ержан","папу":"папа","брата":"брат","друга":"друг","учителя":"учитель","Нодиру":"Нодира","Анну":"Анна","Марию":"Мария","маму":"мама","сестру":"сестра","подругу":"подруга","Ахмада и Ержана":"Ахмад и Ержан","Нодиру и Анну":"Нодира и Анна","маму и папу":"мама и папа","друга и учителя":"друг и учитель","Алишера и Нодиру":"Алишер и Нодира"};
// дательный для «Меня или мне?»: возраст героев
const AGE=[["Нодира","она",21,"год"],["Ахмад","он",22,"года"],["Мария","она",23,"года"],["Кейт","она",24,"года"],["Анна","она",15,"лет"],["Алишер","он",12,"лет"]];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const STRS=["меня'","тебя'","его'","встреча'ть","приглаша'ть","по'мнить","поздравля'ть","встреча'ю","приглаша'ю","по'мню","поздравля'ю","встреча'ет","приглаша'ет","по'мнит","поздравля'ет","алло'"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const okV=(v,s)=>!v[1]||v[1].includes(s[0]);
 const FAM=["папу","маму","маму и папу"];
 const pickSV=(ob,pr)=>{for(let t=0;t<600;t++){const s=pk(SUBJ),v=pk(VB);if(!okV(v,s))continue;if(ob&&(ob[2].includes(s[0])||(ob[3]&&!ob[3].includes(s[0]))))continue;if(v[0]==="любить"&&ob&&!FAM.includes(ob[0]))continue;if(v[0]==="любить"&&pr&&!["я","ты","мы","вы","они"].includes(pr))continue;if(pr&&(pr==="он"||pr==="она")&&s[1]===pr)continue;return {s,v}}return {s:SUBJ[0],v:VB[1]}};
 const otherAcc=(r)=>pk(PN.filter(x=>x[1]!==r)).slice(1,2)[0];
 const ruleWhy=(nom,acc)=>Y(`${nom} → ${acc}.`,`${nom} → ${acc}.`,`${nom} → ${acc}.`);
 const instrAcc=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 // --- форма «кого?»: по скобке с местоимением «Кто?»
 B.fm=(p0)=>{const p=p0||pk(PN);const {s,v}=pickSV(null,p[0]);
  const m=mk([p[1],p[0],otherAcc(p[1])],p[1]);
  return {t:"choice",q:[instrAcc,`${s[0]} ${VERB_TBL[v[0]][2]} ___. (${p[0]})`],o:m.o,a:m.a,ns:1,why:ruleWhy(p[0],p[1])}};
 // --- по скобке с именем: его, её или их
 B.nm=(ob0)=>{const ob=ob0||pk(OBJ);const {s,v}=pickSV(ob);
  const m=mk(["его","её","их"],ob[1]);
  return {t:"choice",q:[instrAcc,`${s[0]} ${VERB_TBL[v[0]][2]} ___. (${NOM[ob[0]]})`],o:m.o,a:m.a,ns:1,
   why:ob[1]==="их"?Y("Два человека — «их».","Ikki kishi — «их».","Two people — «их».") : ob[1]==="его"?Y("Мужчина — «его».","Erkak — «его».","A man — «его».") : Y("Женщина — «её».","Ayol — «её».","A woman — «её».")}};
 // --- меня или мне?
 B.mn=(k0)=>{const k=k0===undefined?pk([0,1,2,3]):k0;let sent,right,nom,why,pn;
  if(k===0){pn=pk(PN.filter(x=>x[2]));const ph=pn[0]==="вы"?"Как ___ зовут?":"Как ___ зовут?";sent=`${ph} (${pn[0]})`;right=pn[1];nom=pn[0];why=Y(`Как ${pn[1]} зовут? — «Кого?»: зовут + ${pn[1]}.`,`Как ${pn[1]} зовут? — «Кого?»: зовут + ${pn[1]}.`,`Как ${pn[1]} зовут? — «Кого?»: зовут + ${pn[1]}.`)}
  else if(k===1){pn=pk(PN.filter(x=>x[2]));const NMS={он:["Ахмад","Алишер","Ержан"],она:["Нодира","Мария","Анна"]};const nmv=pk(NMS[pn[0]]||[...NMS.он,...NMS.она]);sent=`___ зовут ${nmv}. (${pn[0]})`;right=cap(pn[1]);nom=pn[0];why=Y(`${cap(pn[1])} зовут … — «Кого?».`,`${cap(pn[1])} зовут … — «Кого?».`,`${cap(pn[1])} зовут … — «Кого?».`)}
  else{const a=pk(AGE);const p=PN.find(x=>x[0]===a[1]);sent=`___ ${a[2]} ${a[3]}. (${a[0]})`;right=cap(p[2]);nom=a[0];pn=p;why=Y(`Возраст: ${cap(p[2])} ${a[2]} ${a[3]}. («Кого?» здесь не нужно.)`,`Yosh: ${cap(p[2])} ${a[2]} ${a[3]}. («Кого?» kerak emas.)`,`Age: ${cap(p[2])} ${a[2]} ${a[3]}. (We do not need «Кого?» here.)`)}
  const cp=k===1||k>=2?cap:(x=>x);
  const opts=k===0?[pn[1],pn[2],pn[0]]:[cp(pn[1]),cp(pn[2]),cp(pn[0])];
  const m=mk(opts,k===0?pn[1]:(k===1?cap(pn[1]):right));
  return {t:"choice",q:[I(CH+". Toʻgʻri soʻzni tanlang.",CH+". Choose the correct word.",CH+". Выберите правильное слово."),sent],o:m.o,a:m.a,ns:1,why}};
 // --- Кто? или Кого?
 B.sb=(k0)=>{const k=k0===undefined?pk([0,1]):k0;
  if(k===0){const p=pk(PN);const ob=pk(OBJ.filter(x=>!x[2].length||true));let vb;for(let t=0;t<200;t++){vb=pk(VB.filter(v=>!v[1]));if(vb)break}
   const m=mk([cap(p[0]),cap(p[1]),cap(otherAcc(p[1]))],cap(p[0]));const f=VERB_TBL[vb[0]][VI[p[0]]];
   return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),`___ ${f} ${ob[0]}. (${p[0]})`],o:m.o,a:m.a,ns:1,
    why:Y(`Кто ${f}? ${cap(p[0])}. После глагола — «Кого?»: ${ob[0]}.`,`Kim ${f}? ${cap(p[0])}. Feʼldan keyin — «Кого?»: ${ob[0]}.`,`Who ${f}? ${cap(p[0])}. After the verb — «Кого?»: ${ob[0]}.`)}}
  return B.fm();};
 // --- вставить глагол в нужной форме, местоимение дано
 B.vb=(pi0)=>{const subj=["я","ты","он","она","мы","вы","они"];const sp=pi0!==undefined?subj[pi0%7]:pk(subj);
  const objs={"я":["тебя","его","её","вас","их"],"ты":["меня","его","её","нас","их"],"мы":["тебя","его","её","вас","их"],"вы":["меня","нас","его","её","их"]};
  const o=(objs[sp]||["меня","тебя","нас","вас"]);const obj=pk(o);
  const vname=pk(["видеть","слышать","знать","ждать","слушать","понимать","помнить","встречать","спрашивать","поздравлять","приглашать"]);
  const f=VERB_TBL[vname];const right=f[VI[sp]];const others=[...new Set(f.filter((x,i)=>x!==right&&i!==VI[sp]))];const opts=[right,...sh(others).slice(0,2)];const m=mk(opts,right);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${cap(sp)} ___ ${obj}. (${vname})`],o:m.o,a:m.a,ns:1,
   why:Y(`${cap(sp)} → ${right}.`,`${cap(sp)} → ${right}.`,`${cap(sp)} → ${right}.`)}};
 // --- вписать местоимение «Кого?»
 B.tw=(ob0)=>{const useP=!ob0&&pk([0,0,1,1,1])===0;
  if(useP){const p=pk(PN);const {s,v}=pickSV(null,p[0]);return {t:"type",q:[I(VS+". Olmoshni «Кого?» shaklida yozing.",VS+". Write the pronoun in the «Кого?» form.",VS+". Впишите местоимение в форме «Кого?»."),`${s[0]} ${VERB_TBL[v[0]][2]} … (${p[0]})`],a:[p[1]],ns:1,why:ruleWhy(p[0],p[1])}}
  const ob=ob0||pk(OBJ);const {s,v}=pickSV(ob);
  return {t:"type",q:[I(VS+". Olmoshni «Кого?» shaklida yozing.",VS+". Write the pronoun in the «Кого?» form.",VS+". Впишите местоимение в форме «Кого?»."),`${s[0]} ${VERB_TBL[v[0]][2]} … (${NOM[ob[0]]})`],a:[ob[1]],ns:1,why:ruleWhy(NOM[ob[0]],ob[1])}};
 // --- замени словом (имя → местоимение)
 B.rp=()=>{const ob=pk(OBJ);const {s,v}=pickSV(ob);const m=mk(["его","её","их"],ob[1]);const f=VERB_TBL[v[0]];
  return {t:"choice",q:[I(CH+". Qoʻshni gapga mos olmoshni tanlang.",CH+". Choose the pronoun for the second sentence.",CH+". Выберите местоимение для второго предложения."),`${s[0]} ${f[2]} ${ob[0]}. Я тоже ${f[0]} ___.`],o:m.o,a:m.a,ns:1,
   why:ob[1]==="их"?Y("Два человека — «их».","Ikki kishi — «их».","Two people — «их».") : ob[1]==="его"?Y("Мужчина — «его».","Erkak — «его».","A man — «его».") : Y("Женщина — «её».","Ayol — «её».","A woman — «её».")}};
 // --- порядок слов (допустимы оба порядка)
 const ordQ=I("Soʻzlardan gap tuzing. Kim qilsa, oʻshandan boshlang.","Make a sentence. Start with the one who does it.","Составьте предложение. Начните с того, кто это делает.");
 B.ord=()=>{const p=pk(PN.filter(x=>x[1]));const {s,v}=pickSV(null);let pr=p[1];
  const f=VERB_TBL[v[0]][2];const a=[`${s[0]} ${f} ${pr}`,`${s[0]} ${pr} ${f}`];
  return {t:"order",q:ordQ,w:[s[0],f,pr],a,end:".",why:Y("Порядок: кто — что делает — кого. Можно и: кто — кого — что делает.","Tartib: kim — nima qiladi — kimni. Boshqacha ham mumkin: kim — kimni — nima qiladi.","Order: who — what he does — whom. Also possible: who — whom — what he does.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеёиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+". "+(/^(меня|тебя|его)$/.test(raw)?"У слов меня, тебя, его ударение на последнем слоге.":"Учите форму целиком."),"Toʻgʻri: "+right+". "+(/^(меня|тебя|его)$/.test(raw)?"меня, тебя, его soʻzlarida urgʻu oxirgi boʻgʻinda.":"Shaklni butunligicha yodlang."),"Correct: "+right+". "+(/^(меня|тебя|его)$/.test(raw)?"In меня, тебя, его the stress is on the last syllable.":"Learn the form as a whole."))}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(54);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Кого? Форма местоимения","Кого? Olmosh shakli","Кого? The pronoun form"],["nm","Его, её или их?","Его, её yoki их?","Его, её or их?"],["mn","Меня или мне?","Меня yoki мне?","Меня or мне?"],["sb","Кто? или Кого?","Кто? yoki Кого?","Кто? or Кого?"],["vb","Глагол: форма","Feʼl: shakli","Verb: the form"],["tw","Впиши: Кого?","Yozing: Кого?","Type: Кого?"],["rp","Второе предложение","Ikkinchi gap","The second sentence"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("fm",14,i=>BT_.fm(PN[i%7]));
 addN("nm",14,()=>BT_.nm());
 addN("mn",14,i=>BT_.mn(i%4));
 addN("sb",14,i=>BT_.sb(i%2));
 addN("vb",14,i=>BT_.vb(i));
 addN("tw",14,()=>BT_.tw());
 addN("rp",12,()=>BT_.rp());
 addN("ord",12,()=>BT_.ord());
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.nm(),()=>B.nm(),()=>B.mn(),()=>B.mn(),()=>B.sb(0),()=>B.sb(1),()=>B.vb(),()=>B.vb(),()=>B.tw(),()=>B.tw(),()=>B.rp(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Нодира. Сегодня мы дома: я, мой брат Алишер, мама и папа. Мы ждём Ахмада. Он мой друг. Вот он! Алишер видит его и говорит: «Здравствуйте, Ахмад! Я вас помню!» Ахмад говорит: «Привет, Алишер! Рад тебя видеть!» Мама приглашает Ахмада. Папа тоже его знает. Мы его знаем.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Сегодня Нодира дома.",0,Y("В тексте: «Сегодня мы дома».","Matnda: «Сегодня мы дома».","In the text: «Сегодня мы дома»."));
 tf("Алишер — друг.",1,Y("В тексте: «мой брат Алишер».","Matnda: «мой брат Алишер».","In the text: «мой брат Алишер»."));
 tf("Нодира и Алишер ждут Ахмада.",0,Y("В тексте: «Мы ждём Ахмада».","Matnda: «Мы ждём Ахмада».","In the text: «Мы ждём Ахмада»."));
 tf("Алишер не видит Ахмада.",1,Y("В тексте: «Алишер видит его».","Matnda: «Алишер видит его».","In the text: «Алишер видит его»."));
 tf("Мама не приглашает Ахмада.",1,Y("В тексте: «Мама приглашает Ахмада».","Matnda: «Мама приглашает Ахмада».","In the text: «Мама приглашает Ахмада»."));
 tf("Ахмад рад видеть Алишера.",0,Y("В тексте: «Рад тебя видеть!»","Matnda: «Рад тебя видеть!»","In the text: «Рад тебя видеть!»"));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Кто Алишер?"],["Он друг.","Он брат.","Он папа."],1,W("В тексте: «мой брат Алишер».","Matnda: «мой брат Алишер».","In the text: «мой брат Алишер»."));
 c(["Кого ждут Нодира и Алишер?"],["Ахмада.","Врача.","Учителя."],0,W("В тексте: «Мы ждём Ахмада».","Matnda: «Мы ждём Ахмада».","In the text: «Мы ждём Ахмада»."));
 c(["Кого видит Алишер?"],["Папу.","Маму.","Ахмада."],2,W("В тексте: «Алишер видит его» (Ахмада).","Matnda: «Алишер видит его» (Ahmadni — Ахмада).","In the text: «Алишер видит его» (Ahmad — Ахмада)."));
 c(["Что говорит Алишер?"],["«Здравствуйте, Ахмад! Я вас помню!»","«Привет, Нодира!»","«Мы его не знаем.»"],0,W("В тексте: «Здравствуйте, Ахмад! Я вас помню!»","Matnda: «Здравствуйте, Ахмад! Я вас помню!»","In the text: «Здравствуйте, Ахмад! Я вас помню!»"));
 c(["Кто говорит: «Рад тебя видеть!»?"],["Алишер.","Папа.","Ахмад."],2,W("В тексте: «Ахмад говорит: …Рад тебя видеть!»","Matnda: «Ахмад говорит: …Рад тебя видеть!»","In the text: «Ахмад говорит: …Рад тебя видеть!»"));
 c(["Кого приглашает мама?"],["Нодиру.","Ахмада.","Алишера."],1,W("В тексте: «Мама приглашает Ахмада».","Matnda: «Мама приглашает Ахмада».","In the text: «Мама приглашает Ахмада»."));
 c(["Кого знает папа?"],["Продавца.","Ахмада.","Кассира."],1,W("В тексте: «Папа тоже его знает» (Ахмада).","Matnda: «Папа тоже его знает» (Ahmadni — Ахмада).","In the text: «Папа тоже его знает» (Ahmad — Ахмада)."));
 c(["Где Нодира сегодня?"],["В кафе.","На рынке.","Дома."],2,W("В тексте: «Сегодня мы дома».","Matnda: «Сегодня мы дома».","In the text: «Сегодня мы дома»."));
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
 debug:{bank,buildTRKI,resolve,SUBJ,PN,VB,OBJ,AGE,STRS}
};
});

/* Генераторы урока A1-8.4 (итог модуля A1-8 «Было»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — формы того же слова (род и число), «куда?»-форма (в парк) и неверная пара «предлог + форма» (на парке);
   родительный, дательный, творительный как неверные варианты не берутся. Сочетания — смысловые (футбол — не бабушка; рисовать — не дедушка).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция Л2: русская команда + перевод
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INV=IN("Вста'вьте фо'рму глаго'ла.","Feʼlning kerakli shaklini yozing.","Type the form of the verb.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing. Bir nechta toʻgʻri tartib boʻlishi mumkin.","Make a sentence. More than one order can be right.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// подлежащее: [слово, род: m — он, f — она, p — мы, вы, они]
const SUBJ=[["Алишер","m"],["Ахмад","m"],["папа","m"],["дедушка","m"],["Нодира","f"],["Анна","f"],["Кейт","f"],["Мария","f"],["мама","f"],["бабушка","f"],["мы","p"],["вы","p"],["дети","p"],["Кейт и Мария","p"],["Нодира и Алишер","p"],["Нодира и Анна","p"]];
const SPK=[["Ахмад","m"],["Алишер","m"],["Нодира","f"],["Анна","f"],["Кейт","f"],["Мария","f"]];
const WAS={m:"был",f:"была",p:"были"};
const GD={m:"он → -л",f:"она → -ла",p:"мы, вы, они → -ли"};
// глагол: [инфинитив, он, она, они, дополнение, 3-е лицо сейчас, допустимые подлежащие (null — любые)]
const VB=[
 ["читать","читал","читала","читали","книгу","читает",null],
 ["читать","читал","читала","читали","газету","читает",null],
 ["смотреть","смотрел","смотрела","смотрели","фильм","смотрит",null],
 ["слушать","слушал","слушала","слушали","музыку","слушает",null],
 ["играть","играл","играла","играли","в футбол","играет",["Алишер","Ахмад","папа","дети","мы"]],
 ["гулять","гулял","гуляла","гуляли","в парке","гуляет",null],
 ["рисовать","рисовал","рисовала","рисовали","дома","рисует",["Нодира","Анна","Алишер","дети","мы","мама","Нодира и Анна"]],
 ["фотографировать","фотографировал","фотографировала","фотографировали","город","фотографирует",["Ахмад","Кейт","Алишер","Нодира","Мария","Анна","мы","Кейт и Мария"]],
 ["отдыхать","отдыхал","отдыхала","отдыхали","дома","отдыхает",null],
 ["работать","работал","работала","работали","дома","работает",["Ахмад","папа","мама","Кейт","Мария","мы","вы","Кейт и Мария"]]
];
const GI={m:1,f:2,p:3};
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt)*40503n)&0xffffffffn)%BigInt(len));
const okS=v=>SUBJ.filter(s=>!v[6]||v[6].includes(s[0]));
// места: [«где?», «куда?» (неверный), неверная пара]
const PL=[["в парке","в парк","на парке"],["в библиотеке","в библиотеку","на библиотеке"],["в университете","в университет","на университете"],["в магазине","в магазин","на магазине"],["в театре","в театр","на театре"],["в музее","в музей","на музее"],["на рынке","на рынок","в рынке"],["на стадионе","на стадион","в стадионе"],["на выставке","на выставку","в выставке"],["на концерте","на концерт","в концерте"],["на почте","на почту","в почте"]];
// «Там …»: [существительное, форма «был»]
const THERE=[["парк","был"],["магазин","был"],["стадион","был"],["школа","была"],["библиотека","была"],["кафе","было"],["кино","было"],["дети","были"],["друзья","были"]];
const STRS=["бы'ло","бы'ли","была'","вчера'","выходны'е","чита'л","смотре'л","слу'шал","гуля'л","рабо'тал","игра'л","отдыха'л","ходи'л","е'здил","рисова'л","фотографи'ровал","де'лал"];
const WHY_V=(s,v,g)=>Y(`${s[0]} — ${GD[s[1]]}: ${v}.`,`${s[0]} — ${GD[s[1]]}: ${v}.`,`${s[0]} — ${GD[s[1]]}: ${v}.`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- был / была / было / были (человек)
 B.bf=(i)=>{const s=i===undefined?pk(SUBJ):SUBJ[i%SUBJ.length];const pl=i===undefined?pk(PL):PL[(i*5+2)%PL.length];
  const q=s[0]==="вы"?`Вы ... ${pl[0]}?`:`Вчера ${s[0]} ... ${pl[0]}.`;const m=mk(["был","была","было","были"],WAS[s[1]]);
  return {t:"choice",q:[INW,q],o:m.o,a:m.a,why:Y(`${s[0]} — ${GD[s[1]].split(" → ")[0]}: ${WAS[s[1]]}.`,`${s[0]} — ${GD[s[1]].split(" → ")[0]}: ${WAS[s[1]]}.`,`${s[0]} — ${GD[s[1]].split(" → ")[0]}: ${WAS[s[1]]}.`)}};
 // --- «Там … парк / школа / кафе / дети»
 B.th=(i)=>{const x=i===undefined?pk(THERE):THERE[i%THERE.length];const m=mk(["был","была","было","были"],x[1]);
  return {t:"choice",q:[INW,`Там ... ${x[0]}.`],o:m.o,a:m.a,why:Y(`«${x[0]}» → ${x[1]} (${x[1]==="был"?"он":x[1]==="была"?"она":x[1]==="было"?"оно":"они"}).`,`«${x[0]}» → ${x[1]} (${x[1]==="был"?"он":x[1]==="была"?"она":x[1]==="было"?"оно":"они"}).`,`«${x[0]}» → ${x[1]} (${x[1]==="был"?"он":x[1]==="была"?"она":x[1]==="было"?"оно":"они"}).`)}};
 // --- где? (был в парке / в парк / на парке)
 B.gd=(i)=>{const s=i===undefined?pk(SUBJ):SUBJ[(i*3+1)%SUBJ.length];const pl=i===undefined?pk(PL):PL[i%PL.length];
  const m=mk([pl[0],pl[1],pl[2]],pl[0]);const was=WAS[s[1]];
  return {t:"choice",q:[INF,s[0]==="вы"?`Вы были ... ?`:`Вчера ${s[0]} ${was} ...`],o:m.o,a:m.a,
   why:Y(`После «${was}» — вопрос «где?»: ${pl[0]}. Форма «${pl[1]}» отвечает на вопрос «куда?».`,`«${was}» dan keyin — «где?» savoli: ${pl[0]}. «${pl[1]}» — «куда?» savoliga javob.`,`After «${was}» the question is «где?»: ${pl[0]}. The form «${pl[1]}» answers «куда?».`)}};
 // --- глагол: он / она / они
 B.pl=(i)=>{const v=i===undefined?pk(VB):VB[i%VB.length];const ss=okS(v);const s=i===undefined?pk(ss):ss[hx(i,ss.length,3)];
  const m=mk([v[1],v[2],v[3]],v[GI[s[1]]]);
  return {t:"choice",q:[INF,`Вчера ${s[0]} ... ${v[4]}.  (${v[0]})`],o:m.o,a:m.a,why:Y(`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`,`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`,`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`)}};
 // --- «Я — Ахмад / Нодира»: был или была, -л или -ла
 B.sx=(i)=>{const s=i===undefined?pk(SPK):SPK[i%SPK.length];const be=(i===undefined?pk([0,1]):Math.floor(i/SPK.length)%2)===0;
  if(be){const pl=i===undefined?pk(PL):PL[(i*5+Math.floor(i/6)*7+3)%PL.length];const m=mk(["был","была"],WAS[s[1]]);
   return {t:"choice",q:[INW,`Я — ${s[0]}. Вчера я ... ${pl[0]}.`],o:m.o,a:m.a,why:Y(`«Я» — ${s[0]}: ${s[1]==="m"?"мужчина → был":"женщина → была"}.`,`«Я» — ${s[0]}: ${s[1]==="m"?"erkak → был":"ayol → была"}.`,`«Я» — ${s[0]}: ${s[1]==="m"?"a man → был":"a woman → была"}.`)}}
  const ok=VB.filter(v=>!v[6]||v[6].includes(s[0]));const v=i===undefined?pk(ok):ok[i%ok.length];const f=s[1]==="m"?1:2;const m=mk([v[1],v[2]],v[f]);
  return {t:"choice",q:[INW,`Я — ${s[0]}. Вчера я ... ${v[4]}.  (${v[0]})`],o:m.o,a:m.a,why:Y(`«Я» — ${s[0]}: ${s[1]==="m"?"мужчина → -л":"женщина → -ла"}: ${v[f]}.`,`«Я» — ${s[0]}: ${s[1]==="m"?"erkak → -л":"ayol → -ла"}: ${v[f]}.`,`«Я» — ${s[0]}: ${s[1]==="m"?"a man → -л":"a woman → -ла"}: ${v[f]}.`)}};
 // --- вчера или сейчас
 B.tm=(i)=>{const past=(i===undefined?pk([true,false]):[true,false,true,true,false,false][i%6]);const v=i===undefined?pk(VB):VB[(i*3+Math.floor(i/6))%VB.length];
  const sg=SUBJ.filter(s=>s[1]!=="p"&&(!v[6]||v[6].includes(s[0])));const s=i===undefined?pk(sg):sg[hx(i,sg.length,7)];
  const verb=past?v[GI[s[1]]]:v[5];const m=mk(["Вчера","Сейчас"],past?"Вчера":"Сейчас");
  return {t:"choice",q:[INW,`(Вчера / Сейчас) ${s[0]} ${verb} ${v[4]}.`],o:m.o,a:m.a,why:past?Y(`«${verb}» — прошедшее время (-л, -ла): вчера.`,`«${verb}» — oʻtgan zamon (-л, -ла): вчера.`,`«${verb}» is the past (-л, -ла): вчера.`):Y(`«${verb}» — настоящее время: сейчас.`,`«${verb}» — hozirgi zamon: сейчас.`,`«${verb}» is the present: сейчас.`)}};
 // --- впиши форму
 B.vf=(i)=>{const v=i===undefined?pk(VB):VB[i%VB.length];const ss=okS(v);const s=i===undefined?pk(ss):ss[hx(i,ss.length,11)];
  return {t:"type",q:[INV,`Вчера ${s[0]} ... ${v[4]}.  (${v[0]})`],a:[v[GI[s[1]]]],why:Y(`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`,`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`,`${s[0]}: ${GD[s[1]]}. ${v[0]} → ${v[GI[s[1]]]}.`)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const s=pk(SUBJ.filter(x=>x[0]!=="вы"));const pl=pk(PL);
   const w=WAS[s[1]];
   return {t:"order",q:INO,w:["Вчера",s[0],w,...pl[0].split(" ")],a:[`Вчера ${s[0]} ${w} ${pl[0]}`,`${s[0]} вчера ${w} ${pl[0]}`,`${s[0]} ${w} вчера ${pl[0]}`,`${s[0]} ${w} ${pl[0]} вчера`],end:".",why:Y("Порядок: Вчера + кто + был / была / были + где. Можно и: «Нодира вчера была …», «Нодира была вчера …», «Нодира была … вчера».","Tartib: Вчера + kim + был / была / были + qayerda. Boshqa tartib ham mumkin: vaqt soʻzi boshda, egadan keyin yoki oxirda.","Order: Вчера + who + был / была / были + where. Other orders are possible: the time word at the start, after the subject or at the end.")}}
  if(k===1){const v=pk(VB.filter(x=>x[4]!=="в парке"));const s=pk(okS(v).filter(x=>x[0]!=="вы"));const t=pk(["Утром","Днём","Вечером"]);
   const tl_=t.toLowerCase(),vb=v[GI[s[1]]];
   return {t:"order",q:INO,w:[t,s[0],vb,...v[4].split(" ")],a:[`${t} ${s[0]} ${vb} ${v[4]}`,`${s[0]} ${tl_} ${vb} ${v[4]}`,`${s[0]} ${vb} ${tl_} ${v[4]}`,`${s[0]} ${vb} ${v[4]} ${tl_}`],end:".",why:Y("Порядок: время + кто + что делал + что. Можно и: «Нодира утром читала …», «Нодира читала утром …», «Нодира читала … утром».","Tartib: vaqt + kim + nima qildi + nima. Boshqa tartib ham mumkin: vaqt soʻzi boshda, egadan keyin yoki oxirda.","Order: time + who + did what + what. Other orders are possible: the time word at the start, after the subject or at the end.")}}
  if(k===2){const s=pk(SUBJ.filter(x=>x[0]!=="вы"&&x[0]!=="мы"));const pl=pk(PL);
   return {t:"order",q:INO,w:[cap(s[0]),"не",WAS[s[1]],...pl[0].split(" ")],a:[`${cap(s[0])} не ${WAS[s[1]]} ${pl[0]}`],end:".",why:Y("Порядок: кто + не + был / была / были + где.","Tartib: kim + не + был / была / были + qayerda.","Order: who + не + был / была / были + where.")}}
  const s=pk(SUBJ.filter(x=>x[1]!=="p"));
  const dl="делал"+(s[1]==="f"?"а":"");
  return {t:"order",q:INO,w:["Что",dl,s[0],"вчера"],a:[`Что ${dl} ${s[0]} вчера`,`Что ${dl} вчера ${s[0]}`,`Что ${s[0]} ${dl} вчера`,`Что вчера ${dl} ${s[0]}`],end:"?",why:Y("Вопрос: Что делал(а) + кто + вчера?","Savol: Что делал(а) + kim + вчера?","A question: Что делал(а) + who + вчера?")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(84);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["bf","Был, была, было, были","Был, была, было, были","Был, была, было, были"],["gd","Где был(а)?","Где был(а)? (qayerda edi)","Где был(а)? (where was he / she)"],["pl","Глагол: -л, -ла, -ли","Feʼl: -л, -ла, -ли","The verb: -л, -ла, -ли"],["sx","Я: он или она?","Я: erkak yoki ayol?","Я: a man or a woman?"],["tm","Вчера или сейчас?","Kecha yoki hozir?","Yesterday or now?"],["vf","Впиши форму","Shaklni yozing","Type the form"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");at++}while(seen.has(sg)&&at<200);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("bf",14,i=>i<10?BT_.bf(i*3+1):BT_.th(i));
 addN("gd",14,i=>BT_.gd(i));
 addN("pl",14,i=>BT_.pl(i*3+2));
 addN("sx",14,i=>BT_.sx(i));
 addN("tm",14,i=>BT_.tm(i));
 addN("vf",14,i=>BT_.vf(i*3+1));
 addN("ord",13,i=>BT_.ord([0,1,2,3][i%4]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.bf(),()=>B.bf(),()=>B.th(),()=>B.gd(),()=>B.gd(),()=>B.pl(),()=>B.pl(),()=>B.sx(),()=>B.sx(),()=>B.tm(),()=>B.tm(),()=>B.vf(),()=>B.vf(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([2,3])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Мария живёт в Ташкенте. Она студентка. В субботу утром она была в библиотеке. Она читала. Днём она гуляла в парке. Там было кафе. Вечером Мария была дома. Она слушала музыку и отдыхала. В воскресенье она ездила в Самарканд. Там она фотографировала город.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("В субботу Мария была в библиотеке.",0,"В тексте: «В субботу утром она была в библиотеке».","Matnda: «В субботу утром она была в библиотеке».","In the text: «В субботу утром она была в библиотеке».");
 tf("Утром Мария была дома.",1,"В тексте: «В субботу утром она была в библиотеке».","Matnda: «В субботу утром она была в библиотеке».","In the text: «В субботу утром она была в библиотеке».");
 tf("В парке был театр.",1,"В тексте: «Там было кафе».","Matnda: «Там было кафе».","In the text: «Там было кафе».");
 tf("Днём она гуляла в парке.",0,"В тексте: «Днём она гуляла в парке».","Matnda: «Днём она гуляла в парке».","In the text: «Днём она гуляла в парке».");
 tf("Вечером она читала.",1,"В тексте: «Она слушала музыку и отдыхала».","Matnda: «Она слушала музыку и отдыхала».","In the text: «Она слушала музыку и отдыхала».");
 tf("В воскресенье она ездила в Самарканд.",0,"В тексте: «В воскресенье она ездила в Самарканд».","Matnda: «В воскресенье она ездила в Самарканд».","In the text: «В воскресенье она ездила в Самарканд».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где Мария была утром?",["В парке.","Дома.","В библиотеке."],2,"В тексте: «утром она была в библиотеке».","Matnda: «утром она была в библиотеке».","In the text: «утром она была в библиотеке».");
 c("Что Мария делала в библиотеке?",["Читала.","Слушала музыку.","Фотографировала."],0,"В тексте: «Она читала».","Matnda: «Она читала».","In the text: «Она читала».");
 c("Где Мария была днём?",["В библиотеке.","В парке.","В Самарканде."],1,"В тексте: «Днём она гуляла в парке».","Matnda: «Днём она гуляла в парке».","In the text: «Днём она гуляла в парке».");
 c("Что было в парке?",["Кафе.","Театр.","Школа."],0,"В тексте: «Там было кафе».","Matnda: «Там было кафе».","In the text: «Там было кафе».");
 c("Что Мария делала вечером?",["Фотографировала город.","Гуляла в парке.","Слушала музыку и отдыхала."],2,"В тексте: «Вечером Мария была дома. Она слушала музыку и отдыхала».","Matnda: «Вечером Мария была дома. Она слушала музыку и отдыхала».","In the text: «Вечером Мария была дома. Она слушала музыку и отдыхала».");
 c("Куда Мария ездила в воскресенье?",["В Самарканд.","В Москву.","В Ташкент."],0,"В тексте: «ездила в Самарканд».","Matnda: «ездила в Самарканд».","In the text: «ездила в Самарканд».");
 c("Что Мария делала в Самарканде?",["Играла в футбол.","Фотографировала город.","Работала."],1,"В тексте: «Там она фотографировала город».","Matnda: «Там она фотографировала город».","In the text: «Там она фотографировала город».");
 c("Где живёт Мария?",["В Самарканде.","В Ташкенте.","В Москве."],1,"В тексте: «Мария живёт в Ташкенте».","Matnda: «Мария живёт в Ташкенте».","In the text: «Мария живёт в Ташкенте».");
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
 debug:{bank,buildTRKI,resolve,SUBJ,VB,PL,THERE,STRS}
};
});

/* Генераторы урока A1-5.3: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Объект — только мужской род, живое (кого?) и несколько неживых слов (контраст «что?»).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются,
   чтобы ударение не выдавало ответ. Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// кто действует: [имя, род]
const SUBJ=[["Ахмад","m"],["Нодира","f"],["Анна","f"],["Кейт","f"],["Алишер","m"],["Тимур","m"],["Мария","f"]];
// глаголы: [3-е лицо, инфинитив, форма «ты», форма «я», круг объектов: all — любой человек, close — близкие]
const VB=[["видит","видеть","видишь","вижу","all"],["знает","знать","знаешь","знаю","all"],["любит","любить","любишь","люблю","close"],["слушает","слушать","слушаешь","слушаю","all"],
 ["слышит","слышать","слышишь","слышу","all"],["понимает","понимать","понимаешь","понимаю","all"],["спрашивает","спрашивать","спрашиваешь","спрашиваю","all"],["ждёт","ждать","ждёшь","жду","all"]];
// люди: [Кто?, Кого?, группа: c — согласная (+а), y — -ь (-я), e — -ец (-ца), n — имя, близкий: 1]
const PEOPLE=[
 ["брат","брата","c",1],["друг","друга","c",1],["сосед","соседа","c",1],["студент","студента","c",0],["официант","официанта","c",0],["кассир","кассира","c",0],["врач","врача","c",0],["повар","повара","c",0],
 ["клиент","клиента","c",0],["турист","туриста","c",0],["хозяин","хозяина","c",0],["инженер","инженера","c",0],
 ["учитель","учителя","y",1],["водитель","водителя","y",0],["покупатель","покупателя","y",0],["гость","гостя","y",0],
 ["продавец","продавца","e",0],["отец","отца","e",1],["американец","американца","e",0],
 ["Ахмад","Ахмада","n",1],["Алишер","Алишера","n",1],["Тимур","Тимура","n",1]
].map(x=>({nom:x[0],acc:x[1],g:x[2],close:x[3]}));
// неживое (контраст): [Что?, как выглядела бы «живая» форма, глагол]
const THING=[["стол","стола","видит"],["дом","дома","видит"],["автобус","автобуса","видит"],["телефон","телефона","видит"],["парк","парка","любит"],["город","города","любит"],["магазин","магазина","видит"],
 ["билет","билета","видит"],["журнал","журнала","видит"],["диван","дивана","видит"],["ключ","ключа","видит"],["трамвай","трамвая","видит"]];
// неверная форма-«ошибка ученика»: я вместо а, а вместо я, лишняя -а после -ец
const wrongOf=o=>o.g==="y"?o.nom.slice(0,-1)+"а":o.g==="e"?o.nom+"а":o.nom+"я";
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const okObj=(vb,o,s)=>o.nom!==s[0]&&(vb[4]==="all"||o.close===1);
const PRON=[["Я",0],["Ты",1],["Он",2],["Она",2],["Мы",3],["Вы",4],["Они",5]];
const VERB_TBL={};LESSON.verbs.forEach(v=>VERB_TBL[v[0]]=v[1]);
const STRS=["бра'та","дру'га","сосе'да","врача'","продавца'","отца'","официа'нта","покупа'теля","учи'теля","касси'ра","хозя'ина","тури'ста","клие'нта","води'теля","Тиму'ра","Али'шера","Ахма'да","инжене'ра","студе'нта","по'вара","го'стя"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const pair=()=>{for(let t=0;t<300;t++){const s=pk(SUBJ),vb=pk(VB),o=pk(PEOPLE);if(okObj(vb,o,s))return {s,vb,o}}return {s:SUBJ[0],vb:VB[0],o:PEOPLE[0]}};
 const ruleWhy=o=>o.g==="y"?Y(`-ь → -я: ${o.nom} → ${o.acc}.`,`-ь → -я: ${o.nom} → ${o.acc}.`,`-ь → -я: ${o.nom} → ${o.acc}.`):o.g==="e"?Y(`-ец → -ца: ${o.nom} → ${o.acc}.`,`-ец → -ца: ${o.nom} → ${o.acc}.`,`-ец → -ца: ${o.nom} → ${o.acc}.`):Y(`Кого? + -а: ${o.nom} → ${o.acc}.`,`«Кого?» — oxiriga -а qoʻshiladi: ${o.nom} → ${o.acc}.`,`«Кого?» — add -а: ${o.nom} → ${o.acc}.`);
 // --- форма «кого?»
 B.fm=(o0)=>{const {s,vb,o}=pair();const ob=o0||o;const s2=SUBJ.filter(x=>x[0]!==ob.nom);const sj=pk(s2);const v=pk(VB.filter(x=>x[4]==="all"||ob.close===1));
  const m=mk([ob.acc,ob.nom,wrongOf(ob)],ob.acc);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${sj[0]} ${v[0]} ___. (${ob.nom})`],o:m.o,a:m.a,ns:1,why:ruleWhy(ob)}};
 // --- живое или неживое: у людей меняется, у вещей — нет
 B.an=(o0)=>{const anim=o0?true:Math.random()<0.5;
  if(anim){const {s,vb,o}=pair();const ob=o0||o;const m=mk([ob.acc,ob.nom,wrongOf(ob)],ob.acc);
   return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s[0]} ${vb[0]} ___. (${ob.nom})`],o:m.o,a:m.a,ns:1,why:ruleWhy(ob)}}
  const th=pk(THING);const s=pk(SUBJ);const m=mk([th[0],th[1],th[0]+"я"],th[0]);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${s[0]} ${th[2]} ___. (${th[0]})`],o:m.o,a:m.a,ns:1,
   why:Y(`«Что?» — не живое: форма не меняется: ${th[0]}.`,`«Что?» — jonsiz narsa: shakl oʻzgarmaydi: ${th[0]}.`,`«Что?» — a thing: the form does not change: ${th[0]}.`)}};
 // --- вопросительное слово
 B.qw=()=>{const anim=Math.random()<0.65;let q,right,ans,why;
  if(anim){const vb=pk(VB.filter(v=>v[4]==="all"));const o=pk(PEOPLE);right="Кого";q=`— ___ ты ${vb[2]}? — Я ${vb[3]} ${o.acc}.`;why=Y("Человек — «Кого?».","Odam — «Кого?».","A person — «Кого?».")}
  else{const th=pk(THING);const vb=th[2]==="любит"?VB[2]:VB[0];right="Что";q=`— ___ ты ${vb[2]}? — Я ${vb[3]} ${th[0]}.`;why=Y("Вещь — «Что?».","Narsa — «Что?».","A thing — «Что?».")}
  const m=mk(["Кого","Что","Кто"],right);
  return {t:"choice",q:[I(CH+". Soʻroq soʻzini tanlang.",CH+". Choose the question word.",CH+". Выберите вопросительное слово."),q],o:m.o,a:m.a,ns:1,why}};
 // --- форма глагола
 B.vb=(p0,vi0)=>{const p=p0||pk(PRON);const vname=vi0!==undefined?vi0:pk(["видеть","ждать","спрашивать","знать","слушать","слышать","понимать","любить"]);const f=VERB_TBL[vname];
  const o=pk(PEOPLE.filter(x=>vname==="любить"?x.close===1:true));const right=f[p[1]];
  const others=[...new Set(f.filter((x,i)=>x!==right&&i!==p[1]))];const opts=[right,...sh(others).slice(0,2)];const m=mk(opts,right);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${p[0]} ___ ${o.acc}. (${vname})`],o:m.o,a:m.a,ns:1,
   why:Y(`${p[0]} → ${right}.`,`${p[0]} → ${right}.`,`${p[0]} → ${right}.`)}};
 // --- вписать форму «кого?»
 B.tw=(o0)=>{const o=o0||pk(PEOPLE);const v=pk(VB.filter(x=>x[4]==="all"||o.close===1));const s=pk(SUBJ.filter(x=>x[0]!==o.nom));
  return {t:"type",q:[I(VS+". Soʻzni «Кого?» shaklida yozing.",VS+". Write the word in the «Кого?» form.",VS+". Впишите слово в форме «Кого?»."),`${s[0]} ${v[0]} … (${o.nom})`],a:[o.acc],ns:1,why:ruleWhy(o)}};
 // --- Кто? или Кого?
 B.sb=(o0,k0)=>{const o=o0||pk(PEOPLE.filter(x=>x.g!=="n"));const k=k0===undefined?(Math.random()<0.5?0:1):k0;const v=pk(VB.filter(x=>x[4]==="all"||o.close===1));
  const other=pk(PEOPLE.filter(x=>x.g==="n"&&x.nom!==o.nom));
  if(k===0){const m=mk([cap(o.nom),cap(o.acc),cap(wrongOf(o))],cap(o.nom));
   return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),`___ ${v[0]} ${other.acc}. (${o.nom})`],o:m.o,a:m.a,ns:1,
    why:Y(`Кто видит, знает, ждёт? ${cap(o.nom)}. После глагола — «Кого?»: ${other.acc}.`,`Kim koʻradi, biladi, kutadi? ${cap(o.nom)}. Feʼldan keyin — «Кого?»: ${other.acc}.`,`Who sees, knows, waits? ${cap(o.nom)}. After the verb — «Кого?»: ${other.acc}.`)}}
  const sj=pk(SUBJ.filter(x=>x[0]!==o.nom));const m=mk([o.acc,o.nom,wrongOf(o)],o.acc);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),`${sj[0]} ${v[0]} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:ruleWhy(o)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Kim qilsa, oʻshandan boshlang.","Make a sentence. Start with the one who does it.","Составьте предложение. Начните с того, кто это делает.");
 B.ord=()=>{const {s,vb,o}=pair();const objw=o.g==="n"?o.acc:o.acc;const a=[`${s[0]} ${vb[0]} ${objw}`,`${s[0]} ${objw} ${vb[0]}`];
  return {t:"order",q:ordQ,w:[s[0],vb[0],objw],a,end:".",why:Y("Порядок: кто — что делает — кого.","Tartib: kim — nima qiladi — kimni.","Order: who — what he does — whom.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+". "+(/[ьа]$/.test(raw)&&/(врача|продавца|отца)/.test(raw)?"У слов врач, продавец, отец ударение на окончании.":"Ударение такое же, как в слове «Кто?»: брат → бра́та."),"Toʻgʻri: "+right+". "+(/(врача|продавца|отца)/.test(raw)?"Врач, продавец, отец soʻzlarida urgʻu oxirida.":"Urgʻu «Кто?» shaklidagi kabi: брат → бра́та."),"Correct: "+right+". "+(/(врача|продавца|отца)/.test(raw)?"In врач, продавец, отец the stress is on the ending.":"The stress is the same as in «Кто?»: брат → бра́та."))}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(53);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["fm","Кого? Форма слова","Кого? Soʻz shakli","Кого? The form of the word"],["an","Живое или неживое","Jonli yoki jonsiz","A person or a thing"],["qw","Кого? или Что?","Кого? yoki Что?","Кого? or Что?"],["vb","Глагол: форма","Feʼl: shakli","Verb: the form"],["tw","Впиши: Кого?","Yozing: Кого?","Type: Кого?"],["sb","Кто? или Кого?","Кто? yoki Кого?","Кто? or Кого?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<2500){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 { // форма «кого?»: 14 разных слов (по группам: 7 на согласную, 3 на -ь, 2 на -ец, 2 имени)
  const pc=shT(PEOPLE.filter(o=>o.g==="c")).slice(0,7),py=shT(PEOPLE.filter(o=>o.g==="y")).slice(0,3),pe=shT(PEOPLE.filter(o=>o.g==="e")).slice(0,2),pn=shT(PEOPLE.filter(o=>o.g==="n")).slice(0,2);
  shT(pc.concat(py,pe,pn)).forEach(o=>out.push(Object.assign({g:"fm"},BT_.fm(o)))) }
 addN("an",14,()=>BT_.an());
 addN("qw",12,()=>BT_.qw());
 addN("vb",14,i=>BT_.vb(PRON[i%7]));
 { const pool=shT(PEOPLE).slice(0,12);pool.forEach(o=>out.push(Object.assign({g:"tw"},BT_.tw(o)))) }
 addN("sb",12,i=>BT_.sb(undefined,i%2));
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
 const prs=shuffle(PRON.slice());
 [()=>B.qw(),()=>B.qw(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.an(),()=>B.an(),()=>B.vb(prs[0]),()=>B.vb(prs[1]),()=>B.tw(),()=>B.tw(),()=>B.sb(undefined,0),()=>B.sb(undefined,1),()=>B.ord(),()=>B.st(),()=>B.fm()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Сегодня я на рынке. Здесь мой друг Тимур. Тимур знает продавца. Я вижу продавца и покупателя. Продавец спрашивает покупателя: «Что вы хотите?» Вечером мы в кафе. Я жду официанта. Тимур тоже ждёт официанта. Официант видит Тимура. Он спрашивает Тимура: «Что вы хотите?» Тимур хочет чай. Я хочу кофе.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 1, 0
 tf("Ахмад студент.",0,Y("В тексте: «Я студент».","Matnda: «Я студент».","In the text: «Я студент»."));
 tf("Сегодня Ахмад в магазине.",1,Y("В тексте: «Сегодня я на рынке».","Matnda: «Сегодня я на рынке».","In the text: «Сегодня я на рынке»."));
 tf("Тимур знает продавца.",0,Y("В тексте: «Тимур знает продавца».","Matnda: «Тимур знает продавца».","In the text: «Тимур знает продавца»."));
 tf("Ахмад ждёт Тимура на рынке.",1,Y("В тексте: «Я жду официанта» (вечером, в кафе).","Matnda: «Я жду официанта» (kechqurun, kafeda).","In the text: «Я жду официанта» (in the evening, in the café)."));
 tf("Официант видит Ахмада.",1,Y("В тексте: «Официант видит Тимура».","Matnda: «Официант видит Тимура».","In the text: «Официант видит Тимура»."));
 tf("Тимур хочет чай.",0,Y("В тексте: «Тимур хочет чай».","Matnda: «Тимур хочет чай».","In the text: «Тимур хочет чай»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где Ахмад сегодня?"],["В кафе.","На рынке.","В парке."],1,W("В тексте: «Сегодня я на рынке».","Matnda: «Сегодня я на рынке».","In the text: «Сегодня я на рынке»."));
 c(["Кто здесь?"],["Друг Тимур.","Брат Алишер.","Учитель."],0,W("В тексте: «Здесь мой друг Тимур».","Matnda: «Здесь мой друг Тимур».","In the text: «Здесь мой друг Тимур»."));
 c(["Кого знает Тимур?"],["Покупателя.","Продавца.","Официанта."],1,W("В тексте: «Тимур знает продавца».","Matnda: «Тимур знает продавца».","In the text: «Тимур знает продавца»."));
 c(["Кого спрашивает продавец?"],["Покупателя.","Тимура.","Кассира."],0,W("В тексте: «Продавец спрашивает покупателя».","Matnda: «Продавец спрашивает покупателя».","In the text: «Продавец спрашивает покупателя»."));
 c(["Где Ахмад вечером?"],["На рынке.","В кафе.","Дома."],1,W("В тексте: «Вечером мы в кафе».","Matnda: «Вечером мы в кафе».","In the text: «Вечером мы в кафе»."));
 c(["Кого ждёт Ахмад в кафе?"],["Официанта.","Продавца.","Хозяина."],0,W("В тексте: «Я жду официанта».","Matnda: «Я жду официанта».","In the text: «Я жду официанта»."));
 c(["Кого видит официант?"],["Ахмада.","Тимура.","Продавца."],1,W("В тексте: «Официант видит Тимура».","Matnda: «Официант видит Тимура».","In the text: «Официант видит Тимура»."));
 c(["Что хочет Ахмад?"],["Чай.","Кофе.","Молоко."],1,W("В тексте: «Я хочу кофе».","Matnda: «Я хочу кофе».","In the text: «Я хочу кофе»."));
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
 debug:{bank,buildTRKI,resolve,PEOPLE,SUBJ,VB,THING,STRS,PRON,wrongOf}
};
});

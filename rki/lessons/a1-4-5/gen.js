/* Генераторы урока A1-4.5: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих (прилагательные 4.4 повторяются, новые — высокий, тихий, интересный, шумный, зелёный, современный, известный).
   Правило: в каждом задании ровно один верный ответ; неверные варианты — форма другого рода или «Кто? Что?»; пары «прилагательное + место» осмысленные.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ввод и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl,nat}=E;
const A=s=>s.replace(/'/g,"́");
// слова для режима «Слова и перевод»: 9 слов урока + 5 прилагательных A1-4.4 (повторение; ответы о значении, не о форме)
const REV=[["большо'й","katta","big, large"],["ма'ленький","kichik","small"],["но'вый","yangi","new"],["краси'вый","chiroyli","beautiful"],["све'тлый","yorugʻ","light, bright"]];
const ALLW=WORDS.concat(REV);
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// прилагательные: [он, она, оно, где? он·оно, где? она]
const ADJ={
 big:["большой","большая","большое","большом","большой"],
 small:["маленький","маленькая","маленькое","маленьком","маленькой"],
 new:["новый","новая","новое","новом","новой"],
 old:["старый","старая","старое","старом","старой"],
 beaut:["красивый","красивая","красивое","красивом","красивой"],
 tall:["высокий","высокая","высокое","высоком","высокой"],
 light:["светлый","светлая","светлое","светлом","светлой"],
 dark:["тёмный","тёмная","тёмное","тёмном","тёмной"],
 quiet:["тихий","тихая","тихое","тихом","тихой"],
 comf:["удобный","удобная","удобное","удобном","удобной"],
 intr:["интересный","интересная","интересное","интересном","интересной"],
 noisy:["шумный","шумная","шумное","шумном","шумной"],
 green:["зелёный","зелёная","зелёное","зелёном","зелёной"],
 mod:["современный","современная","современное","современном","современной"],
 fam:["известный","известная","известное","известном","известной"]
};
// места: [Кто? Что?, Где? (без «в/на»), род m/f/n, в/на, кто может быть там (s — школа, u — университет, a — взрослые, * — все), какие прилагательные подходят, флаги: L — «живёт», V — годится для режима «в или на»]
const PL=[
 ["дом","доме","m","в","*","big small new old beaut tall quiet light dark mod","L"],
 ["город","городе","m","в","*","big small new old beaut quiet noisy green mod fam","LV"],
 ["район","районе","m","в","*","big new old beaut quiet noisy green fam","LV"],
 ["парк","парке","m","в","*","big small new old beaut quiet green fam","V"],
 ["магазин","магазине","m","в","*","big small new old mod noisy","V"],
 ["музей","музее","m","в","*","big small new old intr fam mod","V"],
 ["ресторан","ресторане","m","в","a","big small new old beaut noisy mod fam","V"],
 ["университет","университете","m","в","u","big new old beaut fam mod","V"],
 ["кабинет","кабинете","m","в","a","big small light dark quiet comf mod","V"],
 ["банк","банке","m","в","a","big small new old mod","V"],
 ["лес","лесу","m","в","*","big dark quiet beaut old green","V"],
 ["стадион","стадионе","m","на","*","big small new old beaut noisy mod fam","V"],
 ["вокзал","вокзале","m","на","*","big new old beaut noisy mod","V"],
 ["мост","мосту","m","на","*","old new tall big beaut fam mod","V"],
 ["берег","берегу","m","на","*","tall beaut quiet green","V"],
 ["квартира","квартире","f","в","*","big small new old light dark beaut quiet comf mod","L"],
 ["комната","комнате","f","в","*","big small light dark quiet beaut comf new","LV"],
 ["школа","школе","f","в","s","big small new old beaut quiet mod fam","V"],
 ["библиотека","библиотеке","f","в","*","big small new old beaut light quiet mod fam","V"],
 ["больница","больнице","f","в","*","big small new old mod","V"],
 ["гостиница","гостинице","f","в","a","big small new old beaut quiet comf noisy fam mod","V"],
 ["поликлиника","поликлинике","f","в","*","big small new mod","V"],
 ["аптека","аптеке","f","в","*","big small new old mod","V"],
 ["спальня","спальне","f","в","*","big small light dark beaut quiet comf","V"],
 ["улица","улице","f","на","*","big small new old beaut quiet dark light noisy green fam","V"],
 ["станция","станции","f","на","*","big small new old beaut noisy mod","V"],
 ["остановка","остановке","f","на","*","big small new old noisy mod","V"],
 ["выставка","выставке","f","на","a","big new beaut intr fam mod","V"],
 ["кухня","кухне","f","на","*","big small light dark new beaut comf mod","V"],
 ["кафе","кафе","n","в","*","big small new old beaut light quiet noisy mod fam","V"],
 ["общежитие","общежитии","n","в","u","big small new old light quiet noisy mod","LV"],
 ["Россия","России","f","в","a","big beaut","V"],
 ["Италия","Италии","f","в","a","beaut","V"],
 ["Армения","Армении","f","в","a","small beaut","V"],
 ["Индия","Индии","f","в","a","big beaut","V"]
].map(p=>({nom:p[0],prep:p[1],g:p[2],pp:p[3],who:p[4],adjs:p[5].split(" "),live:/L/.test(p[6]),vn:/V/.test(p[6])}));
const LIVE=PL.filter(p=>p.live);
const COUN=["Россия","Италия","Армения","Индия"];
const VNP=PL.filter(p=>p.vn);
const PEOPLE=["Ахмад","Кейт","Нодира","Анна","Алишер","Гульнара","Мама","Папа"];
const WHO={s:["Алишер","Анна","Кейт"],u:["Гульнара"],a:["Ахмад","Кейт","Нодира","Мама","Папа"],"*":PEOPLE.filter(x=>x!=="Гульнара")};
const low=n=>/^(Мама|Папа)$/.test(n)?n.toLowerCase():n;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const other=pp=>pp==="в"?"на":"в";
const fR=(a,g)=>g==="f"?a[4]:a[3];                    // верная форма «Где?»
const fW=(a,g)=>g==="f"?a[3]:a[4];                    // форма другого рода
const fN=(a,g)=>g==="f"?a[1]:g==="n"?a[2]:a[0];       // «Кто? Что?» того же рода
const GN={m:["он","он","masculine (он)"],f:["она","она","feminine (она)"],n:["оно","оно","neuter (оно)"]};
const PSTR=["большо'м","большо'й","ма'леньком","ма'ленькой","но'вом","но'вой","ста'ром","ста'рой","краси'вом","краси'вой","све'тлом","све'тлой","ти'хом","ти'хой","высо'ком","удо'бном","удо'бной","интере'сном","интере'сной","шу'мном","шу'мной","совреме'нном","совреме'нной","изве'стном","изве'стной","како'м"];
const PLK=PL.filter(p=>!COUN.includes(p.nom));
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const person=p=>pk(WHO[p.who]||WHO["*"]);
 const adjOf=p=>ADJ[pk(p.adjs)];
 // в каком виде подаётся предложение: «живёт в …» или «сейчас в/на …»
 const frame=(p,n,txt)=>p.live&&pk([0,1])===0?`${cap(n)} живёт ${p.pp} ${txt}`:`${cap(n)} сейчас ${p.pp} ${txt}`;
 const why=(p,a)=>{const f=fR(a,p.g),g=GN[p.g];const end=p.g==="f"?"-ой":"-ом";
  return Y(`«${p.nom}» — ${g[0]}: ${end}. ${p.pp} ${f} ${p.prep}.`,`«${p.nom}» — ${g[1]}: ${end}. ${p.pp} ${f} ${p.prep}.`,`«${p.nom}» is ${g[2]}: ${end}. ${p.pp} ${f} ${p.prep}.`)};
 // --- в каком / в какой (форма «какой» — повторение A1-4.4)
 B.kak=(p0)=>{const p=p0||pk(PLK);const Pp=cap(p.pp);const r=p.g==="f"?"какой":"каком";const w=p.g==="f"?"каком":"какой";const nom=p.g==="f"?"Какая":p.g==="n"?"Какое":"Какой";
  const m=mk([`${Pp} ${r}`,`${Pp} ${w}`,nom],`${Pp} ${r}`);const G=GN[p.g];
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the words.",CH+". Выберите слова."),`___ ${p.prep}?`],o:m.o,a:m.a,ns:1,
   why:Y(`«${p.nom}» — ${G[0]}: «${Pp} ${r}».`,`«${p.nom}» — ${G[1]}: «${Pp} ${r}».`,`«${p.nom}» is ${G[2]}: «${Pp} ${r}».`)}};
 // --- окончание: -ом / -ой / -ое
 B.end=(p0)=>{const p=p0||pk(PL);const a=adjOf(p);const stem=a[0].slice(0,-2);const r=p.g==="f"?"-ой":"-ом";const m=mk(["-ом","-ой","-ое"],r);
  return {t:"choice",q:[I(CH+". Oxirini tanlang.",CH+". Choose the ending.",CH+". Выберите окончание."),`${p.pp} ${stem}… ${p.prep}`],o:m.o,a:m.a,ns:1,why:why(p,a)}};
 // --- выбрать форму: верная / форма другого рода / «Кто? Что?»
 B.frm=(p0)=>{const p=p0||pk(PL);const n=person(p);const a=adjOf(p);const nomO=[fN(a,p.g),a[0],a[1],a[2]].find(x=>x!==fR(a,p.g)&&x!==fW(a,p.g));      // «большой» (он) совпал бы с формой «Где?» (она): берём другую «Кто? Что?»
  const m=mk([fR(a,p.g),fW(a,p.g),nomO],fR(a,p.g));
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),frame(p,n,`___ ${p.prep}.`)],o:m.o,a:m.a,ns:1,why:why(p,a)}};
 // --- вписать слово в форме «Где?»
 B.wh=(p0)=>{const p=p0||pk(PL);const n=person(p);const a=ADJ[pk(p.adjs.filter(k=>k!=="dark"&&k!=="green"))];     // «ё» в ответах на ввод не берём
  return {t:"type",q:[I(VS+". Soʻzni «Где?» shaklida yozing.",VS+". Write the word in the «Где?» form.",VS+". Впишите слово в форме «Где?»."),frame(p,n,`___ ${p.prep}. (${a[0]})`)],a:[fR(a,p.g)],ns:1,why:why(p,a)}};
 // --- «в» или «на»: выбрать фразу
 B.vn=(p0)=>{const p=p0||pk(VNP);const n=person(p);const a=adjOf(p);const f=fR(a,p.g);
  const m=mk([`${p.pp} ${f} ${p.prep}`,`${other(p.pp)} ${f} ${p.prep}`,`${p.pp} ${fW(a,p.g)} ${p.prep}`],`${p.pp} ${f} ${p.prep}`);
  return {t:"choice",q:[I(CH+". Toʻgʻri javobni tanlang.",CH+". Choose the correct answer.",CH+". Выберите правильный ответ."),`${cap(n)} сейчас ___. (${fN(a,p.g)} ${p.nom})`],o:m.o,a:m.a,ns:1,
   why:Y(`«${p.pp}» + «${f}»: ${p.pp} ${f} ${p.prep}. «в» и «на» надо знать парами с местом.`,`«${p.pp}» + «${f}»: ${p.pp} ${f} ${p.prep}. «в» va «на» ni joy bilan juftlab yodlang.`,`«${p.pp}» + «${f}»: ${p.pp} ${f} ${p.prep}. Learn «в» and «на» in pairs with the place.`)}};
 // --- вопрос к ответу: «В каком …? / В какой …?»
 B.qa=(p0)=>{const p=p0||pk(LIVE.filter(x=>!COUN.includes(x.nom)));const n=person(p);const a=adjOf(p);const f=fR(a,p.g);
  const qw=x=>`В ${x.g==="f"?"какой":"каком"} ${x.prep}?`;
  const others=sh(LIVE.filter(x=>x.nom!==p.nom&&!COUN.includes(x.nom))).slice(0,2);
  const m=mk([qw(p),qw(others[0]),qw(others[1])],qw(p));
  const G=GN[p.g];
  return {t:"choice",q:[I(CH+". Savolni tanlang.",CH+". Choose the question.",CH+". Выберите вопрос."),`— ___ — ${cap(low(n))} живёт в ${f} ${p.prep}.`],o:m.o,a:m.a,
   why:Y(`В ответе «${f} ${p.prep}» — слово «${p.nom}». Вопрос: «${qw(p)}»`,`Javobda «${f} ${p.prep}» — «${p.nom}» soʻzi. Savol: «${qw(p)}»`,`The answer «${f} ${p.prep}» has the word «${p.nom}». The question: «${qw(p)}»`)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing.","Make a sentence.","Составьте предложение.");
 B.ord=(k0)=>{const k=k0===undefined?pk([0,1]):k0%2;
  if(k===0){const p=pk(PL.filter(x=>x.who==="*"));const n=person(p);const a=adjOf(p);const ph=`${p.pp} ${fR(a,p.g)} ${p.prep}`;
   const live=p.live&&pk([0,1])===0;const v=live?"живёт":"сейчас";
   const ans=live?[`${cap(n)} живёт ${ph}`,`${cap(ph)} живёт ${low(n)}`]:[`${cap(n)} сейчас ${ph}`,`Сейчас ${low(n)} ${ph}`,`${cap(n)} ${ph} сейчас`];
   return {t:"order",q:ordQ,w:[low(n),v,ph],a:ans,end:".",why:Y("Порядок: кто — что делает — где. «в большом доме» — одна группа: прилагательное перед существительным.","Tartib: kim — nima qiladi — qayerda. «в большом доме» — bitta guruh: sifat otdan oldin.","Order: who — what he does — where. «в большом доме» is one group: the adjective is before the noun.")}}
  const p=pk(PL.filter(x=>x.who==="*"));const a=adjOf(p);const ph=`${p.pp} ${fR(a,p.g)} ${p.prep}`;
  return {t:"order",q:I("Soʻz birikmasini tuzing.","Make a phrase.","Составьте словосочетание."),w:ph.split(" "),a:[ph],end:"",why:Y("Порядок: «в» (или «на») — прилагательное — существительное.","Tartib: «в» (yoki «на») — sifat — ot.","Order: «в» (or «на») — adjective — noun.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(PSTR);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение остаётся на том же слоге, что в слове «Кто? Что?»: новый → в новом. Только «большой» и «какой» — на окончании.","Toʻgʻri: "+right+". Urgʻu oʻsha boʻgʻinda qoladi: новый → в новом. Faqat «большой» va «какой» — oxirida.","Correct: "+right+". The stress stays on the same syllable: новый → в новом. Only «большой» and «какой» have it on the ending.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(45);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["kak","В каком? В какой?","В каком? В какой?","В каком? В какой?"],["end","Окончание -ом / -ой","-ом / -ой oxiri","The ending -ом / -ой"],["frm","Выбери форму","Shaklni tanlang","Choose the form"],["wh","Впиши слово","Soʻzni yozing","Type the word"],["vn","в или на","в yoki на","в or на"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<1200){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: 9 слов урока + 5 повторных (14)
 shT(ALLW).forEach(w=>{const others=shT(ALLW.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>ALLW.indexOf(v))})});
 // 2–9
 addN("kak",12,i=>BT_.kak());
 addN("end",14,i=>BT_.end());
 addN("frm",14,i=>BT_.frm());
 addN("wh",14,i=>BT_.wh());
 addN("vn",12,i=>BT_.vn());
 addN("qa",12,i=>BT_.qa());
 addN("ord",12,i=>BT_.ord(i));
 shT(PSTR).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(ALLW.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>ALLW.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.kak(),()=>B.end(),()=>B.end(),()=>B.frm(),()=>B.frm(),()=>B.frm(),()=>B.vn(),()=>B.vn(),()=>B.wh(),()=>B.wh(),()=>B.wh(),()=>B.qa(),()=>B.qa(),()=>B.ord(0),()=>B.ord(1),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Кейт. Я живу в Ташкенте, в новом районе. Это зелёный и тихий район. Моя квартира маленькая, но светлая. Я работаю в современной школе. Ахмад живёт в Самарканде. Он живёт в светлой квартире на шумной улице. Гульнара живёт в Ташкенте, в старом общежитии. Вечером она в известном музее.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 const W=(r,u,e)=>Y(r,u,e);
 tf("Район Кейт зелёный.",0,W("В тексте: «Это зелёный и тихий район».","Matnda: «Это зелёный и тихий район».","In the text: «Это зелёный и тихий район»."));
 tf("Кейт работает в современной школе.",0,W("В тексте: «Я работаю в современной школе».","Matnda: «Я работаю в современной школе».","In the text: «Я работаю в современной школе»."));
 tf("Квартира Кейт большая.",1,W("В тексте: «Моя квартира маленькая».","Matnda: «Моя квартира маленькая».","In the text: «Моя квартира маленькая»."));
 tf("Вечером Гульнара в известном музее.",0,W("В тексте: «Вечером она в известном музее».","Matnda: «Вечером она в известном музее».","In the text: «Вечером она в известном музее»."));
 tf("Гульнара живёт в новом общежитии.",1,W("В тексте: «в старом общежитии».","Matnda: «в старом общежитии».","In the text: «в старом общежитии»."));
 tf("Ахмад живёт на тихой улице.",1,W("В тексте: «на шумной улице».","Matnda: «на шумной улице».","In the text: «на шумной улице»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Где живёт Кейт?"],["В Ташкенте.","В Москве.","В Самарканде."],0,W("В тексте: «Я живу в Ташкенте».","Matnda: «Я живу в Ташкенте».","In the text: «Я живу в Ташкенте»."));
 c(["В какой квартире живёт Кейт?"],["В большой.","В новой.","В маленькой."],2,W("В тексте: «Моя квартира маленькая».","Matnda: «Моя квартира маленькая».","In the text: «Моя квартира маленькая»."));
 c(["В какой школе работает Кейт?"],["В старой.","В современной.","В новой."],1,W("В тексте: «в современной школе».","Matnda: «в современной школе».","In the text: «в современной школе»."));
 c(["Где живёт Ахмад?"],["В Москве.","В Самарканде.","В Ташкенте."],1,W("В тексте: «Ахмад живёт в Самарканде».","Matnda: «Ахмад живёт в Самарканде».","In the text: «Ахмад живёт в Самарканде»."));
 c(["В какой квартире живёт Ахмад?"],["В светлой.","В тёмной.","В старой."],0,W("В тексте: «в светлой квартире».","Matnda: «в светлой квартире».","In the text: «в светлой квартире»."));
 c(["На какой улице живёт Ахмад?"],["На тихой.","На шумной.","На новой."],1,W("В тексте: «на шумной улице».","Matnda: «на шумной улице».","In the text: «на шумной улице»."));
 c(["В каком общежитии живёт Гульнара?"],["В новом.","В большом.","В старом."],2,W("В тексте: «в старом общежитии».","Matnda: «в старом общежитии».","In the text: «в старом общежитии»."));
 c(["Где Гульнара вечером?"],["В красивой библиотеке.","В известном музее.","В новом кафе."],1,W("В тексте: «Вечером она в известном музее».","Matnda: «Вечером она в известном музее».","In the text: «Вечером она в известном музее»."));
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tl(ALLW[i])),a:q.opts.indexOf(ALLW.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tl(ALLW[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,PL,PEOPLE,PSTR,ADJ,LIVE,VNP,PLK}
};
});

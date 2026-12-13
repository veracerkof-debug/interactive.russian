/* Генераторы урока A1-4.3: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ; неверные варианты — неправильные формы или другие предлоги.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на ввод и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl,nat}=E;
const A=s=>s.replace(/'/g,"́");                       // команды с ударением: Вы'берите → Вы́берите
const CH=A("Вы'берите"),VS=A("Вста'вьте");
/* ---------- данные ---------- */
// места: [Кто? Что?, Где? (без «в/на»), в/на, кто может быть там: s — школа, u — университет, a — взрослые, * — все, x — без предложений о людях]
const PL=[
 ["школа","школе","в","s"],["больница","больнице","в","*"],["комната","комнате","в","*"],["квартира","квартире","в","*"],["гостиница","гостинице","в","a"],
 ["поликлиника","поликлинике","в","*"],["магазин","магазине","в","*"],["банк","банке","в","a"],["ресторан","ресторане","в","a"],["парк","парке","в","*"],
 ["университет","университете","в","u"],["класс","классе","в","s"],["выставка","выставке","на","a"],["станция","станции","на","*"],["занятие","занятии","на","a"],
 ["завод","заводе","на","*"],["концерт","концерте","на","*"],["улица","улице","на","*"],["урок","уроке","на","s"],
 ["базар","базаре","на","*"],["лекция","лекции","на","u"],["экскурсия","экскурсии","на","*"],["общежитие","общежитии","в","d"],["фотография","фотографии","на","x"]
];
const COUNTRIES=[["Россия","России"],["Англия","Англии"],["Турция","Турции"],["Италия","Италии"],["Германия","Германии"],["Индия","Индии"],["Армения","Армении"]];
const PLA=PL.map(p=>({nom:p[0],prep:p[1],pp:p[2],who:p[3],ii:/и$/.test(p[1])&&/(ия|ие)$/.test(p[0])}));
const COU=COUNTRIES.map(c=>({nom:c[0],prep:c[1],pp:"в",who:"c",ii:true,cou:true}));
const II=PLA.filter(p=>p.ii).concat(COU);                    // слова на -ия / -ие
const REG=PLA.filter(p=>!p.ii);                              // остальные места
const AMB={"квартира":1,"занятие":1,"завод":1,"лекция":1,"экскурсия":1,"урок":1};     // для них «неверный предлог + форма «где?»» мог бы сойти за верный
const PEOPLE=[["Ахмад","m"],["Кейт","f"],["Нодира","f"],["Анна","f"],["Алишер","m"],["Мама","f"],["Папа","m"],["Брат","m"]];
const WHO={c:["Ахмад","Кейт","Мама","Папа"],s:["Алишер","Анна","Кейт"],u:["Нодира","Ахмад"],d:["Брат"],a:["Ахмад","Кейт","Нодира","Мама","Папа"],"*":PEOPLE.map(p=>p[0]),x:PEOPLE.map(p=>p[0])};
const GEN=n=>PEOPLE.find(p=>p[0]===n)[1];
const low=n=>/^(Мама|Папа|Брат)$/.test(n)?n.toLowerCase():n;      // «мама», «папа» — с маленькой буквы не в начале предложения
const ROLE={"Ахмад":"студент","Нодира":"студентка","Кейт":"учительница","Алишер":"мальчик","Анна":"девочка"};
// слова с ударением в форме «где?» — для заданий на ударение: «Ита'лии»
const PSTR=["Ита'лии","Герма'нии","И'ндии","Арме'нии","Росси'и","А'нглии","Ту'рции","ста'нции","ле'кции","экску'рсии","общежи'тии","фотогра'фии","больни'це","ко'мнате","кварти'ре","поликли'нике","ста'нции","университе'те","гости'нице","рестора'не"];
const VP=[["работает",["школа","гостиница","банк","магазин","поликлиника","выставка","завод","больница","ресторан","университет"],["Мама","Папа"]],
          ["читает",["парк","комната","квартира","кафе"],["Алишер","Анна","Нодира","Ахмад","Кейт","Мама","Папа"]],
          ["гуляет",["парк","улица"],["Алишер","Анна","Нодира","Ахмад","Кейт","Мама","Папа"]],
          ["отдыхает",["парк","кафе","квартира","комната"],["Ахмад","Кейт","Нодира","Мама","Папа"]]];
const PLI=n=>PLA.concat(COU).find(p=>p.nom===n)||{nom:n,prep:n,pp:"в"};
const KAFE={nom:"кафе",prep:"кафе",pp:"в",who:"*"};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const other=pp=>pp==="в"?"на":"в";
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const person=pl=>pk(WHO[pl.who]||WHO["*"]);
 const B={};
 const wrongEnd=p=>/ия$/.test(p.nom)?p.nom.slice(0,-2)+"ие":/ие$/.test(p.nom)?p.nom.slice(0,-2)+"ию":/а$/.test(p.nom)?p.nom.slice(0,-1)+"и":p.nom+"и";
 const whyF=p=>p.ii?Y("Правило: -ия, -ие → -ии: "+p.nom+" → "+p.pp+" "+p.prep+".","Qoida: -ия, -ие → -ии: "+p.nom+" → "+p.pp+" "+p.prep+".","Rule: -ия, -ие → -ии: "+p.nom+" → "+p.pp+" "+p.prep+"."):Y("Обычно -е: "+p.nom+" → "+p.pp+" "+p.prep+".","Odatda -е: "+p.nom+" → "+p.pp+" "+p.prep+".","Usually -е: "+p.nom+" → "+p.pp+" "+p.prep+".");
 // --- выбрать форму «где?»
 B.frm=(p0)=>{const p=p0||pk(II.concat(REG));const n=person(p);const m=mk([p.prep,p.nom,wrongEnd(p)],p.prep);
  return {t:"choice",q:[I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму."),`${cap(n)} ${p.pp} ___. (${p.nom})`],o:m.o,a:m.a,ns:1,why:whyF(p)}};
 // --- «в» или «на»: выбрать фразу
 B.vn=(p0)=>{const p=p0||pk(PLA.filter(x=>x.who!=="x"));const n=person(p);
  const w1=AMB[p.nom]?`${other(p.pp)} ${p.nom}`:`${other(p.pp)} ${p.prep}`;
  const m=mk([`${p.pp} ${p.prep}`,w1,`${p.pp} ${p.nom}`],`${p.pp} ${p.prep}`);
  return {t:"choice",q:[I(CH+". Toʻgʻri javobni tanlang.",CH+". Choose the correct answer.",CH+". Выберите правильный ответ."),`${cap(n)} сейчас ___. (${p.nom})`],o:m.o,a:m.a,ns:1,
   why:Y(`«${p.pp}»: ${p.pp} ${p.prep}. Слова с «на» надо знать: выставка, завод, лекция, станция, концерт, занятие, улица, урок.`,`«${p.pp}»: ${p.pp} ${p.prep}. «на» bilan keladigan soʻzlarni yodlang: выставка, завод, лекция, станция, концерт, занятие, улица, урок.`,`«${p.pp}»: ${p.pp} ${p.prep}. Learn the words with «на»: выставка, завод, лекция, станция, концерт, занятие, улица, урок.`)}};
 // --- вписать слово в форме «где?»
 B.wh=(p0)=>{const p=p0||pk(PLA.filter(x=>x.who!=="x").concat(COU));const n=person(p);
  return {t:"type",q:[I(VS+". Soʻzni «Где?» shaklida yozing.",VS+". Write the word in the «Где?» form.",VS+". Впишите слово в форме «Где?»."),`${cap(n)} сейчас ${p.pp} ___. (${p.nom})`],a:[p.prep],ns:1,why:whyF(p)}};
 // --- вписать букву: и или е
 B.bl=(p0)=>{const p=p0||pk(PLA.filter(x=>x.who!=="x").concat(COU));const stem=p.prep.slice(0,-1),L=p.prep.slice(-1);
  return {t:"type",q:[I(VS+". Harfni qoʻying: и yoki е.",VS+". Insert the letter: и or е.",VS+". Впишите букву: и или е."),`${p.pp} ${stem}_`],a:[L],ns:1,why:whyF(p)}};
 // --- Откуда? Где? — из / в / на
 B.od=(k0)=>{const k=k0===undefined?pk([0,1]):k0;const n=pk(k===0?["Кейт","Мама","Папа"]:["Ахмад","Кейт","Мама","Папа"]);const c=(k===0&&n==="Кейт")?COU.find(x=>x.nom==="Англия"):pk(COU);const g=GEN(n)==="m"?"Он":"Она";
  const wh=k===0?"Откуда":"Где";const ans=k===0?"из":"в";const m=mk(["из","в","на"],ans);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),`— ${wh} ${low(n)}? — ${g} ___ ${c.prep}.`],o:m.o,a:m.a,
   why:k===0?Y("Откуда? → «из» + -ии: из "+c.prep+".","Откуда? → «из» + -ии: из "+c.prep+".","Откуда? → «из» + -ии: из "+c.prep+"."):Y("Где? → «в» + -ии: в "+c.prep+".","Где? → «в» + -ии: в "+c.prep+".","Где? → «в» + -ии: в "+c.prep+".")}};
 // --- вопрос к ответу
 B.qa=(k0)=>{const k=k0===undefined?pk([0,1,2]):k0;const n=pk(Object.keys(ROLE));const g=GEN(n)==="m"?"Он":"Она";
  let ans;if(k===0){const p=pk(PLA.filter(x=>x.who!=="x"&&WHO[x.who].includes(n)).concat(WHO.c.includes(n)?COU:[]));ans=`${g} ${p.pp} ${p.prep}.`}
  else if(k===1){const c=n==="Кейт"?COU.find(x=>x.nom==="Англия"):{prep:"Узбекистана"};ans=`${g} из ${c.prep}.`}else ans=`${g} ${ROLE[n]}.`;
  const rt=["Где","Откуда","Кто"][k];const m=mk([`Где ${n}?`,`Откуда ${n}?`,`Кто ${n}?`],`${rt} ${n}?`);
  return {t:"choice",q:[I(CH+". Savolni tanlang.",CH+". Choose the question.",CH+". Выберите вопрос."),`— ___ — ${ans}`],o:m.o,a:m.a,
   why:Y(["Ответ о месте — «Где?».","Ответ «из …» — «Откуда?».","Ответ о человеке — «Кто?»."][k],["Joy haqidagi javob — «Где?».","«из …» javobi — «Откуда?».","Odam haqidagi javob — «Кто?»."][k],["An answer about a place — «Где?».","The answer «из …» — «Откуда?».","An answer about a person — «Кто?»."][k])}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing.","Make a sentence.","Составьте предложение.");
 B.ord=(k0)=>{const k=k0===undefined?pk([0,1]):k0%2;
  const why=Y("Порядок: кто — что делает — где. Можно и по-другому: «Сейчас Ахмад в Италии».","Tartib: kim — nima qiladi — qayerda. Boshqacha ham mumkin: «Сейчас Ахмад в Италии».","Order: who — what he does — where. Another order is possible too: «Сейчас Ахмад в Италии».");
  if(k===0){const p=pk(PLA.filter(x=>x.who!=="x").concat(COU));const n=person(p);const ph=`${p.pp} ${p.prep}`;
   const a=[`${cap(n)} сейчас ${ph}`,`Сейчас ${low(n)} ${ph}`,`${cap(n)} ${ph} сейчас`];
   return {t:"order",q:ordQ,w:[low(n),"сейчас",ph],a,end:".",why}}
  const v=pk(VP);const p=PLI(pk(v[1]));const n=pk(v[2]);const ph=`${p.pp} ${p.prep}`;
  const a=[`${cap(n)} ${v[0]} ${ph}`,`${cap(ph)} ${low(n)} ${v[0]}`,`${cap(n)} ${ph} ${v[0]}`];
  return {t:"order",q:ordQ,w:[low(n),v[0],ph],a,end:".",why}};
 // --- ударение
 B.st=(x)=>{x=x||pk(PSTR);const raw=x.replace("'","");const at=x.indexOf("'")-1;const [pre,suf]=[raw.slice(0,at+1),raw.slice(at+1)];
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+". Ударение остаётся на том же слоге, что в слове «где?»: Италия → в Италии.","Toʻgʻri: "+right+". Urgʻu oʻsha boʻgʻinda qoladi: Италия → в Италии.","Correct: "+right+". The stress stays on the same syllable: Италия → в Италии.")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(43);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["frm","Форма -ии и -е","-ии va -е shakli","The forms -ии and -е"],["vn","в или на","в yoki на","в or на"],["wh","Впиши слово","Soʻzni yozing","Type the word"],["bl","Буква и или е","Harf: и yoki е","The letter и or е"],["od","Откуда? Где?","Откуда? Где?","Откуда? Где?"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<800){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 // 1. слова и перевод: каждое слово (15)
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 // 2. форма: 8 слов на -ия / -ие и 6 других мест
 {const a=shT(II).slice(0,8),b=shT(REG).slice(0,6);shT(a.concat(b)).forEach(p=>out.push(Object.assign({g:"frm"},BT_.frm(p))))}
 // 3. в или на (14 разных мест)
 shT(PLA.filter(x=>x.who!=="x")).slice(0,14).forEach(p=>out.push(Object.assign({g:"vn"},BT_.vn(p))));
 // 4. впиши слово (14 разных)
 shT(PLA.filter(x=>x.who!=="x").concat(COU)).slice(0,14).forEach(p=>out.push(Object.assign({g:"wh"},BT_.wh(p))));
 // 5. буква и или е (14 разных)
 shT(PLA.filter(x=>x.who!=="x").concat(COU)).slice(0,14).forEach(p=>out.push(Object.assign({g:"bl"},BT_.bl(p))));
 // 6. откуда? где? (12)
 addN("od",12,i=>BT_.od(i%2));
 // 7. вопрос и ответ (12)
 addN("qa",12,i=>BT_.qa(i%3));
 // 8. порядок слов (12)
 addN("ord",12,i=>BT_.ord(i));
 // 9. ударение (12)
 shT(PSTR).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 const iiw=()=>pkS(II),rg=()=>pkS(REG);
 [()=>B.frm(iiw()),()=>B.frm(iiw()),()=>B.frm(iiw()),()=>B.frm(rg()),()=>B.vn(),()=>B.vn(),()=>B.wh(),()=>B.wh(),()=>B.bl(),()=>B.od(0),()=>B.od(1),()=>B.qa(0),()=>B.qa(1),()=>B.ord(0),()=>B.ord(1),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я из Узбекистана. Сейчас я в Италии, на экскурсии. Я студент. Вечером я в гостинице. Это Нодира. Она студентка. Сейчас она на лекции. Это Кейт. Она из Англии. Сейчас она в Узбекистане, в школе. Это Анна. Она на станции. Это Алишер. Он в поликлинике.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Ахмад из Италии.",1,Y("В тексте: «Я из Узбекистана». Сейчас он в Италии.","Matnda: «Я из Узбекистана». Hozir u Italiyada.","In the text: «Я из Узбекистана». Now he is in Italy."));
 tf("Ахмад вечером в гостинице.",0,Y("В тексте: «Вечером я в гостинице».","Matnda: «Вечером я в гостинице».","In the text: «Вечером я в гостинице»."));
 tf("Нодира сейчас на лекции.",0,Y("В тексте: «Сейчас она на лекции».","Matnda: «Сейчас она на лекции».","In the text: «Сейчас она на лекции»."));
 tf("Кейт сейчас в Англии.",1,Y("В тексте: «Сейчас она в Узбекистане, в школе».","Matnda: «Сейчас она в Узбекистане, в школе».","In the text: «Сейчас она в Узбекистане, в школе»."));
 tf("Анна на заводе.",1,Y("В тексте: «Она на станции».","Matnda: «Она на станции».","In the text: «Она на станции»."));
 tf("Алишер в поликлинике.",0,Y("В тексте: «Он в поликлинике».","Matnda: «Он в поликлинике».","In the text: «Он в поликлинике»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Откуда Ахмад?"],["Из Италии.","Из Узбекистана.","Из Англии."],1,W("В тексте: «Я из Узбекистана».","Matnda: «Я из Узбекистана».","In the text: «Я из Узбекистана»."));
 c(["Где сейчас Ахмад?"],["В Германии.","В Италии.","В России."],1,W("В тексте: «Сейчас я в Италии, на экскурсии».","Matnda: «Сейчас я в Италии, на экскурсии».","In the text: «Сейчас я в Италии, на экскурсии»."));
 c(["Кто Нодира?"],["Студентка.","Студент.","Учительница."],0,W("В тексте: «Она студентка».","Matnda: «Она студентка».","In the text: «Она студентка»."));
 c(["Где сейчас Нодира?"],["На лекции.","На станции.","В поликлинике."],0,W("В тексте: «Сейчас она на лекции».","Matnda: «Сейчас она на лекции».","In the text: «Сейчас она на лекции»."));
 c(["Откуда Кейт?"],["Из России.","Из Англии.","Из Германии."],1,W("В тексте: «Она из Англии».","Matnda: «Она из Англии».","In the text: «Она из Англии»."));
 c(["Где сейчас Кейт?"],["В Англии.","В Узбекистане.","В Германии."],1,W("В тексте: «Сейчас она в Узбекистане, в школе».","Matnda: «Сейчас она в Узбекистане, в школе».","In the text: «Сейчас она в Узбекистане, в школе»."));
 c(["Где Анна?"],["На лекции.","На станции.","На заводе."],1,W("В тексте: «Она на станции».","Matnda: «Она на станции».","In the text: «Она на станции»."));
 c(["Где Алишер?"],["В школе.","В поликлинике.","В гостинице."],1,W("В тексте: «Он в поликлинике».","Matnda: «Он в поликлинике».","In the text: «Он в поликлинике»."));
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
 debug:{bank,buildTRKI,resolve,PLA,COU,II,REG,PEOPLE,PSTR,VP}
};
});

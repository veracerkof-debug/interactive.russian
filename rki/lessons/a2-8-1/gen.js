/* Генераторы урока A2-8.1 «В саду, в лесу: -у / -ю» (модуль A2-8 «Где и как?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (родительный, творительный; именительный не берётся: он совпадает с винительным «куда?»), а не неслова; формы с двумя нормами («в аэропорте» в разговорной речи) в варианты не берутся.
   Не берутся: «о ком / о чём» как тема (только пара «в лесу — о лесе»), положение (стоит, лежит), множественное число и прилагательные (другие уроки модуля); изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира и Алишер (у дедушки и бабушки), Ахмад (аэропорт), Реза (мост), Кейт (Ташкент), Анна, Саша и Сергей (дача), Данил (рисует); новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «где?».","«Где?» shaklini tanlang.","Choose the form «где?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «что?» или «кто?».","Soʻzni kerakli shaklda yozing. Qavsda — «что?» yoki «кто?» soʻzi.","Type the word in the right form. In brackets — the «что?» or «кто?» word.");
const INEC=IN("Выберите окончание.","Oxirini tanlang.","Choose the ending.");
const INOC=IN("Где? или о чём? Выберите слово.","Где? yoki о чём? Soʻzni tanlang.","Где? or о чём? Choose the word.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// слова «где?»: n — «что?», l — «где?» (после в / на), pre — «в», «на», «во», k — «y» (-у / -ю, закрытый список) или «e» (-е), x — неверные варианты (настоящие формы того же слова), g — можно ли брать в режим «окончание»
const NN=[
 {n:"сад",l:"саду",pre:"в",k:"y",x:["сада","садом"],g:0},
 {n:"лес",l:"лесу",pre:"в",k:"y",x:["леса","лесом"],g:1},
 {n:"шкаф",l:"шкафу",pre:"в",k:"y",x:["шкафа","шкафом"],g:1},
 {n:"угол",l:"углу",pre:"в",k:"y",x:["угла","углом"],g:0},
 {n:"аэропорт",l:"аэропорту",pre:"в",k:"y",x:["аэропорта","аэропортом"],g:0},
 {n:"год",l:"году",pre:"в",k:"y",x:["года","годом"],g:1},
 {n:"порт",l:"порту",pre:"в",k:"y",x:["порта","портом"],g:0},
 {n:"мост",l:"мосту",pre:"на",k:"y",x:["моста","мостом"],g:0},
 {n:"пол",l:"полу",pre:"на",k:"y",x:["пола","полом"],g:0},
 {n:"берег",l:"берегу",pre:"на",k:"y",x:["берега","берегом"],g:1},
 {n:"край",l:"краю",pre:"на",k:"y",x:["края","краем"],g:0},
 {n:"дом",l:"доме",pre:"в",k:"e",x:["домом"],g:1},
 {n:"стол",l:"столе",pre:"на",k:"e",x:["стола","столом"],g:1},
 {n:"город",l:"городе",pre:"в",k:"e",x:["городом"],g:1},
 {n:"школа",l:"школе",pre:"в",k:"e",x:["школы","школой"],g:0},
 {n:"парк",l:"парке",pre:"в",k:"e",x:["парка","парком"],g:0},
 {n:"Ташкент",l:"Ташкенте",pre:"в",k:"e",x:["Ташкента","Ташкентом"],g:1},
 {n:"двор",l:"дворе",pre:"во",k:"e",x:["двора","двором"],g:1},
 {n:"дача",l:"даче",pre:"на",k:"e",x:["дачи","дачей"],g:0},
 {n:"комната",l:"комнате",pre:"в",k:"e",x:["комнаты","комнатой"],g:0}
];
const byN={};NN.forEach(x=>{byN[x.n]=x});
// предложения: p — начало (до слова «где?»), n — слово, q — конец; s — подлежащее, k — «к» (кто?) или «ч» (что?), m — можно поставить «в / на + слово» в начало; o — не брать в режим «порядок слов»
const f=(p,n,q,s,k,m,o)=>({p,n,q,s:s||"",k:k||"",m:m?1:0,o:o?1:0});
const FR=[
 f("Дедушка в","сад",".","Дедушка","к",1),f("Кошка в","сад",".","Кошка","к"),f("Нодира и Алишер в","сад",".","Нодира и Алишер","к"),f("Я отдыхаю в","сад",".","Я","к",1),f("В","сад","растут цветы.","","",0,1),f("Мы пьём чай в","сад",".","Мы","к",1),
 f("Мы гуляем в","лес",".","Мы","к",1),f("Анна гуляет в","лес",".","Анна","к",1),f("В","лес","тихо.","","",0,1),f("Я собираю грибы в","лес",".","Я","к",1),
 f("Куртка в","шкаф",".","Куртка","ч"),f("Платье в","шкаф",".","Платье","ч"),f("Тетрадь в","шкаф",".","Тетрадь","ч"),f("Кроссовки в","шкаф",".","Кроссовки","ч"),
 f("Кресло в","угол",".","Кресло","ч"),f("Лампа в","угол",".","Лампа","ч"),f("Чемодан в","угол",".","Чемодан","ч"),f("Мяч в","угол",".","Мяч","ч"),
 f("Реза на","мост",".","Реза","к"),f("Реза фотографирует на","мост",".","Реза","к",1),f("Машина на","мост",".","Машина","ч"),f("Мы на","мост",".","Мы","к"),
 f("Мяч на","пол",".","Мяч","ч"),f("Данил рисует на","пол",".","Данил","к",1),f("Чемодан на","пол",".","Чемодан","ч"),f("Кошка на","пол",".","Кошка","к"),
 f("Мы на","берег",".","Мы","к"),f("Лодка на","берег",".","Лодка","ч"),f("Мы отдыхаем на","берег",".","Мы","к",1),f("На","берег","тихо.","","",0,1),
 f("Ахмад в","аэропорт",".","Ахмад","к"),f("Кейт в","аэропорт",".","Кейт","к"),f("Ахмад ждёт самолёт в","аэропорт",".","Ахмад","к",1),
 f("Лодка в","порт",".","Лодка","ч"),
 f("В этом","год","Кейт живёт в Ташкенте.","","",0,1),f("В этом","год","Алишеру 12 лет.","","",0,1),f("В этом","год","Анна в школе.","","",0,1),
 f("Дом на","край","города.","Дом","ч",0,1),f("Кошка на","край","стола.","Кошка","к",0,1),
 f("Книга на","стол",".","Книга","ч"),f("Телефон на","стол",".","Телефон","ч"),f("Тетрадь на","стол",".","Тетрадь","ч"),
 f("Бабушка во","двор",".","Бабушка","к"),f("Данил играет во","двор",".","Данил","к",1),
 f("Алишер в","школа",".","Алишер","к"),f("Анна в","школа",".","Анна","к"),
 f("Мы живём в","город",".","Мы","к",1),f("Ахмад в","парк",".","Ахмад","к"),f("Кейт в","Ташкент",".","Кейт","к"),f("Сергей на","дача",".","Сергей","к"),
 f("Нодира в","комната",".","Нодира","к"),f("Мы в","дом",".","Мы","к"),f("Кошка в","дом",".","Кошка","к")
];
const FY=FR.filter(x=>byN[x.n].k==="y"),FE=FR.filter(x=>byN[x.n].k==="e");
const lc=(w,i)=>i===0?w:w;
const loc=x=>byN[x.n].l;
const full=x=>x.p+" "+loc(x)+(x.q&&!/^[.]/.test(x.q)?" "+x.q:x.q);
const hole=x=>x.p+" …"+(x.q&&!/^[.]/.test(x.q)?" "+x.q:x.q);
const rule=x=>{const w=byN[x.n];return w.k==="y"
 ?Y(`${w.n} → ${w.pre} ${w.l}: -${w.l.slice(-1)}, ударение на окончании (слово из списка).`,`${w.n} → ${w.pre} ${w.l}: -${w.l.slice(-1)}, urgʻu oxirida (roʻyxatdagi soʻz).`,`${w.n} → ${w.pre} ${w.l}: -${w.l.slice(-1)}, the stress is on the ending (a word from the list).`)
 :Y(`${w.n} → ${w.pre} ${w.l}: -е (слова нет в списке на -у).`,`${w.n} → ${w.pre} ${w.l}: -е (soʻz -у roʻyxatida yoʻq).`,`${w.n} → ${w.pre} ${w.l}: -е (the word is not in the list with -у).`)};
// пары «где? — о чём?»: ctx — начало предложения для «где?» (wh) и для «о чём?» (ab)
const ABV=["Мы говорим о","Я думаю о","Алишер рассказывает о"];
const OC=[
 {n:"лес",y:"лесу",e:"лесе",wh:["Мы гуляем в","Анна гуляет в","Я собираю грибы в"]},
 {n:"мост",y:"мосту",e:"мосте",wh:["Реза на","Мы на","Машина на"]},
 {n:"шкаф",y:"шкафу",e:"шкафе",wh:["Куртка в","Платье в","Тетрадь в"]},
 {n:"берег",y:"берегу",e:"береге",wh:["Мы на","Лодка на","Мы отдыхаем на"]},
 {n:"сад",y:"саду",e:"саде",wh:[]}
];
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["саду'","лесу'","шкафу'","мосту'","полу'","углу'","берегу'","аэропорту'","году'","порту'","краю'","краси'во","чемода'н","собира'ть","грибы'","расту'т","да'ча","у'гол","бе'рег","аэропо'рт"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «где?», «кто?» или «что?»
 B.ky=()=>{const x=pk(FR.filter(z=>z.s));const sub=pk([0,1])===0;
  const rest=x.p.slice(x.s.length);
  const txt=sub?`«${x.s}»${rest} ${loc(x)}${x.q&&!/^[.]/.test(x.q)?" "+x.q:x.q}`:`${x.p.slice(0,x.p.lastIndexOf(" "))} «${x.p.slice(x.p.lastIndexOf(" ")+1)} ${loc(x)}»${x.q&&!/^[.]/.test(x.q)?" "+x.q:x.q}`;
  const ans=sub?(x.k==="к"?"кто?":"что?"):"где?";
  const m=mk(["где?","кто?","что?"],ans);
  return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,
   why:sub?(x.k==="к"?Y(`«${x.s}» — человек или животное: «кто?».`,`«${x.s}» — odam yoki hayvon: «кто?» (kim?).`,`«${x.s}» is a person or an animal: «кто?» (who?).`):Y(`«${x.s}» — вещь: «что?».`,`«${x.s}» — narsa: «что?» (nima?).`,`«${x.s}» is a thing: «что?» (what?).`))
    :Y(`«${x.p.slice(x.p.lastIndexOf(" ")+1)} ${loc(x)}» — место: «где?».`,`«${x.p.slice(x.p.lastIndexOf(" ")+1)} ${loc(x)}» — joy: «где?» (qayerda?).`,`«${x.p.slice(x.p.lastIndexOf(" ")+1)} ${loc(x)}» is a place: «где?» (where?).`)}};
 // --- форма «где?» по слову «что?»
 B.fm=()=>{const w=pk(NN);const m=mk([w.l,...w.x],w.l);
  return {t:"choice",q:[INFM,`«${w.n}» → где? ${w.pre} …`],o:m.o,a:m.a,why:rule({n:w.n})}};
 // --- слово в предложении после «в» / «на»
 B.sn=()=>{const x=pk(FR);const w=byN[x.n];const m=mk([w.l,...w.x],w.l);
  return {t:"choice",q:[INSN,hole(x)+" ("+w.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=pk(FR);const w=byN[x.n];
  return {t:"type",q:[INV,`${hole(x)} (${w.n})`],a:w.n==="аэропорт"?[w.l,"аэропорте"]:[w.l],why:rule(x)}};
 // --- окончание -у, -е или -ю
 B.ec=()=>{const x=pk(FR.filter(z=>byN[z.n].g));const w=byN[x.n];const stem=w.l.slice(0,-1);const end="-"+w.l.slice(-1);
  const m=mk(["-у","-е","-ю"],end);
  return {t:"choice",q:[INEC,`${x.p} ${stem}…${x.q&&!/^[.]/.test(x.q)?" "+x.q:x.q}`],o:m.o,a:m.a,why:rule(x)}};
 // --- где? или о чём?
 B.oc=()=>{const c=pk(OC);const about=c.wh.length===0||pk([0,1])===0;const ctx=about?pk(ABV):pk(c.wh);const right=about?c.e:c.y;const m=mk([c.y,c.e],right);
  return {t:"choice",q:[INOC,`${ctx} … (${c.n})`],o:m.o,a:m.a,
   why:about?Y(`«о чём?» → после «о» всегда -е: о ${c.e}.`,`«о чём?» (nima haqida?) → «о» dan keyin doim -е: о ${c.e}.`,`«о чём?» (about what?) → after «о» it is always -е: о ${c.e}.`)
    :Y(`«где?» → ${c.y} (слово из списка, ударение на -у).`,`«где?» (qayerda?) → ${c.y} (roʻyxatdagi soʻz, urgʻu -у da).`,`«где?» (where?) → ${c.y} (a word from the list, the stress is on -у).`)}};
 // --- порядок слов
 B.ord=()=>{const x=pk(FR.filter(z=>!z.o));const w=byN[x.n];const toks=x.p.split(" ");const rest=x.q.replace(/[.]$/,"").split(" ").filter(Boolean);
  const pre=toks[toks.length-1],before=toks.slice(0,-1);const tiles=[...toks,w.l,...rest];
  const as=[tiles.join(" "),[pre,w.l,...before,...rest].join(" ")];
  if(x.s.split(" ").length===1&&before.length>=2)as.push([before[0],pre,w.l,...before.slice(1),...rest].join(" "));
  return {t:"order",q:INO,w:sh(tiles),a:as,end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(281);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["ky","Где? Кто? Что?","Где? Кто? Что?","Где? Кто? Что?"],["fm","Фо'рма «где?»","«Где?» shakli","The form «где?»"],["sn","Сло'во в предложе'нии","Gapdagi soʻz","The word in the sentence"],["vf","Вста'вьте сло'во","Soʻzni yozing","Type the word"],["ec","Оконча'ние: -у или -е?","Oxiri: -у yoki -е?","The ending: -у or -е?"],["oc","В лесу' или о ле'се?","В лесу' yoki о ле'се?","В лесу' or о ле'се?"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("ec",14,()=>BT_.ec());
 addN("oc",14,()=>BT_.oc());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.ec(),()=>B.ec(),()=>B.oc(),()=>B.oc(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Дедушка в саду.",0,"В тексте: «Дедушка в саду, а бабушка во дворе».","Matnda: «Дедушка в саду, а бабушка во дворе».","In the text: «Дедушка в саду, а бабушка во дворе».");
 tf("Бабушка в саду.",1,"В тексте: «Дедушка в саду, а бабушка во дворе».","Matnda: «Дедушка в саду, а бабушка во дворе».","In the text: «Дедушка в саду, а бабушка во дворе».");
 tf("Дедушка раньше работал садоводом.",0,"В тексте: «Дедушка раньше работал садоводом».","Matnda: «Дедушка раньше работал садоводом».","In the text: «Дедушка раньше работал садоводом».");
 tf("Вечером они пьют чай в лесу.",1,"В тексте: «Вечером мы пьём чай в саду».","Matnda: «Вечером мы пьём чай в саду».","In the text: «Вечером мы пьём чай в саду».");
 tf("В этом году дедушке 70 лет.",1,"В тексте: «В этом году дедушке 80 лет».","Matnda: «В этом году дедушке 80 лет».","In the text: «В этом году дедушке 80 лет».");
 tf("Нодира и Алишер в гостях у бабушки и дедушки.",0,"В тексте: «Мы с Алишером в гостях у бабушки и дедушки».","Matnda: «Мы с Алишером в гостях у бабушки и дедушки».","In the text: «Мы с Алишером в гостях у бабушки и дедушки».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где дедушка?",["Во дворе.","В саду.","В лесу."],1,"В тексте: «Дедушка в саду».","Matnda: «Дедушка в саду».","In the text: «Дедушка в саду».");
 c("Где бабушка?",["В саду.","В доме.","Во дворе."],2,"В тексте: «бабушка во дворе».","Matnda: «бабушка во дворе».","In the text: «бабушка во дворе».");
 c("Кем раньше работал дедушка?",["Садоводом.","Учителем.","Врачом."],0,"В тексте: «Дедушка раньше работал садоводом».","Matnda: «Дедушка раньше работал садоводом».","In the text: «Дедушка раньше работал садоводом».");
 c("Где растут цветы и деревья?",["В лесу.","В саду.","На берегу."],1,"В тексте: «В саду растут цветы и деревья».","Matnda: «В саду растут цветы и деревья».","In the text: «В саду растут цветы и деревья».");
 c("Какой сегодня день?",["Воскресенье.","Суббота.","Пятница."],0,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 c("Где они пьют чай?",["Во дворе.","В саду.","В доме."],1,"В тексте: «Вечером мы пьём чай в саду».","Matnda: «Вечером мы пьём чай в саду».","In the text: «Вечером мы пьём чай в саду».");
 c("Сколько лет дедушке?",["70.","80.","12."],1,"В тексте: «В этом году дедушке 80 лет».","Matnda: «В этом году дедушке 80 лет».","In the text: «В этом году дедушке 80 лет».");
 c("Как зовут девушку?",["Нодира.","Анна.","Мария."],0,"В тексте: «Меня зовут Нодира».","Matnda: «Меня зовут Нодира».","In the text: «Меня зовут Нодира».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «где?» в вопросе «Что значит «…»?»: без второго знака вопроса
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${hd(q.w[0])}» nimani anglatadi?`,`What does «${hd(q.w[0])}» mean?`,`Что значит «${hd(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${hd(q.tw[0])}» nimani anglatadi?`,`What does «${hd(q.tw[0])}» mean?`,`Что значит «${hd(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,NN,FR,STRS,OC}
};
});

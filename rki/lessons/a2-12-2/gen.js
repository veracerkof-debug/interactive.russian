/* Генераторы урока A2-12.2 «Никто, ничего, нигде, никогда» (модуль A2-12 «Кто-то и никто»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Вопрос-подсказка (Кого? Кому? Где? …) в скобках или в вопросе однозначно задаёт ни-слово; неверные варианты — формы, невозможные для данного глагола (без «не» или не то слово).
   Герои по базе docs/rki-geroi: Нодира 21, Ахмад 22, Мария 23, Кейт 24, Реза 34 — взрослые; Алишер 12 — дом, школа, друзья, звонок маме. Действия — только правдоподобные пары «герой — действие» (таблица FV); новых героев и подробностей биографий нет.
   Порядок слов в «Порядке слов»: принимается ровно один порядок — как в теории (ни-слово + не + глагол; «Дома никого нет»). Ударения расставляет движок по таблице LESSON.stress (meta-l0.js).
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru+" — "+uz),A(ru+" — "+en),A(ru));
const INNI=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INQA=IN("Вы'берите отве'т.","Javobni tanlang.","Choose the answer.");
const INNN=IN("Вы'берите: не и'ли нет.","Tanlang: не yoki нет.","Choose: не or нет.");
const INNE=IN("Найди'те оши'бку.","Xatoni toping.","Find the mistake.");
const INTY=IN("Напиши'те сло'во.","Soʻzni yozing.","Type the word.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- герои: имя, дательный падеж ---------- */
const HR={
 "Нодира":{n:"Нодира",dat:"Нодире"},
 "Алишер":{n:"Алишер",dat:"Алишеру"},
 "Ахмад":{n:"Ахмад",dat:"Ахмаду"},
 "Мария":{n:"Мария",dat:"Марии"},
 "Кейт":{n:"Кейт",dat:"Кейт"},
 "Реза":{n:"Реза",dat:"Резе"}
};
const ALLH=["Нодира","Алишер","Ахмад","Мария","Кейт","Реза"],ADULT=["Нодира","Ахмад","Мария","Кейт","Реза"];
/* ---------- ни-слова и вопросы ---------- */
const NIW={kto:"никто",kogo:"никого",komu:"никому",skem:"ни с кем",chto:"ничего",gde:"нигде",kuda:"никуда",kogda:"никогда"};
const CUE={kto:"Кто?",kogo:"Кого?",komu:"Кому?",skem:"С кем?",chto:"Что?",gde:"Где?",kuda:"Куда?",kogda:"Когда?"};
/* ---------- факты: tpl(h) — предложение с @ вместо ни-слова; q(h) — вопрос; bad — слова, невозможные в этом предложении; who — допустимые герои ---------- */
const FV=[
 {k:"kto",tpl:()=>"вчера @ не звонил",q:()=>"Кто звонил вчера?",bad:["никого","ничего"]},
 {k:"kto",tpl:()=>"@ не пришёл на урок",q:()=>"Кто пришёл на урок?",bad:["никого","ничего"]},
 {k:"kto",tpl:()=>"@ не знает адрес",q:()=>"Кто знает адрес?",bad:["никого","никому"]},
 {k:"kto",tpl:()=>"@ не стучит в дверь",q:()=>"Кто стучит в дверь?",bad:["никого","ничего"]},
 {k:"kto",who:ALLH,tpl:h=>"@ не помог "+h.dat,q:h=>"Кто помог "+h.dat+"?",bad:["никого","никому"]},
 {k:"kogo",who:ADULT,tpl:h=>h.n+" @ не видит на вокзале",q:h=>"Кого видит "+h.n+" на вокзале?",bad:["никто","никому"]},
 {k:"kogo",who:ADULT,tpl:h=>h.n+" @ не знает в этом кафе",q:h=>"Кого знает "+h.n+" в этом кафе?",bad:["никто","никому"]},
 {k:"kogo",who:ALLH,tpl:h=>h.n+" @ не ждёт",q:h=>"Кого ждёт "+h.n+"?",bad:["никто","никому"]},
 {k:"komu",who:ALLH,tpl:h=>h.n+" @ не звонит",q:h=>"Кому звонит "+h.n+"?",bad:["никого","ничего"]},
 {k:"komu",who:ADULT,tpl:h=>h.n+" @ не пишет",q:h=>"Кому пишет "+h.n+"?",bad:["никого","никто"]},
 {k:"skem",who:ALLH,tpl:h=>h.n+" @ не гуляет в парке",q:h=>"С кем гуляет "+h.n+" в парке?",bad:["никому","никого"]},
 {k:"chto",who:ADULT,tpl:h=>h.n+" @ не покупает на рынке",q:h=>"Что покупает "+h.n+" на рынке?",bad:["никто","никого"]},
 {k:"chto",who:ALLH,tpl:h=>h.n+" @ не ест утром",q:h=>"Что ест "+h.n+" утром?",bad:["никто","никого"]},
 {k:"chto",who:ADULT,tpl:h=>h.n+" @ не пьёт в кафе",q:h=>"Что пьёт "+h.n+" в кафе?",bad:["никто","никого"]},
 {k:"gde",who:ADULT,tpl:h=>h.n+" @ не видит ключ",q:h=>"Где "+h.n+" видит ключ?",bad:["никуда","никто"]},
 {k:"gde",tpl:()=>"вчера мы @ не были",q:()=>"Где вы были вчера?",bad:["никто","никого"]},
 {k:"kuda",who:ALLH,tpl:h=>h.n+" @ не едет в выходной",q:h=>"Куда едет "+h.n+" в выходной?",bad:["нигде","никто"]},
 {k:"kuda",who:ALLH,tpl:h=>h.n+" @ не идёт сегодня",q:h=>"Куда идёт "+h.n+" сегодня?",bad:["нигде","никто"]},
 {k:"kogda",who:ALLH,tpl:h=>h.n+" @ не опаздывает на урок",q:h=>"Как часто "+h.n+" опаздывает на урок?",bad:["никуда","нигде"]},
 {k:"kogda",who:["Кейт","Реза"],tpl:h=>h.n+" @ не опаздывает на работу",q:h=>"Как часто "+h.n+" опаздывает на работу?",bad:["никуда","нигде"]}
];
const fill=(t,w)=>cap(t.replace("@",w))+".";
const gap=t=>fill(t,"___");
const noNe=(t,w)=>fill(t.replace("@ не ","@ "),w);
/* ---------- «нет» и «не было»: место и ни-слово ---------- */
const EXL=[["дома","никого"],["в кафе","никого"],["в парке","никого"],["здесь","никого"],["в школе","никого"],["на вокзале","никого"],["в сумке","ничего"],["на столе","ничего"],["в холодильнике","ничего"],["на диване","ничего"],["в комнате","ничего"]];
const EXG=["ключа","телефона","паспорта","письма"];
// предложения порядка слов: основной вариант и допустимые
const ORDS=[
 ["Никто не знает адрес",["Никто не знает адрес"]],
 ["Никто не пришёл на урок",["Никто не пришёл на урок"]],
 ["Никто не стучит в дверь",["Никто не стучит в дверь"]],
 ["Дома никого нет",["Дома никого нет"]],
 ["В сумке ничего нет",["В сумке ничего нет"]],
 ["На столе ничего нет",["На столе ничего нет"]],
 ["В кафе никого нет",["В кафе никого нет"]],
 ["Нигде нет ключа",["Нигде нет ключа"]],
 ["Вчера дома никого не было",["Вчера дома никого не было"]]
];
const ORDH=n=>[n+" никуда не идёт",[n+" никуда не идёт"]];
const ST=["никто","ничего","никого","никому","нигде","никуда","никогда"];
/* ---------- пояснения ---------- */
const whyNi=(f,w,t)=>Y(`«${CUE[f.k]}» — «${w}»: ${fill(t,w)} Ни-слово + не + глагол.`,`Savol soʻzi «${CUE[f.k]}» — «${w}»: ${fill(t,w)} Ni-soʻz + не + feʼl.`,`The question «${CUE[f.k]}» gives «${w}»: ${fill(t,w)} A ni-word + не + verb.`);
const whyRight=(t,w)=>Y(`Правильно: ${fill(t,w)} Слово «${w}» и «не» перед глаголом.`,`Toʻgʻrisi: ${fill(t,w)} «${w}» soʻzi va feʼl oldida «не».`,`Right: ${fill(t,w)} The word «${w}» and «не» before the verb.`);
const mkO=(sh,right,wrong)=>{const o=sh([right,...wrong]);return {o,a:o.indexOf(right)}};
function pickFV(pk){const f=pk(FV);const hn=f.who?pk(f.who):null;const h=hn?HR[hn]:null;return {f,h,t:f.tpl(h)}}
function pickEX(pk){
 const r=pk(["a","b","c"]);
 if(r==="c"){const g=pk(EXG);return {cur:"Нигде нет "+g+".",past:"Вчера нигде не было "+g+".",pre:"Нигде ___ "+g+".",preP:"Вчера нигде ___ было "+g+".",w:"нигде"}}
 const e=pk(EXL);const pl=e[0],w=e[1];
 return {cur:cap(pl+" "+w+" нет")+".",past:"Вчера "+pl+" "+w+" не было.",pre:cap(pl+" "+w+" ___")+".",preP:"Вчера "+pl+" "+w+" ___ было.",w};
}
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const B={};
 // --- выберите ни-слово по вопросу в скобках
 B.ni=()=>{
  const {f,h,t}=pickFV(pk);const w=NIW[f.k];
  const others=sh(Object.values(NIW).filter(v=>v!==w)).slice(0,2);
  const m=mkO(sh,w,others);
  return {t:"choice",q:[INNI,gap(t)+" ("+CUE[f.k]+")"],o:m.o,a:m.a,why:whyNi(f,w,t)};
 };
 // --- вопрос → полный ответ
 B.qa=()=>{
  const {f,h,t}=pickFV(pk);const w=NIW[f.k];
  const right=fill(t,w),w1=noNe(t,w),w2=fill(t,pk(f.bad));
  const m=mkO(sh,right,[w1,w2]);
  return {t:"choice",q:[INQA,f.q(h)],o:m.o,a:m.a,why:whyRight(t,w)};
 };
 // --- найдите ошибку: верно / нужно «не» / другое слово
 B.ne=()=>{
  const {f,h,t}=pickFV(pk);const w=NIW[f.k];
  const kind=pk([0,1,2]);
  const s=kind===0?fill(t,w):kind===1?noNe(t,w):fill(t,pk(f.bad));
  const why=kind===0?whyRight(t,w):kind===1?Y(`Нужно «не»: ${fill(t,w)} Ни-слово + не + глагол.`,`«не» kerak: ${fill(t,w)} Ni-soʻz + не + feʼl.`,`«не» is needed: ${fill(t,w)} A ni-word + не + verb.`):Y(`Нужно другое слово: ${fill(t,w)} Вопрос: ${f.q(h)}`,`Boshqa soʻz kerak: ${fill(t,w)} Savol: ${f.q(h)}`,`Another word is needed: ${fill(t,w)} The question: ${f.q(h)}`);
  return {t:"choice",q:[INNE,s],o:["Ошибки нет","Нужно «не»","Другое слово"],a:kind,why};
 };
 // --- напишите слово по вопросу в скобках
 B.ty=()=>{
  const f0=pk(FV.filter(x=>x.k!=="skem"));const hn=f0.who?pk(f0.who):null;const h=hn?HR[hn]:null;const t=f0.tpl(h);const w=NIW[f0.k];
  return {t:"type",q:[INTY,gap(t)+" ("+CUE[f0.k]+")"],a:[w,cap(w)],why:whyNi(f0,w,t)};
 };
 // --- не или нет
 B.nn=()=>{
  const r=pk(["v","e","p","e"]);let s,right,why;
  if(r==="v"){const {f,h,t}=pickFV(pk);const w=NIW[f.k];s=cap(t.replace("@ не","@ ___").replace("@",w))+".";right="не";why=Y(`Есть глагол: «не». ${fill(t,w)}`,`Feʼl bor: «не». ${fill(t,w)}`,`There is a verb: «не». ${fill(t,w)}`);}
  else if(r==="e"){const x=pickEX(pk);s=x.pre;right="нет";why=Y(`Глагола нет, значит — «нет». ${x.cur}`,`Feʼl yoʻq, demak — «нет». ${x.cur}`,`There is no verb, so — «нет». ${x.cur}`);}
  else{const x=pickEX(pk);s=x.preP;right="не";why=Y(`С «было» — «не было». ${x.past}`,`«Было» bilan — «не было». ${x.past}`,`With «было» — «не было». ${x.past}`);}
  const m=mkO(sh,right,[right==="не"?"нет":"не"]);
  return {t:"choice",q:[INNN,s],o:m.o,a:m.a,why};
 };
 // --- порядок слов
 B.ord=()=>{
  const r=pk(ORDS.concat(ADULT.map(n=>ORDH(n))));
  const tiles=r[0].split(" ");
  return {t:"order",q:INO,w:sh(tiles),a:r[1],end:".",why:Y(`Правильно: ${r[1][0]}.`,`Toʻgʻri: ${r[1][0]}.`,`Right: ${r[1][0]}.`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I(A("Где ударе'ние? — Urgʻu qayerda?"),A("Где ударе'ние? — Where is the stress?"),A("Где ударе'ние?")),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y(A("Пра'вильно: ")+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов, без «ё» (никуда, нигде, никогда — по словарю)
const STRS=["никто'","ничего'","никого'","никому'","нигде'","никуда'","никогда'","пу'сто","ти'хо","стуча'ть","найти'","помо'чь","а'дрес"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(2122);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["ni","Никто', никого', ничего'","Никто', никого', ничего'","Никто', никого', ничего'"],["qa","Вопро'с и отве'т","Savol va javob","Question and answer"],["ne","Найди'те оши'бку","Xatoni toping","Find the mistake"],["nn","Не и'ли нет","Не yoki нет","Не or нет"],["ty","Напиши'те сло'во","Soʻzni yozing","Type the word"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const NIF=w=>/^ни(кто|кого|кому|чего| с кем|где|куда|когда)/.test(w[0].replace(/'/g,""));   // слова с «ни-» близки по переводу («nobody / not anyone»): в одном вопросе не берём два
const clash=(w,v)=>tg(v)===tg(w)||(NIF(w)&&NIF(v));
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&!clash(w,v))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ni",15,()=>BT_.ni());
 addN("qa",14,()=>BT_.qa());
 addN("ne",14,()=>BT_.ne());
 addN("nn",14,()=>BT_.nn());
 addN("ty",14,()=>BT_.ty());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&!clash(w,v)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ni(),()=>B.ni(),()=>B.ni(),()=>B.ni(),()=>B.nn(),()=>B.nn(),()=>B.nn(),()=>B.qa(),()=>B.qa(),()=>B.qa(),()=>B.ne(),()=>B.ne(),()=>B.ty(),()=>B.ty(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 1, 0, 1, 0
 tf("Сего'дня до'ма мно'го люде'й.",1,"В те'ксте: «Сего'дня выходно'й, и до'ма никого' нет».","Matnda: «Сего'дня выходно'й, и до'ма никого' нет».","In the text: «Сего'дня выходно'й, и до'ма никого' нет».");
 tf("Алише'р у дру'га.",0,"В те'ксте: «Алише'р у дру'га».","Matnda: «Алише'р у дру'га».","In the text: «Алише'р у дру'га».");
 tf("Ноди'ра слы'шит звоно'к.",1,"В те'ксте: «Никто' не звони'т».","Matnda: «Никто' не звони'т».","In the text: «Никто' не звони'т».");
 tf("Ноди'ра чита'ет кни'гу и пьёт чай.",0,"В те'ксте: «Я чита'ю кни'гу и пью чай».","Matnda: «Я чита'ю кни'гу и пью чай».","In the text: «Я чита'ю кни'гу и пью чай».");
 tf("Ноди'ра идёт в парк.",1,"В те'ксте: «Я никуда' не иду'».","Matnda: «Я никуда' не иду'».","In the text: «Я никуда' не иду'».");
 tf("Ве'чером все бу'дут до'ма.",0,"В те'ксте: «Ве'чером все бу'дут до'ма».","Matnda: «Ве'чером все бу'дут до'ма».","In the text: «Ве'чером все бу'дут до'ма».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где ма'ма и па'па?",["У дру'га.","У ба'бушки.","На рабо'те."],1,"В те'ксте: «ма'ма и па'па у ба'бушки».","Matnda: «ма'ма и па'па у ба'бушки».","In the text: «ма'ма и па'па у ба'бушки».");
 c("Кто звони'т?",["Ма'ма.","Алише'р.","Никто'."],2,"В те'ксте: «Никто' не звони'т».","Matnda: «Никто' не звони'т».","In the text: «Никто' не звони'т».");
 c("Что слы'шит Ноди'ра?",["Звоно'к.","Ничего'.","Алише'ра."],1,"В те'ксте: «Я ничего' не слы'шу».","Matnda: «Я ничего' не слы'шу».","In the text: «Я ничего' не слы'шу».");
 c("Куда' идёт Ноди'ра?",["В парк.","В магази'н.","Никуда'."],2,"В те'ксте: «Я никуда' не иду'».","Matnda: «Я никуда' не иду'».","In the text: «Я никуда' не иду'».");
 c("Почему' Ноди'ра никуда' не идёт?",["Потому' что она' боле'ет.","Потому' что на у'лице идёт дождь.","Потому' что до'ма никого' нет."],1,"В те'ксте: «Я никуда' не иду', потому' что на у'лице идёт дождь».","Matnda: «Я никуда' не иду', потому' что на у'лице идёт дождь».","In the text: «Я никуда' не иду', потому' что на у'лице идёт дождь».");
 c("Что де'лает Ноди'ра?",["Чита'ет кни'гу и пьёт чай.","Смо'трит фильм.","У'жинает."],0,"В те'ксте: «я чита'ю кни'гу и пью чай».","Matnda: «я чита'ю кни'гу и пью чай».","In the text: «я чита'ю кни'гу и пью чай».");
 c("Где Алише'р?",["До'ма.","У ба'бушки.","У дру'га."],2,"В те'ксте: «Алише'р у дру'га».","Matnda: «Алише'р у дру'га».","In the text: «Алише'р у дру'га».");
 c("Что бу'дет ве'чером?",["Ноди'ра бу'дет в кафе'.","Все бу'дут до'ма.","Алише'р бу'дет в шко'ле."],1,"В те'ксте: «Ве'чером все бу'дут до'ма».","Matnda: «Ве'чером все бу'дут до'ма».","In the text: «Ве'чером все бу'дут до'ма».");
 const D=v=>typeof v==="string"?A(v):Array.isArray(v)?v.map(D):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,D(x)])):v;
 return T.map(D);
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // слово в вопросе «Что значит «…»?»: без второго знака вопроса
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${hd(q.w[0])}» nimani anglatadi?`,`What does «${hd(q.w[0])}» mean?`,`Что зна\u0301чит «${hd(q.w[0])}»?`),o:q.opts.map(i=>ac(tg(WORDS[i]))),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${ac(tl(q.w))}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${hd(q.tw[0])}» nimani anglatadi?`,`What does «${hd(q.tw[0])}» mean?`,`Что зна\u0301чит «${hd(q.tw[0])}»?`),o:q.ow.map(i=>ac(tg(WORDS[i]))),a:q.a,why:Y(`${ac(q.tw[0])} — ${ac(tl(q.tw))}.`),isTr:1,pl:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест уро'ка","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Форма'т ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по ру'сскому языку' как иностра'нному. Снача'ла чита'йте текст, пото'м отвеча'йте на вопро'сы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("форма'т ТРКИ · без подска'зок до отве'та","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,FV,HR,EXL,ORDS,STRS,pickFV,fill,noNe}
};
});

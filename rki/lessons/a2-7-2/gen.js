/* Генераторы урока A2-7.2 «Чем? Ручкой, ножом» (модуль A2-7 «С кем? Чем?»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный и родительный), а не неслова. «Чем?» — инструмент, средство, транспорт без предлога «с»; стимул всегда задаёт вопрос «чем?» (или слово «что?» в скобках), поэтому «на автобусе» среди ответов не появляется.
   Не берутся: «на автобусе / на метро», «работать кем», «с кем?» с людьми, «над/под», «интересоваться»; хлеб ножом не режем (в узбекской семье хлеб ломают руками). Изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Нодира рисует дом; Данил (6) рисует машины и ест суп ложкой; Алишер и Ахмад фотографируют телефоном; Кейт из Лондона хочет лететь самолётом; Ахмад любит путешествовать поездом; без новых родственников и подробностей биографий.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «чем?».","«Чем?» shaklini tanlang.","Choose the form «чем?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «что?».","Soʻzni kerakli shaklda yozing. Qavsda — «что?» soʻzi.","Type the word in the right form. In brackets — the «что?» word.");
const INCS=IN("Чем? или с чем? Выберите вопрос к слову в «…».","Чем? yoki с чем? «…» ichidagi soʻzga savolni tanlang.","Чем? or с чем? Choose the question for the word in «…».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// кадры «чем?»: n — «что?» (им.), i — «чем?» (творительный), g2 — родительный (неверный вариант), r — как меняется;
// f1 / f3 / fm — глагол для «я», «он/она», «мы» (fm — только где слово известно); who — кто может быть подлежащим («Я» — всегда);
// obj — дополнение «что?» (или нет), dest — «куда?» (для транспорта), inf — инфинитив для объяснения
const FR=[
 {n:"ручка",i:"ручкой",g2:"ручки",r:"-а → -ой",inf:"писать",f1:"пишу",f3:"пишет",fm:"",obj:["письмо","открытку","сообщение"],who:["Нодира","Алишер","Ахмад","Анна","Кейт","Мария"]},
 {n:"карандаш",i:"карандашом",g2:"карандаша",r:"+ -ом",inf:"рисовать",f1:"рисую",f3:"рисует",fm:"",obj:["дом","машину","цветы"],who:["Нодира","Алишер","Анна","Данил"]},
 {n:"ложка",i:"ложкой",g2:"ложки",r:"-а → -ой",inf:"есть",f1:"ем",f3:"ест",fm:"едим",obj:["суп"],who:["Нодира","Алишер","Данил","Мама","Мария","Кейт"]},
 {n:"вилка",i:"вилкой",g2:"вилки",r:"-а → -ой",inf:"есть",f1:"ем",f3:"ест",fm:"едим",obj:["салат","мясо","торт","картошку"],who:["Нодира","Ахмад","Мария","Кейт"]},
 {n:"нож",i:"ножом",g2:"ножа",r:"+ -ом",inf:"резать",f1:"режу",f3:"режет",fm:"",obj:["торт","сыр","мясо","яблоко"],who:["Нодира","Мама","Папа","Мария"]},
 {n:"ключ",i:"ключом",g2:"ключа",r:"+ -ом",inf:"открывать",f1:"открываю",f3:"открывает",fm:"",obj:["дверь"],who:["Нодира","Алишер","Ахмад","Мама","Папа"]},
 {n:"телефон",i:"телефоном",g2:"телефона",r:"+ -ом",inf:"фотографировать",f1:"фотографирую",f3:"фотографирует",fm:"фотографируем",obj:["город","дом","сад"],who:["Алишер","Ахмад","Кейт","Анна"]},
 {n:"автобус",i:"автобусом",g2:"автобуса",r:"+ -ом",inf:"ехать",f1:"еду",f3:"едет",fm:"едем",dest:["в город","домой"],who:["Нодира","Алишер","Анна","Мария"]},
 {n:"поезд",i:"поездом",g2:"поезда",r:"+ -ом",inf:"ехать",f1:"еду",f3:"едет",fm:"едем",dest:["в Самарканд","в Ташкент"],who:["Ахмад","Нодира","Кейт","Мария"]},
 {n:"самолёт",i:"самолётом",g2:"самолёта",r:"+ -ом",inf:"лететь",f1:"хочу лететь",f3:"хочет лететь",fm:"",dest:["в Лондон","в Ташкент"],who:["Кейт","Ахмад","Мария"]}
];
const SJ=fr=>{const a=[{s:"Я",f:fr.f1}];fr.who.forEach(s=>a.push({s,f:fr.f3}));if(fr.fm)a.push({s:"Мы",f:fr.fm});return a};
// предложение: {fr, s, f, o, d, tiles (инструмент в конце), tilesB (инструмент после глагола), full, hole}
function sent(pk,opt){
 opt=opt||{};
 const fr=pk(opt.obj?FR.filter(x=>x.obj):FR);const sj=pk(SJ(fr));
 const o=fr.obj?pk(fr.obj):null,d=fr.dest?pk(fr.dest):null;const vt=sj.f.split(" ");
 const mkA=w=>[sj.s,...vt,...(o?[o]:[]),...(d?[d]:[]),w];
 const mkB=w=>[sj.s,...vt,w,...(o?[o]:[]),...(d?[d]:[])];
 const txt=a=>a.join(" ")+".";
 return {fr,s:sj.s,f:sj.f,o,d,vt,mkA,mkB,txt,tiles:mkA(fr.i),tilesB:mkB(fr.i),full:txt(mkA(fr.i)),hole:txt(mkA("…"))};
}
const rule=x=>Y(`«${x.fr.inf}» → «чем?»: ${x.fr.i}. ${x.fr.n} → ${x.fr.i}: ${x.fr.r}. Без «с».`,`${x.fr.inf} → «чем?» (nima bilan?): ${x.fr.i}. ${x.fr.n} → ${x.fr.i}: ${x.fr.r}. «С» siz.`,`${x.fr.inf} → «чем?» (with what?): ${x.fr.i}. ${x.fr.n} → ${x.fr.i}: ${x.fr.r}. No «с».`);
// «с чем?»: готовые сочетания (A1-10); стимул с «с» в «…»
const COMP=[["Чай","с сахаром"],["Кофе","с молоком"],["Чай","с лимоном"]];
const COMPS=[(a,b)=>`${a} «${b}».`,(a,b)=>`Я пью ${a.toLowerCase()} «${b}».`,(a,b)=>`Мария пьёт ${a.toLowerCase()} «${b}».`,(a,b)=>`Кейт пьёт ${a.toLowerCase()} «${b}».`];
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["ру'чка","ру'чкой","ло'жка","ло'жкой","ви'лка","ви'лкой","каранда'ш","карандашо'м","ножо'м","ключо'м","телефо'н","телефо'ном","авто'бус","авто'бусом","по'езд","по'ездом","ре'зать"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «чем?» или «что?»
 B.ky=()=>{const x=sent(pk,{obj:1});const toObj=pk([0,1])===0;
  const arr=[x.s,...x.vt,toObj?"«"+x.o+"»":x.o,toObj?x.fr.i:"«"+x.fr.i+"»"];
  const m=mk(["чем?","что?"],toObj?"что?":"чем?");
  return {t:"choice",q:[INKY,arr.join(" ")+"."],o:m.o,a:m.a,
   why:toObj?Y(`«${x.o}» — это вещь: «что?».`,`«${x.o}» — narsa: «что?» (nima?).`,`«${x.o}» is a thing: «что?» (what?).`):Y(`«${x.fr.i}» — инструмент: «чем?», без «с».`,`«${x.fr.i}» — asbob: «чем?» (nima bilan?), «с» siz.`,`«${x.fr.i}» is a tool: «чем?» (with what?), no «с».`)}};
 // --- форма «чем?» по слову «что?»
 B.fm=()=>{const fr=pk(FR);const m=mk([fr.i,fr.n,fr.g2],fr.i);
  return {t:"choice",q:[INFM,pk([0,1])===0?`«${fr.n}» → чем? …`:`${fr.inf}: «${fr.n}» → чем? …`],o:m.o,a:m.a,
   why:Y(`${fr.n} → ${fr.i}: ${fr.r}.`,`${fr.n} → ${fr.i}: ${fr.r}.`,`${fr.n} → ${fr.i}: ${fr.r}.`)}};
 // --- слово в предложении: «чем?» / «что?» / родительный
 B.sn=()=>{const x=sent(pk,{});const m=mk([x.fr.i,x.fr.n,x.fr.g2],x.fr.i);
  return {t:"choice",q:[INSN,x.hole+" ("+x.fr.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод)
 B.vf=()=>{const x=sent(pk,{});
  return {t:"type",q:[INV,`${x.hole} (${x.fr.n}${x.fr.dest?", без «на»":""})`],a:[x.fr.i],why:rule(x)}};
 // --- чем? или с чем?
 B.cs=()=>{const inst=pk([0,1])===0;let txt,ans,why;
  if(inst){const x=sent(pk,{});const arr=x.mkA("«"+x.fr.i+"»");txt=x.txt(arr);ans="чем?";why=Y(`«${x.fr.i}» — инструмент или транспорт: «чем?», без «с».`,`«${x.fr.i}» — asbob yoki transport: «чем?», «с» siz.`,`«${x.fr.i}» is a tool or a vehicle: «чем?», no «с».`)}
  else{const c=pk(COMP);txt=pk(COMPS)(c[0],c[1]);ans="с чем?";why=Y(`«${c[1]}» — добавка (вместе): «с чем?».`,`«${c[1]}» — qoʻshimcha (birga): «с чем?».`,`«${c[1]}» is an addition (together): «с чем?».`)}
  const m=mk(["чем?","с чем?"],ans);return {t:"choice",q:[INCS,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk,{});const a1=x.tiles.join(" "),a2=x.tilesB.join(" ");
  return {t:"order",q:INO,w:sh(x.tiles),a:[a1,a2],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(272);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ky","Чем? или что?","Nima bilan? yoki nima?","Чем? or что?"],["fm","Форма «чем?»","«Чем?» shakli","The form «чем?»"],["sn","Слово в предложении","Gapdagi soʻz","The word in the sentence"],["vf","Вставьте слово","Soʻzni yozing","Type the word"],["cs","Чем? или с чем?","Чем? yoki с чем?","Чем? or с чем?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
const uq=(a,w)=>{const s=new Set([tg(w)]);return a.filter(v=>{const k=tg(v);if(s.has(k))return false;s.add(k);return true})};
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=uq(shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))),w).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("fm",14,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("cs",14,()=>BT_.cs());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=uq(shuffle(TRW.filter(v=>v!==w&&tg(v)!==tg(w))),w).slice(0,2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.vf(),()=>B.cs(),()=>B.cs(),()=>B.ord(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 0, 1, 1
 tf("Нодира дома.",0,"В тексте: «Сегодня воскресенье, я дома».","Matnda: «Сегодня воскресенье, я дома».","In the text: «Сегодня воскресенье, я дома».");
 tf("Мама режет торт ложкой.",1,"В тексте: «Мама режет торт ножом».","Matnda: «Мама режет торт ножом».","In the text: «Мама режет торт ножом».");
 tf("Алишер пишет открытку бабушке.",0,"В тексте: «Алишер пишет открытку бабушке ручкой».","Matnda: «Алишер пишет открытку бабушке ручкой».","In the text: «Алишер пишет открытку бабушке ручкой».");
 tf("Мы едим торт вилкой.",0,"В тексте: «Мы едим торт вилкой».","Matnda: «Мы едим торт вилкой».","In the text: «Мы едим торт вилкой».");
 tf("Мы едем к бабушке поездом.",1,"В тексте: «Потом мы едем к бабушке автобусом».","Matnda: «Потом мы едем к бабушке автобусом».","In the text: «Потом мы едем к бабушке автобусом».");
 tf("Алишер фотографирует телефоном.",1,"В тексте: «Я фотографирую телефоном» — это Нодира.","Matnda: «Я фотографирую телефоном» — bu Nodira.","In the text: «Я фотографирую телефоном» — this is Nodira.");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Как зовут девушку?",["Нодира.","Анна.","Мария."],0,"В тексте: «Меня зовут Нодира».","Matnda: «Меня зовут Нодира».","In the text: «Меня зовут Нодира».");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Понедельник."],1,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 c("Чем мама режет торт?",["Ложкой.","Вилкой.","Ножом."],2,"В тексте: «Мама режет торт ножом».","Matnda: «Мама режет торт ножом».","In the text: «Мама режет торт ножом».");
 c("Чем Алишер пишет открытку?",["Карандашом.","Телефоном.","Ручкой."],2,"В тексте: «Алишер пишет открытку бабушке ручкой».","Matnda: «Алишер пишет открытку бабушке ручкой».","In the text: «Алишер пишет открытку бабушке ручкой».");
 c("Кому Алишер пишет открытку?",["Бабушке.","Маме.","Подруге."],0,"В тексте: «Алишер пишет открытку бабушке ручкой».","Matnda: «Алишер пишет открытку бабушке ручкой».","In the text: «Алишер пишет открытку бабушке ручкой».");
 c("Чем они едят торт?",["Ложкой.","Вилкой.","Ножом."],1,"В тексте: «Мы едим торт вилкой».","Matnda: «Мы едим торт вилкой».","In the text: «Мы едим торт вилкой».");
 c("Чем они едут к бабушке?",["Автобусом.","Поездом.","Самолётом."],0,"В тексте: «Потом мы едем к бабушке автобусом».","Matnda: «Потом мы едем к бабушке автобусом».","In the text: «Потом мы едем к бабушке автобусом».");
 c("Чем Нодира фотографирует?",["Ручкой.","Телефоном.","Ключом."],1,"В тексте: «Я фотографирую телефоном».","Matnda: «Я фотографирую телефоном».","In the text: «Я фотографирую телефоном».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «чем?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,FR,STRS,sent}
};
});

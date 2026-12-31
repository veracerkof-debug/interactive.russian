/* Генераторы урока A2-12.1 «Кто-то, что-нибудь, где-нибудь» (модуль A2-12 «Кто-то и никто»): тренажёр (7 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Предложения собираются из «фактов»: каждый факт имеет однозначный сигнал. «-то» — только факт (уже было или есть сейчас, не знаю кто, что, где); «-нибудь» — только вопрос о настоящем, просьба, «если», «давай», будущее. Вопросов о прошедшем («Кто-нибудь звонил?») и желаний («хочу что-нибудь») нет: там возможны оба слова. Вопрос о настоящем — только с «ли» («Знает ли кто-нибудь ответ?»); «если»-предложения (esli1, esli2) — только в «порядке слов» (ordOnly): после «если» возможно и «-то», в выборе их нет.
   В заданиях на падежные формы подлежащее — местоимение (Он, Она, Мы, Они): рядом с именем форма «кто-то» читалась бы как обращение. Неверные формы — только заведомо неграмматичные.
   Герои по базе docs/rki-geroi: Нодира 21, Ахмад 22, Мария 23, Кейт 24, Реза 34 — взрослые; Алишер 12 — дом, школа, книга, письмо, «куда-то пошёл». Женский и мужской род согласованы с героем. Новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const strip=s=>s.replace(/'/g,"");
const IN=(ru,uz,en)=>I(A(ru+" — "+uz),A(ru+" — "+en),A(ru));
const INSG=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INCS=IN("Вы'берите фо'рму.","Shaklni tanlang.","Choose the form.");
const INTY=IN("Напиши'те сло'во: то и'ли нибудь.","Soʻzni yozing: то yoki нибудь.","Type the word: то or нибудь.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const Zc=s=>s.replace(/(?<![А-Яа-яЁё'])(кто|что|где|куда|когда|кому|кого)-(то|нибудь)/gi,(m,a,b)=>a+"'-"+b);
const DA=v=>typeof v==="string"?A(v):Array.isArray(v)?v.map(DA):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,DA(x)])):v;
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- герои: род, имя ---------- */
const HR={
 "Нодира":{n:"Нодира",g:"f"},"Ахмад":{n:"Ахмад",g:"m"},"Мария":{n:"Мария",g:"f"},
 "Кейт":{n:"Кейт",g:"f"},"Реза":{n:"Реза",g:"m"},"Алишер":{n:"Алишер",g:"m"}
};
const ALLH=["Нодира","Ахмад","Мария","Кейт","Реза","Алишер"],ADULT=["Нодира","Ахмад","Мария","Кейт","Реза"],MALE=["Ахмад","Реза"];
const gf=(h,a,b)=>h.g==="m"?a:b;
/* ---------- формы: [-то, -нибудь] ---------- */
const FORM={kto:["кто-то","кто-нибудь"],chto:["что-то","что-нибудь"],gde:["где-то","где-нибудь"],kuda:["куда-то","куда-нибудь"],kogda:["когда-то","когда-нибудь"]};
const CASE={dat:["кому-то","кому-нибудь"],acc:["кого-то","кого-нибудь"],s:["с кем-то","с кем-нибудь"],ins:[null,"чем-нибудь"]};
/* ---------- пояснения ---------- */
const QR={kto:"кто",chto:"что",gde:"где",kuda:"куда",kogda:"когда"},QU={kto:"kim",chto:"nima",gde:"qayerda",kuda:"qayerga",kogda:"qachon"},QE={kto:"who",chto:"what",gde:"where",kuda:"where to",kogda:"when"};
const NR={kto:"любой человек",chto:"любой предмет",gde:"любое место",kuda:"любое место",kogda:"любое время"},NU={kto:"istalgan odam",chto:"istalgan narsa",gde:"istalgan joy",kuda:"istalgan joy",kogda:"istalgan vaqt"},NE={kto:"any person",chto:"any thing",gde:"any place",kuda:"any place",kogda:"any time"};
const SGR={past:"Это уже было",now:"Это есть сейчас",ask:"Это вопрос",req:"Это просьба",if:"После «если»",fut:"Это будет потом"};
const SGU={past:"Bu allaqachon boʻlgan",now:"Bu hozir bor",ask:"Bu savol",req:"Bu iltimos",if:"«если» dan keyin",fut:"Bu keyin boʻladi"};
const SGE={past:"It already happened",now:"This exists now",ask:"This is a question",req:"This is a request",if:"After «если»",fut:"This is later"};
function why(f){
 const fam=f.fam;
 if(f.side===0)return Y(`${SGR[f.sig]}, но я не знаю ${QR[fam]}: ${MK[FORM[fam][0]]}.`,`${SGU[f.sig]}, lekin ${QU[fam]} ekanini bilmayman: ${MK[FORM[fam][0]]}.`,`${SGE[f.sig]}, but I do not know ${QE[fam]}: ${MK[FORM[fam][0]]}.`);
 return Y(`${SGR[f.sig]}: ${NR[fam]} — ${MK[FORM[fam][1]]}.`,`${SGU[f.sig]}: ${NU[fam]} — ${MK[FORM[fam][1]]}.`,`${SGE[f.sig]}: ${NE[fam]} — ${MK[FORM[fam][1]]}.`);
}
/* ---------- факты (сторона 0 — «-то», 1 — «-нибудь»); t(h,W) — предложение; ord(h,W) — другие допустимые порядки (без знака в конце); end — знак в конце ---------- */
const FA=[
 {id:"zvon",fam:"kto",side:0,sig:"past",who:null,t:(h,W)=>W+" звонил в дверь",end:".",ord:(h,W)=>["В дверь "+W+" звонил",W+" в дверь звонил"]},
 {id:"zvon2",fam:"kto",side:0,sig:"now",who:null,t:(h,W)=>W+" звонит в дверь",end:"."},
 {id:"pismo",fam:"kto",side:0,sig:"past",who:null,t:(h,W)=>W+" положил письмо у двери",end:"."},
 {id:"okno",fam:"kto",side:0,sig:"past",who:null,t:(h,W)=>W+" открыл окно",end:"."},
 {id:"shum",fam:"kto",side:0,sig:"now",who:null,t:(h,W)=>W+" шумит на улице",end:"."},
 {id:"kupil",fam:"chto",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"купил","купила"),end:".",ord:(h,W)=>[h.n+" "+gf(h,"купил","купила")+" "+W]},
 {id:"ishet",fam:"chto",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"искал","искала"),end:".",ord:(h,W)=>[h.n+" "+gf(h,"искал","искала")+" "+W]},
 {id:"chitaet",fam:"chto",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"читал","читала"),end:"."},
 {id:"slyshu",fam:"chto",side:0,sig:"now",who:null,t:(h,W)=>"Я "+W+" слышу",end:"."},
 {id:"zabyl",fam:"chto",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"забыл","забыла"),end:"."},
 {id:"klyuch",fam:"gde",side:0,sig:"now",who:null,t:(h,W)=>"Мой ключ "+W+" лежит",end:".",ord:(h,W)=>["Мой ключ лежит "+W,W+" лежит мой ключ"]},
 {id:"poteryal",fam:"gde",side:0,sig:"past",who:MALE,t:(h,W)=>h.n+" "+W+" потерял ключ",end:"."},
 {id:"videl",fam:"gde",side:0,sig:"past",who:MALE,t:(h,W)=>h.n+" "+W+" видел эту девушку",end:"."},
 {id:"poshel",fam:"kuda",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"пошёл","пошла"),end:".",ord:(h,W)=>[h.n+" "+gf(h,"пошёл","пошла")+" "+W]},
 {id:"ushel",fam:"kuda",side:0,sig:"past",who:ADULT,t:(h,W)=>h.n+" "+W+" "+gf(h,"ушёл","ушла"),end:".",ord:(h,W)=>[h.n+" "+gf(h,"ушёл","ушла")+" "+W]},
 {id:"idet",fam:"kuda",side:0,sig:"past",who:ALLH,t:(h,W)=>h.n+" "+W+" "+gf(h,"шёл","шла"),end:"."},
 {id:"uehal",fam:"kuda",side:0,sig:"past",who:ADULT,t:(h,W)=>h.n+" "+W+" "+gf(h,"уехал","уехала"),end:"."},
 {id:"byl",fam:"kogda",side:0,sig:"past",who:ADULT,t:(h,W)=>h.n+" "+W+" "+gf(h,"был","была")+" в Бухаре",end:"."},
 {id:"chital",fam:"kogda",side:0,sig:"past",who:ADULT,t:(h,W)=>h.n+" "+W+" "+gf(h,"читал","читала")+" эту книгу",end:"."},
 {id:"znaet",fam:"kto",side:1,sig:"ask",who:null,t:(h,W)=>"Знает ли "+W+" ответ",end:"?"},
 {id:"pomoch",fam:"kto",side:1,sig:"ask",who:null,t:(h,W)=>"Может ли "+W+" помочь",end:"?"},
 {id:"russki",fam:"kto",side:1,sig:"ask",who:null,t:(h,W)=>"Говорит ли здесь "+W+" по-русски",end:"?"},
 {id:"esli1",ordOnly:1,fam:"kto",side:1,sig:"if",who:null,t:(h,W)=>"Если "+W+" позвонит, скажи мне",end:".",ord:(h,W)=>["Скажи мне, если "+W+" позвонит"]},
 {id:"esli2",ordOnly:1,fam:"kto",side:1,sig:"if",who:null,t:(h,W)=>"Если "+W+" придёт, позвони мне",end:".",ord:(h,W)=>["Позвони мне, если "+W+" придёт"]},
 {id:"kupi",fam:"chto",side:1,sig:"req",who:null,t:(h,W)=>"Купи "+W+" сладкое",end:"."},
 {id:"prinesi",fam:"chto",side:1,sig:"req",who:null,t:(h,W)=>"Принеси "+W,end:"!"},
 {id:"posmotri2",fam:"gde",side:1,sig:"req",who:null,t:(h,W)=>"Посмотри "+W+" ещё",end:"!"},
 {id:"posmotri",fam:"gde",side:1,sig:"req",who:null,t:(h,W)=>"Посмотри "+W,end:"!"},
 {id:"dav1",fam:"kuda",side:1,sig:"req",who:null,t:(h,W)=>"Давай "+W+" пойдём",end:"!",ord:(h,W)=>["Давай пойдём "+W]},
 {id:"dav2",fam:"kuda",side:1,sig:"req",who:null,t:(h,W)=>"Давай "+W+" поедем в выходной",end:"!"},
 {id:"poedu",fam:"kogda",side:1,sig:"fut",who:null,t:(h,W)=>W+" я поеду в Бухару",end:".",ord:(h,W)=>["Я "+W+" поеду в Бухару","Я поеду в Бухару "+W]},
 {id:"vstrech",fam:"kogda",side:1,sig:"req",who:null,t:(h,W)=>"Давай "+W+" встретимся",end:"!"},
 {id:"prid",fam:"kogda",side:1,sig:"ask",who:null,t:(h,W)=>"Придёте ли вы "+W+" к нам",end:"?"}
];
// падежные формы (готовые): case — ключ CASE; bad — неграмматичные формы; v — управление глагола
const CF=[
 {id:"c1",c:"dat",side:0,sig:"now",t:W=>"Она "+W+" звонит",end:".",bad:["кого-то","кто-то"],v:["звонить — кому?","qoʻngʻiroq qilmoq — kimga?","to call — to whom?"]},
 {id:"c2",c:"dat",side:0,sig:"now",t:W=>"Он "+W+" звонит",end:".",bad:["кого-то","кто-то"],v:["звонить — кому?","qoʻngʻiroq qilmoq — kimga?","to call — to whom?"]},
 {id:"c3",c:"dat",side:0,sig:"now",t:W=>"Мы "+W+" звоним",end:".",bad:["кого-то","кто-то"],v:["звонить — кому?","qoʻngʻiroq qilmoq — kimga?","to call — to whom?"]},
 {id:"c4",c:"acc",side:0,sig:"now",t:W=>"Он "+W+" ждёт",end:".",bad:["кому-то","кто-то"],v:["ждать — кого?","kutmoq — kimni?","to wait for — whom?"]},
 {id:"c5",c:"acc",side:0,sig:"now",t:W=>"Она "+W+" ждёт",end:".",bad:["кому-то","кто-то"],v:["ждать — кого?","kutmoq — kimni?","to wait for — whom?"]},
 {id:"c6",c:"acc",side:0,sig:"now",t:W=>"Они "+W+" ждут",end:".",bad:["кому-то","кто-то"],v:["ждать — кого?","kutmoq — kimni?","to wait for — whom?"]},
 {id:"c7",c:"s",side:0,sig:"now",t:W=>"Он "+W+" говорит по телефону",end:".",bad:["кого-то","кто-то"],v:["говорить с кем?","kim bilan gaplashmoq?","to talk — with whom?"]},
 {id:"c8",c:"s",side:0,sig:"now",t:W=>"Она "+W+" говорит по телефону",end:".",bad:["кого-то","кто-то"],v:["говорить с кем?","kim bilan gaplashmoq?","to talk — with whom?"]},
 {id:"c9",c:"acc",side:0,sig:"past",t:W=>"Он "+W+" видел",end:".",bad:["кому-то","кто-то"],v:["видеть — кого?","koʻrmoq — kimni?","to see — whom?"]},
 {id:"c10",c:"dat",side:1,sig:"req",t:W=>"Позвони "+W,end:".",bad:["кого-нибудь","с кем-нибудь"],v:["позвонить — кому?","qoʻngʻiroq qilmoq — kimga?","to call — to whom?"]},
 {id:"c11",c:"dat",side:1,sig:"req",t:W=>"Позвоните "+W,end:".",bad:["кого-нибудь","с кем-нибудь"],v:["позвонить — кому?","qoʻngʻiroq qilmoq — kimga?","to call — to whom?"]},
 {id:"c12",c:"acc",side:1,sig:"req",t:W=>"Спроси "+W,end:".",bad:["кому-нибудь","с кем-нибудь"],v:["спросить — кого?","soʻramoq — kimdan?","to ask — whom?"]},
 {id:"c13",c:"acc",side:1,sig:"req",t:W=>"Спросите "+W,end:".",bad:["кому-нибудь","с кем-нибудь"],v:["спросить — кого?","soʻramoq — kimdan?","to ask — whom?"]},
 {id:"c14",c:"s",side:1,sig:"req",t:W=>"Говори "+W,end:"!",bad:["кого-нибудь","чем-нибудь"],v:["говорить с кем?","kim bilan gaplashmoq?","to talk — with whom?"]},
 {id:"c15",c:"s",side:1,sig:"req",t:W=>"Говорите "+W,end:"!",bad:["кого-нибудь","чем-нибудь"],v:["говорить с кем?","kim bilan gaplashmoq?","to talk — with whom?"]},
 {id:"c16",c:"ins",side:1,sig:"ask",t:W=>"Вам "+W+" помочь",end:"?",bad:["кого-нибудь","с кем-нибудь"],v:["помочь — чем?","yordam bermoq — nima bilan?","to help — with what?"]},
 {id:"c17",c:"ins",side:1,sig:"ask",t:W=>"Тебе "+W+" помочь",end:"?",bad:["кого-нибудь","с кем-нибудь"],v:["помочь — чем?","yordam bermoq — nima bilan?","to help — with what?"]}
];
/* стыковка с ударениями: ударение — на первой части */
const MK={"кто-то":"кто'-то","кто-нибудь":"кто'-нибудь","что-то":"что'-то","что-нибудь":"что'-нибудь","где-то":"где'-то","где-нибудь":"где'-нибудь","куда-то":"куда'-то","куда-нибудь":"куда'-нибудь","когда-то":"когда'-то","когда-нибудь":"когда'-нибудь","кому-то":"кому'-то","кому-нибудь":"кому'-нибудь","кого-то":"кого'-то","кого-нибудь":"кого'-нибудь","с кем-то":"с ке'м-то","с кем-нибудь":"с ке'м-нибудь","чем-нибудь":"че'м-нибудь"};
const mk=w=>MK[w]||w;
function pickFact(pk,filter,incl){
 const f=pk(FA.filter(x=>(incl||!x.ordOnly)&&(filter?filter(x):true)));
 const h=f.who?HR[pk(f.who)]:null;
 return {f,h};
}
function sentOf(f,h,W,pre){const s=f.t(h,W);return cap(s)}
/* ---------- фабрика заданий ---------- */
const mkO=(sh,right,wrong)=>{const o=sh([right,...wrong]);return {o,a:o.indexOf(right)}};
function bank(sh,pk){
 const B={};
 // --- -то или -нибудь: пропуск в предложении (два варианта; сигнал в самом предложении)
 B.pp=()=>{
  const {f,h}=pickFact(pk);
  const f2=FORM[f.fam];
  const txt=sentOf(f,h,"___")+f.end;
  const right=mk(f2[f.side]);
  const m=mkO(sh,right,[mk(f2[1-f.side])]);
  return {t:"choice",q:[INSG,txt],o:m.o,a:m.a,why:why(f)};
 };
 // --- форма: три варианта (готовые падежные формы)
 B.cs=()=>{
  const f=pk(CF);const forms=CASE[f.c];
  const right=mk(forms[f.side]);
  const m=mkO(sh,right,f.bad.map(mk));
  const txt=f.t("___")+f.end;
  return {t:"choice",q:[INCS,txt],o:m.o,a:m.a,why:Y(`${f.v[0]}: ${right}.`,`${f.v[1]}: ${right}.`,`${f.v[2]}: ${right}.`)};
 };
 // --- напишите слово: то или нибудь
 B.ty=()=>{
  const {f,h}=pickFact(pk);
  const w=FORM[f.fam][f.side];const pre=mk(w).split("-")[0];
  const txt=sentOf(f,h,pre+"-___")+f.end;
  return {t:"type",q:[INTY,txt],a:[f.side===0?"то":"нибудь"],why:why(f)};
 };
 // --- порядок слов: допустимые порядки — в a
 B.ord=()=>{
  const {f,h}=pickFact(pk,x=>x.ord,1);
  const W=mk(FORM[f.fam][f.side]);
  const base=f.t(h,W);
  const alts=f.ord(h,W);
  let tiles=base.split(" ").map((w,i)=>i===0?cap(w):w);
  const ans=[cap(base)].concat(alts.map(cap));
  return {t:"order",q:INO,w:sh(tiles),a:ans,end:f.end,why:Y(`Правильно: ${ans[0]}${f.end}`,`Toʻgʻri: ${ans[0]}${f.end}`,`Right: ${ans[0]}${f.end}`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I(A("Где ударе'ние? — Urgʻu qayerda?"),A("Где ударе'ние? — Where is the stress?"),A("Где ударе'ние?")),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return Object.fromEntries(Object.entries(B).map(([k,fn])=>[k,(...a)=>DA(fn(...a))]));
}
// ударение: ударный слог — первая часть; слова без омографов, без «ё»
const STRS=["кто'-то","что'-то","где'-то","куда'-то","когда'-то","кто'-нибудь","что'-нибудь","где'-нибудь","куда'-нибудь","когда'-нибудь","кому'-то","кому'-нибудь"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(2121);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["pp","-то и'ли -нибудь","-то yoki -нибудь","-то or -нибудь"],["cs","Гото'вые фо'рмы","Tayyor shakllar","Ready forms"],["ty","Напиши'те сло'во","Soʻzni yozing","Type the word"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// слова одного семейства (кто-то / кого-то / кто-нибудь…) не ставим рядом: переводы «someone», «anyone», «kimdir» пересекаются
const tok=w=>new Set((String(w[1])+" "+String(w[2])).replace(/\([^)]*\)/g,"").toLowerCase().split(/[^a-zʻ]+/).filter(t=>t.length>3&&!["with","about","from","once"].includes(t)));
const clash=(w,v)=>{if(tg(v)===tg(w))return true;const a=tok(w);for(const t of tok(v))if(a.has(t))return true;return false};
// два разных по переводу отвлекающих варианта: переводы не совпадают между собой и с верным
const pick2=(w,list)=>{const out=[];const used=new Set([tg(w)]);for(const v of list){const t=tg(v);if(used.has(t))continue;used.add(t);out.push(v);if(out.length===2)break}return out};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*30){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=pick2(w,shT(TRW.filter(v=>v!==w&&!clash(w,v))));out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pp",15,()=>BT_.pp());
 addN("cs",14,()=>BT_.cs());
 addN("ty",14,()=>BT_.ty());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=pick2(w,shuffle(TRW.filter(v=>v!==w&&!clash(w,v))));const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.cs(),()=>B.cs(),()=>B.cs(),()=>B.ty(),()=>B.ty(),()=>B.ty(),()=>B.ord(),()=>B.ord(),()=>B.st(),()=>B.pp()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${Zc(s)}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(Zc(r),Zc(u),Zc(e))});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Вчера вечером кто-то звонил в дверь.",0,"В тексте: «Вчера вечером кто-то звонил в дверь».","Matnda: «Вчера вечером кто-то звонил в дверь».","In the text: «Вчера вечером кто-то звонил в дверь».");
 tf("Нодира открыла дверь.",1,"В тексте: «Я была на кухне и не открыла дверь».","Matnda: «Я была на кухне и не открыла дверь».","In the text: «Я была на кухне и не открыла дверь».");
 tf("Нодира была в университете.",1,"В тексте: «Я была на кухне».","Matnda: «Я была на кухне».","In the text: «Я была на кухне».");
 tf("Письмо от Ахмада.",0,"В тексте: «Письмо от Ахмада».","Matnda: «Письмо от Ахмада».","In the text: «Письмо от Ахмада».");
 tf("Ахмад хочет пойти в парк.",1,"В тексте: «Давай все вместе куда-нибудь пойдём!» О парке нет ни слова.","Matnda: «Давай все вместе куда-нибудь пойдём!» Park haqida soʻz yoʻq.","In the text: «Давай все вместе куда-нибудь пойдём!» There is no word about a park.");
 tf("Нодира позвонила Ахмаду.",0,"В тексте: «Я позвонила Ахмаду».","Matnda: «Я позвонила Ахмаду».","In the text: «Я позвонила Ахмаду».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[Zc(q)],o:o.map(Zc),a,why:Y(Zc(r),Zc(u),Zc(e))});
 c("Где была Нодира вечером?",["На кухне.","У двери.","В кафе."],0,"В тексте: «Я была на кухне».","Matnda: «Я была на кухне».","In the text: «Я была на кухне».");
 c("Что лежит у двери?",["Сумка.","Письмо.","Ключ."],1,"В тексте: «у двери письмо».","Matnda: «у двери письмо».","In the text: «у двери письмо».");
 c("От кого письмо?",["От Кейт.","От Алишера.","От Ахмада."],2,"В тексте: «Письмо от Ахмада».","Matnda: «Письмо от Ахмада».","In the text: «Письмо от Ахмада».");
 c("Что Ахмад пишет в письме?",["Кто-то звонит.","У меня что-то есть.","Я куда-то иду."],1,"В тексте: «У меня что-то есть».","Matnda: «У меня что-то есть».","In the text: «У меня что-то есть».");
 c("Что Ахмад просит?",["Позвонить, если Нодира дома.","Купить письмо.","Открыть дверь."],0,"В тексте: «Позвони мне, если ты дома».","Matnda: «Позвони мне, если ты дома».","In the text: «Позвони мне, если ты дома».");
 c("Куда Ахмад хочет пойти?",["В парк.","В школу.","Куда-нибудь."],2,"В тексте: «Давай все вместе куда-нибудь пойдём!»","Matnda: «Давай все вместе куда-нибудь пойдём!»","In the text: «Давай все вместе куда-нибудь пойдём!»");
 c("Что Ахмад сказал по телефону?",["Приходи завтра в кафе.","Приходи сегодня.","Позвони ещё."],0,"В тексте: «Приходи завтра в кафе».","Matnda: «Приходи завтра в кафе».","In the text: «Приходи завтра в кафе».");
 c("Что думает Нодира теперь?",["Где ключ?","Кто звонил?","Что у него?"],2,"В тексте: «Теперь я думаю: что у него?»","Matnda: «Теперь я думаю: что у него?»","In the text: «Теперь я думаю: что у него?»");
 return T.map(DA);
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // слово в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,FA,CF,STRS}
};
});

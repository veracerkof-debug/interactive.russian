/* Генераторы урока A2-11.1 «Потому что / поэтому» (модуль A2-11 «Потому что, чтобы, если»): тренажёр (8 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Предложения собираются из «фактов» (причина → результат); каждый факт логичен только в одном направлении: после «потому что» — причина, после «поэтому» — результат; обратная связь («Идёт дождь, потому что я дома») абсурдна и верным ответом быть не может.
   Герои по базе docs/rki-geroi: Нодира 21, Ахмад 22, Мария 23, Кейт 24, Реза 34 — взрослые; Алишер 12 — только школа, дом, сон, звонок маме; женский и мужской род согласованы с героем (устал/устала, занят/занята, голодный/голодная, потерял/потеряла, болел/болела, пришёл/пришла). Новых героев и подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const strip=s=>s.replace(/'/g,"");
const IN=(ru,uz,en)=>I(A(ru+" — "+uz),A(ru+" — "+en),A(ru));
const INSG=IN("Вы'берите сло'во.","Soʻzni tanlang.","Choose the word.");
const INCA=IN("Вы'берите причи'ну.","Sababni tanlang.","Choose the reason.");
const INQA=IN("Вы'берите отве'т.","Javobni tanlang.","Choose the answer.");
const INTY=IN("Напиши'те сло'во: потому' что и'ли поэ'тому.","Soʻzni yozing: потому' что yoki поэ'тому.","Type the word: потому' что or поэ'тому.");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- герои: род, местоимение, место учёбы или работы (куда? где? откуда?) ---------- */
const HR={
 "Ноди'ра":{n:"Ноди'ра",g:"f",pr:"она'",to:"в университе'т",at:"в университе'те",kid:0},
 "Ахма'д":{n:"Ахма'д",g:"m",pr:"он",to:"в университе'т",at:"в университе'те",kid:0},
 "Мари'я":{n:"Мари'я",g:"f",pr:"она'",to:"в университе'т",at:"в университе'те",kid:0},
 "Кейт":{n:"Кейт",g:"f",pr:"она'",to:"в шко'лу",at:"в шко'ле",kid:0},
 "Ре'за":{n:"Ре'за",g:"m",pr:"он",to:"на рабо'ту",at:"на рабо'те",kid:0},
 "Алише'р":{n:"Алише'р",g:"m",pr:"он",to:"в шко'лу",at:"в шко'ле",kid:1}
};
const ALLH=["Ноди'ра","Ахма'д","Мари'я","Кейт","Ре'за","Алише'р"],ADULT=["Ноди'ра","Ахма'д","Мари'я","Кейт","Ре'за"];
// S(h,m): имя (m="n") или местоимение (m="p"); gf(h,м,ж): форма по роду героя
const S=(h,m)=>m==="p"?h.pr:h.n;
const gf=(h,a,b)=>h.g==="m"?a:b;
/* ---------- факты: C — причина, R — результат; cs, rs — есть ли герой в причине и в результате; alt — запасные порядки слов причины ---------- */
const FACTS=[
 {id:"dozhd",who:ALLH,C:()=>"идёт дождь",cs:0,R:(h,m)=>S(h,m)+" до'ма",rs:1,altC:["дождь идёт"]},
 {id:"bol1",who:ALLH,C:(h,m)=>S(h,m)+" боле'ет",cs:1,R:(h,m)=>S(h,m)+" до'ма",rs:1},
 {id:"bol2",who:ADULT,C:(h,m)=>S(h,m)+" боле'ет",cs:1,R:(h,m)=>S(h,m)+" не идёт "+h.to,rs:1},
 {id:"bolp",who:ALLH,C:(h,m)=>S(h,m)+" "+gf(h,"боле'л","боле'ла"),cs:1,R:(h,m)=>S(h,m)+" не "+gf(h,"пришёл","пришла'")+" "+h.to,rs:1},
 {id:"magazin",who:ALLH,C:()=>"магази'н закры'т",cs:0,R:(h,m)=>S(h,m)+" идёт домо'й",rs:1},
 {id:"golod",who:ADULT,C:(h,m)=>S(h,m)+" "+gf(h,"голо'дный","голо'дная"),cs:1,R:(h,m)=>S(h,m)+" идёт в кафе'",rs:1},
 {id:"ustal",who:ALLH,C:(h,m)=>S(h,m)+" "+gf(h,"уста'л","уста'ла"),cs:1,R:(h,m)=>S(h,m)+" идёт спать",rs:1},
 {id:"temno",who:ALLH,C:()=>"на у'лице темно'",cs:0,R:(h,m)=>S(h,m)+" не идёт в парк",rs:1,altC:["темно' на у'лице"]},
 {id:"zanyat",who:ADULT,C:(h,m)=>S(h,m)+" "+gf(h,"за'нят","занята'"),cs:1,R:(h,m)=>S(h,m)+" не идёт в кино'",rs:1},
 {id:"klyuch",who:["Ноди'ра","Ахма'д","Мари'я","Алише'р"],C:(h,m)=>S(h,m)+" "+gf(h,"потеря'л","потеря'ла")+" ключ",cs:1,R:(h,m)=>S(h,m)+" звони'т ма'ме",rs:1},
 {id:"chai",who:ADULT,C:()=>"чай горя'чий",cs:0,R:(h,m)=>S(h,m)+" ждёт",rs:1},
 {id:"probka",who:null,C:()=>"на доро'ге была' про'бка",cs:0,R:()=>"авто'бус опозда'л",rs:0},
 {id:"vyh",who:ADULT,C:()=>"сего'дня выходно'й",cs:0,R:(h,m)=>S(h,m)+" не "+h.at,rs:1}
];
// форма A: «результат, потому что причина»; форма B: «причина, поэтому результат» → {txt, c, r, cl1, cl2}
function mk(f,hn,form){
 const h=hn?HR[hn]:null;
 if(form==="A"){
  const r=f.R(h,"n");const c=f.C(h,f.rs&&f.cs?"p":"n");
  return {f,h,form,r,c,first:r,second:c,conn:"потому' что",sent:cap(r)+", потому' что "+c+"."};
 }
 const c=f.C(h,"n");const r=f.R(h,f.cs&&f.rs?"p":"n");
 return {f,h,form,r,c,first:c,second:r,conn:"поэ'тому",sent:cap(c)+", поэ'тому "+r+"."};
}
function pickFact(pk){const f=pk(FACTS);const hn=f.who?pk(f.who):null;return {f,hn}}
function gen(pk,form){const {f,hn}=pickFact(pk);return mk(f,hn,form||pk(["A","B"]))}
const ST=["потому' что","поэ'тому","почему'"];
const nw=strip;
/* ---------- пояснения ---------- */
function whyConn(x){
 return x.form==="A"
  ?Y(`После «потому что» — причина: ${x.c}. Результат: ${x.r}.`,`«потому что» dan keyin — sabab: ${x.c}. Natija: ${x.r}.`,`After «потому что» comes the reason: ${x.c}. The result: ${x.r}.`)
  :Y(`Причина стоит слева: ${x.c}. После «поэтому» — результат: ${x.r}.`,`Sabab chapda: ${x.c}. «поэтому» dan keyin — natija: ${x.r}.`,`The reason is on the left: ${x.c}. After «поэтому» comes the result: ${x.r}.`);
}
/* ---------- фабрика заданий ---------- */
const mkO=(sh,right,wrong)=>{const o=sh([right,...wrong]);return {o,a:o.indexOf(right)}};
function bank(sh,pk){
 const B={};
 // --- потому что / поэтому / почему: пропуск в предложении
 B.pp=()=>{
  const x=gen(pk);const right=x.conn;
  const txt=x.form==="A"?cap(x.r)+", ___ "+x.c+".":cap(x.c)+", ___ "+x.r+".";
  const m=mkO(sh,right,ST.filter(w=>w!==right));
  return {t:"choice",q:[INSG,txt],o:m.o,a:m.a,why:whyConn(x)};
 };
 // --- причина или результат: какая часть — причина
 B.ca=()=>{
  const x=gen(pk);
  const m=mkO(sh,x.c,[x.r]);
  return {t:"choice",q:[INCA,x.sent],o:m.o,a:m.a,why:whyConn(x)};
 };
 // --- «Почему …?» — «Потому что …»: ответ с верным словом
 B.qa=()=>{
  const x=gen(pk,"A");
  const q="Почему' "+x.r+"?";
  const right="Потому' что "+x.c+".";
  const m=mkO(sh,right,["Поэ'тому "+x.c+".","Почему' "+x.c+"."]);
  return {t:"choice",q:[INQA,q],o:m.o,a:m.a,why:Y(`Ответ на «почему?» начинается со слов «потому что»: ${right}`,`«nega?» savoliga javob «потому что» bilan boshlanadi: ${right}`,`The answer to «why?» begins with «потому что»: ${right}`)};
 };
 // --- напишите слово: потому что или поэтому
 B.ty=()=>{
  const x=gen(pk,pk(["A","B"]));
  const txt=x.form==="A"?cap(x.r)+", ___ "+x.c+".":cap(x.c)+", ___ "+x.r+".";
  return {t:"type",q:[INTY,txt],a:[x.conn],why:whyConn(x)};
 };
 // --- порядок слов: все допустимые порядки частей — в a
 B.ord=()=>{
  const x=gen(pk);
  const f=x.f,h=x.h;
  const cA=[f.C(h,x.form==="A"&&f.cs&&f.rs?"p":"n")].concat(f.altC&&!(f.cs)?f.altC:[]);
  let tiles,ans=[];
  if(x.form==="A"){
   const R=x.r;
   cA.forEach(c=>{ans.push(R+", потому' что "+c)});
   tiles=(R+" потому' что "+x.c).split(" ");
  }else{
   const C=x.c;
   const Rs=[x.r];
   const cl=[C].concat(f.altC&&!(f.cs)?f.altC:[]);
   cl.forEach(c=>Rs.forEach(r=>ans.push(c+", поэ'тому "+r)));
   tiles=(C+" поэ'тому "+x.r).split(" ");
  }
  tiles=tiles.map((w,i)=>i===0?cap(w):w);
  ans=ans.map(a=>cap(a));
  return {t:"order",q:INO,w:sh(tiles),a:ans,end:".",why:Y(`Правильно: ${ans[0]}.`,`Toʻgʻri: ${ans[0]}.`,`Right: ${ans[0]}.`)};
 };
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I(A("Где ударе'ние? — Urgʻu qayerda?"),A("Где ударе'ние? — Where is the stress?"),A("Где ударе'ние?")),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Пра'вильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// ударение: слова без омографов, без «ё»
const STRS=["поэ'тому","причи'на","боле'ть","уста'л","за'нят","закры'т","потеря'ть","темно'","голо'дный","про'бка","гру'стно","боле'ет"];
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(2111);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 зада'ний","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["pp","Потому' что и'ли поэ'тому","Потому' что yoki поэ'тому","Потому' что or поэ'тому"],["ca","Причи'на и результа'т","Sabab va natija","Reason and result"],["qa","Почему'? — Потому' что","Почему'? — Потому' что","Почему'? — Потому' что"],["ty","Напиши'те сло'во","Soʻzni yozing","Type the word"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
const clash=(w,v)=>tg(v)===tg(w);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*12){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&!clash(w,v))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pp",15,()=>BT_.pp());
 addN("ca",14,()=>BT_.ca());
 addN("qa",14,()=>BT_.qa());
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
 [()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.pp(),()=>B.ca(),()=>B.ca(),()=>B.ca(),()=>B.qa(),()=>B.qa(),()=>B.qa(),()=>B.ty(),()=>B.ty(),()=>B.ord(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Алише'р до'ма, потому' что он боле'ет.",0,"В те'ксте: «Сего'дня Алише'р до'ма, потому' что он боле'ет».","Matnda: «Сего'дня Алише'р до'ма, потому' что он боле'ет».","In the text: «Сего'дня Алише'р до'ма, потому' что он боле'ет».");
 tf("Ноди'ра и Алише'р гуля'ют.",1,"В те'ксте: «Идёт дождь, поэ'тому мы не гуля'ем».","Matnda: «Идёт дождь, поэ'тому мы не гуля'ем».","In the text: «Идёт дождь, поэ'тому мы не гуля'ем».");
 tf("Ахма'д идёт к Ноди'ре и Алише'ру.",1,"В те'ксте: «Я за'нят, поэ'тому я не иду' к вам».","Matnda: «Я за'нят, поэ'тому я не иду' к вам».","In the text: «Я за'нят, поэ'тому я не иду' к вам».");
 tf("Алише'ру гру'стно, потому' что он не игра'ет в футбо'л.",0,"В те'ксте: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».","Matnda: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».","In the text: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».");
 tf("Алише'р не лю'бит фотографи'ровать.",1,"В те'ксте: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».","Matnda: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».","In the text: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».");
 tf("Ве'чером они' ждут ма'му.",0,"В те'ксте: «Ве'чером мы ждём ма'му и у'жинаем».","Matnda: «Ве'чером мы ждём ма'му и у'жинаем».","In the text: «Ве'чером мы ждём ма'му и у'жинаем».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Почему' Алише'р до'ма?",["Потому' что он боле'ет.","Потому' что идёт дождь.","Потому' что сего'дня выходно'й."],0,"В те'ксте: «Алише'р до'ма, потому' что он боле'ет».","Matnda: «Алише'р до'ма, потому' что он боле'ет».","In the text: «Алише'р до'ма, потому' что он боле'ет».");
 c("Почему' они' не гуля'ют?",["Потому' что темно'.","Потому' что идёт дождь.","Потому' что магази'н закры'т."],1,"В те'ксте: «Идёт дождь, поэ'тому мы не гуля'ем».","Matnda: «Идёт дождь, поэ'тому мы не гуля'ем».","In the text: «Идёт дождь, поэ'тому мы не гуля'ем».");
 c("Почему' Алише'ру гру'стно?",["Потому' что идёт дождь.","Потому' что Ахма'д за'нят.","Потому' что он не игра'ет в футбо'л."],2,"В те'ксте: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».","Matnda: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».","In the text: «Алише'ру гру'стно, потому' что он не игра'ет в футбо'л».");
 c("Почему' Ахма'д не идёт к ним?",["Потому' что он боле'ет.","Потому' что он за'нят.","Потому' что идёт дождь."],1,"В те'ксте: «Я за'нят, поэ'тому я не иду' к вам».","Matnda: «Я за'нят, поэ'тому я не иду' к вам».","In the text: «Я за'нят, поэ'тому я не иду' к вам».");
 c("Почему' они' смо'трят фотогра'фии?",["Потому' что Алише'р лю'бит фотографи'ровать.","Потому' что Ахма'д звони'т.","Потому' что ма'ма до'ма."],0,"В те'ксте: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».","Matnda: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».","In the text: «Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии».");
 c("Кто звони'т?",["Ма'ма.","Ноди'ра.","Ахма'д."],2,"В те'ксте: «Ахма'д звони'т и говори'т».","Matnda: «Ахма'д звони'т и говори'т».","In the text: «Ахма'д звони'т и говори'т».");
 c("Кого' они' ждут ве'чером?",["Ахма'да.","Ма'му.","Кейт."],1,"В те'ксте: «Ве'чером мы ждём ма'му».","Matnda: «Ве'чером мы ждём ма'му».","In the text: «Ве'чером мы ждём ма'му».");
 c("Где Алише'р сего'дня?",["В шко'ле.","В кафе'.","До'ма."],2,"В те'ксте: «Сего'дня Алише'р до'ма».","Matnda: «Сего'дня Алише'р до'ма».","In the text: «Сего'дня Алише'р до'ма».");
 return T;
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
 debug:{bank,buildTRKI,resolve,gen,mk,FACTS,HR,STRS}
};
});

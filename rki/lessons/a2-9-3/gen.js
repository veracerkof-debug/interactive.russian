/* Генераторы урока A2-9.3 «Лететь, плыть, бежать» (модуль A2-9 «Идти и ехать»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Глаголы «выбор по смыслу» берутся только с однозначным подлежащим (самолёт, лодка, Алишер, дети…) или с «самолётом / на пароходе / на лодке» у человека; формы «для всегда» и «пошёл, поехал» и приставочные не берутся.
   Не берутся: идти и ехать (другие уроки модуля), «вчера» вместе с «сегодня», роды у «я», «ты», «вы». Данил в уроке не используется (чтобы не поставить его рядом с Алишером).
   Сцены — по базе героев: Нодира, Алишер, Ахмад, Кейт, Реза, Анна; новых героев нет. Туристы, дети, рыба, птица — без имён.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INV=IN("Выберите глагол.","Feʼlni tanlang.","Choose the verb.");
const INF_=IN("Выберите форму глагола.","Feʼl shaklini tanlang.","Choose the verb form.");
const INP=IN("Вчера. Выберите форму.","Kecha. Shaklni tanlang.","Yesterday. Choose the form.");
const INT=IN("Вчера или сейчас? Выберите форму.","Kecha yoki hozir? Shaklni tanlang.","Yesterday or now? Choose the form.");
const INK=IN("Куда? Выберите слово.","Куда? Soʻzni tanlang.","Куда? Choose the word.");
const INA=IN("Куда? Выберите форму.","Куда? Shaklni tanlang.","Куда? Choose the form.");
const INT2=IN("Вставьте глагол в нужной форме. В скобках — глагол «что делать?».","Feʼlni kerakli shaklda yozing. Qavsda — «что делать?» feʼli.","Type the verb in the right form. In brackets — the «что делать?» verb.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
/* ---------- данные ---------- */
// формы «сейчас»: индекс — 0 я, 1 ты, 2 он / она, 3 мы, 4 вы, 5 они
const PR={L:["лечу","летишь","летит","летим","летите","летят"],P:["плыву","плывёшь","плывёт","плывём","плывёте","плывут"],B:["бегу","бежишь","бежит","бежим","бежите","бегут"]};
const PA={L:{m:"летел",f:"летела",p:"летели"},P:{m:"плыл",f:"плыла",p:"плыли"},B:{m:"бежал",f:"бежала",p:"бежали"}};
const INFV={L:"лететь",P:"плыть",B:"бежать"};
// подлежащие: s — в начале предложения, sl — после «Вчера», pi — лицо (0…5), g — род или число (m, f, p; пусто — нельзя определить)
const SB=(s,pi,g,sl)=>({s,sl:sl||s,pi,g:g||""});
const SJ={
 kate:SB("Кейт",2,"f"),reza:SB("Реза",2,"m"),ahmad:SB("Ахмад",2,"m"),tour:SB("Туристы",5,"p","туристы"),
 ya:SB("Я",0,"","я"),ty:SB("Ты",1,"","ты"),my:SB("Мы",3,"p","мы"),vy:SB("Вы",4,"","вы"),oni:SB("Они",5,"p","они"),
 plane:SB("Самолёт",2,"m","самолёт"),bird:SB("Птица",2,"f","птица"),
 boat:SB("Лодка",2,"f","лодка"),ship:SB("Пароход",2,"m","пароход"),fish:SB("Рыба",2,"f","рыба"),
 alisher:SB("Алишер",2,"m"),nodira:SB("Нодира",2,"f"),anna:SB("Анна",2,"f"),kids:SB("Дети",5,"p","дети")
};
// места «куда?»: pre — «в», «на», «во»; nom — слово; acc — «куда?»
const DS=(pre,nom,acc)=>({pre,nom,acc:acc||nom});
const DEST={lon:DS("в","Лондон"),teh:DS("в","Тегеран"),mos:DS("в","Москва","Москву"),sam:DS("в","Самарканд"),
 port:DS("в","порт"),ber:DS("на","берег"),std:DS("на","стадион"),ost:DS("на","остановка","остановку"),park:DS("в","парк"),dvor:DS("во","двор")};
// предложения: v — глагол, s — подлежащее, d — куда, x — «на чём?» или «где?» после, u — глагол определяется однозначно по смыслу
const FR=[];
const add=(v,s,d,x,u)=>FR.push({v,s:SJ[s],d:d?DEST[d]:null,x:x||"",u:u?1:0});
// лететь
// герои летят не в свой город: Ахмад (Самарканд) — не в Самарканд
["kate","reza","tour","ya","ty","my","vy","oni"].forEach(s=>["lon","teh","mos","sam"].forEach(d=>add("L",s,d,"самолётом",1)));
["ahmad"].forEach(s=>["lon","teh","mos"].forEach(d=>add("L",s,d,"самолётом",1)));
["plane"].forEach(s=>["lon","teh","mos","sam"].forEach(d=>add("L",s,d,"",1)));
["bird"].forEach(s=>add("L",s,null,"высоко в небе",1));
// плыть
["boat","ship"].forEach(s=>["port","ber"].forEach(d=>add("P",s,d,"",1)));
["tour","ya","my","ty","vy","oni"].forEach(s=>["на лодке","на пароходе"].forEach(x=>add("P",s,null,x,1)));
["fish"].forEach(s=>add("P",s,null,"в воде",1));
// бежать
["alisher","nodira","anna","kids","ya","ty","my","vy","oni"].forEach(s=>["std","ost","park"].forEach(d=>add("B",s,d,"",1)));
["anna","kids"].forEach(s=>["dvor","park"].forEach(d=>add("B",s,d,"",1)));
const tail=x=>(x.d?" "+x.d.pre+" "+x.d.acc:"")+(x.x?" "+x.x:"");
const form=x=>PR[x.v][x.s.pi];
const sent=(x,f)=>x.s.s+" "+f+tail(x)+".";
const hole=x=>x.s.s+" …"+tail(x)+".";
const holeI=x=>x.s.s+" ("+INFV[x.v]+")"+tail(x)+".";
const FRH=FR.filter(x=>x.s.g);      // подлежащее, у которого известен род или число
const FRD=FR.filter(x=>x.d&&x.d.pre!=="во");   // со словом «куда?» (кроме «во двор»)
const FRW=FR.filter(x=>x.d);
// слова «куда?» для режима «форма»: acc — верная форма, остальные — настоящие формы того же слова (после «в / на» они означают «где?» или «откуда?»)
const AC=[
 {pre:"в",o:["Москву","Москва","Москвы"],ss:["ahmad","kate","ya","my","tour","plane"],v:"L"},
 {pre:"на",o:["остановку","остановка","остановки"],ss:["nodira","ya","my","kids","anna","ty"],v:"B"},
 {pre:"в",o:["порт","порту","порта"],ss:["ship","boat","tour","my"],v:"P"},
 {pre:"на",o:["стадион","стадионе","стадиона"],ss:["alisher","kids","my","ty","ya"],v:"B"},
 {pre:"на",o:["берег","берегу","берега"],ss:["boat","ship","tour","my"],v:"P"},
 {pre:"в",o:["парк","парке","парка"],ss:["anna","kids","nodira","ya"],v:"B"},
 {pre:"в",o:["Лондон","Лондоне","Лондона"],ss:["kate","reza","ahmad","my"],v:"L"}
];
// ударение: слова без омографов и без двух допустимых ударений (без имён); знак — после ударной гласной
const STRS=["бежа'ть","лете'ть","парохо'д","не'бо","мо'ре","высоко'","лети'шь","бежи'шь","плыву'","бегу'","лечу'","летя'т","лети'м","бежи'м","лети'те","бежи'те","плыла'","бежа'л","лете'л"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- какой глагол: лететь, плыть или бежать (только однозначные предложения)
 B.vb=()=>{const x=pk(FR.filter(z=>z.u));const f=PR[x.v][x.s.pi];
  const o=["L","P","B"].map(v=>PR[v][x.s.pi]);const m=mk(o,f);
  return {t:"choice",q:[INV,hole(x)],o:m.o,a:m.a,why:Y(`${x.s.s} → ${f}: ${INFV[x.v]}.`,`${x.s.s} → ${f}: ${INFV[x.v]}.`,`${x.s.s} → ${f}: ${INFV[x.v]}.`)}};
 // --- форма по лицу
 B.fm=()=>{const x=pk(FR);const f=form(x);const others=sh(PR[x.v].filter((z,i)=>i!==x.s.pi&&z!==f)).slice(0,2);const m=mk([f,...others],f);
  return {t:"choice",q:[INF_,holeI(x)],o:m.o,a:m.a,why:Y(`${x.s.s} → ${f}.`,`${x.s.s} → ${f}.`,`${x.s.s} → ${f}.`)}};
 // --- вчера: форма по роду и числу
 B.pt=()=>{const x=pk(FRH);const r=PA[x.v][x.s.g];const m=mk([PA[x.v].m,PA[x.v].f,PA[x.v].p],r);
  return {t:"choice",q:[INP,"Вчера "+x.s.sl+" …"+tail(x)+"."],o:m.o,a:m.a,
   why:x.s.g==="p"?Y(`${x.s.s} — «они»: ${r}.`,`${x.s.s} — «они» (koʻplik): ${r}.`,`${x.s.s} is plural: ${r}.`):x.s.g==="f"?Y(`${x.s.s} — «она»: ${r}.`,`${x.s.s} — «она» (ayol jinsi): ${r}.`,`${x.s.s} is «она» (feminine): ${r}.`):Y(`${x.s.s} — «он»: ${r}.`,`${x.s.s} — «он» (erkak jinsi): ${r}.`,`${x.s.s} is «он» (masculine): ${r}.`)}};
 // --- вчера или сейчас
 B.tm=()=>{const x=pk(FRH);const past=pk([0,1])===0;const pa=PA[x.v][x.s.g];const pw=PA[x.v][x.s.g==="m"?"f":"m"];const pr=form(x);
  const r=past?pa:pr;const m=mk([pa,pr,x.s.g==="p"?PA[x.v].m:pw],r);
  return {t:"choice",q:[INT,(past?"Вчера ":"Сейчас ")+x.s.sl+" …"+tail(x)+"."],o:m.o,a:m.a,
   why:past?Y(`«Вчера» — прошедшее время: ${pa}.`,`«Вчера» — oʻtgan zamon: ${pa}.`,`«Вчера» is the past: ${pa}.`):Y(`«Сейчас» — настоящее время: ${pr}.`,`«Сейчас» — hozirgi zamon: ${pr}.`,`«Сейчас» is the present: ${pr}.`)}};
 // --- «куда?»: слово «в» или «на»
 B.kd=()=>{const x=pk(FRD);const f=form(x);const m=mk(["в","на","из"],x.d.pre);
  return {t:"choice",q:[INK,x.s.s+" "+f+" … "+x.d.acc+(x.x?" "+x.x:"")+"."],o:m.o,a:m.a,
   why:Y(`«${x.d.pre} ${x.d.acc}» — куда?: «${x.d.nom}» + «${x.d.pre}».`,`«${x.d.pre} ${x.d.acc}» — qayerga?: «${x.d.nom}» + «${x.d.pre}».`,`«${x.d.pre} ${x.d.acc}» — where to?: «${x.d.nom}» + «${x.d.pre}».`)}};
 // --- «куда?»: форма слова
 B.ac=()=>{const c=pk(AC);const s=SJ[pk(c.ss)];const x={v:c.v,s,d:null,x:""};const f=form(x);const m=mk(c.o,c.o[0]);
  return {t:"choice",q:[INA,"Куда? "+s.s+" "+f+" "+c.pre+" …"+"."],o:m.o,a:m.a,
   why:Y(`«куда?» → ${c.pre} ${c.o[0]}.`,`«куда?» (qayerga?) → ${c.pre} ${c.o[0]}.`,`«куда?» (where to?) → ${c.pre} ${c.o[0]}.`)}};
 // --- вставь глагол (ввод)
 B.vf=()=>{const x=pk(FR);return {t:"type",q:[INT2,holeI(x)],a:[form(x)],why:Y(`${x.s.s} → ${form(x)}.`,`${x.s.s} → ${form(x)}.`,`${x.s.s} → ${form(x)}.`)}};
 // --- порядок слов
 B.ord=()=>{const x=pk(FRW.filter(z=>!z.x));const f=form(x);const tiles=[x.s.s,f,x.d.pre,x.d.acc];
  const as=[tiles.join(" "),[x.d.pre,x.d.acc,x.s.s,f].join(" ")];
  return {t:"order",q:INO,w:sh(tiles),a:as,end:".",why:Y(`${as[0]}.`,`${as[0]}.`,`${as[0]}.`)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const oo=sh([right,...others]);return {t:"choice",q:[I("Где ударение? — Urgʻu qayerda?","Где ударение? — Where is the stress?","Где ударение?"),`«${raw}»`],o:oo,a:oo.indexOf(right),ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(293);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова' и перево'д","Soʻzlar va tarjima","Words and translation"],["vb","Како'й глаго'л?","Qaysi feʼl?","Which verb?"],["fm","Фо'рма глаго'ла","Feʼl shakli","The verb form"],["pt","Вчера': фо'рма","Kecha: shakl","Yesterday: the form"],["tm","Вчера' и́ли сейча'с?","Kecha yoki hozir?","Yesterday or now?"],["kd","Куда'? В и́ли на?","Куда'? В yoki на?","Куда'? В or на?"],["ac","Куда'? Фо'рма сло'ва","Куда'? Soʻz shakli","Куда'? The form of the word"],["vf","Вста'вьте глаго'л","Feʼlni yozing","Type the verb"],["ord","Поря'док слов","Soʻzlar tartibi","Word order"],["st","Ударе'ние","Urgʻu","Stress"]];
MODES.forEach(m=>{for(let i=1;i<m.length;i++)m[i]=A(m[i])});
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"")+(o.o?o.o.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("vb",14,()=>BT_.vb());
 addN("fm",14,()=>BT_.fm());
 addN("pt",14,()=>BT_.pt());
 addN("tm",14,()=>BT_.tm());
 addN("kd",14,()=>BT_.kd());
 addN("ac",14,()=>BT_.ac());
 addN("vf",14,()=>BT_.vf());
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
 [()=>B.vb(),()=>B.vb(),()=>B.fm(),()=>B.fm(),()=>B.fm(),()=>B.pt(),()=>B.pt(),()=>B.tm(),()=>B.tm(),()=>B.kd(),()=>B.kd(),()=>B.ac(),()=>B.vf(),()=>B.vf(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ").replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Ахмад летит в Москву.",0,"В тексте: «Ахмад летит в Москву».","Matnda: «Ахмад летит в Москву».","In the text: «Ахмад летит в Москву».");
 tf("Алишер плывёт на лодке.",1,"В тексте: «Алишер бежит на стадион».","Matnda: «Алишер бежит на стадион».","In the text: «Алишер бежит на стадион».");
 tf("Самолёт летит высоко в небе.",0,"В тексте: «Самолёт летит высоко в небе».","Matnda: «Самолёт летит высоко в небе».","In the text: «Самолёт летит высоко в небе».");
 tf("Лодка плывёт в порт.",1,"В тексте: «Лодка плывёт на берег».","Matnda: «Лодка плывёт на берег».","In the text: «Лодка плывёт на берег».");
 tf("Сегодня суббота.",1,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 tf("Нодира идёт домой.",0,"В тексте: «А я иду домой».","Matnda: «А я иду домой».","In the text: «А я иду домой».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Куда летит Ахмад?",["В Лондон.","В Москву.","В Тегеран."],1,"В тексте: «Ахмад летит в Москву».","Matnda: «Ахмад летит в Москву».","In the text: «Ахмад летит в Москву».");
 c("Куда бежит Алишер?",["На остановку.","На стадион.","Во двор."],1,"В тексте: «Алишер бежит на стадион».","Matnda: «Алишер бежит на стадион».","In the text: «Алишер бежит на стадион».");
 c("Куда едут Нодира и Алишер потом?",["На стадион.","На берег.","В аэропорт."],1,"В тексте: «Потом мы едем на берег».","Matnda: «Потом мы едем на берег».","In the text: «Потом мы едем на берег».");
 c("Куда плывёт лодка?",["В аэропорт.","На берег.","На стадион."],1,"В тексте: «Лодка плывёт на берег».","Matnda: «Лодка плывёт на берег».","In the text: «Лодка плывёт на берег».");
 c("Где летит самолёт?",["В парке.","На берегу.","В небе."],2,"В тексте: «Самолёт летит высоко в небе».","Matnda: «Самолёт летит высоко в небе».","In the text: «Самолёт летит высоко в небе».");
 c("Куда идёт Нодира?",["На стадион.","Домой.","На остановку."],1,"В тексте: «А я иду домой».","Matnda: «А я иду домой».","In the text: «А я иду домой».");
 c("Кто любит путешествовать?",["Алишер.","Нодира.","Ахмад."],2,"В тексте: «Он любит путешествовать» (Ахмад).","Matnda: «Он любит путешествовать» (Ahmad).","In the text: «Он любит путешествовать» (Ahmad).");
 c("Какой сегодня день?",["Суббота.","Воскресенье.","Пятница."],1,"В тексте: «Сегодня воскресенье».","Matnda: «Сегодня воскресенье».","In the text: «Сегодня воскресенье».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «куда?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,FR,STRS,AC}
};
});

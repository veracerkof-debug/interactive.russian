/* Генераторы урока A1-9.4 (из, без, для, около, после): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — начальная форма, «куда?»-форма (в школу) и «где?»-форма (в школе) того же слова;
   дательный и творительный падежи как неверные варианты не берутся. Предлоги-отвлекающие подобраны так, чтобы по смыслу подходил только один.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
// инструкция Л2: русская команда + перевод
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INP=IN("Выберите предлог.","Predlogni tanlang.","Choose the preposition.");
const INW=IN("Выберите слово.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INV=IN("Напишите слово в нужной форме.","Soʻzni kerakli shaklda yozing.","Write the word in the right form.");
const INS=IN("Выберите предложение.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta toʻgʻri tartib boʻlishi mumkin.","Make a sentence. More than one order can be right.");
const INA=IN("Выберите ответ.","Javobni tanlang.","Choose the answer.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// слово: [начальная форма, родительный, «куда?»-форма, «где?»-форма, род: m, f, n]
const N={
 shkola:["школа","школы","школу","школе","f"],biblio:["библиотека","библиотеки","библиотеку","библиотеке","f"],univ:["университет","университета","университет","университете","m"],
 magaz:["магазин","магазина","магазин","магазине","m"],park:["парк","парка","парк","парке","m"],apteka:["аптека","аптеки","аптеку","аптеке","f"],pochta:["почта","почты","почту","почте","f"],
 stadion:["стадион","стадиона","стадион","стадионе","m"],dom:["дом","дома","дом","доме","m"],sahar:["сахар","сахара","сахар","сахаре","m"],moloko:["молоко","молока","молоко","молоке","n"],
 maslo:["масло","масла","масло","масле","n"],drug:["друг","друга","друга","друге","m"],brat:["брат","брата","брата","брате","m"],sestra:["сестра","сестры","сестру","сестре","f"],
 mama:["мама","мамы","маму","маме","f"],papa:["папа","папы","папу","папе","m"],babushka:["бабушка","бабушки","бабушку","бабушке","f"],dedushka:["дедушка","дедушки","дедушку","дедушке","m"],
 kniga:["книга","книги","книгу","книге","f"],urok:["урок","урока","урок","уроке","m"],lekciya:["лекция","лекции","лекцию","лекции","f"],rabota:["работа","работы","работу","работе","f"],
 nedelya:["неделя","недели","неделю","неделе","f"],okno:["окно","окна","окно","окне","n"],derevo:["дерево","дерева","дерево","дереве","n"],kreslo:["кресло","кресла","кресло","кресле","n"],
 futbol:["футбол","футбола","футбол","футболе","m"],sam:["Самарканд","Самарканда","Самарканд","Самарканде","m"],tash:["Ташкент","Ташкента","Ташкент","Ташкенте","m"],lon:["Лондон","Лондона","Лондон","Лондоне","m"]
};
const PE=["Алишер","Нодира","Ахмад","Мария","Кейт","Анна"];
const UNI=["Ахмад","Нодира","Мария"]; // в университете учатся только студенты
const was=s=>(s==="Алишер"||s==="Ахмад")?"был":"была";
const PLC=["shkola","biblio","univ","magaz","park","apteka"];
const CITY={"Ахмад":"sam","Нодира":"sam","Алишер":"sam","Мария":"tash","Анна":"tash","Кейт":"lon"};
// кадры: [предлог, начало, слово, конец, подсказка, 1 — в задание «какой предлог?» не берётся: по смыслу подходят два предлога]; предложение = начало + предлог + слово + конец
const FR=[];
const hx=(i,len,salt)=>Number(((BigInt(i+1)*2654435761n+BigInt(salt||0)*40503n)&0xffffffffn)%BigInt(len));
PLC.forEach((k,j)=>{[0,1,2].forEach(t=>{const s=k==="univ"?UNI[t]:PE[(j*2+t*3+1)%PE.length];FR.push(["из",`${s} идёт `,k,".","(откуда?)"])})});
PE.forEach(s=>{FR.push(["из",`— Откуда ${s}? — ${s} `,CITY[s],".",""])});
[["Чай","sahar"],["Чай","moloko"],["Кофе","moloko"],["Кофе","sahar"],["Хлеб","maslo"]].forEach(x=>FR.push(["без",`${x[0]} `,x[1],", пожалуйста.",""]));
[["Алишер","drug"],["Нодира","sestra"],["Мария","brat"],["Анна","kniga"],["Кейт","drug"],["Ахмад","kniga"],["Нодира","brat"],["Анна","sestra"]].forEach(x=>FR.push(["без",`${x[0]} идёт в парк `,x[1],".","",1]));
[["подарок","drug"],["книга","sestra"],["картина","babushka"],["шарф","mama"],["чай","dedushka"],["подарок","brat"],["книга","papa"],["шарф","sestra"],["картина","drug"],["чай","babushka"]].forEach(x=>FR.push(["для",`Это ${x[0]} `,x[1],".","(для кого?)"]));
[["Школа","dom"],["Аптека","shkola"],["Магазин","univ"],["Парк","univ"],["Дом","park"],["Кресло","okno"],["Стол","okno"],["Дом","derevo"],["Почта","magaz"],["Стадион","shkola"],["Библиотека","park"],["Кресло","kreslo",1]].filter(x=>!x[2]).forEach(x=>FR.push(["около",`${x[0]} `,x[1],".","(где?)"]));
[["Алишер","urok"],["Анна","urok"],["Нодира","lekciya"],["Ахмад","lekciya"],["Мария","lekciya"],["Алишер","shkola"],["Анна","shkola"],["Кейт","rabota"],["Алишер","futbol"],["Ахмад","futbol"],["Кейт","urok"],["Мария","urok"]].forEach(x=>FR.push(["после",`${x[0]} дома `,x[1],".","(когда?)"]));
const PREPS=["из","без","для","около","после"];
// отвлекающие предлоги: по смыслу подходит только верный
const DIS={"из":["без","для","после"],"без":["из","около","после"],"для":["из","без","после"],"около":["из","без","для"],"после":["из","для","около"]};
const PL_Q={"из":"откуда?","около":"где?","после":"когда?","для":"для кого?"};
const sentOf=(f,form)=>f[1]+(form==="blank"?"":form);
const WHYP={"из":["«из» — «откуда?»: из + слово.","«из» — «откуда?» (-dan): из + soʻz.","«из» answers «откуда?» (from): из + a word."],"без":["«без» — «нет»: без + слово.","«без» — «yoʻq» (-siz): без + soʻz.","«без» means «not there» (without): без + a word."],"для":["«для» — «для кого?»: для + слово.","«для» — kim uchun? (uchun): для + soʻz.","«для» answers «для кого?» (for): для + a word."],"около":["«около» — «где?»: около + слово.","«около» — «где?» (yonida): около + soʻz.","«около» answers «где?» (near): около + a word."],"после":["«после» — «когда?»: после + слово.","«после» — «когда?» (keyin): после + soʻz.","«после» answers «когда?» (after): после + a word."]};
const STRS=["са'хара","дру'га","бра'та","уро'ка","шко'лы","сестры'","кни'ги","неде'ли","молока'","ма'мы","ба'бушки","библиоте'ки","апте'ки","университе'та","магази'на","па'рка","ле'кции","Самарка'нда","Ташке'нта","Ло'ндона","де'рева","ма'сла"];
const TXT=(f,form)=>f[1]+form+f[3];
const mkTxt=(f,p,x)=>f[1]+p+" "+x+f[3];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const fr=(i,pref)=>{const L=pref?FR.filter(pref):FR;return i===undefined?pk(L):L[hx(i,L.length,5)]};
 const wrongOf=(n)=>n[4]==="f"?n[2]:n[3];
 // --- какой предлог?
 B.pr=(i)=>{const f=fr(i,x=>!x[5]);const n=N[f[2]];const D=DIS[f[0]];const r=i===undefined?0:i%3;const d=i===undefined?sh(D).slice(0,2):[D[r],D[(r+1)%3]];
  const m=mk([f[0],...d],f[0]);
  return {t:"choice",q:[INP,f[1]+"... "+n[1]+f[3]+(f[4]?"  "+f[4]:"")],o:m.o,a:m.a,why:Y(...WHYP[f[0]])};};
 // --- слово после предлога: правильная форма
 B.gf=(i)=>{const f=fr(i,x=>!/метро|кафе/.test(x[2]));const n=N[f[2]];const m=mk([n[1],n[0],wrongOf(n)],n[1]);
  const pre=f[1]+f[0]+" ...";
  return {t:"choice",q:[INW,pre+f[3]],o:m.o,a:m.a,
   why:Y(`После «${f[0]}» — родительный падеж: ${n[0]} → ${n[1]}.`,`«${f[0]}» dan keyin — qaratqich kelishigi: ${n[0]} → ${n[1]}.`,`After «${f[0]}» — the genitive: ${n[0]} → ${n[1]}.`)};};
 // --- впиши форму
 B.vf=(i)=>{const f=fr(i);const n=N[f[2]];
  return {t:"type",q:[INV,f[1]+f[0]+" ... ("+n[0]+")"+f[3]],a:[n[1]],why:Y(`После «${f[0]}»: ${n[0]} → ${n[1]}.`,`«${f[0]}» dan keyin: ${n[0]} → ${n[1]}.`,`After «${f[0]}»: ${n[0]} → ${n[1]}.`)};};
 // --- откуда? куда? где?
 B.wh=(i)=>{const k=i===undefined?pk(PLC):PLC[hx(i,PLC.length,2)];const n=N[k];const SL=k==="univ"?UNI:PE;const s=i===undefined?pk(SL):SL[hx(i,SL.length,4)];const w=i===undefined?pk([0,1,2]):i%3;
  const o3=["из "+n[1],"в "+n[2],"в "+n[3]];const m=mk(o3,o3[w]);
  const q=[`(Откуда?) ${s} идёт ...`,`(Куда?) ${s} идёт ...`,`(Где?) ${s} ${was(s)} ...`][w];
  const why=[Y(`«Откуда?» — из + слово: ${o3[0]}.`,`«Откуда?» — из + soʻz: ${o3[0]}.`,`«Откуда?» — из + a word: ${o3[0]}.`),Y(`«Куда?» — в + слово («куда?»-форма): ${o3[1]}.`,`«Куда?» — в + soʻz («куда?» shakli): ${o3[1]}.`,`«Куда?» — в + a word (the «куда?» form): ${o3[1]}.`),Y(`«Где?» — в + слово («где?»-форма): ${o3[2]}.`,`«Где?» — в + soʻz («где?» shakli): ${o3[2]}.`,`«Где?» — в + a word (the «где?» form): ${o3[2]}.`)][w];
  return {t:"choice",q:[INW,q],o:m.o,a:m.a,why};};
 // --- правильное предложение
 B.ok=(i)=>{const f=fr(i,x=>!/метро|кафе/.test(x[2]));const n=N[f[2]];const rs=mkTxt(f,f[0],n[1]);
  const m=mk([rs,mkTxt(f,f[0],n[0]),mkTxt(f,f[0],wrongOf(n))],rs);
  return {t:"choice",q:f[4]?[INS,f[4]]:[INS],o:m.o,a:m.a,why:Y(`После «${f[0]}» — родительный падеж: ${n[0]} → ${n[1]}.`,`«${f[0]}» dan keyin — qaratqich kelishigi: ${n[0]} → ${n[1]}.`,`After «${f[0]}» — the genitive: ${n[0]} → ${n[1]}.`)};};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const T=pk(["подарок","книга","картина","шарф","чай"]);const r=pk(["drug","brat","sestra","mama","babushka"]);const g=N[r][1];
   return {t:"order",q:INO,w:["Это",T,"для",g],a:[`Это ${T} для ${g}`],end:".",why:Y("Порядок: Это + что + для + кого.","Tartib: Это + nima + для + kim uchun.","Order: Это + what + для + for whom.")};}
  if(k===1){const T=pk(["Школа","Аптека","Магазин","Парк","Дом"]);const r=pk(["univ","park","dom","magaz"].filter(z=>!(T==="Парк"&&z==="park")&&!(T==="Дом"&&z==="dom")&&!(T==="Магазин"&&z==="magaz")));const g=N[r][1];
   return {t:"order",q:INO,w:[T,"около",g],a:[`${T} около ${g}`,`Около ${g} ${T.toLowerCase()}`],end:".",why:Y("Порядок: что + около + где.","Tartib: nima + около + qayerda.","Order: what + около + where.")};}
  if(k===2){const c=pk(["univ","biblio","shkola","magaz","apteka"]);const s=pk(c==="univ"?UNI:PE);const g=N[c][1];
   return {t:"order",q:INO,w:[s,"идёт","из",g],a:[`${s} идёт из ${g}`,`Из ${g} идёт ${s}`],end:".",why:Y("Порядок: кто + идёт + из + откуда.","Tartib: kim + идёт + из + qayerdan.","Order: who + идёт + из + from where.")};}
  const gk=pk(["urok","shkola","lekciya"]);const s=pk(gk==="lekciya"?UNI:["Алишер","Анна","Нодира","Мария"]);const g=N[gk][1];
  return {t:"order",q:INO,w:["После",g,s,"дома"],a:[`После ${g} ${s} дома`,`${s} дома после ${g}`,`${s} после ${g} дома`],end:".",why:Y("Порядок: После + когда + кто + где.","Tartib: После + qachon + kim + qayerda.","Order: После + when + who + where.")};};
 // --- вопрос и ответ
 B.qa=(i)=>{const k=i===undefined?pk([0,1,2,3,4]):i%5;
  if(k===0){const s=i===undefined?pk(PE):PE[hx(i,PE.length,6)];const c=N[CITY[s]];const m=mk(["из "+c[1],"без "+c[1],"после "+c[1]],"из "+c[1]);
   return {t:"choice",q:[INA,`Откуда ${s}?`],o:m.o,a:m.a,why:Y("«Откуда?» — из + слово.","«Откуда?» — из + soʻz.","«Откуда?» — из + a word.")};}
  if(k===1){const d=pk(["Чай","Кофе"]);const g=N[pk(["sahar","moloko"])][1];const m=mk(["без "+g,"после "+g,"около "+g],"без "+g);
   return {t:"choice",q:[INA,`Какой ${d.toLowerCase()}?`],o:m.o,a:m.a,why:Y("Какой чай? — без сахара: без + слово.","Qanday choy? — без сахара: без + soʻz.","What kind of tea? — без сахара: без + a word.")};}
  if(k===2){const T=pk(["Школа","Аптека","Магазин","Дом"]);const r=pk(["univ","park","magaz"].filter(z=>!(T==="Магазин"&&z==="magaz")));const g=N[r][1];const m=mk(["около "+g,"из "+g,"без "+g],"около "+g);
   return {t:"choice",q:[INA,`Где ${T.toLowerCase()}?`],o:m.o,a:m.a,why:Y("«Где?» — около + слово.","«Где?» — около + soʻz.","«Где?» — около + a word.")};}
  if(k===3){const s=pk(UNI);const g=N[pk(["lekciya","urok"])][1];const m=mk(["после "+g,"из "+g,"без "+g],"после "+g);
   return {t:"choice",q:[INA,`Когда ${s} дома?`],o:m.o,a:m.a,why:Y("«Когда?» — после + слово.","«Когда?» — после + soʻz.","«Когда?» — после + a word.")};}
  const T=pk(["подарок","книга","шарф"]);const g=N[pk(["drug","brat","sestra","mama"])][1];const m=mk([`Это ${T} для ${g}.`,`Это ${T} из ${g}.`,`Это ${T} после ${g}.`],`Это ${T} для ${g}.`);
  return {t:"choice",q:[INA,"Что это?"],o:m.o,a:m.a,why:Y("Подарок — для друга: для + слово.","Sovgʻa — doʻst uchun: для + soʻz.","A present is for a friend: для + a word.")};};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(94);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["pr","Какой предлог?","Qaysi predlog?","Which preposition?"],["gf","Форма после предлога","Predlogdan keyingi shakl","The form after the preposition"],["vf","Впиши форму","Shaklni yozing","Type the form"],["wh","Откуда? Куда? Где?","Откуда? Куда? Где? (qayerdan, qayerga, qayerda)","Откуда? Куда? Где? (from where, where to, where)"],["ok","Какое предложение верно?","Qaysi gap toʻgʻri?","Which sentence is correct?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0;while(k<n){let at=0,o,sg;do{o=fn(k+31*at);sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"")+(o.o?JSON.stringify(o.o):"");at++}while(seen.has(sg)&&at<200);if(seen.has(sg))break;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("pr",14,i=>BT_.pr(i*3+1));
 addN("gf",14,i=>BT_.gf(i*3+2));
 addN("vf",14,i=>BT_.vf(i*3+1));
 addN("wh",14,i=>BT_.wh(i));
 addN("ok",14,i=>BT_.ok(i*3+4));
 addN("ord",13,i=>BT_.ord([0,1,2,3][i%4]));
 addN("qa",14,i=>BT_.qa(i));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.pr(),()=>B.pr(),()=>B.pr(),()=>B.gf(),()=>B.gf(),()=>B.gf(),()=>B.vf(),()=>B.vf(),()=>B.wh(),()=>B.wh(),()=>B.ok(),()=>B.ok(),()=>B.ord(rnd([0,1])),()=>B.ord(rnd([2,3])),()=>B.qa(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Ахмад студент. Он из Самарканда. Его дом около университета. Он ходит в университет пешком. После лекции Ахмад в библиотеке. Он читает. Дома он пьёт чай без сахара. В субботу Ахмад был в магазине. Это магазин около парка. Там он смотрел книгу. Это подарок для друга. Вечером Ахмад был дома. Он слушал музыку.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 1, 0, 0, 1
 tf("Ахмад из Ташкента.",1,"В тексте: «Он из Самарканда».","Matnda: «Он из Самарканда».","In the text: «Он из Самарканда».");
 tf("Его дом около университета.",0,"В тексте: «Его дом около университета».","Matnda: «Его дом около университета».","In the text: «Его дом около университета».");
 tf("Он ездит в университет на автобусе.",1,"В тексте: «Он ходит в университет пешком».","Matnda: «Он ходит в университет пешком».","In the text: «Он ходит в университет пешком».");
 tf("Ахмад пьёт чай без сахара.",0,"В тексте: «Дома он пьёт чай без сахара».","Matnda: «Дома он пьёт чай без сахара».","In the text: «Дома он пьёт чай без сахара».");
 tf("Магазин около парка.",0,"В тексте: «Это магазин около парка».","Matnda: «Это магазин около парка».","In the text: «Это магазин около парка».");
 tf("Подарок для сестры.",1,"В тексте: «Это подарок для друга».","Matnda: «Это подарок для друга».","In the text: «Это подарок для друга».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Откуда Ахмад?",["Из Ташкента.","Из Самарканда.","Из Лондона."],1,"В тексте: «Он из Самарканда».","Matnda: «Он из Самарканда».","In the text: «Он из Самарканда».");
 c("Где его дом?",["Около школы.","Около парка.","Около университета."],2,"В тексте: «Его дом около университета».","Matnda: «Его дом около университета».","In the text: «Его дом около университета».");
 c("Где Ахмад после лекции?",["В библиотеке.","Дома.","В магазине."],0,"В тексте: «После лекции Ахмад в библиотеке».","Matnda: «После лекции Ахмад в библиотеке».","In the text: «После лекции Ахмад в библиотеке».");
 c("Какой чай пьёт Ахмад?",["Чай без молока.","Чай без сахара.","Чай для друга."],1,"В тексте: «чай без сахара».","Matnda: «чай без сахара».","In the text: «чай без сахара».");
 c("Где был Ахмад в субботу?",["В парке.","В библиотеке.","В магазине."],2,"В тексте: «В субботу Ахмад был в магазине».","Matnda: «В субботу Ахмад был в магазине».","In the text: «В субботу Ахмад был в магазине».");
 c("Где магазин?",["Около парка.","Около дома.","Около кафе."],0,"В тексте: «Это магазин около парка».","Matnda: «Это магазин около парка».","In the text: «Это магазин около парка».");
 c("Что Ахмад слушал вечером?",["Лекцию.","Футбол.","Музыку."],2,"В тексте: «Он слушал музыку».","Matnda: «Он слушал музыку».","In the text: «Он слушал музыку».");
 c("Что Ахмад смотрел в магазине?",["Книгу.","Фильм.","Картину."],0,"В тексте: «Там он смотрел книгу».","Matnda: «Там он смотрел книгу».","In the text: «Там он смотрел книгу».");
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
 debug:{bank,buildTRKI,resolve,N,FR,STRS}
};
});

/* Генераторы урока A1-7.2 «Дни недели»: тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Подлежащие — только местоимения (у героев свои привычки: канон урока); места «школа, работа, лекция, урок» берутся только к дням с понедельника по пятницу;
   варианты-ловушки — формы «где?» (в среде), а не падежи, которых ученик не знает.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const DAYS=["понедельник","вторник","среда","четверг","пятница","суббота","воскресенье"];
const ACC=["понедельник","вторник","среду","четверг","пятницу","субботу","воскресенье"];
const PRP=[null,null,"среде",null,"пятнице","субботе",null];      // ловушка «где?» — только у женского рода
const GEN=["m","m","f","m","f","f","n"];
const EACH={m:"Каждый",f:"Каждую",n:"Каждое"};
const wd=i=>DAYS[((i%7)+7)%7];
const inW=i=>(i===1?"во":"в");                                   // «в» или «во»
const inDay=i=>inW(i)+" "+ACC[i];
const FEM=[2,4,5];
const SUBJ=[["Я",0],["Ты",1],["Он",2],["Она",2],["Мы",3],["Вы",4],["Они",5]];   // только местоимения
const IDTI=["иду","идёшь","идёт","идём","идёте","идут"],HOD=["хожу","ходишь","ходит","ходим","ходите","ходят"];
const sj=s=>s[0]==="Я"?"я":s[0].toLowerCase();                    // местоимение в середине предложения
// места: [в/на, «куда?», группа]  w — рабочие и учебные (только пн–пт), f — свободные (любой день)
const PL=[["в","школу","w"],["на","работу","w"],["на","лекцию","w"],["на","урок","w"],
 ["в","парк","f"],["в","бассейн","f"],["в","библиотеку","f"],["в","театр","f"],["в","магазин","f"],["на","рынок","f"],["на","выставку","f"],["на","концерт","f"],["на","тренировку","f"]];
const placesFor=i=>PL.filter(p=>p[2]==="f"||i<=4);
const EVW=["лекция","урок","экзамен"],EVF=["футбол","концерт","выставка","экскурсия","тренировка","репетиция","встреча"];
const STRS=["неде'ля","понеде'льник","вто'рник","среда'","четве'рг","пя'тница","суббо'та","воскресе'нье","вчера'","ка'ждый","выходно'й","ра'бочий","расписа'ние","сре'ду","пя'тницу","суббо'ту"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insW=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
 const insD=I(CH+". Hafta kunini tanlang.",CH+". Choose the day.",CH+". Выберите день недели.");
 const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 const subj=()=>pk(SUBJ);
 const dayI=()=>pk([0,1,2,3,4,5,6]);
 // сегодня / завтра / вчера: четыре вида
 const szQ=(kind,i)=>{
  if(kind===0)return {t:`Сегодня ${wd(i)}. Завтра …`,a:wd(i+1),why:Y(`После «${wd(i)}» идёт «${wd(i+1)}».`,`«${wd(i)}» dan keyin «${wd(i+1)}» keladi (ertaga).`,`After «${wd(i)}» comes «${wd(i+1)}» (tomorrow).`)};
  if(kind===1)return {t:`Сегодня ${wd(i)}. Вчера …`,a:wd(i-1),why:Y(`Перед «${wd(i)}» был «${wd(i-1)}».`,`«${wd(i)}» dan oldin «${wd(i-1)}» (kecha).`,`Before «${wd(i)}» comes «${wd(i-1)}» (yesterday).`)};
  if(kind===2)return {t:`Завтра ${wd(i)}. Сегодня …`,a:wd(i-1),why:Y(`Завтра «${wd(i)}», значит сегодня «${wd(i-1)}».`,`Ertaga «${wd(i)}» boʻlsa, bugun «${wd(i-1)}».`,`If tomorrow is «${wd(i)}», today is «${wd(i-1)}».`)};
  return {t:`Вчера ${wd(i)}. Сегодня …`,a:wd(i+1),why:Y(`Вчера «${wd(i)}», значит сегодня «${wd(i+1)}».`,`Kecha «${wd(i)}» boʻlsa, bugun «${wd(i+1)}».`,`If yesterday was «${wd(i)}», today is «${wd(i+1)}».`)};
 };
 B.sz=(k0,i0)=>{const kind=k0!==undefined?k0:pk([0,1,2,3]);const i=i0!==undefined?i0:dayI();const d=szQ(kind,i);
  const wrong=sh(DAYS.filter(x=>x!==d.a)).slice(0,2);const m=mk([d.a,...wrong],d.a);
  return {t:"choice",q:[insD,d.t],o:m.o,a:m.a,ns:1,why:d.why}};
 // в или во
 B.vv=(i0)=>{const i=i0!==undefined?i0:pk([0,1,2,3,1,4,5,6,1]);const s=subj();const p=pk(placesFor(i));const m=mk(["В","Во"],cap(inW(i)));
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: «в» yoki «во».",CH+". Choose the word: «в» or «во».",CH+". Выберите слово: «в» или «во»."),`… ${ACC[i]} ${sj(s)} ${IDTI[s[1]]} ${p[0]} ${p[1]}.`],o:m.o,a:m.a,ns:1,
   why:i===1?Y("Перед «вторник» говорим «во»: во вторник.","«Вторник» dan oldin «во» deymiz: во вторник.","Before «вторник» we say «во»: во вторник.")
    :Y(`Перед «${DAYS[i]}» говорим «в»: ${inDay(i)}. «Во» — только перед «вторник».`,`«${DAYS[i]}» dan oldin «в» deymiz: ${inDay(i)}. «Во» — faqat «вторник» dan oldin.`,`Before «${DAYS[i]}» we say «в»: ${inDay(i)}. «Во» is only before «вторник».`)}};
 // форма дня после «в»: среда → среду
 B.ac=(i0)=>{const i=i0!==undefined?i0:pk(FEM);const s=subj();const p=pk(placesFor(i));const m=mk([DAYS[i],ACC[i],PRP[i]],ACC[i]);
  return {t:"choice",q:[insF,`В … ${sj(s)} ${IDTI[s[1]]} ${p[0]} ${p[1]}. (${DAYS[i]})`],o:m.o,a:m.a,ns:1,
   why:Y(`«в + когда?»: ${DAYS[i]} → ${ACC[i]} (-а → -у). «${PRP[i]}» — это «где?».`,`«в + когда?»: ${DAYS[i]} → ${ACC[i]} (-а → -у). «${PRP[i]}» — bu «где?» (qayerda).`,`«в + когда?»: ${DAYS[i]} → ${ACC[i]} (-а → -у). «${PRP[i]}» is the «где?» form.`)}};
 // каждый / каждую / каждое
 B.ky=(i0)=>{const x=i0!==undefined?i0:pk([0,1,2,3,4,5,6,7,8]);const s=subj();
  let word,g,pl;
  if(x<7){word=ACC[x];g=GEN[x];pl=pk(placesFor(x))}else if(x===7){word="день";g="m";pl=pk(PL.filter(p=>p[2]==="w"))}else{word="неделю";g="f";pl=pk(PL.filter(p=>p[2]==="f"))}
  const m=mk(["Каждый","Каждую","Каждое"],EACH[g]);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),`… ${word} ${sj(s)} ${HOD[s[1]]} ${pl[0]} ${pl[1]}.`],o:m.o,a:m.a,ns:1,
   why:g==="m"?Y(`«${word}» — мужской род: каждый ${word}.`,`«${word}» — erkak jinsi: каждый ${word}.`,`«${word}» is masculine: каждый ${word}.`)
    :g==="f"?Y(`«${word}» — женский род (-а → -у): каждую ${word}.`,`«${word}» — ayol jinsi (-а → -у): каждую ${word}.`,`«${word}» is feminine (-а → -у): каждую ${word}.`)
    :Y(`«${word}» — средний род: каждое ${word}.`,`«${word}» — oʻrta jins: каждое ${word}.`,`«${word}» is neuter: каждое ${word}.`)}};
 // расписание: когда?
 B.sc=()=>{const dd=sh([0,1,2,3,4,5,6]).slice(0,3);const evs=[];
  dd.forEach(i=>{const pool=i<=4?[...EVW,...EVF]:EVF;let e;for(let t=0;t<30;t++){e=pk(pool);if(!evs.includes(e))break}evs.push(e)});
  const j=pk([0,1,2]);const tbl=dd.map((i,k)=>`${DAYS[i]} — ${evs[k]}`).join("; ");const m=mk(dd.map(inDay),inDay(dd[j]));
  return {t:"choice",q:[I(CH+". Jadvalni oʻqing, javobni tanlang.",CH+". Read the timetable, choose the answer.",CH+". Прочитайте расписание, выберите ответ."),`${tbl}. Когда ${evs[j]}?`],o:m.o,a:m.a,ns:1,
   why:Y(`В расписании: ${DAYS[dd[j]]} — ${evs[j]}. «Когда?» → ${inDay(dd[j])}.`,`Jadvalda: ${DAYS[dd[j]]} — ${evs[j]}. «Когда?» → ${inDay(dd[j])}.`,`In the timetable: ${DAYS[dd[j]]} — ${evs[j]}. «Когда?» → ${inDay(dd[j])}.`)}};
 // ввод: день недели
 B.td=(k0,i0)=>{const kind=k0!==undefined?k0:pk([0,1,2,3]);const i=i0!==undefined?i0:dayI();const d=szQ(kind,i);
  return {t:"type",q:[I(VS+". Hafta kunini yozing.",VS+". Type the day of the week.",VS+". Впишите день недели."),d.t],a:[d.a],ns:1,why:d.why}};
 // ввод: форма дня после «в»
 B.tf=(i0)=>{const i=i0!==undefined?i0:pk([0,2,3,4,5,6,2,4,5]);const s=subj();const p=pk(placesFor(i));
  return {t:"type",q:[I(VS+". Kunni «в» dan keyin kerakli shaklda yozing.",VS+". Write the day in the right form after «в».",VS+". Впишите день в нужной форме после «в»."),`${cap(sj(s))==="Я"?"Я":cap(sj(s))} ${IDTI[s[1]]} ${p[0]} ${p[1]} в … (${DAYS[i]}).`],a:[ACC[i]],ns:1,
   why:FEM.includes(i)?Y(`${DAYS[i]} → ${ACC[i]} (-а → -у).`,`${DAYS[i]} → ${ACC[i]} (-а → -у).`,`${DAYS[i]} → ${ACC[i]} (-а → -у).`):Y(`«${DAYS[i]}» после «в» не меняется.`,`«${DAYS[i]}» «в» dan keyin oʻzgarmaydi.`,`«${DAYS[i]}» does not change after «в».`)}};
 // порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const i=pk([0,1,2,3,4,5,6]);const p=pk(placesFor(i));const sb=pk(SUBJ.filter(x=>x[0]==="Я"||x[0]==="Мы"));const v=IDTI[sb[1]];
   const first=cap(inW(i));
   return {t:"order",q:ordQ,w:[first,ACC[i],sj(sb),v,p[0],p[1]],a:[`${first} ${ACC[i]} ${sj(sb)} ${v} ${p[0]} ${p[1]}`,`${first} ${ACC[i]} ${sj(sb)} ${p[0]} ${p[1]} ${v}`],end:".",
    why:Y("Порядок: когда — кто — глагол — куда (можно и «В субботу я в парк иду»).","Tartib: qachon — kim — feʼl — qayerga («В субботу я в парк иду» ham boʻladi).","Order: when — who — verb — where to («В субботу я в парк иду» is also possible).")}}
  if(k===1){const x=pk([0,1,2,3,4,5,6]);const p=pk(placesFor(x));const sb=pk(SUBJ.filter(y=>y[0]==="Я"||y[0]==="Мы"));const v=HOD[sb[1]];const f=EACH[GEN[x]];
   return {t:"order",q:ordQ,w:[f,ACC[x],sj(sb),v,p[0],p[1]],a:[`${f} ${ACC[x]} ${sj(sb)} ${v} ${p[0]} ${p[1]}`,`${f} ${ACC[x]} ${sj(sb)} ${p[0]} ${p[1]} ${v}`],end:".",
    why:Y("Порядок: когда — кто — глагол — куда.","Tartib: qachon — kim — feʼl — qayerga.","Order: when — who — verb — where to.")}}
  if(k===2)return {t:"order",q:ordQ,w:["Какой","сегодня","день"],a:["Какой сегодня день","Какой день сегодня"],end:"?",why:Y("Вопрос: «Какой сегодня день?» (можно и «Какой день сегодня?»).","Savol: «Какой сегодня день?» («Какой день сегодня?» ham boʻladi).","A question: «Какой сегодня день?» («Какой день сегодня?» is also possible).")};
  const i=pk([0,1,2,3,4,5,6]);const w=i===1?["Во","вторник","мы","дома"]:["В",ACC[i],"мы","дома"];
  return {t:"order",q:ordQ,w,a:[`${w[0]} ${w[1]} мы дома`],end:".",why:Y("Порядок: когда — кто — где.","Tartib: qachon — kim — qayerda.","Order: when — who — where.")}};
 // ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(72);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["sz","Сегодня, завтра, вчера","Сегодня, завтра, вчера","Сегодня, завтра, вчера"],["vv","В или ВО?","В yoki ВО?","В or ВО?"],["ac","В + день: форма","В + kun: shakl","В + day: the form"],["ky","Каждый, каждую, каждое","Каждый, каждую, каждое","Каждый, каждую, каждое"],["sc","Расписание: когда?","Jadval: qachon?","Timetable: when?"],["td","Впиши день","Kunni yozing","Type the day"],["tf","Впиши форму дня","Kun shaklini yozing","Type the form of the day"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("sz",14,i=>BT_.sz(i%4));
 addN("vv",14,i=>BT_.vv(i%2?1:undefined));
 addN("ac",14,i=>BT_.ac());
 addN("ky",14,i=>BT_.ky());
 addN("sc",12,i=>BT_.sc());
 addN("td",14,i=>BT_.td(i%4));
 addN("tf",12,i=>BT_.tf());
 addN("ord",12,i=>BT_.ord(i===5?2:[0,1,3][i%3]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.sz(0),()=>B.sz(1),()=>B.sz(2),()=>B.sz(3),()=>B.vv(1),()=>B.vv(),()=>B.ac(),()=>B.ac(),()=>B.ky(),()=>B.ky(),()=>B.sc(),()=>B.sc(),()=>B.td(),()=>B.tf(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Нодира живёт в Самарканде. Она студентка. Каждый понедельник она ходит на лекцию. Каждую среду она ходит в бассейн. Во вторник она идёт в библиотеку. В четверг она идёт на выставку. В пятницу она идёт в театр. В субботу она идёт в парк. Воскресенье — выходной. Нодира дома. Сегодня среда, и Нодира идёт в бассейн.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 const W=(r,u,e)=>Y(r,u,e);
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Нодира студентка.",0,W("В тексте: «Она студентка».","Matnda: «Она студентка».","In the text: «Она студентка»."));
 tf("Нодира живёт в Ташкенте.",1,W("В тексте: «Нодира живёт в Самарканде».","Matnda: «Нодира живёт в Самарканде».","In the text: «Нодира живёт в Самарканде»."));
 tf("В четверг Нодира идёт в парк.",1,W("В тексте: «В четверг она идёт на выставку».","Matnda: «В четверг она идёт на выставку».","In the text: «В четверг она идёт на выставку»."));
 tf("Во вторник Нодира идёт в библиотеку.",0,W("В тексте: «Во вторник она идёт в библиотеку».","Matnda: «Во вторник она идёт в библиотеку».","In the text: «Во вторник она идёт в библиотеку»."));
 tf("Сегодня пятница.",1,W("В тексте: «Сегодня среда».","Matnda: «Сегодня среда».","In the text: «Сегодня среда»."));
 tf("Воскресенье — выходной.",0,W("В тексте: «Воскресенье — выходной».","Matnda: «Воскресенье — выходной».","In the text: «Воскресенье — выходной»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 c(["Где живёт Нодира?"],["В Ташкенте.","В Самарканде.","В Лондоне."],1,W("В тексте: «Нодира живёт в Самарканде».","Matnda: «Нодира живёт в Самарканде».","In the text: «Нодира живёт в Самарканде»."));
 c(["Кто Нодира?"],["Студентка.","Учительница.","Врач."],0,W("В тексте: «Она студентка».","Matnda: «Она студентка».","In the text: «Она студентка»."));
 c(["Когда Нодира ходит на лекцию?"],["Каждую субботу.","Каждый понедельник.","Каждое воскресенье."],1,W("В тексте: «Каждый понедельник она ходит на лекцию».","Matnda: «Каждый понедельник она ходит на лекцию».","In the text: «Каждый понедельник она ходит на лекцию»."));
 c(["Куда Нодира идёт в четверг?"],["В парк.","На выставку.","В театр."],1,W("В тексте: «В четверг она идёт на выставку».","Matnda: «В четверг она идёт на выставку».","In the text: «В четверг она идёт на выставку»."));
 c(["Куда Нодира идёт в пятницу?"],["В театр.","В библиотеку.","В бассейн."],0,W("В тексте: «В пятницу она идёт в театр».","Matnda: «В пятницу она идёт в театр».","In the text: «В пятницу она идёт в театр»."));
 c(["Куда Нодира идёт в субботу?"],["В бассейн.","В театр.","В парк."],2,W("В тексте: «В субботу она идёт в парк».","Matnda: «В субботу она идёт в парк».","In the text: «В субботу она идёт в парк»."));
 c(["Какой день — выходной?"],["Суббота.","Воскресенье.","Пятница."],1,W("В тексте: «Воскресенье — выходной».","Matnda: «Воскресенье — выходной».","In the text: «Воскресенье — выходной»."));
 c(["Какой сегодня день?"],["Вторник.","Четверг.","Среда."],2,W("В тексте: «Сегодня среда».","Matnda: «Сегодня среда».","In the text: «Сегодня среда»."));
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
 debug:{bank,buildTRKI,resolve,STRS,DAYS,ACC}
};
});

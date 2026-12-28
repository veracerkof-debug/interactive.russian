/* Генераторы урока A1-7.5 (итог модуля A1-7 «Время»): тренажёр (11 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих (словарь урока — повторение слов 7.1–7.4).
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — формы, которые ученик уже видел (именительный и «где?»-форма), либо явно неверный род («пятая мая»); родительный, дательный, творительный как неверные варианты не берутся.
   События (лекция, экзамен, тренировка, встреча, урок, занятие, концерт, выставка) подходят к любому дню и часу; «Навруз» — только с мартом.
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const EV=["лекция","экзамен","тренировка","встреча","урок","занятие","концерт","выставка"];
// день: [им. п., после «в» (куда?/когда?), «где?»-форма (неверный вариант), каждый/каждую/каждое, в/во]
const DAYS=[["понедельник","понедельник","понедельнике","каждый","в"],["вторник","вторник","вторнике","каждый","во"],["среда","среду","среде","каждую","в"],["четверг","четверг","четверге","каждый","в"],["пятница","пятницу","пятнице","каждую","в"],["суббота","субботу","субботе","каждую","в"],["воскресенье","воскресенье","воскресенье","каждое","в"]];
const FEM=DAYS.filter(d=>d[1]!==d[0]);
const NUMW={1:"один",2:"два",3:"три",4:"четыре",5:"пять",6:"шесть",7:"семь",8:"восемь",9:"девять",10:"десять",11:"одиннадцать",12:"двенадцать"};
const hf=n=>n===1?"час":n<=4?"часа":"часов";
const mf=n=>{const a=n%10,b=n%100;return (a===1&&b!==11)?"минута":(a>=2&&a<=4&&(b<10||b>=20))?"минуты":"минут"};
const MINS=[1,2,3,4,5,10,11,14,15,20,21,22,23,25,30,31,40,45,50];
// месяц: [им. п., «когда?» (в …е), родит. в дате]
const MON=[["март","марте","марта"],["май","мае","мая"],["сентябрь","сентябре","сентября"]];
// число: [цифра, им. (какое число?), «когда?», неверный род им., неверный род «когда?»]
const ORD=[[1,"первое","первого","первая","первый"],[5,"пятое","пятого","пятая","пятый"],[8,"восьмое","восьмого","восьмая","восьмой"],[21,"двадцать первое","двадцать первого","двадцать первая","двадцать первый"]];
const MEAL=[["завтракать","утром"],["обедать","днём"],["ужинать","вечером"]];
const MV={"завтракать":["завтракаю","завтракаешь","завтракает","завтракаем","завтракаете","завтракают"],"обедать":["обедаю","обедаешь","обедает","обедаем","обедаете","обедают"],"ужинать":["ужинаю","ужинаешь","ужинает","ужинаем","ужинаете","ужинают"]};
const SUBJ=[["Я",0],["Ты",1],["Он",2],["Она",2],["Мы",3],["Вы",4],["Они",5]];
const ACT=["читаю","гуляю в парке","иду на лекцию","иду в парк","отдыхаю дома","иду на тренировку","рисую","танцую"];
const STRS=["кото'рый","часо'в","часа'","мину'та","мину'ты","понеде'льник","вто'рник","среда'","четве'рг","пя'тница","суббо'та","воскресе'нье","число'","сентя'брь","Навру'з","пя'тое","восьмо'е","пе'рвое","ма'рта","ма'я"];
const whyH=n=>Y(`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`,`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`,`${n} → ${hf(n)} (1 → час; 2–4 → часа; 5–12 → часов).`);
const whyM=n=>Y(`${n} → ${mf(n)} (последняя цифра: 1 → минута; 2–4 → минуты; 5–9 и 0 → минут; 11–14 → минут).`,`${n} → ${mf(n)} (oxirgi raqam: 1 → минута; 2–4 → минуты; 5–9 va 0 → минут; 11–14 → минут).`,`${n} → ${mf(n)} (the last digit: 1 → минута; 2–4 → минуты; 5–9 and 0 → минут; 11–14 → минут).`);
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 const insW=I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово.");
 const pick=(arr,i)=>i===undefined?pk(arr):arr[i%arr.length];
 // --- час / минута: выбор формы (kind "h" — часы, "m" — минуты)
 B.ch=(kind,n0)=>{const k=kind||pk(["h","m"]);
  if(k==="h"){const n=n0||pk([1,2,3,4,5,6,7,8,9,10,11,12]);const fr=pk([`Сейчас ${n} … .`,`${cap(pk(EV))} в ${n} … .`]);const r=hf(n);const m=mk(["час","часа","часов"],r);
   return {t:"choice",q:[insF,fr],o:m.o,a:m.a,ns:1,why:whyH(n)}}
  const h=pk([2,3,4,5,6,7,8,9,10,11,12]);const n=n0||pk(MINS);const m=mk(["минута","минуты","минут"],mf(n));
  return {t:"choice",q:[insF,`Сейчас ${h} ${hf(h)} ${n} … .`],o:m.o,a:m.a,ns:1,why:whyM(n)}};
 // --- в + день недели: форма (женские дни) или «в / во»
 B.vd=(kind,i)=>{const k=kind||pk(["f","v"]);
  if(k==="f"){const d=pick(FEM,i);const ev=i===undefined?pk(EV):EV[(i*3+1)%EV.length];const m=mk([d[1],d[0],d[2]],d[1]);
   return {t:"choice",q:[insF,`${cap(ev)} в … (${d[0]}).`],o:m.o,a:m.a,ns:1,why:Y(`в + ${d[0]}: -а → -у: в ${d[1]} (как «в школу»).`,`в + ${d[0]}: -а → -у: в ${d[1]} («в школу» kabi).`,`в + ${d[0]}: -а → -у: в ${d[1]} (like «в школу»).`)}}
  const d=pick(DAYS,i);const ev=i===undefined?pk(EV):EV[(i*3+2)%EV.length];const m=mk(["в","во"],d[4]);
  return {t:"choice",q:[I(CH+". Soʻzni tanlang: «в» yoki «во».",CH+". Choose the word: «в» or «во».",CH+". Выберите слово: «в» или «во»."),`${cap(ev)} … ${d[1]}.`],o:m.o,a:m.a,ns:1,
   why:d[4]==="во"?Y("Перед «вт-» пишем «во»: во вторник.","«вт-» oldidan «во» yoziladi: во вторник.","Before «вт-» we write «во»: во вторник."):Y(`в ${d[1]} («во» — только во вторник).`,`в ${d[1]} («во» — faqat во вторник).`,`в ${d[1]} («во» is only for во вторник).`)}};
 // --- каждый / каждую / каждое
 B.kd=(i)=>{const d=i===undefined?pk(DAYS):DAYS[i%7];const act=i===undefined?pk(ACT):ACT[(i*2+Math.floor(i/7))%ACT.length];const m=mk(["каждый","каждую","каждое"],d[3]);
  return {t:"choice",q:[insW,`Я ${act} … ${d[1]}.`],o:m.o,a:m.a,ns:1,why:Y(`${d[3]} ${d[1]}: понедельник, вторник, четверг — каждый; среда, пятница, суббота — каждую; воскресенье — каждое.`,`${d[3]} ${d[1]}: понедельник, вторник, четверг — каждый; среда, пятница, суббота — каждую; воскресенье — каждое.`,`${d[3]} ${d[1]}: понедельник, вторник, четверг — каждый; среда, пятница, суббота — каждую; воскресенье — каждое.`)}};
 // --- следующий и предыдущий день
 B.sl=(i)=>{const j=i===undefined?pk([0,1,2,3,4,5,6,7,8,9,10,11,12,13]):i%14;const d=j%7;const back=j>=7;const ans=DAYS[back?(d+6)%7:(d+1)%7][0];
  const others=sh(DAYS.map(x=>x[0]).filter(x=>x!==ans)).slice(0,2);const m=mk([ans,...others],ans);
  return {t:"choice",q:[insW,back?`Завтра ${DAYS[d][0]}. Сегодня … .`:`Сегодня ${DAYS[d][0]}. Завтра … .`],o:m.o,a:m.a,ns:1,
   why:back?Y(`Завтра ${DAYS[d][0]} — значит, сегодня ${ans}.`,`Ertaga ${DAYS[d][0]} — demak, bugun ${ans}.`,`Tomorrow is ${DAYS[d][0]}, so today is ${ans}.`):Y(`После ${DAYS[d][0]} — ${ans}.`,`${DAYS[d][0]} dan keyin — ${ans}.`,`After ${DAYS[d][0]} comes ${ans}.`)}};
 // --- число: «Какое число?» (kind 0) и «Когда?» (kind 1)
 B.dt=(kind,i)=>{const k=kind!==undefined?kind:pk([0,1]);const o=i===undefined?pk(ORD):ORD[i%4];const mo=i===undefined?pk(MON):MON[Math.floor(i/4)%3];
  const insD=I(CH+". Sanani tanlang.",CH+". Choose the date.",CH+". Выберите дату.");
  if(k===0){const m=mk([`${o[1]} ${mo[2]}`,`${o[3]} ${mo[2]}`,`${o[4]} ${mo[2]}`],`${o[1]} ${mo[2]}`);
   return {t:"choice",q:[insD,`Какое сегодня число? — Сегодня ${o[0]} ${mo[2]}.`],o:m.o,a:m.a,ns:1,why:Y(`«Какое число?» — ${o[1]} ${mo[2]} (число — среднего рода: -ое).`,`«Какое число?» — ${o[1]} ${mo[2]} (-ое bilan tugaydi).`,`«Какое число?» — ${o[1]} ${mo[2]} (the date ends in -ое).`)}}
  const ev=i===undefined?pk(EV):EV[(i*3+1)%EV.length];const m=mk([`${o[2]} ${mo[2]}`,`${o[3]} ${mo[2]}`,`${o[4]} ${mo[2]}`],`${o[2]} ${mo[2]}`);
  return {t:"choice",q:[insD,`Когда ${ev}? — ${cap(ev)} ${o[0]} ${mo[2]}.`],o:m.o,a:m.a,ns:1,why:Y(`«Когда?» — ${o[2]} ${mo[2]} (-ого).`,`«Когда?» — ${o[2]} ${mo[2]} (-ого bilan tugaydi).`,`«Когда?» — ${o[2]} ${mo[2]} (the end is -ого).`)}};
 // --- месяц: «в марте»
 B.mo=(i)=>{const pool=[];EV.forEach(e=>MON.forEach(mo=>pool.push([cap(e),mo])));["Навруз"].forEach(e=>pool.push([e,MON[0]]));
  const x=i===undefined?pk(pool):pool[i%pool.length];const mo=x[1];const m=mk([mo[1],mo[0],mo[2]],mo[1]);
  return {t:"choice",q:[insF,`${x[0]} в … (${mo[0]}).`],o:m.o,a:m.a,ns:1,why:Y(`в + ${mo[0]} → в ${mo[1]} (как «в школе»). «${mo[2]}» — это для даты: «5 ${mo[2]}».`,`в + ${mo[0]} → в ${mo[1]} («в школе» kabi). «${mo[2]}» — sana uchun: «5 ${mo[2]}».`,`в + ${mo[0]} → в ${mo[1]} (like «в школе»). «${mo[2]}» is for a date: «5 ${mo[2]}».`)}};
 // --- утром, днём, вечером
 B.tp=(i)=>{const me=i===undefined?pk(MEAL):MEAL[i%3];const s=i===undefined?pk(SUBJ):SUBJ[Math.floor(i/3)%SUBJ.length];const m=mk(["утром","днём","вечером"],me[1]);
  return {t:"choice",q:[insW,`${s[0]} ${MV[me[0]][s[1]]} … .`],o:m.o,a:m.a,ns:1,why:Y(`Завтрак — утром; обед — днём; ужин — вечером: ${me[0]} → ${me[1]}.`,`Завтрак — утром; обед — днём; ужин — вечером: ${me[0]} → ${me[1]}.`,`Завтрак — утром; обед — днём; ужин — вечером: ${me[0]} → ${me[1]}.`)}};
 // --- впиши форму (ввод)
 B.vf=(kind,i)=>{const k=kind||pk(["h","m","d"]);
  if(k==="h"){const n=pk([1,2,3,4,5,6,7,8,9,10,11,12]);
   return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`Сейчас ${n} … (час).`],a:[hf(n)],ns:1,why:whyH(n)}}
  if(k==="m"){const h=pk([2,3,4,5,6,7,8,9,10,11,12]);const n=pk(MINS);
   return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`Сейчас ${h} ${hf(h)} ${n} … (минута).`],a:[mf(n)],ns:1,why:whyM(n)}}
  const d=pick(FEM,i);const ev=i===undefined?pk(EV):EV[(i*3+1)%EV.length];
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`${cap(ev)} в … (${d[0]}).`],a:[d[1]],ns:1,why:Y(`в + ${d[0]}: -а → -у: в ${d[1]}.`,`в + ${d[0]}: -а → -у: в ${d[1]}.`,`в + ${d[0]}: -а → -у: в ${d[1]}.`)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(k0,v)=>{const k=k0!==undefined?k0:pk([0,1,2,3,4,5]);
  if(k===0){const n=pk([2,3,4,5,6,7,8,9,10,11,12]);
   return {t:"order",q:ordQ,w:["Сейчас",NUMW[n],hf(n)],a:[`Сейчас ${NUMW[n]} ${hf(n)}`],end:".",why:Y("Порядок: Сейчас + число + час (часа, часов).","Tartib: Сейчас + son + час (часа, часов).","Order: Сейчас + number + час (часа, часов).")}}
  if(k===1){const n=pk([2,3,4,5,6,7,8,9,10,11,12]);const e=pk(EV);
   return {t:"order",q:ordQ,w:[cap(e),"в",NUMW[n],hf(n)],a:[`${cap(e)} в ${NUMW[n]} ${hf(n)}`,`В ${NUMW[n]} ${hf(n)} ${e}`],end:".",why:Y("Порядок: что — в — число — часа/часов (можно и «В три часа урок»).","Tartib: nima — в — son — часа/часов («В три часа урок» ham boʻladi).","Order: what — в — number — часа/часов («В три часа урок» is also possible).")}}
  if(k===2)return {t:"order",q:ordQ,w:["Какой","сегодня","день"],a:["Какой сегодня день","Сегодня какой день"],end:"?",why:Y("Вопрос: «Какой сегодня день?».","Savol: «Какой сегодня день?».","A question: «Какой сегодня день?».")};
  if(k===3)return {t:"order",q:ordQ,w:["Какое","сегодня","число"],a:["Какое сегодня число","Сегодня какое число"],end:"?",why:Y("Вопрос: «Какое сегодня число?».","Savol: «Какое сегодня число?».","A question: «Какое сегодня число?».")};
  if(k===4){const d=pk(DAYS);const e=pk(EV);
   return {t:"order",q:ordQ,w:[cap(e),d[4],d[1]],a:[`${cap(e)} ${d[4]} ${d[1]}`,`${cap(d[4])} ${d[1]} ${e}`],end:".",why:Y(`Порядок: что — ${d[4]} — день (можно и «${cap(d[4])} ${d[1]} ${e}»).`,`Tartib: nima — ${d[4]} — kun («${cap(d[4])} ${d[1]} ${e}» ham boʻladi).`,`Order: what — ${d[4]} — day («${cap(d[4])} ${d[1]} ${e}» is also possible).`)}}
  const o=pk(ORD);const mo=pk(MON);
  return {t:"order",q:ordQ,w:["Сегодня",o[1].split(" ")[0]==="двадцать"?"двадцать":o[1],...(o[1].split(" ")[0]==="двадцать"?["первое"]:[]),mo[2]],a:[`Сегодня ${o[1]} ${mo[2]}`],end:".",why:Y("Порядок: Сегодня + число (-ое) + месяц (мая, марта …).","Tartib: Сегодня + sana (-ое) + oy (мая, марта …).","Order: Сегодня + date (-ое) + month (мая, марта …).")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(75);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["ch","Час и минута","Soat va daqiqa","Hour and minute"],["vd","В + день недели","В + hafta kuni","В + the day of the week"],["kd","Каждый, каждую, каждое","Каждый, каждую, каждое","Каждый, каждую, каждое"],["sl","Какой день?","Qaysi kun?","Which day?"],["dt","Какое число?","Какое число? (sana)","Какое число? (the date)"],["mo","В марте, в мае","В марте, в мае","В марте, в мае"],["tp","Утром, днём, вечером","Утром, днём, вечером","Утром, днём, вечером"],["vf","Впиши форму","Shaklni yozing","Type the form"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+JSON.stringify(o.q)+(o.a&&o.a.length?o.a:"");if(seen.has(sg)){if(tries>2000)break;continue}seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 const hs=shT([1,2,3,4,5,6,7,8,9,10,11,12]);
 addN("ch",14,i=>i<8?BT_.ch("h",hs[i]):BT_.ch("m",shT(MINS)[0]));
 addN("vd",14,i=>i<6?BT_.vd("f",i):BT_.vd("v",i-6));
 addN("kd",14,i=>BT_.kd(i));
 addN("sl",14,i=>BT_.sl(i));
 addN("dt",14,i=>BT_.dt(i<7?0:1,i));
 addN("mo",14,i=>BT_.mo(i*3+1));
 addN("tp",14,i=>BT_.tp(i));
 addN("vf",14,i=>BT_.vf(["h","d","m"][i%3],i));
 addN("ord",13,i=>BT_.ord([0,1,4,2,5,1,4,3,5,0,1,4,5][i%13]));
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 [()=>B.ch("h"),()=>B.ch("h"),()=>B.ch("m"),()=>B.vd("f"),()=>B.vd("v"),()=>B.kd(),()=>B.sl(),()=>B.dt(0),()=>B.dt(1),()=>B.mo(),()=>B.tp(),()=>B.vf("h"),()=>B.vf("d"),()=>B.ord(rnd([0,1,2,3])),()=>B.ord(rnd([4,5])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Мария живёт в Ташкенте. Она студентка. Университет близко. Мария ходит в университет пешком. Утром она завтракает в восемь часов. Лекция в девять часов. Днём Мария обедает в час. Вечером она читает в библиотеке. В пятницу экзамен. В субботу Мария отдыхает. Сегодня первое сентября. Это праздник!";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Мария живёт в Ташкенте.",0,Y("В тексте: «Мария живёт в Ташкенте».","Matnda: «Мария живёт в Ташкенте».","In the text: «Мария живёт в Ташкенте»."));
 tf("Университет далеко.",1,Y("В тексте: «Университет близко».","Matnda: «Университет близко».","In the text: «Университет близко»."));
 tf("Мария завтракает в семь часов.",1,Y("В тексте: «Утром она завтракает в восемь часов».","Matnda: «Утром она завтракает в восемь часов».","In the text: «Утром она завтракает в восемь часов»."));
 tf("Лекция в девять часов.",0,Y("В тексте: «Лекция в девять часов».","Matnda: «Лекция в девять часов».","In the text: «Лекция в девять часов»."));
 tf("Экзамен в субботу.",1,Y("В тексте: «В пятницу экзамен».","Matnda: «В пятницу экзамен».","In the text: «В пятницу экзамен»."));
 tf("Сегодня первое сентября.",0,Y("В тексте: «Сегодня первое сентября».","Matnda: «Сегодня первое сентября».","In the text: «Сегодня первое сентября»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где живёт Мария?"],["В Самарканде.","В Ташкенте.","В Лондоне."],1,W("В тексте: «Мария живёт в Ташкенте».","Matnda: «Мария живёт в Ташкенте».","In the text: «Мария живёт в Ташкенте»."));
 c(["Как Мария ходит в университет?"],["Пешком.","На метро.","На автобусе."],0,W("В тексте: «ходит в университет пешком».","Matnda: «ходит в университет пешком».","In the text: «ходит в университет пешком»."));
 c(["Когда Мария завтракает?"],["В семь часов.","В девять часов.","В восемь часов."],2,W("В тексте: «завтракает в восемь часов».","Matnda: «завтракает в восемь часов».","In the text: «завтракает в восемь часов»."));
 c(["Когда лекция?"],["В десять часов.","В девять часов.","В восемь часов."],1,W("В тексте: «Лекция в девять часов».","Matnda: «Лекция в девять часов».","In the text: «Лекция в девять часов»."));
 c(["Когда Мария обедает?"],["В два часа.","В три часа.","В час."],2,W("В тексте: «Днём Мария обедает в час».","Matnda: «Днём Мария обедает в час».","In the text: «Днём Мария обедает в час»."));
 c(["Где Мария читает вечером?"],["Дома.","В библиотеке.","В парке."],1,W("В тексте: «Вечером она читает в библиотеке».","Matnda: «Вечером она читает в библиотеке».","In the text: «Вечером она читает в библиотеке»."));
 c(["Когда экзамен?"],["В четверг.","В субботу.","В пятницу."],2,W("В тексте: «В пятницу экзамен».","Matnda: «В пятницу экзамен».","In the text: «В пятницу экзамен»."));
 c(["Какое сегодня число?"],["Двадцать первое марта.","Первое сентября.","Пятое мая."],1,W("В тексте: «Сегодня первое сентября».","Matnda: «Сегодня первое сентября».","In the text: «Сегодня первое сентября»."));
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
 debug:{bank,buildTRKI,resolve,EV,DAYS,ORD,MON,STRS}
};
});

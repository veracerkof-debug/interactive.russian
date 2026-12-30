/* Генераторы урока A2-7.3 «Кем работать? Кем быть?» (модуль A2-7 «С кем? Чем?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих уроков.
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — настоящие формы того же слова (именительный, родительный = винительный, дательный), а не неслова. Именительный («кто?») после «был / будет» в варианты не берётся: после «работать» и «стать» именительный — ошибка, поэтому «работает», «работал», «хочет стать», «стал» дают задания на ввод и на выбор «кто? / кем?».
   Не берутся: множественное число, «с + творительный» (совместность), «чем?» (инструмент), предлоги места; изолированные вопросы на ударение — только однозначные слова без имён.
   Сцены — по базе героев: Лариса (врач), Сергей (инженер), Кейт (учительница), Рустам (учитель), Нодира (студентка, будущая учительница), Дедушка Абдулла (раньше садовод); остальные подлежащие — безымянные: он, она, мой брат, моя сестра, мой друг, моя подруга. Новых подробностей биографий нет.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). Знаки ударения в русских текстах ставит словарь stress.extra (одно ударение на слово). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"\u0301");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INKY=IN("Выберите вопрос к слову в «…».","Soʻzga savolni tanlang («…» ichida).","Choose the question for the word in «…».");
const INFM=IN("Выберите форму «кем?».","«Кем?» shaklini tanlang.","Choose the form «кем?».");
const INSN=IN("Выберите слово.","Soʻzni tanlang.","Choose the word.");
const INV=IN("Вставьте слово в нужной форме. В скобках — слово «кто?».","Soʻzni kerakli shaklda yozing. Qavsda — «кто?» soʻzi.","Type the word in the right form. In brackets — the «кто?» word.");
const INK2=IN("Кому? или кем? Выберите вопрос к слову в «…».","Кому? yoki кем? «…» ichidagi soʻzga savolni tanlang.","Кому? or кем? Choose the question for the word in «…».");
const INPN=IN("Выберите слово: «кто?» или «кем?».","Soʻzni tanlang: «кто?» yoki «кем?».","Choose the word: «кто?» or «кем?».");
const INO=IN("Составьте предложение.","Soʻzlardan gap tuzing. Bir nechta tartib toʻgʻri; asosiylari qabul qilinadi.","Make a sentence. Several orders are right; the main ones are accepted.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// профессии: n — «кто?», i — «кем?», a — «кого?» (у мужчин = родительный), d — «кому?», g — кто может быть подлежащим (b — и мужчина, и женщина, m — мужчина, f — женщина), w — можно «работать» (1), r — как меняется
const PR=[
 {n:"врач",i:"врачом",a:"врача",d:"врачу",g:"b",w:1,r:"+ -ом"},
 {n:"инженер",i:"инженером",a:"инженера",d:"инженеру",g:"b",w:1,r:"+ -ом"},
 {n:"водитель",i:"водителем",a:"водителя",d:"водителю",g:"b",w:1,r:"-ь → -ем"},
 {n:"повар",i:"поваром",a:"повара",d:"повару",g:"b",w:1,r:"+ -ом"},
 {n:"продавец",i:"продавцом",a:"продавца",d:"продавцу",g:"m",w:1,r:"+ -ом"},
 {n:"официант",i:"официантом",a:"официанта",d:"официанту",g:"m",w:1,r:"+ -ом"},
 {n:"гид",i:"гидом",a:"гида",d:"гиду",g:"b",w:1,r:"+ -ом"},
 {n:"учитель",i:"учителем",a:"учителя",d:"учителю",g:"m",w:1,r:"-ь → -ем"},
 {n:"садовод",i:"садоводом",a:"садовода",d:"садоводу",g:"m",w:1,r:"+ -ом"},
 {n:"студент",i:"студентом",a:"студента",d:"студенту",g:"m",w:0,r:"+ -ом"},
 {n:"медсестра",i:"медсестрой",a:"медсестру",d:"медсестре",g:"f",w:1,r:"-а → -ой"},
 {n:"учительница",i:"учительницей",a:"учительницу",d:"учительнице",g:"f",w:1,r:"-а → -ей"},
 {n:"студентка",i:"студенткой",a:"студентку",d:"студентке",g:"f",w:0,r:"-а → -ой"}
];
const byN=n=>PR.find(x=>x.n===n);
// подлежащие: p — лицо (1, 2), g — род (m, f); «я» и «ты» — только без прошедшего времени
const SB=[
 {s:"Я",p:1},{s:"Ты",p:2},
 {s:"Он",g:"m"},{s:"Она",g:"f"},
 {s:"Мой брат",g:"m"},{s:"Моя сестра",g:"f"},{s:"Мой друг",g:"m"},{s:"Моя подруга",g:"f"}
];
// герои — только то, что есть в базе: профессия сейчас, раньше или потом
const HERO={
 W:[{s:"Лариса",g:"f",pr:"врач"},{s:"Сергей",g:"m",pr:"инженер"},{s:"Кейт",g:"f",pr:"учительница"},{s:"Рустам",g:"m",pr:"учитель"}],
 PW:[{s:"Дедушка Абдулла",g:"m",pr:"садовод"}],
 PB:[{s:"Дедушка Абдулла",g:"m",pr:"садовод"}],
 FB:[{s:"Нодира",g:"f",pr:"учительница"}],
 T:[{s:"Нодира",g:"f",pr:"учительница"}],
 B:[]
};
// «кто?» — именительный: герои и их занятия сейчас
const NOMH=[{s:"Нодира",n:"студентка"},{s:"Ахмад",n:"студент"},{s:"Лариса",n:"врач"},{s:"Сергей",n:"инженер"},{s:"Кейт",n:"учительница"}];
const NAMES=new Set(["Лариса","Сергей","Кейт","Рустам","Нодира","Ахмад","Абдулла"]);
const low=s=>NAMES.has(s)?s:s.indexOf("Дедушка")===0?"дедушка Абдулла":s.charAt(0).toLowerCase()+s.slice(1);
const INF={W:"работать",PW:"работать",PB:"быть",FB:"быть",T:"стать",B:"стать"};
const okG=(s,pr)=>s.p?pr.g==="b":(pr.g==="b"||pr.g===s.g);
// предложение: kind — W (работает), PW (раньше работал), PB (раньше был), FB (потом будет), T (хочет стать/быть), B (стал)
function sent(pk,o){
 o=o||{};const kinds=o.kinds||["W","W","W","PW","PB","FB","T","B"];
 for(let t=0;t<400;t++){
  const k=pk(kinds);let s,pr;
  const hero=HERO[k];
  if(hero.length&&pk([0,1,2])===0){const h=pk(hero);s=h;pr=byN(h.pr)}
  else{
   const past=k==="PW"||k==="PB"||k==="B";
   s=pk(past?SB.filter(x=>!x.p):SB);
   const pool=PR.filter(x=>okG(s,x)&&((k==="W"||k==="PW")?x.w:1));
   if(!pool.length)continue;pr=pk(pool);
  }
  let vb,pre="";
  const p3=!s.p;
  if(k==="W")vb=s.p===1?"работаю":s.p===2?"работаешь":"работает";
  else if(k==="PW"){vb=s.g==="f"?"работала":"работал";pre="раньше"}
  else if(k==="PB"){vb=s.g==="f"?"была":"был";pre="раньше"}
  else if(k==="FB"){vb=s.p===1?"буду":s.p===2?"будешь":"будет";pre=pk(["","потом"])}
  else if(k==="T"){vb=(s.p===1?"хочу":s.p===2?"хочешь":"хочет")+" "+pk(["стать","быть"])}
  else{vb=s.g==="f"?"стала":"стал"}
  const sub=pre?low(s.s):s.s;
  const toks=slot=>[...(pre?[pre]:[]),...sub.split(" "),...vb.split(" "),slot];
  const mkS=slot=>cap(toks(slot).join(" "))+".";
  // порядок «подлежащее — наречие»: «Он раньше был врачом»
  const alt=slot=>{if(!pre)return null;const a=[...s.s.split(" ").map((w,i)=>i===0?w:w),pre,...vb.split(" "),slot];return cap(a.join(" "))+"."};
  const hole=mkS("…");
  return {s,pr,k,vb,pre,mkS,alt,full:mkS(pr.i),hole,inf:INF[k]};
 }
 throw new Error("sent");
}
const rule=x=>Y(`«${x.inf}» → «кем?»: ${x.pr.i}. ${x.pr.n} → ${x.pr.i}: ${x.pr.r}.`,`${x.inf} → «кем?» (kim boʻlib?): ${x.pr.i}. ${x.pr.n} → ${x.pr.i}: ${x.pr.r}.`,`${x.inf} → «кем?» (as whom?): ${x.pr.i}. ${x.pr.n} → ${x.pr.i}: ${x.pr.r}.`);
// «кто?»: именительный после «сейчас» (слова «быть» нет)
function nomSent(pk){
 if(pk([0,1])===0){const h=pk(NOMH);return {s:h.s,pr:byN(h.n)||{n:h.n},n:h.n,text:h.s+" "+h.n+".",pre:"",hole:h.s+" …."}}
 for(let t=0;t<200;t++){const s=pk(SB);const pool=PR.filter(x=>okG(s,x));if(!pool.length)continue;const pr=pk(pool);const pre=pk(["","сейчас"]);const sb=pre?low(s.s):s.s;
  const lc=s.p===1?"я":s.p===2?"ты":sb;
  return {s,pr,n:pr.n,text:cap([...(pre?[pre]:[]),lc,pr.n].join(" "))+".",hole:cap([...(pre?[pre]:[]),lc,"…"].join(" "))+"."}}
}
// дательный: звонить, помогать, говорить (кому?)
const DV=[["звоню","звонит","звонить","звонишь"],["помогаю","помогает","помогать","помогаешь"],["говорю","говорит","говорить","говоришь"]];
function datSent(pk){
 const s=pk(SB);const v=pk(s.p===2?DV.filter(x=>x[2]!=="помогать"):DV);const f=s.p===1?v[0]:s.p===2?v[3]:v[1];const pr=pk(PR);
 return {s,v,pr,text:s.s+" "+f+" «"+pr.d+"».",ok:1};
}
// ударение: слова без омографов и без двух допустимых ударений (без имён)
const STRS=["врачо'м","студе'нтом","инжене'ром","води'телем","по'варом","продавцо'м","официа'нтом","учи'телем","ги'дом","медсестро'й","учи'тельницей","садово'дом","мечта'","лечи'ть","води'ть"];
/* ---------- фабрика заданий ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- вопрос к слову: «кто?» или «кем?»
 B.ky=()=>{let txt,ans,why;
  if(pk([0,1])===0){const x=nomSent(pk);txt=x.text.replace(x.n,"«"+x.n+"»");ans="кто?";why=Y(`«${x.n}» — слово без нового окончания: «кто?».`,`«${x.n}» — yangi oxirsiz soʻz: «кто?» (kim?).`,`«${x.n}» is a word without a new ending: «кто?» (who?).`)}
  else{const x=sent(pk,{kinds:["W","PW","PB","FB","T","B"]});txt=x.mkS("«"+x.pr.i+"»");ans="кем?";why=Y(`«${x.pr.i}» — окончание ${x.pr.r.replace("+ ","")}: «кем?».`,`«${x.pr.i}» — «кем?» (kim boʻlib?): ${x.pr.n} → ${x.pr.i}.`,`«${x.pr.i}» is «кем?» (as whom?): ${x.pr.n} → ${x.pr.i}.`)}
  const m=mk(["кто?","кем?"],ans);return {t:"choice",q:[INKY,txt],o:m.o,a:m.a,why}};
 // --- форма «кем?» по слову «кто?»
 B.fm=()=>{const r=pk(PR);const m=mk([r.i,r.a,r.d,r.n],r.i);
  return {t:"choice",q:[INFM,`«${r.n}» → кем? …`],o:m.o,a:m.a,why:Y(`${r.n} → ${r.i}: ${r.r}.`,`${r.n} → ${r.i}: ${r.r}.`,`${r.n} → ${r.i}: ${r.r}.`)}};
 // --- слово в предложении (без именительного: после «был, будет» он здесь не берётся)
 B.sn=()=>{const x=sent(pk,{});const m=mk([x.pr.i,x.pr.a,x.pr.d],x.pr.i);
  return {t:"choice",q:[INSN,x.hole+" ("+x.pr.n+")"],o:m.o,a:m.a,why:rule(x)}};
 // --- вставь форму (ввод): только «работает, работал, хочет стать, стал»
 B.vf=()=>{const x=sent(pk,{kinds:["W","W","PW","T","B"]});
  return {t:"type",q:[INV,`${x.hole} (${x.pr.n})`],a:[x.pr.i],why:rule(x)}};
 // --- кому? или кем?
 B.ky2=()=>{let txt,ans,why;
  if(pk([0,1])===0){const d=datSent(pk);txt=cap(d.text);ans="кому?";why=Y(`«${d.v[2]}» → «кому?»: ${d.pr.d}.`,`${d.v[2]} → «кому?» (kimga?): ${d.pr.d}.`,`${d.v[2]} → «кому?» (to whom?): ${d.pr.d}.`)}
  else{const x=sent(pk,{kinds:["W","PW","PB","FB","T","B"]});txt=x.mkS("«"+x.pr.i+"»");ans="кем?";why=Y(`«${x.inf}» → «кем?»: ${x.pr.i}.`,`${x.inf} → «кем?» (kim boʻlib?): ${x.pr.i}.`,`${x.inf} → «кем?» (as whom?): ${x.pr.i}.`)}
  const m=mk(["кому?","кем?"],ans);return {t:"choice",q:[INK2,txt],o:m.o,a:m.a,why}};
 // --- кто? или кем? (сейчас — без «быть»; работает, работал, хочет стать, стал)
 B.pn=()=>{let txt,pr,ans,why;
  if(pk([0,1])===0){const x=nomSent(pk);txt=x.hole;pr=x.pr.i?x.pr:byN(x.n);ans=x.n;
   why=Y(`Сейчас слова «быть» нет: ${x.text} («кто?»).`,`Hozir «быть» yoʻq: ${x.text} («кто?»).`,`Now there is no «быть»: ${x.text} («кто?»).`)}
  else{const x=sent(pk,{kinds:["W","W","PW","T","B"]});txt=x.hole;pr=x.pr;ans=x.pr.i;why=rule(x)}
  const m=mk([pr.n,pr.i],ans);return {t:"choice",q:[INPN,txt],o:m.o,a:m.a,why}};
 // --- порядок слов
 B.ord=()=>{const x=sent(pk,{});const tiles=x.mkS(x.pr.i).slice(0,-1).split(" ").map((w,i)=>i===0&&!NAMES.has(w)?w.toLowerCase():w);
  const a1=x.mkS(x.pr.i).slice(0,-1);const a2=x.alt(x.pr.i);
  return {t:"order",q:INO,w:sh(tiles),a:a2?[a1,a2.slice(0,-1)]:[a1],end:".",why:rule(x)}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"\u0301"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const RN=E.rng(273);
const shT=a=>E.shR(RN,a),pkT=a=>E.pkR(RN,a);
const BT_=bank(shT,pkT);
const MODES=[["mix",A("Микс — 20 зада'ний"),"Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr",A("Слова' и перево'д"),"Soʻzlar va tarjima","Words and translation"],["ky",A("Кто? и'ли кем?"),"Kim? yoki kim boʻlib?","Кто? or кем?"],["ky2",A("Кому'? и'ли кем?"),"Kimga? yoki kim boʻlib?",A("Кому'? or кем?")],["fm",A("Фо'рма «кем?»"),"«Кем?» shakli","The form «кем?»"],["sn",A("Сло'во в предложе'нии"),"Gapdagi soʻz","The word in the sentence"],["vf",A("Вста'вьте сло'во"),"Soʻzni yozing","Type the word"],["pn",A("Сейча'с и'ли ра'ньше"),"Hozir yoki ilgari","Now or before"],["ord",A("Поря'док слов"),"Soʻzlar tartibi","Word order"],["st",A("Ударе'ние"),"Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||"",q.o?q.o.slice().sort():""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\(.*\)\s*$/,"");
// отвлекающие переводы: разные между собой и не равные верному (учитель (м.) и учительница (ж.) оба «a teacher»)
const oth=(w,n,sf)=>{const seen=new Set([tg(w)]),r=[];for(const v of sf(TRW.filter(x=>x!==w))){const k=tg(v);if(seen.has(k))continue;seen.add(k);r.push(v);if(r.length===n)break}return r};
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*10){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.slice().sort().join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).slice(0,15).forEach(w=>{const others=oth(w,2,shT);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("ky",14,()=>BT_.ky());
 addN("ky2",14,()=>BT_.ky2());
 addN("fm",13,()=>BT_.fm());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("pn",14,()=>BT_.pn());
 addN("ord",14,()=>BT_.ord());
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=oth(w,2,shuffle);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)||(o.t!=="order"&&x.q&&o.q&&Array.isArray(o.q)&&JSON.stringify(x.q)===JSON.stringify(o.q))))break}T.push(o)};
 [()=>B.ky(),()=>B.ky(),()=>B.fm(),()=>B.fm(),()=>B.sn(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.ky2(),()=>B.ky2(),()=>B.pn(),()=>B.pn(),()=>B.ord(),()=>B.st(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=LESSON.text.s.join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 1, 0, 0, 1, 0, 1
 tf("Нодира работает учительницей.",1,"В тексте: «Я хочу стать учительницей» — она ещё студентка.","Matnda: «Я хочу стать учительницей» — u hali talaba.","In the text: «Я хочу стать учительницей» — she is still a student.");
 tf("Мама работает учительницей.",0,"В тексте: «Мама работает учительницей».","Matnda: «Мама работает учительницей».","In the text: «Мама работает учительницей».");
 tf("Дедушка Абдулла любит чай.",0,"В тексте: «Он любит чай».","Matnda: «Он любит чай».","In the text: «Он любит чай».");
 tf("Папа работает врачом.",1,"В тексте: «Папа работает учителем».","Matnda: «Папа работает учителем».","In the text: «Папа работает учителем».");
 tf("Нодира студентка.",0,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 tf("Алишер уже знает, кем он будет.",1,"В тексте: «Он пока не знает».","Matnda: «Он пока не знает».","In the text: «Он пока не знает».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Кто Нодира?",["Школьница.","Студентка.","Учительница."],1,"В тексте: «Я студентка».","Matnda: «Я студентка».","In the text: «Я студентка».");
 c("Кем хочет стать Нодира?",["Врачом.","Гидом.","Учительницей."],2,"В тексте: «Я хочу стать учительницей».","Matnda: «Я хочу стать учительницей».","In the text: «Я хочу стать учительницей».");
 c("Кем работает мама?",["Врачом.","Учительницей.","Продавцом."],1,"В тексте: «Мама работает учительницей».","Matnda: «Мама работает учительницей».","In the text: «Мама работает учительницей».");
 c("Кем работает папа?",["Учителем.","Инженером.","Водителем."],0,"В тексте: «Папа работает учителем».","Matnda: «Папа работает учителем».","In the text: «Папа работает учителем».");
 c("Кем раньше был дедушка Абдулла?",["Поваром.","Гидом.","Садоводом."],2,"В тексте: «Дедушка Абдулла раньше был садоводом».","Matnda: «Дедушка Абдулла раньше был садоводом».","In the text: «Дедушка Абдулла раньше был садоводом».");
 c("Что любит дедушка?",["Кофе.","Хлеб.","Чай."],2,"В тексте: «Он любит чай».","Matnda: «Он любит чай».","In the text: «Он любит чай».");
 c("Кто Алишер?",["Школьник.","Студент.","Врач."],0,"В тексте: «Алишер — школьник».","Matnda: «Алишер — школьник».","In the text: «Алишер — школьник».");
 c("Алишер знает, кем он будет?",["Да, знает.","Нет, пока не знает."],1,"В тексте: «Он пока не знает».","Matnda: «Он пока не знает».","In the text: «Он пока не знает».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
const hd=s=>ac(s).replace(/\?$/,"");   // «кем?» в вопросе «Что значит «…»?»: без второго знака вопроса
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
 debug:{bank,buildTRKI,resolve,PR,STRS,sent,nomSent}
};
});

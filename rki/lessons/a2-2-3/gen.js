/* Генераторы урока A2-2.3 «Родительный мн.: -ов, -ей, ноль» (модуль A2-2 «Сколько?»): тренажёр (9 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих; числа — цифрами: 1, 2–4, 5 и больше (11–14 и составные числа не берутся).
   Правило: в каждом задании ровно один верный ответ. Неверные варианты — другие формы того же слова (стол, стола, столов; столы, столей). «Нет» + родительный ед. («нет книги») допустим в речи, поэтому «нет» в вопросах с выбором формы не берётся.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const ING=IN("Вы'берите гру'ппу.","Guruhni tanlang.","Choose the group.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
// [слово, род. ед., род. мн., группа, рамка с {x}, числа 5+, неверные формы для режима «en», годится для «Сколько у тебя … ?», годится для «Мне нужно … »]
const NOUNS=[
 ["стол","стола","столов","ов","В кафе {x}.",[5,6,7,8,9,10],["столы","столей"],0,0],
 ["урок","урока","уроков","ов","У Алишера завтра {x}.",[5,6,7,8],["уроки","урокей"],1,0],
 ["студент","студента","студентов","ов","В университете {x}.",[5,8,10,15,20,30],["студенты","студентей"],0,0],
 ["магазин","магазина","магазинов","ов","В городе {x}.",[5,6,7,8,10],["магазины","магазиней"],0,0],
 ["билет","билета","билетов","ов","Я покупаю {x}.",[5,6,7,8,10],["билеты","билетей"],1,1],
 ["день","дня","дней","ей","Кейт будет в Ташкенте {x}.",[5,6,7,10],["дни","деней"],0,0],
 ["врач","врача","врачей","ей","В больнице {x}.",[5,6,7,8,10],["врачи","врачов"],0,0],
 ["словарь","словаря","словарей","ей","В библиотеке {x}.",[5,6,7,8,10,15],["словари","словарьев"],1,1],
 ["тетрадь","тетради","тетрадей","ей","На столе {x}.",[5,6,7,8,10],["тетради","тетрадов"],1,1],
 ["книга","книги","книг","0","У Нодиры {x}.",[5,6,8,10,15,20,30],["книги","книгей"],1,1],
 ["школа","школы","школ","0","В городе {x}.",[5,6,7,8,9,10,20],["школы","школов"],0,0],
 ["комната","комнаты","комнат","0","В квартире {x}.",[5,6,7,8],["комнаты","комнатов"],0,0],
 ["окно","окна","окон","0","В комнате {x}.",[5,6,7,8,9,10],["окнов","окней"],0,0],
 ["слово","слова","слов","0","В тексте {x}.",[5,6,8,10,15,20,30],["словов","словей"],0,0],
 ["место","места","мест","0","В кафе {x}.",[5,6,8,10,15,20,30],["местов","местей"],0,0]
];
const GL={"ов":"-ов","ей":"-ей","0":"ноль"};
const GOPT=["-ов","-ей","ноль"];
const STRS=["столо'в","уро'ков","студе'нтов","магази'нов","биле'тов","враче'й","словаре'й","тетра'дей","ко'мнат","о'кон","кни'га","шко'ла","окно'","сло'во","ме'сто"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const fill=(nn,x)=>nn[4].replace("{x}.",x.endsWith("…")?x+" .":x+".");
 const pickN=(nn,kind)=>kind===1?1:kind===2?pk([2,3,4]):pk(nn[5]);
 const formOf=(nn,n)=>n===1?nn[0]:n<5?nn[1]:nn[2];
 // --- форма слова по числу (1, 2–4, 5+)
 B.nf=(kind)=>{const nn=pk(NOUNS);const n=pickN(nn,kind===undefined?pk([1,2,2,5,5,5]):kind);const f=formOf(nn,n);
  const m=mk([nn[0],nn[1],nn[2]],f);
  return {t:"choice",q:[INW,fill(nn,`${n} …`)],o:m.o,a:m.a,why:Y(`${n} → ${f}.`,`${n} → ${f}.`,`${n} → ${f}.`)}};
 // --- форма после 5: неверные — другие формы и множественное число
 B.en=()=>{const nn=pk(NOUNS);const n=pk(nn[5]);const m=mk([nn[2],nn[6][0],nn[6][1]],nn[2]);
  return {t:"choice",q:[INW,fill(nn,`${n} …`)],o:m.o,a:m.a,why:Y(`${n} → ${nn[2]}.`,`${n} → ${nn[2]}.`,`${n} → ${nn[2]}.`)}};
 // --- группа: -ов, -ей или ноль
 B.gr=()=>{const nn=pk(NOUNS);const g=GL[nn[3]];const m=mk(GOPT,g);
  return {t:"choice",q:[ING,`${nn[0]} → 5 …`],o:m.o,a:m.a,why:Y(`${nn[0]} → 5 ${nn[2]}: ${g}.`,`${nn[0]} → 5 ${nn[2]}: ${g==="ноль"?"nol":g}.`,`${nn[0]} → 5 ${nn[2]}: ${g==="ноль"?"zero":g}.`)}};
 // --- верное предложение из трёх
 B.sn=()=>{const nn=pk(NOUNS);const nm=pk([2,5,5])===2?pk([2,3,4]):pk(nn[5]);
  const f=formOf(nn,nm);const bad=[nn[0],nn[1],nn[2]].filter(x=>x!==f);
  const good=fill(nn,`${nm} ${f}`);const m=mk([good,fill(nn,`${nm} ${bad[0]}`),fill(nn,`${nm} ${bad[1]}`)],good);
  return {t:"choice",q:[INS,`${nm} + ${nn[0]}`],o:m.o,a:m.a,why:Y(`${nm} → ${f}: ${good}`,`${nm} → ${f}: ${good}`,`${nm} → ${f}: ${good}`)}};
 // --- вставь форму (ввод с клавиатуры)
 B.vf=()=>{const nn=pk(NOUNS);const n=pickN(nn,pk([1,2,5,5,5]));const f=formOf(nn,n);
  return {t:"type",q:[INV,fill(nn,`${n} …`)+` (${nn[0]})`],a:[f],why:Y(`${n} → ${f}.`,`${n} → ${f}.`,`${n} → ${f}.`)}};
 // --- много, мало, несколько, сколько
 B.mm=()=>{const d=pk(["много","мало","несколько","сколько"]);
  if(d==="сколько"){const nn=pk(NOUNS.filter(x=>x[7]));const m=mk([nn[0],nn[1],nn[2]],nn[2]);
   return {t:"choice",q:[INW,"Сколько у тебя … ?"+` (${nn[0]})`],o:m.o,a:m.a,why:Y(`«Сколько» → ${nn[2]}.`,`«Сколько» → ${nn[2]}.`,`«Сколько» → ${nn[2]}.`)}}
  const nn=pk(NOUNS);const m=mk([nn[0],nn[1],nn[2]],nn[2]);
  return {t:"choice",q:[INW,fill(nn,`${d} …`)],o:m.o,a:m.a,why:Y(`«${cap(d)}» → ${nn[2]}.`,`«${cap(d)}» → ${nn[2]}.`,`«${cap(d)}» → ${nn[2]}.`)}};
 // --- порядок слов
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2]);
  if(k===0){const nn=pk(NOUNS);const n=pk(nn[5]);const s=fill(nn,`${n} ${nn[2]}`).replace(/\.$/,"");const w=s.split(" ");
   return {t:"order",q:INO,w:shuffleTok(w,sh),a:[s],end:".",why:Y("Порядок: место (или «у» + кто) + число + слово после 5.","Tartib: joy (yoki «у» + kim) + son + 5 dan keyingi shakl.","Order: place (or «у» + who) + number + the form after 5.")}}
  if(k===1){const nn=pk(NOUNS.filter(x=>x[7]));
   return {t:"order",q:INO,w:["Сколько","у","тебя",nn[2]],a:[`Сколько у тебя ${nn[2]}`,`Сколько ${nn[2]} у тебя`],end:"?",why:Y("Вопрос: сколько + у тебя + слово. Можно и: «Сколько книг у тебя?»","Savol: сколько + у тебя + soʻz. Boshqa tartib ham mumkin: «Сколько книг у тебя?»","A question: сколько + у тебя + the word. Also possible: «Сколько книг у тебя?»")}}
  const nn=pk(NOUNS.filter(x=>x[8]));const n=pk(nn[5]);
  return {t:"order",q:INO,w:["Мне","нужно",String(n),nn[2]],a:[`Мне нужно ${n} ${nn[2]}`],end:".",why:Y("Порядок: мне + нужно + число + слово после 5.","Tartib: мне + нужно + son + 5 dan keyingi shakl.","Order: мне + нужно + number + the form after 5.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
// порядок слов не должен совпасть с верным: перемешиваем, пока не отличается
function shuffleTok(w,sh){let r=sh(w.slice());let i=0;while(r.join(" ")===w.join(" ")&&i<20){r=sh(w.slice());i++}return r}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(101);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nf","1 · 2–4 · 5+","1 · 2–4 · 5+ (son boʻyicha shakl)","1 · 2–4 · 5+ (form by number)"],["en","Форма после 5","5 dan keyingi shakl","The form after 5"],["gr","Какая группа?","Qaysi guruh?","Which group?"],["sn","Верное предложение","Toʻgʻri gap","The correct sentence"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["mm","Много, мало, сколько","Много, мало, сколько (koʻp, kam, nechta)","Много, мало, сколько (a lot, few, how many)"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*6){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nf",14,k=>BT_.nf([1,2,3,3,2,3,1][k%7]));
 addN("en",14,()=>BT_.en());
 addN("gr",14,()=>BT_.gr());
 addN("sn",14,()=>BT_.sn());
 addN("vf",14,()=>BT_.vf());
 addN("mm",14,()=>BT_.mm());
 addN("ord",14,k=>BT_.ord([0,1,2][k%3]));
 shT(STRS).slice(0,15).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.nf(1),()=>B.nf(2),()=>B.nf(3),()=>B.en(),()=>B.en(),()=>B.en(),()=>B.gr(),()=>B.gr(),()=>B.sn(),()=>B.sn(),()=>B.vf(),()=>B.vf(),()=>B.mm(),()=>B.mm(),()=>B.ord(rnd([0,1,2])),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT=(LESSON.text.s||[]).join(" ");
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Нодира живёт в Самарканде.",0,"В тексте: «Я живу в Самарканде».","Matnda: «Я живу в Самарканде».","In the text: «Я живу в Самарканде».");
 tf("На столе 3 книги.",1,"В тексте: «На столе 10 книг и 3 словаря».","Matnda: «На столе 10 книг и 3 словаря».","In the text: «На столе 10 книг и 3 словаря».");
 tf("В сумке 6 тетрадей.",0,"В тексте: «В сумке 6 тетрадей».","Matnda: «В сумке 6 тетрадей».","In the text: «В сумке 6 тетрадей».");
 tf("У брата Нодиры 5 книг.",1,"В тексте: «У брата Алишера только 2 книги».","Matnda: «У брата Алишера только 2 книги».","In the text: «У брата Алишера только 2 книги».");
 tf("Завтра Нодира будет в университете.",1,"В тексте: «Завтра я буду дома и буду читать».","Matnda: «Завтра я буду дома и буду читать».","In the text: «Завтра я буду дома и буду читать».");
 tf("На столе 3 словаря.",0,"В тексте: «На столе 10 книг и 3 словаря».","Matnda: «На столе 10 книг и 3 словаря».","In the text: «На столе 10 книг и 3 словаря».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Сколько лет Нодире?",["12 лет.","21 год.","20 лет."],1,"В тексте: «Мне 21 год».","Matnda: «Мне 21 год».","In the text: «Мне 21 год».");
 c("Сколько окон в комнате у Нодиры?",["3 окна.","1 окно.","2 окна."],2,"В тексте: «в комнате 2 окна и 1 стол».","Matnda: «в комнате 2 окна и 1 стол».","In the text: «в комнате 2 окна и 1 стол».");
 c("Сколько книг на столе?",["10 книг.","6 книг.","2 книги."],0,"В тексте: «На столе 10 книг».","Matnda: «На столе 10 книг».","In the text: «На столе 10 книг».");
 c("Сколько тетрадей в сумке?",["3 тетради.","6 тетрадей.","10 тетрадей."],1,"В тексте: «В сумке 6 тетрадей».","Matnda: «В сумке 6 тетрадей».","In the text: «В сумке 6 тетрадей».");
 c("Сколько словарей на столе?",["10 словарей.","2 словаря.","3 словаря."],2,"В тексте: «3 словаря».","Matnda: «3 словаря».","In the text: «3 словаря».");
 c("Сколько книг у Алишера?",["2 книги.","10 книг.","6 книг."],0,"В тексте: «только 2 книги».","Matnda: «только 2 книги».","In the text: «только 2 книги».");
 c("Где много студентов?",["В кафе.","В университете.","В школе."],1,"В тексте: «В университете много студентов».","Matnda: «В университете много студентов».","In the text: «В университете много студентов».");
 c("Что Нодира будет делать завтра?",["Читать.","Работать.","Играть."],0,"В тексте: «буду читать».","Matnda: «буду читать».","In the text: «буду читать».");
 return T;
}
/* варианты и подсказки, зависящие от языка, строятся при показе */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${ac(q.w[0])}» nimani anglatadi?`,`What does «${ac(q.w[0])}» mean?`,`Что значит «${ac(q.w[0])}»?`),o:q.opts.map(i=>tg(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${ac(q.w[0])} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw&&q.ow)return {t:"choice",q:I(`«${ac(q.tw[0])}» nimani anglatadi?`,`What does «${ac(q.tw[0])}» mean?`,`Что значит «${ac(q.tw[0])}»?`),o:q.ow.map(i=>tg(WORDS[i])),a:q.a,why:Y(`${ac(q.tw[0])} — ${tl(q.tw)}.`),isTr:1,pl:1};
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
 debug:{bank,buildTRKI,resolve,NOUNS,STRS}
};
});

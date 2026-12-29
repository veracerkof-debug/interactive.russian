/* Генераторы урока A2-2.1 «Числа 100–1 000 000» (модуль A2-2 «Сколько?»): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Числа строятся функцией numRu(n): сотни, тысячи (две / три / четыре тысячи; пять и больше — тысяч; «одна тысяча» не говорим — «тысяча»), миллион.
   Не берутся: числа, оканчивающиеся на 11–14 (урок 2.4), «одна / двадцать одна тысяча» (женский род числа не вводится), дроби, порядковые числа. Валюта: рубль, доллар (евро не меняется — в выборе форм не используется).
   Формула модуля: 1 → рубль · 2, 3, 4 → рубля · 5 и больше → рублей (по последней цифре; после «тысяча / миллион» — всегда рублей). Цены — условные числа.
   Ступень Л2: инструкция — по-русски из известных команд, ниже перевод (через « — »; знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const IN=(ru,uz,en)=>I(A(ru)+" — "+uz,A(ru)+" — "+en,A(ru));
const INW=IN("Вы'берите пра'вильное сло'во.","Toʻgʻri soʻzni tanlang.","Choose the correct word.");
const INS=IN("Вы'берите пра'вильное предложе'ние.","Toʻgʻri gapni tanlang.","Choose the correct sentence.");
const INF=IN("Вы'берите пра'вильную фо'рму.","Toʻgʻri shaklni tanlang.","Choose the correct form.");
const INN=IN("Вы'берите пра'вильное число'.","Toʻgʻri sonni tanlang.","Choose the correct number.");
const INV=IN("Вста'вьте сло'во вме'сто «…».","«…» oʻrniga soʻzni yozing.","Type the word for «…».");
const INO=IN("Соста'вьте предложе'ние.","Soʻzlardan gap tuzing.","Make a sentence.");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- числа ---------- */
const U=["","один","два","три","четыре","пять","шесть","семь","восемь","девять"];
const UF=["","одна","две","три","четыре","пять","шесть","семь","восемь","девять"];
const T10=["десять","одиннадцать","двенадцать","тринадцать","четырнадцать","пятнадцать","шестнадцать","семнадцать","восемнадцать","девятнадцать"];
const TENS=["","","двадцать","тридцать","сорок","пятьдесят","шестьдесят","семьдесят","восемьдесят","девяносто"];
const HUN=["","сто","двести","триста","четыреста","пятьсот","шестьсот","семьсот","восемьсот","девятьсот"];
function b1000(n,fem){const h=Math.floor(n/100),r=n%100;const w=[];if(h)w.push(HUN[h]);
 if(r>=10&&r<20)w.push(T10[r-10]);else{const t=Math.floor(r/10),u=r%10;if(t)w.push(TENS[t]);if(u)w.push((fem?UF:U)[u])}
 return w.join(" ")}
const tForm=k=>{const m=k%100,d=k%10;if(m>=11&&m<=14)return"тысяч";return d===1?"тысяча":d>=2&&d<=4?"тысячи":"тысяч"};
function numRu(n){if(n===1000000)return"миллион";if(n<1000)return b1000(n);const k=Math.floor(n/1000),r=n%1000;
 const kw=k===1?"":b1000(k,true);return [kw,tForm(k),r?b1000(r):""].filter(Boolean).join(" ")}
// форма существительного по последнему слову числа (правило модуля)
const cf=(n,cur)=>{const d=n%10,m=n%100;const i=(m>=11&&m<=14)?2:(d===1?0:d>=2&&d<=4?1:2);return CUR[cur][i]};
const CUR={rub:["рубль","рубля","рублей"],usd:["доллар","доллара","долларов"]};
const fN=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,"\u00a0");   // 1 250: неразрывный пробел U+00A0
/* ---------- пулы чисел (без окончаний 11–14) ---------- */
const RS=[0,0,1,2,3,4,5,6,7,8,9,10,15,20,25,30,35,40,45,50,55,60,70,80,90];
const KT=[1,2,3,4,5,6,7,8,9,10,15,20,25,30,40,50,100,200,300,500];
const ok1114=n=>{const m=n%100;return !(m>=11&&m<=14)};
function pickH(pk){return pk([1,2,3,4,5,6,7,8,9])*100+pk(RS)}                  // 100–999
function pickT(pk){return pk(KT)*1000+pk([0,0,100,200,300,400,500,600,700,800,900])}   // тысячи
function pickN(pk){return pk([0,1])?pickT(pk):pickH(pk)}
// близкие числа для неверных вариантов
function near(n,pk,sh){const c=[n+100,n-100,n+10,n-10,n+1,n-1,n+200,n-200].filter(x=>x>=100&&x<1000000&&x!==n&&ok1114(x)&&numRu(x)!==numRu(n)&&!/одна тысяча|одну/.test(numRu(x))&&(x<1000||Math.floor(x/1000)%10!==1||Math.floor(x/1000)===1||Math.floor(x/1000)%100>=11&&Math.floor(x/1000)%100<=14));
 return sh(c).slice(0,2)}
/* ---------- данные ---------- */
const ITEMS=[["хлеб","хлеб"],["чай","чай"],["книга","книга"],["билет","билет"],["сумка","сумка"],["ручка","ручка"],["тетрадь","тетрадь"],["телефон","телефон"]];
const STRS=["две'сти","три'ста","четы'реста","пятьсо'т","шестьсо'т","семьсо'т","восемьсо'т","девятьсо'т","ты'сяча","миллио'н","до'ллар","но'мер","цена'","сто'ит","е'вро"];
const VFH=["двести","триста","четыреста","пятьсот","шестьсот","семьсот","восемьсот","девятьсот"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 // --- число цифрами → слова
 B.nw=()=>{const n=pickN(pk);const g=numRu(n);const m=mk([g,...near(n,pk,sh).map(numRu)],g);
  return {t:"choice",q:[INW,fN(n)],o:m.o,a:m.a,why:Y(`${fN(n)} — ${g}.`,`${fN(n)} — ${g}.`,`${fN(n)} — ${g}.`)}};
 // --- слова → число цифрами
 B.wn=()=>{const n=pickN(pk);const w=numRu(n);const m=mk([fN(n),...near(n,pk,sh).map(fN)],fN(n));
  return {t:"choice",q:[INN,w],o:m.o,a:m.a,why:Y(`${w} — ${fN(n)}.`,`${w} — ${fN(n)}.`,`${w} — ${fN(n)}.`)}};
 // --- тысяча / тысячи / тысяч
 B.th=()=>{const k=pk(KT);const f=tForm(k);const kw=k===1?"":b1000(k,true)+" ";const forms=["тысяча","тысячи","тысяч"];const m=mk(forms,f);
  const num=k*1000;
  return {t:"choice",q:[INW,`Цена — ${kw}… рублей. (${fN(num)})`],o:m.o,a:m.a,why:Y(`${fN(num)} — ${numRu(num)}: ${kw?"последняя цифра числа тысяч ("+k+") → «"+f+"».":"1 000 — «тысяча»."}`,`${fN(num)} — ${numRu(num)}. Soʻnggi raqam (${k}) → «${f}».`,`${fN(num)} — ${numRu(num)}. The last digit (${k}) → «${f}».`)}};
 // --- рубль / рубля / рублей, доллар / доллара / долларов
 B.rb=()=>{const cur=pk(["rub","rub","usd"]);let n;if(pk([0,0,0,1])){n=pk(KT)*1000}else{n=pk([0,100,200,300,400,500,600,700,800,900])+pk([0,1,2,3,4,5,6,7,8,9,10,20,21,22,25,30,31,32,33,35,40,51])}
  if(n<1)n=pk([1,2,3,4,5,21,22,25]);
  const f=cf(n,cur);const m=mk(CUR[cur].slice(),f);const w=numRu(n);
  return {t:"choice",q:[INF,`Цена — ${w} … (${fN(n)})`],o:m.o,a:m.a,why:Y(n%1000===0&&n>=1000?`Число ${fN(n)}: после «тысяч…» всегда ${f}.`:`Число ${fN(n)}: последняя цифра ${n%10} → ${f}.`,n%1000===0&&n>=1000?`Son ${fN(n)}: «тысяч…»dan keyin doim ${f}.`:`Son ${fN(n)}: oxirgi raqam ${n%10} → ${f}.`,n%1000===0&&n>=1000?`The number ${fN(n)}: after «тысяч…» always ${f}.`:`The number ${fN(n)}: the last digit ${n%10} → ${f}.`)}};
 // --- «Сколько стоит …?» — верное предложение
 B.pr=()=>{const it=pk(ITEMS)[0];const n=pk([0,1,1])?pickH(pk):pickT(pk);const cur=pk(["rub","rub","rub","usd"]);
  const good=`${cap(it)} стоит ${numRu(n)} ${cf(n,cur)}.`;
  const e1=`${cap(it)} стоит ${numRu(n)} ${pk(CUR[cur].filter(x=>x!==cf(n,cur)))}.`;
  const nn=near(n,pk,sh);const e2=`${cap(it)} стоит ${numRu(nn[0])} ${cf(n,cur)}.`;
  const m=mk([good,e1,e2],good);
  return {t:"choice",q:[INS,`— Сколько стоит ${it}? (${fN(n)} ${cur==="rub"?"₽":"$"})`],o:m.o,a:m.a,why:Y(`${fN(n)} — «${numRu(n)}», потом «${cf(n,cur)}»: ${good}`,`${fN(n)} — «${numRu(n)}», keyin «${cf(n,cur)}»: ${good}`,`${fN(n)} — «${numRu(n)}», then «${cf(n,cur)}»: ${good}`)}};
 // --- вставь слово (ввод с клавиатуры): сотни и «тысяча / тысячи / тысяч»
 B.vf=()=>{if(pk([0,1])){const h=pk([2,3,4,5,6,7,8,9]);const it=pk(ITEMS)[0];const w=HUN[h];
   return {t:"type",q:[INV,`${cap(it)} стоит … рублей. (${h*100})`],a:[w],why:Y(`${h*100} — ${w}.`,`${h*100} — ${w}.`,`${h*100} — ${w}.`)}}
  const k=pk([2,3,4,5,6,7,8,9,10,20]);const f=tForm(k);const kw=b1000(k,true);
  return {t:"type",q:[INV,`${cap(pk(ITEMS)[0])} стоит ${kw} … рублей. (${fN(k*1000)})`],a:[f],why:Y(`${fN(k*1000)} — ${kw} ${f}.`,`${fN(k*1000)} — ${kw} ${f}.`,`${fN(k*1000)} — ${kw} ${f}.`)}};
 // --- номер телефона: цифры → слова или слова → цифры
 B.ph=()=>{const a=pickH(pk),b=pk([2,3,4,5,6,7,8,9])*10+pk([0,1,2,3,4,5,6,7,8,9]),c=pk([2,3,4,5,6,7,8,9])*10+pk([0,1,2,3,4,5,6,7,8,9]);
  const dg=(x,y,z)=>`${x}-${y}-${z}`;const rd=(x,y,z)=>`${numRu(x)}, ${numRu(y)}, ${numRu(z)}`;
  const alt=()=>{const k=pk([0,1,2]);const na=k===0?pickH(pk):a,nb=k===1?pk([2,3,4,5,6,7,8,9])*10+pk([0,1,2,3,4,5,6,7,8,9]):b,nc=k===2?pk([2,3,4,5,6,7,8,9])*10+pk([0,1,2,3,4,5,6,7,8,9]):c;return [na,nb,nc]};
  const used=new Set([dg(a,b,c)]);const bad=[];let guard=0;while(bad.length<2&&guard++<50){const x=alt();const s=dg(...x);if(!used.has(s)&&rd(...x)!==rd(a,b,c)){used.add(s);bad.push(x)}}
  if(pk([0,1])){const m=mk([rd(a,b,c),...bad.map(x=>rd(...x))],rd(a,b,c));
   return {t:"choice",q:[INW,`Номер телефона: ${dg(a,b,c)}`],o:m.o,a:m.a,why:Y(`${dg(a,b,c)} — ${rd(a,b,c)}.`,`${dg(a,b,c)} — ${rd(a,b,c)}.`,`${dg(a,b,c)} — ${rd(a,b,c)}.`)}}
  const m=mk([dg(a,b,c),...bad.map(x=>dg(...x))],dg(a,b,c));
  return {t:"choice",q:[INN,`Номер телефона: ${rd(a,b,c)}`],o:m.o,a:m.a,why:Y(`${rd(a,b,c)} — ${dg(a,b,c)}.`,`${rd(a,b,c)} — ${dg(a,b,c)}.`,`${rd(a,b,c)} — ${dg(a,b,c)}.`)}};
 // --- порядок слов (допустимы все естественные порядки)
 B.ord=(k0)=>{const k=k0!==undefined?k0:pk([0,1,2,3]);
  if(k===0){const it=pk(ITEMS)[0];const n=pickH(pk);const nw=numRu(n).split(" ");const c=cf(n,"rub");
   return {t:"order",q:INO,w:[cap(it),"стоит",...nw,c],a:[`${cap(it)} стоит ${nw.join(" ")} ${c}`,`${cap(nw.join(" "))} ${c} стоит ${it}`],end:".",why:Y("Порядок: что + стоит + число + рубль / рубля / рублей. Число — слева направо.","Tartib: nima + стоит + son + рубль / рубля / рублей. Son chapdan oʻngga.","Order: what + стоит + the number + рубль / рубля / рублей. The number goes from left to right.")}}
  if(k===1){const it=pk(ITEMS)[0];
   return {t:"order",q:INO,w:["Сколько","стоит",it],a:[`Сколько стоит ${it}`,`Сколько ${it} стоит`],end:"?",why:Y("Вопрос: сколько + стоит + что? Можно и: «Сколько хлеб стоит?»","Savol: сколько + стоит + nima? Boshqa tartib ham mumkin: «Сколько хлеб стоит?»","A question: сколько + стоит + what? Also possible: «Сколько хлеб стоит?»")}}
  if(k===2){const n=pk([1,2,3,4,5,6])*1000;const nw=numRu(n).split(" ");
   return {t:"order",q:INO,w:["Вот",...nw,"рублей"],a:[`Вот ${nw.join(" ")} рублей`],end:".",why:Y("Порядок: вот + число + рублей.","Tartib: вот + son + рублей.","Order: вот + the number + рублей.")}}
  return {t:"order",q:INO,w:["Какой","у","тебя","номер","телефона"],a:["Какой у тебя номер телефона","Какой номер телефона у тебя"],end:"?",why:Y("Вопрос: какой + у тебя + номер телефона?","Savol: какой + у тебя + номер телефона?","A question: какой + у тебя + номер телефона?")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(101);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["nw","Число → слова","Son → soʻzlar","Number → words"],["wn","Слова → число","Soʻzlar → son","Words → number"],["th","Ты́сяча, ты́сячи, ты́сяч","Ты́сяча, ты́сячи, ты́сяч (ming)","Ты́сяча, ты́сячи, ты́сяч (thousand)"],["rb","Ру́бль, рубля́, рубле́й","Ру́бль, рубля́, рубле́й (pul)","Ру́бль, рубля́, рубле́й (money)"],["pr","Ско́лько сто́ит?","Ско́лько сто́ит? (narx)","Ско́лько сто́ит? (price)"],["vf","Впиши слово","Soʻzni yozing","Type the word"],["ph","Номер телефона","Telefon raqami","Phone number"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,q.w?q.w.slice().sort():"",q.items||"",q.s||""]);
const TRW=WORDS;
// вариант ответа без примера: пример (скобка с «—») подсказывает или повторяет вопрос
const tg=w=>tl(w).replace(/\s*\([^)]*—[^)]*\)/g,"");
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<n*6){tries++;let at=0,o,sg;do{o=fn(tries);sg=g+JSON.stringify(o.q)+(o.t==="type"&&o.a?o.a:"")+(o.w?o.w.join("|"):"");at++}while(seen.has(sg)&&at<400);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(TRW).forEach(w=>{const others=shT(TRW.filter(v=>v!==w&&tg(v)!==tg(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 addN("nw",14,()=>BT_.nw());
 addN("wn",14,()=>BT_.wn());
 addN("th",14,()=>BT_.th());
 addN("rb",14,()=>BT_.rb());
 addN("pr",14,()=>BT_.pr());
 addN("vf",14,()=>BT_.vf());
 addN("ph",14,()=>BT_.ph());
 addN("ord",14,k=>BT_.ord([0,1,2,3][k%4]));
 shT(STRS).slice(0,12).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(TRW);const others=sample(TRW.filter(v=>v!==w&&tg(v)!==tg(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>(sig(x)===sig(o)&&x.t===o.t)))break}T.push(o)};
 [()=>B.nw(),()=>B.nw(),()=>B.wn(),()=>B.th(),()=>B.th(),()=>B.rb(),()=>B.rb(),()=>B.pr(),()=>B.pr(),()=>B.vf(),()=>B.vf(),()=>B.ph(),()=>B.ph(),()=>B.ord(rnd([0,1,2])),()=>B.ord(3),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Меня зовут Ахмад. Я студент. Сегодня я на рынке. Хлеб стоит сто двадцать рублей. Чай стоит двести рублей. Билет в Ташкент стоит две тысячи рублей. Это дорого. Я покупаю хлеб и чай. Я плачу пятьсот рублей. Сдача — сто восемьдесят рублей. Мой номер телефона — двести пять, тридцать, сорок.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,r,u,e)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Так? — Matnda shundaymi?","Так? — Is it so in the text?","Так?")],o:["Да, так","Нет, не так"],a,why:Y(r,u,e)});
 // порядок ответов намеренно непредсказуем: 0, 1, 1, 0, 1, 0
 tf("Ахмад на рынке.",0,"В тексте: «Сегодня я на рынке».","Matnda: «Сегодня я на рынке».","In the text: «Сегодня я на рынке».");
 tf("Чай стоит сто двадцать рублей.",1,"В тексте: «Чай стоит двести рублей».","Matnda: «Чай стоит двести рублей».","In the text: «Чай стоит двести рублей».");
 tf("Билет в Ташкент стоит пять тысяч рублей.",1,"В тексте: «Билет в Ташкент стоит две тысячи рублей».","Matnda: «Билет в Ташкент стоит две тысячи рублей».","In the text: «Билет в Ташкент стоит две тысячи рублей».");
 tf("Ахмад платит пятьсот рублей.",0,"В тексте: «Я плачу пятьсот рублей».","Matnda: «Я плачу пятьсот рублей».","In the text: «Я плачу пятьсот рублей».");
 tf("Сдача — сто рублей.",1,"В тексте: «Сдача — сто восемьдесят рублей».","Matnda: «Сдача — сто восемьдесят рублей».","In the text: «Сдача — сто восемьдесят рублей».");
 tf("Номер телефона — двести пять, тридцать, сорок.",0,"В тексте: «Мой номер телефона — двести пять, тридцать, сорок».","Matnda: «Мой номер телефона — двести пять, тридцать, сорок».","In the text: «Мой номер телефона — двести пять, тридцать, сорок».");
 const c=(q,o,a,r,u,e)=>T.push({t:"choice",p:P1,q:[q],o,a,why:Y(r,u,e)});
 c("Где Ахмад?",["В банке.","На рынке.","В кафе."],1,"В тексте: «Сегодня я на рынке».","Matnda: «Сегодня я на рынке».","In the text: «Сегодня я на рынке».");
 c("Сколько стоит хлеб?",["Сто двадцать рублей.","Двести рублей.","Сто рублей."],0,"В тексте: «Хлеб стоит сто двадцать рублей».","Matnda: «Хлеб стоит сто двадцать рублей».","In the text: «Хлеб стоит сто двадцать рублей».");
 c("Сколько стоит чай?",["Сто рублей.","Сто двадцать рублей.","Двести рублей."],2,"В тексте: «Чай стоит двести рублей».","Matnda: «Чай стоит двести рублей».","In the text: «Чай стоит двести рублей».");
 c("Сколько стоит билет?",["Двести рублей.","Две тысячи рублей.","Пятьсот рублей."],1,"В тексте: «Билет в Ташкент стоит две тысячи рублей».","Matnda: «Билет в Ташкент стоит две тысячи рублей».","In the text: «Билет в Ташкент стоит две тысячи рублей».");
 c("Что Ахмад покупает?",["Хлеб и чай.","Книгу и сумку.","Билет."],0,"В тексте: «Я покупаю хлеб и чай».","Matnda: «Я покупаю хлеб и чай».","In the text: «Я покупаю хлеб и чай».");
 c("Сколько Ахмад платит?",["Триста рублей.","Двести рублей.","Пятьсот рублей."],2,"В тексте: «Я плачу пятьсот рублей».","Matnda: «Я плачу пятьсот рублей».","In the text: «Я плачу пятьсот рублей».");
 c("Какая сдача?",["Сто двадцать рублей.","Сто восемьдесят рублей.","Двести рублей."],1,"В тексте: «Сдача — сто восемьдесят рублей».","Matnda: «Сдача — сто восемьдесят рублей».","In the text: «Сдача — сто восемьдесят рублей».");
 c("Какой номер телефона?",["Двести пятнадцать, тридцать, сорок.","Двести пять, сорок, тридцать.","Двести пять, тридцать, сорок."],2,"В тексте: «двести пять, тридцать, сорок».","Matnda: «двести пять, тридцать, сорок».","In the text: «двести пять, тридцать, сорок».");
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
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала читайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]},
 debug:{bank,buildTRKI,resolve,numRu,cf,STRS,ITEMS,VFH,HUN,tForm,KT}
};
});

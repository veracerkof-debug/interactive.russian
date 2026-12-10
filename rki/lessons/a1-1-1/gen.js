/* Генераторы урока A1-1.1: тренажёр (набор строится один раз с зерном 11), тест урока (18 вопросов) и «Формат ТРКИ».
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,tl}=E;
const KT=["Кто","Что"];
const isWho=w=>w[3]===0;
const ANIMAL=new Set(["кошка","собака","птица","рыба","мышь"]);
const kindOf=w=>ANIMAL.has(P(w))?"animal":(isWho(w)?"person":"thing");
const byWho=(who)=>WORDS.filter(w=>isWho(w)===who);
const R=E.rng(11);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[Math.floor(R()*a.length)];
const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};            // перемешать варианты, найти верный
// Пропуски букв: только там, где подстановка любой другой буквы не даёт другого слова (проверено словарём pymorphy3); позиции в слове с нуля
const BL={"класс":[1],"доска":[3],"тетрадь":[2,3,5],"книга":[1],"ручка":[3],"учитель":[1,3],"студент":[1,3,5],"студентка":[1,3,5,6,7],"сестра":[2,3,4],"бабушка":[2,4,5],"дедушка":[4,5],"семья":[2],"комната":[5],"окно":[2],"дверь":[3],"ключ":[1],"телефон":[2,4],"лампа":[2,3],"магазин":[4],"машина":[4],"автобус":[1,2,4],"собака":[2],"птица":[3],"друг":[1],"подруга":[2,3],"врач":[1],"мальчик":[2,4],"девочка":[4,5],"человек":[2],"хлеб":[1],"молоко":[2],"яблоко":[1,2,4]};
const blankable=w=>!!BL[P(w)];
const blankOf=(w,pick)=>{const x=P(w),i=pick(BL[x]);return {x,i,c:x[i],q:x.slice(0,i)+"_"+x.slice(i+1)}};
// Слова, которые нельзя ставить в пары «нет, это не …» друг с другом (человек ⊃ врач; ребёнок ⊃ мальчик)
const HYPER=new Set(["человек","ребёнок"]);
const NEARFIX={"семья":["класс","комната"],"класс":["комната","школа"],"урок":["класс","книга"]};
const near=(w,pick)=>{const x=P(w);if(NEARFIX[x])return findW(pick(NEARFIX[x]));
 let c=WORDS.filter(v=>v!==w&&v[4]===w[4]&&kindOf(v)===kindOf(w)&&!HYPER.has(P(v))&&!NEARFIX[P(v)]);
 if(!c.length)c=WORDS.filter(v=>v!==w&&kindOf(v)===kindOf(w)&&!HYPER.has(P(v))&&!NEARFIX[P(v)]);
 return pick(c)};
const kindWhy=w=>{const x=P(w),k=kindOf(w);
 if(x==="человек")return Y("Слово «человек»: «Кто это?».","«человек» — «Кто это?» deb soʻraladi (kim?).","The word «человек» takes «Кто это?» (who?).");
 if(k==="thing")return Y(`«${x}» — не человек и не животное: «Что это?».`,`«${x}» — odam ham, hayvon ham emas: «Что это?» (nima?).`,`«${x}» is neither a person nor an animal: «Что это?» (what?).`);
 if(k==="animal")return Y(`«${x}» — животное: «Кто это?».`,`«${x}» — hayvon, lekin ruscha hayvon haqida «Кто?» deyiladi: «Кто это?».`,`«${x}» is an animal, but Russian asks «Кто?» about animals: «Кто это?».`);
 return Y(`«${x}» — человек: «Кто это?».`,`«${x}» — odam: «Кто это?» (kim?).`,`«${x}» is a person: «Кто это?» (who?).`)};
const C1=s=>s[0].toUpperCase()+s.slice(1);
function buildTR(){
 const out=[];const add=(g,o)=>out.push(Object.assign({g},o));
 // 1. Кто или что — каждое слово
 sh(WORDS).forEach((w,i)=>{const t=i%4,x=P(w);
  const q=t===0?`___ это? — Это ${x}.`:t===1?`А это ___? — Это ${x}.`:t===2?`— ___ это? — ${C1(x)}.`:[I("Qanday savol?","Which question?","Какой вопрос?"),`«${x}» — ___ это?`];
  add("kto",{t:"choice",q,o:["Кто","Что"],a:isWho(w)?0:1,why:kindWhy(w)})});
 // 2. Сортировка: слова в одном задании не повторяются
 const animals=WORDS.filter(w=>ANIMAL.has(P(w)));
 for(let k=0;k<8;k++){let who=sh(byWho(true)).slice(0,3);if(k%2===0){const an=pk(animals);who=[an,...sh(byWho(true).filter(w=>w!==an)).slice(0,2)]}
  const th=sh(byWho(false)).slice(0,3);
  const it=sh([...who,...th]).map(w=>[P(w),isWho(w)?0:1]);
  add("kto",{t:"sort",q:[I("Har bir soʻz uchun bosing:","For each word press:","Нажмите:"),"«Кто это?» / «Что это?»"],items:it,why:Y("О людях и животных спрашивают «Кто?», о вещах — «Что?».","Odamlar va hayvonlar haqida «Кто?», narsalar haqida «Что?» deb soʻraladi.","About people and animals we ask «Кто?», about things «Что?».")})}
 // 3. Подходит ли вопрос
 sh(WORDS).slice(0,14).forEach((w,i)=>{const ok=i%2===0;const q=ok?(isWho(w)?"Кто":"Что"):(isWho(w)?"Что":"Кто");
  add("kto",{t:"choice",q:[`«${q} это? — Это ${P(w)}»`,I("Shunday toʻgʻrimi?","Is this correct?","Так правильно?")],o:["Да, так","Нет, не так"],a:ok?0:1,why:kindWhy(w)})});
 // 4. Да / нет / не
 const pool=sh(WORDS.filter(w=>!HYPER.has(P(w))));let pi=0;const nx=()=>pool[pi++];
 const da=[];
 for(let i=0;i<10;i++){const w=nx(),x=P(w);da.push({t:"choice",q:`— Это ${x}? — ___, это ${x}.`,...mk(["Да","Нет","Не"],"Да"),why:Y(`«Да, это ${x}.» — так отвечают, когда верно.`,`«Да, это ${x}.» — toʻgʻri boʻlsa shunday javob beriladi (ha).`,`You say «Да, это ${x}.» when it is true.`)})}
 for(let i=0;i<12;i++){const w=nx(),x=P(w),v=P(near(w,pk));da.push({t:"choice",q:`— Это ${x}? — ___, это не ${x}. Это ${v}.`,...mk(["Да","Нет","Не"],"Нет"),why:Y(`«Нет, это не ${x}.» — так отвечают, когда не так.`,`«Нет, это не ${x}.» — notoʻgʻri boʻlsa shunday javob beriladi (yoʻq).`,`You say «Нет, это не ${x}.» when it is not true.`)})}
 for(let i=0;i<10;i++){const w=nx(),x=P(w),v=P(near(w,pk));da.push({t:"choice",q:`— Это ${x}? — Нет, это ___ ${x}. Это ${v}.`,...mk(["не","нет","есть"],"не"),why:Y(`«не» стоит перед словом: «Это не ${x}».`,`«не» soʻzdan OLDIN turadi: «Это не ${x}» (oʻzbekchada «emas» keyin keladi).`,`«не» goes before the word: «Это не ${x}».`)})}
 for(let i=0;i<6;i++){const w=nx(),x=P(w),good="Это "+x+".";
  const v=i%3;
  const bad=v===0?["Это есть "+x+".",C1(x)+" это."]:v===1?["Это "+x+" не.","Не это "+x+"."]:["Это "+x+" есть.","Это "+x+" не."];
  const why=v===0?Y(`В русском «Это ${x}» — без слова «есть».`,`Rus tilida «Это ${x}» deyiladi, «есть» kerak emas.`,`Russian says «Это ${x}», without «есть».`):
   v===1?Y(`«не» стоит перед словом, а не после: «Это не ${x}».`,`«не» soʻzdan OLDIN turadi, keyin emas.`,`«не» goes before the word, not after it.`):
   Y(`«Это ${x}» — без «есть» и без «не».`,`«Это ${x}» — «есть» va «не» siz.`,`«Это ${x}» — no «есть», no «не».`);
  const m=mk([good,...bad],good);da.push({t:"choice",q:I("Qaysi biri toʻgʻri?","Which is correct?","Как правильно?"),o:m.o,a:m.a,why})}
 sh(da).forEach(o=>add("da",o));
 // 5. Порядок слов
 const pool2=sh(WORDS.filter(w=>!HYPER.has(P(w))));let qi=0;const nx2=()=>pool2[qi++];
 for(let k=0;k<12;k++){const w=nx2(),v=nx2();const x=P(w),y=P(v);const m=k%5;
  if(m===0)add("ord",{t:"order",q:I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:["Это","не",x],a:"Это не "+x,end:".",why:Y("Порядок: «Это» + «не» + слово.","Tartib: «Это» + «не» + soʻz.","Order: «Это» + «не» + word.")});
  else if(m===1)add("ord",{t:"order",q:I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:["Это",x,"и",y],a:["Это "+x+" и "+y,"Это "+y+" и "+x],end:".",why:Y(`«и» соединяет слова: «Это ${x} и ${y}».`,`«и» («va») soʻzlarni bogʻlaydi: «Это ${x} и ${y}».`,`«и» («and») joins the words: «Это ${x} и ${y}».`)});
  else if(m===2)add("ord",{t:"order",q:I("Javob tuzing.","Make an answer.","Составьте ответ."),w:["Нет,","это","не",x+"."],a:"Нет, это не "+x+".",end:"",raw:1,why:Y("«Нет» + запятая + «это не» + слово.","«Нет» + vergul + «это не» + soʻz.","«Нет» + comma + «это не» + word.")});
  else if(m===3)add("ord",{t:"order",q:I("Javob tuzing.","Make an answer.","Составьте ответ."),w:["Да,","это",x+"."],a:"Да, это "+x+".",end:"",raw:1,why:Y("«Да» + запятая + «это» + слово.","«Да» + vergul + «это» + soʻz.","«Да» + comma + «это» + word.")});
  else{const ask=k%2===0;const mm=mk(["Это "+x+"?","Это "+x+"."],ask?"Это "+x+"?":"Это "+x+".");
   add("ord",{t:"choice",q:ask?I("Siz soʻrayapsiz. Qaysi gap toʻgʻri?","You are asking. Which sentence is correct?","Вы спрашиваете. Какое предложение правильно?"):I("Siz javob berayapsiz. Qaysi gap toʻgʻri?","You are answering. Which sentence is correct?","Вы отвечаете. Какое предложение правильно?"),o:mm.o,a:mm.a,why:Y("Вопрос — «?», ответ — точка.","Savol — «?», javob — nuqta.","A question ends with «?», an answer with a full stop.")})}}
 add("ord",{t:"order",q:I("Savol tuzing.","Make a question.","Составьте вопрос."),w:["это","Кто"],a:["Кто это","Это кто"],end:"?",why:Y("Сначала «Кто» или «Что», потом «это». (Можно и «Это кто?».)","Avval «Кто» yoki «Что», keyin «это». («Это кто?» ham toʻgʻri.)","First «Кто» or «Что», then «это». («Это кто?» is also fine.)")});
 add("ord",{t:"order",q:I("Savol tuzing.","Make a question.","Составьте вопрос."),w:["это","Что"],a:["Что это","Это что"],end:"?",why:Y("Сначала «Кто» или «Что», потом «это». (Можно и «Это что?».)","Avval «Кто» yoki «Что», keyin «это». («Это что?» ham toʻgʻri.)","First «Кто» or «Что», then «это». («Это что?» is also fine.)")});
 // 6. Буквы (только однозначные пропуски — см. BL)
 sh(WORDS.filter(blankable)).slice(0,14).forEach(w=>{const b=blankOf(w,pk);
  add("let",{t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),b.q],a:[b.c],ns:1,why:Y(ac(w[0])+".")})});
 // 7. Ударение
 sh(WORDS.filter(w=>/'/.test(w[0])&&!/ё/.test(w[0]))).slice(0,14).forEach(w=>{const x=P(w);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));if(vows.length<2)return;
  const at=w[0].indexOf("'")-1;const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);
  const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  add("let",{t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,why:Y("Правильно: "+right+".","Toʻgʻri: "+right+".","Correct: "+right+".")})});
 // 8. Перевод
 sh(WORDS).slice(0,16).forEach(w=>{const others=sh(WORDS.filter(v=>v!==w)).slice(0,2);add("tr",{t:"tr",w,opts:sh([w,...others]).map(v=>WORDS.indexOf(v))})});
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["kto","Кто? Что?","Kim? Nima?","Who? What?"],["da","Да, нет, не","Ha, yoʻq, emas","Yes, no, not"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
/* ---------- генератор заданий теста (18 вопросов; слова не повторяются) ---------- */
function buildTE(){
 const T=[];const W1=byWho(true),W0=byWho(false);const used=new Set();
 const fresh=(pool)=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=rnd(c.length?c:pool);used.add(P(w));return w};
 const kq=()=>{const w=fresh();return {k:"one",q:`___ это? — Это ${P(w)}.`,o:["Кто","Что"],a:isWho(w)?0:1,why:kindWhy(w)}};
 T.push(kq(),kq());
 {const w=fresh();T.push({k:"one",q:I(`«Это ${P(w)}» javobiga qaysi savol mos?`,`Which question fits the answer «Это ${P(w)}»?`,`Какой вопрос подходит к ответу «Это ${P(w)}»?`),o:["Кто это?","Что это?"],a:isWho(w)?0:1,why:kindWhy(w)})}
 {const a=sample(W1.filter(w=>!used.has(P(w))),3),b=sample(W0.filter(w=>!used.has(P(w))),2);[...a,...b].forEach(w=>used.add(P(w)));const o=shuffle([...a,...b]);T.push({k:"many",q:I("«Кто это?» deb soʻraladigan soʻzlarni tanlang.","Choose the words we ask about with «Кто это?».","Выберите слова, о которых спрашивают «Кто это?»"),o:o.map(P),a:o.map((w,i)=>isWho(w)?i:-1).filter(i=>i>=0),why:Y("О людях и животных спрашивают «Кто?»: "+a.map(P).join(", ")+".","Odamlar va hayvonlar haqida «Кто?» deb soʻraladi: "+a.map(P).join(", ")+".","We ask «Кто?» about people and animals: "+a.map(P).join(", ")+".")})}
 {const a=sample(W0.filter(w=>!used.has(P(w))),3),b=sample(WORDS.filter(w=>ANIMAL.has(P(w))&&!used.has(P(w))),1).concat(sample(W1.filter(w=>!ANIMAL.has(P(w))&&!used.has(P(w))),1));[...a,...b].forEach(w=>used.add(P(w)));const o=shuffle([...a,...b]);T.push({k:"many",q:I("«Что это?» deb soʻraladigan soʻzlarni tanlang.","Choose the words we ask about with «Что это?».","Выберите слова, о которых спрашивают «Что это?»"),o:o.map(P),a:o.map((w,i)=>isWho(w)?-1:i).filter(i=>i>=0),why:Y("О вещах спрашивают «Что?»: "+a.map(P).join(", ")+".","Narsalar haqida «Что?» deb soʻraladi: "+a.map(P).join(", ")+".","We ask «Что?» about things: "+a.map(P).join(", ")+".")})}
 for(let i=0;i<2;i++){const w=fresh(WORDS.filter(x=>!HYPER.has(P(x)))),v=near(w,rnd),x=P(w),y=P(v);T.push({k:"one",q:[`— Это ${x}? — Нет, это ${y}.`,I("Qanday javob toʻgʻri?","Which answer is correct?","Как правильно ответить?")],o:[`Нет, это не ${x}. Это ${y}.`,`Нет, это ${x} не. Это ${y}.`,`Не, это не ${y}.`],a:0,why:Y(`«Нет, это не ${x}. Это ${y}.»`,`«не» soʻzdan oldin turadi: «Нет, это не ${x}. Это ${y}.»`,`«не» goes before the word: «Нет, это не ${x}. Это ${y}.»`)})}
 {const w=fresh();const x=P(w);T.push({k:"one",q:I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o:[`Это есть ${x}.`,`Это ${x}.`,`${C1(x)} это.`],a:1,why:Y(`В русском «Это ${x}» — без слова «есть».`,`Rus tilida «Это ${x}» deyiladi, «есть» kerak emas.`,`Russian says «Это ${x}», without «есть».`)})}
 {const w=fresh(WORDS.filter(x=>!HYPER.has(P(x))));const x=P(w);T.push({k:"one",q:I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o:[`Это ${x} не.`,`Это не ${x}.`,`Не это ${x}.`],a:1,why:Y(`«не» стоит перед словом: «Это не ${x}».`,`«не» soʻzdan OLDIN turadi: «Это не ${x}».`,`«не» goes before the word: «Это не ${x}».`)})}
 {const w=fresh(),v=fresh();T.push({k:"one",q:I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o:[`Это ${P(w)} и ${P(v)}.`,`Это ${P(w)} есть ${P(v)}.`,`Это ${P(w)} ${P(v)}.`],a:0,why:Y("Слова соединяет «и».","Soʻzlarni «и» («va») bogʻlaydi.","«и» («and») joins the words.")})}
 {const w=fresh();T.push({k:"type",q:[`___ это? Это ${P(w)}.`,I("Yozing: Кто / Что","Type: Кто / Что","Впишите: Кто / Что")],a:[isWho(w)?"кто":"что"],why:kindWhy(w)})}
 {const w=fresh(WORDS.filter(blankable));const b=blankOf(w,rnd);T.push({k:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),b.q],a:[b.c],ns:1,why:Y(ac(w[0])+".")})}
 {const w=fresh(WORDS.filter(w=>/'/.test(w[0])&&!/ё/.test(w[0])&&[...P(w)].filter(c=>/[аеиоуыэюя]/.test(c)).length>=2));const x=P(w);const vows=[...x].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));const at=w[0].indexOf("'")-1;const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const others=sample(vows.map(v=>v[1]).filter(i=>i!==at),2).map(mark);const o=shuffle([mark(at),...others]);T.push({k:"one",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${x}»`],o,a:o.indexOf(mark(at)),ns:1,why:Y("Правильно: "+mark(at)+".","Toʻgʻri: "+mark(at)+".","Correct: "+mark(at)+".")})}
 for(let i=0;i<2;i++){const w=fresh();const o=sample(WORDS.filter(v=>v!==w),2);const op=shuffle([w,...o]);T.push({k:"one",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w)})}
 {const w=fresh();T.push({k:"one",q:I(`«Это ${P(w)}?» savolida ovoz qaysi soʻzda koʻtariladi?`,`In the question «Это ${P(w)}?» which word does the voice rise on?`,`В вопросе «Это ${P(w)}?» голос поднимается на слове…`),o:["Это",P(w)],a:1,why:Y("В вопросе без вопросительного слова голос поднимается на том слове, о котором спрашивают.","Soʻroq soʻzsiz savolda ovoz soʻralayotgan soʻzda koʻtariladi.","In a question without a question word, the voice rises on the word you ask about.")})}
 {const who=Math.random()<.5;const same=sample(byWho(who).filter(w=>!used.has(P(w))),3);const odd=rnd(byWho(!who).filter(w=>!used.has(P(w))));[...same,odd].forEach(w=>used.add(P(w)));const o=shuffle([...same,odd]);T.push({k:"one",q:I("Qaysi soʻz ortiqcha?","Which word is the odd one out?","Какое слово лишнее?"),o:o.map(P),a:o.indexOf(odd),why:Y(`${same.map(P).join(", ")} — ${who?"«Кто?»":"«Что?»"}, ${P(odd)} — ${who?"«Что?»":"«Кто?»"}.`,`${same.map(P).join(", ")} — ${who?"«Кто?»":"«Что?»"}, ${P(odd)} — ${who?"«Что?»":"«Кто?»"}.`,`${same.map(P).join(", ")} — ${who?"«Кто?»":"«Что?»"}, ${P(odd)} — ${who?"«Что?»":"«Кто?»"}.`)})}
 {const w=fresh(WORDS.filter(x=>!HYPER.has(P(x))));const x=P(w);T.push({k:"type",q:[`— Это ${x}? — … , это не ${x}.`,I("Yozing: Да / Нет","Type: Да / Нет","Впишите: Да / Нет")],a:["нет"],why:Y(`«Нет, это не ${x}.» — так отвечают, когда не так.`,`«Нет, это не ${x}.» — notoʻgʻri boʻlsa shunday javob beriladi (yoʻq).`,`You say «Нет, это не ${x}.» when it is not true.`)})}
 return T.slice(0,18);
}
const TRKI_TXT="Это класс. Это стол и стул. Это доска. Это не окно. Это дверь. Это учитель. Это студент и студентка. Это не врач.";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({k:"one",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Это стол и стул.",0,Y("В тексте: «Это стол и стул».","Matnda: «Это стол и стул».","In the text: «Это стол и стул»."));
 tf("Это окно.",1,Y("В тексте: «Это не окно. Это дверь».","Matnda: «Это не окно. Это дверь».","In the text: «Это не окно. Это дверь»."));
 tf("Это врач.",1,Y("В тексте: «Это не врач».","Matnda: «Это не врач».","In the text: «Это не врач»."));
 tf("Это учитель.",0,Y("В тексте: «Это учитель».","Matnda: «Это учитель».","In the text: «Это учитель»."));
 tf("Это собака.",1,Y("В тексте нет слова «собака». Значит, так в тексте не сказано.","Matnda «собака» soʻzi yoʻq. Demak, matnda bunday deyilmagan.","The word «собака» is not in the text. So the text does not say this."));
 const c=(q,o,a,why)=>T.push({k:"one",q,o,a,why});
 c("___ это? — Это врач.",["Кто","Что","Это"],0,Y("Врач — человек: «Кто?».","Shifokor — odam: «Кто?» (kim?).","A doctor is a person: «Кто?» (who?)."));
 c("___ это? — Это окно.",["Кто","Что","Это"],1,Y("Окно — вещь: «Что?».","Deraza — narsa: «Что?» (nima?).","A window is a thing: «Что?» (what?)."));
 c("— Это чай? — Нет, ___ чай. Это сок.",["это не","не это","это"],0,Y("«Нет, это не чай».","«Нет, это не чай».","«Нет, это не чай»."));
 c("Это стол ___ стул.",["и","не","есть"],0,Y("Слова соединяет «и».","Soʻzlarni «и» («va») bogʻlaydi.","«и» («and») joins the words."));
 c(I("«Это кошка.» javobiga savolni tanlang.","Choose the question for the answer «Это кошка.»","Выберите вопрос к ответу «Это кошка.»"),["Кто это?","Что это?"],0,Y("Кошка — животное: «Кто это?».","Mushuk — hayvon, lekin ruscha «Кто это?» deyiladi.","A cat is an animal, and Russian says «Кто это?»."));
 c(I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),["Это есть книга.","Это книга.","Книга это есть."],1,Y("«Это книга» — без слова «есть».","«Это книга» — «есть» siz.","«Это книга» — without «есть»."));
 c("— Это школа? — ___",["Да, это школа.","Да, это не школа.","Это школа да."],0,Y("Ответ «Да» — «Да, это школа».","«Да» javobi: «Да, это школа».","The answer «Да» is «Да, это школа»."));
 c(I("«Кто это?» savoliga javob boʻladigan soʻzni tanlang.","Choose the word that answers «Кто это?».","Выберите слово, которое отвечает на вопрос «Кто это?»"),["бабушка","дверь","сок"],0,Y("Бабушка — человек.","Buvi — odam.","A grandmother is a person."));
 T.push({k:"type",q:["— Это сок? — ___, это сок.",I("Yozing: Да / Нет","Type: Да / Нет","Впишите: Да / Нет")],a:["да"],why:Y("«Да, это сок.» — так отвечают, когда верно.","«Да, это сок.» — toʻgʻri boʻlsa shunday javob beriladi (ha).","You say «Да, это сок.» when it is true.")});
 return T;
}
/* задания «слово → перевод» строятся при показе: язык подсказок может меняться */
function resolve(q){
 if(q.t==="tr")return {t:"choice",q:I(`«${P(q.w)}» nimani anglatadi?`,`What does «${P(q.w)}» mean?`,`Что значит «${P(q.w)}»?`),o:q.opts.map(i=>tl(WORDS[i])),a:q.opts.indexOf(WORDS.indexOf(q.w)),why:Y(`${P(q.w)} — ${tl(q.w)}.`),tr:1,pl:1};
 if(q.tw)return {k:"one",q:I(`«${P(q.tw)}» nimani anglatadi?`,`What does «${P(q.tw)}» mean?`,`Что значит «${P(q.tw)}»?`),o:q.ow.map(i=>tl(WORDS[i])),a:q.a,why:Y(`${P(q.tw)} — ${tl(q.tw)}.`),isTr:1};
 return q;
}
return {
 trainer:{modes:MODES,mixN:20,mixAll:false,build:buildTR,resolve},
 test:{shuffle:true,modes:[
  {id:"lesson",label:Y("Тест урока","Dars testi","Lesson test"),build:buildTE},
  {id:"trki",label:Y("Формат ТРКИ","TRKI formati","TRKI format"),build:buildTRKI,record:false,
   note:Y("ТРКИ — Тест по русскому языку как иностранному. Сначала прочитайте текст, потом отвечайте на вопросы.","TRKI — «Chet til sifatida rus tili testi». Avval matnni oʻqing, keyin savollarga javob bering.","TRKI is the Test of Russian as a Foreign Language. Read the text first, then answer the questions."),
   meta:Y("формат ТРКИ · без подсказок до ответа","TRKI formati · javobgacha maslahatsiz","TRKI format · no hints before the answer")}
 ]}
};
});

/* Генераторы урока A1-5.6 (итог модуля A1-5): тренажёр (10 режимов + «Микс — 20»), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. Слова — только из словаря урока и предыдущих.
   Правило: в каждом задании ровно один верный ответ. Цены — в рублях, без героев («в России»), в реалистичных диапазонах (RANGE); герои — только в повторении «Что? / Кого?» и только в нейтральных парах (SUBJ_OF: нет «взрослый + подросток», «брат/сестра» только у тех, у кого они есть по канону, «друг/подруга» по полу). Неверные варианты — только известные формы (именительный падеж, ошибочное «+а»).
   Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress); в заданиях на форму и на ударение (ns:1) знаки не подставляются.
   Ступень Л1: в инструкциях рядом с родным текстом — русские команды «Выберите», «Вставьте» (знак ударения — U+0301). */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const A=s=>s.replace(/'/g,"́");
const CH=A("Вы'берите"),VS=A("Вста'вьте");
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- данные ---------- */
const rubF=n=>{const a=n%100,b=n%10;return (a>=11&&a<=14)?"рублей":b===1?"рубль":(b>=2&&b<=4)?"рубля":"рублей"};
const FORMS=["рубль","рубля","рублей"];
const grp=n=>{const a=n%100,b=n%10;return (a>=11&&a<=14)?"11–14":b===1?"1":(b>=2&&b<=4)?"2–4":"5+"};
const SG=["хлеб","чай","сыр","пирог","пакет","билет","журнал","сахар","масло","мороженое"];
const PL=["цветы","билеты","ручки","тетради"];
const ITEMS=SG.concat(PL);
// реалистичные цены в рублях: [от, до]
const RANGE={хлеб:[20,70],чай:[20,100],сыр:[60,100],пирог:[30,100],пакет:[1,15],билет:[20,99],журнал:[30,100],сахар:[40,100],масло:[40,99],мороженое:[20,80],цветы:[50,100],билеты:[20,99],ручки:[5,60],тетради:[10,60]};
const inR=(it,n)=>n>=RANGE[it][0]&&n<=RANGE[it][1];
const isPl=x=>PL.includes(x);
const stV=x=>isPl(x)?"стоят":"стоит";
const NUMS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,20,21,22,23,24,25,30,31,32,33,34,40,41,42,44,45,50,51,52,53,54,60,62,70,71,72,80,90,100];
const pickIt=(n,pk)=>pk(ITEMS.filter(x=>inR(x,n)));          // товар, у которого такая цена бывает
const numFor=(it,pk)=>pk(NUMS.filter(n=>inR(it,n)));          // цена, которая бывает у товара
// дорого / дёшево: у каждого товара свой полюс (цена задана в самом задании)
const CHEAP=[["пакет",[3,5,10]],["хлеб",[20,22,25]],["чай",[20,21,25]],["ручка",[10,15,20]],["тетрадь",[10,20,25]],["мороженое",[20,25,30]]];
const DEAR=[["сыр",[90,100]],["цветы",[90,100]],["масло",[80,90,99]],["журнал",[90,100]],["билет",[90,99]],["сахар",[80,90,100]]];
const DD=CHEAP.map(x=>({it:x[0],pr:x[1],cheap:1})).concat(DEAR.map(x=>({it:x[0],pr:x[1],cheap:0})));
const whyRub=n=>{const f=rubF(n),g=grp(n);
 return Y(`${n} → ${f}. (…1 → рубль; …2, …3, …4 → рубля; остальные и 11–14 → рублей.)`,
  `${n} → ${f}. ${g==="11–14"?"11–14 — alohida: doim «рублей». ":""}(…1 → рубль; …2, …3, …4 → рубля; qolgan sonlar va 11–14 → рублей.)`,
  `${n} → ${f}. ${g==="11–14"?"11–14 is special: always «рублей». ":""}(…1 → рубль; …2, …3, …4 → рубля; the other numbers and 11–14 → рублей.)`)};
// платить: [Кто, индекс формы]
const PR=[["Я",0],["Ты",1],["Он",2],["Она",2],["Мы",3],["Вы",4],["Они",5],["Покупатель",2]];
const PAY=LESSON.verbs.find(v=>v[0]==="платить")[1];
// кто действует (повторение «Что? / Кого?»)
const SUBJ=["Ахмад","Нодира","Анна","Кейт","Алишер","Ержан","Мария"];
// объекты: [Кто?/Что?, вин. п., неправильная форма, тип, глаголы, кто может быть подлежащим]
const FEM=["Нодира","Анна","Кейт","Мария"],MAN=["Ахмад","Алишер","Ержан"];
const V_ALL=["видит","знает"],V_BUY=["видит","покупает"],V_PERS=["видит","знает","ждёт","слушает","спрашивает"];
const OBJ=[
 ["пирог","пирог","пирога","mi",V_BUY],["пакет","пакет","пакета","mi",V_BUY],["билет","билет","билета","mi",V_BUY],["шарф","шарф","шарфа","mi",V_BUY],["журнал","журнал","журнала","mi",V_BUY],["чек","чек","чека","mi",["видит"]],["магазин","магазин","магазина","mi",["видит","знает"]],
 ["молоко","молоко","молока","ni",V_BUY],["масло","масло","масла","ni",V_BUY],
 ["касса","кассу","касса","fi",["видит","знает"]],["цена","цену","цена","fi",["знает"]],["сумка","сумку","сумка","fi",V_BUY],["книга","книгу","книга","fi",V_BUY],["машина","машину","машина","fi",["видит"]],
 ["продавец","продавца","продавец","ma",V_PERS],["кассир","кассира","кассир","ma",V_PERS],["покупатель","покупателя","покупатель","ma",V_PERS],["брат","брата","брат","ma",V_PERS,["Нодира","Анна"]],["друг","друга","друг","ma",V_PERS,MAN],["врач","врача","врач","ma",V_PERS],["сосед","соседа","сосед","ma",V_PERS],["учитель","учителя","учитель","ma",V_PERS],
 ["Нодира","Нодиру","Нодира","fa",V_PERS,["Анна","Кейт","Мария","Алишер"]],["Мария","Марию","Мария","fa",V_PERS,["Нодира","Анна","Кейт","Алишер"]],["Анна","Анну","Анна","fa",V_PERS,["Нодира","Кейт","Мария","Алишер"]],["мама","маму","мама","fa",V_PERS],["сестра","сестру","сестра","fa",V_PERS,["Алишер"]],["подруга","подругу","подруга","fa",V_PERS,FEM],["официантка","официантку","официантка","fa",V_PERS]
].map(x=>({nom:x[0],acc:x[1],bad:x[2],ty:x[3],vb:x[4],subj:x[5]||SUBJ}));
const subjFor=o=>o.subj.filter(x=>x!==o.nom);
// итог модуля A1-5: кроме существительных (5.1–5.3) — местоимения (5.4: он → его, она → её, они → их) и прилагательные (5.5: новый кассир → нового кассира, новая касса → новую кассу)
const PRON=[["он","его"],["она","её"],["они","их"]].map(x=>({nom:x[0],acc:x[1],bad:x[0],ty:"pr",vb:["видит","знает","слушает"],subj:SUBJ}));
const ADJ=[["новый кассир","нового кассира","am",V_PERS],["добрый врач","доброго врача","am",V_PERS],["новый продавец","нового продавца","am",V_PERS],["новая касса","новую кассу","af",["видит","знает"]],["красная сумка","красную сумку","af",V_BUY],["новая книга","новую книгу","af",V_BUY],["красный шарф","красный шарф","ai",V_BUY,"красного шарфа"],["красный пирог","красный пирог","ai",V_BUY,"красного пирога"]]
 .map(x=>({nom:x[0],acc:x[1],bad:x[4]||x[0],ty:x[2],vb:x[3],subj:SUBJ}));
const OBJ2=PRON.concat(ADJ);
const OBJA=OBJ.concat(OBJ2);
const ruleAcc=o=>o.ty==="pr"?Y(`Местоимение: ${o.nom} → ${o.acc} (он → его, она → её, они → их).`,`Olmosh: ${o.nom} → ${o.acc} (он → его, она → её, они → их).`,`Pronoun: ${o.nom} → ${o.acc} (он → его, она → её, они → их).`)
 :o.ty==="am"?Y(`Человек, м. р.: -ый → -ого, +а: ${o.nom} → ${o.acc}.`,`Odam, erkak jinsi: -ый → -ого, +а: ${o.nom} → ${o.acc}.`,`A person, masculine: -ый → -ого, +а: ${o.nom} → ${o.acc}.`)
 :o.ty==="af"?Y(`Ж. р.: -ая → -ую, -а → -у: ${o.nom} → ${o.acc}.`,`Ayol jinsi: -ая → -ую, -а → -у: ${o.nom} → ${o.acc}.`,`Feminine: -ая → -ую, -а → -у: ${o.nom} → ${o.acc}.`)
 :o.ty==="ai"?Y(`«Что?», м. р., не живое: не меняется: ${o.nom}.`,`«Что?», erkak jinsi, jonsiz: oʻzgarmaydi: ${o.nom}.`,`«Что?», masculine, a thing: does not change: ${o.nom}.`)
 :o.ty==="mi"||o.ty==="ni"?Y(`«Что?» — не живое, слово не меняется: ${o.nom}.`,`«Что?» — jonsiz narsa, soʻz oʻzgarmaydi: ${o.nom}.`,`«Что?» — a thing, the word does not change: ${o.nom}.`)
 :o.ty==="fi"?Y(`«Что?», ж. р.: -а → -у: ${o.nom} → ${o.acc}.`,`«Что?», ayol jinsi: -а → -у: ${o.nom} → ${o.acc}.`,`«Что?», feminine: -а → -у: ${o.nom} → ${o.acc}.`)
 :o.ty==="fa"?Y(`«Кого?», ж. р.: -а → -у, -я → -ю: ${o.nom} → ${o.acc}.`,`«Кого?», ayol jinsi: -а → -у, -я → -ю: ${o.nom} → ${o.acc}.`,`«Кого?», feminine: -а → -у, -я → -ю: ${o.nom} → ${o.acc}.`)
 :Y(`«Кого?», м. р.: ${o.nom} → ${o.acc}.`,`«Кого?», erkak jinsi: ${o.nom} → ${o.acc}.`,`«Кого?», masculine: ${o.nom} → ${o.acc}.`);
const STRS=["цена'","де'ньги","до'рого","ка'сса","ски'дка","сда'ча","плати'ть","рубля'","рубле'й","плачу'","пла'тишь","пла'тит","пла'тим","пла'тите","пла'тят"];
/* ---------- фабрика заданий: одни и те же типы для тренажёра (зерно) и теста (случайно) ---------- */
function bank(sh,pk){
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const B={};
 const coin=()=>pk([true,false]);
 const insF=I(CH+". Toʻgʻri shaklni tanlang.",CH+". Choose the correct form.",CH+". Выберите правильную форму.");
 // --- рубль: форма (выбор)
 B.rb=(n0,it0)=>{const n=n0||pk(NUMS);const it=it0||pickIt(n,pk);const r=rubF(n);const m=mk(FORMS.slice(),r);
  return {t:"choice",q:[insF,`${cap(it)} ${stV(it)} ${n} …`],o:m.o,a:m.a,ns:1,why:whyRub(n)}};
 // --- рубль: форма (ввод)
 B.rt=(n0,it0)=>{const n=n0||pk(NUMS);const it=it0||pickIt(n,pk);
  return {t:"type",q:[I(VS+". «рубль» soʻzini kerakli shaklda yozing.",VS+". Write «рубль» in the right form.",VS+". Впишите слово «рубль» в нужной форме."),`${cap(it)} ${stV(it)} ${n} …`],a:[rubF(n)],ns:1,why:whyRub(n)}};
 // --- стоит или стоят
 B.sk=(it0,mode0)=>{const it=it0||pk(ITEMS);const right=stV(it);const m=mk(["стоит","стоят"],right);const n=numFor(it,pk);
  const stmt=mode0!==undefined?mode0:coin();
  const q=stmt?`${cap(it)} … ${n} ${rubF(n)}.`:`Сколько … ${it}?`;
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),q],o:m.o,a:m.a,ns:1,
   why:isPl(it)?Y(`${it} — много предметов: стоят.`,`${it} — koʻplik: стоят.`,`${it} is plural: стоят.`):Y(`${it} — один предмет: стоит.`,`${it} — bitta narsa: стоит.`,`${it} is one thing: стоит.`)}};
 // --- дорого или дёшево: цена стоит в самом задании, у товара свой полюс; две формулировки
 B.dd=(d0,ph0)=>{const d=d0||pk(DD);const ph=ph0!==undefined?ph0:(coin()?0:1);const n=pk(d.pr);const cap_=cap(d.it);
  const word=d.cheap?"дёшево":"дорого";const other=d.cheap?"дорого":"дёшево";
  // ph 0: «Это не <противоположное>. Это …» → полюс; ph 1: «Это <полюс>. Это не …» → противоположное
  const ans=ph===0?word:other;const m=mk(["дорого","дёшево"],ans);
  const q=ph===0?`${cap_} — ${n} ${rubF(n)}. Это не ${other}. Это …`:`${cap_} — ${n} ${rubF(n)}. Это ${word}. Это не …`;
  return {t:"choice",q:[I(CH+". Soʻzni tanlang.",CH+". Choose the word.",CH+". Выберите слово."),q],o:m.o,a:m.a,ns:1,
   why:Y(`${n} ${rubF(n)} — это ${word}. «Не ${other}» ≈ «${word}» (почти то же).`,`${n} ${rubF(n)} — bu ${d.cheap?"arzon (дёшево)":"qimmat (дорого)"}. «Не ${other}» ≈ «${word}» (deyarli shu).`,`${n} ${rubF(n)} is ${d.cheap?"cheap (дёшево)":"expensive (дорого)"}. «Не ${other}» ≈ «${word}» (almost the same).`)}};
 // --- платить: форма
 B.pl=(p0)=>{const p=p0||pk(PR);const n=pk(NUMS);const right=PAY[p[1]];const others=[...new Set(PAY.filter((x,i)=>x!==right&&i!==p[1]))];
  const m=mk([right,...sh(others).slice(0,2)],right);
  return {t:"choice",q:[insF,`${p[0]} … ${n} ${rubF(n)}. (платить)`],o:m.o,a:m.a,ns:1,why:Y(`${p[0]} → ${right}.`,`${p[0]} → ${right}.`,`${p[0]} → ${right}.`)}};
 // --- Что? или Кого? (повторение модуля): выбор
 const okV=o=>pk(o.vb);
 B.ac=(o0)=>{const o=o0||pk(OBJA);const s=pk(subjFor(o));const v=okV(o);
  const same=o.ty==="mi"||o.ty==="ni"||o.ty==="ai";
  const opts=same?[o.nom,o.bad]:[o.acc,o.nom];
  const m=mk(opts,same?o.nom:o.acc);
  return {t:"choice",q:[insF,`${s} ${v} ___. (${o.nom})`],o:m.o,a:m.a,ns:1,why:ruleAcc(o)}};
 // --- Что? или Кого? (ввод)
 B.tw=(o0)=>{const pool=OBJ.filter(x=>x.ty!=="mi"&&x.ty!=="ni").concat(PRON);const o=o0||pk(pool);const s=pk(subjFor(o));const v=okV(o);
  return {t:"type",q:[I(VS+". Soʻzni kerakli shaklda yozing.",VS+". Write the word in the right form.",VS+". Впишите слово в нужной форме."),`${s} ${v} … (${o.nom})`],a:[o.acc],ns:1,why:ruleAcc(o)}};
 // --- порядок слов
 const ordQ=I("Soʻzlardan gap tuzing. Bosh harfli soʻzdan boshlang.","Make a sentence. Start with the word with a capital letter.","Составьте предложение. Начните со слова с большой буквы.");
 B.ord=(it0,k0)=>{const it=it0||pk(ITEMS);const q=k0!==undefined?k0===0:coin();
  if(q)return {t:"order",q:ordQ,w:["Сколько",stV(it),it],a:[`Сколько ${stV(it)} ${it}`,`Сколько ${it} ${stV(it)}`],end:"?",why:Y("Вопрос: «Сколько стоит …?» (можно и «Сколько … стоит?»).","Savol: «Сколько стоит …?» («Сколько … стоит?» ham boʻladi).","A question: «Сколько стоит …?» («Сколько … стоит?» is also possible).")};
  const n=numFor(it,pk);return {t:"order",q:ordQ,w:[cap(it),stV(it),String(n),rubF(n)],a:[`${cap(it)} ${stV(it)} ${n} ${rubF(n)}`],end:".",why:Y("Порядок: что — стоит — сколько — рубль.","Tartib: nima — стоит — qancha — рубль.","Order: what — стоит — how many — рубль.")}};
 // --- ударение
 B.st=(x)=>{x=x||pk(STRS);const raw=x.replace("'","");const at=x.indexOf("'")-1;
  const vows=[...raw].map((c,i)=>[c,i]).filter(([c])=>/[аеиоуыэюя]/.test(c));
  const mark=i=>raw.slice(0,i+1)+"́"+raw.slice(i+1);const right=mark(at);const others=sh(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);
  const sh_=/^(рубля|рублей)$/.test(raw);
  return {t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${raw}»`],o:sh([right,...others]),a:null,right,ns:1,nr:1,
   why:Y("Правильно: "+right+". "+(sh_?"У слов рубля, рублей ударение на окончании.":""),"Toʻgʻri: "+right+". "+(sh_?"рубля, рублей soʻzlarida urgʻu oxirida.":""),"Correct: "+right+". "+(sh_?"In рубля, рублей the stress is on the ending.":""))}};
 return B;
}
/* ---------- тренажёр (набор строится один раз с зерном) ---------- */
const R=E.rng(56);
const shT=a=>E.shR(R,a),pkT=a=>E.pkR(R,a);
const BT_=bank(shT,pkT);
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"],["rb","Рубль, рубля, рублей","Рубль, рубля, рублей","Рубль, рубля, рублей"],["rt","Впиши: рубль","Yozing: рубль","Type: рубль"],["sk","Стоит или стоят?","Стоит yoki стоят?","Стоит or стоят?"],["dd","Дорого или дёшево?","Дорого yoki дёшево?","Дорого or дёшево?"],["pl","Платить: форма","Платить: shakli","Платить: the form"],["ac","Что? или Кого?","Что? yoki Кого?","Что? or Кого?"],["tw","Впиши: Что? Кого?","Yozing: Что? Кого?","Type: Что? Кого?"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["st","Ударение","Urgʻu","Stress"]];
const sig=q=>JSON.stringify([q.q,Array.isArray(q.o)?q.o.slice().sort():q.w?q.w.slice().sort():"",q.a&&q.a.length?q.a:"",q.items||"",q.s||""]);
function buildTR(){
 const out=[];const seen=new Set();
 const addN=(g,n,fn)=>{let k=0,tries=0;while(k<n&&tries<3000){tries++;const o=fn(k);const sg=g+sig(o);if(seen.has(sg))continue;seen.add(sg);out.push(Object.assign({g},o));k++}};
 shT(WORDS).forEach(w=>{const others=shT(WORDS.filter(v=>v!==w&&tl(v)!==tl(w))).slice(0,2);out.push({g:"tr",t:"tr",w,opts:shT([w,...others]).map(v=>WORDS.indexOf(v))})});
 { // рубль: 14 разных чисел — по группам 1 / 2–4 / 5+ / 11–14
  const pool=shT([1,21,31,41,2,3,4,22,24,33,5,10,20,100]);
  pool.forEach(n=>out.push(Object.assign({g:"rb"},BT_.rb(n,pickIt(n,pkT))))) }
 { const pool=shT([11,12,13,14,1,2,3,5,21,34,40,52]);pool.forEach(n=>out.push(Object.assign({g:"rt"},BT_.rt(n,pickIt(n,pkT))))) }
 { const its=shT(ITEMS);its.slice(0,12).forEach((it,i)=>out.push(Object.assign({g:"sk"},BT_.sk(it,i%2===0)))) }
 { shT(DD).forEach((d,i)=>out.push(Object.assign({g:"dd"},BT_.dd(d,i%2)))) }
 addN("pl",12,i=>BT_.pl(PR[i%PR.length]));
 { const pool=shT(OBJ).slice(0,9).concat(shT(OBJ2).slice(0,5));pool.forEach(o=>out.push(Object.assign({g:"ac"},BT_.ac(o)))) }
 { const pool=shT(OBJ.filter(x=>x.ty!=="mi"&&x.ty!=="ni")).slice(0,9).concat(shT(PRON));pool.forEach(o=>out.push(Object.assign({g:"tw"},BT_.tw(o)))) }
 { const its=shT(ITEMS);for(let i=0;i<12;i++)out.push(Object.assign({g:"ord"},BT_.ord(its[i%its.length],i%2))) }
 shT(STRS).slice(0,14).forEach(x=>out.push(Object.assign({g:"st"},BT_.st(x))));
 return out;
}
/* ---------- тест урока: 17 вопросов (случайно) ---------- */
const shS=a=>shuffle(a),pkS=a=>rnd(a);
function buildTE(){
 const B=bank(shS,pkS);const T=[];
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w&&tl(v)!==tl(w)),2);const op=shuffle([w,...others]);T.push({t:"choice",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w),isTr:1,pl:1})}
 const add=fn=>{let o;for(let i=0;i<60;i++){o=fn();if(!T.some(x=>sig(x)===sig(o)&&x.t===o.t))break}T.push(o)};
 const g1=rnd([1,21,31,41,51,61]),g2=rnd([2,3,4,22,23,24,32,34,42]),g3=rnd([5,6,8,10,15,20,25,30,45,50,100]),g4=rnd([11,12,13,14]);
 const nn=shuffle([g1,g2,g3,g4]);
 const pr=shuffle(PR.slice());
 [()=>B.rb(nn[0]),()=>B.rb(nn[1]),()=>B.rb(nn[2]),()=>B.rb(nn[3]),()=>B.rt(rnd([1,2,3,4,21,22,31,33,41])),()=>B.rt(rnd([5,7,11,12,13,14,20,25,50,100])),
  ()=>B.sk(rnd(SG),true),()=>B.sk(rnd(PL),false),()=>B.dd(),()=>B.pl(pr[0]),()=>B.pl(pr[1]),()=>B.ac(pkS(OBJ)),()=>B.ac(pkS(OBJ2)),()=>B.tw(),()=>B.ord(),()=>B.st()].forEach(add);
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Это магазин в России. Здесь продавец и кассир. Хлеб стоит 37 рублей. Чай стоит 24 рубля. Сыр стоит 90 рублей. Это дорого! Покупатель покупает хлеб и чай. Он платит 100 рублей. Сдача — 39 рублей. Покупатель видит чек. Он говорит: «Спасибо!»";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({t:"choice",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 // порядок ответов намеренно непредсказуем: 0, 1, 0, 1, 1, 0
 tf("Хлеб стоит 37 рублей.",0,Y("В тексте: «Хлеб стоит 37 рублей».","Matnda: «Хлеб стоит 37 рублей».","In the text: «Хлеб стоит 37 рублей»."));
 tf("Сыр стоит 24 рубля.",1,Y("В тексте: «Чай стоит 24 рубля». Сыр — 90 рублей.","Matnda: «Чай стоит 24 рубля». Pishloq — 90 rubl.","In the text: «Чай стоит 24 рубля». The cheese is 90 roubles."));
 tf("Покупатель платит 100 рублей.",0,Y("В тексте: «Он платит 100 рублей».","Matnda: «Он платит 100 рублей».","In the text: «Он платит 100 рублей»."));
 tf("Сдача — 29 рублей.",1,Y("В тексте: «Сдача — 39 рублей».","Matnda: «Сдача — 39 рублей».","In the text: «Сдача — 39 рублей»."));
 tf("Здесь покупатель и официант.",1,Y("В тексте: «Здесь продавец и кассир».","Matnda: «Здесь продавец и кассир».","In the text: «Здесь продавец и кассир»."));
 tf("Покупатель видит чек.",0,Y("В тексте: «Покупатель видит чек».","Matnda: «Покупатель видит чек».","In the text: «Покупатель видит чек»."));
 const c=(q,o,a,why)=>T.push({t:"choice",p:P1,q,o,a,why});
 const W=(r,u,e)=>Y(r,u,e);
 c(["Где магазин?"],["В Узбекистане.","В России.","В Англии."],1,W("В тексте: «Это магазин в России».","Matnda: «Это магазин в России».","In the text: «Это магазин в России»."));
 c(["Сколько стоит чай?"],["24 рубля.","25 рублей.","37 рублей."],0,W("В тексте: «Чай стоит 24 рубля».","Matnda: «Чай стоит 24 рубля».","In the text: «Чай стоит 24 рубля»."));
 c(["Что стоит 90 рублей?"],["Хлеб.","Чай.","Сыр."],2,W("В тексте: «Сыр стоит 90 рублей».","Matnda: «Сыр стоит 90 рублей».","In the text: «Сыр стоит 90 рублей»."));
 c(["Что покупает покупатель?"],["Хлеб и сыр.","Хлеб и чай.","Чай и сыр."],1,W("В тексте: «Покупатель покупает хлеб и чай».","Matnda: «Покупатель покупает хлеб и чай».","In the text: «Покупатель покупает хлеб и чай»."));
 c(["Сколько платит покупатель?"],["39 рублей.","61 рубль.","100 рублей."],2,W("В тексте: «Он платит 100 рублей».","Matnda: «Он платит 100 рублей».","In the text: «Он платит 100 рублей»."));
 c(["Какая сдача?"],["39 рублей.","61 рубль.","24 рубля."],0,W("В тексте: «Сдача — 39 рублей».","Matnda: «Сдача — 39 рублей».","In the text: «Сдача — 39 рублей»."));
 c(["Что стоит 37 рублей?"],["Чай.","Хлеб.","Сыр."],1,W("В тексте: «Хлеб стоит 37 рублей».","Matnda: «Хлеб стоит 37 рублей».","In the text: «Хлеб стоит 37 рублей»."));
 c(["Кто в магазине?"],["Друг и брат.","Врач и учитель.","Продавец и кассир."],2,W("В тексте: «Здесь продавец и кассир».","Matnda: «Здесь продавец и кассир».","In the text: «Здесь продавец и кассир»."));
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
 debug:{bank,buildTRKI,resolve,OBJ,OBJ2,PR,STRS,NUMS,ITEMS,rubF,grp}
};
});

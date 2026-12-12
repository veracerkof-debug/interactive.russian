/* Генераторы урока A1-1.4: тренажёр (набор строится один раз с зерном 41), тест урока (18 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E (engine/README.md) и возвращает {trainer, test}. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,tl}=E;
const R=E.rng(41);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[Math.floor(R()*a.length)];
const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
// Страны: [называет, после «из», он, она, uz, en]
const C=[
 {n:"Узбекистан",g:"Узбекистана",m:"узбек",f:"узбечка",uz:"Oʻzbekiston",en:"Uzbekistan"},
 {n:"Россия",g:"России",m:"русский",f:"русская",uz:"Rossiya",en:"Russia"},
 {n:"Англия",g:"Англии",m:"англичанин",f:"англичанка",uz:"Angliya",en:"England"},
 {n:"США",g:"США",m:"американец",f:"американка",uz:"AQSH",en:"the USA"},
 {n:"Китай",g:"Китая",m:"китаец",f:"китаянка",uz:"Xitoy",en:"China"},
 {n:"Турция",g:"Турции",m:"турок",f:"турчанка",uz:"Turkiya",en:"Turkey"}
];
// Люди (имя, пол, номер страны): по таблице урока
const PEOPLE=[["Алишер","m",0],["Нодира","f",0],["Иван","m",1],["Ольга","f",1],["Том","m",2],["Кейт","f",2],["Майкл","m",3],["Элис","f",3],["Ван","m",4],["Мэй","f",4],["Мурат","m",5],["Айше","f",5]].map(([name,s,c])=>({name,s,c:C[c],he:s==="m"?"Он":"Она",nat:s==="m"?C[c].m:C[c].f,alt:s==="m"?C[c].f:C[c].m}));
const natOf=(c,s)=>s==="m"?c.m:c.f;
const gensOther=(c)=>C.filter(x=>x!==c).map(x=>x.g).filter(g=>g!==c.g);
// три варианта «после из»: верный, начальная форма (если отличается), форма другой страны
const opts3=(c)=>{const o=[c.g];if(c.n!==c.g)o.push(c.n);for(const g of sh(gensOther(c))){if(o.length>=3)break;if(!o.includes(g))o.push(g)}return o};
const whyG=c=>c.n===c.g?Y(`«США» после «из» не меняется: «из США».`,`«США» «из» dan keyin oʻzgarmaydi: «из США» (${c.uz}).`,`«США» does not change after «из»: «из США» (${c.en}).`):Y(`После «из» конец слова меняется: «${c.n}» → «из ${c.g}».`,`«из» dan keyin soʻz oxiri oʻzgaradi: «${c.n}» → «из ${c.g}» (${c.uz}).`,`After «из» the end of the word changes: «${c.n}» → «из ${c.g}» (${c.en}).`);
const whyN=(c,s)=>{const w=natOf(c,s);return s==="m"?Y(`Мужчина: «${w}». Женщина: «${c.f}».`,`Erkak: «${w}». Ayol: «${c.f}».`,`A man: «${w}». A woman: «${c.f}».`):Y(`Женщина: «${w}». Мужчина: «${c.m}».`,`Ayol: «${w}». Erkak: «${c.m}».`,`A woman: «${w}». A man: «${c.m}».`)};
const instrG=c=>I(c.n===c.g?"Mamlakat nomi oʻzgarmaydi. Toʻgʻri shaklni tanlang.":"Mamlakat nomi oʻzgaradi. Toʻgʻri shaklni tanlang.",c.n===c.g?"The country name does not change. Choose the correct form.":"The country name changes. Choose the correct form.","Выберите правильную форму.");
const C1=s=>s[0].toUpperCase()+s.slice(1);
// Пропуски букв: только там, где подстановка любой другой буквы не даёт другого слова; позиции в слове с нуля
const BL=[["Узбекистан",[6]],["Россия",[2,3]],["Англия",[1,3]],["Китай",[2,3]],["Турция",[2,3]],["узбек",[2,3]],["узбечка",[4,5]],["русский",[2,3]],["русская",[2,3]],["англичанин",[5,6]],["англичанка",[6,7]],["американец",[3,5,8]],["американка",[3,5,7]],["китаец",[2,4]],["китаянка",[2,6]],["турок",[2,3]],["турчанка",[3,6]]];
const STRESS=["Узбекиста'н","Росси'я","А'нглия","Кита'й","Ту'рция","узбе'к","узбе'чка","ру'сский","ру'сская","англича'нин","англича'нка","америка'нец","америка'нка","кита'ец","китая'нка","ту'рок","турча'нка"];
const letterQ=(pick)=>{const [x,pos]=pick(BL);const i=pick(pos);const c=x[i];const q=x.slice(0,i)+"_"+x.slice(i+1);return {x,c,q}};
const stressQ=(pick,shf)=>{const w=pick(STRESS);const x=w.replace("'","");const at=w.indexOf("'")-1;const vows=[...x].map((ch,i)=>[ch,i]).filter(([ch])=>/[аеиоуыэюя]/.test(ch));const mark=i=>x.slice(0,i+1)+"́"+x.slice(i+1);const right=mark(at);const others=shf(vows.map(v=>v[1]).filter(i=>i!==at)).slice(0,2).map(mark);return {x,right,others}};
function buildTR(){
 const out=[];const add=(g,o)=>out.push(Object.assign({g},o));
 // 1. «Откуда? Я из …» (14): 6 + 4 + 4
 sh(C).forEach(c=>{const m=mk(opts3(c),c.g);add("from",{t:"choice",q:[`${c.n} → Я из ___.`,instrG(c)],o:m.o,a:m.a,why:whyG(c)})});
 sh(PEOPLE).slice(0,4).forEach(p=>{const m=mk(opts3(p.c),p.c.g);add("from",{t:"choice",q:[`${p.name} — ${p.c.n}.`,`— Откуда ${p.name}? — ${p.name} из ___.`],o:m.o,a:m.a,why:whyG(p.c)})});
 sh(C).slice(0,4).forEach(c=>add("from",{t:"type",q:[I("Yozing:","Type:","Впишите:"),`${c.n} → Я из ___.`],a:[c.g.toLowerCase()],ns:1,why:whyG(c)}));
 // 2. Он и она (14): 6 + 4 + 4
 sh(C).forEach(c=>{const m=mk([c.f,c.m,pk(C.filter(x=>x!==c)).f],c.f);add("fm",{t:"choice",q:[`Он ${c.m}. Она — ___.`,I("Ayol uchun soʻz.","The word for a woman.","Слово для женщины.")],o:m.o,a:m.a,why:whyN(c,"m")})});
 sh(C).slice(0,4).forEach(c=>{const m=mk([c.m,c.f,pk(C.filter(x=>x!==c)).m],c.m);add("fm",{t:"choice",q:[`Она ${c.f}. Он — ___.`,I("Erkak uchun soʻz.","The word for a man.","Слово для мужчины.")],o:m.o,a:m.a,why:whyN(c,"f")})});
 sh(C).slice(0,4).forEach(c=>add("fm",{t:"type",q:[I("Yozing:","Type:","Впишите:"),`Он ${c.m}. Она — ___.`],a:[c.f],ns:1,why:whyN(c,"m")}));
 // 3. Страна и человек (14): 6 + 4 + 2 sort + 2
 sh(PEOPLE).slice(0,10).forEach(p=>{const m=mk([p.nat,p.alt,pk(C.filter(x=>x!==p.c))[p.s==="m"?"m":"f"]],p.nat);add("who",{t:"choice",q:[`${p.name} из ${p.c.g}. ${p.he} ___.`,I("Jadval boʻyicha: mamlakat → millat.","By the table: country → nationality.","По таблице: страна → национальность.")],o:m.o,a:m.a,why:whyN(p.c,p.s)})});
 for(let k=0;k<2;k++){const cs=sh(C).slice(0,3),ns=sh(C).slice(0,3).map((c,i)=>i%2?c.f:c.m);add("who",{t:"sort",q:[I("Har bir soʻz uchun bosing:","For each word press:","Нажмите:"),"«Кто э'то?» / «Что э'то?»"],items:sh([...cs.map(c=>[c.n,1]),...ns.map(w=>[w,0])]),why:Y("Страна — «Что?», человек (национальность) — «Кто?».","Mamlakat — «Что?», odam (millat) — «Кто?».","A country is «Что?», a person (nationality) is «Кто?».")})}
 for(let k=0;k<2;k++){const c=pk(C),isP=k===0;const x=isP?(R()<.5?c.m:c.f):c.n;add("who",{t:"choice",q:`___ это? — Это ${x}.`,o:["Кто","Что"],a:isP?0:1,why:isP?Y(`«${x}» — человек: «Кто э'то?».`,`«${x}» — odam: «Кто э'то?» (kim?).`,`«${x}» is a person: «Кто э'то?» (who?).`):Y(`«${x}» — страна: «Что э'то?».`,`«${x}» — mamlakat: «Что э'то?» (nima?).`,`«${x}» is a country: «Что э'то?» (what?).`)})}
 // 4. Вопрос и ответ (14): 5 + 5 + 4
 sh(C).slice(0,5).forEach(c=>{const g=c.g;const good=`Я из ${g}.`;
  const bad3=(c.n===g)?`Я есть из ${g}.`:`Я из ${c.n}.`;const mm=mk([good,`Да, я из ${g}.`,bad3],good);
  add("qa",{t:"choice",q:["— Откуда вы?",I("Qaysi javob toʻgʻri?","Which answer is correct?","Какой ответ верный?")],o:mm.o,a:mm.a,why:Y(`На «Откуда?» отвечаем «Я из …»: «${good}». «Да» здесь не нужно.`,`«Откуда?» savoliga «Я из …» deb javob beramiz: «${good}». Bu yerda «Да» kerak emas.`,`We answer «Откуда?» with «Я из …»: «${good}». «Да» is not needed here.`)})});
 const pp=sh(PEOPLE);
 for(let i=0;i<5;i++){const p=pp[i];const w=p.nat;
  if(i%2===0)add("qa",{t:"choice",q:[`— Вы ${w}? — ___, я ${w}.`,I("Soʻzni tanlang.","Choose the word.","Выберите слово.")],...mk(["Да","Нет","не"],"Да"),why:Y(`«Да, я ${w}.» — так отвечают, когда верно.`,`«Да, я ${w}.» — toʻgʻri boʻlsa shunday javob beriladi (ha).`,`You say «Да, я ${w}.» when it is true.`)});
  else{const o=p.s==="m"?C.filter(x=>x!==p.c)[0].m:C.filter(x=>x!==p.c)[0].f;add("qa",{t:"choice",q:[`— Вы ${w}? — Нет, я ___ ${w}. Я ${o}.`,I("Soʻzni tanlang.","Choose the word.","Выберите слово.")],...mk(["не","нет","есть"],"не"),why:Y(`«не» стоит перед словом: «я не ${w}».`,`«не» soʻzdan OLDIN turadi: «я не ${w}» (oʻzbekchada «emas» keyin keladi).`,`«не» goes before the word: «я не ${w}».`)})}}
 sh(C).slice(0,4).forEach(c=>{const m=mk(["Откуда ты?","Кто это?","Что это?"],"Откуда ты?");add("qa",{t:"choice",q:[`— ___ — Я из ${c.g}.`,I("Savolni tanlang.","Choose the question.","Выберите вопрос.")],o:m.o,a:m.a,why:Y("На «Я из …» отвечают на вопрос «Откуда ты?».","«Я из …» — «Откуда ты?» savoliga javob.","«Я из …» is the answer to «Откуда ты?».")})});
 // 5. Порядок слов (12)
 const oq=(w,a,end,why,raw)=>({t:"order",q:I("Gap tuzing.","Make a sentence.","Составьте предложение."),w,a,end,why,raw});
 const ppo=sh(PEOPLE),cco=sh(C);
 for(let k=0;k<12;k++){const c=cco[(k+(k>5?3:0))%6],p=ppo[k],m=k%6;
  if(m===0)add("ord",oq(["из","Я",c.g],"Я из "+c.g,".",whyG(c)));
  else if(m===1)add("ord",oq(k<6?["ты","Откуда"]:["вы","Откуда"],k<6?"Откуда ты":"Откуда вы","?",Y("Сначала «Откуда», потом «ты» («вы»).","Avval «Откуда», keyin «ты» («вы»).","First «Откуда», then «ты» («вы»).")));
  else if(m===2)add("ord",oq([p.name,"из",p.c.g],p.name+" из "+p.c.g,".",whyG(p.c)));
  else if(m===3)add("ord",oq(["не",p.he,p.nat],p.he+" не "+p.nat,".",Y("«не» стоит перед словом.","«не» soʻzdan oldin turadi.","«не» stands before the word.")));
  else if(m===4)add("ord",oq(["из","Вы",c.g],"Вы из "+c.g,"?",Y("Вопрос: «Вы из …?» — в конце «?».","Savol: «Вы из …?» — oxirida «?».","A question: «Вы из …?» — «?» at the end.")));
  else add("ord",{t:"order",q:I("Javob tuzing.","Make an answer.","Составьте ответ."),w:["Нет,","я","не",p.nat+"."],a:"Нет, я не "+p.nat+".",end:"",raw:1,why:Y("«Нет» + запятая + «я не» + слово.","«Нет» + vergul + «я не» + soʻz.","«Нет» + comma + «я не» + word.")})}
 // 6. Буквы и ударение (14): 7 + 7
 const LQ=sh(BL.flatMap(([x,pos])=>pos.map(i=>[x,i])));const seenL=new Set();const LQs=[];for(const [x,i] of LQ){if(LQs.length>=7)break;if(seenL.has(x))continue;seenL.add(x);LQs.push([x,i])}
 for(let k=0;k<7;k++){const [x,i]=LQs[k];const b={x,c:x[i],q:x.slice(0,i)+"_"+x.slice(i+1)};add("let",{t:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),b.q],a:[b.c],ns:1,why:Y(ac(STRESS.find(w=>w.replace("'","")===b.x)||b.x))})}
 const STs=sh(STRESS.filter(w=>(w.match(/[аеиоуыэюя]/g)||[]).length>=3)).slice(0,7);for(let k=0;k<7;k++){const s=stressQ(()=>STs[k],sh);add("let",{t:"choice",q:[I("Urgʻu qayerda?","Where is the stress?","Где ударение?"),`«${s.x}»`],o:sh([s.right,...s.others]),a:null,right:s.right,ns:1,nr:1,why:Y("Правильно: "+s.right+".","Toʻgʻri: "+s.right+".","Correct: "+s.right+".")})}
 // 7. Слова и перевод (15)
 WORDS.forEach(w=>{const others=sh(WORDS.filter(v=>v!==w)).slice(0,2);add("tr",{t:"tr",w,opts:sh([w,...others]).map(v=>WORDS.indexOf(v))})});
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["from","Откуда? Я из …","Qayerdan? Я из …","Where from? Я из …"],["fm","Он и она","Он va она","Он and она"],["who","Страна и человек","Mamlakat va odam","Country and person"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["ord","Порядок слов","Soʻzlar tartibi","Word order"],["let","Буквы и ударение","Harflar va urgʻu","Letters and stress"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
/* ---------- генератор заданий теста (18 вопросов) ---------- */
function buildTE(){
 const T=[];
 const cs=shuffle(C);const used=new Set();
 const fc=()=>{const c=cs.find(x=>!used.has(x.n))||rnd(C);used.add(c.n);return c};
 for(let i=0;i<3;i++){const c=fc();T.push({k:"one",q:[`${c.n} → Я из ___.`,instrG(c)],o:opts3(c),a:0,why:whyG(c)})}
 T.push({k:"one",q:[I("«Я из Росси'и.» — qaysi savolga javob?","Which question does «Я из Росси'и.» answer?","Какой вопрос к ответу «Я из Росси'и.»?")],o:["Откуда ты?","Кто это?","Что это?"],a:0,why:Y("На «Я из …» отвечают на вопрос «Откуда ты?».","«Я из …» — «Откуда ты?» savoliga javob.","«Я из …» is the answer to «Откуда ты?».")});
 for(let i=0;i<2;i++){const c=fc();T.push({k:"one",q:[`Он ${c.m}. Она — ___.`,I("Ayol uchun soʻz.","The word for a woman.","Слово для женщины.")],o:[c.f,c.m,rnd(C.filter(x=>x!==c)).f],a:0,why:whyN(c,"m")})}
 {const c=fc();T.push({k:"one",q:[`Она ${c.f}. Он — ___.`,I("Erkak uchun soʻz.","The word for a man.","Слово для мужчины.")],o:[c.m,c.f,rnd(C.filter(x=>x!==c)).m],a:0,why:whyN(c,"f")})}
 for(let i=0;i<2;i++){const p=rnd(PEOPLE.filter(x=>!used.has("p"+x.name)));used.add("p"+p.name);T.push({k:"one",q:[`${p.name} из ${p.c.g}. ${p.he} ___.`,I("Jadval boʻyicha: mamlakat → millat.","By the table: country → nationality.","По таблице: страна → национальность.")],o:[p.nat,p.alt,rnd(C.filter(x=>x!==p.c))[p.s==="m"?"m":"f"]],a:0,why:whyN(p.c,p.s)})}
 {const c=rnd(C),oth=shuffle(C.filter(x=>x!==c));const three=oth.slice(0,3);const o=[...three.map(x=>x.n),c.m];T.push({k:"one",q:I("Qaysi soʻz ortiqcha?","Which word is the odd one out?","Какое слово лишнее?"),o,a:3,why:Y(`${three.map(x=>x.n).join(", ")} — страны («Что?»), «${c.m}» — человек («Кто?»).`,`${three.map(x=>x.n).join(", ")} — mamlakatlar («Что?»), «${c.m}» — odam («Кто?»).`,`${three.map(x=>x.n).join(", ")} are countries («Что?»), «${c.m}» is a person («Кто?»).`)})}
 {const a=sample(C,3),b=sample(C,2);const ws=shuffle([...a.map(c=>c.n),...b.map(c=>c.m)]);T.push({k:"many",q:I("Mamlakatlarni tanlang.","Choose the countries.","Выберите страны."),o:ws,a:ws.map((w,i)=>a.some(c=>c.n===w)?i:-1).filter(i=>i>=0),why:Y("Страны: "+a.map(c=>c.n).join(", ")+".","Mamlakatlar: "+a.map(c=>c.n).join(", ")+".","The countries: "+a.map(c=>c.n).join(", ")+".")})}
 {const c=rnd(C);T.push({k:"one",q:I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o:[`Я из ${c.g}.`,c.n===c.g?`Я есть из ${c.g}.`:`Я из ${c.n}.`,`Из я ${c.g}.`],a:0,why:whyG(c)})}
 {const c=rnd(C);T.push({k:"type",q:[`${c.n} → Я из ___.`,I("Yozing:","Type:","Впишите:")],a:[c.g.toLowerCase()],ns:1,why:whyG(c)})}
 {const c=rnd(C);T.push({k:"type",q:[`Он ${c.m}. Она — ___.`,I("Yozing:","Type:","Впишите:")],a:[c.f],ns:1,why:whyN(c,"m")})}
 {const p=rnd(PEOPLE);T.push({k:"one",q:[I("Qaysi javob toʻgʻri?","Which answer is correct?","Какой ответ верный?"),`— Вы ${p.nat}? — Нет, …`],o:[`я не ${p.nat}.`,`я ${p.nat} не.`,`не я ${p.nat}.`],a:0,why:Y(`«не» стоит перед словом: «я не ${p.nat}».`,`«не» soʻzdan OLDIN turadi: «я не ${p.nat}».`,`«не» goes before the word: «я не ${p.nat}».`)})}
 {const w=rnd(WORDS);const others=sample(WORDS.filter(v=>v!==w),2);const op=shuffle([w,...others]);T.push({k:"one",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w)})}
 {const b=letterQ(rnd);T.push({k:"type",q:[I("Harf qoʻying:","Insert the letter:","Вставьте букву:"),b.q],a:[b.c],ns:1,why:Y(ac(STRESS.find(w=>w.replace("'","")===b.x)||b.x))})}
 {const p=rnd(PEOPLE);const no=Math.random()<.5;const o=C.find(x=>x!==p.c);const ot=p.s==="m"?o.m:o.f;T.push({k:"type",q:[no?`— Вы ${p.nat}? — … , я не ${p.nat}. Я ${ot}.`:`— Вы ${p.nat}? — … , я ${p.nat}.`,I("Yozing: Да / Нет","Type: Да / Нет","Впишите: Да / Нет")],a:[no?"нет":"да"],why:no?Y(`«Нет, я не ${p.nat}.» — так отвечают, когда неверно.`,`«Нет, я не ${p.nat}.» — notoʻgʻri boʻlsa shunday javob beriladi (yoʻq).`,`You say «Нет, я не ${p.nat}.» when it is not true.`):Y(`«Да, я ${p.nat}.» — так отвечают, когда верно.`,`«Да, я ${p.nat}.» — toʻgʻri boʻlsa shunday javob beriladi (ha).`,`You say «Да, я ${p.nat}.» when it is true.`)})}
 return T.slice(0,18);
}
const TRKI_TXT="Это Ван. Он из Китая. Он китаец. Это Мэй. Она из Китая. Она китаянка. Это Мурат. Он турок. Он из Турции. Это Элис. Она американка. Она не из Англии. Она из США.";
function buildTRKI(){
 const T=[];
 const tf=(s,a,why)=>T.push({k:"one",p:TRKI_TXT,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Ван из Китая.",0,Y("В тексте: «Это Ван. Он из Китая».","Matnda: «Это Ван. Он из Китая».","In the text: «Это Ван. Он из Китая»."));
 tf("Мэй русская.",1,Y("В тексте: «Она китаянка».","Matnda: «Она китаянка».","In the text: «Она китаянка»."));
 tf("Мурат турок.",0,Y("В тексте: «Он турок».","Matnda: «Он турок».","In the text: «Он турок»."));
 tf("Элис из Англии.",1,Y("В тексте: «Она не из Англии. Она из США».","Matnda: «Она не из Англии. Она из США».","In the text: «Она не из Англии. Она из США»."));
 tf("Ван узбек.",1,Y("В тексте: «Он китаец». Слова «узбек» в тексте нет.","Matnda: «Он китаец». «узбек» soʻzi matnda yoʻq.","In the text: «Он китаец». The word «узбек» is not in the text."));
 const c=(q,o,a,why)=>T.push({k:"one",q,o,a,why});
 c("Мурат из ___.",["Турции","Турция","Китая"],0,Y("В тексте: «Он из Турции».","Matnda: «Он из Турции».","In the text: «Он из Турции»."));
 c("Мэй — ___.",["китаянка","китаец","американка"],0,Y("Мэй — женщина: «китаянка».","Mey — ayol: «китаянка».","Mey is a woman: «китаянка»."));
 c("___ из США.",["Мурат","Ван","Элис"],2,Y("В тексте: «Она из США» — это Элис.","Matnda: «Она из США» — bu Элис.","In the text: «Она из США» — this is Элис."));
 c("Это Элис. Она ___.",["американка","американец","китаянка"],0,Y("Элис — женщина: «американка».","Элис — ayol: «американка».","Элис is a woman: «американка»."));
 c("Мэй из ___.",["Китая","Китай","Турции"],0,Y("В тексте: «Она из Китая».","Matnda: «Она из Китая».","In the text: «Она из Китая»."));
 c("Ван ___ турок. Он китаец.",["не","нет","из"],0,Y("В тексте: «Он китаец». «не» стоит перед словом: «не турок».","Matnda: «Он китаец». «не» soʻzdan oldin turadi: «не турок».","In the text: «Он китаец». «не» goes before the word: «не турок»."));
 c("— Откуда Мурат? — ___",["Он из Турции.","Он из Китая.","Да, он из Турции."],0,Y("В тексте: «Он из Турции». На «Откуда?» «Да» не нужно.","Matnda: «Он из Турции». «Откуда?» ga «Да» kerak emas.","In the text: «Он из Турции». «Да» is not needed after «Откуда?»."));
 c(I("Matn boʻyicha: «Она из США.» — qaysi savolga javob?","By the text: which question does «Она из США.» answer?","Какой вопрос к ответу «Она из США.» (Элис)?"),["Откуда Элис?","Кто это?","Что это?"],0,Y("«Она из США» — ответ на «Откуда Элис?».","«Она из США» — «Откуда Элис?» savoliga javob.","«Она из США» answers «Откуда Элис?»."));
 T.push({k:"type",q:["— Откуда Мэй? — Она ___ Китая.",I("Soʻzni yozing (-dan)","Type the word (from)","Впишите слово")],a:["из"],why:Y("«Я из Китая»: слово «из» стоит перед страной.","«Я из Китая»: «из» mamlakatdan oldin turadi.","«Я из Китая»: «из» stands before the country.")});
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

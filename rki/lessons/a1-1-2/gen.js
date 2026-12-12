/* Генераторы урока A1-1.2: тренажёр (6 тем + «Микс — 20»; набор строится один раз с зерном 11), тест урока (18 вопросов) и «Формат ТРКИ» (14).
   Слово словаря: [ru, uz, en, род (0 он, 1 она, 2 оно), ситуация]. Фабрика получает помощники движка E и возвращает {trainer, test}. */
RKI.gen(function(E){
const {P,Y,I,shuffle,sample,rnd,WORDS,tl}=E;
const PRON=["Он","Она","Оно"],pr=g=>PRON[g].toLowerCase();
const gw=g=>WORDS.filter(w=>w[3]===g);
const SOFT=new Set(["словарь","тетрадь","дверь"]);                  // слова на -ь: род нужно запомнить
const isReg=w=>!SOFT.has(P(w))&&P(w)!=="папа";                       // «обычные»: род виден по последней букве
const PEOPLE=new Set(["студент","студентка","папа","мама"]);
const isWho=w=>PEOPLE.has(P(w));
// почему именно это местоимение (ru/uz/en)
const whyG=w=>{const x=P(w),g=w[3],p=pr(g),last=x.slice(-1);
 if(SOFT.has(x))return Y(`«${x}» — на -ь: род надо запомнить: ${p}.`,`«${x}» -ь bilan tugaydi: jinsni yodlash kerak: ${p}.`,`«${x}» ends in -ь: you must remember the gender: ${p}.`);
 if(x==="папа")return Y("«папа» — мужчина: он (хотя слово на -а).","«папа» — erkak: он (soʻz -а bilan tugasa ham).","«папа» is a man: он (although the word ends in -а).");
 if(x==="кафе")return Y("«кафе» — на -е: оно. Слово не изменяется.","«кафе» -е bilan tugaydi: оно. Soʻz oʻzgarmaydi.","«кафе» ends in -е: оно. The word does not change.");
 if(g===0)return Y(`«${x}» — на согласную: он.`,`«${x}» undosh bilan tugaydi: он.`,`«${x}» ends in a consonant: он.`);
 if(g===1)return Y(`«${x}» — на -${last}: она.`,`«${x}» -${last} bilan tugaydi: она.`,`«${x}» ends in -${last}: она.`);
 return Y(`«${x}» — на -${last}: оно.`,`«${x}» -${last} bilan tugaydi: оно.`,`«${x}» ends in -${last}: оно.`)};
const whyQ=w=>{const x=P(w),g=w[3];return Y(`«Вот ${pr(g)}» — это о слове «${x}»: ${x} — ${pr(g)}.`,`«Вот ${pr(g)}» — «${x}» soʻzi haqida: ${x} — ${pr(g)}.`,`«Вот ${pr(g)}» is about the word «${x}»: ${x} — ${pr(g)}.`)};
const KW=w=>isWho(w)?"Кто":"Что";
const COMBO=["Кто — он","Кто — она","Что — он","Что — она","Что — оно"];
const comboOf=w=>KW(w)+" — "+pr(w[3]);
const whyKto=w=>{const x=P(w);const a=isWho(w)?Y(`«${x}» — человек: «Кто?».`,`«${x}» — odam: «Кто?» (kim?).`,`«${x}» is a person: «Кто?» (who?).`):Y(`«${x}» — не человек и не животное: «Что?».`,`«${x}» — odam ham, hayvon ham emas: «Что?» (nima?).`,`«${x}» is neither a person nor an animal: «Что?» (what?).`);const b=whyG(w);return Y(a.ru+" "+b.ru,a.uz+" "+b.uz,a.en+" "+b.en)};
const C1=s=>s[0].toUpperCase()+s.slice(1);
function buildTR(E0,seed){
 const R=E.rng(seed||11);
 const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const pk=a=>a[Math.floor(R()*a.length)];
 const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
 const out=[];const add=(g,o)=>out.push(Object.assign({g},o));
 // 1. Он, она, оно: каждое слово (кроме одного), три формы
 sh(WORDS).slice(0,14).forEach((w,i)=>{const x=P(w),g=w[3],t=i%3;
  if(t===0){const m=mk(PRON,PRON[g]);add("pro",{t:"choice",q:`Это ${x}. ___ здесь.`,o:m.o,a:m.a,why:whyG(w)})}
  else if(t===1){const m=mk(PRON.map(s=>s.toLowerCase()),pr(g));add("pro",{t:"choice",q:`Где ${x}? — Вот ___.`,o:m.o,a:m.a,why:whyG(w)})}
  else{const m=mk(PRON,PRON[g]);add("pro",{t:"choice",q:[I("Qaysi olmosh?","Which pronoun?","Какое местоимение?"),`«${x}» — ___`],o:m.o,a:m.a,why:whyG(w)})}});
 // 2. По последней букве (8 заданий «какое слово — он/она/оно?») + слова-исключения (5)
 const reg=g=>gw(g).filter(isReg);
 const seqA=[0,1,2,0,1,2,0,1];const usedA=new Set();
 seqA.forEach(g=>{let c=sh(reg(g).filter(w=>!usedA.has(P(w))));if(!c.length)c=sh(reg(g));const right=c[0];usedA.add(P(right));
  const dis=[0,1,2].filter(k=>k!==g).map(k=>pk(reg(k)));const m=mk([right,...dis].map(P),P(right));
  add("end",{t:"choice",q:I(`Qaysi soʻzni «${pr(g)}» bilan almashtirish mumkin?`,`Which word can be replaced by «${pr(g)}»?`,`Какое слово можно заменить словом «${pr(g)}»?`),o:m.o,a:m.a,why:whyG(right)})});
 ["словарь","тетрадь","дверь","папа","кафе"].forEach(x=>{const w=WORDS.find(v=>P(v)===x);const m=mk(PRON,PRON[w[3]]);
  add("end",{t:"choice",q:[I("Istisno yoki yodlash kerak boʻlgan soʻz.","An exception, or a word to remember.","Исключение или слово, которое нужно запомнить."),`«${x}» — ___`],o:m.o,a:m.a,why:whyG(w)})});
 // 3. Вопрос и ответ: 7 «какой вопрос к ответу?» + 7 «какой ответ на вопрос?»
 const seqQ=[0,1,2,1,0,2,1,0,2,1,0,1,2,0];const qi={0:0,1:0,2:0};const pool=g=>sh(gw(g));const pools={0:pool(0),1:pool(1),2:pool(2)};
 seqQ.forEach((g,i)=>{const w=pools[g][qi[g]++%pools[g].length];const x=P(w);
  if(i%2===0){const dis=[0,1,2].filter(k=>k!==g).map(k=>pk(gw(k)));const qs=[w,...dis].map(v=>"Где "+P(v)+"?");const m=mk(qs,"Где "+x+"?");
   add("qa",{t:"choice",q:[`«Вот ${pr(g)}.»`,I("Qaysi savol mos?","Which question fits?","Какой вопрос подходит?")],o:m.o,a:m.a,why:whyQ(w)})}
  else{const ans=PRON.map(s=>"Вот "+s.toLowerCase()+".");const m=mk(ans,"Вот "+pr(g)+".");
   add("qa",{t:"choice",q:`— Где ${x}? — ___`,o:m.o,a:m.a,why:whyG(w)})}});
 // 4. Кто? Что? + он, она, оно (14 слов из 15)
 sh(WORDS).slice(0,14).forEach(w=>{const right=comboOf(w);const wrong=sh(COMBO.filter(c=>c!==right)).slice(0,3);const m=mk([right,...wrong],right);
  add("kto",{t:"choice",q:[I("Kim yoki nima? Qaysi olmosh?","Who or what? Which pronoun?","Кто или что? Какое местоимение?"),`«${P(w)}»`],o:m.o,a:m.a,why:whyKto(w)})});
 // 5. Так или не так: 7 верных, 7 с ошибкой в местоимении
 const okF=sh([1,1,1,1,1,1,1,0,0,0,0,0,0,0]);
 sh(WORDS).slice(0,14).forEach((w,i)=>{const x=P(w),g=w[3];const ok=okF[i]===1;const g2=ok?g:pk([0,1,2].filter(k=>k!==g));
  const q=i%4<2?`«Это ${x}. ${PRON[g2]} здесь.»`:`«— Где ${x}? — Вот ${pr(g2)}.»`;
  add("ok",{t:"choice",q:[q,I("Shunday toʻgʻrimi?","Is this correct?","Так правильно?")],o:["Да, так","Нет, не так"],a:ok?0:1,why:whyG(w)})});
 // 6. Слова и перевод (все слова)
 sh(WORDS).forEach(w=>{const others=sh(WORDS.filter(v=>v!==w)).slice(0,2);add("tr",{t:"tr",w,opts:sh([w,...others]).map(v=>WORDS.indexOf(v))})});
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["pro","Он, она, оно","Он, она, оно","Он, она, оно"],["end","По последней букве","Oxirgi harf boʻyicha","By the last letter"],["qa","Вопрос и ответ","Savol va javob","Question and answer"],["kto","Кто? Что? Он, она, оно?","Kim? Nima? Он, она, оно?","Who? What? Он, она, оно?"],["ok","Так или не так","Toʻgʻrimi yoki yoʻq","Right or wrong"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
/* ---------- тест урока (18 вопросов; слова стараемся не повторять) ---------- */
function buildTE(){
 const T=[];const used=new Set();
 const fresh=(pool)=>{pool=pool||WORDS;const c=pool.filter(w=>!used.has(P(w)));const w=rnd(c.length?c:pool);used.add(P(w));return w};
 const one=(q,o,a,why,more)=>T.push(Object.assign({k:"one",q,o,a,why},more||{}));
 const optsP=(w,low)=>{const o=(low?PRON.map(s=>s.toLowerCase()):PRON.slice());return {o,a:w[3]}};
 // 1–3. Он, она, оно в предложении и в диалоге
 {const w=fresh(),x=P(w),r=optsP(w);one(`Это ${x}. ___ здесь.`,r.o,r.a,whyG(w))}
 {const w=fresh(),x=P(w),r=optsP(w,1);one(`— Где ${x}? — Вот ___.`,r.o,r.a,whyG(w))}
 {const w=fresh(),x=P(w),r=optsP(w);one(`Это ${x}. ___ там.`,r.o,r.a,whyG(w))}
 // 4–5. Выберите слова «она» / «оно»
 for(const g of [1,2]){const av=gw(g).filter(isReg).filter(w=>!used.has(P(w)));const rt=sample(av.length>=2?av:gw(g).filter(isReg),2);const dpool=[0,1,2].filter(k=>k!==g).flatMap(k=>gw(k).filter(isReg));const dav=dpool.filter(w=>!used.has(P(w)));const dis=sample(dav.length>=3?dav:dpool,3);[...rt,...dis].forEach(w=>used.add(P(w)));const o=shuffle([...rt,...dis]);
  T.push({k:"many",q:I(`«${pr(g)}» bilan almashtiriladigan soʻzlarni tanlang.`,`Choose the words that «${pr(g)}» replaces.`,`Выберите слова, которые заменяет «${pr(g)}».`),o:o.map(P),a:o.map((w,i)=>w[3]===g?i:-1).filter(i=>i>=0),why:Y(`«${pr(g)}»: ${rt.map(P).join(", ")}.`,`«${pr(g)}»: ${rt.map(P).join(", ")}.`,`«${pr(g)}»: ${rt.map(P).join(", ")}.`)})}
 // 6. Слово на -ь; 7. папа или кафе
 {const w=fresh(WORDS.filter(v=>SOFT.has(P(v)))),r=optsP(w);one([I("Eslab qolish kerak boʻlgan soʻz.","A word to remember.","Слово, которое нужно запомнить."),`«${P(w)}» — ___`],r.o,r.a,whyG(w))}
 {const w=fresh(WORDS.filter(v=>P(v)==="папа"||P(v)==="кафе")),r=optsP(w);one([I("Istisno.","An exception.","Исключение."),`«${P(w)}» — ___`],r.o,r.a,whyG(w))}
 // 8. Человек: Нодира / Ахмад
 {const f=Math.random()<.5;const nm=f?"Нодира":"Ахмад",st=f?"студентка":"студент";one(`Это ${nm}. ___ ${st}.`,PRON.slice(),f?1:0,f?Y("Нодира — девушка: она. Слово «студентка» тоже женское.","Nodira — qiz: она. «студентка» soʻzi ham ayol jinsida.","Nodira is a woman: она. The word «студентка» is feminine too."):Y("Ахмад — мужчина: он. Слово «студент» тоже мужское.","Ahmad — erkak: он. «студент» soʻzi ham erkak jinsida.","Ahmad is a man: он. The word «студент» is masculine too."))}
 // 9–10. Ввод: он, она, оно
 {const w=fresh(),x=P(w);T.push({k:"type",q:[`Это ${x}. ___ здесь.`,I("Yozing: он / она / оно","Type: он / она / оно","Впишите: он / она / оно")],a:[pr(w[3])],why:whyG(w)})}
 {const w=fresh(),x=P(w);T.push({k:"type",q:[`— Где ${x}? — Вот ___.`,I("Yozing: он / она / оно","Type: он / она / оно","Впишите: он / она / оно")],a:[pr(w[3])],why:whyG(w)})}
 // 11. Правильное предложение
 {const w=fresh(),x=P(w),g=w[3];const bad=[0,1,2].filter(k=>k!==g).map(k=>`Это ${x}. ${PRON[k]} здесь.`);const o=shuffle([`Это ${x}. ${PRON[g]} здесь.`,...bad]);
  one(I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),o,o.indexOf(`Это ${x}. ${PRON[g]} здесь.`),whyG(w),{ns:0})}
 // 12. Лишнее слово
 {const g=rnd([0,2]);const same=sample(gw(g).filter(isReg),3);const odd=rnd([0,1,2].filter(k=>k!==g).flatMap(k=>gw(k).filter(isReg)));[...same,odd].forEach(w=>used.add(P(w)));const o=shuffle([...same,odd]);
  one(I("Qaysi soʻz ortiqcha?","Which word is the odd one out?","Какое слово лишнее?"),o.map(P),o.indexOf(odd),Y(`${same.map(P).join(", ")} — ${pr(g)}; ${P(odd)} — ${pr(odd[3])}.`,`${same.map(P).join(", ")} — ${pr(g)}; ${P(odd)} — ${pr(odd[3])}.`,`${same.map(P).join(", ")} — ${pr(g)}; ${P(odd)} — ${pr(odd[3])}.`))}
 // 13. Кто/Что + он/она/оно
 {const w=fresh(),right=comboOf(w);const wrong=sample(COMBO.filter(c=>c!==right),3);const o=shuffle([right,...wrong]);one([I("Kim yoki nima? Qaysi olmosh?","Who or what? Which pronoun?","Кто или что? Какое местоимение?"),`«${P(w)}»`],o,o.indexOf(right),whyKto(w))}
 // 14–15. Перевод слов
 for(let i=0;i<2;i++){const w=fresh();const o=sample(WORDS.filter(v=>v!==w),2);const op=shuffle([w,...o]);T.push({k:"one",tw:w,ow:op.map(v=>WORDS.indexOf(v)),a:op.indexOf(w)})}
 // 16. Вопрос к ответу
 {const w=fresh(),g=w[3];const dis=[0,1,2].filter(k=>k!==g).map(k=>rnd(gw(k)));const qs=[w,...dis].map(v=>"Где "+P(v)+"?");const o=shuffle(qs);one([`«Вот ${pr(g)}.»`,I("Qaysi savol mos?","Which question fits?","Какой вопрос подходит?")],o,o.indexOf("Где "+P(w)+"?"),whyQ(w))}
 // 17. Ответ на вопрос из родного языка: «Mana u» / «Here it is»
 {const w=fresh(WORDS.filter(v=>["стол","словарь","книга","тетрадь","дверь","окно","слово","молоко","кафе","класс"].includes(P(v)))),x=P(w),g=w[3];
  const uz=w[1].charAt(0).toUpperCase()+w[1].slice(1);const en=w[2];
  one([I(`Ruscha qanday aytiladi: «${uz} qayerda? — Mana u.»`,`How do you say it in Russian: «Where is the ${en}? — Here it is.»`,`Как сказать по-русски: «Где ${x}? — Вот …»`),`— Где ${x}? — ___`],["Вот он.","Вот она.","Вот оно."],g,whyG(w))}
 // 18. Ввод «Кто/Что» не берём (нет букв); вместо этого — «папа / мама»: пара
 {const pairs=[["студент","студентка"],["друг","подруга"],["папа","мама"],["дедушка","бабушка"]];const p=rnd(pairs);const f=Math.random()<.5;const base=f?p[0]:p[1],right=f?p[1]:p[0];
  const wrongs=sample(["окно","стол","книга","слово","курс","молоко"],2);const o=shuffle([right,...wrongs]);
  one([I(`«${base}» ning juftini tanlang.`,`Choose the pair of «${base}».`,`Выберите пару к слову «${base}».`),`${base} → ___`],o,o.indexOf(right),Y(`${base} — ${f?"он":"она"}; пара: ${right} — ${f?"она":"он"}.`,`${base} — ${f?"он":"она"}; juftligi: ${right} — ${f?"она":"он"}.`,`${base} — ${f?"он":"она"}; its pair: ${right} — ${f?"она":"он"}.`))}
 return T.slice(0,18);
}
/* ---------- «Формат ТРКИ»: текст и 14 вопросов ---------- */
const TRKI_TXT="Это класс. Он здесь. Это окно и дверь. Оно здесь, а она там. Это Нодира. Она студентка. Это Ахмад. Он студент. Это мама и папа. Она здесь, а он там. Это кафе. Оно там.";
function buildTRKI(){
 const T=[];const P1=TRKI_TXT;
 const tf=(s,a,why)=>T.push({k:"one",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Это класс. Он здесь.",0,Y("В тексте: «Это класс. Он здесь».","Matnda: «Это класс. Он здесь».","In the text: «Это класс. Он здесь»."));
 tf("Это окно. Оно там.",1,Y("В тексте: «Оно здесь, а она там». Окно — здесь, дверь — там.","Matnda: «Оно здесь, а она там». Deraza — boʻsha yerda, eshik — oʻsha yerda.","In the text: «Оно здесь, а она там». The window is here, the door is there."));
 tf("Это дверь. Она там.",0,Y("В тексте: «Оно здесь, а она там». Дверь — там.","Matnda: «Оно здесь, а она там». Eshik — oʻsha yerda.","In the text: «Оно здесь, а она там». The door is there."));
 tf("Это мама. Она там.",1,Y("В тексте: «Она здесь, а он там». Мама — здесь, папа — там.","Matnda: «Она здесь, а он там». Ona — boʻsha yerda, ota — oʻsha yerda.","In the text: «Она здесь, а он там». Mum is here, dad is there."));
 tf("Это кафе. Оно там.",0,Y("В тексте: «Это кафе. Оно там».","Matnda: «Это кафе. Оно там».","In the text: «Это кафе. Оно там»."));
 const c=(q,o,a,why)=>{const s=shuffle(o.map((x,i)=>[x,i]));T.push({k:"one",p:P1,q,o:s.map(v=>v[0]),a:s.findIndex(v=>v[1]===a),why})};
 c("Это Нодира. ___ студентка.",["Он","Она","Оно"],1,Y("Нодира — девушка: она.","Nodira — qiz: она.","Nodira is a woman: она."));
 c("Это Ахмад. ___ студент.",["Он","Она","Оно"],0,Y("Ахмад — мужчина: он.","Ahmad — erkak: он.","Ahmad is a man: он."));
 c("— Где окно? — Вот ___.",["он","она","оно"],2,Y("Окно — оно.","Deraza — оно.","Окно is оно (it)."));
 c("— Где кафе? — ___ там.",["Он","Она","Оно"],2,Y("Кафе — оно.","Kafe — оно.","Кафе is оно (it)."));
 c("— Где папа? — ___ там.",["Он","Она","Оно"],0,Y("Папа — мужчина: он.","Papa — erkak: он.","Папа is a man: он."));
 c("— Где мама? — ___ здесь.",["Он","Она","Оно"],1,Y("Мама — она.","Mama — она.","Мама is она (she)."));
 c("— Где класс? — ___ здесь.",["Он","Она","Оно"],0,Y("Класс — он.","Sinf — он.","Класс is он (it)."));
 c("— Где дверь? — ___ там.",["Он","Она","Оно"],1,Y("Дверь — она.","Eshik — она.","Дверь is она (it)."));
 c(I("Qaysi soʻz uchun «оно» deymiz?","For which word do we say «оно»?","Про какое слово мы говорим «оно»?"),["окно","дверь","студент"],0,Y("Окно — оно.","Deraza — оно.","The window is «оно»."));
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
 ]},
 debug:{whyG,PRON}
};
});

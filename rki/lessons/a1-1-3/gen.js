/* Генераторы урока A1-1.3: тренажёр (набор строится один раз с зерном 13), тест урока (17 вопросов) и «Формат ТРКИ» (14 вопросов).
   Фабрика получает помощники движка E и возвращает {trainer, test}. Все русские слова — из словаря A1-0, A1-1.1 и этого урока. */
RKI.gen(function(E){
const {P,Y,I,ac,shuffle,sample,rnd,WORDS,findW,tl}=E;
const R=E.rng(13);
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pk=a=>a[Math.floor(R()*a.length)];
const mk=(o,r)=>{const s=sh(o);return {o:s,a:s.indexOf(r)}};
const mkE=(o,r)=>{const s=shuffle(o);return {o:s,a:s.indexOf(r)}};
const C1=s=>s[0].toUpperCase()+s.slice(1);
/* адресаты: [uz, en, ru, ответ] */
const TY=[
 ["Siz doʻstingizga murojaat qilyapsiz.","You speak to your friend.","Перед вами друг.","ты"],
 ["Siz dugonangizga murojaat qilyapsiz.","You speak to your (girl) friend.","Перед вами подруга.","ты"],
 ["Siz kichik ukangizga murojaat qilyapsiz.","You speak to your younger brother.","Перед вами младший брат.","ты"],
 ["Siz kichik singlingizga murojaat qilyapsiz.","You speak to your younger sister.","Перед вами младшая сестра.","ты"],
 ["Siz 8 yoshli oʻgʻil bolaga murojaat qilyapsiz.","You speak to a boy (8 years old).","Перед вами мальчик.","ты"],
 ["Siz oʻqituvchingizga murojaat qilyapsiz.","You speak to your teacher.","Перед вами учитель.","вы"],
 ["Siz shifokorga murojaat qilyapsiz.","You speak to a doctor.","Перед вами врач.","вы"],
 ["Siz notanish odamga murojaat qilyapsiz.","You speak to a stranger.","Перед вами незнакомый человек.","вы"],
 ["Siz ikki doʻstingizga (ikkalasiga birga) murojaat qilyapsiz.","You speak to two friends (both together).","Перед вами два друга.","вы"],
 ["Siz bir necha talabaga murojaat qilyapsiz.","You speak to several students.","Перед вами несколько студентов.","вы"]
];
const TYT=a=>I(a[0],a[1],a[2]);
const WHYTY=a=>a[3]==="ты"?Y("Свой человек — «ты».","Oʻzimizniki — «ты» (sen).","Your own person — «ты» (you, informal)."):Y("Учитель, врач, незнакомый человек, несколько людей — «вы».","Oʻqituvchi, shifokor, notanish odam, bir necha kishi — «вы» (siz).","A teacher, a doctor, a stranger, several people — «вы» (polite or plural).");
/* люди: имя, ответ-местоимение */
const PM=[["Ахмад","он"],["Алишер","он"],["Нодира","она"],["Мария","она"]];
const PW=a=>Y(`${a[0]} — ${a[1]==="он"?"мужчина":"женщина"}: «${a[1]}».`,`${a[0]} — ${a[1]==="он"?"erkak":"ayol"}: «${a[1]}».`,`${a[0]} is a ${a[1]==="он"?"man":"woman"}: «${a[1]}».`);
const GR=[["Нодира и Ахма'д","они"],["Алишер и Мари'я","они"],["Ахма'д и Али'шер","они"],["Я и Ахма'д","мы"],["Я и Нодира'","мы"],["Мы с Али'шером","мы"]].slice(0,5);
const GW=(a)=>a[1]==="они"?Y("Несколько людей, меня среди них нет — «они».","Bir necha odam, men ular orasida yoʻqman — «они» (ular).","Several people, and I am not among them — «они» (they)."):Y("Я и другой человек — «мы».","Men va boshqa odam — «мы» (biz).","I and another person — «мы» (we).");
const NM=["Нодира","Ахмад","Мария","Алишер"];
/* приветствие по адресату: [uz, en, ru, верно, ложные] */
const GF=[
 ["Siz doʻstingiz bilan uchrashdingiz.","You meet your friend.","Вы встретили друга.","Приве'т!",["До свида'ния!","Как вас зову'т?"]],
 ["Siz dugonangiz bilan uchrashdingiz.","You meet your (girl) friend.","Вы встретили подругу.","Приве'т!",["До свида'ния!","О'чень прия'тно."]],
 ["Siz oʻqituvchi bilan uchrashdingiz.","You meet your teacher.","Вы встретили учителя.","Здра'вствуйте!",["Приве'т!","До свида'ния!"]],
 ["Siz shifokor bilan uchrashdingiz.","You meet a doctor.","Вы встретили врача.","Здра'вствуйте!",["Приве'т!","О'чень прия'тно."]],
 ["Siz notanish odam bilan uchrashdingiz.","You meet a stranger.","Вы встретили незнакомого человека.","Здра'вствуйте!",["Приве'т!","До свида'ния!"]],
 ["Siz kichik ukangiz bilan uchrashdingiz.","You meet your younger brother.","Вы встретили брата.","Приве'т!",["До свида'ния!","Как вас зову'т?"]]
];
const GB=[
 ["Siz ketyapsiz. Xayrlashasiz.","You are leaving. You say goodbye.","Вы уходите. Вы прощаетесь.",["Здра'вствуйте!","О'чень прия'тно."]],
 ["Dars tugadi. Oʻqituvchiga xayr deysiz.","The lesson is over. You say goodbye to the teacher.","Урок окончен. Вы прощаетесь с учителем.",["Здра'вствуйте!","Как вас зову'т?"]],
 ["Siz doʻstingiz bilan xayrlashyapsiz.","You say goodbye to your friend.","Вы прощаетесь с другом.",["Приве'т!","О'чень прия'тно."]]
];
/* продолжение диалога: [реплика, верный ответ, ложные] */
const DL=[
 ["— Здра'вствуйте! Как вас зову'т?","Меня' зову'т Нодира'.",["О'чень прия'тно.","До свида'ния!"]],
 ["— Приве'т! Как тебя' зову'т?","Меня' зову'т Али'шер.",["Здра'вствуйте!","О'чень прия'тно."]],
 ["— Меня' зову'т Мари'я.","О'чень прия'тно.",["До свида'ния!","Я не врач."]],
 ["— Меня' зову'т Ахма'д. О'чень прия'тно.","О'чень прия'тно.",["Я не врач.","Здра'вствуйте!"]],
 ["— Здра'вствуйте!","Здра'вствуйте!",["До свида'ния!","О'чень прия'тно."]],
 ["— До свида'ния!","До свида'ния!",["Здра'вствуйте!","Как тебя' зову'т?"]]
];
/* слова, которые нельзя ставить рядом в вариантах перевода (дают одинаковый перевод или легко путаются) */
const CONF=[["ты","вы"],["как вас зовут","как тебя зовут"],["он","она"]];
const key=w=>P(w).replace(/'/g,"");
const PRON=new Set(["я","ты","вы","он","она","мы","они"]);
const grp=w=>PRON.has(key(w))?0:1;
const conflict=(a,b)=>CONF.some(c=>(c[0]===key(a)&&c[1]===key(b))||(c[1]===key(a)&&c[0]===key(b)));
const trOpts=(w,n)=>{const out=[w];for(const v of sh(WORDS)){if(out.length>=n)break;if(v===w||grp(v)!==grp(w)||out.some(o=>conflict(o,v)))continue;out.push(v)}return out};
const DD=[
 ["Doʻstlar uchrashdi. Qaysi dialog toʻgʻri?","Two friends meet. Which dialogue is correct?","Друзья встретились. Какой диалог правильный?","— Приве'т! — Приве'т!",["— Приве'т! — До свида'ния!","— Приве'т! — О'чень прия'тно."]],
 ["Talaba va oʻqituvchi uchrashdi. Qaysi dialog toʻgʻri?","A student meets a teacher. Which dialogue is correct?","Студент встретил учителя. Какой диалог правильный?","— Здра'вствуйте! — Здра'вствуйте!",["— Здра'вствуйте! — До свида'ния!","— Здра'вствуйте! — Я не врач."]],
 ["Doʻstlar ism soʻrashyapti. Qaysi dialog toʻgʻri?","Two friends ask names. Which dialogue is correct?","Друзья знакомятся. Какой диалог правильный?","— Как тебя' зову'т? — Меня' зову'т Нодира'.",["— Как тебя' зову'т? — О'чень прия'тно.","— Как тебя' зову'т? — До свида'ния!"]],
 ["Siz shifokordan ism soʻrayapsiz. Qaysi dialog toʻgʻri?","You ask a doctor for the name. Which dialogue is correct?","Вы спрашиваете имя врача. Какой диалог правильный?","— Как вас зову'т? — Меня' зову'т Ахма'д.",["— Как вас зову'т? — Я студе'нт.","— Как вас зову'т? — До свида'ния!"]],
 ["Ism aytildi. Qaysi dialog toʻgʻri?","A name was given. Which dialogue is correct?","Имя названо. Какой диалог правильный?","— Меня' зову'т Мари'я. — О'чень прия'тно.",["— Меня' зову'т Мари'я. — До свида'ния!","— Меня' зову'т Мари'я. — Я не врач."]],
 ["Xayrlashish. Qaysi dialog toʻgʻri?","Saying goodbye. Which dialogue is correct?","Прощание. Какой диалог правильный?","— До свида'ния! — До свида'ния!",["— До свида'ния! — Здра'вствуйте!","— До свида'ния! — Меня' зову'т Нодира'."]]
];
function buildTR(){
 const out=[];const add=(g,o)=>out.push(Object.assign({g},o));
 // 1. Ты или вы? (14): приветствие 6, местоимение 5, вопрос об имени 3
 sh(GF).forEach(x=>{const m=mk([x[3],...x[4]],x[3]);
  add("ty",{t:"choice",q:I(x[0]+" Qaysi soʻz?",x[1]+" Which word?",x[2]+" Что вы говорите?"),o:m.o,a:m.a,why:x[3]==="Приве'т!"?Y("Своему человеку: «Приве'т!».","Oʻzimizniki uchun: «Приве'т!» (salom).","To your own person: «Приве'т!» (hi)."):Y("Учителю, врачу, незнакомому человеку: «Здра'вствуйте!». «Приве'т» им не говорят.","Oʻqituvchiga, shifokorga, notanish odamga: «Здра'вствуйте!». Ularga «Приве'т» deyilmaydi.","To a teacher, a doctor, a stranger: «Здра'вствуйте!». We do not say «Приве'т» to them.")})});
 const ts=sh(TY);
 ts.slice(0,5).forEach(a=>add("ty",{t:"choice",q:[TYT(a),"___ здесь?"],o:["ты","вы"],a:a[3]==="ты"?0:1,why:WHYTY(a)}));
 ts.slice(5,8).forEach(a=>add("ty",{t:"choice",q:[TYT(a),"Как ___ зову'т?"],o:["тебя'","вас"],a:a[3]==="ты"?0:1,why:a[3]==="ты"?Y("Свой человек: «Как тебя зовут?».","Oʻzimizniki: «Как тебя зовут?».","Your own person: «Как тебя зовут?».") :Y("Вежливо: «Как вас зовут?».","Hurmat bilan: «Как вас зовут?».","Polite: «Как вас зовут?».")}));
 // 2. Он, она, они (14): имя 6, группа 4, ввод 4
 for(let k=0;k<6;k++){const a=PM[k%4];add("pro",{t:"choice",q:k<4?`${a[0]} здесь. ___ здесь.`:`Это ${a[0]}. ___ там.`,...mk(["он","она","они"],a[1]),why:PW(a)})}
 sh(GR).slice(0,4).forEach(a=>{const x=a[0];add("pro",{t:"choice",q:`${x} там. ___ там.`,...mk(["мы","они","он"],a[1]),why:GW(a)})});
 [PM[0],PM[2],PM[1],PM[3]].forEach(a=>add("pro",{t:"type",q:[I("Mos soʻzni yozing:","Type the pronoun:","Впишите слово:"),`— Где ${a[0]}? — ___ дома.`.replace("дома","там")],a:[a[1]],why:PW(a)}));
 // 3. Меня зовут… (14)
 NM.forEach(n=>{const m=mk([`Меня' зову'т ${n}.`,`Как вас зову'т?`,`О'чень прия'тно.`],`Меня' зову'т ${n}.`);add("zov",{t:"choice",q:[I("Qaysi gap javob boʻladi?","Which sentence is the answer?","Какое предложение — ответ?"),"— Как вас зову'т?"],o:m.o,a:m.a,why:Y("Ответ на вопрос об имени: «Меня зовут …».","Ism haqidagi savolga javob: «Меня зовут …».","The answer to a question about the name: «Меня зовут …».")})});
 NM.forEach(n=>add("zov",{t:"order",q:I("Gap tuzing.","Make a sentence.","Составьте предложение."),w:["Меня","зовут",n],a:[`Меня зовут ${n}`,`Меня ${n} зовут`],end:".",why:Y("Порядок: «Меня зовут» + имя.","Tartib: «Меня зовут» + ism.","Order: «Меня зовут» + name.")}));
 [["вас","учитель"],["тебя'","друг"]].forEach(x=>add("zov",{t:"choice",q:[x[1]==="учитель"?I("Siz oʻqituvchi bilan gaplashyapsiz.","You speak to a teacher.","Перед вами учитель."):I("Siz doʻstingiz bilan gaplashyapsiz.","You speak to a friend.","Перед вами друг."),"Как ___ зову'т?"],o:x[1]==="учитель"?["вас","тебя'"]:["тебя'","вас"],a:0,why:x[1]==="учитель"?Y("Вежливо: «Как вас зовут?».","Hurmat bilan: «Как вас зовут?».","Polite: «Как вас зовут?».") :Y("Свой человек: «Как тебя зовут?».","Oʻzimizniki: «Как тебя зовут?».","Your own person: «Как тебя зовут?».")}));
 [["Нодира","зовут","Меня ___ Нодира."],["Мария","зовут","Меня ___ Мария."]].forEach(x=>add("zov",{t:"type",q:[I("Soʻzni yozing:","Type the word:","Впишите слово:"),x[2]],a:[x[1]],why:Y("«Меня зовут …».","«Меня зовут …».","«Меня зовут …».")}));
 [["Ахмад"],["Алишер"]].forEach(x=>add("zov",{t:"type",q:[I("Soʻzni yozing:","Type the word:","Впишите слово:"),`— Как тебя' зову'т? — ___ зову'т ${x[0]}.`],a:["меня"],why:Y("О себе: «Меня зовут …».","Oʻzingiz haqida: «Меня зовут …».","About yourself: «Меня зовут …».")}));
 // 4. Приветствие (14): прощание 3, реплики 6, диалоги 6 (первые 5 — без повторов)
 sh(GB).forEach(x=>{const m=mk(["До свида'ния!",...x[3]],"До свида'ния!");add("dlg",{t:"choice",q:I(x[0]+" Qaysi soʻz?",x[1]+" Which word?",x[2]+" Что вы говорите?"),o:m.o,a:m.a,why:Y("Прощаемся: «До свидания!» — и «ты», и «вы».","Xayrlashamiz: «До свидания!» — «ты» ga ham, «вы» ga ham.","We say goodbye: «До свидания!» — to «ты» and to «вы».")})});
 DL.forEach(x=>{const m=mk([x[1],...x[2]],x[1]);add("dlg",{t:"choice",q:[I("Javobni tanlang.","Choose the reply.","Выберите ответ."),x[0]],o:m.o,a:m.a,why:Y(`Ответ: «${x[1]}».`)})});
 DD.forEach(x=>{const m=mk([x[3],...x[4]],x[3]);add("dlg",{t:"choice",q:I(x[0],x[1],x[2]),o:m.o,a:m.a,why:Y(`Правильно: ${x[3]}`)})});
 // 5. Слова и перевод: каждое слово один раз
 sh(WORDS).forEach(w=>{const op=sh(trOpts(w,3));add("tr",{t:"tr",w,opts:op.map(v=>WORDS.indexOf(v))})});
 return out;
}
const MODES=[["mix","Микс — 20 заданий","Aralash — 20 ta topshiriq","Mix — 20 tasks"],["ty","Ты или вы?","«ты» yoki «вы»?","«ты» or «вы»?"],["pro","Он, она, они…","Он, она, они…","Он, она, они…"],["zov","Меня зовут…","Меня зовут…","Меня зовут…"],["dlg","Приветствие","Salomlashish","Greetings"],["tr","Слова и перевод","Soʻzlar va tarjima","Words and translation"]];
/* ---------- тест урока: 17 вопросов ---------- */
function buildTE(){
 const T=[];const used=new Set();
 const fresh=(pool)=>{const c=pool.filter(w=>!used.has(key(w)));const w=rnd(c.length?c:pool);used.add(key(w));return w};
 const one=(q,o,a,why,extra)=>T.push(Object.assign({k:"one",q,o,a,why},extra||{}));
 const tw=()=>{const w=fresh(WORDS);const op=[w];for(const v of shuffle(WORDS)){if(op.length>=3)break;if(v===w||op.some(o=>conflict(o,v)))continue;op.push(v)}const o=shuffle(op);T.push({k:"one",tw:w,ow:o.map(v=>WORDS.indexOf(v)),a:o.indexOf(w)})};
 tw();tw();
 {const a=rnd(PM);const m=mkE(["он","она","они"],a[1]);one(`${a[0]} здесь. ___ здесь.`,m.o,m.a,PW(a))}
 {const a=rnd(GR);const m=mkE(["мы","они","он"],a[1]);one(`${a[0]} здесь. ___ здесь.`,m.o,m.a,GW(a))}
 {const x=rnd(GF.filter(g=>g[3]==="Приве'т!"));const m=mkE([x[3],...x[4]],x[3]);one(I(x[0]+" Qaysi soʻz?",x[1]+" Which word?",x[2]+" Что вы говорите?"),m.o,m.a,Y("Своему: «Приве'т!».","Oʻzimizniki: «Приве'т!».","To your own: «Приве'т!»."))}
 {const x=rnd(GF.filter(g=>g[3]!=="Приве'т!"));const m=mkE([x[3],...x[4]],x[3]);one(I(x[0]+" Qaysi soʻz?",x[1]+" Which word?",x[2]+" Что вы говорите?"),m.o,m.a,Y("Вежливо: «Здра'вствуйте!».","Hurmat bilan: «Здра'вствуйте!».","Politely: «Здра'вствуйте!»."))}
 {const x=rnd(GB);const m=mkE(["До свида'ния!",...x[3]],"До свида'ния!");one(I(x[0]+" Qaysi soʻz?",x[1]+" Which word?",x[2]+" Что вы говорите?"),m.o,m.a,Y("«До свидания!» — прощание.","«До свидания!» — xayrlashish.","«До свидания!» — goodbye."))}
 {const a=rnd(TY.filter(x=>x[3]==="вы"));const m=mkE(["вас","тебя'"],"вас");one([TYT(a),"Как ___ зовут?"],m.o,m.a,WHYTY(a))}
 {const a=rnd(TY.filter(x=>x[3]==="ты"));const m=mkE(["ты","вы"],"ты");one([TYT(a),"___ здесь?"],m.o,m.a,WHYTY(a))}
 {const yes=shuffle(["учитель","врач"]),no=sample(["друг","подруга","брат","сестра"],3);const o=shuffle([...yes,...no]);T.push({k:"many",q:I("Qaysi odamlarga odatda «вы» deyiladi?","Which people do we usually call «вы»?","Кому обычно говорят «вы»?"),o,a:o.map((x,i)=>yes.includes(x)?i:-1).filter(i=>i>=0),why:Y("Учителю и врачу — «вы». Другу, подруге, брату, сестре — «ты».","Oʻqituvchi va shifokorga — «вы». Doʻst, dugona, aka-uka, opa-singilga — «ты».","A teacher and a doctor — «вы». A friend, a brother, a sister — «ты».")})}
 {const m=mkE(["О'чень прия'тно.","До свида'ния.","Я не врач."],"О'чень прия'тно.");one(["— Меня' зову'т Мари'я.",I("Javob:","Reply:","Ответ:")],m.o,m.a,Y("После имени: «Очень приятно».","Ismdan keyin: «Очень приятно».","After a name: «Очень приятно»."))}
 {const n=rnd(NM);T.push({k:"type",q:[I("Soʻzni yozing:","Type the word:","Впишите слово:"),`Меня ___ ${n}.`],a:["зовут"],why:Y("«Меня зовут …».")})}
 {const a=rnd(PM);T.push({k:"type",q:[I("Mos soʻzni yozing:","Type the pronoun:","Впишите слово:"),`— Где ${a[0]}? — ___ там.`],a:[a[1]],why:PW(a)})}
 {const a=rnd(GR.filter(x=>x[1]==="они"));T.push({k:"type",q:[I("Mos soʻzni yozing:","Type the pronoun:","Впишите слово:"),`${a[0]} там. ___ там.`],a:["они"],why:GW(a)})}
 {const pr=["я","ты","он","она","мы","они","вы"],no=["брат","сестра","друг","подруга","мама","папа"];const o3=sample(pr,3),od=rnd(no);const o=shuffle([...o3,od]);one(I("Qaysi soʻz ortiqcha?","Which word is the odd one out?","Какое слово лишнее?"),o,o.indexOf(od),Y(`${o3.join(", ")} — местоимения; «${od}» — не местоимение.`,`${o3.join(", ")} — olmoshlar; «${od}» — olmosh emas.`,`${o3.join(", ")} are pronouns; «${od}» is not a pronoun.`),{ns:0})}
 {const m=mkE(["Я есть врач.","Я не врач.","Я врач не."],"Я не врач.");one(I("Toʻgʻri gapni tanlang.","Choose the correct sentence.","Выберите правильное предложение."),m.o,m.a,Y("«не» — перед словом, слова «есть» нет.","«не» — soʻzdan oldin, «есть» yoʻq.","«не» goes before the word; there is no «есть»."))}
 {const s=rnd([["Он врач.","Erkak shifokor.","He is a doctor.","Это мужчина. Он — врач."],["Она студентка.","Ayol (qiz) talaba.","She is a student.","Это женщина. Она — студентка."]]);const wr=s[0].startsWith("Он")?["Она врач.","Он студент."]:["Он студентка.","Она студент."];const m=mkE([s[0],...wr.slice(0,1),"Они там."],s[0]);one(I(s[1],s[2],s[3]),m.o,m.a,Y(`«${s[0]}»`,`«${s[0]}»`,`«${s[0]}»`),{ns:0})}
 return T.slice(0,17);
}
/* ---------- «Формат ТРКИ»: 14 вопросов к тексту ---------- */
const TRKI_TXT="— Здравствуйте! Меня зовут Нодира. Я студентка. Как вас зовут? — Здравствуйте! Меня зовут Ахмад. Я студент. — Очень приятно. — Очень приятно. Это Алишер. Он мальчик. Он здесь. — Это Мария. Она студентка. Она там. — До свидания!";
function buildTRKI(){
 const P1=TRKI_TXT;const T=[];
 const tf=(s,a,why)=>T.push({k:"one",p:P1,q:[`«${s}»`,I("Matnda shundaymi?","Is it so in the text?","Так ли в тексте?")],o:["Да, так","Нет, не так"],a,why});
 tf("Нодира студентка.",0,Y("В тексте: «Меня зовут Нодира. Я студентка».","Matnda: «Меня зовут Нодира. Я студентка».","In the text: «Меня зовут Нодира. Я студентка»."));
 tf("Ахмад студент.",0,Y("В тексте: «Меня зовут Ахмад. Я студент».","Matnda: «Меня зовут Ахмад. Я студент».","In the text: «Меня зовут Ахмад. Я студент»."));
 tf("Алишер мальчик.",0,Y("В тексте: «Это Алишер. Он мальчик».","Matnda: «Это Алишер. Он мальчик».","In the text: «Это Алишер. Он мальчик»."));
 tf("Мария врач.",1,Y("В тексте: «Это Мария. Она студентка».","Matnda: «Это Мария. Она студентка».","In the text: «Это Мария. Она студентка»."));
 tf("Мария здесь.",1,Y("В тексте: «Она там».","Matnda: «Она там».","In the text: «Она там»."));
 tf("Алишер здесь.",0,Y("В тексте: «Он здесь».","Matnda: «Он здесь».","In the text: «Он здесь»."));
 tf("Ахмад и Нодира: «Очень приятно».",0,Y("В тексте: «Очень приятно. — Очень приятно».","Matnda: «Очень приятно. — Очень приятно».","In the text: «Очень приятно. — Очень приятно»."));
 const c=(q,o,a,why)=>{const m=mkE(o,o[a]);T.push({k:"one",p:P1,q,o:m.o,a:m.a,why})};
 c("Кто мальчик?",["Нодира","Алишер","Мария"],1,Y("«Это Алишер. Он мальчик».","«Это Алишер. Он мальчик».","«Это Алишер. Он мальчик»."));
 c("Кто там?",["Алишер","Мария","Нодира"],1,Y("«Она там» — это Мария.","«Она там» — bu Mariya.","«Она там» is Maria."));
 c("Кто Мария?",["студент","студентка","врач"],1,Y("«Это Мария. Она студентка».","«Это Мария. Она студентка».","«Это Мария. Она студентка»."));
 c("Кто Алишер?",["мальчик","девочка","врач"],0,Y("«Это Алишер. Он мальчик».","«Это Алишер. Он мальчик».","«Это Алишер. Он мальчик»."));
 c(I("Matnning oxirida nima deyiladi?","What do they say at the end?","Что говорят в конце?"),["До свидания!","Привет!","Очень приятно."],0,Y("В конце: «До свидания!».","Oxirida: «До свидания!».","At the end: «До свидания!»."));
 T.push({k:"type",p:P1,q:["Нодира — ___.",I("Yozing: Нодира kim?","Type: who is Nodira?","Впишите слово:")],a:["студентка"],why:Y("«Я студентка».","«Я студентка».","«Я студентка».")});
 T.push({k:"type",p:P1,q:["— Меня ___ Нодира.",I("Matndagi soʻzni yozing:","Type the word from the text:","Впишите слово из текста:")],a:["зовут"],why:Y("«Меня зовут Нодира».","«Меня зовут Нодира».","«Меня зовут Нодира».")});
 return shuffle(T.slice(0,7)).concat(T.slice(7));
}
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

LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-2.3 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
/* ---------- глаголы II группы: формы настоящего времени (я, ты, он/она, мы, вы, они); ' — знак ударения ---------- */
LESSON.PRON=["я","ты","он / она","мы","вы","они"];
LESSON.VB=[
 {inf:"говорить",f:["говорю'","говори'шь","говори'т","говори'м","говори'те","говоря'т"],uz:"gapirmoq",en:"to speak"},
 {inf:"учить",f:["учу'","у'чишь","у'чит","у'чим","у'чите","у'чат"],uz:"oʻrganmoq",en:"to learn"},
 {inf:"смотреть",f:["смотрю'","смо'тришь","смо'трит","смо'трим","смо'трите","смо'трят"],uz:"qaramoq, koʻrmoq",en:"to watch"},
 {inf:"звонить",f:["звоню'","звони'шь","звони'т","звони'м","звони'те","звоня'т"],uz:"qoʻngʻiroq qilmoq",en:"to call"},
 {inf:"слышать",f:["слы'шу","слы'шишь","слы'шит","слы'шим","слы'шите","слы'шат"],uz:"eshitmoq",en:"to hear"},
 {inf:"стоять",f:["стою'","стои'шь","стои'т","стои'м","стои'те","стоя'т"],uz:"turmoq",en:"to stand"},
 {inf:"молчать",f:["молчу'","молчи'шь","молчи'т","молчи'м","молчи'те","молча'т"],uz:"jim boʻlmoq",en:"to be silent"}
];
LESSON.VB1={inf:"работать",f:["рабо'таю","рабо'таешь","рабо'тает","рабо'таем","рабо'таете","рабо'тают"]};   // I группа: только для сравнения
LESSON.STEM=[["говор","ю","ишь","ит","им","ите","ят"],["уч","у","ишь","ит","им","ите","ат"],["смотр","ю","ишь","ит","им","ите","ят"],["звон","ю","ишь","ит","им","ите","ят"],["слыш","у","ишь","ит","им","ите","ат"],["сто","ю","ишь","ит","им","ите","ят"],["молч","у","ишь","ит","им","ите","ат"]];
/* ---------- ударения: знак ставится при показе в тренажёре и тесте; в упражнениях — функцией LESSON.sx при загрузке ---------- */
(function(){
const W="университе'те кла'ссе шко'ле ма'ма па'па телефо'н подру'га учи'тель учи'тельница студе'нт студе'нтка по'вар инжене'р води'тель шко'ла больни'ца университе'т рестора'н кафе' окно' сло'во слова' хорошо' здра'вствуйте приве'т свида'ния о'чень прия'тно тебя' то'же ру'сский язы'к ру'сски узбе'кски англи'йски телеви'зор а'нна ахма'д мари'я али'шер ноди'ра ке'йт она' они' э'то меня' зову'т учу'сь учи'тесь профе'ссия уро'к вопро'с отве'т бу'ква ребёнок ла'мпа дива'н кни'га ру'чка су'мка тетра'дь доска' студе'нты врача' ма'льчик де'вочка челове'к ко'мната го'род у'лица маши'на авто'бус ба'бушка де'душка се'мья' вода' молоко' чай соба'ка ко'шка пти'ца ры'ба";
const extra=[];
W.split(" ").forEach(t=>{extra.push([t.replace(/'/g,""),t])});
LESSON.VB.concat([LESSON.VB1]).forEach(v=>{v.f.forEach(t=>extra.push([t.replace(/'/g,""),t]))});
[["говорить","говори'ть"],["учить","учи'ть"],["смотреть","смотре'ть"],["звонить","звони'ть"],["слышать","слы'шать"],["стоять","стоя'ть"],["молчать","молча'ть"],["работать","рабо'тать"],["учиться","учи'ться"],["свидания","свида'ния"]].forEach(e=>extra.push(e));
LESSON.stress={extra:extra};
const MAP=new Map();extra.forEach(([k,v])=>MAP.set(k,v));
// sx: расставляет знаки ударения в строке упражнения по тому же словарю (слова без знака, где ≥ 2 гласных)
LESSON.sx=s=>typeof s!=="string"?s:s.replace(/[А-ЯЁа-яё]+'?[А-ЯЁа-яё]*/g,t=>{if(t.indexOf("'")>=0)return t;const a=MAP.get(t.toLowerCase());if(!a)return t;const i=a.indexOf("'");return t.slice(0,i)+"'"+t.slice(i)});
})();
// sxd: рекурсивно ставит ударения во всех строках (массивы, объекты); sxe: то же для упражнения, кроме полей из noSX
LESSON.sxd=v=>typeof v==="string"?LESSON.sx(v):Array.isArray(v)?v.map(LESSON.sxd):v&&typeof v==="object"?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,LESSON.sxd(x)])):v;
LESSON.sxe=e=>{const sk=e.noSX||[];const o={};for(const k in e){if(k==="noSX")continue;o[k]=sk.includes(k)?e[k]:LESSON.sxd(e[k])}return o};
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Я: -ю или -у":["Я: -ю yoki -у","Я: -ю or -у"],"Окончания":["Qoʻshimchalar","Endings"],"Таблица глагола":["Feʼl jadvali","A verb table"],"Я, ты, мы, вы, они":["Я, ты, мы, вы, они","Я, ты, мы, вы, они"],
 "Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],"I или II?":["I yoki II?","I or II?"],"Вопрос и ответ":["Savol va javob","Question and answer"],"Нужная форма":["Kerakli shakl","The right form"],
 "Учу или учусь":["Учу yoki учусь","Учу or учусь"],"Найди ошибку":["Xatoni toping","Find the mistake"],"Порядок слов":["Soʻzlar tartibi","Word order"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],
 "Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],"Закончи диалог":["Dialogni tugatish","Finish the dialogue"],"Какой язык?":["Qaysi til?","Which language?"],"Диалог по телефону":["Telefon dialogi","A telephone dialogue"],
 "О друге":["Doʻst haqida","About a friend"],"Вопрос к ответу":["Javobga savol","A question for the answer"],"Таблица по памяти":["Jadval xotiradan","A table from memory"],"Комплексное: найди ошибки":["Murakkab topshiriq: xatolarni toping","Complex task: find the mistakes"],
 "Расскажи о себе":["Oʻzingiz haqingizda gapirib bering","Tell about yourself"],"Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: интервью":["Juftlikda: intervyu","In pairs: an interview"],
 "Устно: расскажи о себе":["Ogʻzaki: oʻzingiz haqingizda gapiring","Spoken: tell about yourself"],"В паре: телефонный разговор":["Juftlikda: telefon suhbati","In pairs: a phone call"],"В группе: опрос":["Guruhda: soʻrov","In a group: a survey"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Feʼllar","Til va soʻzlar","Uyda"],["Verbs","Language and words","At home"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Siz rus tilida gapirasizmi?","Dialogue 1. Do you speak Russian?"],["2-dialog. Telefon jiringlayapti","Dialogue 2. The phone is ringing"],["3-dialog. Siz nima koʻryapsiz?","Dialogue 3. What are you watching?"]];
LESSON.sitT=[["Sinfda","In the classroom"],["Uyda","At home"],["Universitetda","At the university"],["Kafeda","In the café"]];
LESSON.textT=["Oʻqiymiz: «Ахмад и Анна»","We read: «Ахмад и Анна»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Я":["men","I"],"Вы":["siz","you (polite)"],"я":["men","I"],"вы":["siz","you (polite)"],"ты":["sen","you (to a friend)"],"Ты":["sen","you (to a friend)"],"Мы":["biz","we"],"Они":["ular","they"],"Он / она":["u","he / she"],"мы":["biz","we"],"они":["ular","they"],"Кто":["kim","who"],"Что":["nima","what"],"не":["emas","not"],"и":["va","and"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
const EXW={"говорить":"Я говорю по-русски.","учить":"Я учу слова.","смотреть":"Я смотрю телевизор.","звонить":"Телефон звонит.","слышать":"Ты слышишь?","стоять":"Мы стоим здесь.","молчать":"Они молчат.","по-русски":"Я говорю по-русски.","по-узбекски":"Я говорю по-узбекски.","по-английски":"Я говорю по-английски.","русский язык":"Я учу русский язык.","слова":"Я учу слова.","телевизор":"Я смотрю телевизор.","фильм":"Мы смотрим фильм."};
LESSON.vocab.tags=(w,E)=>w[3]===0?`<span class="tag">${E.nat("feʼl","a verb","глагол")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line">${w[3]===0?`<span class="tag">${E.nat("feʼl","a verb","глагол")}</span> `:""}<span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["З","з"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ф","ф"],["Ч","ч"],["Ш","ш"],["Ы","ы"],["Ь","ь"],["Ю","ю"],["Я","я"]]};

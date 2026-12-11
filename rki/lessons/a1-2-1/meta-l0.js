LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-2.1 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Что делать?":["Nima qilish kerak?","What to do?"],"Кто? Что? Что делать?":["Кто? Что? Что делать?","Кто? Что? Что делать?"],"Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],
 "На каком языке?":["Qaysi tilda?","In which language?"],"Говорю, говоришь, говорит":["Men gapiraman, sen gapirasan, u gapiradi","I speak, you speak, he speaks"],"Лишнее слово":["Ortiqcha soʻz","The odd word"],
 "Порядок слов":["Soʻzlar tartibi","Word order"],"Вопрос и ответ":["Savol va javob","Question and answer"],"Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],"Нет, не …":["Yoʻq, … emas","No, not …"],
 "Закончи текст":["Matnni tugatish","Finish the text"],"Вопрос к ответу":["Javobga savol","A question for the answer"],"Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],
 "Анкета":["Anketa","A form"],"Диалог":["Dialog","Dialogue"],"О друге":["Doʻst haqida","About a friend"],"Расскажи о себе":["Oʻzingiz haqingizda gapirib bering","Tell about yourself"],
 "Записка соседу":["Qoʻshniga xat","A note to a neighbour"],"Перевод текста":["Matnni tarjima qilish","Translating a text"],
 "Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: вопросы о языках":["Juftlikda: tillar haqida savollar","In pairs: questions about languages"],
 "Устно: что делать?":["Ogʻzaki: nima qilish kerak?","Spoken: what to do?"],"В паре: знакомство соседей":["Juftlikda: qoʻshnilar tanishuvi","In pairs: neighbours meet"],
 "Устно: о себе и о друге":["Ogʻzaki: oʻzingiz va doʻstingiz haqida","Spoken: about yourself and a friend"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Nima qilish kerak?","Tilda va qanday","Yonimizdagi odamlar"],["What to do?","Language and how","People nearby"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Qoʻshnilar","Dialogue 1. Neighbours"],["2-dialog. Bogʻda (parkda)","Dialogue 2. In the park"],["3-dialog. Universitetda","Dialogue 3. At the university"]];
LESSON.sitT=[["Uyda","At home"],["Parkda","In the park"],["Universitetda","At the university"],["Qoʻshni","A neighbour"],["Doʻst","A friend"]];
LESSON.textT=["Oʻqiymiz: «Алишер, Ахмад, Анна и Кейт»","We read: «Алишер, Ахмад, Анна и Кейт»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Я":["men","I"],"Вы":["siz","you (polite)"],"Ты":["sen","you (friend)"],"я":["men","I"],"вы":["siz","you (polite)"],"ты":["sen","you (friend)"],"Кто":["kim","who"],"Что":["nima","what"],"Где":["qayerda","where"],"не":["emas","not"],"нет":["yoʻq","no"],"и":["va","and"],"немного":["biroz","a little"],"плохо":["yomon","badly"],"хорошо":["yaxshi","well"],"говорю":["gapiraman","I speak"],"говоришь":["gapirasan","you speak (friend)"],"говорит":["gapiradi","he, she speaks"],"говорите":["gapirasiz","you speak (polite)"],"по-русски":["ruscha","in Russian"],"по-узбекски":["oʻzbekcha","in Uzbek"],"по-английски":["inglizcha","in English"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим словам и формам)
LESSON.stress={extra:[["русски","ру'сски"],["узбекски","узбе'кски"],["английски","англи'йски"],["говорю","говорю'"],["говоришь","говори'шь"],["говорит","говори'т"],["говорите","говори'те"],["говорить","говори'ть"],
 ["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["нодира","ноди'ра"],["кейт","ке'йт"],["это","э'то"],["меня","меня'"],["зовут","зову'т"],["здравствуйте","здра'вствуйте"],["привет","приве'т"],["очень","о'чень"],["приятно","прия'тно"],
 ["школа","шко'ла"],["университет","университе'т"],["студент","студе'нт"],["студентка","студе'нтка"],["учитель","учи'тель"],["окно","окно'"],["книга","кни'га"],["слово","сло'во"],["урок","уро'к"],["вопрос","вопро'с"],["ответ","отве'т"],["хорошо","хорошо'"],["тоже","то'же"],["моя","моя'"],
 ["узбекистана","узбекиста'на"],["узбекистан","узбекиста'н"],["россии","росси'и"],["россия","росси'я"],["англии","а'нглии"],["англия","а'нглия"],["откуда","отку'да"],["узбек","узбе'к"],["узбечка","узбе'чка"],["русская","ру'сская"],["русский","ру'сский"],["англичанка","англича'нка"],["американец","америка'нец"],["американка","америка'нка"],["она","она'"],["они","они'"],["писать","писа'ть"],["слушать","слу'шать"],["соседка","сосе'дка"]]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=7;
const EXW={"делать":"Что делать?","читать":"Читать и писать.","писать":"Читать и писать.","говорить":"Я говорю по-русски.","слушать":"Слушать и читать.","учить":"Учить слово.","знать":"Знать слово.","по-русски":"Вы говорите по-русски?","по-узбекски":"Ахмад говорит по-узбекски.","по-английски":"Кейт говорит по-английски.","немного":"Я немного говорю по-русски.","плохо":"Кейт плохо говорит по-русски.","сосед":"Ахмад — мой сосед.","соседка":"Анна — моя соседка."};
LESSON.vocab.tags=(w,E)=>w[3]===0?`<span class="tag">${E.nat("nima qilish kerak? (-ть)","what to do? (-ть)","что делать? (-ть)")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
LESSON.keyboard={letters:[["А","а"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["З","з"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Х","х"],["Ч","ч"],["Ш","ш"],["Ь","ь"]]};

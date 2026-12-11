LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-2.5 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
"Отрицание «не»":["Inkor: «не»","Negation: «не»"],
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Глагол по переводу":["Tarjima boʻyicha feʼl","The verb from the translation"],"Окончания":["Qoʻshimchalar","Endings"],"Кто это делает":["Buni kim qiladi","Who does it"],
 "Глагол «рисовать»":["«рисовать» feʼli","The verb «рисовать»"],"Другие глаголы":["Boshqa feʼllar","Other verbs"],"Выбери форму":["Shaklni tanlang","Choose the form"],
 "Из какого глагола":["Qaysi feʼldan","From which verb"],"Вопрос и ответ":["Savol va javob","Question and answer"],"Закончи диалог":["Dialogni tugatish","Finish the dialogue"],
 "Лишнее слово":["Ortiqcha soʻz","The odd word"],"Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],"Да, я …":["Ha, men …","Yes, I …"],
 "Порядок слов":["Soʻzlar tartibi","Word order"],"Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],
 "Вопрос к ответу":["Javobga savol","A question for the answer"],"Закончи текст":["Matnni tugatish","Finish the text"],"Найди ошибку":["Xatoni toping","Find the mistake"],
 "Анкета":["Anketa","A form"],"О друге":["Doʻst haqida","About a friend"],"Комплексное: хобби":["Murakkab topshiriq: xobbi","Complex task: hobbies"],
 "Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: что ты любишь делать?":["Juftlikda: «Что ты любишь делать?»","In pairs: «Что ты любишь делать?»"],
 "Устно: расскажи о себе":["Ogʻzaki: oʻzingiz haqingizda gapiring","Spoken: tell about yourself"],"В паре: угадай хобби":["Juftlikda: xobbini toping","In pairs: guess the hobby"],
 "В группе: опрос":["Guruhda: soʻrovnoma","In a group: a survey"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Xobbi","Qanday gapiramiz","Kichik soʻzlar"],["Hobbies","How we say it","Small words"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Nima qilishni yaxshi koʻrasan?","Dialogue 1. What do you like to do?"],["2-dialog. Siz rasm chizasizmi?","Dialogue 2. Do you draw?"],["3-dialog. Qayerda sayr qilasan?","Dialogue 3. Where do you walk?"]];
LESSON.sitT=[["Parkda","In the park"],["Uyda","At home"],["Sinfda","In the classroom"],["Shaharda","In the city"],["Kafeda","In the café"]];
LESSON.textT=["Oʻqiymiz: «Анна, Ахмад и Нодира»","We read: «Анна, Ахмад и Нодира»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да":["ha","yes"],"Что":["nima","what"],"Где":["qayerda","where"],"Кто":["kim","who"],"Я":["men","I"],"Ты":["sen","you (friend)"],"Мы":["biz","we"],"Вы":["siz","you (polite)"],"Они":["ular","they"],"вы":["siz","you (polite)"],"люблю":["yaxshi koʻraman","I like"],"любишь":["yaxshi koʻrasan","you like"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам)
LESSON.stress={extra:[
 ["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["нодира","ноди'ра"],["кейт","ке'йт"],["это","э'то"],["меня","меня'"],["зовут","зову'т"],["она","она'"],["они","они'"],
 ["люблю","люблю'"],["любишь","лю'бишь"],["любите","лю'бите"],["любит","лю'бит"],["делать","де'лать"],["дома","до'ма"],["часто","ча'сто"],["иногда","ино'гда"],["вместе","вме'сте"],["очень","о'чень"],["хобби","хо'бби"],["хорошо","хорошо'"],["тоже","то'же"],
 ["рисовать","рисова'ть"],["танцевать","танцева'ть"],["путешествовать","путеше'ствовать"],["фотографировать","фотографи'ровать"],["гулять","гуля'ть"],
 ["рисую","рису'ю"],["рисуешь","рису'ешь"],["рисует","рису'ет"],["рисуем","рису'ем"],["рисуете","рису'ете"],["рисуют","рису'ют"],
 ["танцую","танцу'ю"],["танцуешь","танцу'ешь"],["танцует","танцу'ет"],["танцуем","танцу'ем"],["танцуете","танцу'ете"],["танцуют","танцу'ют"],
 ["путешествую","путеше'ствую"],["путешествуешь","путеше'ствуешь"],["путешествует","путеше'ствует"],["путешествуем","путеше'ствуем"],["путешествуете","путеше'ствуете"],["путешествуют","путеше'ствуют"],
 ["фотографирую","фотографи'рую"],["фотографируешь","фотографи'руешь"],["фотографирует","фотографи'рует"],["фотографируем","фотографи'руем"],["фотографируете","фотографи'руете"],["фотографируют","фотографи'руют"],
 ["гуляю","гуля'ю"],["гуляешь","гуля'ешь"],["гуляет","гуля'ет"],["гуляем","гуля'ем"],["гуляете","гуля'ете"],["гуляют","гуля'ют"],
 ["парк","па'рк"],["парке","па'рке"],["город","го'род"],["городе","го'роде"],["школе","шко'ле"],["школа","шко'ла"],["кафе","кафе'"],["класс","кла'сс"],["классе","кла'ссе"],
 ["ударение","ударе'ние"],["имя","и'мя"]
]};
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
const EXW={"рисовать":"Я люблю рисовать.","танцевать":"Я люблю танцевать.","путешествовать":"Я люблю путешествовать.","фотографировать":"Я люблю фотографировать.","гулять":"Я люблю гулять.","хобби":"Хобби: рисовать, гулять.","что ты любишь делать":"Что ты любишь делать?","дома":"Я рисую дома.","часто":"Я часто гуляю в парке.","очень":"Я очень люблю танцевать.","иногда":"Я иногда рисую дома.","вместе":"Мы вместе гуляем в парке."};
LESSON.vocab.tags=(w,E)=>w[3]===0?`<span class="tag">${E.nat("feʼl (infinitiv)","a verb (infinitive)","глагол")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// экранная клавиатура: буквы, нужные в заданиях на ввод (слова урока); пересчитывается скриптом самопроверки
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["Ж","ж"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ф","ф"],["Х","х"],["Ц","ц"],["Ч","ч"],["Ш","ш"],["Ь","ь"],["Я","я"]]};

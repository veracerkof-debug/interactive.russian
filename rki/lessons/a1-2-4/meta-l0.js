LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-2.4 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Любить: формы":["Любить: shakllar","Любить: forms"],"Хотеть: формы":["Хотеть: shakllar","Хотеть: forms"],"Мочь: формы":["Мочь: shakllar","Мочь: forms"],
 "Местоимение и форма":["Olmosh va shakl","Pronoun and form"],"Лишняя форма":["Ortiqcha shakl","The odd form"],"Формы глагола":["Feʼl shakllari","Forms of a verb"],
 "Вопрос и ответ":["Savol va javob","Question and answer"],"Скажи «нет»":["«Yoʻq» deng","Say «no»"],"Можно или нельзя":["Можно yoki нельзя","Можно or нельзя"],
 "Да, я …":["Ha, men …","Yes, I …"],"Порядок слов":["Soʻzlar tartibi","Word order"],"Диалоги по порядку":["Dialoglarni tartibga qoʻying","Dialogues in order"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],
 "Закончи предложения":["Gaplarni tugating","Finish the sentences"],"Расскажи о себе":["Oʻzingiz haqingizda yozing","Write about yourself"],"Мини-диалог":["Mini-dialog","A mini dialogue"],
 "Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: интервью":["Juftlikda: intervyu","In pairs: an interview"],"В паре: в кафе":["Juftlikda: kafeda","In pairs: in a café"],
 "Устно: расскажи о себе":["Ogʻzaki: oʻzingiz haqingizda gapiring","Spoken: tell about yourself"],"В паре: приглашение":["Juftlikda: taklif","In pairs: an invitation"],
 "Закончи текст":["Matnni tugating","Finish the text"],"Анкета для друга":["Doʻst uchun anketa","A questionnaire for a friend"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Uchta muhim feʼl","Harakatlar","Kichik soʻzlar"],["Three important verbs","Actions","Small words"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Oʻqishni yaxshi koʻrasizmi?","Dialogue 1. Do you like to read?"],["2-dialog. Nima xohlaysiz?","Dialogue 2. What do you want?"],["3-dialog. Ruscha gapira olasizmi?","Dialogue 3. Can you speak Russian?"]];
LESSON.sitT=[["Sinfda","In the classroom"],["Kafeda","In the café"],["Parkda","In the park"],["Uyda","At home"],["Kursda","At the course"]];
LESSON.textT=["Oʻqiymiz: «Анна и Ахмад»","We read: «Анна и Ахмад»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод (формы глаголов не переводим: они — предмет заданий)
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"да":["ha","yes"],"нет":["yoʻq","no"],"Я":["men","I"],"я":["men","I"],"Ты":["sen","you (ty)"],"ты":["sen","you (ty)"],"Вы":["siz","you (vy)"],"вы":["siz","you (vy)"],"Мы":["biz","we"],"мы":["biz","we"],"Они":["ular","they"],"они":["ular","they"],"не":["emas (feʼldan oldin)","not (before the verb)"],"и":["va","and"],"можно":["mumkin","may, allowed"],"нельзя":["mumkin emas","not allowed"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим формам и именам)
LESSON.stress={extra:[["люблю","люблю'"],["любишь","лю'бишь"],["любит","лю'бит"],["любим","лю'бим"],["любите","лю'бите"],["любят","лю'бят"],["хочу","хочу'"],["хочешь","хо'чешь"],["хочет","хо'чет"],["хотим","хоти'м"],["хотите","хоти'те"],["хотят","хотя'т"],["могу","могу'"],["можешь","мо'жешь"],["может","мо'жет"],["можем","мо'жем"],["можете","мо'жете"],["могут","мо'гут"],
 ["русски","ру'сски"],["здесь","зде'сь"],["тоже","то'же"],["молоко","молоко'"],["яблоко","я'блоко"],["вода","вода'"],["кафе","кафе'"],["книга","кни'га"],["друг","друг"],["подруга","подру'га"],["моя","моя'"],["она","она'"],["они","они'"],["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["кейт","ке'йт"],["меня","меня'"],["зовут","зову'т"],["здравствуйте","здра'вствуйте"],["свидания","свида'ния"],["курсе","ку'рсе"],["курс","курс"],["класс","класс"],["русский","ру'сский"],["студент","студе'нт"],["студентка","студе'нтка"],["учитель","учи'тель"],["учительница","учи'тельница"],["врач","врач"]]};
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
const EXW={"любить":"Я люблю читать.","хотеть":"Я хочу пить.","мочь":"Я могу говорить по-русски.","читать":"Я люблю читать.","писать":"Я могу писать.","пить":"Я хочу пить.","есть":"Я хочу есть.","гулять":"Мы любим гулять.","говорить":"Я могу говорить по-русски.","спать":"Я хочу спать.","работать":"Я люблю работать.","по-русски":"Я могу говорить по-русски.","можно":"Здесь можно читать.","нельзя":"Здесь нельзя спать."};
LESSON.vocab.tags=(w,E)=>w[3]===0?`<span class="tag">${E.nat("feʼl (infinitiv)","a verb (infinitive)","глагол (инфинитив)")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Е","е"],["Ж","ж"],["З","з"],["И","и"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Х","х"],["Ч","ч"],["Ш","ш"],["Ь","ь"],["Ю","ю"],["Я","я"]]};   // буквы всех ответов-вводов в тренажёре и тесте (проверено 1000 прогонами)

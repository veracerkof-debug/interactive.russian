LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-3.2 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()). Слова «дома» (мн. число) и «до'ма» (наречие) — всегда с явным знаком.
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima", "Words and translation"],
 "Один — много":["Bitta — koʻp", "One — many"],
 "Один или много?":["Bitta yoki koʻp?", "One or many?"],
 "Где ударение":["Urgʻu qayerda", "Where is the stress"],
 "Пропущенная буква":["Tushib qolgan harf", "Missing letter"],
 "Во множественном числе":["Koʻplikda", "In the plural"],
 "В единственном числе":["Birlikda", "In the singular"],
 "Кто это? Что это?":["Bu kim? Bu nima?", "Who is it? What is it?"],
 "Вопрос и ответ":["Savol va javob", "Question and answer"],
 "Разложи по группам":["Guruhlarga ajrating", "Sort into groups"],
 "Два слова «дома»":["Ikki xil «дома»", "Two words «дома»"],
 "Выбери глагол":["Feʼlni tanlang", "Choose the verb"],
 "Один → много":["Bitta → koʻp", "One → many"],
 "Лишнее слово":["Ortiqcha soʻz", "The odd word"],
 "Закончи диалог":["Dialogni tugating", "Finish the dialogue"],
 "Читаем и отвечаем":["Oʻqiymiz va javob beramiz", "Read and answer"],
 "Найди ошибку":["Xatoni toping", "Find the mistake"],
 "Перевод предложений":["Gaplarni tarjima qilish", "Translating sentences"],
 "Закончи текст":["Matnni tugating", "Finish the text"],
 "Составь предложения":["Gaplar tuzing", "Make sentences"],
 "Комплексное: семья":["Murakkab topshiriq: oila", "Complex task: family"],
 "Устно: читаем":["Ogʻzaki: oʻqiymiz", "Spoken: we read"],
 "В паре: один — много":["Juftlikda: bitta — koʻp", "In pairs: one — many"],
 "Устно: семейное фото":["Ogʻzaki: oilaviy surat", "Spoken: a family photo"],
 "В паре: диктант":["Juftlikda: diktant", "In pairs: dictation"],
 "В группе: Кто это?":["Guruhda: Bu kim?", "In a group: Who is it?"],
 "Расскажи о семье":["Oila haqida gapirib bering", "Tell about a family"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Oila","Odamlar","Uy va shahar"],["Family","People","Home and city"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Bu kim?","Dialogue 1. Who is this?"],["2-dialog. Bolalar qayerda?","Dialogue 2. Where are the children?"],["3-dialog. Bu nima?","Dialogue 3. What is this?"]];
LESSON.sitT=[["Oilaviy suratda","In a family photo"],["Maktabda","At school"],["Parkda","In the park"],["Shaharda","In the city"]];
LESSON.textT=["Oʻqiymiz: «Это фото»","We read: «Это фото»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Кто это?":["bu kim?","who is it?"],"Что это?":["bu nima?","what is it?"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам)
LESSON.stress={extra:[
["алишер","али'шер"],["анна","а'нна"],["ахмад","ахма'д"],["братья","бра'тья"],["вместе","вме'сте"],["говорим","говори'м"],["говорит","говори'т"],["говорят","говоря'т"],["город","го'род"],["города","города'"],["городе","го'роде"],["гуляем","гуля'ем"],["гуляет","гуля'ет"],["гулять","гуля'ть"],["гуляют","гуля'ют"],["дерево","де'рево"],["деревья","дере'вья"],["дети","де'ти"],["дочери","до'чери"],["друзья","друзья'"],["журнал","журна'л"],["зовут","зову'т"],["играем","игра'ем"],["играет","игра'ет"],["играть","игра'ть"],["играют","игра'ют"],["любим","лю'бим"],["любит","лю'бит"],["любят","лю'бят"],["люди","лю'ди"],["мама","ма'ма"],["мария","мари'я"],["матери","ма'тери"],["меня","меня'"],["моя","моя'"],["нодира","ноди'ра"],["они","они'"],["папа","па'па"],["парке","па'рке"],["работаем","рабо'таем"],["работает","рабо'тает"],["работают","рабо'тают"],["семья","семья'"],["сестра","сестра'"],["смотрим","смо'трим"],["смотрит","смо'трит"],["смотрят","смо'трят"],["стоим","стои'м"],["стоит","стои'т"],["стоят","стоя'т"],["стулья","сту'лья"],["сыновья","сыновья'"],["тоже","то'же"],["учитель","учи'тель"],["учителя","учителя'"],["часто","ча'сто"],["человек","челове'к"],["читаем","чита'ем"],["читает","чита'ет"],["читают","чита'ют"],["школе","шко'ле"],["это","э'то"],["братьев","бра'тьев"],["людей","люде'й"],["друзьях","друзья'х"],["семье","семье'"],["доме","до'ме"],["друга","дру'га"],["русски","ру'сски"],["девочка","де'вочка"],["книга","кни'га"],["книги","кни'ги"],["мамы","ма'мы"],["столы","столы'"],["фото","фо'то"],["сестры","сестры'"]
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
// единственное число к каждому слову урока (для значка в словаре)
const SG={"братья":"брат","сёстры":"сестра","сыновья":"сын","дочери":"дочь","матери":"мать","дети":"ребёнок","друзья":"друг","люди":"человек","учителя":"учитель","дома":"дом","города":"город","стулья":"стул","деревья":"дерево"};
LESSON.SG=SG;
const EXW={"братья":"Это братья. Они играют в парке.","сёстры":"Это сёстры. Они читают журнал.","сыновья":"Это сыновья. Они играют в парке.","дочери":"Это дочери. Они читают журнал.","матери":"Матери смотрят фильм.","дети":"Дети играют в парке.","друзья":"Нодира и Ахмад — друзья.","люди":"Люди работают в городе.","учителя":"Учителя работают в школе.","дома":"Дома' стоят в городе.","города":"Это города.","стулья":"Здесь стулья.","деревья":"Деревья стоят в парке."};
LESSON.vocab.tags=(w,E)=>`<span class="tag">${E.fmt(SG[E.P(w)]||"")} → ${E.fmt(w[0])}</span>`;
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${E.fmt(SG[E.P(w)]||"")} → ${E.fmt(w[0])}</p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// экранная клавиатура: буквы, нужные в заданиях на ввод (слова урока); пересчитывается скриптом самопроверки
LESSON.keyboard={letters:[["А", "а"], ["Б", "б"], ["В", "в"], ["Г", "г"], ["Д", "д"], ["Е", "е"], ["З", "з"], ["И", "и"], ["Й", "й"], ["Л", "л"], ["М", "м"], ["Н", "н"], ["О", "о"], ["Р", "р"], ["С", "с"], ["Т", "т"], ["У", "у"], ["Ч", "ч"], ["Ъ", "ъ"], ["Ы", "ы"], ["Ь", "ь"], ["Ю", "ю"], ["Я", "я"], ["Ё", "ё"]]};

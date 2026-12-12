LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-3.6 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],
 "Мой, моя или мои?":["Mening: мой, моя yoki мои?","Мой, моя or мои?"],
 "Этот, эта или эти?":["Bu: этот, эта yoki эти?","Этот, эта or эти?"],
 "Год, года или лет?":["Год, года yoki лет?","Год, года or лет?"],
 "Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Пропущенная буква":["Tushib qolgan harf","Missing letter"],
 "Ему или ей?":["Ему yoki ей?","Ему or ей?"],
 "Мне, тебе, ему, ей":["Мне, тебе, ему, ей","Мне, тебе, ему, ей"],
 "Вопрос и ответ":["Savol va javob","Question and answer"],
 "Лишнее слово":["Ortiqcha soʻz","The odd word"],
 "Он или она? Ему или ей?":["Он yoki она? Ему yoki ей?","Он or она? Ему or ей?"],
 "Год, года или лет в предложении":["Gapda: год, года yoki лет","Год, года or лет in a sentence"],
 "Закончи диалог":["Dialogni tugating","Finish the dialogue"],
 "Один — много":["Bitta — koʻp","One — many"],
 "Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],
 "Порядок слов":["Soʻzlar tartibi","Word order"],
 "Вопрос к ответу":["Javobga savol","A question for the answer"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],
 "Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],
 "Закончи текст":["Matnni tugating","Finish the text"],
 "Составь предложения":["Gaplar tuzing","Make sentences"],
 "Комплексное: семья Нодиры":["Murakkab topshiriq: Nodiraning oilasi","Complex task: Nodira's family"],
 "Устно: читаем возраст":["Ogʻzaki: yoshni oʻqiymiz","Spoken: we read the age"],
 "В паре: сколько лет?":["Juftlikda: necha yosh?","In pairs: how old?"],
 "Устно: расскажи о родственниках":["Ogʻzaki: qarindoshlar haqida","Spoken: about relatives"],
 "В паре: угадай, кто это":["Juftlikda: kimligini toping","In pairs: guess who it is"],
 "Расскажи о своей семье":["Oʻz oilangiz haqida","Tell about your family"],
 "Рассказ по таблице":["Jadval boʻyicha hikoya","A story from a table"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Oila: yangisi — оте́ц","Takrorlash: yosh","Takrorlash: mening, sening, bu"],["Family: new — оте́ц","Review: age","Review: my, your, this"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Bu kim?","Dialogue 1. Who is this?"],["2-dialog. Necha yoshdasan?","Dialogue 2. How old are you?"],["3-dialog. Bu odamlar — sening ota-onangmi?","Dialogue 3. Are these people your parents?"]];
LESSON.sitT=[["Oilaviy suratda","In a family photo"],["Tanishamiz","Getting to know each other"],["Bu, bu, bular","This (m), this (f), these"],["Buvi va bobo","Grandmother and grandfather"]];
LESSON.textT=["Oʻqiymiz: «Это моя семья»","We read: «Это моя семья»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод (только новые слова; мой/моя/мои, этот/эта/эти, год/года/лет — без перевода: перевод выдал бы правило)
LESSON.optTr={"мне":["menga","to me"],"тебе":["senga","to you"],"ему":["unga (erkak)","to him"],"ей":["unga (ayol)","to her"],"Мне":["menga","to me"],"Ему":["unga (erkak)","to him"],"Ей":["unga (ayol)","to her"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Они":["ular","they"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам)
LESSON.stress={extra:[/*STRESS*/["анна","а'нна"],["нодира","ноди'ра"],["алишер","али'шер"],["рисовать","рисова'ть"],["бабушка","ба'бушка"],["больнице","больни'це"],["братья","бра'тья"],["буква","бу'ква"],["вместе","вме'сте"],["водитель","води'тель"],["возраст","во'зраст"],["вопрос","вопро'с"],["всегда","всегда'"],["говорим","говори'м"],["говорит","говори'т"],["говорю","говорю'"],["говорят","говоря'т"],["года","го'да"],["гуляем","гуля'ем"],["гуляет","гуля'ет"],["гулять","гуля'ть"],["гуляют","гуля'ют"],["девочка","де'вочка"],["дедушка","де'душка"],["делает","де'лает"],["делать","де'лать"],["дети","де'ти"],["дильноза","Дильно'за"],["дома","до'ма"],["друзья","друзья'"],["дядя","дя'дя"],["ему","ему'"],["жена","жена'"],["журнал","журна'л"],["знаю","зна'ю"],["зовут","зову'т"],["играет","игра'ет"],["играть","игра'ть"],["играют","игра'ют"],["имя","и'мя"],["инженер","инжене'р"],["ключи","ключи'"],["когда","когда'"],["любит","лю'бит"],["любят","лю'бят"],["люди","лю'ди"],["мальчик","ма'льчик"],["мама","ма'ма"],["меня","меня'"],["могу","могу'"],["можно","мо'жно"],["мои","мои'"],["моя","моя'"],["один","оди'н"],["окно","окно'"],["окончание","оконча'ние"],["она","она'"],["они","они'"],["оно","оно'"],["ответ","отве'т"],["отец","оте'ц"],["очень","о'чень"],["папа","па'па"],["парке","па'рке"],["повар","по'вар"],["подруга","подру'га"],["понимать","понима'ть"],["потом","пото'м"],["правило","пра'вило"],["предложение","предложе'ние"],["привет","приве'т"],["приятно","прия'тно"],["профессия","профе'ссия"],["работает","рабо'тает"],["работаю","рабо'таю"],["работают","рабо'тают"],["родители","роди'тели"],["руслан","Русла'н"],["русская","ру'сская"],["русски","ру'сски"],["русский","ру'сский"],["сейчас","сейча'с"],["семье","семье'"],["семьи","се'мьи"],["семья","семья'"],["сестра","сестра'"],["сколько","ско'лько"],["слова","слова'"],["словарь","слова'рь"],["слово","сло'во"],["смотрите","смо'трите"],["стоит","стои'т"],["стоят","стоя'т"],["студент","студе'нт"],["студентка","студе'нтка"],["твои","твои'"],["твоя","твоя'"],["тебе","тебе'"],["тебя","тебя'"],["тема","те'ма"],["тетрадь","тетра'дь"],["тимур","Тиму'р"],["тимура","Тиму'ра"],["тоже","то'же"],["ударение","ударе'ние"],["урок","уро'к"],["уроке","уро'ке"],["уроки","уро'ки"],["учитель","учи'тель"],["учительница","учи'тельница"],["учить","учи'ть"],["фото","фо'то"],["хотите","хоти'те"],["цифра","ци'фра"],["часто","ча'сто"],["человек","челове'к"],["читаем","чита'ем"],["читает","чита'ет"],["читать","чита'ть"],["читают","чита'ют"],["школе","шко'ле"],["эта","э'та"],["эти","э'ти"],["это","э'то"],["этот","э'тот"],["язык","язы'к"]]/*END*/};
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
// примеры к словам словаря (для карточки и значка): ключ — слово без знака ударения
const EXW={
 "родители":["Это мои родители.","Bu mening ota-onam.","These are my parents."],
 "отец":["Это мой отец. Он инженер.","Bu mening otam. U muhandis.","This is my father. He is an engineer."],
 "муж":["Это мой муж.","Bu mening erim.","This is my husband."],
 "жена":["Это моя жена. Она повар.","Bu mening xotinim. U oshpaz.","This is my wife. She is a cook."],
 "возраст":["Мой возраст — 19 лет.","Mening yoshim — 19.","My age is 19."],
 "сколько":["Сколько тебе лет?","Necha yoshdasan?","How old are you?"],
 "год / года / лет":["Мне 1 год. Ей 3 года. Ему 12 лет.","Men 1 yoshdaman. U 3 yoshda. U 12 yoshda.","I am 1. She is 3. He is 12."],
 "мне":["Мне 19 лет.","Men 19 yoshdaman.","I am 19."],
 "тебе":["Тебе 20 лет.","Sen 20 yoshdasan.","You are 20."],
 "ему":["Ему 48 лет.","U 48 yoshda.","He is 48."],
 "ей":["Ей 45 лет.","U 45 yoshda.","She is 45."],
 "мой / твой":["Это мой папа. Это твоя мама.","Bu mening dadam. Bu sening onang.","This is my dad. This is your mum."],
 "этот / эта / эти":["Этот мальчик, эта девочка, эти люди.","Bu bola, bu qiz, bu odamlar.","This boy, this girl, these people."]
};
LESSON.vocab.tags=(w,E)=>`<span class="tag">${E.esc(E.sitN(w[4]))}</span>`;
LESSON.vocab.example=(w,E)=>{const x=EXW[E.P(w)];return x?E.fmt(x[0]):""};
LESSON.vocab.card=(w,E)=>{const x=EXW[E.P(w)];return `<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p>${x?`<p class="ru">${E.fmt(x[0])}</p>${S_TR(E,x)}`:""}`};
const S_TR=(E,x)=>E.L&&E.nat?`<p class="tr" style="display:block">${E.esc(E.nat(x[1],x[2],""))}</p>`:"";
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// экранная клавиатура: буквы, нужные в заданиях на ввод (слова урока); пересчитывается скриптом самопроверки
LESSON.keyboard={letters:[/*KEYS*/["А","а"],["В","в"],["Д","д"],["Е","е"],["Ж","ж"],["З","з"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ц","ц"],["Ь","ь"]]/*END*/};

LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-1.5 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Он или она":["U (erkak) yoki u (ayol)","He or she"],"Повторение: Кто? Что?":["Takrorlash: Кто? Что?","Review: Кто? Что?"],"Мужчина и женщина":["Erkak va ayol","A man and a woman"],
 "Вопрос и ответ":["Savol va javob","Question and answer"],"Закончи диалог":["Dialogni tugatish","Finish the dialogue"],"Работаю или учусь":["Ishlayman yoki oʻqiyman","Work or study"],
 "Где?":["Qayerda?","Where?"],"Я, вы, он, она":["Я, вы, он, она","Я, вы, он, она"],"Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Порядок слов":["Soʻzlar tartibi","Word order"],"Вопрос к ответу":["Javobga savol","A question for the answer"],
 "Две формы или одна?":["Ikki shakl yoki bitta?","Two forms or one?"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],"Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],
 "Закончи текст":["Matnni tugatish","Finish the text"],"Нет, не …":["Yoʻq, … emas","No, not …"],"Анкета":["Anketa","A form"],"Лишнее слово":["Ortiqcha soʻz","The odd word"],
 "Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],"Диалог":["Dialog","Dialogue"],"О друге":["Doʻst haqida","About a friend"],"Расскажи о себе":["Oʻzingiz haqingizda gapirib bering","Tell about yourself"],
 "Комплексное: анкеты":["Murakkab topshiriq: anketalar","Complex task: forms"],"Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: интервью":["Juftlikda: intervyu","In pairs: an interview"],
 "Устно: расскажи о себе":["Ogʻzaki: oʻzingiz haqingizda gapiring","Spoken: tell about yourself"],"В паре: знакомство по ролям":["Juftlikda: rollar boʻyicha tanishuv","In pairs: getting acquainted in roles"],
 "В паре: интервью в группе":["Juftlikda: guruhda intervyu","In pairs: an interview in a group"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Kasblar","Ish va oʻqish","Kichik soʻzlar"],["Professions","Work and study","Small words"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Kasbingiz nima?","Dialogue 1. What is your profession?"],["2-dialog. Qayerda ishlaysiz?","Dialogue 2. Where do you work?"],["3-dialog. U (erkak) yoki u (ayol)?","Dialogue 3. He or she?"]];
LESSON.sitT=[["Sinfda","In the classroom"],["Kasalxonada","At the hospital"],["Maktabda","At the school"],["Universitetda","At the university"],["Restoranda","At the restaurant"]];
LESSON.textT=["Oʻqiymiz: «Анна и Ахмад»","We read: «Анна и Ахмад»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Я":["men","I"],"Вы":["siz","you (polite)"],"я":["men","I"],"вы":["siz","you (polite)"],"Кто":["kim","who"],"Что":["nima","what"],"Где":["qayerda","where"],"работаю":["ishlayman","I work"],"учусь":["oʻqiyman","I study"],"из":["-dan","from"],"в":["-da","in, at"],"не":["emas","not"],"и":["va","and"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам)
LESSON.stress={extra:[["школьник","шко'льник"],["школьница","шко'льница"],["заводе","заво'де"],["почте","по'чте"],["китая","кита'я"],["китай","кита'й"],["турции","ту'рции"],["турция","ту'рция"],["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["нодира","ноди'ра"],["кейт","ке'йт"],["это","э'то"],["меня","меня'"],["зовут","зову'т"],["работаю","рабо'таю"],["работаете","рабо'таете"],["учусь","учу'сь"],["учитесь","учи'тесь"],["профессии","профе'ссии"],["школе","шко'ле"],["школа","шко'ла"],["больнице","больни'це"],["университете","университе'те"],["банке","ба'нке"],["магазине","магази'не"],["магазин","магази'н"],["ресторане","рестора'не"],["ресторан","рестора'н"],["узбекистана","узбекиста'на"],["узбекистан","узбекиста'н"],["россии","росси'и"],["россия","росси'я"],["англии","а'нглии"],["англия","а'нглия"],["она","она'"],["они","они'"]]};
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
const EXW={"профессия":"Кто вы по профессии?","врач":"Я врач.","учитель":"Он учитель.","учительница":"Она учительница.","студент":"Он студент.","студентка":"Она студентка.","инженер":"Я инженер.","водитель":"Я водитель.","повар":"Я повар.","я работаю":"Я работаю в больнице.","я учусь":"Я учусь в университете.","больница":"Я работаю в больнице.","университет":"Я учусь в университете.","тоже":"Я тоже студент."};
LESSON.vocab.tags=(w,E)=>w[3]===0?`<span class="tag">${E.nat("kasb (odam)","a person","человек")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Д","д"],["Е","е"],["Ж","ж"],["И","и"],["К","к"],["Л","л"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ф","ф"],["Ц","ц"],["Ч","ч"],["Ь","ь"],["Я","я"]]};

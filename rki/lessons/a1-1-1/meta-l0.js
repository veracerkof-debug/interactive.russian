LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-1.1 на родных языках (ступень Л0, решение 10.12.2026). Русские поля метаязыка в данных остаются как исходник; на экране не показываются.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;                       // ступень языка инструкций (0 — только родной; см. docs/plans/rki-printsipy.md §0)
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Кто или что?":["Kim yoki nima?","Who or what?"],"Закончи диалог":["Dialogni tugatish","Finish the dialogue"],"Чтение":["Oʻqish","Reading"],
 "Диалог":["Dialog","Dialogue"],"О себе":["Oʻzim haqimda","About me"],"Комната":["Xona","A room"],"Слово и перевод":["Soʻz va tarjima","Word and translation"],
 "Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],"Найди лишнее слово":["Ortiqcha soʻzni toping","Find the odd word"],
 "Словарный диктант":["Lugʻat diktanti","Vocabulary dictation"],"Слова по ситуациям":["Soʻzlar vaziyatlar boʻyicha","Words by situation"],"Слова по теме":["Soʻzlar mavzu boʻyicha","Words by topic"],
 "Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],"Утверждение и отрицание":["Tasdiq va inkor","Statement and negation"],"Вопрос или утверждение":["Savol yoki tasdiq","Question or statement"],
 "Вопрос к ответу":["Javobga savol","A question for the answer"],"Ответ на вопрос":["Savolga javob","Answering a question"],"Порядок слов":["Soʻzlar tartibi","Word order"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Вопросы к словам":["Soʻzlarga savollar","Questions for words"],"Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],
 "Мини-текст по списку":["Roʻyxat boʻyicha kichik matn","A short text from a list"],"Таблица слов":["Soʻzlar jadvali","A table of words"],"Диалоги: семья, еда, город":["Dialoglar: oila, ovqat, shahar","Dialogues: family, food, city"],
 "Чтение: семья":["Oʻqish: oila","Reading: the family"],"Мини-сочинение":["Kichik insho","A short composition"],"Игра «Угадай слово»":["«Soʻzni top» oʻyini","The game «Guess the word»"],
 "Комплексное: Дома":["Murakkab topshiriq: uyda","Complex task: at home"],"Живое и неживое в грамматике":["Grammatikada jonli va jonsiz","Animate and inanimate in grammar"],
 "Устно: покажи и назови":["Ogʻzaki: koʻrsating va ayting","Spoken: point and name"],"Устно: вопросы учителя":["Ogʻzaki: oʻqituvchining savollari","Spoken: the teacher's questions"],
 "В паре: спроси соседа":["Juftlikda: qoʻshningizdan soʻrang","In pairs: ask your neighbour"],"В паре: диалог по ролям":["Juftlikda: rollar boʻyicha dialog","In pairs: a dialogue in roles"],
 "В паре: угадай слово":["Juftlikda: soʻzni toping","In pairs: guess the word"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Sinfda","Oilada","Uyda","Shaharda","Hayvonlar","Odamlar","Ovqat va ichimliklar"],["In the classroom","In the family","At home","In the city","Animals","People","Food and drinks"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Bu nima?","Dialogue 1. What is this?"],["2-dialog. Bu kim?","Dialogue 2. Who is this?"],["3-dialog. Bu onami? Bu mashinami?","Dialogue 3. Is this mum? Is this a car?"]];
LESSON.sitT=[["Sinfda","In the classroom"],["Oilada","In the family"],["Shaharda","In the city"],["Uyda","At home"]];
LESSON.textT=["Oʻqiymiz: «Это класс»","We read: «Это класс»"];
// Переопределения полей упражнений там, где русское поле смешивает инструкцию и материал.
// Значение: строка/массив (для обоих языков) или {uz,en}. Поля: task, obr, items, key, ku, mat (материал — русский текст под заданием).
LESSON.ovr={
 11:{mat:"Это класс. Это стол и стул. Это окно'. Это учи'тель. Это студе'нт и студе'нтка. Это кни'га и ру'чка. Это не су'мка. Это тетра'дь."},
 20:{obr:{uz:"у'лица — koʻcha. Shunday yozing: 1—д.",en:"у'лица — street. Write like this: 1—д."}},
 23:{obr:{uz:"подру'га, друг, чай, брат → ortiqcha: чай. Кто это?",en:"подру'га, друг, чай, брат → the odd one: чай. Кто это?"}},
 24:{obr:{uz:"я'блоко → xotiradan yozing",en:"я'блоко → write from memory"},
  key:"ребёнок, мышь, врач, де'вочка, челове'к, учи'тель, друг, студе'нт, ключ, семья'."},
 25:{task:{uz:"Soʻzlarni toʻrtta vaziyatga ajrating (dars lugʻati boʻyicha): sinfda, oilada, uyda, shaharda.",en:"Sort the words into four situations (according to the lesson vocabulary): in the classroom, in the family, at home, in the city."},
  obr:{uz:"парк → shaharda",en:"парк → in the city"},
  key:{uz:"Sinfda — ру'чка, тетра'дь, уро'к; oilada — ба'бушка, сестра', брат; uyda — ла'мпа, ко'мната; shaharda — у'лица, магази'н.",en:"In the classroom — ру'чка, тетра'дь, уро'к; in the family — ба'бушка, сестра', брат; at home — ла'мпа, ко'мната; in the city — у'лица, магази'н."},
  ku:{uz:"Vaziyatlar: sinfda, oilada, uyda, shaharda.",en:"Situations: in the classroom, in the family, at home, in the city."}},
 26:{obr:{uz:"Sinfda: «Что это?» ga 3 ta soʻz → доска', кни'га, тетра'дь. Это доска' и тетра'дь.",en:"In the classroom: 3 words for «Что это?» → доска', кни'га, тетра'дь. Это доска' и тетра'дь."},
  items:{uz:["Sinfda: «Что это?» ga 3 ta soʻz","Sinfda: «Кто это?» ga 2 ta soʻz","Oilada: 4 ta soʻz","Uyda: 4 ta soʻz","Shaharda: 3 ta soʻz","Hayvonlar: 3 ta soʻz","Odamlar: 3 ta soʻz","Ovqat va ichimliklar: 4 ta soʻz"],
   en:["In the classroom: 3 words for «Что это?»","In the classroom: 2 words for «Кто это?»","In the family: 4 words","At home: 4 words","In the city: 3 words","Animals: 3 words","People: 3 words","Food and drinks: 4 words"]},
  key:"1) тетра'дь, ру'чка, уро'к; Это тетра'дь и ру'чка. 2) учи'тель, студе'нт; Это учи'тель и студе'нт. 3) ма'ма, па'па, брат, сестра'; Это ма'ма и па'па. 4) дом, ко'мната, дверь, дива'н; Это дверь и дива'н. 5) у'лица, шко'ла, магази'н; Это шко'ла и магази'н. 6) ко'шка, соба'ка, ры'ба; Это ко'шка и соба'ка. 7) врач, друг, де'вочка; Это врач и друг. 8) хлеб, молоко', я'блоко, сок; Это хлеб и молоко'."},
 29:{task:{uz:"Oxiridagi belgiga qarab aniqlang: «?» — savol, «.» — tasdiq. «savol» yoki «tasdiq» deb yozing va gapni kerakli ohang bilan ovoz chiqarib oʻqing.",en:"Decide from the mark at the end: «?» is a question, «.» is a statement. Write «question» or «statement» and read the sentence aloud with the right intonation."},
  obr:{uz:"Это дом? → savol. Это дом. → tasdiq.",en:"Это дом? → question. Это дом. → statement."},
  key:{uz:"1) savol; 2) tasdiq; 3) tasdiq; 4) savol; 5) savol; 6) tasdiq; 7) savol; 8) savol; 9) tasdiq; 10) savol. Savolda ovoz koʻtariladi: «Это стул?» («стул» soʻzida).",en:"1) question; 2) statement; 3) statement; 4) question; 5) question; 6) statement; 7) question; 8) question; 9) statement; 10) question. In a question the voice rises: «Это стул?» (on the word «стул»)."},
  ku:{uz:"Savolda ovoz soʻralayotgan soʻzda koʻtariladi.",en:"In a question the voice rises on the word you ask about."}},
 30:{key:"1) Кто это? 2) Это стул? 3) Это мышь? 4) Что это? 5) Это Мари'я? 6) Это подру'га? 7) Кто это? 8) Что это? 9) Это де'душка? 10) Это вода'?"},
 32:{key:"1) Это не челове'к. 2) Кто это? / Это кто? 3) Это не Мари'я. 4) Это дверь? 5) Нет, это не окно'. 6) Да, это су'мка. 7) Это стол и стул. / Это стул и стол. 8) Это Али'шер? 9) Что это? / Это что? 10) Да, это ребёнок."},
 34:{obr:{uz:"Это есть го'род. → Это го'род. (ortiqcha soʻz «есть»: rus tilida bunday deyilmaydi)",en:"Это есть го'род. → Это го'род. (the extra word «есть»: Russians do not say this)"},
  key:{uz:"1) Это авто'бус. (ortiqcha «есть») 2) Что это? Это магази'н. (savol notoʻgʻri: магази'н — odam ham, hayvon ham emas) 3) Нет, это не пти'ца. («Нет» dan keyin vergul kerak) 4) Это де'вочка. (bosh harf kerak) 5) Нет, это не телефо'н. Это ла'мпа. («не» oʻrniga «и» yozilgan) 6) Кто это? Это Али'шер. (savolda «?» kerak) 7) Это не врач. (soʻzlar tartibi: «не» «Это» dan keyin turadi) 8) Это стол и стул. («и» yoʻq) 9) Что это? Это я'блоко. (javob oxirida nuqta kerak, «?» emas) 10) Кто это? Это подру'га. (javob savolga mos emas: «Кто это?» ga «Да» deb javob berilmaydi).",
   en:"1) Это авто'бус. (the extra «есть») 2) Что это? Это магази'н. (wrong question: магази'н is neither a person nor an animal) 3) Нет, это не пти'ца. (a comma is needed after «Нет») 4) Это де'вочка. (a capital letter is needed) 5) Нет, это не телефо'н. Это ла'мпа. («и» was written instead of «не») 6) Кто это? Это Али'шер. (a «?» is needed in the question) 7) Это не врач. (word order: «не» stands after «Это») 8) Это стол и стул. («и» is missing) 9) Что это? Это я'блоко. (a full stop is needed at the end of the answer, not «?») 10) Кто это? Это подру'га. (the answer does not fit the question: «Кто это?» is not answered with «Да»)."},
  ku:{uz:"Har bir qatorda faqat bitta xato bor.",en:"There is exactly one mistake in each item."}},
 36:{obr:"го'род, ры'ба, ла'мпа → Что это? Это го'род. Кто это? Это ры'ба. Что это? Это ла'мпа.",
  items:["1) доска', студе'нтка, тетра'дь","2) дива'н, ба'бушка, ла'мпа","3) авто'бус, ма'льчик, магази'н","4) молоко', ребёнок, дверь","5) пти'ца, маши'на, сестра'","6) студе'нт, ру'чка, де'вочка"]},
 37:{key:{uz:"1) — Кто это? — Это Мари'я. (Мари'я — odam) 2) — Это магази'н? — Нет, это не магази'н. Это у'лица. («Нет» dan keyin vergul) 3) — Кто это? — Это брат. («Кто это?» ga «Да» deb javob berilmaydi) 4) — Это парк? — Нет, это не парк. Это го'род. («не» oʻrniga «и») 5) — Что это? — Это молоко'. (gap bosh harf bilan boshlanadi) 6) — Это де'душка? — Да, это де'душка. («Да» dan keyin vergul) 7) — Кто это? — Это мышь. (savolda «?» kerak) 8) — Что это? — Это окно' и ла'мпа. («и» yoʻq). Oʻz dialogingiz namunasi: «— Это дива'н? — Да, это дива'н.» (tekshiring: savolda «?», «Да,» vergul bilan, bosh harflar).",
   en:"1) — Кто это? — Это Мари'я. (Мари'я is a person) 2) — Это магази'н? — Нет, это не магази'н. Это у'лица. (a comma after «Нет») 3) — Кто это? — Это брат. («Кто это?» is not answered with «Да») 4) — Это парк? — Нет, это не парк. Это го'род. («и» instead of «не») 5) — Что это? — Это молоко'. (a sentence starts with a capital letter) 6) — Это де'душка? — Да, это де'душка. (a comma after «Да») 7) — Кто это? — Это мышь. (a «?» is needed in the question) 8) — Что это? — Это окно' и ла'мпа. («и» is missing). A model for your own dialogue: «— Это дива'н? — Да, это дива'н.» (check: «?» in the question, «Да,» with a comma, capital letters)."},
  ku:{uz:"Har bir dialogda bitta xato bor.",en:"There is one mistake in each dialogue."}},
 38:{key:"«Это у'лица. Это маши'на и авто'бус. Это парк? Да, это парк. Что это? Это магази'н. Кто это? Это соба'ка. Это ба'бушка? Нет, это не ба'бушка.»"},
 40:{task:{uz:"Daftarda uch ustunli jadval toʻldiring: soʻz — Кто? yoki Что? — vaziyat (sinfda, oilada, uyda, shaharda, hayvonlar, odamlar, ovqat va ichimliklar).",en:"Fill in a table with three columns in your notebook: word — Кто? or Что? — situation (in the classroom, in the family, at home, in the city, animals, people, food and drinks)."},
  obr:{uz:"стул — Что? — sinfda",en:"стул — Что? — in the classroom"},
  key:{uz:"доска' — Что? — sinfda; сестра' — Кто? — oilada; дива'н — Что? — uyda; мышь — Кто? — hayvonlar; врач — Кто? — odamlar; хлеб — Что? — ovqat; ба'бушка — Кто? — oilada; авто'бус — Что? — shaharda; окно' — Что? — uyda; у'лица — Что? — shaharda.",en:"доска' — Что? — in the classroom; сестра' — Кто? — in the family; дива'н — Что? — at home; мышь — Кто? — animals; врач — Кто? — people; хлеб — Что? — food; ба'бушка — Кто? — in the family; авто'бус — Что? — in the city; окно' — Что? — at home; у'лица — Что? — in the city."},
  ku:{uz:"Jadval: soʻz — «Кто?» (odam, hayvon) yoki «Что?» (narsa) — vaziyat.",en:"The table: word — «Кто?» (person, animal) or «Что?» (thing) — situation."}},
 42:{mat:"Это семья'. Это ма'ма и па'па. Это ба'бушка и де'душка. Это сестра'."},
 46:{obr:{uz:"Uyda · о… · 4 harf → Что это? Это окно'.",en:"At home · о… · 4 letters → Что это? Это окно'."},
  items:{uz:["Sinfda · т… · 7 harf","Oilada · б… · 7 harf","Uyda · к… · 4 harf","Shaharda · ш… · 5 harf","Hayvonlar · п… · 5 harf","Odamlar · п… · 7 harf","Ovqat va ichimliklar · м… · 6 harf","Sinfda · д… · 5 harf","Oilada · д… · 7 harf","Shaharda · а… · 7 harf"],
   en:["In the classroom · т… · 7 letters","In the family · б… · 7 letters","At home · к… · 4 letters","In the city · ш… · 5 letters","Animals · п… · 5 letters","People · п… · 7 letters","Food and drinks · м… · 6 letters","In the classroom · д… · 5 letters","In the family · д… · 7 letters","In the city · а… · 7 letters"]}},
 47:{mat:{uz:"Это дом. Это ко'мната. Это Ахма'д. Что это? Это ма'ма. Это дива'н ла'мпа. Кто это? Это ключ и телефо'н.\n4-band namunasi: — Это чай? — Да, это чай. — Это сок? — Нет, это не сок. Это вода'.",en:"Это дом. Это ко'мната. Это Ахма'д. Что это? Это ма'ма. Это дива'н ла'мпа. Кто это? Это ключ и телефо'н.\nModel for 4: — Это чай? — Да, это чай. — Это сок? — Нет, это не сок. Это вода'."},
  task:{uz:"Murakkab topshiriq.\n1) Matnni oʻqing.\n2) Uchta xatoni toping va toʻgʻrilang.\n3) Toʻgʻrilangan matndan soʻzlarni ikki ustunga yozing: Кто? va Что?.\n4) Namuna boʻyicha ovqat va ichimliklar vaziyatida toʻrt replikali dialog tuzing.",en:"A complex task.\n1) Read the text.\n2) Find three mistakes and correct them.\n3) From the corrected text write the words in two columns: Кто? and Что?.\n4) Write a dialogue of four lines following the model, in the situation «food and drinks»."},
  key:"1) «Что это? Это ма'ма.» → «Кто это? Это ма'ма.»; 2) «Это дива'н ла'мпа.» → «Это дива'н и ла'мпа.»; 3) «Кто это? Это ключ и телефо'н.» → «Что это? Это ключ и телефо'н.» Кто? — Ахма'д, ма'ма. Что? — дом, ко'мната, дива'н, ла'мпа, ключ, телефо'н."},
 53:{mat:"А: — Это окно'? Б: — Нет, это не окно'. Это дверь. А: — А это кто? Б: — Это студе'нтка Нодира'.",
  key:"А: — Это дверь? Б: — Нет, это не дверь. Это окно'. А: — А это кто? Б: — Это студе'нт Ахма'д."},
 54:{task:{uz:"Juftlikda. Biri dars lugʻatidan soʻz oʻylaydi va vaziyatni aytadi (sinfda, uyda, shaharda, hayvonlar, odamlar, ovqat va ichimliklar). Ikkinchisi topadi: «Это …?». Birinchisi javob beradi: «Да, это …» yoki «Нет, это не …». Beshta savolda toping. Soʻng almashtiring.",
   en:"In pairs. One thinks of a word from the lesson vocabulary and names the situation (in the classroom, at home, in the city, animals, people, food and drinks). The other guesses: «Это …?». The first answers: «Да, это …» or «Нет, это не …». Guess in five questions. Then change roles."},
  obr:{uz:"Uyda. — Это дива'н? — Нет, это не дива'н. — Это ла'мпа? — Да, это ла'мпа.",en:"At home. — Это дива'н? — Нет, это не дива'н. — Это ла'мпа? — Да, это ла'мпа."},
  items:{uz:["Sinfda","Uyda","Shaharda","Hayvonlar","Odamlar","Ovqat va ichimliklar"],en:["In the classroom","At home","In the city","Animals","People","Food and drinks"]},
  key:{uz:"Hayvonlar. — Это соба'ка? — Нет, это не соба'ка. — Это ры'ба? — Нет, это не ры'ба. — Это ко'шка? — Да, это ко'шка.",en:"Animals. — Это соба'ка? — Нет, это не соба'ка. — Это ры'ба? — Нет, это не ры'ба. — Это ко'шка? — Да, это ко'шка."}}
};
// подписи «образец ответа» в ключах: ведущая русская фраза убирается, вместо неё — родная
LESSON.sample=["Namuna javob:","Sample answer:"];

/* ---------- настройки урока для движка ---------- */
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам)
LESSON.stress={extra:[["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["цветок","цвето'к"],["дерево","де'рево"],["мишка","ми'шка"]]};
LESSON.cats=["Кто","Что"];   // кнопки в задании-сортировке
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Кто":["kim","who"],"Что":["nima","what"],"Да":["ha","yes"],"Нет":["yoʻq","no"],"Не":["emas","not"],"не":["emas","not"],"есть":["bor","there is"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"],"Кто это?":["bu kim?","who is this?"],"Что это?":["bu nima?","what is this?"],"и":["va","and"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],sort:["Har bir soʻz uchun tanlang: «Кто это?» (kim) yoki «Что это?» (nima).","For each word choose «Кто это?» (who) or «Что это?» (what)."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Yetishmayotgan harfni yozing.","Type the missing letter."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],txt:["Javobni yozing.","Type the answer."],tr:["Soʻzning tarjimasini tanlang.","Choose the translation of the word."]};
const INSR={choice:"Выберите правильный ответ.",sort:"Для каждого слова выберите: «Кто это?» или «Что это?».",order:"Расставьте слова в правильном порядке.",type:"Впишите пропущенную букву.",many:"Возможно несколько ответов.",txt:"Впишите ответ.",tr:"Выберите перевод слова."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// упражнение с items:"LANGWORDS": список слов урока по-родному
(function(){const LWID=["город","яблоко","стул","хлеб","книга","ручка","сумка","вода","дверь","комната","машина","магазин"];
 LESSON.special={LANGWORDS:E=>LWID.map((id,i)=>`${i+1}) ${E.tl(E.findW(id))}`)}})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab=LESSON.vocab||{};
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
LESSON.vocab.tags=(w,E)=>`<span class="tag">${w[3]===0?"Кто?":"Что?"}</span>`;
LESSON.vocab.example=(w,E)=>E.fmt(w[3]===0?`Кто это? — Это ${E.P(w)}.`:`Что это? — Это ${E.P(w)}.`);
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${w[3]===0?"Кто это?":"Что это?"}</span> <span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
LESSON.keyRu=true;   // ключи упражнений показываются шрифтом русского материала (в них смешаны русский и родной текст)

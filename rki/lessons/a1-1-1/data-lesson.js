// Данные урока: диалоги, ситуации, текст, подсказки, дополнительные блоки теории (DATA_EXTRA), упражнения n 1–15 (остальные — ex-a.js, ex-b.js, ex-c.js)
// Снятые номера (не переиспользовать): 3, 4, 5, 6, 7, 8, 9, 12, 16, 17, 18, 19, 33, 35, 39, 43, 44, 48.
/* ---------- данные урока ---------- */
// слова: [русское слово (' — ударение), uz (латиница 1995), en, 0 — человек / 1 — предмет]
LESSON.dlg=[
 {t:"Диалог 1. Что это?",l:[
  ["— ","Это дом?","Bu uymi?","Is this a house?"],
  ["— ","Да, это дом.","Ha, bu uy.","Yes, this is a house."],
  ["— ","Это стол?","Bu stolmi?","Is this a table?"],
  ["— ","Нет, это не стол. Это окно'.","Yoʻq, bu stol emas. Bu deraza.","No, this is not a table. This is a window."]]},
 {t:"Диалог 2. Кто это?",l:[
  ["— ","Кто это?","Bu kim?","Who is this?"],
  ["— ","Это студе'нтка Нодира'.","Bu qiz talaba Nodira.","This is Nodira, a female student."],
  ["— ","А это кто?","Bu esa kim?","And who is this?"],
  ["— ","Это студе'нт Ахма'д.","Bu yigit talaba Ahmad.","This is Ahmad, a male student."]]},
 {t:"Диалог 3. Это мама? Это машина?",l:[
  ["— ","Это ма'ма?","Bu onami?","Is this mum?"],
  ["— ","Нет, это не ма'ма. Это сестра'.","Yoʻq, bu ona emas. Bu opa yoki singil.","No, this is not mum. This is a sister."],
  ["— ","А это что? Это маши'на?","Bu esa nima? Bu mashinami?","And what is this? Is this a car?"],
  ["— ","Нет, это не маши'на. Это телефо'н.","Yoʻq, bu mashina emas. Bu telefon.","No, this is not a car. This is a phone."]]}
];
LESSON.sit=[
 {t:"В классе",l:[["— Кто это? — Это учи'тель.","— Bu kim? — Bu oʻqituvchi.","— Who is this? — This is the teacher."],["— Что это? — Это стол и стул.","— Bu nima? — Bu stol va stul.","— What is this? — This is a table and a chair."]]},
 {t:"В семье",l:[["— Кто это? — Это ма'ма. А это па'па.","— Bu kim? — Bu ona. Bu esa ota.","— Who is this? — This is mum. And this is dad."],["— Что это? — Это телефо'н.","— Bu nima? — Bu telefon.","— What is this? — This is a phone."]]},
 {t:"В городе",l:[["— Кто это? — Это соба'ка. А это ко'шка.","— Bu nima? (rus tilida: Кто?) — Bu it. Bu esa mushuk.","— What is this? (in Russian: Кто?) — This is a dog. And this is a cat."],["— Что это? — Это маши'на. А это шко'ла.","— Bu nima? — Bu mashina. Bu esa maktab.","— What is this? — This is a car. And this is a school."]]},
 {t:"Дома",l:[["— Кто это? — Это друг Ахма'д.","— Bu kim? — Bu doʻst Ahmad.","— Who is this? — This is Ahmad, a friend."],["— А это что? — Это ключ и су'мка.","— Bu esa nima? — Bu kalit va sumka.","— And what is this? — This is a key and a bag."]]}
];
LESSON.text={t:"Читаем: «Это класс»",s:["Это класс. Это стол и стул. Это окно'.","Это учи'тель. Это студе'нт и студе'нтка.","Это кни'га и ру'чка. Это не су'мка. Это тетра'дь."],
 u:["Bu sinf. Bu stol va stul. Bu deraza.","Bu oʻqituvchi. Bu yigit talaba va qiz talaba.","Bu kitob va ruchka. Bu sumka emas. Bu daftar."],
 e:["This is a classroom. This is a table and a chair. This is a window.","This is a teacher. This is a male student and a female student.","This is a book and a pen. This is not a bag. This is a notebook."]};
LESSON.langtip={
 uz:"<b>Oʻzbek tilida soʻzlashuvchilar uchun.</b> «Bu uy» — «Это дом»: rus tilida ham «есть» kerak emas («Это есть дом» — xato). <b>Inkor:</b> oʻzbekcha «emas» soʻzdan KEYIN keladi (<i>bu stol emas</i>), ruscha «не» soʻzdan OLDIN turadi: «Это не стол» («Это стол не» — xato). «Yoʻq» = «нет» (alohida javob), «emas» = «не» (gap ichida). <b>Savol:</b> «-mi» oʻrniga rus tilida faqat ohang: «Это дом?» (ovoz «дом» soʻzida koʻtariladi). <b>Diqqat:</b> oʻzbekchada hayvon haqida koʻpincha «nima?» deyiladi, ruscha esa «Кто?»: «Кто это? Это ко́шка.» «Va» = «и»: «стол и стул». «А» = «esa» (bu esa kim? — А это кто?). «Что» [што] deb oʻqiladi.",
 en:"<b>For English speakers.</b> «This is a house» in Russian is just «Это дом»: there is no word for «is» and no articles (a/the). Do not say «Это есть дом». <b>Negation:</b> «не» stands BEFORE the word: «Это не стол» («Это стол не» is wrong). A yes/no question is made by the voice alone: «Это дом?» — the voice rises on «дом». <b>Attention:</b> in English you ask «What is this?» about an animal too; in Russian animals take «Кто?»: «Кто это? Это ко́шка.» «И» means «and»: «стол и стул». «А» means «and / but»: «А это кто?» «Что» is read [што]."
};

/* ---------- дополнительные блоки теории (ru / uz / en) ---------- */
// Правила: ASCII-апостроф ' после гласной — знак ударения (как в остальных данных; показывать через ac()). В uz/en апострофов ASCII нет.
// Строки — простой текст без HTML. Русские слова-примеры внутри uz/en-строк тоже с ' (ударение).
LESSON.extra={
 titles:{
  goal:{ru:"Цель урока",uz:"Darsning maqsadi",en:"Aim of the lesson"},
  svc:{ru:"Маленькие слова урока",uz:"Darsning kichik soʻzlari",en:"The small words of the lesson"},
  phon:{ru:"Как читать",uz:"Qanday oʻqiladi",en:"How to read"},
  note:{ru:"Запомните",uz:"Eslab qoling",en:"Remember"},
  look:{ru:"Смотрите на слово",uz:"Soʻzga qarang",en:"Look at the word"},
  punct:{ru:"Пишем правильно",uz:"Toʻgʻri yozamiz",en:"Writing correctly"},
  neg:{ru:"Отрицание: «не»",uz:"Inkor: «не»",en:"Negation: «не»"},
  anim:{ru:"Кто? и Что? — не как в вашем языке",uz:"Кто? va Что? — ona tilingizdan farq qiladi",en:"Кто? and Что? — not like in your language"},
  chk:{ru:"Проверьте себя",uz:"Oʻzingizni tekshiring",en:"Check yourself"},
  next:{ru:"Что делать дальше",uz:"Keyin nima qilish kerak",en:"What to do next"},
  kbd:{ru:"Русская клавиатура",uz:"Rus klaviaturasi",en:"Russian keyboard"},
  stressnote:{ru:"Знак ударения",uz:"Urgʻu belgisi",en:"The stress mark"}
 },
 // Цель урока (одним абзацем)
 goal:{ru:"Назвать предмет, человека и животное: «Это …». Задать вопрос «Кто это?» или «Что это?». Ответить «Да, это …» и «Нет, это не …».",
  uz:"Narsa, odam va hayvonni nomlash: «Это …». «Кто это?» yoki «Что это?» savolini berish. «Да, это …» va «Нет, это не …» deb javob berish.",
  en:"To name a thing, a person and an animal: «Это …». To ask «Кто это?» or «Что это?». To answer «Да, это …» and «Нет, это не …»."},
 // Служебные слова урока: [ru, uz, en]
 svc:[["Э'то","bu","this is / this"],["Кто?","kim?","who?"],["Что?","nima?","what?"],["Да","ha","yes"],["Нет","yoʻq","no"],["не","emas","not"],["и","va","and"],["а","esa / lekin","and / but"]],
 // Мини-блок «Как читать»
 phon:[
  {ru:"Ударение: ударный слог читается громче и длиннее. Знак ´ стоит над ударной гласной: ма'ма, кни'га, шко'ла. В русском ударение не всегда на последнем слоге.",
   uz:"Urgʻu: urgʻuli boʻgʻin kuchliroq va uzunroq aytiladi. Belgi ´ urgʻuli unli ustida turadi: ма'ма, кни'га, шко'ла. Rus tilida urgʻu har doim oxirgi boʻgʻinda emas.",
   en:"Stress: the stressed syllable is louder and longer. The mark ´ stands over the stressed vowel: ма'ма, кни'га, шко'ла. In Russian the stress is not always on the last syllable."},
  {ru:"Безударное «о» читается как [а]: молоко' [малако'], вода' [вада'], соба'ка [саба'ка].",
   uz:"Urgʻusiz «о» [а] kabi oʻqiladi: молоко' [малако'], вода' [вада'], соба'ка [саба'ка].",
   en:"An unstressed «о» is read as [а]: молоко' [малако'], вода' [вада'], соба'ка [саба'ка]."},
  {ru:"«Что» читается [што]: Что это? [што э'та]. «Это» читается [э'та]. «Кто» читается [кто].",
   uz:"«Что» [што] deb oʻqiladi: Что это? [што э'та]. «Это» [э'та] deb oʻqiladi. «Кто» [кто] deb oʻqiladi.",
   en:"«Что» is read [što]: Что это? [što e'ta]. «Это» is read [e'ta]. «Кто» is read [kto]."},
  {ru:"Буква «ы» — особый звук (не «и»): ры'ба, мышь. Буква «ь» — мягкий знак: дверь, тетра'дь, мышь. Она не читается отдельно: согласная становится мягкой.",
   uz:"«ы» harfi alohida tovush («и» emas): ры'ба, мышь. «ь» — yumshatish belgisi: дверь, тетра'дь, мышь. U alohida oʻqilmaydi: undosh yumshoq boʻladi.",
   en:"The letter «ы» is a special sound (not «и»): ры'ба, мышь. The letter «ь» is the soft sign: дверь, тетра'дь, мышь. It is not read on its own: the consonant becomes soft."},
  {ru:"Буква «ё» всегда ударная: ребёнок. Над ней знак ударения не ставят.",
   uz:"«ё» harfi doim urgʻuli: ребёнок. Uning ustiga urgʻu belgisi qoʻyilmaydi.",
   en:"The letter «ё» is always stressed: ребёнок. No stress mark is put over it."},
  {ru:"Интонация вопроса: в «Кто это?» голос выше на слове «кто», потом опускается. В «Это дом?» голос поднимается на слове «дом». В ответе «Да, это дом.» голос опускается.",
   uz:"Savol ohangi: «Кто это?» da ovoz «кто» soʻzida balandroq, soʻng pasayadi. «Это дом?» da ovoz «дом» soʻzida koʻtariladi. «Да, это дом.» javobida ovoz pasayadi.",
   en:"The question melody: in «Кто это?» the voice is higher on «кто», then it falls. In «Это дом?» the voice rises on «дом». In the answer «Да, это дом.» the voice falls."}
 ],
 // Заметка «Запомните» вместо «вопросительных местоимений»
 note:{ru:"«Кто?» — о людях и животных: Кто это? Это ма'ма. Это ко'шка. «Что?» — обо всём остальном: Что это? Это дом. Это вода'. Слова «семья'» и «класс» — тоже «Что?».",
  uz:"«Кто?» — odamlar va hayvonlar haqida (kim?): Кто это? Это ма'ма. Это ко'шка. «Что?» — qolgan hamma narsa haqida (nima?): Что это? Это дом. Это вода'. «семья'» (oila) va «класс» (sinf) ham — «Что?».",
  en:"«Кто?» is for people and animals: Кто это? Это ма'ма. Это ко'шка. «Что?» is for everything else: Что это? Это дом. Это вода'. The words «семья'» (family) and «класс» (class) are also «Что?»."},
 // Блок «живое / неживое» (остаётся по решению владельца): строки таблицы [слово, вопрос и ответ]
 look:{ru:"Смотрите на слово, а не на жизнь. Цветок и дерево растут, но о них спрашивают «Что?». Ми'шка — игрушка, но о нём спрашивают «Кто?». Запоминайте слово вместе с вопросом.",
  uz:"Soʻzga qarang, hayotga emas. Gul va daraxt oʻsadi, lekin ular haqida «Что?» deb soʻraladi. Mishka — oʻyinchoq, lekin u haqida «Кто?» deb soʻraladi. Soʻzni savol bilan birga yodlang.",
  en:"Look at the word, not at real life. A flower and a tree grow, but we ask «Что?». A teddy bear is a toy, but we ask «Кто?». Learn the word together with its question.",
  rows:[["цвето'к, де'рево","Что это? Это цветок.","gul, daraxt","flower, tree"],["ми'шка","Кто это? Это мишка.","mishka (oʻyinchoq ayiqcha)","teddy bear"]]},
 // «Пишем правильно»
 punct:[
  {ru:"Предложение начинается с заглавной буквы: Это дом. Имя тоже: Нодира', Ахма'д.",uz:"Gap bosh harf bilan boshlanadi: Это дом. Ism ham: Нодира', Ахма'д.",en:"A sentence starts with a capital letter: Это дом. A name does too: Нодира', Ахма'д."},
  {ru:"В конце — точка или «?»: Это дом. Это дом?",uz:"Oxirida — nuqta yoki «?»: Это дом. Это дом?",en:"At the end — a full stop or «?»: Это дом. Это дом?"},
  {ru:"После «Да» и «Нет» — запятая: Да, это дом. Нет, это не дом.",uz:"«Да» va «Нет» dan keyin — vergul: Да, это дом. Нет, это не дом.",en:"After «Да» and «Нет» — a comma: Да, это дом. Нет, это не дом."},
  {ru:"Слово «и» соединяет слова: стол и стул. Между двумя словами запятая не нужна.",uz:"«и» soʻzi soʻzlarni bogʻlaydi: стол и стул. Ikki soʻz orasiga vergul kerak emas.",en:"The word «и» joins words: стол и стул. No comma is needed between the two words."}
 ],
 // Отрицание
 neg:[
  {ru:"«не» стоит ПЕРЕД словом: Это не стол. В узбекском «emas» стоит ПОСЛЕ слова: Bu stol emas.",uz:"«не» soʻzdan OLDIN turadi: Это не стол. Oʻzbekchada «emas» soʻzdan KEYIN turadi: Bu stol emas.",en:"«не» stands BEFORE the word: Это не стол. In Uzbek «emas» stands AFTER the word: Bu stol emas."},
  {ru:"Ошибка: «Это стол не». Так говорить нельзя. Правильно: «Это не стол».",uz:"Xato: «Это стол не». Bunday deyish mumkin emas. Toʻgʻrisi: «Это не стол».",en:"Mistake: «Это стол не». You cannot say this. Correct: «Это не стол»."},
  {ru:"«Нет» — это ответ (yoʻq): Нет, это не стол. «не» — слово внутри предложения (emas).",uz:"«Нет» — javob (yoʻq): Нет, это не стол. «не» — gap ichidagi soʻz (emas).",en:"«Нет» is an answer (no): Нет, это не стол. «не» is a word inside the sentence (not)."}
 ],
 // Кто/Что — контраст с родным языком
 anim:[
  {ru:"Русский язык различает «Кто?» (люди, животные) и «Что?» (вещи, еда, места).",uz:"Rus tili «Кто?» (odamlar, hayvonlar) va «Что?» (narsalar, ovqat, joylar) ni ajratadi.",en:"Russian separates «Кто?» (people, animals) and «Что?» (things, food, places)."},
  {ru:"В узбекском «Bu kim?» — о человеке; о животном часто спрашивают «Bu nima?». В английском о животном тоже часто говорят «What is this?».",uz:"Oʻzbekchada «Bu kim?» — odam haqida; hayvon haqida koʻpincha «Bu nima?» deb soʻraladi. Inglizchada ham hayvon haqida koʻpincha «What is this?» deyiladi.",en:"In Uzbek «Bu kim?» is for a person; for an animal people often ask «Bu nima?». In English you also often say «What is this?» about an animal."},
  {ru:"Запомните по-русски: «Кто это? Это ко'шка.» А не «Что это? Это кошка.».",uz:"Ruscha eslab qoling: «Кто это? Это ко'шка.» «Что это? Это кошка.» emas.",en:"Remember in Russian: «Кто это? Это ко'шка.» Not «Что это? Это кошка.»."}
 ],
 // «Проверьте себя»: [ru, uz, en]
 chk:[["Я могу назвать 5 предметов: «Это …».","Men beshta narsani nomlay olaman: «Это …».","I can name 5 things: «Это …»."],["Я знаю, когда «Кто?», а когда «Что?».","«Кто?» va «Что?» qachon ishlatilishini bilaman.","I know when to use «Кто?» and when «Что?»."],["Я могу ответить «Да, это …» и «Нет, это не …».","Men «Да, это …» va «Нет, это не …» deb javob bera olaman.","I can answer «Да, это …» and «Нет, это не …»."],["Я могу составить 3 предложения о классе.","Men sinf haqida 3 ta gap tuza olaman.","I can make 3 sentences about the class."]],
 // «Что делать дальше» (числа заданий подставляет страница)
 next:[["Выучите слова: «Словарь» → «Учить» (10 минут в день). Сначала 24 основных слова.","Soʻzlarni oʻrganing: «Lugʻat» → «Oʻrganish» (kuniga 10 daqiqa). Avval 24 ta asosiy soʻz.","Learn the words: «Words» → «Learn» (10 minutes a day). First the 24 core words."],["«Тренажёр» → «Микс»: 20 заданий.","«Trenajyor» → «Aralash»: 20 ta topshiriq.","«Trainer» → «Mix»: 20 tasks."],["«Упражнения»: письменные, устные и парные. Ключи — под каждым.","«Mashqlar»: yozma, ogʻzaki va juftlikdagi. Kalitlar — har birining ostida.","«Exercises»: written, spoken and pair work. The key is under each one."],["«Тест»: проверьте себя без подсказок.","«Test»: oʻzingizni maslahatsiz tekshiring.","«Test»: check yourself without hints."]],
 // Подсказка про клавиатуру
 kbd:{ru:"Для заданий, где нужно печатать буквы, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.",
  uz:"Harf yoziladigan topshiriqlar uchun rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berish mumkin.",
  en:"For tasks where you type letters, add a Russian keyboard: Settings → Language and input → Add keyboard → «Русский». You can also answer aloud."},
 // Пояснение к знаку ударения
 stressnote:{ru:"Знак ´ показывает ударную гласную. Нет знака — в слове один слог или в слове есть «ё» (она всегда ударная).",
  uz:"´ belgisi urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor yoki soʻzda «ё» bor (u doim urgʻuli).",
  en:"The mark ´ shows the stressed vowel. No mark — the word has one syllable or contains «ё» (it is always stressed)."}
};

/* ---------- упражнения в тетрадь ---------- */
RKI.add("exercises",[
 {"n":1,"st":1,"g":"Кто или что?","task":"Вставить вопросительное слово «Кто» или «Что».","tu":"«Кто» yoki «Что» soʻroq soʻzini qoʻying.","te":"Insert the question word «Кто» or «Что».","obr":"… это? Это де́вочка. → Кто это? Это де́вочка.","items":["… это? Это па́па.","… это? Это стул.","… это? Это я́блоко.","… это? Это ма́ма.","… это? Это друг.","… это? Это молоко́.","… это? Это окно́.","… это? Это студе́нтка.","… это? Это ко́шка.","… это? Это дом."],"key":"1) Кто; 2) Что; 3) Что; 4) Кто; 5) Кто; 6) Что; 7) Что; 8) Кто; 9) Кто; 10) Что.","ku":"«Кто» — odam va hayvon uchun (kim?). «Что» — narsa, ovqat, joy uchun (nima?).","ke":"«Кто» is for people and animals (who?). «Что» is for things, food and places (what?)."},
 {"n":2,"st":1,"g":"Кто или что?","task":"Разделить слова на две группы: «Кто это?» и «Что это?».","tu":"Soʻzlarni ikki guruhga ajrating: «Кто это?» (kim bu) va «Что это?» (nima bu).","te":"Sort the words into two groups: «Кто это?» (who) and «Что это?» (what).","obr":"подру́га — Кто это? Это подру́га.","items":["дом","друг","я́блоко","ко́шка","су́мка","студе́нт","па́па","окно́","брат","шко́ла"],"key":"Кто это? — друг, ко́шка, студе́нт, па́па, брат. Что это? — дом, я́блоко, су́мка, окно́, шко́ла.","ku":"«Кто это?» — kim bu? (odam, hayvon). «Что это?» — nima bu? (narsa, ovqat, joy).","ke":"«Кто это?» — who is this? (people, animals). «Что это?» — what is this? (things, food, places)."},
 {"n":10,"st":3,"g":"Закончи диалог","task":"Вставить пропущенные слова: Кто, Что, Да, Нет, не, и.","tu":"Tushib qolgan soʻzlarni qoʻying: Кто, Что, Да, Нет, не, и.","te":"Fill in the missing words: Кто, Что, Да, Нет, не, и.","obr":"— … это? — Это ма́льчик. → — Кто это? — Это ма́льчик.","items":["— … это? — Это хлеб.","— Это дверь? — …, это дверь.","— Это маши́на? — Нет, это … маши́на. Это авто́бус.","— … это? — Это А́нна.","— Это ключ? — …, это не ключ. Это ру́чка.","— … это? — Это челове́к.","— Что это? — Это ру́чка … тетра́дь.","— Это ма́ма? — …, это не ма́ма. Это се́стра."],"key":"1) Что; 2) Да; 3) не; 4) Кто; 5) Нет; 6) Кто; 7) и; 8) Нет.","ku":"«Кто» — odam; «Что» — narsa; «Да» — ha; «Нет» — yoʻq; «не» — emas (soʻzdan oldin turadi); «и» — va.","ke":"«Кто» — a person; «Что» — a thing; «Да» — yes; «Нет» — no; «не» — not (it stands before the word); «и» — and."},
 {"n":11,"st":3,"g":"Чтение","task":"Прочитать текст и ответить на вопросы полными предложениями. Если слова нет в тексте — ответить «Нет, это не …».\nЭто класс. Это стол и стул. Это окно́. Это учи́тель. Это студе́нт и студе́нтка. Это кни́га и ру́чка. Это не су́мка. Это тетра́дь.","tu":"Matnni oʻqing va savollarga toʻliq gap bilan javob bering. Agar soʻz matnda boʻlmasa — «Нет, это не …» deb javob bering.","te":"Read the text and answer the questions in full sentences. If the word is not in the text, answer «Нет, это не …».","obr":"Это доска́? → Нет, это не доска́.","items":["Это класс?","Это стул?","Это студе́нт?","Это ру́чка?","Это су́мка?","Это тетра́дь?","Это врач?","Это студе́нтка?"],"key":"1) Да, это класс. 2) Да, это стул. 3) Да, это студе́нт. 4) Да, это ру́чка. 5) Нет, это не су́мка. 6) Да, это тетра́дь. 7) Нет, это не врач. 8) Да, это студе́нтка.","ku":"Soʻz matnda bor — «Да, это …». Soʻz matnda yoʻq yoki «не» bilan kelgan (врач, сумка) — «Нет, это не …».","ke":"The word is in the text — «Да, это …». The word is not in the text or comes with «не» (врач, сумка) — «Нет, это не …»."},
 {"n":13,"st":4,"g":"Диалог","task":"Составить диалог из шести реплик по образцу. Использовать слова «яблоко» и «молоко» или другие два слова урока.","tu":"Namuna boʻyicha oltita replikali dialog tuzing. «яблоко» va «молоко» yoki darsdagi boshqa ikki soʻzdan foydalaning.","te":"Write a six-line dialogue following the model. Use «яблоко» and «молоко» or any two other words from the lesson.","obr":"— Это су́мка? — Да, это су́мка. — Это ру́чка? — Нет, это не ру́чка. Это кни́га. — Это тетра́дь? — Да, это тетра́дь.","items":[],"key":"Образец ответа: — Это я́блоко? — Да, это я́блоко. — Это молоко́? — Нет, это не молоко́. Это вода́. — Это сок? — Да, это сок.","check":["шесть реплик","есть вопрос «Это …?»","есть ответ «Да, это …»","есть ответ «Нет, это не …»","в конце каждого предложения знак"],"cu":["oltita replika","«Это …?» savoli bor","«Да, это …» javobi bor","«Нет, это не …» javobi bor","har bir gapning oxirida belgi bor"],"ce":["six lines","there is a question «Это …?»","there is an answer «Да, это …»","there is an answer «Нет, это не …»","a mark at the end of every sentence"],"ku":"Namuna javob. Avtomatik tekshiruv yoʻq: roʻyxat boʻyicha oʻzingizni tekshiring yoki juftingizga koʻrsating.","ke":"A model answer. There is no automatic check: use the checklist or show it to your partner."},
 {"n":14,"st":4,"g":"О себе","task":"Написать четыре предложения о том, что и кто рядом с вами. Использовать «Это …», «Это не …», вопрос «Кто это?» или «Что это?» и ответ на него.","tu":"Oʻzingiz atrofidagi narsa va odamlar haqida toʻrtta gap yozing. «Это …», «Это не …», «Кто это?» yoki «Что это?» savoli va unga javobdan foydalaning.","te":"Write four sentences about what and who is around you. Use «Это …», «Это не …», a question «Кто это?» or «Что это?» and its answer.","obr":"Это стул. Это не окно́. Кто это? Это друг.","items":[],"key":"Образец ответа: Это стол. Это не дверь. Что это? Это ру́чка.","check":["четыре предложения","есть «Это …»","есть «Это не …»","есть вопрос и ответ","заглавная буква и знак в конце"],"cu":["toʻrtta gap","«Это …» bor","«Это не …» bor","savol va javob bor","bosh harf va oxirida belgi bor"],"ce":["four sentences","«Это …» is used","«Это не …» is used","a question and an answer","a capital letter and a mark at the end"],"ku":"Namuna javob. Avtomatik tekshiruv yoʻq: roʻyxat boʻyicha oʻzingizni tekshiring.","ke":"A model answer. There is no automatic check: use the checklist."},
 {"n":15,"st":5,"g":"Комната","task":"Написать 5–7 предложений «Комната»: назвать предметы (не меньше пяти), использовать «и», «не», «Это …», один вопрос.","tu":"«Комната» haqida 5–7 ta gap yozing: kamida beshta narsani ayting, «и», «не», «Это …» va bitta savoldan foydalaning.","te":"Write 5–7 sentences «Комната» (a room): name at least five things; use «и», «не», «Это …» and one question.","obr":"Это ко́мната. Это стол и стул. Это окно́. Это не кни́га. Это телефо́н. Это ру́чка? Да, это ру́чка.","items":[],"key":"Образец ответа: Это ко́мната. Это стол и стул. Это окно́. Это кни́га и ру́чка. Это не су́мка. Что это? Это телефо́н.","check":["пять предметов","есть «и»","есть «не»","есть вопрос","заглавные буквы и знаки"],"cu":["beshta narsa","«и» bor","«не» bor","savol bor","bosh harflar va belgilar"],"ce":["five things","«и» is used","«не» is used","a question","capital letters and marks"],"ku":"Namuna javob. Avtomatik tekshiruv yoʻq: roʻyxat boʻyicha oʻzingizni tekshiring.","ke":"A model answer. There is no automatic check: use the checklist."}
]);

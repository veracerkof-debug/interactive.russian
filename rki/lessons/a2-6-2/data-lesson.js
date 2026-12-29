// Данные урока A2-6.2 «Кому нужно? Кому можно?» (модуль A2-6 «Кому?»): диалоги, ситуации, текст «Воскресенье у нас дома», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме омографов): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-5.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Здесь: дательный падеж существительных ЕДИНСТВЕННОГО числа готовыми формами (сестре, подруге, Нодире, Марии, Алишеру, Ахмаду, ребёнку, учителю, врачу, дедушке, бабушке; брату, маме, другу — повторение A1-10) и безличные конструкции: «Кому нужно + inf», «Кому нужен/нужна/нужно/нужны + им. п.», «Кому можно/нельзя/надо + inf», «Кому нравится/нравятся + им. п.», «Кому холодно/жарко/весело/скучно». Не вводятся: возраст (мне 21 год), «к кому», «помогать/дарить/давать», множественное число существительных (кроме слова «детям» в формуле), «чувствовать», «должен».
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (её брат, школьник), Ахмад 22 (Самарканд, друг), Мария 23 (Ташкент, студентка), дедушка (Абдулла, сад, чай, двор) и бабушка (Хадича, цветы во дворе), мама (Дилфуза, учительница). Данил (6 лет) — «ребёнок».
// Колорит: двор самаркандского дома, чай дедушке, цветы бабушке [narody/uzbek.md, раздел 6; geroi.md: Хадича — «вышивка, внуки, цветы во дворе», Абдулла — «сад, чай, беседа с соседями»]; к старшим в узбекском — «siz», в русском в семье — «ты».
LESSON.dlg=[
 {
  "t": "Диалог 1. Во дворе",
  "l": [
   ["Алише́р: ","Нодира, кому нужен чай?","Nodira opa, kimga choy kerak?","Nodira, who needs tea?"],
   ["Ноди́ра: ","Дедушке нужен чай, а бабушке нужна вода.","Boboga choy kerak, buviga esa suv kerak.","Grandfather needs tea, and grandmother needs water."],
   ["Алише́р: ","Хорошо. А тебе?","Xoʻp. Senga-chi?","OK. And you?"],
   ["Ноди́ра: ","Мне нужен сок. И маме нужен чай.","Menga sharbat kerak. Onamga ham choy kerak.","I need juice. And Mom needs tea."],
   ["Алише́р: ","Хорошо. Сейчас.","Xoʻp. Hozir.","OK. Right away."]
  ]
 },
 {
  "t": "Диалог 2. Можно или нельзя?",
  "l": [
   ["Ахма́д: ","Нодира, Алишеру можно играть в футбол?","Nodira, Alisherga futbol oʻynash mumkinmi?","Nodira, can Alisher play football?"],
   ["Ноди́ра: ","Сейчас нельзя. Сейчас Алишеру надо читать.","Hozir mumkin emas. Hozir Alisher oʻqishi kerak.","Not now. Now Alisher has to read."],
   ["Ахма́д: ","А потом можно?","Keyin-chi, mumkinmi?","And later — can he?"],
   ["Ноди́ра: ","Потом можно.","Keyin mumkin.","Later he can."],
   ["Алише́р: ","Нодира, а мне можно смотреть фильм?","Nodira opa, menga film koʻrish mumkinmi?","Nodira, may I watch a film?"],
   ["Ноди́ра: ","Тоже нельзя. Читай, пожалуйста.","Bu ham mumkin emas. Oʻqi, iltimos.","Not that either. Read, please."]
  ]
 },
 {
  "t": "Диалог 3. Жарко и весело",
  "l": [
   ["Ахма́д: ","Нодира, тебе жарко?","Nodira, senga issiqmi?","Nodira, are you hot?"],
   ["Ноди́ра: ","Нет, мне хорошо. А Алишеру жарко.","Yoʻq, menga yaxshi. Alisherga esa issiq.","No, I feel fine. But Alisher feels hot."],
   ["Ахма́д: ","Нодира, а что нравится дедушке и бабушке?","Nodira, boboga va buviga nima yoqadi?","Nodira, and what do grandfather and grandmother like?"],
   ["Ноди́ра: ","Дедушке нравится чай, а бабушке нравятся цветы. Им весело.","Boboga choy yoqadi, buviga esa gullar yoqadi. Ular xursand.","Grandfather likes tea, and grandmother likes flowers. They are having fun."],
   ["Алише́р: ","Мне тоже весело!","Men ham xursandman!","I am having fun too!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Нужен, нужна, нужно, нужны",
  "l": [
   ["Алишеру нужен словарь. Нодире нужна книга. Маме нужно молоко. Ахмаду нужны билеты.","Alisherga lugʻat kerak. Nodiraga kitob kerak. Onamga sut kerak. Ahmadga chiptalar kerak.","Alisher needs a dictionary. Nodira needs a book. Mom needs milk. Ahmad needs tickets."],
   ["— Кому нужен словарь? — Алишеру. — Кому нужна книга? — Нодире.","— Kimga lugʻat kerak? — Alisherga. — Kimga kitob kerak? — Nodiraga.","— Who needs a dictionary? — Alisher. — Who needs a book? — Nodira."]
  ]
 },
 {
  "t": "Можно, нельзя, надо",
  "l": [
   ["Ребёнку нельзя спать здесь. Алишеру можно играть. Учителю надо читать.","Bolaga bu yerda uxlash mumkin emas. Alisherga oʻynash mumkin. Oʻqituvchiga oʻqish kerak.","A child must not sleep here. Alisher may play. The teacher has to read."],
   ["— Врачу можно сидеть здесь? — Да, можно. — А ребёнку? — Тоже можно.","— Shifokorga shu yerda oʻtirish mumkinmi? — Ha, mumkin. — Bolagachi? — Unga ham mumkin.","— May the doctor sit here? — Yes, he may. — And the child? — Also yes."]
  ]
 },
 {
  "t": "Нравится, нравятся, холодно, жарко",
  "l": [
   ["Дедушке нравится чай. Бабушке нравятся цветы. Нодире жарко. Алишеру весело.","Boboga choy yoqadi. Buviga gullar yoqadi. Nodiraga issiq. Alisher xursand.","Grandfather likes tea. Grandmother likes flowers. Nodira feels hot. Alisher is having fun."],
   ["Марии холодно. Ахмаду скучно. Подруге жарко. Другу весело.","Mariyaga sovuq. Ahmad zerikyapti. Dugonaga issiq. Doʻst xursand.","Maria feels cold. Ahmad is bored. A female friend feels hot. A friend is having fun."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Воскресенье у нас дома»",
 "s": [
  "Меня зовут Нодира. Я студентка.",
  "Сегодня у нас дома все.",
  "Дедушке нужен чай, а бабушке нужна вода.",
  "Бабушке нравятся цветы. Ей весело.",
  "Мама говорит: «Алишеру сейчас нельзя играть. Ему надо читать.»",
  "Потом Алишеру можно играть. Ему тоже весело.",
  "Ахмаду жарко. Ахмаду нужен сок."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman.",
  "Bugun uyimizda hamma bor.",
  "Boboga choy kerak, buviga esa suv kerak.",
  "Buviga gullar yoqadi. U xursand.",
  "Onam aytadi: «Alisherga hozir oʻynash mumkin emas. U oʻqishi kerak.»",
  "Keyin Alisherga oʻynash mumkin. U ham xursand.",
  "Ahmadga issiq. Ahmadga sharbat kerak."
 ],
 "e": [
  "My name is Nodira. I am a student.",
  "Today everybody is at our house.",
  "Grandfather needs tea, and grandmother needs water.",
  "Grandmother likes flowers. She is having fun.",
  "Mom says: «Alisher must not play now. He has to read.»",
  "Later Alisher may play. He is having fun too.",
  "Ahmad feels hot. Ahmad needs juice."
 ]
};
LESSON.models=[
 {
  "ru": "Алишеру нужен словарь. Нодире нужна книга. Маме нужно молоко. Ахмаду нужны билеты.",
  "uz": "«Нужен» — erkak soʻz (словарь), «нужна» — ayol soʻz (книга), «нужно» — oʻrta soʻz (молоко), «нужны» — koʻplik (билеты).",
  "en": "«Нужен» goes with a masculine word (словарь), «нужна» with a feminine one (книга), «нужно» with a neuter one (молоко), «нужны» with a plural (билеты)."
 },
 {
  "ru": "Ребёнку нельзя спать здесь. Алишеру можно играть. Учителю надо читать.",
  "uz": "Kim? + можно / нельзя / надо + «nima qilish?» (infinitiv).",
  "en": "Who? + можно / нельзя / надо + «what to do?» (the infinitive)."
 },
 {
  "ru": "Дедушке нравится чай. Бабушке нравятся цветы. Нодире жарко. Марии холодно.",
  "uz": "«Нравится» — bitta narsa, «нравятся» — koʻp narsa. «Жарко, холодно» — feʼlsiz: kim? + soʻz.",
  "en": "«Нравится» — one thing, «нравятся» — many things. «Жарко, холодно» — no verb: who? + the word."
 }
];

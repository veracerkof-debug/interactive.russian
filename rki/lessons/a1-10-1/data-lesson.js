// Данные урока A1-10.1 «Мне нравится / нужно / надо / можно / нельзя» (модуль A1-10 «Мне и с кем»): диалоги, ситуации, текст «Кейт: в кафе», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-9.5 и слова этого урока; дательный падеж как теория НЕ вводится — «мне, тебе, ему, ей, нам, вам, им» (единая формула модуля) и готовые формы имён даны как есть; «нужно/надо» — только с инфинитивом; «с кем?», «мне N лет / холодно», прошедшее и будущее не используются.
// Герои (канон docs/rki-geroi): Кейт 24 (Ташкент, учительница английского; любит путешествия и фотографию), Мария 23 (Ташкент, студентка-экономист), Нодира 21 (Самарканд, студентка; рисует и читает), Алишер 12 (Самарканд, школьник; футбол, фотографирует телефоном), Ахмад 22 (Самарканд, студент; путешествия, фотография), Анна 15 (Ташкент, школьница; рисует, танцует); официант без имени.
// Колорит: Ташкент — «много студентов, кафе, молодёжи» (docs/rki-geroi/uzbekistan-obshchee.md); гостю — чай и хлеб, «Marhamat!» — «Rahmat!» (docs/rki-geroi/narody/uzbek.md, разд. «ДА»). Названий кафе, улиц и школ нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. Кейт и Мария в кафе",
  "l": [
   ["Кейт: ","Привет, Мария! Тебе нравится это кафе?","Salom, Mariya! Senga bu kafe yoqadimi?","Hi, Maria! Do you like this café?"],
   ["Мария: ","Да, мне нравится здесь сидеть. А тебе?","Ha, menga bu yerda oʻtirish yoqadi. Senga-chi?","Yes, I like sitting here. And you?"],
   ["Кейт: ","Мне тоже нравится. Здесь можно фотографировать!","Menga ham yoqadi. Bu yerda suratga olish mumkin!","I like it too. You can take photos here!"],
   ["Мария: ","Хорошо! Но мне нужно идти в университет в три часа.","Yaxshi! Lekin menga soat uchda universitetga borish kerak.","Good! But I need to go to the university at three o'clock."],
   ["Кейт: ","А мне надо идти в школу в два часа.","Menga esa soat ikkida maktabga borish kerak.","And I have to go to school at two o'clock."]
  ]
 },
 {
  "t": "Диалог 2. Кейт и официант",
  "l": [
   ["Кейт: ","Здравствуйте! Можно меню?","Assalomu alaykum! Menyu olsam boʻladimi?","Hello! May I have the menu?"],
   ["Официант: ","Да, пожалуйста. Вот меню.","Ha, marhamat. Mana menyu.","Yes, please. Here is the menu."],
   ["Кейт: ","Спасибо! Здесь можно сидеть?","Rahmat! Bu yerda oʻtirish mumkinmi?","Thank you! May I sit here?"],
   ["Официант: ","Да, можно. Вам нравится чай?","Ha, mumkin. Sizga choy yoqadimi?","Yes, you may. Do you like tea?"],
   ["Кейт: ","Да, мне нравится чай. У вас есть чай?","Ha, menga choy yoqadi. Sizda choy bormi?","Yes, I like tea. Do you have tea?"],
   ["Официант: ","Да, есть. Пожалуйста!","Ha, bor. Marhamat!","Yes, we do. Please!"]
  ]
 },
 {
  "t": "Диалог 3. Нодира, Ахмад и Алишер дома",
  "l": [
   ["Ахмад: ","Привет, Нодира! Тебе нравится рисовать?","Salom, Nodira! Senga rasm chizish yoqadimi?","Hi, Nodira! Do you like drawing?"],
   ["Нодира: ","Да, мне нравится рисовать. А тебе нравится фотографировать?","Ha, menga rasm chizish yoqadi. Senga-chi, suratga olish yoqadimi?","Yes, I like drawing. And do you like taking photos?"],
   ["Ахмад: ","Да! Мне нравится путешествовать и фотографировать.","Ha! Menga sayohat qilish va suratga olish yoqadi.","Yes! I like travelling and taking photos."],
   ["Алишер: ","Нодира, можно играть в футбол дома?","Nodira, uyda futbol oʻynash mumkinmi?","Nodira, may I play football at home?"],
   ["Нодира: ","Нет, нельзя. Дома нельзя играть в футбол. Можно на улице.","Yoʻq, mumkin emas. Uyda futbol oʻynash mumkin emas. Koʻchada mumkin.","No, you may not. You must not play football at home. Outside you can."],
   ["Алишер: ","Хорошо!","Yaxshi!","Good!"],
   ["Нодира: ","Ахмад, вот чай и хлеб. Пожалуйста!","Ahmad, mana choy va non. Marhamat!","Ahmad, here are tea and bread. Please!"],
   ["Ахмад: ","Спасибо!","Rahmat!","Thank you!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Мне нравится …",
  "l": [
   ["Мне нравится чай. Тебе нравится кафе. Ему нравится футбол. Ей нравится рисовать.","Menga choy yoqadi. Senga kafe yoqadi. Unga futbol yoqadi. Unga rasm chizish yoqadi.","I like tea. You like the café. He likes football. She likes drawing."],
   ["Нам нравится парк. Вам нравится читать? Им нравится гулять.","Bizga bogʻ yoqadi. Sizga oʻqish yoqadimi? Ularga sayr qilish yoqadi.","We like the park. Do you like reading? They like to walk."],
   ["Мне нравятся цветы. Нодире нравится читать. Алишеру нравится футбол. Кейт нравится фотографировать.","Menga gullar yoqadi. Nodiraga oʻqish yoqadi. Alisherga futbol yoqadi. Keytga suratga olish yoqadi.","I like flowers. Nodira likes reading. Alisher likes football. Kate likes taking photos."]
  ]
 },
 {
  "t": "Мне нужно / надо …",
  "l": [
   ["Мне нужно идти. Тебе надо читать. Ему надо работать. Ей нужно идти в университет.","Menga ketish kerak. Senga oʻqish kerak. Unga ishlash kerak. Unga universitetga borish kerak.","I need to go. You must read. He has to work. She needs to go to the university."],
   ["Нам надо идти в школу. Вам нужно работать? Им надо спать.","Bizga maktabga borish kerak. Sizga ishlash kerakmi? Ularga uxlash kerak.","We have to go to school. Do you need to work? They must sleep."]
  ]
 },
 {
  "t": "Можно и нельзя",
  "l": [
   ["Здесь можно сидеть. Здесь можно фотографировать. Здесь нельзя спать.","Bu yerda oʻtirish mumkin. Bu yerda suratga olish mumkin. Bu yerda uxlash mumkin emas.","You can sit here. You can take photos here. You must not sleep here."],
   ["— Можно меню? — Да, пожалуйста. — Здесь можно фотографировать? — Да, можно.","— Menyu olsam boʻladimi? — Ha, marhamat. — Bu yerda suratga olish mumkinmi? — Ha, mumkin.","— May I have the menu? — Yes, please. — May I take photos here? — Yes, you may."],
   ["Дома нельзя играть в футбол. На улице можно.","Uyda futbol oʻynash mumkin emas. Koʻchada mumkin.","You must not play football at home. Outside you can."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Кейт: в кафе»",
 "s": [
  "Меня зовут Кейт. Я живу в Ташкенте. Я учительница.",
  "Это кафе в Ташкенте. Мне нравится это кафе.",
  "Здесь можно сидеть и фотографировать. Здесь нельзя спать.",
  "Мне нравится чай. Мария — моя подруга. Ей тоже нравится чай.",
  "Нам нравится здесь. Но мне надо идти в школу. Марии нужно идти в университет."
 ],
 "u": [
  "Mening ismim Keyt. Men Toshkentda yashayman. Men oʻqituvchiman.",
  "Bu Toshkentdagi kafe. Menga bu kafe yoqadi.",
  "Bu yerda oʻtirish va suratga olish mumkin. Bu yerda uxlash mumkin emas.",
  "Menga choy yoqadi. Mariya — mening dugonam. Unga ham choy yoqadi.",
  "Bizga bu yer yoqadi. Lekin menga maktabga borish kerak. Mariyaga universitetga borish kerak."
 ],
 "e": [
  "My name is Kate. I live in Tashkent. I am a teacher.",
  "This is a café in Tashkent. I like this café.",
  "Here you can sit and take photos. Here you must not sleep.",
  "I like tea. Maria is my friend. She likes tea too.",
  "We like it here. But I have to go to school. Maria needs to go to the university."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Мне нравится футбол. Мне нравится фотографировать. Мне нужно идти в школу. Дома мне нельзя играть в футбол.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Menga futbol yoqadi. Menga suratga olish yoqadi. Menga maktabga borish kerak. Uyda menga futbol oʻynash mumkin emas.",
  "en": "My name is Alisher. I am 12. I like football. I like taking photos. I need to go to school. At home I must not play football."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Мне нравится рисовать и танцевать. Мне надо идти в школу. Дома можно рисовать. В классе нельзя танцевать.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Menga rasm chizish va raqsga tushish yoqadi. Menga maktabga borish kerak. Uyda rasm chizish mumkin. Sinfda raqsga tushish mumkin emas.",
  "en": "My name is Anna. I am 15. I like drawing and dancing. I have to go to school. At home you can draw. In class you must not dance."
 },
 {
  "ru": "Меня зовут Ахмад. Мне 22 года. Я студент. Мне нравится путешествовать и фотографировать. Мне надо работать. Нодире нравится рисовать.",
  "uz": "Mening ismim Ahmad. Men 22 yoshdaman. Men talabaman. Menga sayohat qilish va suratga olish yoqadi. Menga ishlash kerak. Nodiraga rasm chizish yoqadi.",
  "en": "My name is Ahmad. I am 22. I am a student. I like travelling and taking photos. I have to work. Nodira likes drawing."
 }
];

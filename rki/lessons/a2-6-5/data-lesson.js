// Данные урока A2-6.5 «Друзьям, детям, студентам» (итог модуля A2-6 «Кому?»): диалоги, ситуации, текст «Суббота», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-5.3, слова уроков 6.1–6.3 (как «повторите») и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Здесь дательный падеж СУЩЕСТВИТЕЛЬНЫХ множественного числа (друзьям, детям, людям, родителям, студентам, туристам, ученикам, подругам, соседям, девочкам, мальчикам) после глаголов звонить, писать, помогать, давать, дарить, показывать, говорить, отправлять, объяснять; плюс итог модуля: кому нужно, нравится, нельзя; сколько лет. «К + дательный» и «по» — НЕ здесь (в другом уроке модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (её брат, школьник), Ахмад 22 (Самарканд, друг Нодиры, любит путешествия и фотографию; родители за кадром), Мария 23 (Ташкент, студентка-экономист), Кейт 24 (Ташкент, учительница английского в частной школе). Безымянные: туристы, ученики, дети, соседи.
// Колорит: туристы приезжают в Самарканд; гостям и туристам принято дарить сувениры [А, uzbekistan-obshchee.md]; подарки и цветы на день рождения.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. После урока",
  "l": [
   ["Ахма'д: ","Нодира, кому ты звонишь?","Nodira, kimga qoʻngʻiroq qilyapsan?","Nodira, whom are you calling?"],
   ["Ноди'ра: ","Подругам. А ты кому пишешь?","Dugonalarimga. Sen kimga yozyapsan?","My friends. And whom are you writing to?"],
   ["Ахма'д: ","Я пишу родителям.","Men ota-onamga yozyapman.","I am writing to my parents."],
   ["Ноди'ра: ","Хорошо. А потом я звоню бабушке и дедушке.","Yaxshi. Keyin men buvim va bobomga qoʻngʻiroq qilaman.","Good. And then I call my grandmother and grandfather."],
   ["Ахма'д: ","А я потом пишу друзьям.","Men esa keyin doʻstlarimga yozaman.","And later I write to my friends."]
  ]
 },
 {
  "t": "Диалог 2. В школе",
  "l": [
   ["Мари'я: ","Кейт, что ты делаешь сегодня?","Keyt, bugun nima qilyapsan?","Kate, what are you doing today?"],
   ["Кейт: ","Я работаю в школе. Я объясняю правило ученикам.","Men maktabda ishlayapman. Men oʻquvchilarga qoidani tushuntiryapman.","I am working at school. I am explaining the rule to the pupils."],
   ["Мари'я: ","Ученикам нравится урок?","Oʻquvchilarga dars yoqadimi?","Do the pupils like the lesson?"],
   ["Кейт: ","Да. Детям нравится урок. Мы показываем фотографии ученикам.","Ha. Bolalarga dars yoqadi. Biz oʻquvchilarga fotosuratlarni koʻrsatamiz.","Yes. The children like the lesson. We show photos to the pupils."],
   ["Мари'я: ","Хорошо!","Yaxshi!","Good!"]
  ]
 },
 {
  "t": "Диалог 3. Туристы",
  "l": [
   ["Ноди'ра: ","Ахмад, сегодня в Самарканд приезжают туристы. Ты знаешь?","Ahmad, bugun Samarqandga turistlar kelishadi. Bilasanmi?","Ahmad, today tourists come to Samarkand. Do you know?"],
   ["Ахма'д: ","Да, знаю. Я показываю город туристам. Я дарю туристам сувениры.","Ha, bilaman. Men turistlarga shaharni koʻrsataman. Turistlarga suvenir sovgʻa qilaman.","Yes, I know. I show the city to the tourists. I give souvenirs to the tourists."],
   ["Ноди'ра: ","Хорошо. А я говорю туристам: «Здравствуйте!»","Yaxshi. Men esa turistlarga: «Assalomu alaykum!» deyman.","Good. And I say to the tourists: «Hello!»"],
   ["Ахма'д: ","Спасибо, Нодира! Мы помогаем людям.","Rahmat, Nodira! Biz odamlarga yordam beramiz.","Thank you, Nodira! We help people."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кому звоним? Кому пишем?",
  "l": [
   ["Я звоню родителям. Нодира звонит подругам. Ахмад звонит друзьям.","Men ota-onamga qoʻngʻiroq qilaman. Nodira dugonalariga qoʻngʻiroq qiladi. Ahmad doʻstlariga qoʻngʻiroq qiladi.","I call my parents. Nodira calls her friends. Ahmad calls his friends."],
   ["Алишер пишет друзьям. Анна пишет подругам. Я отправляю письмо родителям.","Alisher doʻstlariga yozadi. Anna dugonalariga yozadi. Men ota-onamga xat joʻnataman.","Alisher writes to his friends. Anna writes to her friends. I send a letter to my parents."]
  ]
 },
 {
  "t": "Кому даём? Кому дарим?",
  "l": [
   ["Я дарю сувениры туристам. Мама даёт шоколад детям. Я дарю цветы девочкам.","Men turistlarga suvenir sovgʻa qilaman. Onam bolalarga shokolad beradi. Men qizlarga gul sovgʻa qilaman.","I give souvenirs to the tourists. Mother gives chocolate to the children. I give flowers to the girls."],
   ["Алишер дарит книги мальчикам. Мы даём чай соседям. Нодира дарит шоколад подругам.","Alisher oʻgʻil bolalarga kitob sovgʻa qiladi. Biz qoʻshnilarga choy beramiz. Nodira dugonalariga shokolad sovgʻa qiladi.","Alisher gives books to the boys. We give tea to the neighbours. Nodira gives chocolate to her friends."]
  ]
 },
 {
  "t": "Кому помогаем? Кому объясняем? Кому нравится?",
  "l": [
   ["Мы помогаем людям. Алишер помогает друзьям. Я помогаю студентам.","Biz odamlarga yordam beramiz. Alisher doʻstlariga yordam beradi. Men talabalarga yordam beraman.","We help people. Alisher helps his friends. I help the students."],
   ["Кейт объясняет правило ученикам. Ахмад показывает город туристам. Детям нравится парк. Студентам нужны книги.","Keyt oʻquvchilarga qoidani tushuntiradi. Ahmad turistlarga shaharni koʻrsatadi. Bolalarga bogʻ yoqadi. Talabalarga kitoblar kerak.","Kate explains the rule to the pupils. Ahmad shows the city to the tourists. The children like the park. The students need books."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Суббота»",
 "s": [
  "Меня зовут Нодира. Я студентка. Сегодня суббота.",
  "Утром я звоню подругам.",
  "Алишер — мой брат. Он ученик. Он помогает друзьям.",
  "Вечером в Самарканд приезжают туристы.",
  "Ахмад показывает город туристам.",
  "Я дарю туристам сувениры.",
  "Туристам нравится город."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Bugun shanba.",
  "Ertalab men dugonalarimga qoʻngʻiroq qilaman.",
  "Alisher — mening ukam. U oʻquvchi. U doʻstlariga yordam beradi.",
  "Kechqurun Samarqandga turistlar kelishadi.",
  "Ahmad turistlarga shaharni koʻrsatadi.",
  "Men turistlarga suvenir sovgʻa qilaman.",
  "Turistlarga shahar yoqadi."
 ],
 "e": [
  "My name is Nodira. I am a student. Today is Saturday.",
  "In the morning I call my friends.",
  "Alisher is my brother. He is a pupil. He helps his friends.",
  "In the evening tourists come to Samarkand.",
  "Ahmad shows the city to the tourists.",
  "I give souvenirs to the tourists.",
  "The tourists like the city."
 ]
};
LESSON.models=[
 {
  "ru": "Друзья — друзьям: Я звоню друзьям. Подруги — подругам: Нодира пишет подругам.",
  "uz": "Doʻstlar — doʻstlarga: Men doʻstlarimga qoʻngʻiroq qilaman. Dugonalar — dugonalarga: Nodira dugonalariga yozadi.",
  "en": "Friends — to friends: I call my friends. Female friends — to female friends: Nodira writes to her friends."
 },
 {
  "ru": "Студенты — студентам: Я помогаю студентам. Туристы — туристам: Ахмад показывает город туристам.",
  "uz": "Talabalar — talabalarga: Men talabalarga yordam beraman. Turistlar — turistlarga: Ahmad turistlarga shaharni koʻrsatadi.",
  "en": "Students — to students: I help the students. Tourists — to tourists: Ahmad shows the city to the tourists."
 },
 {
  "ru": "Дети — детям: Я дарю шоколад детям. Люди — людям: Мы помогаем людям.",
  "uz": "Bolalar — bolalarga: Men bolalarga shokolad sovgʻa qilaman. Odamlar — odamlarga: Biz odamlarga yordam beramiz.",
  "en": "Children — to children: I give chocolate to the children. People — to people: We help people."
 }
];

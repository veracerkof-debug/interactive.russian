// Данные урока A2-1.3 (итог модуля A2-1 «Нет, не было, чей?»): диалоги, ситуации, текст «Нодира: письмо от брата», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-3.3 и слова этого урока. Модуль A2-1 — родительный падеж единственного числа: «нет, не было, не будет», «чья? книга брата», «свой», предлоги из, с, от, до, из-за — урок вводит сам минимальными готовыми моделями, без ссылок на другие уроки модуля. Родительный — списками готовых слов по окончаниям.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка, читает), Ахмад 22 (Самарканд, таджик, друг Нодиры, общительный, любит путешествовать), Мария 23 (Ташкент, студентка-экономист, готовит сладости семье), Кейт 24 (Лондон → Ташкент, учительница английского), Алишер 12 (Самарканд, школьник, футбол). Колорит: магазин без названия (безымянный продавец), вокзал, письмо; «гата» — армянский сладкий пирог (деталь Марии из базы). Цен нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. В магазине",
  "l": [
   ["Мария: ","Здравствуйте! Мне нужен сахар для гаты.","Assalomu alaykum! Menga gata uchun shakar kerak (gata — armancha shirin pirog).","Hello! I need sugar for gata (an Armenian sweet pie)."],
   ["Продавец: ","Здравствуйте! Сегодня сахара нет. Вчера не было сахара, и завтра не будет.","Assalomu alaykum! Bugun shakar yoʻq. Kecha ham shakar yoʻq edi, ertaga ham boʻlmaydi.","Hello! There is no sugar today. There was no sugar yesterday, and there will be none tomorrow."],
   ["Мария: ","Хорошо. А хлеб есть?","Yaxshi. Non bormi?","Fine. Is there any bread?"],
   ["Продавец: ","Хлеб есть. А чая нет.","Non bor. Choy esa yoʻq.","There is bread. But there is no tea."],
   ["Мария: ","Тогда дайте, пожалуйста, хлеб. Спасибо!","Unda, iltimos, non bering. Rahmat!","Then give me bread, please. Thank you!"]
  ]
 },
 {
  "t": "Диалог 2. На вокзале",
  "l": [
   ["Ахмад: ","Кейт, привет! Ты едешь из Ташкента?","Keyt, salom! Sen Toshkentdan kelyapsanmi?","Kate, hi! Are you coming from Tashkent?"],
   ["Кейт: ","Да, из Ташкента. Я из Лондона, но живу в Ташкенте.","Ha, Toshkentdan. Men Londondanman, lekin Toshkentda yashayman.","Yes, from Tashkent. I am from London, but I live in Tashkent."],
   ["Кейт: ","Ахмад, далеко до дома?","Ahmad, uygacha uzoqmi?","Ahmad, is it far to the house?"],
   ["Ахмад: ","Нет, от вокзала до дома 10 минут пешком.","Yoʻq, vokzaldan uygacha piyoda 10 daqiqa.","No, from the station to the house it is 10 minutes on foot."],
   ["Кейт: ","Хорошо!","Yaxshi!","Good!"]
  ]
 },
 {
  "t": "Диалог 3. Письмо от брата",
  "l": [
   ["Мария: ","Нодира, что это?","Nodira, bu nima?","Nodira, what is this?"],
   ["Нодира: ","Письмо от брата. Алишер пишет: «Вчера не было футбола из-за дождя».","Ukamdan xat. Alisher yozadi: «Kecha yomgʻir sababli futbol boʻlmadi».","A letter from my brother. Alisher writes: «There was no football yesterday because of the rain»."],
   ["Мария: ","А сегодня?","Bugun-chi?","And today?"],
   ["Нодира: ","Сегодня футбола нет. Завтра будет.","Bugun futbol yoʻq. Ertaga boʻladi.","There is no football today. Tomorrow there will be."],
   ["Мария: ","Алишер любит футбол, да?","Alisher futbolni yaxshi koʻradi, shundaymi?","Alisher likes football, doesn’t he?"],
   ["Нодира: ","Да, очень! Он идёт из школы на футбол.","Ha, juda! U maktabdan futbolga boradi.","Yes, very much! He goes from school to football."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Откуда? Из Ташкента, из школы",
  "l": [
   ["Откуда вы? Я из Ташкента. Я из Самарканда. Я из Лондона.","Siz qayerdansiz? Men Toshkentdanman. Men Samarqanddanman. Men Londondanman.","Where are you from? I am from Tashkent. I am from Samarkand. I am from London."],
   ["Алишер идёт из школы. Мария идёт из магазина. Ахмад идёт из университета.","Alisher maktabdan keladi. Mariya doʻkondan keladi. Ahmad universitetdan keladi.","Alisher is coming from school. Mariya is coming from the shop. Ahmad is coming from the university."],
   ["Кейт идёт с работы. Алишер идёт с футбола. Ахмад идёт с лекции. Мария идёт с вокзала.","Keyt ishdan keladi. Alisher futboldan keladi. Ahmad maʼruzadan keladi. Mariya vokzaldan keladi.","Kate is coming from work. Alisher is coming from football. Ahmad is coming from the lecture. Mariya is coming from the station."]
  ]
 },
 {
  "t": "От кого? До вокзала",
  "l": [
   ["Письмо от брата. Письмо от мамы. Письмо от Нодиры. Письмо от Кейт.","Aka/ukadan xat. Onadan xat. Nodiradan xat. Keytdan xat.","A letter from my brother. A letter from mum. A letter from Nodira. A letter from Kate."],
   ["Это письмо из Англии. Это письмо из Лондона.","Bu Angliyadan xat. Bu Londondan xat.","This is a letter from England. This is a letter from London."],
   ["От дома до вокзала 10 минут пешком. От школы до дома 5 минут. До университета 15 минут.","Uydan vokzalgacha piyoda 10 daqiqa. Maktabdan uygacha 5 daqiqa. Universitetgacha 15 daqiqa.","From the house to the station it is 10 minutes on foot. From the school to the house it is 5 minutes. To the university it is 15 minutes."]
  ]
 },
 {
  "t": "С девяти до пяти, из-за дождя",
  "l": [
   ["Уроки с девяти до пяти. Футбол с пяти до шести. Занятия с понедельника до пятницы.","Darslar soat 9 dan 5 gacha. Futbol soat 5 dan 6 gacha. Mashgʻulotlar dushanbadan jumagacha.","Lessons are from 9 to 5. Football is from 5 to 6. Classes are from Monday to Friday."],
   ["Мы не идём в парк из-за дождя. Футбола нет из-за дождя.","Yomgʻir sababli biz parkka bormaymiz. Yomgʻir sababli futbol yoʻq.","We are not going to the park because of the rain. There is no football because of the rain."],
   ["Письмо от меня. Письмо от него. Письмо от неё. Письмо от них.","Mendan xat. Undan xat. Undan xat. Ulardan xat.","A letter from me. A letter from him. A letter from her. A letter from them."]
  ]
 },
 {
  "t": "Нет, не было, не будет. Чья?",
  "l": [
   ["Сегодня нет молока. Вчера не было молока. Завтра не будет молока.","Bugun sut yoʻq. Kecha sut yoʻq edi. Ertaga sut boʻlmaydi.","There is no milk today. There was no milk yesterday. There will be no milk tomorrow."],
   ["Это книга брата. Это сумка Нодиры. Это дом друга.","Bu aka/ukaning kitobi. Bu Nodiraning sumkasi. Bu doʻstning uyi.","This is my brother’s book. This is Nodira’s bag. This is a friend’s house."],
   ["Алишер читает свою книгу. Нодира берёт свою сумку. Я люблю свой дом.","Alisher oʻz kitobini oʻqiydi. Nodira oʻz sumkasini oladi. Men oʻz uyimni yaxshi koʻraman.","Alisher reads his own book. Nodira takes her own bag. I like my own house."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Нодира: письмо от брата»",
 "s": [
  "Меня зовут Нодира. Мне 21 год. Я студентка. Я из Самарканда.",
  "Занятия у меня с понедельника до пятницы, с девяти до пяти.",
  "Сегодня я иду из университета домой. От университета до дома 10 минут пешком.",
  "У меня письмо от брата. Алишер пишет: «Вчера не было футбола из-за дождя. Сегодня футбола нет. Завтра будет футбол!»",
  "Я иду в магазин. Сегодня там нет молока. Завтра молоко будет.",
  "Это сумка брата. Это книга Марии. Я читаю свою книгу."
 ],
 "u": [
  "Mening ismim Nodira. Men 21 yoshdaman. Men talabaman. Men Samarqanddanman.",
  "Mashgʻulotlarim dushanbadan jumagacha, soat 9 dan 5 gacha.",
  "Bugun men universitetdan uyga ketyapman. Universitetdan uygacha piyoda 10 daqiqa.",
  "Mening ukamdan xatim bor. Alisher yozadi: «Kecha yomgʻir sababli futbol boʻlmadi. Bugun futbol yoʻq. Ertaga futbol boʻladi!»",
  "Men doʻkonga ketyapman. Bugun u yerda sut yoʻq. Ertaga sut boʻladi.",
  "Bu ukamning sumkasi. Bu Mariyaning kitobi. Men oʻz kitobimni oʻqiyman."
 ],
 "e": [
  "My name is Nodira. I am 21. I am a student. I am from Samarkand.",
  "My classes are from Monday to Friday, from 9 to 5.",
  "Today I am going home from the university. From the university to the house it is 10 minutes on foot.",
  "I have a letter from my brother. Alisher writes: «There was no football yesterday because of the rain. There is no football today. Tomorrow there will be football!»",
  "I am going to the shop. There is no milk there today. Tomorrow there will be milk.",
  "This is my brother’s bag. This is Mariya’s book. I am reading my own book."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Я из Самарканда. Я иду из школы на футбол. Футбол с пяти до шести. Вчера не было футбола из-за дождя. Это сумка друга.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Men Samarqanddanman. Men maktabdan futbolga ketyapman. Futbol soat 5 dan 6 gacha. Kecha yomgʻir sababli futbol boʻlmadi. Bu doʻstning sumkasi.",
  "en": "My name is Alisher. I am 12. I am from Samarkand. I am going from school to football. Football is from 5 to 6. There was no football yesterday because of the rain. This is a friend’s bag."
 },
 {
  "ru": "Меня зовут Кейт. Мне 24 года. Я из Лондона, но живу в Ташкенте. Я учительница. Уроки у меня с девяти до пяти. Я иду с работы. Это письмо от мамы.",
  "uz": "Mening ismim Keyt. Men 24 yoshdaman. Men Londondanman, lekin Toshkentda yashayman. Men oʻqituvchiman. Darslarim soat 9 dan 5 gacha. Men ishdan kelyapman. Bu onamdan xat.",
  "en": "My name is Kate. I am 24. I am from London, but I live in Tashkent. I am a teacher. My lessons are from 9 to 5. I am coming from work. This is a letter from mum."
 }
];

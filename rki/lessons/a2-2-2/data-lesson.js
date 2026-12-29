// Данные урока A2-2.2 «2–4 и 5+» (модуль A2-2 «Сколько?»): диалоги, ситуации, текст «Кейт: мой день», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-11.4 и слова этого урока. ЕДИНАЯ формула модуля — в theory.js (FORMULA). Цифры (1, 2, 5, 21 …) записываются цифрами; «двести, триста, пятьсот, тысяча, миллион, одна, две» вводятся здесь.
// Герои (канон docs/rki-geroi): Алишер 12 (Самарканд, школьник, 6 класс; футбол), Нодира 21 (Самарканд, студентка; читает, рисует), Ахмад 22 (Самарканд, студент; путешествия, фотография), Кейт 24 (Лондон → Ташкент, учительница английского в частной школе), Анна 15 (Ташкент, школьница; рисует). Продавец, покупатель и кассир — безымянные.
// Колорит: «Пожалуйста!» продавца — по-узбекски «Marhamat!», «Спасибо!» — «Rahmat!» (docs/rki-geroi/narody/uzbek.md, «ДА» 1 и 5); вокзал без названий и расписаний; цены — условные числа в рублях (деньги героев в Узбекистане не называются).
LESSON.dlg=[
 {
  "t": "Диалог 1. Алишер и Нодира дома",
  "l": [
   ["Алише́р: ","Нодира, сегодня у меня 4 урока.","Nodira, bugun mening 4 ta darsim bor.","Nodira, today I have 4 lessons."],
   ["Ноди́ра: ","Это много! Один урок — 45 минут?","Bu koʻp! Bitta dars 45 daqiqami?","That is a lot! One lesson is 45 minutes?"],
   ["Алише́р: ","Да, один урок — 45 минут. А в университете?","Ha, bitta dars 45 daqiqa. Universitetda-chi?","Yes, one lesson is 45 minutes. And at the university?"],
   ["Ноди́ра: ","В университете один урок — 90 минут.","Universitetda bitta dars 90 daqiqa.","At the university one lesson is 90 minutes."],
   ["Алише́р: ","90 минут! Потом я играю в футбол 1 час, а ты читаешь 2 часа?","90 daqiqa! Keyin men 1 soat futbol oʻynayman, sen esa 2 soat kitob oʻqiysanmi?","90 minutes! Then I play football for 1 hour, and you read for 2 hours?"],
   ["Ноди́ра: ","Да. Вечером мы пьём чай вместе.","Ha. Kechqurun birga choy ichamiz.","Yes. In the evening we have tea together."]
  ]
 },
 {
  "t": "Диалог 2. В магазине (покупатель и продавец)",
  "l": [
   ["Покупа́тель: ","Здравствуйте! Сколько стоит хлеб?","Assalomu alaykum! Non qancha turadi?","Hello! How much is the bread?"],
   ["Продаве́ц: ","Хлеб стоит 5 рублей. Пожалуйста!","Non 5 rubl. Marhamat!","The bread costs 5 roubles. Here you are!"],
   ["Покупа́тель: ","А сыр?","Pishloq-chi?","And the cheese?"],
   ["Продаве́ц: ","Сыр стоит 21 рубль.","Pishloq 21 rubl turadi.","The cheese costs 21 roubles."],
   ["Покупа́тель: ","Дайте, пожалуйста, хлеб и сыр. Вот 30 рублей.","Iltimos, non va pishloq bering. Mana 30 rubl.","Give me the bread and the cheese, please. Here are 30 roubles."],
   ["Продаве́ц: ","Спасибо! Вот сдача — 4 рубля.","Rahmat! Mana qaytim — 4 rubl.","Thank you! Here is your change — 4 roubles."]
  ]
 },
 {
  "t": "Диалог 3. Ахмад на вокзале",
  "l": [
   ["Ахма́д: ","Здравствуйте! Мы едем вместе. Дайте, пожалуйста, 5 билетов.","Assalomu alaykum! Biz birga ketyapmiz. Iltimos, 5 ta bilet bering.","Hello! We are travelling together. Give me 5 tickets, please."],
   ["Касси́р: ","Пожалуйста. Поезд едет 4 часа.","Marhamat. Poyezd 4 soat yuradi.","Here you are. The train takes 4 hours."],
   ["Ахма́д: ","4 часа — это хорошо! И ещё 2 билета, пожалуйста.","4 soat — bu yaxshi! Yana 2 ta bilet, iltimos.","4 hours — that is good! And 2 more tickets, please."],
   ["Касси́р: ","Пожалуйста. Это 7 билетов.","Marhamat. Bu 7 ta bilet.","Here you are. That is 7 tickets."],
   ["Ахма́д: ","Спасибо!","Rahmat!","Thank you!"],
   ["Касси́р: ","Пожалуйста!","Marhamat!","You are welcome!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "1 час, 2 часа, 5 часов …",
  "l": [
   ["1 час. 2 часа. 5 часов. 21 час. 22 часа. 25 часов.","1 soat. 2 soat. 5 soat. 21 soat. 22 soat. 25 soat.","1 hour. 2 hours. 5 hours. 21 hours. 22 hours. 25 hours."],
   ["Урок — 45 минут. 1 минута, 2 минуты, 5 минут, 11 минут.","Dars — 45 daqiqa. 1 daqiqa, 2 daqiqa, 5 daqiqa, 11 daqiqa.","A lesson is 45 minutes. 1 minute, 2 minutes, 5 minutes, 11 minutes."]
  ]
 },
 {
  "t": "1 рубль, 2 рубля, 5 рублей …",
  "l": [
   ["Хлеб стоит 5 рублей. Сыр стоит 21 рубль. Чай стоит 32 рубля.","Non 5 rubl turadi. Pishloq 21 rubl turadi. Choy 32 rubl turadi.","The bread costs 5 roubles. The cheese costs 21 roubles. The tea costs 32 roubles."],
   ["1 доллар, 3 доллара, 8 долларов. 1 евро, 3 евро, 8 евро.","1 dollar, 3 dollar, 8 dollar. 1 yevro, 3 yevro, 8 yevro.","1 dollar, 3 dollars, 8 dollars. 1 euro, 3 euros, 8 euros."]
  ]
 },
 {
  "t": "100, 200, 1 тысяча, 1 миллион …",
  "l": [
   ["Билет стоит 100 рублей. 200 рублей — двести. 300 — триста. 500 — пятьсот.","Bilet 100 rubl turadi. 200 rubl — ikki yuz. 300 — uch yuz. 500 — besh yuz.","The ticket costs 100 roubles. 200 roubles — двести. 300 — триста. 500 — пятьсот."],
   ["1 тысяча, 2 тысячи, 5 тысяч, 21 тысяча. 1 миллион, 2 миллиона, 5 миллионов.","1 ming, 2 ming, 5 ming, 21 ming. 1 million, 2 million, 5 million.","1 thousand, 2 thousand, 5 thousand, 21 thousand. 1 million, 2 million, 5 million."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Кейт: мой день»",
 "s": [
  "Меня зовут Кейт. Мне 24 года. Я учительница и живу в Ташкенте.",
  "Сегодня у меня 4 урока. Один урок — 45 минут.",
  "В школе я работаю 6 часов. Потом я гуляю в парке 2 часа.",
  "Вечером я читаю 1 час и пью чай."
 ],
 "u": [
  "Mening ismim Keyt. Men 24 yoshdaman. Men oʻqituvchiman va Toshkentda yashayman.",
  "Bugun mening 4 ta darsim bor. Bitta dars — 45 daqiqa.",
  "Maktabda 6 soat ishlayman. Keyin parkda 2 soat sayr qilaman.",
  "Kechqurun 1 soat kitob oʻqiyman va choy ichaman."
 ],
 "e": [
  "My name is Kate. I am 24. I am a teacher and I live in Tashkent.",
  "Today I have 4 lessons. One lesson is 45 minutes.",
  "At school I work for 6 hours. Then I walk in the park for 2 hours.",
  "In the evening I read for 1 hour and drink tea."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Сегодня у меня 4 урока. Один урок — 45 минут. Потом я играю в футбол 2 часа.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Bugun mening 4 ta darsim bor. Bitta dars — 45 daqiqa. Keyin 2 soat futbol oʻynayman.",
  "en": "My name is Alisher. I am 12. Today I have 4 lessons. One lesson is 45 minutes. Then I play football for 2 hours."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Сегодня у меня 6 уроков. Потом я рисую 2 часа и читаю 1 час.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Bugun mening 6 ta darsim bor. Keyin 2 soat rasm chizaman va 1 soat kitob oʻqiyman.",
  "en": "My name is Anna. I am 15. Today I have 6 lessons. Then I draw for 2 hours and read for 1 hour."
 },
 {
  "ru": "Меня зовут Нодира. Мне 21 год. Я читаю 3 часа. Потом я рисую 1 час и пью чай.",
  "uz": "Mening ismim Nodira. Men 21 yoshdaman. 3 soat kitob oʻqiyman. Keyin 1 soat rasm chizaman va choy ichaman.",
  "en": "My name is Nodira. I am 21. I read for 3 hours. Then I draw for 1 hour and drink tea."
 }
];

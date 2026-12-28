// Данные урока A1-7.2 «Дни недели»: диалоги, ситуации, текст «Неделя Нодиры», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-6.5 и слова этого урока. Прошедшее время и родительный падеж как теория НЕ вводятся: «вчера» — только слово, «день недели» — готовое выражение.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (Самарканд, школьник), Ахмад 22 (Самарканд, студент, любит путешествовать),
// Ержан 30 (Ташкент, программист, друг Ахмада; футбол), Кейт 24 (Ташкент, учительница), Мария 23 (Ташкент, студентка-экономист, хор), Анна 15 (Ташкент, школьница, рисует и танцует).
// Колорит — только подтверждённое (docs/rki-geroi/uzbekistan-obshchee.md §5, kazakh.md §8): Навруз — праздник весны и выходные дни; домбра — казахский инструмент.
LESSON.days=[
 ["понедельник","dushanba","Monday","понедельник",1],
 ["вторник","seshanba","Tuesday","вторник",2],
 ["среда","chorshanba","Wednesday","среду",3],
 ["четверг","payshanba","Thursday","четверг",4],
 ["пятница","juma","Friday","пятницу",5],
 ["суббота","shanba","Saturday","субботу",6],
 ["воскресенье","yakshanba","Sunday","воскресенье",7]
];
LESSON.dlg=[
 {
  "t": "Диалог 1. Нодира и Алишер в Самарканде",
  "l": [
   ["Алишер: ","Нодира, какой сегодня день?","Nodira, bugun haftaning qaysi kuni?","Nodira, what day is it today?"],
   ["Нодира: ","Сегодня среда.","Bugun chorshanba.","Today is Wednesday."],
   ["Алишер: ","А завтра?","Ertaga-chi?","And tomorrow?"],
   ["Нодира: ","Завтра четверг. В четверг я иду на выставку.","Ertaga payshanba. Payshanba kuni men koʻrgazmaga boraman.","Tomorrow is Thursday. On Thursday I am going to an exhibition."],
   ["Алишер: ","А в субботу я играю в футбол.","Men esa shanba kuni futbol oʻynayman.","And on Saturday I play football."],
   ["Нодира: ","А в воскресенье мы дома. Воскресенье — выходной.","Yakshanba kuni esa biz uydamiz. Yakshanba — dam olish kuni.","And on Sunday we are at home. Sunday is a day off."]
  ]
 },
 {
  "t": "Диалог 2. Ахмад и Ержан по телефону",
  "l": [
   ["Ахмад: ","Алло! Привет, Ержан!","Allo! Salom, Yerjan!","Hello! Hi, Yerzhan!"],
   ["Ержан: ","Привет, Ахмад! Когда ты едешь в Ташкент?","Salom, Ahmad! Toshkentga qachon borasan?","Hi, Ahmad! When are you going to Tashkent?"],
   ["Ахмад: ","В субботу. Сегодня пятница.","Shanba kuni. Bugun juma.","On Saturday. Today is Friday."],
   ["Ержан: ","Хорошо! В субботу я дома.","Yaxshi! Shanba kuni men uydaman.","Good! On Saturday I am at home."],
   ["Ахмад: ","А в воскресенье?","Yakshanba kuni-chi?","And on Sunday?"],
   ["Ержан: ","В воскресенье я играю в футбол.","Yakshanba kuni men futbol oʻynayman.","On Sunday I play football."],
   ["Ахмад: ","Хорошо! Я еду на поезде. До свидания!","Yaxshi! Men poyezdda boraman. Xayr!","Good! I am going by train. Goodbye!"],
   ["Ержан: ","До свидания!","Xayr!","Goodbye!"]
  ]
 },
 {
  "t": "Диалог 3. Мария и Кейт в Ташкенте",
  "l": [
   ["Мария: ","Привет, Кейт! Какой завтра день?","Salom, Keyt! Ertaga haftaning qaysi kuni?","Hi, Kate! What day is it tomorrow?"],
   ["Кейт: ","Завтра пятница. Это рабочий день.","Ertaga juma. Bu ish kuni.","Tomorrow is Friday. It is a working day."],
   ["Мария: ","А суббота?","Shanba-chi?","And Saturday?"],
   ["Кейт: ","Суббота — выходной. В субботу я иду в парк. А ты?","Shanba — dam olish kuni. Shanba kuni men parkka boraman. Sen-chi?","Saturday is a day off. On Saturday I am going to the park. And you?"],
   ["Мария: ","Я иду на репетицию.","Men repetitsiyaga boraman.","I am going to a rehearsal."],
   ["Кейт: ","Хорошо! До свидания!","Yaxshi! Xayr!","Good! Goodbye!"],
   ["Мария: ","До свидания!","Xayr!","Goodbye!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Какой сегодня день?",
  "l": [
   ["Вчера — воскресенье, сегодня — понедельник, завтра — вторник.","Kecha — yakshanba, bugun — dushanba, ertaga — seshanba.","Yesterday — Sunday, today — Monday, tomorrow — Tuesday."],
   ["Какой сегодня день? — Сегодня пятница. А завтра? — Завтра суббота.","Bugun haftaning qaysi kuni? — Bugun juma. Ertaga-chi? — Ertaga shanba.","What day is it today? — Today is Friday. And tomorrow? — Tomorrow is Saturday."]
  ]
 },
 {
  "t": "Когда? В понедельник, во вторник …",
  "l": [
   ["В понедельник я хожу на лекцию. Во вторник я хожу в библиотеку. В среду я хожу в бассейн.","Dushanba kuni men maʼruzaga qatnayman. Seshanba kuni kutubxonaga qatnayman. Chorshanba kuni basseynga qatnayman.","On Monday I go to a lecture. On Tuesday I go to the library. On Wednesday I go to the pool."],
   ["В четверг я хожу на тренировку. В пятницу я хожу в театр. В субботу я хожу в парк. В воскресенье я дома.","Payshanba kuni mashgʻulotga qatnayman. Juma kuni teatrga boraman. Shanba kuni parkka boraman. Yakshanba kuni uydaman.","On Thursday I go to training. On Friday I go to the theatre. On Saturday I go to the park. On Sunday I am at home."]
  ]
 },
 {
  "t": "Каждый понедельник, каждую среду …",
  "l": [
   ["Каждый понедельник я хожу на лекцию. Каждую среду я хожу в библиотеку. Каждое воскресенье я дома.","Har dushanba men maʼruzaga qatnayman. Har chorshanba kutubxonaga qatnayman. Har yakshanba uydaman.","Every Monday I go to a lecture. Every Wednesday I go to the library. Every Sunday I am at home."],
   ["Каждый рабочий день я хожу в школу. Каждую неделю я хожу в бассейн.","Har ish kuni maktabga qatnayman. Har hafta basseynga qatnayman.","Every working day I go to school. Every week I go to the pool."]
  ]
 },
 {
  "t": "Рабочий день и выходной",
  "l": [
   ["Понедельник — рабочий день. Воскресенье — выходной.","Dushanba — ish kuni. Yakshanba — dam olish kuni.","Monday is a working day. Sunday is a day off."],
   ["Какой день — выходной? — Воскресенье. В воскресенье я дома.","Qaysi kun dam olish kuni? — Yakshanba. Yakshanba kuni men uydaman.","Which day is a day off? — Sunday. On Sunday I am at home."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Неделя Нодиры»",
 "s": [
  "Меня зовут Нодира. Я студентка. Я живу в Самарканде.",
  "Каждый понедельник я хожу на лекцию. Каждую среду я хожу в бассейн.",
  "Во вторник я хожу в библиотеку. В четверг я хожу на выставку.",
  "В пятницу я хожу в театр. В субботу я хожу в парк.",
  "Воскресенье — выходной. Я дома.",
  "Это моя неделя!"
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Men Samarqandda yashayman.",
  "Har dushanba men maʼruzaga qatnayman. Har chorshanba basseynga qatnayman.",
  "Seshanba kuni kutubxonaga qatnayman. Payshanba kuni koʻrgazmaga boraman.",
  "Juma kuni teatrga boraman. Shanba kuni parkka boraman.",
  "Yakshanba — dam olish kuni. Men uydaman.",
  "Bu — mening haftam!"
 ],
 "e": [
  "My name is Nodira. I am a student. I live in Samarkand.",
  "Every Monday I go to a lecture. Every Wednesday I go to the pool.",
  "On Tuesday I go to the library. On Thursday I go to an exhibition.",
  "On Friday I go to the theatre. On Saturday I go to the park.",
  "Sunday is a day off. I am at home.",
  "This is my week!"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Я живу в Самарканде. Каждый рабочий день я хожу в школу. В субботу я играю в футбол. В воскресенье я дома.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Men Samarqandda yashayman. Har ish kuni maktabga qatnayman. Shanba kuni futbol oʻynayman. Yakshanba kuni uydaman.",
  "en": "My name is Alisher. I am 12. I live in Samarkand. Every working day I go to school. On Saturday I play football. On Sunday I am at home."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Я живу в Ташкенте. Каждый рабочий день я хожу в школу. Каждую пятницу я танцую. В воскресенье я рисую.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Men Toshkentda yashayman. Har ish kuni maktabga qatnayman. Har juma raqsga tushaman. Yakshanba kuni rasm chizaman.",
  "en": "My name is Anna. I am 15. I live in Tashkent. Every working day I go to school. Every Friday I dance. On Sunday I draw."
 },
 {
  "ru": "Меня зовут Кейт. Я учительница. Я живу в Ташкенте. Каждый рабочий день я хожу на работу. Суббота — выходной. В субботу я иду в парк.",
  "uz": "Mening ismim Keyt. Men oʻqituvchiman. Men Toshkentda yashayman. Har ish kuni ishga qatnayman. Shanba — dam olish kuni. Shanba kuni parkka boraman.",
  "en": "My name is Kate. I am a teacher. I live in Tashkent. Every working day I go to work. Saturday is a day off. On Saturday I go to the park."
 }
];

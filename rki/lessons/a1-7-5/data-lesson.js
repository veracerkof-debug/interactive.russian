// Данные урока A1-7.5 (итог модуля A1-7 «Время»): диалоги, ситуации, текст «Мой день», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-6.5 и слова этого урока. Прошедшее и будущее время, родительный, дательный и творительный падежи как теория НЕ вводятся:
// «пятого мая» — готовая форма («так говорят»), «в среду» — готовая модель, как «в школу» (A1-6.1).
// Герои (канон docs/rki-geroi): Ахмад 22 (Самарканд, студент, любит путешествовать и фотографировать; живёт рядом с университетом и ходит пешком), Нодира 21 (Самарканд, студентка, рисует и читает),
// Алишер 12 (Самарканд, школьник, футбол), Кейт 24 (Ташкент, учительница английского; путешествия, фотография), Мария 23 (Ташкент, студентка-экономист), Анна 15 (Ташкент, школьница; рисует, танцует).
// Колорит — только подтверждённое (docs/rki-geroi/uzbekistan-obshchee.md §«Праздники»): Навруз — 21 марта [Б]; 1 сентября — День независимости [А]. Названий улиц, станций и достопримечательностей нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. Нодира и Алишер в Самарканде",
  "l": [
   ["Алишер: ","Нодира, который час?","Nodira, soat necha?","Nodira, what time is it?"],
   ["Нодира: ","Сейчас три часа десять минут.","Hozir soat uch, oʻn daqiqa.","It is ten past three (3:10)."],
   ["Алишер: ","Тренировка в четыре часа. Я иду на тренировку.","Mashgʻulot soat toʻrtda. Men mashgʻulotga ketyapman.","Training is at four o'clock. I am going to training."],
   ["Нодира: ","Хорошо! Идём вместе? Я иду в библиотеку.","Yaxshi! Birga ketamizmi? Men kutubxonaga ketyapman.","Good! Shall we go together? I am going to the library."],
   ["Алишер: ","Да, идём!","Ha, ketamiz!","Yes, let's go!"]
  ]
 },
 {
  "t": "Диалог 2. Ахмад и Нодира: какой день?",
  "l": [
   ["Нодира: ","Привет, Ахмад! Какой сегодня день?","Salom, Ahmad! Bugun haftaning qaysi kuni?","Hi, Ahmad! What day is it today?"],
   ["Ахмад: ","Привет, Нодира! Сегодня среда.","Salom, Nodira! Bugun chorshanba.","Hi, Nodira! Today is Wednesday."],
   ["Нодира: ","А когда экзамен?","Imtihon qachon?","And when is the exam?"],
   ["Ахмад: ","Экзамен в пятницу, в десять часов.","Imtihon juma kuni, soat oʻnda.","The exam is on Friday, at ten o'clock."],
   ["Нодира: ","Я читаю в библиотеке. Ты тоже?","Men kutubxonada oʻqiyapman. Sen ham oʻqiyapsanmi?","I am reading in the library. You too?"],
   ["Ахмад: ","Да, я тоже читаю. Идём вместе в четыре часа?","Ha, men ham oʻqiyapman. Soat toʻrtda birga boramizmi?","Yes, I am reading too. Shall we go together at four o'clock?"]
  ]
 },
 {
  "t": "Диалог 3. Кейт и Мария в Ташкенте",
  "l": [
   ["Кейт: ","Привет, Мария! Какое сегодня число?","Salom, Mariya! Bugun oyning nechasi?","Hi, Maria! What is the date today?"],
   ["Мария: ","Привет, Кейт! Сегодня двадцать первое марта.","Salom, Keyt! Bugun 21-mart.","Hi, Kate! Today is the twenty-first of March."],
   ["Кейт: ","Двадцать первое марта? Это праздник?","21-mart? Bu bayrammi?","The twenty-first of March? Is it a holiday?"],
   ["Мария: ","Да, это Навруз. Сегодня я отдыхаю.","Ha, bu Navroʻz. Bugun men dam olyapman.","Yes, it is Navruz. Today I am resting."],
   ["Кейт: ","Я тоже отдыхаю. Я гуляю в парке.","Men ham dam olyapman. Men parkda sayr qilyapman.","I am resting too. I am walking in the park."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Который час?",
  "l": [
   ["— Который час? — Сейчас пять часов.","— Soat necha? — Hozir soat besh.","— What time is it? — It is five o'clock."],
   ["Сейчас час. Сейчас два часа. Сейчас три часа десять минут.","Hozir soat bir. Hozir soat ikki. Hozir soat uch, oʻn daqiqa.","It is one o'clock. It is two o'clock. It is ten past three."],
   ["Урок в три часа. Лекция в девять часов. Обед в час.","Dars soat uchda. Maʼruza soat toʻqqizda. Tushlik soat birda.","The lesson is at three o'clock. The lecture is at nine o'clock. Lunch is at one o'clock."]
  ]
 },
 {
  "t": "Какой сегодня день?",
  "l": [
   ["Сегодня среда. Завтра четверг.","Bugun chorshanba. Ertaga payshanba.","Today is Wednesday. Tomorrow is Thursday."],
   ["Экзамен в пятницу. Лекция в понедельник. Встреча во вторник.","Imtihon juma kuni. Maʼruza dushanba kuni. Uchrashuv seshanba kuni.","The exam is on Friday. The lecture is on Monday. The meeting is on Tuesday."],
   ["Каждую субботу я гуляю в парке. Каждое воскресенье я отдыхаю дома.","Har shanba kuni men parkda sayr qilaman. Har yakshanba kuni men uyda dam olaman.","Every Saturday I walk in the park. Every Sunday I rest at home."]
  ]
 },
 {
  "t": "Какое сегодня число?",
  "l": [
   ["Сейчас март. Сегодня двадцать первое марта.","Hozir mart. Bugun 21-mart.","It is March now. Today is the twenty-first of March."],
   ["Навруз — двадцать первого марта. Первое сентября — праздник.","Navroʻz — 21-mart. 1-sentabr — bayram.","Navruz is on the twenty-first of March. The first of September is a holiday."],
   ["Экзамен в мае. Сегодня пятое мая. Лекция пятого мая.","Imtihon mayda. Bugun 5-may. Maʼruza 5-may kuni.","The exam is in May. Today is the fifth of May. The lecture is on the fifth of May."]
  ]
 },
 {
  "t": "Мой день",
  "l": [
   ["Утром я завтракаю. Днём я обедаю. Вечером я ужинаю.","Ertalab men nonushta qilaman. Kunduzi men tushlik qilaman. Kechqurun men kechki ovqat yeyman.","In the morning I have breakfast. In the daytime I have lunch. In the evening I have dinner."],
   ["Я завтракаю в семь часов. Я обедаю в час. Я ужинаю в семь часов.","Men soat yettida nonushta qilaman. Men soat birda tushlik qilaman. Men soat yettida kechki ovqat yeyman.","I have breakfast at seven o'clock. I have lunch at one o'clock. I have dinner at seven o'clock."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Ахмад: мой день»",
 "s": [
  "Меня зовут Ахмад. Я студент. Я живу в Самарканде.",
  "Университет близко. Я хожу в университет пешком.",
  "Утром я завтракаю в семь часов. В восемь часов я иду в университет.",
  "Лекция в девять часов. В час я обедаю.",
  "Вечером я ужинаю в семь часов. Потом я читаю.",
  "В субботу я гуляю и фотографирую город.",
  "В воскресенье я отдыхаю. Это мой день!"
 ],
 "u": [
  "Mening ismim Ahmad. Men talabaman. Men Samarqandda yashayman.",
  "Universitet yaqin. Men universitetga piyoda qatnayman.",
  "Ertalab men soat yettida nonushta qilaman. Soat sakkizda men universitetga ketyapman.",
  "Maʼruza soat toʻqqizda. Soat birda men tushlik qilaman.",
  "Kechqurun men soat yettida kechki ovqat yeyman. Keyin men oʻqiyman.",
  "Shanba kuni men sayr qilaman va shaharni suratga olaman.",
  "Yakshanba kuni men dam olaman. Bu — mening kunim!"
 ],
 "e": [
  "My name is Ahmad. I am a student. I live in Samarkand.",
  "The university is near. I walk to the university.",
  "In the morning I have breakfast at seven o'clock. At eight o'clock I go to the university.",
  "The lecture is at nine o'clock. At one o'clock I have lunch.",
  "In the evening I have dinner at seven o'clock. Then I read.",
  "On Saturday I walk and photograph the city.",
  "On Sunday I rest. This is my day!"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Нодира. Я студентка. Я живу в Самарканде. Утром я завтракаю в восемь часов. В девять часов я еду в университет на автобусе. Вечером я читаю дома. В воскресенье я рисую.",
  "uz": "Mening ismim Nodira. Men talabaman. Men Samarqandda yashayman. Ertalab men soat sakkizda nonushta qilaman. Soat toʻqqizda men universitetga avtobusda ketyapman. Kechqurun men uyda oʻqiyman. Yakshanba kuni men rasm chizaman.",
  "en": "My name is Nodira. I am a student. I live in Samarkand. In the morning I have breakfast at eight o'clock. At nine o'clock I go to the university by bus. In the evening I read at home. On Sunday I draw."
 },
 {
  "ru": "Меня зовут Кейт. Я учительница. Я живу в Ташкенте. В восемь часов я еду на работу на метро. Урок в девять часов. Вечером я гуляю в парке. В субботу я фотографирую город.",
  "uz": "Mening ismim Keyt. Men oʻqituvchiman. Men Toshkentda yashayman. Soat sakkizda men ishga metroda ketyapman. Dars soat toʻqqizda. Kechqurun men parkda sayr qilaman. Shanba kuni men shaharni suratga olaman.",
  "en": "My name is Kate. I am a teacher. I live in Tashkent. At eight o'clock I go to work by metro. The lesson is at nine o'clock. In the evening I walk in the park. On Saturday I photograph the city."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Я живу в Ташкенте. В восемь часов я иду в школу. Школа близко. В пять часов я рисую. В пятницу и в субботу я танцую.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Men Toshkentda yashayman. Soat sakkizda men maktabga ketyapman. Maktab yaqin. Soat beshda men rasm chizaman. Juma va shanba kuni men raqsga tushaman.",
  "en": "My name is Anna. I am 15. I live in Tashkent. At eight o'clock I go to school. The school is near. At five o'clock I draw. On Friday and on Saturday I dance."
 }
];

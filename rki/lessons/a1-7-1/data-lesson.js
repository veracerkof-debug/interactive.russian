// Данные урока A1-7.1 «Сколько времени?»: диалоги, ситуации, текст «День Нодиры», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-6.5 и слова этого урока. Родительный падеж (часа, минут, времени) НЕ объясняется: «час / часа / часов» — готовая счётная формула, как «рубль / рубля / рублей» (A1-5.6); минуты — «минута / минуты / минут» по тому же правилу (1; 2–4; 5 и больше); в примерах — числа 5, 10, 15 … 55 (всегда «минут»).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Ахмад 22 (таджик, Самарканд, студент, живёт рядом с университетом), Кейт 24 (Ташкент, учительница английского), Мария 23 (Ташкент, студентка-экономист), Анна 15 (Ташкент, школьница).
// Колорит (только подтверждённое): «Marhamat!» и чай гостю (uzbek.md, ДА 1); праздник в тексте «День Нодиры» — без обрядов (завтрак в шесть часов).
LESSON.dlg=[
 {
  "t": "Диалог 1. Нодира и Ахмад в Самарканде",
  "l": [
   ["Нодира: ","Привет, Ахмад! Пожалуйста, чай.","Salom, Ahmad! Marhamat, choy.","Hi, Ahmad! Please, have some tea."],
   ["Ахмад: ","Спасибо, Нодира! Который час?","Rahmat, Nodira! Soat necha?","Thank you, Nodira! What time is it?"],
   ["Нодира: ","Сейчас четыре часа пятнадцать минут.","Hozir soat toʻrt, oʻn besh daqiqa.","It is four fifteen now."],
   ["Ахмад: ","Лекция начинается в пять часов. Рано!","Maʼruza soat beshda boshlanadi. Hali erta!","The lecture starts at five o'clock. It is early!"],
   ["Нодира: ","Да, рано. Чай, пожалуйста!","Ha, erta. Choy iching, marhamat!","Yes, it is early. Tea, please!"]
  ]
 },
 {
  "t": "Диалог 2. На улице: сколько времени?",
  "l": [
   ["— ","Извините, пожалуйста, который час?","Kechirasiz, iltimos, soat necha?","Excuse me, please, what time is it?"],
   ["— ","Сейчас три часа десять минут.","Hozir soat uch, oʻn daqiqa.","It is three ten now."],
   ["— ","Спасибо! Урок начинается в три часа пятнадцать минут. Пора идти!","Rahmat! Dars soat uch, oʻn besh daqiqada boshlanadi. Ketish vaqti boʻldi!","Thank you! The lesson starts at three fifteen. It is time to go!"],
   ["— ","Пожалуйста!","Arzimaydi!","You are welcome!"]
  ]
 },
 {
  "t": "Диалог 3. Кейт и Мария в Ташкенте",
  "l": [
   ["Мария: ","Привет, Кейт! Сколько времени?","Salom, Keyt! Soat necha?","Hi, Kate! What time is it?"],
   ["Кейт: ","Привет, Мария! Сейчас ровно восемь часов.","Salom, Mariya! Hozir roppa-rosa soat sakkiz.","Hi, Maria! It is exactly eight o'clock now."],
   ["Мария: ","Восемь часов! Лекция начинается в девять часов. Пора идти!","Soat sakkiz! Maʼruza soat toʻqqizda boshlanadi. Ketish vaqti boʻldi!","Eight o'clock! The lecture starts at nine. It is time to go!"],
   ["Кейт: ","А урок начинается в девять часов тридцать минут. Я еду на работу на метро.","Mening darsim esa soat toʻqqiz, oʻttiz daqiqada boshlanadi. Men ishga metroda ketyapman.","And my lesson starts at nine thirty. I am going to work by metro."],
   ["Мария: ","До свидания, Кейт!","Xayr, Keyt!","Goodbye, Kate!"],
   ["Кейт: ","До свидания, Мария!","Xayr, Mariya!","Goodbye, Maria!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Который час?",
  "l": [
   ["Который час? — Сейчас два часа. Сколько времени? — Сейчас пять часов.","Soat necha? — Hozir soat ikki. Soat necha? — Hozir soat besh.","What time is it? — It is two o'clock. What time is it? — It is five o'clock."],
   ["Сейчас час. Сейчас четыре часа. Сейчас двенадцать часов. Сейчас ровно семь часов.","Hozir soat bir. Hozir soat toʻrt. Hozir soat oʻn ikki. Hozir roppa-rosa soat yetti.","It is one o'clock. It is four o'clock. It is twelve o'clock. It is exactly seven o'clock."]
  ]
 },
 {
  "t": "Часы и минуты",
  "l": [
   ["Сейчас три часа десять минут. Сейчас пять часов двадцать минут.","Hozir soat uch, oʻn daqiqa. Hozir soat besh, yigirma daqiqa.","It is three ten. It is five twenty."],
   ["Сейчас шесть часов тридцать пять минут. Сейчас час пятнадцать минут.","Hozir soat olti, oʻttiz besh daqiqa. Hozir soat bir, oʻn besh daqiqa.","It is six thirty-five. It is one fifteen."]
  ]
 },
 {
  "t": "Когда? В …",
  "l": [
   ["Когда начинается урок? — В девять часов. Когда обед? — В час.","Dars qachon boshlanadi? — Soat toʻqqizda. Tushlik qachon? — Soat birda.","When does the lesson start? — At nine o'clock. When is lunch? — At one o'clock."],
   ["Лекция начинается в два часа. Урок заканчивается в шесть часов.","Maʼruza soat ikkida boshlanadi. Dars soat oltida tugaydi.","The lecture starts at two o'clock. The lesson ends at six o'clock."]
  ]
 },
 {
  "t": "Утро, вечер, ночь",
  "l": [
   ["Утром мы завтракаем. Днём мы обедаем. Вечером мы ужинаем.","Ertalab biz nonushta qilamiz. Kunduzi biz tushlik qilamiz. Kechqurun biz kechki ovqat yeymiz.","In the morning we have breakfast. In the afternoon we have lunch. In the evening we have dinner."],
   ["Урок в девять часов. Сейчас восемь часов. Рано! Сейчас десять часов. Поздно! Пора идти!","Dars soat toʻqqizda. Hozir soat sakkiz. Erta! Hozir soat oʻn. Kech! Ketish vaqti boʻldi!","The lesson is at nine o'clock. It is eight o'clock now. Early! It is ten o'clock now. Late! It is time to go!"]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «День Нодиры»",
 "s": [
  "Меня зовут Нодира. Я студентка. Я живу в Самарканде.",
  "Каждый день я завтракаю в семь часов.",
  "Лекция начинается в девять часов. Я езжу в университет на автобусе.",
  "Днём, в час, я обедаю. Вечером, в семь часов, мы ужинаем.",
  "Сегодня праздник! Мы завтракаем в шесть часов. Это рано!",
  "Сейчас ночь. Поздно. Пора спать!"
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Men Samarqandda yashayman.",
  "Har kuni men soat yettida nonushta qilaman.",
  "Maʼruza soat toʻqqizda boshlanadi. Men universitetga avtobusda qatnayman.",
  "Kunduzi, soat birda, men tushlik qilaman. Kechqurun, soat yettida, biz kechki ovqat yeymiz.",
  "Bugun bayram! Biz soat oltida nonushta qilamiz. Bu erta!",
  "Hozir tun. Kech boʻldi. Uxlash vaqti!"
 ],
 "e": [
  "My name is Nodira. I am a student. I live in Samarkand.",
  "Every day I have breakfast at seven o'clock.",
  "The lecture starts at nine o'clock. I go to the university by bus.",
  "In the daytime, at one o'clock, I have lunch. In the evening, at seven o'clock, we have dinner.",
  "Today is a holiday! We have breakfast at six o'clock. That is early!",
  "It is night now. It is late. Time to sleep!"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Кейт. Я учительница. Я живу в Ташкенте. Урок начинается в девять часов. Каждый день я езжу на работу на метро. Сейчас восемь часов. Пора!",
  "uz": "Mening ismim Keyt. Men oʻqituvchiman. Men Toshkentda yashayman. Dars soat toʻqqizda boshlanadi. Har kuni men ishga metroda qatnayman. Hozir soat sakkiz. Ketish vaqti!",
  "en": "My name is Kate. I am a teacher. I live in Tashkent. The lesson starts at nine o'clock. Every day I go to work by metro. It is eight o'clock now. It is time!"
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Я живу в Ташкенте. Урок в школе начинается в восемь часов. Вечером, в шесть часов, я люблю танцевать.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Men Toshkentda yashayman. Maktabda dars soat sakkizda boshlanadi. Kechqurun, soat oltida, men raqsga tushishni yaxshi koʻraman.",
  "en": "My name is Anna. I am 15. I live in Tashkent. The lesson at school starts at eight o'clock. In the evening, at six o'clock, I like to dance."
 },
 {
  "ru": "Меня зовут Ахмад. Я студент. Я живу в Самарканде. Университет рядом. Лекция начинается в девять часов. Вечером, в шесть часов, я люблю гулять и фотографировать.",
  "uz": "Mening ismim Ahmad. Men talabaman. Men Samarqandda yashayman. Universitet yaqin. Maʼruza soat toʻqqizda boshlanadi. Kechqurun, soat oltida, men sayr qilishni va suratga olishni yaxshi koʻraman.",
  "en": "My name is Ahmad. I am a student. I live in Samarkand. The university is nearby. The lecture starts at nine o'clock. In the evening, at six o'clock, I like to walk and take photos."
 }
];

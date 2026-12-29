// Данные урока A1-11.1 «Буду + инфинитив» (модуль A1-11 «Планы»): диалоги, ситуации, текст «Алишер: завтра», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-10.4 и слова этого урока. Будущее время только составное «буду / будешь / будет / будем / будете / будут + инфинитив» (единая формула модуля); «быть» — одной строкой («Я буду дома»); совершенный вид, «пойду / поеду», «буду идти / ехать», повелительное и «Давайте» не вводятся; настоящее («читаю») — только для сравнения «сегодня — завтра».
// Герои (канон docs/rki-geroi): Алишер 12 (Самарканд, школьник; футбол, фотографирует), Нодира 21 (Самарканд, студентка; рисует, читает), Дилфуза (мама Нодиры и Алишера, учительница начальных классов), Ахмад 22 (Самарканд, студент; путешествия, фотография), Ержан 30 (Ташкент, программист, друг Ахмада), Кейт 24 (Ташкент, учительница английского), Мария 23 (Ташкент, студентка-экономист; готовит армянские сладости семье, папа Арам), Анна 15 (Ташкент, школьница; рисует, танцует).
// Колорит: младший брат зовёт старшую сестру «opa» (docs/rki-geroi/narody/uzbek.md, «ДА» 2); вокзал и дом — без названий; «Чай и хлеб» не повторяется (уже было в A1-10).
LESSON.dlg=[
 {
  "t": "Диалог 1. Алишер и Нодира дома",
  "l": [
   ["Алишер: ","Нодира, что ты будешь делать завтра?","Nodira, ertaga nima qilasan?","Nodira, what will you do tomorrow?"],
   ["Нодира: ","Завтра я буду в университете. А вечером буду дома. А ты?","Ertaga men universitetda boʻlaman. Kechqurun esa uyda boʻlaman. Sen-chi?","Tomorrow I will be at the university. And in the evening I will be at home. And you?"],
   ["Алишер: ","Я буду в школе. Потом буду играть в футбол.","Men maktabda boʻlaman. Keyin futbol oʻynayman.","I will be at school. Then I will play football."],
   ["Нодира: ","А что будет делать мама?","Ona-chi, ona nima qiladi?","And what will Mum do?"],
   ["Алишер: ","Мама будет работать. Вечером она будет готовить ужин.","Ona ishlaydi. Kechqurun u kechki ovqat tayyorlaydi.","Mum will work. In the evening she will cook supper."],
   ["Нодира: ","Хорошо! А вечером мы будем вместе дома.","Yaxshi! Kechqurun esa biz birga uyda boʻlamiz.","Good! And in the evening we will be at home together."]
  ]
 },
 {
  "t": "Диалог 2. Ахмад и Ержан по телефону",
  "l": [
   ["Ахмад: ","Алло, Ержан! Что ты будешь делать завтра?","Allo, Yerjan! Ertaga nima qilasan?","Hello, Yerzhan! What will you do tomorrow?"],
   ["Ержан: ","Привет, Ахмад! Завтра я буду работать. А ты?","Salom, Ahmad! Ertaga men ishlayman. Sen-chi?","Hi, Ahmad! Tomorrow I will work. And you?"],
   ["Ахмад: ","Я буду на вокзале. Буду ждать поезд.","Men vokzalda boʻlaman. Poyezdni kutaman.","I will be at the station. I will wait for the train."],
   ["Ержан: ","Ты будешь фотографировать?","Sen suratga olasanmi?","Will you take photos?"],
   ["Ахмад: ","Да, буду! Потом буду путешествовать. Ты будешь дома вечером?","Ha! Keyin sayohat qilaman. Sen kechqurun uyda boʻlasanmi?","Yes, I will! Then I will travel. Will you be at home in the evening?"],
   ["Ержан: ","Нет, не буду. Вечером я тоже буду работать.","Yoʻq, boʻlmayman. Kechqurun ham ishlayman.","No, I won't. In the evening I will work too."]
  ]
 },
 {
  "t": "Диалог 3. Кейт и Мария",
  "l": [
   ["Кейт: ","Мария, что вы с папой будете делать завтра?","Mariya, ertaga siz dadangiz bilan nima qilasiz?","Maria, what will you and your dad do tomorrow?"],
   ["Мария: ","Мы с папой будем дома. Я буду готовить ужин.","Biz dadam bilan uyda boʻlamiz. Men kechki ovqat tayyorlayman.","Dad and I will be at home. I will cook supper."],
   ["Кейт: ","А что будет делать папа?","Dadangiz-chi, u nima qiladi?","And what will your dad do?"],
   ["Мария: ","Папа будет работать. А ты?","Dadam ishlaydi. Sen-chi?","Dad will work. And you?"],
   ["Кейт: ","Я буду в школе. Вечером буду гулять в парке.","Men maktabda boʻlaman. Kechqurun bogʻda sayr qilaman.","I will be at school. In the evening I will walk in the park."],
   ["Мария: ","Хорошо! Скоро мы будем вместе пить чай в кафе!","Yaxshi! Tez orada biz kafeda birga choy ichamiz!","Good! Soon we will drink tea together in a café!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Я буду дома, ты будешь в школе …",
  "l": [
   ["Я буду дома. Ты будешь в школе. Он будет на вокзале. Она будет в парке.","Men uyda boʻlaman. Sen maktabda boʻlasan. U vokzalda boʻladi. U bogʻda boʻladi.","I will be at home. You will be at school. He will be at the station. She will be in the park."],
   ["Мы будем в кафе. Вы будете в университете? Они будут дома.","Biz kafeda boʻlamiz. Siz universitetda boʻlasizmi? Ular uyda boʻladi.","We will be in a café. Will you be at the university? They will be at home."]
  ]
 },
 {
  "t": "Я буду читать, ты будешь писать …",
  "l": [
   ["Сегодня я читаю. Завтра я буду читать. Ты будешь писать. Он будет работать. Она будет рисовать.","Bugun men oʻqiyapman. Ertaga men oʻqiyman. Sen yozasan. U ishlaydi. U rasm chizadi.","Today I am reading. Tomorrow I will read. You will write. He will work. She will draw."],
   ["Мы будем гулять. Вы будете отдыхать? Они будут играть.","Biz sayr qilamiz. Siz dam olasizmi? Ular oʻynaydi.","We will walk. Will you rest? They will play."]
  ]
 },
 {
  "t": "Что ты будешь делать? Не буду",
  "l": [
   ["— Что ты будешь делать завтра? — Я буду читать. — Ты будешь дома? — Да, буду.","— Ertaga nima qilasan? — Men oʻqiyman. — Sen uyda boʻlasanmi? — Ha, boʻlaman.","— What will you do tomorrow? — I will read. — Will you be at home? — Yes, I will."],
   ["Я не буду работать. Он не будет спать. Мы не будем играть. Они не будут дома.","Men ishlamayman. U uxlamaydi. Biz oʻynamaymiz. Ular uyda boʻlmaydi.","I will not work. He will not sleep. We will not play. They will not be at home."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Алишер: завтра»",
 "s": [
  "Меня зовут Алишер. Мне 12 лет. Я живу в Самарканде.",
  "Завтра я буду в школе. Потом я буду играть в футбол на улице.",
  "Вечером я буду дома. Моя сестра Нодира будет в университете.",
  "Вечером она будет дома и будет читать.",
  "Мама не будет дома. Она будет работать. Потом она будет готовить ужин.",
  "Вечером мы будем вместе пить чай."
 ],
 "u": [
  "Mening ismim Alisher. Men 12 yoshdaman. Men Samarqandda yashayman.",
  "Ertaga men maktabda boʻlaman. Keyin koʻchada futbol oʻynayman.",
  "Kechqurun men uyda boʻlaman. Opam Nodira universitetda boʻladi.",
  "Kechqurun u uyda boʻladi va kitob oʻqiydi.",
  "Ona uyda boʻlmaydi. U ishlaydi. Keyin kechki ovqat tayyorlaydi.",
  "Kechqurun biz birga choy ichamiz."
 ],
 "e": [
  "My name is Alisher. I am 12. I live in Samarkand.",
  "Tomorrow I will be at school. Then I will play football in the street.",
  "In the evening I will be at home. My sister Nodira will be at the university.",
  "In the evening she will be at home and will read.",
  "Mum will not be at home. She will work. Then she will cook supper.",
  "In the evening we will have tea together."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Алишер. Мне 12 лет. Завтра я буду в школе. Потом буду играть в футбол. Вечером буду фотографировать. Я не буду работать.",
  "uz": "Mening ismim Alisher. Men 12 yoshdaman. Ertaga men maktabda boʻlaman. Keyin futbol oʻynayman. Kechqurun suratga olaman. Men ishlamayman.",
  "en": "My name is Alisher. I am 12. Tomorrow I will be at school. Then I will play football. In the evening I will take photos. I will not work."
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Завтра я буду дома. Я буду рисовать и танцевать. Вечером буду читать. Утром я не буду спать.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Ertaga men uyda boʻlaman. Rasm chizaman va raqsga tushaman. Kechqurun oʻqiyman. Ertalab uxlamayman.",
  "en": "My name is Anna. I am 15. Tomorrow I will be at home. I will draw and dance. In the evening I will read. In the morning I will not sleep."
 },
 {
  "ru": "Меня зовут Ахмад. Мне 22 года. Завтра я буду на вокзале. Я буду ждать поезд и фотографировать. Потом я буду путешествовать.",
  "uz": "Mening ismim Ahmad. Men 22 yoshdaman. Ertaga men vokzalda boʻlaman. Poyezdni kutaman va suratga olaman. Keyin sayohat qilaman.",
  "en": "My name is Ahmad. I am 22. Tomorrow I will be at the station. I will wait for the train and take photos. Then I will travel."
 }
];

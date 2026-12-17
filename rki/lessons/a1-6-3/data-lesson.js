// Данные урока A1-6.3: диалоги, ситуации, текст, глаголы «ехать» и «ездить», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-5.6 и 13 слов этого урока. «Куда?» + «в / на» + Что? (A1-5) и «на + слово с -е» (как «где?» в A1-4) — готовые модели; творительного падежа нет.
// Герои (канон docs/rki-geroi): Ахмад 22 (Самарканд, студент, любит путешествовать), Нодира 21 (Самарканд, студентка), Алишер 12 (Самарканд, школьник), Кейт 24 (Ташкент, учительница английского, любит путешествовать), Мария 23 (Ташкент, студентка-экономист).
// Колорит: «Самарканд — старый город» (tajik.md, ДА 1); метро есть в Ташкенте (в Самарканде городского транспорта кроме автобуса не называем); увлечения героев — из geroi.json. Самолёт: «летят», а не «едут» (глагол «лететь» здесь не вводится).
LESSON.dlg=[
 {
  "t": "Диалог 1. Куда ты едешь?",
  "l": [
   ["— ","Привет, Ахмад! Куда ты едешь?","Salom, Ahmad! Qayerga ketyapsan?","Hi, Ahmad! Where are you going?"],
   ["— ","Привет, Нодира! Я еду на вокзал. Я еду в Ташкент.","Salom, Nodira! Men vokzalga ketyapman. Men Toshkentga ketyapman.","Hi, Nodira! I am going to the station. I am going to Tashkent."],
   ["— ","Ты едешь на такси?","Sen taksida ketyapsanmi?","Are you going by taxi?"],
   ["— ","Нет, я не езжу на такси. Я еду на автобусе.","Yoʻq, men taksida qatnamayman. Men avtobusda ketyapman.","No, I do not travel by taxi. I am going by bus."],
   ["— ","А в Ташкент?","Toshkentga-chi?","And to Tashkent?"],
   ["— ","В Ташкент — на поезде! Я люблю путешествовать.","Toshkentga — poyezdda! Men sayohat qilishni yaxshi koʻraman.","To Tashkent — by train! I love to travel."]
  ]
 },
 {
  "t": "Диалог 2. Как ты ездишь?",
  "l": [
   ["— ","Привет, Кейт! Как ты ездишь на работу?","Salom, Keyt! Sen ishga qanday qatnaysan?","Hi, Kate! How do you go to work?"],
   ["— ","Привет, Мария! Я обычно езжу на метро. Это быстро. А как ты ездишь в университет?","Salom, Mariya! Men odatda metroda qatnayman. Bu tez. Sen universitetga qanday qatnaysan?","Hi, Maria! I usually go by metro. It is fast. And how do you go to the university?"],
   ["— ","Я езжу на автобусе. А иногда на такси.","Men avtobusda qatnayman. Baʼzan taksida.","I go by bus. And sometimes by taxi."],
   ["— ","На такси дорого!","Taksi qimmat!","A taxi is expensive!"],
   ["— ","Да, дорого. Я езжу на такси редко.","Ha, qimmat. Men taksida kamdan-kam qatnayman.","Yes, it is expensive. I rarely go by taxi."]
  ]
 },
 {
  "t": "Диалог 3. На остановке",
  "l": [
   ["— ","Нодира, ты едешь в университет?","Nodira, sen universitetga ketyapsanmi?","Nodira, are you going to the university?"],
   ["— ","Да. Я каждый день езжу в университет на автобусе. А ты?","Ha. Men har kuni universitetga avtobusda qatnayman. Sen-chi?","Yes. I go to the university by bus every day. And you?"],
   ["— ","А я пешком. Школа здесь.","Men esa piyoda. Maktab shu yerda.","And I go on foot. The school is here."],
   ["— ","Ты никогда не ездишь на автобусе?","Sen hech qachon avtobusda qatnamaysanmi?","Do you never go by bus?"],
   ["— ","Иногда езжу. Это не быстро. Я люблю ездить на велосипеде!","Baʼzan qatnayman. Bu tez emas. Men velosipedda yurishni yaxshi koʻraman!","Sometimes I do. It is not fast. I love going by bicycle!"],
   ["— ","Вот автобус! До свидания!","Mana avtobus! Xayr!","Here is the bus! Goodbye!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Как вы едете?",
  "l": [
   ["Я еду на автобусе. Ты едешь на метро. Мы едем на такси. Они едут на поезде.","Men avtobusda ketyapman. Sen metroda ketyapsan. Biz taksida ketyapmiz. Ular poyezdda ketyapti.","I am going by bus. You are going by metro. We are going by taxi. They are going by train."],
   ["Алишер едет на велосипеде. Кейт едет на машине. Я не еду. Я пешком.","Alisher velosipedda ketyapti. Keyt mashinada ketyapti. Men ketmayapman. Men piyoda.","Alisher is going by bicycle. Kate is going by car. I am not going. I am on foot."]
  ]
 },
 {
  "t": "Сейчас: ехать",
  "l": [
   ["Сейчас я еду в школу. Сейчас ты едешь в парк. Сегодня Ахмад едет на вокзал.","Hozir men maktabga ketyapman. Hozir sen parkka ketyapsan. Bugun Ahmad vokzalga ketyapti.","Now I am going to school. Now you are going to the park. Today Ahmad is going to the station."],
   ["Вы едете в аэропорт. Мы едем в Ташкент. Они едут в университет.","Siz aeroportga ketyapsiz. Biz Toshkentga ketyapmiz. Ular universitetga ketyapti.","You are going to the airport. We are going to Tashkent. They are going to the university."]
  ]
 },
 {
  "t": "Каждый день: ездить",
  "l": [
   ["Каждый день я езжу на работу. Нодира часто ездит на автобусе. Мы всегда ездим на метро.","Men har kuni ishga qatnayman. Nodira tez-tez avtobusda qatnaydi. Biz doim metroda qatnaymiz.","Every day I go to work. Nodira often goes by bus. We always go by metro."],
   ["Они никогда не ездят на такси. Кейт обычно ездит на метро. Я езжу на такси редко.","Ular hech qachon taksida qatnamaydi. Keyt odatda metroda qatnaydi. Men taksida kamdan-kam qatnayman.","They never go by taxi. Kate usually goes by metro. I rarely go by taxi."]
  ]
 },
 {
  "t": "Быстро или медленно?",
  "l": [
   ["Самолёт — это быстро. Поезд — это быстро. Метро — это быстро.","Samolyot — bu tez. Poyezd — bu tez. Metro — bu tez.","A plane is fast. A train is fast. The metro is fast."],
   ["Автобус — это не быстро. Пешком — это медленно. Такси — это быстро, но дорого.","Avtobus — bu tez emas. Piyoda — bu sekin. Taksi — bu tez, lekin qimmat.","A bus is not fast. On foot is slow. A taxi is fast, but expensive."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Ахмад едет в Ташкент»",
 "s": [
  "Меня зовут Ахмад. Я студент. Я живу в Самарканде. Это старый город.",
  "Каждый день я езжу в университет на автобусе.",
  "Сегодня я не в университете. Я на вокзале. Я еду в Ташкент на поезде. Это быстро!",
  "Я люблю путешествовать."
 ],
 "u": [
  "Mening ismim Ahmad. Men talabaman. Men Samarqandda yashayman. Bu qadimiy shahar.",
  "Men har kuni universitetga avtobusda qatnayman.",
  "Bugun men universitetda emasman. Men vokzaldaman. Men Toshkentga poyezdda ketyapman. Bu tez!",
  "Men sayohat qilishni yaxshi koʻraman."
 ],
 "e": [
  "My name is Ahmad. I am a student. I live in Samarkand. It is an old city.",
  "Every day I go to the university by bus.",
  "Today I am not at the university. I am at the station. I am going to Tashkent by train. It is fast!",
  "I love to travel."
 ]
};
// глаголы: [инфинитив, [я, ты, он, мы, вы, они]]
LESSON.verbs=[
 ["ехать",["еду","едешь","едет","едем","едете","едут"]],
 ["ездить",["езжу","ездишь","ездит","ездим","ездите","ездят"]]
];
LESSON.models=[
 {
  "ru": "Меня зовут Ахмад. Я студент. Каждый день я езжу в университет на автобусе. Сегодня я еду на вокзал. Я еду в Ташкент на поезде.",
  "uz": "Mening ismim Ahmad. Men talabaman. Men har kuni universitetga avtobusda qatnayman. Bugun men vokzalga ketyapman. Men Toshkentga poyezdda ketyapman.",
  "en": "My name is Ahmad. I am a student. Every day I go to the university by bus. Today I am going to the station. I am going to Tashkent by train."
 },
 {
  "ru": "Меня зовут Нодира. Я студентка. Я езжу в университет на автобусе. Я люблю ездить на велосипеде. На такси я езжу редко.",
  "uz": "Mening ismim Nodira. Men talabaman. Men universitetga avtobusda qatnayman. Men velosipedda yurishni yaxshi koʻraman. Taksida kamdan-kam qatnayman.",
  "en": "My name is Nodira. I am a student. I go to the university by bus. I love going by bicycle. I rarely go by taxi."
 },
 {
  "ru": "Меня зовут Кейт. Я учительница. Я живу в Ташкенте. Я обычно езжу в школу на метро. Это быстро.",
  "uz": "Mening ismim Keyt. Men oʻqituvchiman. Men Toshkentda yashayman. Men odatda maktabga metroda qatnayman. Bu tez.",
  "en": "My name is Kate. I am a teacher. I live in Tashkent. I usually go to school by metro. It is fast."
 }
];

// Данные урока A2-5.3 «Давайте, посоветуйте, лучше» (модуль A2-5 «Просьбы и советы»): диалоги, ситуации, текст «В Самарканд», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-4.6 и слова этого урока. Единая формула модуля (дословно в теории): «Читай! (ты) — Читайте! (вы). Не читай! Не открывай! — не + что делать? (процесс).»
// «Давай(те)» + форма «мы» (пойдём, начнём, поедем, посмотрим, сделаем, закажем, купим) — готовыми моделями; «Вы не могли бы + инфинитив»; «Лучше / Советую / Рекомендую + инфинитив»; «Пусть + он» не вводится.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Ахмад 22 (Самарканд, студент), Мария 23 (Ташкент, студентка), Кейт 24 (Ташкент, учительница английского), Алишер 12 (брат Нодиры, школьник), Ержан 30 (Ташкент, программист). Официант, кассир и начальник — безымянные. Друзья-ровесники — «ты»; незнакомым, кассиру, начальнику — «вы»; Алишер Кейт — «вы». Именованных мест нет (только города).
// Колорит: кафе (суп, чай, пирог), вокзал (билет, касса, поезд), офис Ержана (окно) [geroi.json: путешествия Ахмада и Кейт, офис Ержана, футбол Алишера].
LESSON.dlg=[
 {
  "t": "Диало\u0301г 1. В кафе\u0301",
  "l": [
   ["Ноди\u0301ра: ","Ахмад, давай закажем суп.","Ahmad, keling, shoʻrva buyurtma beramiz.","Ahmad, let’s order soup."],
   ["Ахма\u0301д: ","Давай! Официант, посоветуйте, пожалуйста, чай.","Keling! Ofitsiant, iltimos, choy maslahat bering.","Let’s! Waiter, please recommend a tea."],
   ["Официа\u0301нт: ","Я рекомендую чай и пирог.","Men choy va pirogni tavsiya qilaman.","I recommend tea and a pie."],
   ["Ноди\u0301ра: ","Хорошо! Давай закажем чай и пирог.","Yaxshi! Keling, choy va pirog buyurtma beramiz.","Good! Let’s order tea and a pie."],
   ["Ахма\u0301д: ","Давай! Лучше заказать сейчас.","Keling! Yaxshisi, hozir buyurtma berish.","Let’s! It is better to order now."]
  ]
 },
 {
  "t": "Диало\u0301г 2. На вокза\u0301ле",
  "l": [
   ["Мари\u0301я: ","Кейт, давай поедем в Самарканд.","Keyt, keling, Samarqandga boramiz.","Kate, let’s go to Samarkand."],
   ["Ке\u0301йт: ","Давай! Я советую купить билет заранее.","Keling! Men chiptani oldindan olishni maslahat beraman.","Let’s! I advise you to buy a ticket in advance."],
   ["Мари\u0301я: ","Хорошо. Давай купим билет сегодня.","Yaxshi. Keling, chiptani bugun sotib olamiz.","Good. Let’s buy a ticket today."],
   ["Касси\u0301р: ","Здравствуйте! Вы не могли бы подождать?","Assalomu alaykum! Bir oz kutib tura olmaysizmi?","Hello! Could you wait a little?"],
   ["Мари\u0301я: ","Хорошо, пожалуйста. Спасибо!","Yaxshi, marhamat. Rahmat!","Good, please. Thank you!"]
  ]
 },
 {
  "t": "Диало\u0301г 3. В о\u0301фисе",
  "l": [
   ["Нача\u0301льник: ","Здравствуйте, Ержан! Давайте начнём работу.","Assalomu alaykum, Yerjan! Keling, ishni boshlaymiz.","Hello, Yerzhan! Let’s begin the work."],
   ["Ержа\u0301н: ","Здравствуйте! Вы не могли бы открыть окно?","Assalomu alaykum! Oynani ochib bera olmaysizmi?","Hello! Could you open the window?"],
   ["Нача\u0301льник: ","Хорошо. Я открою окно.","Yaxshi. Men oynani ochaman.","Good. I will open the window."],
   ["Нача\u0301льник: ","Ержан, лучше позвонить в Самарканд сегодня.","Yerjan, yaxshisi, bugun Samarqandga qoʻngʻiroq qilish.","Yerzhan, it is better to call Samarkand today."],
   ["Ержа\u0301н: ","Хорошо. Я позвоню сейчас.","Yaxshi. Men hozir qoʻngʻiroq qilaman.","Good. I will call now."]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Давай, давайте + «мы»: пойдём, начнём, поедем, посмотрим, сделаем, закажем, купим",
  "l": [
   ["Давай пойдём в кино. Давай посмотрим фильм. Давай поедем в парк.","Keling, kinoga boramiz. Keling, film koʻramiz. Keling, parkka boramiz.","Let’s go to the cinema. Let’s watch a film. Let’s go to the park."],
   ["Давайте начнём урок. Давайте сделаем упражнение. Давайте закажем суп. Давайте купим билет.","Keling, darsni boshlaymiz. Keling, mashq qilamiz. Keling, shoʻrva buyurtma beramiz. Keling, chipta sotib olamiz.","Let’s begin the lesson. Let’s do the exercise. Let’s order soup. Let’s buy a ticket."]
  ]
 },
 {
  "t": "Вежливо: «Вы не могли бы …?», «Можно …?»",
  "l": [
   ["Вы не могли бы открыть окно? Вы не могли бы подождать? Вы не могли бы позвонить?","Oynani ochib bera olmaysizmi? Bir oz kutib tura olmaysizmi? Qoʻngʻiroq qilib bera olmaysizmi?","Could you open the window? Could you wait a little? Could you call?"],
   ["Можно открыть окно? Можно позвонить? Можно купить билет?","Oynani ochsam boʻladimi? Qoʻngʻiroq qilsam boʻladimi? Chipta sotib olsam boʻladimi?","May I open the window? May I call? May I buy a ticket?"]
  ]
 },
 {
  "t": "Совет: «Лучше …», «Советую …», «Рекомендую …»",
  "l": [
   ["Лучше позвонить. Лучше говорить тихо. Лучше купить билет заранее.","Yaxshisi, qoʻngʻiroq qilish. Yaxshisi, past ovozda gapirish. Yaxshisi, chiptani oldindan olish.","It is better to call. It is better to speak quietly. It is better to buy a ticket in advance."],
   ["Я советую купить билет сегодня. Я советую читать каждый день. Я рекомендую суп. Посоветуйте, пожалуйста, чай.","Men chiptani bugun olishni maslahat beraman. Men har kuni oʻqishni maslahat beraman. Men shoʻrvani tavsiya qilaman. Iltimos, choy maslahat bering.","I advise you to buy a ticket today. I advise you to read every day. I recommend the soup. Please recommend a tea."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «В Самарканд»",
 "s": [
  "Меня зовут Мария. Я студентка. Завтра Кейт и я поедем в Самарканд.",
  "Кейт говорит: «Лучше купить билет заранее».",
  "Я говорю: «Давай купим билет сегодня!»",
  "Мы пойдём на вокзал. Кассир говорит: «Вы не могли бы подождать?»",
  "Потом мы купим билет и посмотрим расписание.",
  "Я советую вам тоже купить билет заранее. Давайте поедем вместе!"
 ],
 "u": [
  "Mening ismim Mariya. Men talabaman. Ertaga Keyt va men Samarqandga boramiz.",
  "Keyt aytadi: «Yaxshisi, chiptani oldindan olish».",
  "Men aytaman: «Keling, chiptani bugun sotib olamiz!»",
  "Biz vokzalga boramiz. Kassir aytadi: «Bir oz kutib tura olmaysizmi?»",
  "Keyin biz chipta sotib olamiz va jadvalga qaraymiz.",
  "Men sizga ham chiptani oldindan olishni maslahat beraman. Keling, birga boramiz!"
 ],
 "e": [
  "My name is Maria. I am a student. Tomorrow Kate and I will go to Samarkand.",
  "Kate says: «It is better to buy a ticket in advance».",
  "I say: «Let’s buy a ticket today!»",
  "We will go to the station. The cashier says: «Could you wait a little?»",
  "Then we will buy a ticket and look at the timetable.",
  "I advise you to buy a ticket in advance too. Let’s go together!"
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Кейт. Я учительница. Я советую читать каждый день. Лучше говорить медленно. Давайте начнём урок!",
  "uz": "Mening ismim Keyt. Men oʻqituvchiman. Men har kuni oʻqishni maslahat beraman. Yaxshisi, sekin gapirish. Keling, darsni boshlaymiz!",
  "en": "My name is Kate. I am a teacher. I advise you to read every day. It is better to speak slowly. Let’s begin the lesson!"
 },
 {
  "ru": "Меня зовут Нодира. Я студентка. Я рекомендую фильм. Давай посмотрим фильм и закажем чай! Лучше купить билет заранее.",
  "uz": "Mening ismim Nodira. Men talabaman. Men filmni tavsiya qilaman. Keling, film koʻramiz va choy buyurtma beramiz! Yaxshisi, chiptani oldindan olish.",
  "en": "My name is Nodira. I am a student. I recommend a film. Let’s watch the film and order tea! It is better to buy a ticket in advance."
 },
 {
  "ru": "Меня зовут Ержан. Я программист. Вы не могли бы открыть окно? Я советую позвонить заранее. Давайте поедем вместе.",
  "uz": "Mening ismim Yerjan. Men dasturchiman. Oynani ochib bera olmaysizmi? Men oldindan qoʻngʻiroq qilishni maslahat beraman. Keling, birga boramiz.",
  "en": "My name is Yerzhan. I am a programmer. Could you open the window? I advise you to call in advance. Let’s go together."
 }
];

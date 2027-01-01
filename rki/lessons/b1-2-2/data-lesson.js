// Данные урока B1-2.2 «Время: в, на, за, через, до, после, с … по» (модуль B1-2 «Предлоги и значения падежей»): диалоги, ситуации, текст «Командировка Резы», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … B1-1.5 и слова этого урока; формы времени — готовыми моделями (в понедельник, в два часа, в январе, в прошлом году, на неделю, за неделю, через неделю, до обеда, после работы, с понедельника по пятницу). Не вводятся: «в течение», «по истечении», «спустя». Единая формула модуля (дословно в теории): «Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.»
// Герои (канон docs/rki-geroi): Реза Карими 34 (Тегеран → Ташкент, переводчик; на «вы» с администратором), Нодира 21 и Ахмад 22 (Самарканд, друзья; учатся в разных вузах: разговор по телефону), Кейт 24 (Ташкент, учительница английского; на «вы» с кассиром). Безымянные: администратор гостиницы, кассир.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В гостинице",
  "l": [
   ["Ре'за: ","Здравствуйте! Мне нужен номер на пять дней.","Assalomu alaykum! Menga besh kunga xona kerak.","Hello! I need a room for five days."],
   ["Администра'тор: ","Здравствуйте! С какого дня?","Assalomu alaykum! Qaysi kundan?","Hello! From which day?"],
   ["Ре'за: ","С понедельника по пятницу. Я в командировке.","Dushanbadan jumagacha. Men xizmat safaridaman.","From Monday to Friday. I am on a business trip."],
   ["Администра'тор: ","Хорошо. Завтрак у нас с семи до десяти часов.","Yaxshi. Bizda nonushta soat yettidan oʻngacha.","Good. Breakfast with us is from seven to ten o'clock."],
   ["Ре'за: ","Спасибо. Мой поезд прибывает в девять часов. Я буду в гостинице через час.","Rahmat. Mening poyezdim soat toʻqqizda yetib keladi. Men mehmonxonada bir soatdan keyin boʻlaman.","Thank you. My train arrives at nine o'clock. I will be at the hotel in an hour."]
  ]
 },
 {
  "t": "Диалог 2. Звонок другу",
  "l": [
   ["Ахма'д: ","Нодира, привет! Когда у тебя сессия?","Nodira, salom! Sening sessiyang qachon?","Hi, Nodira! When is your exam session?"],
   ["Ноди'ра: ","Сессия начинается в январе. Первый экзамен — в среду, в девять часов.","Sessiya yanvarda boshlanadi. Birinchi imtihon — chorshanba kuni, soat toʻqqizda.","The session starts in January. The first exam is on Wednesday, at nine o'clock."],
   ["Ахма'д: ","А у меня экзамен через два дня. Я читаю конспект с утра до обеда.","Menda esa imtihon ikki kundan keyin. Men konspektni ertalabdan tushlikkacha oʻqiyman.","And my exam is in two days. I read my notes from morning till lunch."],
   ["Ноди'ра: ","Ты успеешь! После экзамена мы идём в кафе.","Sen ulgurasan! Imtihondan keyin biz kafega boramiz.","You will make it! After the exam we are going to a cafe."],
   ["Ахма'д: ","Хорошо. Я позвоню тебе после экзамена.","Yaxshi. Men senga imtihondan keyin qoʻngʻiroq qilaman.","Good. I will call you after the exam."]
  ]
 },
 {
  "t": "Диалог 3. На вокзале",
  "l": [
   ["Кейт: ","Добрый день! Мне нужен билет в Самарканд. Я еду на два дня.","Xayrli kun! Menga Samarqandga bilet kerak. Men ikki kunga ketyapman.","Good afternoon! I need a ticket to Samarkand. I am going for two days."],
   ["Касси'р: ","Добрый день! Когда вы едете?","Xayrli kun! Qachon ketasiz?","Good afternoon! When are you going?"],
   ["Кейт: ","В субботу. Когда отправляется поезд?","Shanba kuni. Poyezd qachon joʻnaydi?","On Saturday. When does the train leave?"],
   ["Касси'р: ","В семь часов. Он прибывает в Самарканд через два часа.","Soat yettida. U Samarqandga ikki soatdan keyin yetib keladi.","At seven o'clock. It arrives in Samarkand in two hours."],
   ["Кейт: ","Спасибо. Я возвращаюсь в воскресенье вечером.","Rahmat. Men yakshanba kuni kechqurun qaytaman.","Thank you. I come back on Sunday evening."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Когда? — в понедельник, в два часа, в январе",
  "l": [
   ["Экзамен в среду, в девять часов. Сессия начинается в январе.","Imtihon chorshanba kuni, soat toʻqqizda. Sessiya yanvarda boshlanadi.","The exam is on Wednesday, at nine o'clock. The session starts in January."],
   ["Реза едет в командировку в понедельник. В пятницу он возвращается домой.","Reza dushanba kuni xizmat safariga ketadi. Juma kuni u uyga qaytadi.","Reza goes on a business trip on Monday. On Friday he comes back home."]
  ]
 },
 {
  "t": "На сколько? За сколько? Через сколько?",
  "l": [
   ["Кейт едет в Самарканд на два дня. Поезд отправляется через час.","Keyt Samarqandga ikki kunga ketyapti. Poyezd bir soatdan keyin joʻnaydi.","Kate is going to Samarkand for two days. The train leaves in an hour."],
   ["Нодира читает учебник за два дня. Сессия начинается через неделю.","Nodira darslikni ikki kunda oʻqiydi. Sessiya bir haftadan keyin boshlanadi.","Nodira reads the textbook in two days. The session starts in a week."]
  ]
 },
 {
  "t": "До, после, с … по",
  "l": [
   ["Завтрак — с семи до десяти часов. После завтрака Реза идёт на работу.","Nonushta — soat yettidan oʻngacha. Nonushtadan keyin Reza ishga ketadi.","Breakfast is from seven to ten o'clock. After breakfast Reza goes to work."],
   ["Магазин открывается в девять часов и закрывается в шесть. Он работает с понедельника по субботу.","Doʻkon soat toʻqqizda ochiladi va oltida yopiladi. U dushanbadan shanbagacha ishlaydi.","The shop opens at nine o'clock and closes at six. It works from Monday to Saturday."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Командировка Резы»",
 "s": [
  "Реза — переводчик.",
  "Он живёт в Ташкенте.",
  "В понедельник он едет в Самарканд в командировку.",
  "Командировка — на пять дней, с понедельника по пятницу.",
  "Поезд отправляется в восемь часов утра и прибывает в десять.",
  "Администратор гостиницы даёт Резе номер на пять дней.",
  "Завтрак в гостинице — с семи до десяти часов.",
  "Реза работает с девяти до шести.",
  "За пять дней он переводит два документа.",
  "В пятницу после работы он идёт на вокзал.",
  "Через два часа он уже дома, в Ташкенте."
 ],
 "u": [
  "Reza — tarjimon.",
  "U Toshkentda yashaydi.",
  "Dushanba kuni u xizmat safari bilan Samarqandga ketadi.",
  "Xizmat safari — besh kunga, dushanbadan jumagacha.",
  "Poyezd ertalab soat sakkizda joʻnaydi va oʻnda yetib keladi.",
  "Mehmonxona administratori Rezaga besh kunga xona beradi.",
  "Mehmonxonada nonushta — soat yettidan oʻngacha.",
  "Reza soat toʻqqizdan oltigacha ishlaydi.",
  "Besh kun ichida u ikkita hujjatni tarjima qiladi.",
  "Juma kuni ishdan keyin u vokzalga ketadi.",
  "Ikki soatdan keyin u allaqachon uyda, Toshkentda."
 ],
 "e": [
  "Reza is a translator.",
  "He lives in Tashkent.",
  "On Monday he goes to Samarkand on a business trip.",
  "The trip is for five days, from Monday to Friday.",
  "The train leaves at eight o'clock in the morning and arrives at ten.",
  "The hotel administrator gives Reza a room for five days.",
  "Breakfast in the hotel is from seven to ten o'clock.",
  "Reza works from nine to six.",
  "In five days he translates two documents.",
  "On Friday after work he goes to the station.",
  "In two hours he is already at home, in Tashkent."
 ]
};
LESSON.models=[
 {
  "ru": "Когда? В понедельник. В два часа. В январе. В этом году. — На сколько? На неделю. — За сколько? За два дня. — Через сколько? Через час.",
  "uz": "Qachon? Dushanba kuni. Soat ikkida. Yanvarda. Shu yili. — Qancha muddatga? Bir haftaga. — Qancha vaqtda? Ikki kunda. — Qancha vaqtdan keyin? Bir soatdan keyin.",
  "en": "When? On Monday. At two o'clock. In January. This year. — For how long? For a week. — How long does it take? In two days. — After how long? In an hour."
 },
 {
  "ru": "Я работаю до обеда. После работы я иду домой. Магазин работает с понедельника по субботу, с девяти до шести.",
  "uz": "Men tushlikkacha ishlayman. Ishdan keyin uyga ketaman. Doʻkon dushanbadan shanbagacha, soat toʻqqizdan oltigacha ishlaydi.",
  "en": "I work until lunch. After work I go home. The shop works from Monday to Saturday, from nine to six."
 }
];

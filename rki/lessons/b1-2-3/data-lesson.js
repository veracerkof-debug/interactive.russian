// Данные урока B1-2.3 «Причина и цель: из-за, благодаря, для, ради, по» (модуль B1-2 «Предлоги и значения падежей»): диалоги, ситуации, текст «Поездка Ахмада», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … B1-1.5 и слова этого урока; готовые сочетания: из-за + Р. (из-за дождя, из-за аварии, из-за болезни), благодаря + Д. (благодаря помощи, благодаря другу), для + Р., ради + Р., по болезни / по просьбе / по приглашению. Единая формула модуля (дословно в теории): «Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты разных вузов, друзья), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Ержан 30 (Ташкент, программист, друг Ахмада). Безымянные: клиент, администратор, преподаватель.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Почему вы опоздали?",
  "l": [
   ["Клие'нт: ","Здравствуйте, Реза! Почему вы опоздали?","Assalomu alaykum, Reza! Nega kechikdingiz?","Hello, Reza! Why are you late?"],
   ["Ре'за: ","Здравствуйте! Извините, пожалуйста. Из-за' аварии на дороге автобус долго ехал очень медленно.","Assalomu alaykum! Kechirasiz, iltimos. Yoʻldagi avariya sababli avtobus juda sekin yurdi.","Hello! I am sorry, please. Because of an accident on the road the bus went very slowly for a long time."],
   ["Клие'нт: ","Понятно. Ничего. Вот документ для директора.","Tushunarli. Hechqisi yoʻq. Mana direktor uchun hujjat.","I see. That is all right. Here is the document for the director."],
   ["Ре'за: ","Спасибо. Благодаря вашему письму я знаю, для кого перевод. Я начинаю работать.","Rahmat. Xatingiz sharofati bilan tarjima kim uchun ekanini bilaman. Ishni boshlayman.","Thank you. Thanks to your letter I know who the translation is for. I am starting work."]
  ]
 },
 {
  "t": "Диалог 2. Почему ты не пришёл?",
  "l": [
   ["Ноди'ра: ","Ахмад, привет! Почему ты не пришёл вчера в кафе?","Ahmad, salom! Nega kecha kafega kelmading?","Hi, Ahmad! Why did you not come to the cafe yesterday?"],
   ["Ахма'д: ","Привет! Из-за' болезни. Я весь день был дома.","Salom! Kasallik sababli. Butun kun uyda edim.","Hi! Because of illness. I was at home all day."],
   ["Ноди'ра: ","Сейчас всё хорошо? Тебе нужна помощь?","Hozir hammasi yaxshimi? Senga yordam kerakmi?","Is everything fine now? Do you need help?"],
   ["Ахма'д: ","Да, уже хорошо. Благодаря маме я хорошо себя чувствую. Она купила лекарство для лечения.","Ha, allaqachon yaxshi. Onam sharofati bilan oʻzimni yaxshi his qilyapman. U davolanish uchun dori sotib oldi.","Yes, it is already good. Thanks to my mother I feel well. She bought medicine for the treatment."],
   ["Ноди'ра: ","Я рада! Для тебя у меня есть книга. Приходи завтра в парк!","Xursandman! Sen uchun menda kitob bor. Ertaga bogʻga kel!","I am glad! I have a book for you. Come to the park tomorrow!"]
  ]
 },
 {
  "t": "Диалог 3. В гостинице",
  "l": [
   ["Кейт: ","Здравствуйте! Я приехала в Самарканд по приглашению школы. У меня номер в вашей гостинице.","Assalomu alaykum! Men maktab taklifiga koʻra Samarqandga keldim. Mehmonxonangizda mening xonam bor.","Hello! I came to Samarkand at the invitation of a school. I have a room in your hotel."],
   ["Администра'тор: ","Добрый день! Извините, из-за' ремонта ваш номер пока закрыт.","Xayrli kun! Kechirasiz, taʼmir sababli xonangiz hozircha yopiq.","Good afternoon! I am sorry, because of repairs your room is closed for now."],
   ["Кейт: ","Понятно. Что мне делать?","Tushunarli. Men nima qilaman?","I see. What should I do?"],
   ["Администра'тор: ","Для вас есть другой номер. Для вашей безопасности он на втором этаже.","Siz uchun boshqa xona bor. Xavfsizligingiz uchun u ikkinchi qavatda.","There is another room for you. For your safety it is on the second floor."],
   ["Кейт: ","Спасибо! Благодаря вашей помощи всё хорошо.","Rahmat! Yordamingiz sharofati bilan hammasi yaxshi.","Thank you! Thanks to your help everything is fine."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Почему? Из-за' и благодаря",
  "l": [
   ["Идёт дождь, и из-за' дождя студенты не идут в парк. Из-за' аварии автобус опаздывает. Из-за' задержки сотрудник звонит клиенту.","Yomgʻir yogʻyapti, va yomgʻir sababli talabalar bogʻga bormaydi. Avariya sababli avtobus kechikadi. Kechikish sababli xodim mijozga qoʻngʻiroq qiladi.","It is raining, and because of the rain the students do not go to the park. Because of an accident the bus is late. Because of a delay the employee calls the client."],
   ["Благодаря помощи друга Ахмад знает город. Благодаря учителю Алишер читает по-русски. Благодаря маме Нодира хорошо себя чувствует.","Doʻst yordami sharofati bilan Ahmad shaharni biladi. Oʻqituvchi sharofati bilan Alisher ruscha oʻqiydi. Onasi sharofati bilan Nodira oʻzini yaxshi his qiladi.","Thanks to the help of a friend Ahmad knows the city. Thanks to the teacher Alisher reads Russian. Thanks to her mother Nodira feels well."]
  ]
 },
 {
  "t": "Для чего? Для кого? Ради кого?",
  "l": [
   ["Нодира покупает подарок для подруги. Для работы Реза покупает компьютер. Для безопасности в гостинице есть администратор.","Nodira doʻsti uchun sovgʻa sotib oladi. Ish uchun Reza kompyuter sotib oladi. Xavfsizlik uchun mehmonxonada administrator bor.","Nodira buys a present for a friend. For work Reza buys a computer. For safety there is an administrator in the hotel."],
   ["Ради детей родители много работают. Ради семьи Ержан много работает. Ради стажировки студент учит язык.","Bolalar uchun ota-onalar koʻp ishlaydi. Oilasi uchun Yerjan koʻp ishlaydi. Stajirovka uchun talaba tilni oʻrganadi.","For the sake of their children parents work a lot. For the sake of his family Yerzhan works a lot. For the sake of an internship a student learns a language."]
  ]
 },
 {
  "t": "По болезни, по просьбе, по приглашению",
  "l": [
   ["Студент не на занятии по болезни. Сотрудник идёт к директору по просьбе клиента. Кейт едет в Самарканд по приглашению школы.","Talaba kasallik sababli darsda emas. Xodim mijozning iltimosiga koʻra direktorning oldiga boradi. Keyt maktab taklifiga koʻra Samarqandga boradi.","The student is not at the class because of illness. The employee goes to the director at the request of a client. Keyt goes to Samarkand at the invitation of a school."],
   ["Реза работает в Ташкенте по просьбе директора. Ахмад едет в Ташкент по приглашению друга.","Reza direktorning iltimosiga koʻra Toshkentda ishlaydi. Ahmad doʻstining taklifiga koʻra Toshkentga boradi.","Reza works in Tashkent at the request of the director. Ahmad goes to Tashkent at the invitation of a friend."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Поездка Ахмада»",
 "s": [
  "Ахмад — студент, он живёт в Самарканде.",
  "В субботу он едет в Ташкент по приглашению друга Ержана.",
  "Для поездки Ахмад покупает билет на автобус.",
  "Но из-за' аварии на дороге автобус опаздывает.",
  "Из-за' опоздания Ахмад звонит Ержану.",
  "Ержан говорит: «Ничего, я жду тебя!»",
  "Благодаря звонку Ержан знает, что автобус опаздывает.",
  "Ради встречи с другом он ждёт на улице.",
  "Вечером друзья идут в кафе для отдыха.",
  "Ахмад рад: благодаря другу поездка хорошая."
 ],
 "u": [
  "Ahmad — talaba, u Samarqandda yashaydi.",
  "Shanba kuni u doʻsti Yerjanning taklifiga koʻra Toshkentga boradi.",
  "Safar uchun Ahmad avtobusga chipta sotib oladi.",
  "Lekin yoʻldagi avariya sababli avtobus kechikadi.",
  "Kechikish sababli Ahmad Yerjanga qoʻngʻiroq qiladi.",
  "Yerjan aytadi: «Hechqisi yoʻq, seni kutyapman!»",
  "Qoʻngʻiroq sharofati bilan Yerjan avtobus kechikayotganini biladi.",
  "Doʻst bilan uchrashuv uchun u koʻchada kutadi.",
  "Kechqurun doʻstlar dam olish uchun kafega boradi.",
  "Ahmad xursand: doʻsti sharofati bilan safar yaxshi."
 ],
 "e": [
  "Ahmad is a student, he lives in Samarkand.",
  "On Saturday he goes to Tashkent at the invitation of his friend Yerjan.",
  "For the trip Ahmad buys a bus ticket.",
  "But because of an accident on the road the bus is late.",
  "Because of the delay Ahmad calls Yerjan.",
  "Yerjan says: «It is all right, I am waiting for you!»",
  "Thanks to the call Yerjan knows that the bus is late.",
  "For the sake of the meeting with his friend he waits in the street.",
  "In the evening the friends go to a cafe for a rest.",
  "Ahmad is glad: thanks to his friend the trip is good."
 ]
};
LESSON.models=[
 {
  "ru": "Из-за' дождя мы дома. Благодаря другу я знаю город. Это книга для подруги. Ради детей мама работает. Студент дома по болезни.",
  "uz": "Yomgʻir sababli biz uydamiz. Doʻstim sharofati bilan men shaharni bilaman. Bu doʻstim uchun kitob. Bolalar uchun ona ishlaydi. Talaba kasallik sababli uyda.",
  "en": "Because of the rain we are at home. Thanks to a friend I know the city. This is a book for a friend. For the sake of the children the mother works. The student is at home because of illness."
 },
 {
  "ru": "Из-за' опоздания я звоню директору. Благодаря помощи Нодиры я знаю русский. Это подарок для мамы. Ради семьи отец много работает. Я здесь по просьбе директора.",
  "uz": "Kechikish sababli men direktorga qoʻngʻiroq qilaman. Nodiraning yordami sharofati bilan men ruscha bilaman. Bu onam uchun sovgʻa. Oila uchun ota koʻp ishlaydi. Men bu yerda direktorning iltimosiga koʻra turibman.",
  "en": "Because of the delay I call the director. Thanks to Nodira's help I know Russian. This is a present for my mother. For the sake of the family the father works a lot. I am here at the request of the director."
 }
];

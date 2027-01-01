// Данные урока B1-2.5 «Предлоги о, про, за, над, под; контроль» (итог модуля B1-2 «Предлоги и значения падежей»): диалоги, ситуации, текст «Письмо в гостиницу», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ как в eʼlon); -mi слитно.
// Граница знаний: слова A1-0 … B1-1.5, слова этого урока и формы таблицы модуля (теория). «Новые» слова уроков 2.2 и 2.3 здесь — только «повторите». Единая формула модуля (дословно в теории): см. FORMULA_RU.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница английского), Реза 34 (Ташкент, переводчик), Ержан 30 (Ташкент, программист, клиент Резы); безымянный администратор гостиницы (на «вы»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {"t":"Диалог 1. Поездка","l":[
  ["Ахма'д: ","Нодира, о чём ты думаешь?","Nodira, nima haqida oʻylayapsan?","Nodira, what are you thinking about?"],
  ["Ноди'ра: ","Про поездку в Бухару. Друзья голосуют за субботу.","Buxoroga sayohat haqida. Doʻstlar shanba kuniga ovoz berishyapti.","About the trip to Bukhara. Our friends are voting for Saturday."],
  ["Ахма'д: ","А ты за какой день?","Sen-chi, qaysi kunni yoqlaysan?","And which day are you for?"],
  ["Ноди'ра: ","Я за субботу. В пятницу я работаю над докладом.","Men shanba kunini yoqlayman. Juma kuni doklad ustida ishlayman.","I am for Saturday. On Friday I am working on a report."],
  ["Ахма'д: ","Над докладом? О чём он?","Doklad ustidami? U nima haqida?","On a report? What is it about?"],
  ["Ноди'ра: ","О городах Узбекистана. Ты смеёшься над моим докладом?","Oʻzbekiston shaharlari haqida. Sen mening dokladimga kulyapsanmi?","About the cities of Uzbekistan. Are you laughing at my report?"],
  ["Ахма'д: ","Нет, я не смеюсь. Это интересная тема.","Yoʻq, men kulmayapman. Bu qiziq mavzu.","No, I am not laughing. It is an interesting topic."]
 ]},
 {"t":"Диалог 2. В гостинице","l":[
  ["Кейт: ","Здравствуйте! Я писала вам о номере на неделю.","Assalomu alaykum! Men sizga bir haftalik xona haqida yozgan edim.","Hello! I wrote to you about a room for a week."],
  ["Администра'тор: ","Здравствуйте! Ваша фамилия?","Assalomu alaykum! Familiyangiz?","Hello! Your surname?"],
  ["Кейт: ","Браун. Я приехала из Ташкента, на поезде.","Braun. Men Toshkentdan poyezdda keldim.","Brown. I came from Tashkent, by train."],
  ["Администра'тор: ","Вот ваш номер. Завтрак у нас с семи до десяти, в кафе под названием «Сад».","Mana xonangiz. Nonushta bizda soat yettidan oʻngacha, «Bogʻ» nomli kafeda.","Here is your room. Breakfast here is from seven to ten, in the cafe called «Garden»."],
  ["Кейт: ","В среду я выступаю с докладом. Мне нужен тихий номер.","Chorshanba kuni men doklad bilan chiqish qilaman. Menga tinch xona kerak.","On Wednesday I give a report. I need a quiet room."],
  ["Администра'тор: ","Ваш номер тихий, окно в сад.","Xonangiz tinch, deraza bogʻga qaraydi.","Your room is quiet, the window is on the garden."],
  ["Кейт: ","Хорошо! Спасибо за помощь.","Yaxshi! Yordam uchun rahmat.","Good! Thank you for your help."]
 ]},
 {"t":"Диалог 3. Перевод договора","l":[
  ["Ержа'н: ","Реза, вы работаете над переводом договора?","Reza, siz shartnoma tarjimasi ustida ishlayapsizmi?","Reza, are you working on the translation of the contract?"],
  ["Ре'за: ","Да, с понедельника. Из-за́ ремонта офиса я работаю дома.","Ha, dushanbadan beri. Ofis taʼmiri sababli uyda ishlayapman.","Yes, since Monday. Because of the repair of the office I work at home."],
  ["Ержа'н: ","Когда перевод будет готов?","Tarjima qachon tayyor boʻladi?","When will the translation be ready?"],
  ["Ре'за: ","Через неделю. Благодаря вашим вопросам я всё понимаю.","Bir haftadan keyin. Savollaringiz tufayli men hammasini tushunaman.","In a week. Thanks to your questions I understand everything."],
  ["Ержа'н: ","В пятницу мы обсуждаем договор с директором. Вы придёте?","Juma kuni biz shartnomani direktor bilan muhokama qilamiz. Kelasizmi?","On Friday we discuss the contract with the director. Will you come?"],
  ["Ре'за: ","Да. Приду в два часа.","Ha. Soat ikkida kelaman.","Yes. I will come at two o'clock."]
 ]}
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {"t":"Друзья голосуют","l":[
  ["Нодира и Ахмад — друзья. Друзья хотят поехать в Бухару. Они голосуют за субботу или за пятницу.","Nodira va Ahmad — doʻstlar. Doʻstlar Buxoroga bormoqchi. Ular shanba yoki juma kuniga ovoz berishyapti.","Nodira and Ahmad are friends. The friends want to go to Bukhara. They vote for Saturday or Friday."],
  ["Нодира за субботу. В пятницу она работает над докладом. Ахмад не смеётся над её докладом.","Nodira shanba kunini yoqlaydi. Juma kuni u doklad ustida ishlaydi. Ahmad uning dokladiga kulmaydi.","Nodira is for Saturday. On Friday she works on a report. Ahmad does not laugh at her report."]
 ]},
 {"t":"В гостинице","l":[
  ["Кейт приехала из Ташкента в Самарканд на поезде. Она идёт в гостиницу.","Keyt Toshkentdan Samarqandga poyezdda keldi. U mehmonxonaga boryapti.","Kate came from Tashkent to Samarkand by train. She goes to the hotel."],
  ["Завтрак — с семи до десяти, в кафе под названием «Сад». В среду Кейт выступает с докладом.","Nonushta — soat yettidan oʻngacha, «Bogʻ» nomli kafeda. Chorshanba kuni Keyt doklad bilan chiqish qiladi.","Breakfast is from seven to ten, in the cafe called «Garden». On Wednesday Kate gives a report."]
 ]},
 {"t":"Перевод и собрание","l":[
  ["Реза — переводчик. Он работает над переводом договора для Ержана. Ержан — его клиент.","Reza — tarjimon. U Yerjan uchun shartnoma tarjimasi ustida ishlayapti. Yerjan — uning mijozi.","Reza is a translator. He is working on the translation of a contract for Yerzhan. Yerzhan is his client."],
  ["В пятницу они обсуждают договор с директором. Ержан спрашивает: «Вы придёте?»","Juma kuni ular shartnomani direktor bilan muhokama qilishadi. Yerjan soʻraydi: «Kelasizmi?»","On Friday they discuss the contract with the director. Yerzhan asks: «Will you come?»"]
 ]}
];
LESSON.text={
 "t":"Читаем: «Письмо в гостиницу»",
 "s":[
  "Здравствуйте!",
  "Меня зовут Кейт Браун, я учительница английского языка из Ташкента.",
  "В понедельник я приеду в Самарканд на семинар для учителей.",
  "Семинар будет неделю, с понедельника по пятницу, под руководством директора школы.",
  "Благодаря вашему объявлению я узнала о вашей гостинице.",
  "Мне нужен тихий номер на неделю: я работаю над докладом.",
  "В среду я выступаю с докладом.",
  "Я приеду на поезде в два часа дня.",
  "Из-за́ работы я не могу приехать раньше.",
  "Я уже думаю про эту поездку.",
  "Пожалуйста, напишите мне о цене номера.",
  "Спасибо за помощь!",
  "С уважением, Кейт Браун"
 ],
 "u":[
  "Assalomu alaykum!",
  "Ismim Keyt Braun, men Toshkentdan ingliz tili oʻqituvchisiman.",
  "Dushanba kuni men Samarqandga oʻqituvchilar uchun seminarga kelaman.",
  "Seminar bir hafta davom etadi, dushanbadan jumagacha, maktab direktori rahbarligida.",
  "Eʼloningiz tufayli men mehmonxonangiz haqida bildim.",
  "Menga bir haftalik tinch xona kerak: men doklad ustida ishlayapman.",
  "Chorshanba kuni men doklad bilan chiqish qilaman.",
  "Men poyezdda soat ikkida kelaman.",
  "Ish sababli men oldinroq kela olmayman.",
  "Men bu sayohat haqida allaqachon oʻylayapman.",
  "Iltimos, menga xona narxi haqida yozing.",
  "Yordamingiz uchun rahmat!",
  "Hurmat bilan, Keyt Braun"
 ],
 "e":[
  "Hello!",
  "My name is Kate Brown, I am an English teacher from Tashkent.",
  "On Monday I will come to Samarkand for a seminar for teachers.",
  "The seminar will be a week, from Monday to Friday, under the guidance of the school director.",
  "Thanks to your notice I learned about your hotel.",
  "I need a quiet room for a week: I am working on a report.",
  "On Wednesday I give a report.",
  "I will arrive by train at two o'clock in the afternoon.",
  "Because of work I cannot come earlier.",
  "I am already thinking about this trip.",
  "Please write to me about the price of the room.",
  "Thank you for your help!",
  "Yours sincerely, Kate Brown"
 ]
};
LESSON.models=[
 {"ru":"Объявление! Семинар для учителей в среду, в три часа, в школе на площади. Семинар идёт под руководством директора. Доклад о новых уроках. Приходите!",
  "uz":"Eʼlon! Oʻqituvchilar uchun seminar chorshanba kuni, soat uchda, maydondagi maktabda. Seminar direktor rahbarligida oʻtadi. Yangi darslar haqida doklad. Keling!",
  "en":"Notice! A seminar for teachers on Wednesday, at three o'clock, at the school on the square. The seminar is under the guidance of the director. A report about new lessons. Come!"},
 {"ru":"Заявление. Я, Нодира Рахимова, прошу записать меня на семинар с понедельника по пятницу. Благодаря вашему объявлению я узнала о семинаре. В среду я выступаю с докладом. Спасибо за помощь. Нодира Рахимова",
  "uz":"Ariza. Men, Nodira Rahimova, meni dushanbadan jumagacha seminarga yozib qoʻyishingizni soʻrayman. Eʼloningiz tufayli men seminar haqida bildim. Chorshanba kuni men doklad bilan chiqish qilaman. Yordam uchun rahmat. Nodira Rahimova",
  "en":"Application. I, Nodira Rahimova, ask you to put me on the seminar from Monday to Friday. Thanks to your notice I learned about the seminar. On Wednesday I give a report. Thank you for your help. Nodira Rahimova"}
];

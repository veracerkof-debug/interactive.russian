// Данные урока B1-3.2 «Вид в будущем: обещания и планы» (модуль B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «План на неделю», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ — тутук: vaʼda); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5 и слова этого урока; формы глаголов — только из таблиц урока (будущее: буду + инфинитив; будущее СВ: позвоню, напишу, прочитаю, сделаю, приготовлю, решу, куплю, отправлю, проверю, подготовлю и др.). «Следующая неделя» не вводится: только «на этой неделе».
// Единая формула модуля (дословно в теории): «Что́ дела́л? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; друзья; учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Алишер 12 (школьник), мама Дилфуза. Безымянный: директор (офис).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Обещание по телефону",
  "l": [
   ["Ноди'ра: ","Ахмад, привет! Я болею. Позвони мне завтра, пожалуйста.","Ahmad, salom! Men kasalman. Ertaga menga qoʻngʻiroq qil, iltimos.","Hi, Ahmad! I am ill. Please call me tomorrow."],
   ["Ахма'д: ","Хорошо, Нодира. Я позвоню тебе завтра в пять часов.","Xop, Nodira. Ertaga soat beshda senga qoʻngʻiroq qilaman.","OK, Nodira. I will call you tomorrow at five o'clock."],
   ["Ноди'ра: ","Спасибо! А на этой неделе ты будешь звонить каждый день?","Rahmat! Bu hafta har kuni qoʻngʻiroq qilib turasanmi?","Thank you! And this week will you call every day?"],
   ["Ахма'д: ","Конечно, буду звонить каждый день. А в субботу я приготовлю тебе обед.","Albatta, har kuni qoʻngʻiroq qilib turaman. Shanba kuni esa senga tushlik tayyorlab beraman.","Of course, I will call every day. And on Saturday I will cook lunch for you."],
   ["Ноди'ра: ","Правда? Ты приготовишь обед за час?","Rostdanmi? Tushlikni bir soatda tayyorlab boʻlasanmi?","Really? Will you cook lunch in an hour?"],
   ["Ахма'д: ","Нет! Я буду готовить весь вечер, но обед будет вкусный. Это моё обещание.","Yoʻq! Butun kech tayyorlayman, lekin tushlik mazali boʻladi. Bu mening vaʼdam.","No! I will be cooking all evening, but the lunch will be tasty. That is my promise."]
  ]
 },
 {
  "t": "Диалог 2. В офисе",
  "l": [
   ["Дире'ктор: ","Здравствуйте, Реза. Вы можете подготовить перевод к пяти часам?","Assalomu alaykum, Reza. Tarjimani soat beshgacha tayyorlab bera olasizmi?","Hello, Reza. Can you prepare the translation by five o'clock?"],
   ["Ре'за: ","Здравствуйте! Да, я подготовлю перевод за два часа и отправлю документы клиенту.","Assalomu alaykum! Ha, tarjimani ikki soatda tayyorlayman va hujjatlarni mijozga joʻnataman.","Hello! Yes, I will prepare the translation in two hours and send the documents to the client."],
   ["Дире'ктор: ","Хорошо. А на этой неделе вы будете работать в офисе?","Yaxshi. Bu hafta siz ofisda ishlaysizmi?","Good. And this week will you be working in the office?"],
   ["Ре'за: ","Да, буду работать в офисе весь день, каждый день.","Ha, ofisda butun kun, har kuni ishlayman.","Yes, I will be working in the office all day, every day."],
   ["Дире'ктор: ","Спасибо. Перезвоните мне, пожалуйста, после работы.","Rahmat. Iltimos, ish tugagach menga qayta qoʻngʻiroq qiling.","Thank you. Please call me back after work."],
   ["Ре'за: ","Хорошо, я перезвоню вам сразу после работы.","Xop, men sizga ish tugashi bilan qayta qoʻngʻiroq qilaman.","All right, I will call you back right after work."]
  ]
 },
 {
  "t": "Диалог 3. Дома",
  "l": [
   ["Ма'ма: ","Алишер, ты сделаешь уроки сегодня?","Alisher, bugun darslaringni qilasanmi?","Alisher, will you do your homework today?"],
   ["Алише'р: ","Да, мама. Я сделаю уроки за час, а потом буду читать книгу весь вечер.","Ha, oyi. Darslarni bir soatda qilib boʻlaman, keyin butun kech kitob oʻqiyman.","Yes, mum. I will finish my homework in an hour, and then I will be reading a book all evening."],
   ["Ма'ма: ","Хорошо. А в субботу ты поможешь мне?","Yaxshi. Shanba kuni menga yordam berasanmi?","Good. And on Saturday will you help me?"],
   ["Алише'р: ","Конечно! Я куплю хлеб и приготовлю чай.","Albatta! Non sotib olaman va choy tayyorlayman.","Of course! I will buy bread and make tea."],
   ["Ма'ма: ","Спасибо. И напомни мне: надо позвонить бабушке.","Rahmat. Va menga eslat: buvimga qoʻngʻiroq qilish kerak.","Thanks. And remind me: we need to call grandmother."],
   ["Алише'р: ","Я напомню. Я буду звонить бабушке каждый день — обещаю!","Eslataman. Buvimga har kuni qoʻngʻiroq qilib turaman — vaʼda beraman!","I will remind you. I will be calling grandmother every day — I promise!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Один раз: я позвоню, я приготовлю",
  "l": [
   ["Директор просит: «Подготовьте перевод». Реза отвечает: «Я подготовлю перевод к пяти часам». К пяти перевод будет готов.","Direktor soʻraydi: «Tarjimani tayyorlang». Reza javob beradi: «Tarjimani soat beshgacha tayyorlayman». Soat beshda tarjima tayyor boʻladi.","The director asks: «Prepare the translation». Reza answers: «I will prepare the translation by five o'clock». By five the translation will be ready."],
   ["Мама просит: «Позвони бабушке». Алишер отвечает: «Я позвоню сегодня вечером». Он позвонит один раз.","Oyi soʻraydi: «Buvingga qoʻngʻiroq qil». Alisher javob beradi: «Bugun kechqurun qoʻngʻiroq qilaman». U bir marta qoʻngʻiroq qiladi.","Mum asks: «Call grandmother». Alisher answers: «I will call this evening». He will call once."]
  ]
 },
 {
  "t": "Долго и каждый день: я буду звонить, я буду читать",
  "l": [
   ["Кейт учит русский. На этой неделе она будет читать рассказ каждый вечер. Это повторение.","Keyt rus tilini oʻrganyapti. Bu hafta u har kech hikoya oʻqib turadi. Bu takrorlanish.","Kate is learning Russian. This week she will be reading a story every evening. That is repetition."],
   ["Реза будет проверять документы весь день. Это процесс: он долго будет работать.","Reza butun kun hujjatlarni tekshiradi. Bu jarayon: u uzoq ishlaydi.","Reza will be checking documents all day. That is a process: he will be working for a long time."]
  ]
 },
 {
  "t": "План на неделю: мои дела",
  "l": [
   ["У Марии на этой неделе много дел. Сегодня она купит билеты. Завтра она будет весь день готовить обед для гостей.","Mariyaning bu hafta ishi koʻp. Bugun u chiptalar sotib oladi. Ertaga u butun kun mehmonlar uchun tushlik tayyorlaydi.","Maria has a lot to do this week. Today she will buy tickets. Tomorrow she will be cooking lunch for guests all day."],
   ["В пятницу она напишет письмо клиенту и отправит его сразу после работы. В субботу она будет отдыхать.","Juma kuni u mijozga xat yozadi va ish tugashi bilan joʻnatadi. Shanba kuni u dam oladi.","On Friday she will write a letter to a client and send it right after work. On Saturday she will be resting."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «План на неделю»",
 "s": [
  "Реза работает переводчиком в Ташкенте.",
  "На этой неделе у него много работы.",
  "Каждое утро он будет работать в офисе с девяти часов.",
  "В понедельник он подготовит перевод для директора и отправит его к пяти часам.",
  "Во вторник он будет весь день проверять документы.",
  "В среду он позвонит клиенту и договорится о встрече.",
  "В четверг он напишет отчёт за два часа.",
  "Вечером он будет готовить ужин: он любит готовить.",
  "В пятницу он будет отдыхать весь вечер.",
  "Каждый вечер он будет звонить жене и дочери в Тегеран.",
  "В субботу он купит подарок для дочери и отправит его домой.",
  "Это его план, и он обещает: всё будет готово вовремя."
 ],
 "u": [
  "Reza Toshkentda tarjimon boʻlib ishlaydi.",
  "Bu hafta uning ishi koʻp.",
  "Har ertalab u soat toʻqqizdan boshlab ofisda ishlab turadi.",
  "Dushanba kuni u direktor uchun tarjimani tayyorlaydi va soat beshgacha joʻnatadi.",
  "Seshanba kuni u butun kun hujjatlarni tekshiradi.",
  "Chorshanba kuni u mijozga qoʻngʻiroq qiladi va uchrashuvga kelishadi.",
  "Payshanba kuni u hisobotni ikki soatda yozib boʻladi.",
  "Kechqurun u kechki ovqat tayyorlaydi: u ovqat tayyorlashni yaxshi koʻradi.",
  "Juma kuni u butun kech dam oladi.",
  "Har kech u Tehronda turgan xotini va qiziga qoʻngʻiroq qilib turadi.",
  "Shanba kuni u qizi uchun sovgʻa sotib oladi va uyga joʻnatadi.",
  "Bu uning rejasi va u vaʼda beradi: hamma narsa oʻz vaqtida tayyor boʻladi."
 ],
 "e": [
  "Reza works as a translator in Tashkent.",
  "This week he has a lot of work.",
  "Every morning he will be working in the office from nine o'clock.",
  "On Monday he will prepare the translation for the director and send it by five o'clock.",
  "On Tuesday he will be checking documents all day.",
  "On Wednesday he will call a client and arrange a meeting.",
  "On Thursday he will write the report in two hours.",
  "In the evening he will be cooking dinner: he likes to cook.",
  "On Friday he will be resting all evening.",
  "Every evening he will be calling his wife and daughter in Tehran.",
  "On Saturday he will buy a present for his daughter and send it home.",
  "That is his plan, and he promises: everything will be ready on time."
 ]
};
LESSON.models=[
 {
  "ru": "Я позвоню завтра. Я буду звонить каждый день. Я приготовлю обед к пяти. Я буду готовить весь вечер.",
  "uz": "Ertaga qoʻngʻiroq qilaman. Har kuni qoʻngʻiroq qilib turaman. Tushlikni soat beshgacha tayyorlab qoʻyaman. Butun kech tayyorlayman.",
  "en": "I will call tomorrow. I will be calling every day. I will cook lunch by five. I will be cooking all evening."
 },
 {
  "ru": "Он напишет письмо за час. Он будет писать письмо весь вечер. Мы прочитаем книгу за неделю. Мы будем читать книгу каждый день.",
  "uz": "U xatni bir soatda yozib boʻladi. U butun kech xat yozadi. Biz kitobni bir haftada oʻqib chiqamiz. Biz har kuni kitob oʻqiymiz.",
  "en": "He will write the letter in an hour. He will be writing the letter all evening. We will read the book through in a week. We will be reading the book every day."
 }
];

// Данные урока B1-1.5 «Контроль: все падежи в одном тексте» (итог модуля B1-1 «Падежи: система»): диалоги, ситуации, текст «Письмо Кейт», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ как в eʼlon); -mi слитно.
// Граница знаний: слова A1-0 … A2-13.3, слова этого урока и формы таблицы модуля (теория). Единая формула модуля (дословно в теории): см. FORMULA_RU.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница английского), Реза 34 (Ташкент, переводчик), Ержан 30 (Ташкент, программист, клиент Резы); безымянный администратор курсов (на «вы»).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {"t":"Диалог 1. Объявление","l":[
  ["Ахма'д: ","Нодира, смотри: объявление о собрании!","Nodira, qara: yigʻilish haqida eʼlon!","Nodira, look: a notice about a meeting!"],
  ["Ноди'ра: ","Когда? И где?","Qachon? Qayerda?","When? And where?"],
  ["Ахма'д: ","В среду, в университете. Там будет около двадцати человек.","Chorshanba kuni, universitetda. U yerda yigirmaga yaqin odam boʻladi.","On Wednesday, at the university. About twenty people will be there."],
  ["Ноди'ра: ","Я иду с подругой. А ты?","Men dugonam bilan boraman. Sen-chi?","I am going with a friend. And you?"],
  ["Ахма'д: ","Я иду с друзьями.","Men doʻstlarim bilan boraman.","I am going with my friends."]
 ]},
 {"t":"Диалог 2. Заявление","l":[
  ["Кейт: ","Здравствуйте! Я хочу записаться на курсы русского языка.","Assalomu alaykum! Men rus tili kurslariga yozilmoqchiman.","Hello! I want to sign up for the Russian language courses."],
  ["Администра'тор: ","Хорошо. Напишите заявление, пожалуйста.","Yaxshi. Iltimos, ariza yozing.","Good. Please write an application."],
  ["Кейт: ","Что нужно в заявлении?","Arizada nima kerak?","What is needed in the application?"],
  ["Администра'тор: ","Ваше имя, ваш адрес и справка с работы.","Ismingiz, manzilingiz va ishdan maʼlumotnoma.","Your name, your address and a note from work."],
  ["Кейт: ","Справка у меня есть. Спасибо за помощь.","Maʼlumotnoma menda bor. Yordam uchun rahmat.","I have the note. Thank you for your help."]
 ]},
 {"t":"Диалог 3. Договор","l":[
  ["Ержа'н: ","Реза, договор готов?","Reza, shartnoma tayyormi?","Reza, is the contract ready?"],
  ["Ре'за: ","Да. Вот договор на русском языке.","Ha. Mana rus tilidagi shartnoma.","Yes. Here is the contract in Russian."],
  ["Ержа'н: ","Спасибо. А моя должность там есть?","Rahmat. Lavozimim ham bormi?","Thank you. Is my position there too?"],
  ["Ре'за: ","Да. В договоре написано: программист.","Ha. Shartnomada yozilgan: dasturchi.","Yes. It is written in the contract: programmer."],
  ["Ержа'н: ","Хорошо. Я подпишу договор в пятницу.","Yaxshi. Shartnomani juma kuni imzolayman.","Good. I will sign the contract on Friday."]
 ]}
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {"t":"Объявление","l":[
  ["Нодира и Ахмад — студенты. На двери объявление: «Собрание студентов в среду, в четыре часа. Приходите!»","Nodira va Ahmad — talabalar. Eshikda eʼlon: «Talabalar yigʻilishi chorshanba kuni, soat toʻrtda. Keling!»","Nodira and Ahmad are students. There is a notice on the door: «A meeting of students on Wednesday, at four o'clock. Come!»"],
  ["Около двадцати студентов идут на собрание. Нодира идёт с подругой, Ахмад — с друзьями.","Yigirmaga yaqin talaba yigʻilishga boradi. Nodira dugonasi bilan, Ahmad doʻstlari bilan boradi.","About twenty students are going to the meeting. Nodira is going with a friend, Ahmad with his friends."]
 ]},
 {"t":"Заявление","l":[
  ["Кейт — учительница английского. Она хочет записаться на курсы русского языка.","Keyt — ingliz tili oʻqituvchisi. U rus tili kurslariga yozilmoqchi.","Kate is an English teacher. She wants to sign up for the Russian language courses."],
  ["Кейт пишет заявление: «Я, Кейт Браун, хочу записаться на курсы русского языка. Справка с работы у меня есть. Прошу записать меня в группу».","Keyt ariza yozyapti: «Men, Keyt Braun, rus tili kurslariga yozilmoqchiman. Ishdan maʼlumotnoma menda bor. Meni guruhga yozib qoʻyishingizni soʻrayman».","Kate is writing an application: «I, Kate Brown, want to sign up for the Russian language courses. I have a note from work. I ask you to put me in the group»."]
 ]},
 {"t":"Договор и должность","l":[
  ["Реза — переводчик. Его должность — переводчик. Ержан — программист. Это его должность.","Reza — tarjimon. Uning lavozimi — tarjimon. Yerjan — dasturchi. Bu uning lavozimi.","Reza is a translator. His position is translator. Yerzhan is a programmer. This is his position."],
  ["Ержан читает договор о работе. Он говорит: «В пятницу я подпишу договор».","Yerjan ish haqidagi shartnomani oʻqiyapti. U aytadi: «Juma kuni shartnomani imzolayman».","Yerzhan is reading the contract about work. He says: «On Friday I will sign the contract»."]
 ]}
];
LESSON.text={
 "t":"Читаем: «Письмо Кейт»",
 "s":[
  "Дорогая Нодира!",
  "Я прочитала объявление о курсах русского языка в Самарканде.",
  "Курсы будут два месяца, три дня в неделю.",
  "В группе будет около двадцати человек.",
  "Я хочу записаться на эти курсы, поэтому пишу заявление.",
  "Для заявления мне нужна справка с работы.",
  "Мой друг Реза помог мне с заявлением.",
  "Я приеду в Самарканд в субботу и буду жить у тебя.",
  "Мы будем гулять по городу с твоими друзьями.",
  "Напиши мне об уроках и о погоде.",
  "Желаю тебе здоровья и успехов.",
  "Обнимаю! До встречи!",
  "Твоя Кейт"
 ],
 "u":[
  "Aziz Nodira!",
  "Men Samarqanddagi rus tili kurslari haqida eʼlonni oʻqidim.",
  "Kurslar ikki oy davom etadi, haftada uch kun.",
  "Guruhda yigirmaga yaqin odam boʻladi.",
  "Men bu kurslarga yozilmoqchiman, shuning uchun ariza yozyapman.",
  "Ariza uchun menga ishdan maʼlumotnoma kerak.",
  "Doʻstim Reza menga ariza bilan yordam berdi.",
  "Men shanba kuni Samarqandga kelaman va sening uyingda yashayman.",
  "Biz shahar boʻylab sening doʻstlaring bilan sayr qilamiz.",
  "Menga darslar va ob-havo haqida yoz.",
  "Senga sogʻliq va muvaffaqiyat tilayman.",
  "Quchoqlayman! Koʻrishguncha!",
  "Sening Keyting"
 ],
 "e":[
  "Dear Nodira!",
  "I read a notice about the Russian language courses in Samarkand.",
  "The courses will be two months, three days a week.",
  "There will be about twenty people in the group.",
  "I want to sign up for these courses, so I am writing an application.",
  "For the application I need a note from work.",
  "My friend Reza helped me with the application.",
  "I will come to Samarkand on Saturday and I will live at your place.",
  "We will walk around the city with your friends.",
  "Write to me about the lessons and about the weather.",
  "I wish you health and success.",
  "Hugs! See you soon!",
  "Your Kate"
 ]
};
LESSON.models=[
 {"ru":"Объявление! Собрание студентов в среду, в четыре часа, в университете. Будет около двадцати человек. Приходите!",
  "uz":"Eʼlon! Talabalar yigʻilishi chorshanba kuni, soat toʻrtda, universitetda. Yigirmaga yaqin odam boʻladi. Keling!",
  "en":"Notice! A meeting of students on Wednesday, at four o'clock, at the university. About twenty people will be there. Come!"},
 {"ru":"Заявление. Я, Нодира Рахимова, хочу записаться на курсы английского языка. Справка из университета у меня есть. Прошу записать меня в группу. Спасибо за помощь. Нодира Рахимова",
  "uz":"Ariza. Men, Nodira Rahimova, ingliz tili kurslariga yozilmoqchiman. Universitetdan maʼlumotnoma menda bor. Meni guruhga yozib qoʻyishingizni soʻrayman. Yordam uchun rahmat. Nodira Rahimova",
  "en":"Application. I, Nodira Rahimova, want to sign up for the English language courses. I have a note from the university. I ask you to put me in the group. Thank you for your help. Nodira Rahimova"}
];

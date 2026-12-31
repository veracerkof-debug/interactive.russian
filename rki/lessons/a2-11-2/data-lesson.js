// Данные урока A2-11.2 «Чтобы» (модуль A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Зачем?», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Здесь только цель: «зачем? — чтобы + инфинитив» (один человек) и «хочу, чтобы ты пришёл/пришла» (разные люди, готовая модель с прошедшим временем). Причина «потому что» — только как противопоставление при явном «зачем?/почему?»; «для того чтобы», «чтобы не», «если», «когда», «что» (косвенная речь), «который», «бы» — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры; любит путешествовать), Ержан 30 (Ташкент, программист, друг Ахмада), Кейт 24 (Ташкент, учительница английского; учит русский), Мария 23 (Ташкент, студентка), Реза 34 (Ташкент, переводчик; фотографирует мосты), Анна 15 (Ташкент, школьница, подруга Нодиры по переписке); мама (Дилфуза). Деталей вне базы нет.
// Колорит: курсы языка, подарок маме (цветы), приглашение в гости, поездка в Бухару [А: семья, Самарканд, студенты; обычная городская сцена].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. На курсах",
  "l": [
   ["Ноди'ра: ","Кейт, зачем ты учишь русский язык?","Keyt, nima uchun rus tilini oʻrganyapsan?","Kate, what do you learn Russian for?"],
   ["Кейт: ","Чтобы работать в Ташкенте и говорить с друзьями.","Toshkentda ishlash va doʻstlar bilan gaplashish uchun.","To work in Tashkent and to talk with friends."],
   ["Кейт: ","А зачем ты ходишь на курсы?","Sen esa nima uchun kurslarga qatnaysan?","And what do you go to the courses for?"],
   ["Ноди'ра: ","Я хожу на курсы английского языка, чтобы говорить свободно.","Men ingliz tili kurslariga erkin gapirish uchun qatnayman.","I go to English language courses to speak fluently."],
   ["Кейт: ","Я тоже хочу говорить свободно.","Men ham ravon gapirishni xohlayman.","I also want to speak fluently."],
   ["Ноди'ра: ","Ты уже хорошо говоришь!","Sen allaqachon yaxshi gapirasan!","You already speak well!"]
  ]
 },
 {
  "t": "Диалог 2. Цветы для мамы",
  "l": [
   ["Алише'р: ","Нодира, куда ты идёшь?","Nodira, qayerga ketyapsan?","Nodira, where are you going?"],
   ["Ноди'ра: ","В магазин. Я иду в магазин, чтобы купить цветы.","Doʻkonga. Men gul sotib olish uchun doʻkonga ketyapman.","To the shop. I am going to the shop to buy flowers."],
   ["Алише'р: ","Зачем ты покупаешь цветы?","Nima uchun gul sotib olyapsan?","What are you buying flowers for?"],
   ["Ноди'ра: ","Чтобы подарить маме. Сегодня у мамы день рождения.","Onamga sovgʻa qilish uchun. Bugun onamning tugʻilgan kuni.","To give them to Mum. Today is Mum's birthday."],
   ["Алише'р: ","Я тоже иду! Я хочу поздравить маму.","Men ham boraman! Men onamni tabriklamoqchiman.","I am coming too! I want to congratulate Mum."],
   ["Ноди'ра: ","Хорошо, пойдём вместе.","Yaxshi, birga boraylik.","Good, let us go together."]
  ]
 },
 {
  "t": "Диалог 3. В гости",
  "l": [
   ["Ахма'д: ","Нодира, ты в субботу дома?","Nodira, shanba kuni uydamisan?","Nodira, are you at home on Saturday?"],
   ["Ноди'ра: ","Да, дома. Зачем?","Ha, uydaman. Nima uchun?","Yes, I am. What for?"],
   ["Ахма'д: ","Я хочу, чтобы ты пришла в гости.","Men sening mehmonga kelishingni xohlayman.","I want you to come to visit."],
   ["Ноди'ра: ","Зачем?","Nima uchun?","What for?"],
   ["Ахма'д: ","Чтобы встретиться с Ержаном. Он мой друг.","Yerjan bilan uchrashish uchun. U mening doʻstim.","To meet Yerzhan. He is my friend."],
   ["Ноди'ра: ","Хорошо. Спасибо, Ахмад!","Yaxshi. Rahmat, Ahmad!","Good. Thank you, Ahmad!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Зачем? — Чтобы…",
  "l": [
   ["Зачем ты идёшь в аптеку? Чтобы купить лекарство. Зачем ты учишь русский язык? Чтобы работать.","Nima uchun dorixonaga ketyapsan? Dori sotib olish uchun. Nima uchun rus tilini oʻrganyapsan? Ishlash uchun.","What are you going to the pharmacy for? To buy medicine. What do you learn Russian for? To work."],
   ["Зачем вы едете в Бухару? Чтобы отдохнуть. Зачем Нодира ходит на курсы? Чтобы говорить свободно.","Nima uchun Buxoroga ketyapsizlar? Dam olish uchun. Nima uchun Nodira kurslarga qatnaydi? Erkin gapirish uchun.","What are you going to Bukhara for? To have a rest. What does Nodira go to the courses for? To speak fluently."]
  ]
 },
 {
  "t": "Один человек: чтобы + инфинитив",
  "l": [
   ["Алишер идёт в парк, чтобы играть в футбол. Мария идёт в университет, чтобы сдать экзамен.","Alisher futbol oʻynash uchun bogʻga ketyapti. Mariya imtihon topshirish uchun universitetga ketyapti.","Alisher is going to the park to play football. Maria is going to the university to take an exam."],
   ["Нодира покупает цветы, чтобы подарить маме. Мы звоним друзьям, чтобы пригласить их в гости.","Nodira onasiga sovgʻa qilish uchun gul sotib olyapti. Biz doʻstlarni mehmonga taklif qilish uchun ularga qoʻngʻiroq qilyapmiz.","Nodira is buying flowers to give them to her mother. We call our friends to invite them to visit."]
  ]
 },
 {
  "t": "Разные люди: я хочу, чтобы ты…",
  "l": [
   ["Ахмад, я хочу, чтобы ты пришёл. Нодира, я хочу, чтобы ты пришла. Мы хотим, чтобы вы пришли.","Ahmad, sening kelishingni xohlayman. Nodira, sening kelishingni xohlayman. Sizlarning kelishingizni xohlaymiz.","Ahmad, I want you to come. Nodira, I want you to come. We want you to come."],
   ["Мама хочет, чтобы Алишер позвонил. Нодира хочет, чтобы Ахмад пришёл.","Onam Alisherning qoʻngʻiroq qilishini xohlaydi. Nodira Ahmadning kelishini xohlaydi.","Mum wants Alisher to call. Nodira wants Ahmad to come."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Зачем?»",
 "s": [
  "Меня зовут Нодира. Сегодня у мамы день рождения.",
  "Я иду в магазин с Алишером.",
  "Мы покупаем цветы, чтобы подарить маме.",
  "Алишер хочет, чтобы мама была дома вечером.",
  "Вечером мне звонит Ахмад.",
  "Он хочет, чтобы я пришла в гости.",
  "Я иду к Ахмаду, чтобы встретиться с Ержаном."
 ],
 "u": [
  "Mening ismim Nodira. Bugun onamning tugʻilgan kuni.",
  "Men Alisher bilan doʻkonga ketyapman.",
  "Biz onamga sovgʻa qilish uchun gul sotib olyapmiz.",
  "Alisher onam kechqurun uyda boʻlishini xohlaydi.",
  "Kechqurun menga Ahmad qoʻngʻiroq qiladi.",
  "U mening mehmonga kelishimni xohlaydi.",
  "Men Yerjan bilan uchrashish uchun Ahmadnikiga ketyapman."
 ],
 "e": [
  "My name is Nodira. Today is my mother's birthday.",
  "I am going to the shop with Alisher.",
  "We are buying flowers to give them to Mum.",
  "Alisher wants Mum to be at home in the evening.",
  "In the evening Ahmad calls me.",
  "He wants me to come to visit.",
  "I am going to Ahmad's to meet Yerzhan."
 ]
};
LESSON.models=[
 {
  "ru": "Зачем? — чтобы + глагол: Зачем ты идёшь в аптеку? — Чтобы купить лекарство. Я учу русский язык, чтобы работать.",
  "uz": "Nima uchun? — чтобы + feʼl: Nima uchun dorixonaga ketyapsan? — Dori sotib olish uchun. Men ishlash uchun rus tilini oʻrganyapman.",
  "en": "What for? — чтобы + verb: What are you going to the pharmacy for? — To buy medicine. I learn Russian in order to work."
 },
 {
  "ru": "Разные люди: я хочу, чтобы ты пришёл (пришла). Мама хочет, чтобы Алишер позвонил.",
  "uz": "Boshqa odam: sening kelishingni xohlayman (ты пришёл — u erkak, ты пришла — u ayol). Onam Alisherning qoʻngʻiroq qilishini xohlaydi.",
  "en": "Different people: I want you to come (ты пришёл — a man, ты пришла — a woman). Mum wants Alisher to call."
 },
 {
  "ru": "Зачем? — чтобы. Почему? — потому что. Зачем ты идёшь в магазин? — Чтобы купить хлеб. Почему ты дома? — Потому что я работаю.",
  "uz": "Nima uchun? — чтобы (maqsad). Nega? — потому что (sabab). Nima uchun doʻkonga ketyapsan? — Non sotib olish uchun. Nega uydasan? — Chunki ishlayapman.",
  "en": "What for? — чтобы (purpose). Why? — потому что (reason). What are you going to the shop for? — To buy bread. Why are you at home? — Because I am working."
 }
];

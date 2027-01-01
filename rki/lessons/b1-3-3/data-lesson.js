// Данные урока B1-3.3 «Вид с начать/кончить/продолжать и модальными» (модуль B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «Новая привычка Кейт», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ — тутук); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5 и слова этого урока. Вид глагола — только готовые пары (читать — прочитать, писать — написать, звонить — позвонить, делать — сделать, готовить — приготовить и др.); правила образования пар не объясняются.
// Единая формула модуля (дословно в теории): «Что́ дела́л? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.»
// Герои (канон docs/rki-geroi): Нодира 21 и Алишер 12 (Самарканд; брат и сестра, дом), Ахмад 22 (Самарканд, друг Кейт), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Ержан 30 (программист, коллега). Безымянный: начальник.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. В офисе",
  "l": [
   ["Нача'льник: ","Реза, добрый день! Вы читаете договор?","Reza, xayrli kun! Siz shartnomani oʻqiyapsizmi?","Reza, good afternoon! Are you reading the contract?"],
   ["Ре'за: ","Добрый день! Да. Я начал читать его в девять часов и продолжаю читать.","Xayrli kun! Ha. Men uni soat toʻqqizda oʻqiy boshladim va oʻqishni davom ettiryapman.","Good afternoon! Yes. I began reading it at nine and I am still reading."],
   ["Нача'льник: ","Хорошо. Вам надо позвонить клиенту сегодня.","Yaxshi. Sizga bugun mijozga qoʻngʻiroq qilish kerak.","Good. You need to call the client today."],
   ["Ре'за: ","Мне надо читать ещё час. Потом я позвоню клиенту.","Menga yana bir soat oʻqish kerak. Keyin mijozga qoʻngʻiroq qilaman.","I need to read for another hour. Then I will call the client."]
  ]
 },
 {
  "t": "Диалог 2. Дома",
  "l": [
   ["Ноди'ра: ","Алишер, ты уже начал делать уроки?","Alisher, sen darslarni qilishni boshladingmi?","Alisher, have you started doing your homework?"],
   ["Алише'р: ","Нет, я ещё играю.","Yoʻq, men hali oʻynayapman.","No, I am still playing."],
   ["Ноди'ра: ","Пора! Сначала надо сделать уроки. Потом можно играть.","Vaqt boʻldi! Avval darslarni qilish kerak. Keyin oʻynasa boʻladi.","It is time! First you need to do your homework. Then you may play."],
   ["Алише'р: ","Хорошо, я перестал играть. Я уже делаю уроки!","Yaxshi, men oʻynashni toʻxtatdim. Men allaqachon darslarni qilyapman!","OK, I have stopped playing. I am already doing my homework!"],
   ["Ноди'ра: ","Хорошо! Через час я посмотрю.","Yaxshi! Bir soatdan keyin qarayman.","Good! In an hour I will have a look."]
  ]
 },
 {
  "t": "Диалог 3. Зарядка",
  "l": [
   ["Кейт: ","Ахмад, ты каждый день бегаешь?","Ahmad, sen har kuni yuguryapsanmi?","Ahmad, do you run every day?"],
   ["Ахма'д: ","Да, и делаю зарядку. Я начал бегать в прошлом году и продолжаю.","Ha, va badan tarbiyasi qilaman. Men oʻtgan yili yugura boshladim va davom etyapman.","Yes, and I do morning exercises. I began running last year and I keep going."],
   ["Кейт: ","Врач говорит: мне полезно бегать. Мне надо начать завтра.","Shifokor aytadi: menga yugurish foydali. Menga ertadan boshlash kerak.","The doctor says running is good for me. I need to start tomorrow."],
   ["Ахма'д: ","Хорошо. Но сначала нельзя бегать долго: это вредно.","Yaxshi. Lekin boshida uzoq yugurib boʻlmaydi: bu zararli.","Good. But at first you must not run for a long time: it is bad for you."],
   ["Кейт: ","Понятно. Я бегаю десять минут. Завтра в семь я позвоню тебе.","Tushunarli. Men oʻn daqiqa yuguraman. Ertaga soat yettida senga qoʻngʻiroq qilaman.","I see. I will run for ten minutes. Tomorrow at seven I will call you."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Начало и конец: в офисе",
  "l": [
   ["Реза начал работать в девять часов. Он закончил работать в шесть часов. Ержан ещё продолжает работать: ему надо сделать отчёт до семи.","Reza soat toʻqqizda ishlay boshladi. U soat oltida ishni tugatdi. Yerjan hali ishlayapti: unga soat yettigacha hisobot tayyorlash kerak.","Reza began working at nine. He finished working at six. Yerzhan is still working: he needs to make the report by seven."],
   ["Кейт начинает урок в десять часов. Она заканчивает урок в одиннадцать.","Keyt darsni soat oʻnda boshlaydi. U darsni soat oʻn birda tugatadi.","Kate begins the lesson at ten. She finishes the lesson at eleven."]
  ]
 },
 {
  "t": "Продолжать и перестать: дома",
  "l": [
   ["Вчера Нодира начала читать новую книгу. Она продолжала читать весь вечер. Потом она устала и перестала читать.","Kecha Nodira yangi kitob oʻqiy boshladi. U butun kechqurun oʻqishni davom ettirdi. Keyin charchadi va oʻqishni toʻxtatdi.","Yesterday Nodira began reading a new book. She kept reading all evening. Then she got tired and stopped reading."],
   ["Алишер играл во дворе. Он устал и перестал играть.","Alisher hovlida oʻynadi. U charchadi va oʻynashni toʻxtatdi.","Alisher was playing in the yard. He got tired and stopped playing."]
  ]
 },
 {
  "t": "Можно, нельзя, надо: правила",
  "l": [
   ["В библиотеке: «Шуметь нельзя». В музее: «Фотографировать разрешено». В кафе: «Курить запрещено».","Kutubxonada: «Shovqin qilish mumkin emas». Muzeyda: «Suratga olish ruxsat etilgan». Kafeda: «Chekish taqiqlangan».","In the library: «Шуметь нельзя» (no noise). In the museum: «Фотографировать разрешено» (photos are allowed). In the cafe: «Курить запрещено» (smoking is forbidden)."],
   ["В кино надо выключить телефон. Потом можно смотреть фильм.","Kinoda telefonni oʻchirish kerak. Keyin filmni koʻrsa boʻladi.","In the cinema you need to switch off the phone. Then you may watch the film."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Новая привычка Кейт»",
 "s": [
  "Кейт — учительница английского. Она живёт в Ташкенте.",
  "Врач сказал ей: «Вам полезно бегать каждый день».",
  "В понедельник Кейт начала бегать в парке.",
  "Сначала было трудно, но она продолжала бегать.",
  "Через неделю она уже бегала двадцать минут.",
  "Потом она начала делать зарядку дома.",
  "Друг Ахмад сказал: «Сначала нельзя бегать долго — это вредно».",
  "Реза тоже начал тренироваться, но он перестал пить кофе вечером.",
  "В воскресенье Кейт закончила бегать в девять часов.",
  "Потом она позвонила маме в Лондон.",
  "Теперь Кейт бегает каждое утро и не хочет перестать."
 ],
 "u": [
  "Keyt — ingliz tili oʻqituvchisi. U Toshkentda yashaydi.",
  "Shifokor unga dedi: «Sizga har kuni yugurish foydali».",
  "Dushanba kuni Keyt parkda yugura boshladi.",
  "Avval qiyin boʻldi, lekin u yugurishni davom ettirdi.",
  "Bir haftadan keyin u allaqachon yigirma daqiqa yugurdi.",
  "Keyin u uyda badan tarbiyasi qila boshladi.",
  "Doʻsti Ahmad dedi: «Avval uzoq yugurib boʻlmaydi — bu zararli».",
  "Reza ham mashq qila boshladi, lekin kechqurun qahva ichishni toʻxtatdi.",
  "Yakshanba kuni Keyt soat toʻqqizda yugurishni tugatdi.",
  "Keyin u Londondagi onasiga qoʻngʻiroq qildi.",
  "Endi Keyt har kuni ertalab yuguradi va toʻxtashni xohlamaydi."
 ],
 "e": [
  "Kate is an English teacher. She lives in Tashkent.",
  "The doctor told her: «Running every day is good for you».",
  "On Monday Kate began running in the park.",
  "At first it was hard, but she kept running.",
  "A week later she was already running for twenty minutes.",
  "Then she began doing morning exercises at home.",
  "Her friend Ahmad said: «At first you must not run for long — it is bad for you».",
  "Reza also began training, but he stopped drinking coffee in the evening.",
  "On Sunday Kate finished running at nine.",
  "Then she called her mother in London.",
  "Now Kate runs every morning and does not want to stop."
 ]
};
LESSON.models=[
 {
  "ru": "Я начал читать книгу. Я продолжаю читать. Я закончил читать. Я перестал читать.",
  "uz": "Men kitob oʻqiy boshladim. Men oʻqishni davom ettiryapman. Men oʻqishni tugatdim. Men oʻqishni toʻxtatdim.",
  "en": "I began reading a book. I am continuing to read. I finished reading. I stopped reading."
 },
 {
  "ru": "Мне надо позвонить сегодня. Мне надо звонить каждый день. Здесь нельзя курить. Здесь можно фотографировать.",
  "uz": "Menga bugun qoʻngʻiroq qilish kerak. Menga har kuni qoʻngʻiroq qilish kerak. Bu yerda chekish mumkin emas. Bu yerda suratga olsa boʻladi.",
  "en": "I need to call today (one call). I need to call every day. You must not smoke here. You may take photos here."
 }
];

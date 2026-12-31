// Данные урока A2-12.1 «Кто-то, что-нибудь, где-нибудь» (модуль A2-12 «Кто-то и никто»): диалоги, ситуации, текст «Кто-то звонил», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-11.6 и слова этого урока. Единая формула модуля (дословно в теории): «Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.»
// Здесь только -то (было, не знаю кто) и -нибудь (вопрос, просьба, «если», будущее); готовые формы: кому-то, кому-нибудь, кого-то, кого-нибудь, с кем-то, с кем-нибудь, о ком-то, чем-нибудь. Никто/ничего и безличные предложения — в других уроках модуля. «Кое-», «какой-либо», «-либо» не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик). Деталей вне базы нет.
// Колорит: дом, кухня, письмо у двери, кафе, ключ; Нодира и Алишер, Нодира и Ахмад — на «ты»; Кейт и Реза — на «вы».
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Кто'-то звони'л в дверь",
  "l": [
   ["Ноди'ра: ","Алише'р, кто'-то звони'л в дверь.","Alisher, kimdir eshik qoʻngʻirogʻini bosdi.","Alisher, someone rang the doorbell."],
   ["Алише'р: ","Я не зна'ю кто. Я был в ко'мнате.","Men kimligini bilmayman. Men xonada edim.","I do not know who. I was in the room."],
   ["Ноди'ра: ","Кто'-нибудь ещё до'ма?","Uyda yana birov bormi?","Is anyone else at home?"],
   ["Алише'р: ","Нет, то'лько мы. Е'сли кто'-нибудь позвони'т, я откро'ю.","Yoʻq, faqat biz. Agar birov qoʻngʻiroq qilsa, men ochaman.","No, only us. If anyone rings, I will open."],
   ["Ноди'ра: ","Хорошо'. Кто'-то положи'л письмо' у две'ри.","Yaxshi. Kimdir xatni eshik yoniga qoʻygan.","Good. Someone put a letter by the door."],
   ["Алише'р: ","Дай мне письмо'!","Xatni menga ber!","Give me the letter!"]
  ]
 },
 {
  "t": "Диало'г 2. Дава'й куда'-нибудь пойдём",
  "l": [
   ["Ахма'д: ","Ноди'ра, у меня' что'-то есть.","Nodira, menda nimadir bor.","Nodira, I have something."],
   ["Ноди'ра: ","Что?","Nima?","What?"],
   ["Ахма'д: ","Приходи' за'втра с друзья'ми! Дава'й куда'-нибудь пойдём.","Ertaga doʻstlar bilan kel! Qani, biror joyga boraylik.","Come tomorrow with friends! Let us go somewhere."],
   ["Ноди'ра: ","Хорошо'! Куда' ты хо'чешь пойти'?","Yaxshi! Qayerga bormoqchisan?","Good! Where do you want to go?"],
   ["Ахма'д: ","Не зна'ю. Куда'-нибудь!","Bilmayman. Biror joyga!","I do not know. Anywhere!"],
   ["Ноди'ра: ","Дава'й в кафе'. Я там когда'-то была'.","Qani, kafega boraylik. Men u yerda bir paytlar boʻlganman.","Let us go to the cafe. I was there once."]
  ]
 },
 {
  "t": "Диало'г 3. Где'-то ключ",
  "l": [
   ["Кейт: ","Здра'вствуйте, Ре'за! Вы что'-то и'щете?","Assalomu alaykum, Reza! Siz nimadir qidiryapsizmi?","Hello, Reza! Are you looking for something?"],
   ["Ре'за: ","Здра'вствуйте, Кейт! Да, я где'-то потеря'л ключ.","Assalomu alaykum, Keyt! Ha, men kalitni qayerdadir yoʻqotdim.","Hello, Kate! Yes, I lost my key somewhere."],
   ["Кейт: ","Вам че'м-нибудь помо'чь?","Sizga biror narsada yordam beraymi?","Can I help you with anything?"],
   ["Ре'за: ","Да. Посмотри'те, пожа'луйста, где'-нибудь!","Ha. Iltimos, biror joyda qarab koʻring!","Yes. Please look somewhere!"],
   ["Кейт: ","Хорошо'. Кто'-нибудь здесь зна'ет про ключ?","Yaxshi. Bu yerda kalit haqida birov biladimi?","Good. Does anyone here know about a key?"],
   ["Ре'за: ","Спаси'бо. Я спрошу' кого'-нибудь.","Rahmat. Men birovdan soʻrayman.","Thank you. I will ask someone."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Кто'-то — не зна'ю кто",
  "l": [
   ["Кто'-то звони'л в дверь. Ноди'ра что'-то купи'ла. Мой ключ где'-то лежи'т.","Kimdir eshik qoʻngʻirogʻini bosdi. Nodira nimadir sotib oldi. Mening kalitim qayerdadir yotibdi.","Someone rang the doorbell. Nodira bought something. My key is lying somewhere."],
   ["Ахма'д куда'-то ушёл. Ре'за когда'-то был в Бухаре'. Како'й-то челове'к ждёт у две'ри.","Ahmad qayergadir ketdi. Reza bir paytlar Buxoroda boʻlgan. Qandaydir odam eshik oldida kutyapti.","Ahmad went off somewhere. Reza was once in Bukhara. Some man is waiting by the door."]
  ]
 },
 {
  "t": "Кто'-нибудь — любо'й",
  "l": [
   ["Кто'-нибудь зна'ет отве'т? Купи' что'-нибудь. Принеси' что'-нибудь!","Birov javobni biladimi? Biror narsa sotib ol. Biror narsa olib kel!","Does anyone know the answer? Buy something. Bring something!"],
   ["Дава'й куда'-нибудь пойдём! Е'сли кто'-нибудь позвони'т, скажи' мне. Когда'-нибудь я пое'ду в Бухару'.","Qani, biror joyga boraylik! Agar birov qoʻngʻiroq qilsa, menga ayt. Biror kuni Buxoroga boraman.","Let us go somewhere! If anyone calls, tell me. Some day I will go to Bukhara."]
  ]
 },
 {
  "t": "Гото'вые фо'рмы: кому', кого', с кем",
  "l": [
   ["Ноди'ра кому'-то звони'т. Позвони' кому'-нибудь. Спроси' кого'-нибудь.","Nodira kimgadir qoʻngʻiroq qilyapti. Birovga qoʻngʻiroq qil. Birovdan soʻra.","Nodira is calling someone. Call someone. Ask someone."],
   ["Ахма'д с ке'м-то говори'т по телефо'ну. Вам че'м-нибудь помо'чь? Говори' с ке'м-нибудь!","Ahmad telefonda kim bilandir gaplashyapti. Sizga biror narsada yordam beraymi? Birov bilan gaplash!","Ahmad is talking with someone on the phone. Can I help you with anything? Talk to someone!"]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Кто'-то звони'л»",
 "s": [
  "Меня' зову'т Ноди'ра. Вчера' ве'чером кто'-то звони'л в дверь.",
  "Я была' на ку'хне и не откры'ла дверь.",
  "Пото'м я посмотре'ла: у две'ри письмо'. Кто'-то положи'л его' и куда'-то ушёл.",
  "Письмо' от Ахма'да. Он пи'шет: «У меня' что'-то есть. Приходи' за'втра с друзья'ми».",
  "«Позвони' мне, е'сли ты до'ма. Дава'й все вме'сте куда'-нибудь пойдём!»",
  "Я позвони'ла Ахма'ду, и он сказа'л: «Приходи' за'втра в кафе'».",
  "Тепе'рь я ду'маю: что у него'? За'втра я спрошу'."
 ],
 "u": [
  "Mening ismim Nodira. Kecha kechqurun kimdir eshik qoʻngʻirogʻini bosdi.",
  "Men oshxonada edim va eshikni ochmadim.",
  "Keyin qaradim: eshik yonida xat. Kimdir uni qoʻyib, qayergadir ketibdi.",
  "Xat Ahmaddan. U yozadi: «Menda nimadir bor. Ertaga doʻstlar bilan kel».",
  "«Agar uyda boʻlsang, menga qoʻngʻiroq qil. Qani, hammamiz birga biror joyga boraylik!»",
  "Men Ahmadga qoʻngʻiroq qildim va u dedi: «Ertaga kafega kel».",
  "Endi oʻylayman: unda nima bor? Ertaga soʻrayman."
 ],
 "e": [
  "My name is Nodira. Yesterday evening someone rang the doorbell.",
  "I was in the kitchen and did not open the door.",
  "Then I looked: a letter by the door. Someone put it there and went off somewhere.",
  "The letter is from Ahmad. He writes: «I have something. Come tomorrow with friends».",
  "«Call me if you are at home. Let us all go somewhere together!»",
  "I called Ahmad and he said: «Come to the cafe tomorrow».",
  "Now I am thinking: what does he have? Tomorrow I will ask."
 ]
};
LESSON.models=[
 {
  "ru": "Кто'-то — не зна'ю кто. Кто'-то звони'л. Я что'-то слы'шу. Мой ключ где'-то лежи'т. Ахма'д куда'-то ушёл.",
  "uz": "Kimdir — kimligini bilmayman. Kimdir qoʻngʻiroq qildi. Men nimadir eshityapman. Mening kalitim qayerdadir yotibdi. Ahmad qayergadir ketdi.",
  "en": "Someone — I do not know who. Someone called. I can hear something. My key is lying somewhere. Ahmad went off somewhere."
 },
 {
  "ru": "Кто'-нибудь — любо'й. Кто'-нибудь зна'ет? Купи' что'-нибудь. Е'сли кто'-нибудь позвони'т, скажи' мне. Дава'й куда'-нибудь пойдём!",
  "uz": "Biror kim — istalgan. Birov biladimi? Biror narsa sotib ol. Agar birov qoʻngʻiroq qilsa, menga ayt. Qani, biror joyga boraylik!",
  "en": "Anyone — it does not matter who. Does anyone know? Buy something. If anyone calls, tell me. Let us go somewhere!"
 },
 {
  "ru": "Гото'вые фо'рмы. Позвони' кому'-нибудь. Спроси' кого'-нибудь. Он с ке'м-то говори'т. Вам че'м-нибудь помо'чь?",
  "uz": "Tayyor shakllar. Birovga qoʻngʻiroq qil. Birovdan soʻra. U kim bilandir gaplashyapti. Sizga biror narsada yordam beraymi?",
  "en": "Ready forms. Call someone. Ask someone. He is talking with someone. Can I help you with anything?"
 }
];

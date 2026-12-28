// Данные урока A1-8.1 «Был, была, было, были»: диалоги, ситуации, текст, образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A1-7.5 и слова этого урока. Другие глаголы в прошедшем времени (читал, ходил …) — НЕ вводятся (A1-8.2). Родительный, дательный, творительный падежи не вводятся; «не было» нет.
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд, студенты; друзья), Алишер 12 (Самарканд, школьник, футбол), Кейт 24 (Ташкент, учительница английского), Мария 23 (Ташкент, студентка-экономист, поёт в хоре), Анна 15 (Ташкент, школьница).
// Колорит — только подтверждённое (docs/rki-geroi/uzbekistan-obshchee.md, §9 «Общественные нормы: дом, гости»): в гостях — чай и хлеб [А]; Ташкент — метро [А]. Названий улиц, станций, достопримечательностей нет.
LESSON.dlg=[
 {
  "t": "Диалог 1. Нодира и Алишер в Самарканде",
  "l": [
   ["Нодира: ","Алишер, где ты был вчера?","Alisher, kecha qayerda eding?","Alisher, where were you yesterday?"],
   ["Алишер: ","Я был на стадионе. Там был матч!","Men stadionda edim. U yerda oʻyin boʻldi!","I was at the stadium. There was a match!"],
   ["Нодира: ","Было интересно?","Qiziq boʻldimi?","Was it interesting?"],
   ["Алишер: ","Да, очень! А где ты была?","Ha, juda! Sen qayerda eding?","Yes, very! And where were you?"],
   ["Нодира: ","Я была в библиотеке. Потом я была дома.","Men kutubxonada edim. Keyin uyda edim.","I was in the library. Then I was at home."]
  ]
 },
 {
  "t": "Диалог 2. Ахмад и Нодира: где ты была?",
  "l": [
   ["Ахмад: ","Привет, Нодира! Где ты была в субботу?","Salom, Nodira! Shanba kuni qayerda eding?","Hi, Nodira! Where were you on Saturday?"],
   ["Нодира: ","В субботу я была дома. А ты?","Shanba kuni uyda edim. Sen-chi?","On Saturday I was at home. And you?"],
   ["Ахмад: ","Я не был дома. Я был в гостях.","Men uyda emas edim. Men mehmonda edim.","I was not at home. I was visiting."],
   ["Нодира: ","Там было хорошо?","U yerda yaxshi boʻldimi?","Was it good there?"],
   ["Ахмад: ","Да! Там был чай. Было весело!","Ha! U yerda choy bor edi. Quvnoq boʻldi!","Yes! There was tea. It was fun!"]
  ]
 },
 {
  "t": "Диалог 3. Кейт и Мария в Ташкенте",
  "l": [
   ["Кейт: ","Мария, ты вчера была в театре?","Mariya, sen kecha teatrda eding?","Maria, were you at the theatre yesterday?"],
   ["Мария: ","Да, я была в театре. А ты где была?","Ha, teatrda edim. Sen qayerda eding?","Yes, I was at the theatre. And where were you?"],
   ["Кейт: ","Позавчера я была на работе, а вчера я была в парке.","Kechadan oldingi kuni ishda edim, kecha esa parkda edim.","The day before yesterday I was at work, and yesterday I was in the park."],
   ["Мария: ","Там было хорошо?","U yerda yaxshi boʻldimi?","Was it good there?"],
   ["Кейт: ","Да, было жарко, но очень хорошо!","Ha, issiq edi, lekin juda yaxshi!","Yes, it was hot, but very good!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Был, была, было, были",
  "l": [
   ["Я был дома. Ты был дома. Он был дома.","Men uyda edim. Sen uyda eding. U uyda edi.","I was at home. You were at home. He was at home."],
   ["Я была дома. Ты была дома. Она была дома.","Men uyda edim. Sen uyda eding. U uyda edi.","I was at home. You were at home. She was at home."],
   ["Кафе было новое. Мы были дома. Вы были дома. Они были дома.","Kafe yangi edi. Biz uyda edik. Siz uyda edingiz. Ular uyda edi.","The café was new. We were at home. You were at home. They were at home."]
  ]
 },
 {
  "t": "Где ты был вчера?",
  "l": [
   ["— Где ты был вчера? — Я был на стадионе.","— Kecha qayerda eding? — Men stadionda edim.","— Where were you yesterday? — I was at the stadium."],
   ["— Где ты была вчера? — Я была в библиотеке.","— Kecha qayerda eding? — Men kutubxonada edim.","— Where were you yesterday? — I was in the library."],
   ["— Где вы были вчера? — Мы были в парке.","— Kecha qayerda edingiz? — Biz parkda edik.","— Where were you yesterday? — We were in the park."]
  ]
 },
 {
  "t": "Сегодня, вчера, позавчера",
  "l": [
   ["Сегодня пятница. Вчера был четверг. Позавчера была среда.","Bugun juma. Kecha payshanba edi. Ikki kun oldin chorshanba edi.","Today is Friday. Yesterday was Thursday. The day before yesterday was Wednesday."],
   ["Сегодня понедельник. Вчера было воскресенье. В воскресенье был выходной.","Bugun dushanba. Kecha yakshanba edi. Yakshanba dam olish kuni edi.","Today is Monday. Yesterday was Sunday. Sunday was a day off."],
   ["Раньше здесь был парк. Сейчас здесь школа.","Ilgari bu yerda park bor edi. Hozir bu yerda maktab.","Earlier there was a park here. Now there is a school here."]
  ]
 },
 {
  "t": "Не был, не была; как было?",
  "l": [
   ["Вчера я не был дома. Нодира не была в университете. Мы не были в парке.","Kecha men uyda emas edim. Nodira universitetda emas edi. Biz parkda emas edik.","Yesterday I was not at home. Nodira was not at the university. We were not in the park."],
   ["Вчера было жарко. В январе было холодно. На прогулке было интересно. В гостях было весело.","Kecha issiq edi. Yanvarda sovuq edi. Sayrda qiziq edi. Mehmonda quvnoq edi.","Yesterday it was hot. In January it was cold. On the walk it was interesting. Visiting was fun."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Алишер: выходные»",
 "s": [
  "Меня зовут Алишер. Мне 12 лет. Я живу в Самарканде.",
  "В субботу я был на стадионе. Там был матч.",
  "Было очень интересно! Потом я был дома.",
  "В воскресенье я не был дома. Я был в гостях.",
  "Раньше я там не был. Было хорошо!",
  "Вчера был понедельник. Я был в школе."
 ],
 "u": [
  "Mening ismim Alisher. Men 12 yoshdaman. Men Samarqandda yashayman.",
  "Shanba kuni men stadionda edim. U yerda oʻyin boʻldi.",
  "Juda qiziq boʻldi! Keyin men uyda edim.",
  "Yakshanba kuni men uyda emas edim. Men mehmonda edim.",
  "Ilgari men u yerda boʻlmaganman. Yaxshi boʻldi!",
  "Kecha dushanba edi. Men maktabda edim."
 ],
 "e": [
  "My name is Alisher. I am 12. I live in Samarkand.",
  "On Saturday I was at the stadium. There was a match.",
  "It was very interesting! Then I was at home.",
  "On Sunday I was not at home. I was visiting.",
  "Earlier I had not been there. It was good!",
  "Yesterday was Monday. I was at school."
 ]
};
LESSON.models=[
 {
  "ru": "Меня зовут Ахмад. Я студент. Позавчера была суббота. Утром я был в парке. Днём я был в библиотеке. Вечером я был в гостях. Было весело! Вчера было воскресенье. Я был дома.",
  "uz": "Mening ismim Ahmad. Men talabaman. Kechadan oldingi kuni shanba edi. Ertalab men parkda edim. Kunduzi men kutubxonada edim. Kechqurun men mehmonda edim. Quvnoq boʻldi! Kecha yakshanba edi. Men uyda edim.",
  "en": "My name is Ahmad. I am a student. The day before yesterday was Saturday. In the morning I was in the park. In the daytime I was in the library. In the evening I was visiting. It was fun! Yesterday was Sunday. I was at home."
 },
 {
  "ru": "Меня зовут Нодира. Я студентка. В субботу я была в библиотеке. Потом я была дома. В воскресенье я не была в университете. Было хорошо!",
  "uz": "Mening ismim Nodira. Men talabaman. Shanba kuni men kutubxonada edim. Keyin uyda edim. Yakshanba kuni men universitetda emas edim. Yaxshi boʻldi!",
  "en": "My name is Nodira. I am a student. On Saturday I was in the library. Then I was at home. On Sunday I was not at the university. It was good!"
 },
 {
  "ru": "Меня зовут Анна. Мне 15 лет. Вчера я была в школе. Потом я была в парке. Там было жарко. Мы были там вместе: я и мой брат.",
  "uz": "Mening ismim Anna. Men 15 yoshdaman. Kecha men maktabda edim. Keyin parkda edim. U yerda issiq edi. Biz u yerda birga edik: men va ukam.",
  "en": "My name is Anna. I am 15. Yesterday I was at school. Then I was in the park. It was hot there. We were there together: my brother and I."
 }
];

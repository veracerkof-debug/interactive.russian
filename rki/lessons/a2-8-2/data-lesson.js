// Данные урока A2-8.2 «О ком? О чём?» (модуль A2-8 «Где и как?»): диалоги, ситуации, текст «Воскресенье», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной многосложных слов; при показе — U+0301). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-7.5 и слова этого урока. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Здесь только предложный падеж после «о»: говорить, думать, рассказывать, спрашивать, мечтать, читать, вспоминать «о ком / о чём». «О» → «об» перед гласной (об Алишере, об Анне, об отпуске — готовые), «обо мне». Окончания -е, -и (о Марии, готовое), мн. ч. -ах/-ях (о друзьях, о родителях, о детях, о людях — готовые). После «о» всегда -е (не -у): «в саду — о саде» не вводится как правило. Положение предметов, «в/на + -у» и прилагательные — НЕ здесь (другие уроки модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог, читает), Алишер 12 (брат Нодиры, школьник, футбол), Ахмад 22 (Самарканд, студент, путешествия), Анна 15 (Ташкент, школьница, подруга Нодиры по переписке), Кейт 24 (учительница английского из Англии, живёт в Ташкенте; родители в Англии), Мария 23 (Ташкент, студентка-экономист, поёт в хоре), Реза 34 (переводчик, шахматы, фотографирует мосты). Безымянные: администратор, учитель, врач, друг, подруга.
// Колорит: «Marhamat!» и чай гостю не нужны; обращение к старшей сестре «opa» [Б, uzbek.md §6]; Мария поёт в хоре, Реза любит шахматы [geroi.json]. Деталей вне базы нет.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. В гости'нице",
  "l": [
   ["Кейт: ","Здра'вствуйте! Расскажи'те, пожа'луйста, о го'роде.","Assalomu alaykum! Iltimos, shahar haqida gapirib bering.","Hello! Please tell me about the city."],
   ["Администра'тор: ","Здра'вствуйте! Коне'чно. В го'роде есть музе'й и парк. О чём вы ещё хоти'те спроси'ть?","Assalomu alaykum! Albatta. Shaharda muzey va park bor. Yana nima haqida soʻramoqchisiz?","Hello! Of course. The city has a museum and a park. What else do you want to ask about?"],
   ["Кейт: ","О пого'де. За'втра бу'дет дождь?","Ob-havo haqida. Ertaga yomgʻir yogʻadimi?","About the weather. Will it rain tomorrow?"],
   ["Администра'тор: ","Да, за'втра бу'дет дождь. Сего'дня тепло'.","Ha, ertaga yomgʻir yogʻadi. Bugun iliq.","Yes, it will rain tomorrow. Today it is warm."],
   ["Кейт: ","Спаси'бо! Э'то всё.","Rahmat! Hammasi shu.","Thank you! That is all."],
   ["Администра'тор: ","Пожа'луйста! Э'то моя' рабо'та: я расска'зываю о го'роде и о гости'нице.","Marhamat! Bu mening ishim: men shahar va mehmonxona haqida gapirib beraman.","You are welcome! This is my work: I tell about the city and the hotel."]
  ]
 },
 {
  "t": "Диало'г 2. В па'рке",
  "l": [
   ["Ахма'д: ","Приве'т, Ноди'ра! О чём ты ду'маешь?","Salom, Nodira! Nima haqida oʻylayapsan?","Hi, Nodira! What are you thinking about?"],
   ["Ноди'ра: ","Я ду'маю об учёбе и о кани'кулах. А ты?","Men oʻqish va taʼtil haqida oʻylayapman. Sen-chi?","I am thinking about studies and the holidays. And you?"],
   ["Ахма'д: ","Я ду'маю о пое'здке. Я мечта'ю о пое'здке с дру'гом.","Men sayohat haqida oʻylayapman. Men doʻstim bilan sayohat haqida orzu qilaman.","I am thinking about a trip. I dream about a trip with a friend."],
   ["Ноди'ра: ","Расскажи' о пое'здке! С кем ты е'дешь?","Sayohat haqida gapirib ber! Kim bilan ketyapsan?","Tell me about the trip! Who are you going with?"],
   ["Ахма'д: ","С дру'гом. Мы говори'м о пое'здке ка'ждый день.","Doʻstim bilan. Biz har kuni sayohat haqida gaplashamiz.","With a friend. We talk about the trip every day."],
   ["Ноди'ра: ","Интере'сно! Напиши' мне о пое'здке.","Qiziq! Menga sayohat haqida yozib yubor.","Interesting! Write to me about the trip."]
  ]
 },
 {
  "t": "Диало'г 3. В шко'ле",
  "l": [
   ["Учи'тель: ","Здра'вствуй, Алише'р! О чём ты расска'зываешь?","Salom, Alisher! Nima haqida gapirib berayapsan?","Hello, Alisher! What are you telling about?"],
   ["Алише'р: ","Здра'вствуйте! Я расска'зываю о футбо'ле.","Assalomu alaykum! Men futbol haqida gapirib beryapman.","Hello! I am telling about football."],
   ["Учи'тель: ","А о ком ты ду'маешь?","Kim haqida oʻylayapsan?","And who are you thinking about?"],
   ["Алише'р: ","Я ду'маю о ма'ме и о сестре'.","Men onam va opam haqida oʻylayapman.","I am thinking about my mother and my sister."],
   ["Учи'тель: ","Хорошо'! Расскажи' о футбо'ле и об однокла'ссниках.","Yaxshi! Futbol va sinfdoshlar haqida gapirib ber.","Good! Tell us about football and about your classmates."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "О ком? О чём? — говорю', ду'маю",
  "l": [
   ["Я говорю' о ма'ме. Ноди'ра ду'мает о бра'те. Ахма'д говори'т о дру'ге.","Men onam haqida gapiraman. Nodira ukasi haqida oʻylaydi. Ahmad doʻsti haqida gapiradi.","I speak about my mother. Nodira thinks about her brother. Ahmad speaks about his friend."],
   ["Алише'р расска'зывает о футбо'ле. Мы говори'м о рабо'те. Кейт ду'мает о семье'. Мы говори'м о друзья'х и о роди'телях.","Alisher futbol haqida gapirib beradi. Biz ish haqida gaplashamiz. Keyt oila haqida oʻylaydi. Biz doʻstlar va ota-ona haqida gaplashamiz.","Alisher tells about football. We talk about work. Kate thinks about her family. We talk about friends and parents."]
  ]
 },
 {
  "t": "О, об, обо — о нём, о ней, о них",
  "l": [
   ["Я говорю' об Алише'ре. Ноди'ра говори'т об А'нне. Мы ду'маем об о'тпуске.","Men Alisher haqida gapiraman. Nodira Anna haqida gapiradi. Biz taʼtil haqida oʻylaymiz.","I speak about Alisher. Nodira speaks about Anna. We think about a vacation."],
   ["Ма'ма ду'мает обо мне. Алише'р — мой брат. Я ду'маю о нём. А'нна — моя' подру'га. Я ду'маю о ней. Роди'тели до'ма. Я ду'маю о них.","Onam men haqida oʻylaydi. Alisher — mening ukam. Men u haqida oʻylayman. Anna — mening dugonam. Men u haqida oʻylayman. Ota-onam uyda. Men ular haqida oʻylayman.","My mother thinks about me. Alisher is my brother. I think about him. Anna is my friend. I think about her. My parents are at home. I think about them."]
  ]
 },
 {
  "t": "О чём? Где? — говорю' и живу'",
  "l": [
   ["Ноди'ра живёт в Самарка'нде. Ноди'ра расска'зывает о Самарка'нде.","Nodira Samarqandda yashaydi. Nodira Samarqand haqida gapirib beradi.","Nodira lives in Samarkand. Nodira tells about Samarkand."],
   ["Мари'я пое'т в хо'ре. Мари'я расска'зывает о хо'ре. Ахма'д путеше'ствует. Ахма'д расска'зывает о пое'здке.","Mariya xorda kuylaydi. Mariya xor haqida gapirib beradi. Ahmad sayohat qiladi. Ahmad sayohat haqida gapirib beradi.","Maria sings in a choir. Maria tells about the choir. Ahmad travels. Ahmad tells about the trip."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Воскресе'нье»",
 "s": [
  "Меня' зову'т Ноди'ра. Я студе'нтка. Сего'дня воскресе'нье.",
  "У'тром я чита'ю кни'гу о Самарка'нде.",
  "Днём я говорю' с ма'мой о бра'те.",
  "Алише'р расска'зывает о футбо'ле и об однокла'ссниках.",
  "Ве'чером я ду'маю об учёбе и о кани'кулах.",
  "Ахма'д пи'шет мне о пое'здке."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Bugun yakshanba.",
  "Ertalab men Samarqand haqida kitob oʻqiyman.",
  "Kunduzi men onam bilan ukam haqida gaplashaman.",
  "Alisher futbol va sinfdoshlari haqida gapirib beradi.",
  "Kechqurun men oʻqish va taʼtil haqida oʻylayman.",
  "Ahmad menga sayohat haqida yozadi."
 ],
 "e": [
  "My name is Nodira. I am a student. Today is Sunday.",
  "In the morning I read a book about Samarkand.",
  "At midday I talk with my mother about my brother.",
  "Alisher tells about football and about his classmates.",
  "In the evening I think about my studies and the holidays.",
  "Ahmad writes to me about the trip."
 ]
};
LESSON.models=[
 {
  "ru": "Ма'ма — о ма'ме: Я ду'маю о ма'ме. Брат — о бра'те: Ноди'ра говори'т о бра'те.",
  "uz": "Ona — ona haqida: Men onam haqida oʻylayman. Aka/uka — aka/uka haqida: Nodira ukasi haqida gapiradi.",
  "en": "A mother — about a mother: I think about my mother. A brother — about a brother: Nodira speaks about her brother."
 },
 {
  "ru": "Алише'р — об Алише'ре: Мы говори'м об Алише'ре. О'тпуск — об о'тпуске: Ма'ма ду'мает об о'тпуске.",
  "uz": "Alisher — Alisher haqida: Biz Alisher haqida gaplashamiz. Taʼtil — taʼtil haqida: Onam taʼtil haqida oʻylaydi.",
  "en": "Alisher — about Alisher: We talk about Alisher. A vacation — about a vacation: Mom thinks about a vacation."
 },
 {
  "ru": "Рабо'та — о рабо'те: Мы говори'м о рабо'те. Друзья' — о друзья'х: Ахма'д расска'зывает о друзья'х.",
  "uz": "Ish — ish haqida: Biz ish haqida gaplashamiz. Doʻstlar — doʻstlar haqida: Ahmad doʻstlari haqida gapirib beradi.",
  "en": "Work — about work: We talk about work. Friends — about friends: Ahmad tells about his friends."
 }
];

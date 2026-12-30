// Данные урока A2-10.3 «Самый; такой же, как» (модуль A2-10 «Какой? Лучше?»): диалоги, ситуации, текст «На рынке», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-9.7 и слова этого урока. Единая формула модуля (дословно в теории): «Какой? — новый, новая, новое, новые. Быстрее, лучше — сравнение. Самый большой — первый.»
// Здесь только «самый + прилагательное» (самый, самая, самое, самые; именительный и винительный: самую), «такой же, как» (такой же, такая же, такое же, такие же; такую же) и готовое «лучший друг». Сравнительная степень (-ее, лучше, больше), краткие прилагательные, окончания прилагательных по всем падежам — в других уроках модуля; здесь не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Лондон → Ташкент, учительница), Реза 34 (Тегеран → Ташкент, переводчик), Мария 23 (Ташкент, студентка-экономист), Анна 15 (Ташкент); продавец безымянный. Метро — только в Ташкенте.
// Колорит: рынок, дыни, магазин одежды и вещей [А, uzbekistan-obshchee.md, раздел «Рынок»: с продавцом здороваются, продавец даёт попробовать]; без цен, скидок и названий магазинов.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. На ры'нке",
  "l": [
   ["Ноди'ра: ","Здра'вствуйте! Кака'я ды'ня са'мая вку'сная?","Assalomu alaykum! Qaysi qovun eng mazali?","Hello! Which melon is the tastiest?"],
   ["Продаве'ц: ","Вот э'та. Э'то са'мая све'жая ды'ня на ры'нке.","Mana bu. Bu bozordagi eng yangi qovun.","This one. It is the freshest melon at the market."],
   ["Ноди'ра: ","А кака'я са'мая больша'я?","Eng kattasi qaysi?","And which one is the biggest?"],
   ["Продаве'ц: ","Вот э'та. Она' о'чень тяжёлая.","Mana bu. U juda ogʻir.","This one. It is very heavy."],
   ["Ноди'ра: ","Да'йте, пожа'луйста, са'мую большу'ю ды'ню.","Iltimos, eng katta qovunni bering.","Please give me the biggest melon."],
   ["Продаве'ц: ","Пожа'луйста! Вот ва'ша ды'ня.","Marhamat! Mana qovuningiz.","Here you are! Here is your melon."],
   ["Ноди'ра: ","Спаси'бо! До свида'ния!","Rahmat! Xayr!","Thank you! Goodbye!"]
  ]
 },
 {
  "t": "Диало'г 2. Но'вый телефо'н",
  "l": [
   ["Мари'я: ","Кейт, смотри'! У меня' но'вый телефо'н.","Keyt, qara! Mening yangi telefonim bor.","Kate, look! I have a new phone."],
   ["Кейт: ","Краси'вый! У меня' тако'й же телефо'н, как у тебя'.","Chiroyli ekan! Mening telefonim seniki bilan bir xil.","Beautiful! I have the same phone as you."],
   ["Мари'я: ","Да? Он о'чень лёгкий.","Shundaymi? U juda yengil.","Really? It is very light."],
   ["Кейт: ","А э'то твоя' но'вая су'мка?","Bu esa sening yangi sumkangmi?","And is this your new bag?"],
   ["Мари'я: ","Да. Я вы'брала са'мую ма'ленькую су'мку.","Ha. Men eng kichkina sumkani tanladim.","Yes. I chose the smallest bag."],
   ["Кейт: ","Мне нра'вится! Я хочу' таку'ю же су'мку, как у тебя'.","Menga yoqdi! Menga ham seniki kabi sumka kerak.","I like it! I want the same bag as yours."],
   ["Мари'я: ","Пойдём в магази'н вме'сте!","Doʻkonga birga boraylik!","Let us go to the shop together!"]
  ]
 },
 {
  "t": "Диало'г 3. Рюкза'к",
  "l": [
   ["Алише'р: ","Ноди'ра, я хочу' но'вый рюкза'к.","Nodira, menga yangi ryukzak kerak.","Nodira, I want a new backpack."],
   ["Ноди'ра: ","Како'й ты хо'чешь?","Qaysi birini xohlaysan?","Which one do you want?"],
   ["Алише'р: ","Тако'й же, как у Ахма'да. Он лёгкий и краси'вый.","Ahmadnikidek. U yengil va chiroyli.","The same as Ahmad's. It is light and beautiful."],
   ["Ноди'ра: ","Хорошо'. Тяжёлый рюкза'к тебе' не ну'жен.","Yaxshi. Ogʻir ryukzak senga kerak emas.","Good. You do not need a heavy backpack."],
   ["Ноди'ра: ","Дава'й посмо'трим са'мые лёгкие рюкзаки' в магази'не.","Doʻkondagi eng yengil ryukzaklarni koʻraylik.","Let us look at the lightest backpacks in the shop."],
   ["Алише'р: ","Спаси'бо, Ноди'ра!","Rahmat, Nodira!","Thank you, Nodira!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Са'мый, са'мая, са'мое, са'мые — eng …",
  "l": [
   ["Э'то са'мый большо'й магази'н. Э'то са'мая вку'сная ды'ня. Э'то са'мое краси'вое кафе'. Э'то са'мые дороги'е часы'.","Bu eng katta doʻkon. Bu eng mazali qovun. Bu eng chiroyli kafe. Bu eng qimmat soat.","This is the biggest shop. This is the tastiest melon. This is the most beautiful café. This is the most expensive watch."],
   ["Ташке'нт — са'мый большо'й го'род в Узбекиста'не. Э'то са'мая дли'нная у'лица в го'роде. Э'то са'мый ста'рый мост.","Toshkent — Oʻzbekistondagi eng katta shahar. Bu shahardagi eng uzun koʻcha. Bu eng eski koʻprik.","Tashkent is the biggest city in Uzbekistan. This is the longest street in the city. This is the oldest bridge."]
  ]
 },
 {
  "t": "Тако'й же, така'я же, тако'е же, таки'е же — как у …",
  "l": [
   ["У меня' тако'й же телефо'н, как у тебя'. У Ноди'ры така'я же су'мка, как у А'нны.","Mening telefonim seniki bilan bir xil. Nodiraning sumkasi Anniki bilan bir xil.","I have the same phone as you. Nodira has the same bag as Anna."],
   ["У Кейт таки'е же часы', как у Ре'зы. В Самарка'нде есть тако'е же кафе', как в Ташке'нте.","Keytning soati Rezaniki bilan bir xil. Samarqandda ham Toshkentdagidek kafe bor.","Kate has the same watch as Reza. In Samarkand there is the same café as in Tashkent."]
  ]
 },
 {
  "t": "Я люблю' са'мую вку'сную ды'ню; мой лу'чший друг",
  "l": [
   ["Я люблю' са'мую вку'сную ды'ню. Ноди'ра вы'брала са'мое краси'вое пла'тье. Алише'р хо'чет са'мый лёгкий рюкза'к.","Men eng mazali qovunni yaxshi koʻraman. Nodira eng chiroyli koʻylakni tanladi. Alisher eng yengil ryukzakni xohlaydi.","I like the tastiest melon. Nodira chose the most beautiful dress. Alisher wants the lightest backpack."],
   ["Кейт хо'чет таку'ю же су'мку, как у Мари'и. Ахма'д — мой лу'чший друг. Ноди'ра — моя' лу'чшая подру'га.","Keytga Mariyanikidek sumka kerak. Ahmad — mening eng yaqin doʻstim. Nodira — mening eng yaqin dugonam.","Kate wants the same bag as Maria. Ahmad is my best friend. Nodira is my best friend (a girl)."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «На ры'нке»",
 "s": [
  "Меня' зову'т Ноди'ра. Вчера' мы с Ахма'дом бы'ли на ры'нке.",
  "Ахма'д — мой лу'чший друг.",
  "Мы вы'брали са'мую большу'ю ды'ню. Она' о'чень тяжёлая.",
  "Продаве'ц сказа'л: «Э'то са'мая све'жая ды'ня на ры'нке».",
  "У Ахма'да но'вый рюкза'к. У меня' тако'й же рюкза'к, как у него'.",
  "До'ма мы пи'ли горя'чий чай.",
  "Э'то был са'мый вку'сный чай!"
 ],
 "u": [
  "Mening ismim Nodira. Kecha Ahmad bilan bozorda edik.",
  "Ahmad — mening eng yaqin doʻstim.",
  "Biz eng katta qovunni tanladik. U juda ogʻir.",
  "Sotuvchi dedi: «Bu bozordagi eng yangi qovun».",
  "Ahmadning yangi ryukzagi bor. Mening ryukzagim uniki bilan bir xil.",
  "Uyda biz issiq choy ichdik.",
  "Bu eng mazali choy edi!"
 ],
 "e": [
  "My name is Nodira. Yesterday Ahmad and I were at the market.",
  "Ahmad is my best friend.",
  "We chose the biggest melon. It is very heavy.",
  "The seller said: «This is the freshest melon at the market».",
  "Ahmad has a new backpack. I have the same backpack as he has.",
  "At home we drank hot tea.",
  "It was the tastiest tea!"
 ]
};
LESSON.models=[
 {
  "ru": "Са'мый, са'мая, са'мое, са'мые: са'мый большо'й дом, са'мая вку'сная ды'ня, са'мое краси'вое кафе', са'мые дороги'е часы'. Э'то са'мый большо'й магази'н в го'роде.",
  "uz": "Са'мый, са'мая, са'мое, са'мые: са'мый большо'й дом, са'мая вку'сная ды'ня, са'мое краси'вое кафе', са'мые дороги'е часы'. Bu shahardagi eng katta doʻkon.",
  "en": "Са'мый, са'мая, са'мое, са'мые: са'мый большо'й дом, са'мая вку'сная ды'ня, са'мое краси'вое кафе', са'мые дороги'е часы'. This is the biggest shop in the city."
 },
 {
  "ru": "Тако'й же, така'я же, тако'е же, таки'е же: У меня' тако'й же телефо'н, как у тебя'. У Ноди'ры така'я же су'мка, как у А'нны. У Кейт таки'е же часы', как у Ре'зы.",
  "uz": "Тако'й же, така'я же, тако'е же, таки'е же: Mening telefonim seniki bilan bir xil. Nodiraning sumkasi Anniki bilan bir xil. Keytning soati Rezaniki bilan bir xil.",
  "en": "Тако'й же, така'я же, тако'е же, таки'е же: I have the same phone as you. Nodira has the same bag as Anna. Kate has the same watch as Reza."
 },
 {
  "ru": "Я люблю' са'мую вку'сную ды'ню. Ноди'ра вы'брала са'мое краси'вое пла'тье. Кейт хо'чет таку'ю же су'мку, как у Мари'и. Ахма'д — мой лу'чший друг.",
  "uz": "Men eng mazali qovunni yaxshi koʻraman. Nodira eng chiroyli koʻylakni tanladi. Keytga Mariyanikidek sumka kerak. Ahmad — mening eng yaqin doʻstim.",
  "en": "I like the tastiest melon. Nodira chose the most beautiful dress. Kate wants the same bag as Maria. Ahmad is my best friend."
 }
];

// Данные урока A2-8.1 «В саду, в лесу: -у / -ю» (модуль A2-8 «Где и как?»): диалоги, ситуации, текст «Воскресенье», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-7.5 и слова этого урока. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Здесь только «где?» с закрытым списком слов на ударное -у (-ю): в саду, в лесу, в шкафу, на полу, на мосту, в углу, на берегу, в аэропорту, в порту, в году, на краю. «О ком / о чём», положение (стоит, лежит), мн. ч. и прилагательные — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (брат, школьник, футбол), Ахмад 22 (Самарканд, любит путешествовать), Реза 34 (Тегеран → Ташкент, фотографирует мосты), Кейт 24 (Лондон → Ташкент), Анна 15, Данил 6 (рисует), Сергей 46 (отец Анны, дача); дедушка и бабушка Нодиры и Алишера — безымянные (дедушка 80, раньше садовод, любит сад; бабушка любит двор и цветы), прохожий — безымянный.
// Колорит: двор и сад у дедушки и бабушки, чай в саду [А, geroi.md: Абдулла, Хадича; uzbekistan-obshchee.md §9]; обращение «Nodira opa» [Б].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. До'ма",
  "l": [
   ["Ноди'ра: ","Алише'р, где де'душка?","Alisher, bobom qayerda?","Alisher, where is grandfather?"],
   ["Алише'р: ","Он в саду'. А ба'бушка во дворе'.","U bogʻda. Buvim esa hovlida.","He is in the garden. And grandmother is in the yard."],
   ["Ноди'ра: ","А где твой мяч?","Toʻping qayerda?","And where is your ball?"],
   ["Алише'р: ","Мяч в углу'.","Toʻp burchakda.","The ball is in the corner."],
   ["Ноди'ра: ","А кроссо'вки?","Krossovkalaring-chi?","And your sneakers?"],
   ["Алише'р: ","Кроссо'вки на полу'.","Krossovkalar polda.","The sneakers are on the floor."],
   ["Ноди'ра: ","Нет, они' в шкафу'. Вот они'!","Yoʻq, ular shkafda. Mana ular!","No, they are in the wardrobe. Here they are!"]
  ]
 },
 {
  "t": "Диало'г 2. В аэропорту'",
  "l": [
   ["Ноди'ра: ","Алло', Ахма'д! Где ты?","Allo, Ahmad! Qayerdasan?","Hello, Ahmad! Where are you?"],
   ["Ахма'д: ","Я в аэропорту'. Жду самолёт.","Men aeroportdaman. Samolyotni kutyapman.","I am at the airport. I am waiting for the plane."],
   ["Ноди'ра: ","А где твой чемода'н?","Chamadoning qayerda?","And where is your suitcase?"],
   ["Ахма'д: ","Чемода'н на полу', а биле'т в су'мке.","Chamadon polda, chipta esa sumkada.","The suitcase is on the floor, and the ticket is in the bag."],
   ["Ноди'ра: ","Хорошо'! Пока', Ахма'д!","Yaxshi! Xayr, Ahmad!","Good! Bye, Ahmad!"]
  ]
 },
 {
  "t": "Диало'г 3. На мосту'",
  "l": [
   ["Прохо'жий: ","Здра'вствуйте! Что вы де'лаете на мосту'?","Assalomu alaykum! Koʻprikda nima qilyapsiz?","Hello! What are you doing on the bridge?"],
   ["Ре'за: ","Здра'вствуйте! Я фотографи'рую.","Assalomu alaykum! Men suratga olyapman.","Hello! I am taking photos."],
   ["Прохо'жий: ","Краси'во! А где ещё вы фотографи'руете?","Chiroyli! Yana qayerda suratga olasiz?","Beautiful! And where else do you take photos?"],
   ["Ре'за: ","В лесу', на берегу', в саду'.","Oʻrmonda, qirgʻoqda, bogʻda.","In the forest, on the shore, in the garden."],
   ["Прохо'жий: ","Хорошо'! До свида'ния!","Yaxshi! Xayr!","Good! Goodbye!"],
   ["Ре'за: ","До свида'ния!","Xayr!","Goodbye!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Где? В саду', в лесу'",
  "l": [
   ["Де'душка в саду'. Ко'шка в саду'. Ноди'ра и Алише'р в саду'. Я отдыха'ю в саду'.","Bobo bogʻda. Mushuk bogʻda. Nodira va Alisher bogʻda. Men bogʻda dam olaman.","Grandfather is in the garden. The cat is in the garden. Nodira and Alisher are in the garden. I am resting in the garden."],
   ["Мы гуля'ем в лесу'. А'нна гуля'ет в лесу'. В лесу' ти'хо. Я собира'ю грибы' в лесу'.","Biz oʻrmonda sayr qilamiz. Anna oʻrmonda sayr qiladi. Oʻrmonda tinch. Men oʻrmonda qoʻziqorin yigʻaman.","We walk in the forest. Anna walks in the forest. It is quiet in the forest. I pick mushrooms in the forest."]
  ]
 },
 {
  "t": "Где? В шкафу', на полу', в углу'",
  "l": [
   ["Ку'ртка в шкафу'. Пла'тье в шкафу'. Тетра'дь в шкафу'. Дани'л рису'ет на полу'.","Kurtka shkafda. Koʻylak shkafda. Daftar shkafda. Danil polda rasm chizadi.","The jacket is in the wardrobe. The dress is in the wardrobe. The notebook is in the wardrobe. Danil draws on the floor."],
   ["Кре'сло в углу'. Ла'мпа в углу'. Чемода'н в углу'. Мяч на полу'.","Kreslo burchakda. Chiroq burchakda. Chamadon burchakda. Toʻp polda.","The armchair is in the corner. The lamp is in the corner. The suitcase is in the corner. The ball is on the floor."]
  ]
 },
 {
  "t": "Где? На мосту', на берегу', в аэропорту'",
  "l": [
   ["Ре'за на мосту'. Ре'за фотографи'рует на мосту'. Маши'на на мосту'. Мы на берегу'.","Reza koʻprikda. Reza koʻprikda suratga oladi. Mashina koʻprikda. Biz qirgʻoqda.","Reza is on the bridge. Reza takes photos on the bridge. The car is on the bridge. We are on the shore."],
   ["Ахма'д в аэропорту'. Кейт в аэропорту'. Ло'дка в порту'. В э'том году' Кейт живёт в Ташке'нте.","Ahmad aeroportda. Keyt aeroportda. Qayiq portda. Bu yil Keyt Toshkentda yashaydi.","Ahmad is at the airport. Kate is at the airport. The boat is in the port. This year Kate lives in Tashkent."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Воскресе'нье»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня воскресе'нье.",
  "Мы с Алише'ром в гостя'х у ба'бушки и де'душки.",
  "Де'душка в саду', а ба'бушка во дворе'.",
  "Де'душка ра'ньше рабо'тал садово'дом. Он лю'бит сад.",
  "В саду' расту'т цветы' и дере'вья. Там о'чень краси'во.",
  "В э'том году' де'душке 80 лет.",
  "Ве'чером мы пьём чай в саду'."
 ],
 "u": [
  "Mening ismim Nodira. Bugun yakshanba.",
  "Biz Alisher bilan buvim va bobomnikidamiz.",
  "Bobom bogʻda, buvim esa hovlida.",
  "Bobom ilgari bogʻbon boʻlib ishlagan. U bogʻni yaxshi koʻradi.",
  "Bogʻda gullar va daraxtlar oʻsadi. U yerda juda chiroyli.",
  "Bu yil bobomga 80 yosh.",
  "Kechqurun biz bogʻda choy ichamiz."
 ],
 "e": [
  "My name is Nodira. Today is Sunday.",
  "Alisher and I are visiting grandmother and grandfather.",
  "Grandfather is in the garden, and grandmother is in the yard.",
  "Grandfather used to work as a gardener. He loves the garden.",
  "Flowers and trees grow in the garden. It is very beautiful there.",
  "This year grandfather is 80 years old.",
  "In the evening we drink tea in the garden."
 ]
};
LESSON.models=[
 {
  "ru": "Сад — в саду': Де'душка в саду'. Лес — в лесу': Мы гуля'ем в лесу'. У'гол — в углу': Ла'мпа в углу'.",
  "uz": "Bogʻ — bogʻda: Bobo bogʻda. Oʻrmon — oʻrmonda: Biz oʻrmonda sayr qilamiz. Burchak — burchakda: Chiroq burchakda.",
  "en": "A garden — in the garden: Grandfather is in the garden. A forest — in the forest: We walk in the forest. A corner — in the corner: The lamp is in the corner."
 },
 {
  "ru": "Мост — на мосту': Ре'за на мосту'. Пол — на полу': Мяч на полу'. Бе'рег — на берегу': Мы на берегу'.",
  "uz": "Koʻprik — koʻprikda: Reza koʻprikda. Pol — polda: Toʻp polda. Qirgʻoq — qirgʻoqda: Biz qirgʻoqda.",
  "en": "A bridge — on the bridge: Reza is on the bridge. A floor — on the floor: The ball is on the floor. A shore — on the shore: We are on the shore."
 },
 {
  "ru": "Аэропо'рт — в аэропорту': Ахма'д в аэропорту'. Шкаф — в шкафу': Ку'ртка в шкафу'. Год — в году': В э'том году' Кейт живёт в Ташке'нте.",
  "uz": "Aeroport — aeroportda: Ahmad aeroportda. Shkaf — shkafda: Kurtka shkafda. Yil — yilda: Bu yil Keyt Toshkentda yashaydi.",
  "en": "An airport — at the airport: Ahmad is at the airport. A wardrobe — in the wardrobe: The jacket is in the wardrobe. A year — in the year: This year Kate lives in Tashkent."
 }
];

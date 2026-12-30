// Данные урока A2-8.3 «Что где стоит, лежит, висит?» (модуль A2-8 «Где и как?»): диалоги, ситуации, текст «Комната Анны», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф → U+0301 при показе). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-7.5 и слова этого урока. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Здесь: «где?» после стоит / лежит / висит (в, на + предложный: -е, -и, -у) и «куда?» после ставлю / кладу / вешаю (в, на + винительный); просьбы поставь, положи, повесь — готовые формы. Мн. ч. предложного и прилагательные в предложном, «о ком / о чём» — НЕ здесь (другие уроки модуля). «Положу», «поставлю», «на стену» не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд), Алишер 12 (Самарканд, брат Нодиры), Анна 15 (Ташкент, школьница, рисует), Кейт 24 и Мария 23 (Ташкент, подруги-ровесницы; Кейт любит фотографию). Безымянных людей нет.
// Колорит: обувь у порога, у двери [А, uzbek.md §12 п.4]; «Marhamat!» и чай гостю [А, uzbek.md §12 п.1]; обращение к старшей сестре «opa» [Б, uzbek.md §6]; Кейт любит фотографию [geroi.md].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. До'ма",
  "l": [
   ["Алише'р: ","Ноди'ра, где мой телефо'н?","Nodira opa, telefonim qayerda?","Nodira, where is my phone?"],
   ["Ноди'ра: ","Твой телефо'н лежи'т на дива'не.","Telefoning divanda yotibdi.","Your phone is lying on the sofa."],
   ["Алише'р: ","А где мой мяч?","Toʻpim qayerda?","And where is my ball?"],
   ["Ноди'ра: ","Мяч лежи'т на полу'. А о'бувь стои'т у две'ри.","Toʻp polda yotibdi. Poyabzal esa eshik oldida turibdi.","The ball is lying on the floor. And the shoes are standing by the door."],
   ["Алише'р: ","Спаси'бо!","Rahmat!","Thank you!"],
   ["Ноди'ра: ","Пожа'луйста!","Marhamat!","You are welcome!"]
  ]
 },
 {
  "t": "Диало'г 2. В кварти'ре",
  "l": [
   ["Ноди'ра: ","Ахма'д, куда' поста'вить ва'зу?","Ahmad, vazani qayerga qoʻyay?","Ahmad, where shall I put the vase?"],
   ["Ахма'д: ","Поста'вь ва'зу на стол.","Vazani stolga qoʻy.","Put the vase on the table."],
   ["Ноди'ра: ","А куда' положи'ть журна'лы?","Jurnallarni-chi, qayerga qoʻyay?","And where shall I put the magazines?"],
   ["Ахма'д: ","Положи' журна'лы на по'лку.","Jurnallarni tokchaga qoʻy.","Put the magazines on the shelf."],
   ["Ноди'ра: ","Хорошо'! Ва'за стои'т на столе', а журна'лы лежа'т на по'лке.","Yaxshi! Vaza stolda turibdi, jurnallar esa tokchada yotibdi.","Good! The vase stands on the table, and the magazines lie on the shelf."],
   ["Ахма'д: ","Спаси'бо, Ноди'ра! Вот чай. Пожа'луйста!","Rahmat, Nodira! Mana choy. Marhamat!","Thank you, Nodira! Here is some tea. Please!"]
  ]
 },
 {
  "t": "Диало'г 3. У Кейт",
  "l": [
   ["Мари'я: ","Кейт, кака'я краси'вая ко'мната!","Keyt, qanday goʻzal xona!","Kate, what a beautiful room!"],
   ["Кейт: ","Спаси'бо, Мари'я! Фо'то вися'т на стене'.","Rahmat, Mariya! Suratlar devorda osilib turibdi.","Thank you, Maria! The photos are hanging on the wall."],
   ["Мари'я: ","А где стои'т твоя' ла'мпа?","Lampang qayerda turibdi?","And where does your lamp stand?"],
   ["Кейт: ","Ла'мпа стои'т в углу'. Положи' су'мку на дива'н.","Lampa burchakda turibdi. Sumkani divanga qoʻy.","The lamp stands in the corner. Put your bag on the sofa."],
   ["Мари'я: ","Хорошо'! Куда' поста'вить цветы'?","Yaxshi! Gullarni qayerga qoʻyay?","OK! Where shall I put the flowers?"],
   ["Кейт: ","Поста'вь цветы' в ва'зу. Вот ва'за.","Gullarni vazaga qoʻy. Mana vaza.","Put the flowers in the vase. Here is the vase."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Что стои'т? Что лежи'т?",
  "l": [
   ["Ва'за стои'т на столе'. Ла'мпа стои'т в углу'. О'бувь стои'т у две'ри.","Vaza stolda turibdi. Lampa burchakda turibdi. Poyabzal eshik oldida turibdi.","The vase stands on the table. The lamp stands in the corner. The shoes stand by the door."],
   ["Журна'л лежи'т на по'лке. Мяч лежи'т на полу'. Ключи' лежа'т в су'мке.","Jurnal tokchada yotibdi. Toʻp polda yotibdi. Kalitlar sumkada yotibdi.","The magazine lies on the shelf. The ball lies on the floor. The keys lie in the bag."]
  ]
 },
 {
  "t": "Что виси'т? Что лежи'т?",
  "l": [
   ["Карти'на виси'т на стене'. Часы' вися'т на стене'. Ку'ртка виси'т в шкафу'.","Rasm devorda osilib turibdi. Soat devorda osilib turibdi. Kurtka shkafda osilib turibdi.","The picture hangs on the wall. The clock hangs on the wall. The jacket hangs in the wardrobe."],
   ["Телефо'н лежи'т на дива'не. Су'мка лежи'т на сту'ле. Тетра'дь лежи'т на крова'ти.","Telefon divanda yotibdi. Sumka stulda yotibdi. Daftar karavotda yotibdi.","The phone lies on the sofa. The bag lies on the chair. The notebook lies on the bed."]
  ]
 },
 {
  "t": "Куда'? Ста'влю, кладу', ве'шаю",
  "l": [
   ["Я ста'влю ва'зу на стол. Ноди'ра ста'вит цветы' в ва'зу. Ахма'д ста'вит ла'мпу в у'гол.","Men vazani stolga qoʻyaman. Nodira gullarni vazaga qoʻyadi. Ahmad lampani burchakka qoʻyadi.","I put the vase on the table. Nodira puts the flowers in the vase. Ahmad puts the lamp in the corner."],
   ["Я кладу' кни'гу на стол. Кни'га лежи'т на столе'. Я ве'шаю ку'ртку в шкаф. Ку'ртка виси'т в шкафу'.","Men kitobni stolga qoʻyaman. Kitob stolda yotibdi. Men kurtkani shkafga osaman. Kurtka shkafda osilib turibdi.","I put the book on the table. The book lies on the table. I hang the jacket in the wardrobe. The jacket hangs in the wardrobe."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Ко'мната А'нны»",
 "s": [
  "Меня' зову'т А'нна. Я шко'льница. Э'то моя' ко'мната.",
  "Стол стои'т у окна'.",
  "Ла'мпа стои'т на столе'.",
  "Тетра'дь и ру'чка лежа'т на столе'.",
  "Карти'на виси'т на стене'.",
  "Ку'ртка виси'т в шкафу', а о'бувь стои'т у две'ри.",
  "Ве'чером я кладу' тетра'дь в су'мку.",
  "Су'мка лежи'т на сту'ле."
 ],
 "u": [
  "Mening ismim Anna. Men maktab oʻquvchisiman. Bu mening xonam.",
  "Stol deraza yonida turibdi.",
  "Lampa stolda turibdi.",
  "Daftar va ruchka stolda yotibdi.",
  "Rasm devorda osilib turibdi.",
  "Kurtka shkafda osilib turibdi, poyabzal esa eshik oldida turibdi.",
  "Kechqurun men daftarni sumkaga solaman.",
  "Sumka stulda yotibdi."
 ],
 "e": [
  "My name is Anna. I am a schoolgirl. This is my room.",
  "The table stands by the window.",
  "The lamp stands on the table.",
  "The notebook and the pen lie on the table.",
  "The picture hangs on the wall.",
  "The jacket hangs in the wardrobe, and the shoes stand by the door.",
  "In the evening I put the notebook into the bag.",
  "The bag lies on the chair."
 ]
};
LESSON.models=[
 {
  "ru": "Ва'за — стои'т: Ва'за стои'т на столе'. Я ста'влю ва'зу на стол.",
  "uz": "Vaza — turibdi: Vaza stolda turibdi. Men vazani stolga qoʻyaman.",
  "en": "A vase — stands: The vase stands on the table. I put the vase on the table."
 },
 {
  "ru": "Кни'га — лежи'т: Кни'га лежи'т на столе'. Я кладу' кни'гу на стол.",
  "uz": "Kitob — yotibdi: Kitob stolda yotibdi. Men kitobni stolga qoʻyaman.",
  "en": "A book — lies: The book lies on the table. I put the book on the table."
 },
 {
  "ru": "Ку'ртка — виси'т: Ку'ртка виси'т в шкафу'. Я ве'шаю ку'ртку в шкаф.",
  "uz": "Kurtka — osilib turibdi: Kurtka shkafda osilib turibdi. Men kurtkani shkafga osaman.",
  "en": "A jacket — hangs: The jacket hangs in the wardrobe. I hang the jacket in the wardrobe."
 }
];

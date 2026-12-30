// Данные урока A2-10.1 «Какой? Какая? Какое? Какие?» (модуль A2-10 «Какой? Лучше?»): диалоги, ситуации, текст «В магазине», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-9.7 и слова этого урока. Единая формула модуля (дословно в теории): «Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.»
// Здесь только окончания прилагательных по падежам (таблица «новый» + списки «синий», «большой»); краткие формы, сравнение и превосходная — в других уроках модуля. Винительный одушевлённых — готовая модель «Я вижу нового друга».
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница), Мария 23 (Ташкент, студентка); продавец безымянный (на «вы»). Деталей вне базы нет.
// Колорит: магазин одежды, подарок маме, новая квартира подруги [А: семья, Самарканд, студенты; обычная городская сцена].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. В магази'не",
  "l": [
   ["Продаве'ц: ","Здра'вствуйте! Что вы хоти'те?","Assalomu alaykum! Nima xohlaysiz?","Hello! What do you want?"],
   ["Ноди'ра: ","Здра'вствуйте! Мне нужна' ку'ртка.","Assalomu alaykum! Menga kurtka kerak.","Hello! I need a jacket."],
   ["Продаве'ц: ","У нас есть си'няя ку'ртка и се'рая ку'ртка.","Bizda koʻk kurtka va kulrang kurtka bor.","We have a dark blue jacket and a grey jacket."],
   ["Ноди'ра: ","Мо'жно приме'рить си'нюю ку'ртку?","Koʻk kurtkani kiyib koʻrsam boʻladimi?","May I try on the dark blue jacket?"],
   ["Продаве'ц: ","Да, пожа'луйста.","Ha, marhamat.","Yes, please."],
   ["Ноди'ра: ","Она' больша'я. Да'йте, пожа'луйста, ма'ленькую ку'ртку.","U katta ekan. Marhamat, kichik kurtka bering.","It is big. Give me a small jacket, please."],
   ["Продаве'ц: ","Вот ма'ленькая се'рая ку'ртка.","Mana kichik kulrang kurtka.","Here is a small grey jacket."],
   ["Ноди'ра: ","Спаси'бо! Се'рая ку'ртка мне нра'вится. Она' лёгкая и тёплая.","Rahmat! Kulrang kurtka menga yoqadi. U yengil va iliq.","Thank you! I like the grey jacket. It is light and warm."]
  ]
 },
 {
  "t": "Диало'г 2. Пода'рок",
  "l": [
   ["Алише'р: ","Мне ну'жен пода'рок для ма'мы. Что купи'ть?","Onam uchun menga sovgʻa kerak. Nima sotib olish kerak?","I need a present for Mum. What should I buy?"],
   ["Ноди'ра: ","Дава'й посмо'трим в но'вом магази'не.","Qani, yangi doʻkonda koʻraylik.","Let us look in the new shop."],
   ["Алише'р: ","Смотри'! Голубо'й шарф! Он мне нра'вится.","Qara! Moviy sharf! U menga yoqadi.","Look! A light blue scarf! I like it."],
   ["Ноди'ра: ","А вот ро'зовый шарф. Он то'же краси'вый.","Mana pushti sharf. U ham chiroyli.","And here is a pink scarf. It is beautiful too."],
   ["Алише'р: ","Нет, я хочу' голубо'й шарф.","Yoʻq, men moviy sharf xohlayman.","No, I want the light blue scarf."],
   ["Ноди'ра: ","Хорошо'. Он о'чень краси'вый.","Yaxshi. U juda chiroyli.","Good. It is very beautiful."]
  ]
 },
 {
  "t": "Диало'г 3. Но'вая кварти'ра",
  "l": [
   ["Ахма'д: ","Ноди'ра, где ты была' вчера'?","Nodira, kecha qayerda eding?","Nodira, where were you yesterday?"],
   ["Ноди'ра: ","Я была' у подру'ги. Она' живёт в но'вой кварти'ре.","Men dugonamnikida edim. U yangi kvartirada yashaydi.","I was at a friend's. She lives in a new flat."],
   ["Ахма'д: ","Кака'я кварти'ра?","Qanday kvartira?","What kind of flat?"],
   ["Ноди'ра: ","Больша'я и све'тлая. В большо'й ко'мнате виси'т краси'вая карти'на.","Katta va yorugʻ. Katta xonada chiroyli rasm osilib turibdi.","Big and light. In the big room a beautiful picture hangs."],
   ["Ахма'д: ","А кака'я у тебя' подру'га?","Dugonang qanday?","And what kind of friend is she?"],
   ["Ноди'ра: ","До'брая и у'мная. Мы говори'ли о но'вой рабо'те.","Mehribon va aqlli. Biz yangi ish haqida gaplashdik.","Kind and clever. We talked about a new job."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Како'й? — но'вый, но'вая, но'вое, но'вые",
  "l": [
   ["Э'то но'вый магази'н. Э'то но'вая ку'ртка. Э'то но'вое кафе'. Э'то но'вые брю'ки.","Bu yangi doʻkon. Bu yangi kurtka. Bu yangi kafe. Bu yangi shim.","This is a new shop. This is a new jacket. This is a new cafe. These are new trousers."],
   ["Э'то се'рый костю'м. Э'то ро'зовая ю'бка. Э'то голубо'е пла'тье. Э'то чёрные ша'пки.","Bu kulrang kostyum. Bu pushti yubka. Bu moviy koʻylak. Bu qora shapkalar.","This is a grey suit. This is a pink skirt. This is a light blue dress. These are black hats."]
  ]
 },
 {
  "t": "Кого'? Что? У кого'? Нет чего'?",
  "l": [
   ["Мы идём в большо'й магази'н. Ноди'ра хо'чет си'нюю ку'ртку. Я ви'жу но'вого дру'га.","Biz katta doʻkonga ketyapmiz. Nodira koʻk kurtka xohlaydi. Men yangi doʻstimni koʻryapman.","We are going to a big shop. Nodira wants a dark blue jacket. I see a new friend."],
   ["В магази'не нет краси'вой ку'ртки. У но'вого дру'га есть сестра'. Ноди'ра пришла' из большо'го магази'на.","Doʻkonda chiroyli kurtka yoʻq. Yangi doʻstning singlisi bor. Nodira katta doʻkondan keldi.","There is no beautiful jacket in the shop. The new friend has a sister. Nodira came from the big shop."]
  ]
 },
 {
  "t": "Кому'? С кем? Где? О ком?",
  "l": [
   ["Алише'р звони'т но'вому дру'гу. Ноди'ра гуля'ет с но'вой подру'гой.","Alisher yangi doʻstiga qoʻngʻiroq qiladi. Nodira yangi dugonasi bilan sayr qiladi.","Alisher calls a new friend. Nodira goes for a walk with a new friend."],
   ["Мы живём в большо'й кварти'ре. Мы говори'м о но'вом магази'не.","Biz katta kvartirada yashaymiz. Biz yangi doʻkon haqida gaplashamiz.","We live in a big flat. We talk about the new shop."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «В магази'не»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня я в большо'м магази'не с Алише'ром.",
  "У Алише'ра нет тёплой ку'ртки.",
  "Продаве'ц пока'зывает се'рую и си'нюю ку'ртки.",
  "Алише'р хо'чет приме'рить си'нюю ку'ртку.",
  "Она' больша'я, а се'рая ку'ртка ма'ленькая.",
  "Мы покупа'ем се'рую ку'ртку: она' лёгкая и тёплая.",
  "Тепе'рь у Алише'ра есть но'вая ку'ртка."
 ],
 "u": [
  "Mening ismim Nodira. Bugun men Alisher bilan katta doʻkondaman.",
  "Alisherning iliq kurtkasi yoʻq.",
  "Sotuvchi kulrang va koʻk kurtkalarni koʻrsatyapti.",
  "Alisher koʻk kurtkani kiyib koʻrmoqchi.",
  "U katta, kulrang kurtka esa kichik.",
  "Biz kulrang kurtkani sotib olyapmiz: u yengil va iliq.",
  "Endi Alisherning yangi kurtkasi bor."
 ],
 "e": [
  "My name is Nodira. Today I am in a big shop with Alisher.",
  "Alisher has no warm jacket.",
  "The shop assistant shows a grey and a dark blue jacket.",
  "Alisher wants to try on the dark blue jacket.",
  "It is big, but the grey jacket is small.",
  "We are buying the grey jacket: it is light and warm.",
  "Now Alisher has a new jacket."
 ]
};
LESSON.models=[
 {
  "ru": "Кто? Что? Како'й? Кака'я? Како'е? Каки'е? — но'вый магази'н, но'вая ку'ртка, но'вое кафе', но'вые брю'ки. Я ви'жу но'вый магази'н, но'вую ку'ртку, но'вого дру'га.",
  "uz": "Кто? Что? Како'й? Кака'я? Како'е? Каки'е? — но'вый магази'н, но'вая ку'ртка, но'вое кафе', но'вые брю'ки. Я ви'жу но'вый магази'н, но'вую ку'ртку, но'вого дру'га. Men yangi doʻkonni, yangi kurtkani, yangi doʻstimni koʻryapman.",
  "en": "Кто? Что? Како'й? Кака'я? Како'е? Каки'е? — но'вый магази'н, но'вая ку'ртка, но'вое кафе', но'вые брю'ки. Я ви'жу но'вый магази'н, но'вую ку'ртку, но'вого дру'га. I see a new shop, a new jacket, a new friend."
 },
 {
  "ru": "У кого'? Нет чего'? К кому'? С кем? — у но'вого дру'га, нет но'вой ку'ртки, к но'вому дру'гу, с но'вой подру'гой, с но'вым дру'гом.",
  "uz": "У кого'? Нет чего'? К кому'? С кем? — у но'вого дру'га, нет но'вой ку'ртки, к но'вому дру'гу, с но'вой подру'гой, с но'вым дру'гом. Yangi doʻstning yonida; yangi kurtka yoʻq; yangi doʻstning oldiga; yangi dugona bilan; yangi doʻst bilan.",
  "en": "У кого'? Нет чего'? К кому'? С кем? — у но'вого дру'га, нет но'вой ку'ртки, к но'вому дру'гу, с но'вой подру'гой, с но'вым дру'гом. At a new friend's; there is no new jacket; to a new friend; with a new friend (f.); with a new friend."
 },
 {
  "ru": "Где? О ком? О чём? — в но'вом магази'не, в но'вой кварти'ре, в но'вом кафе', о но'вом дру'ге, о но'вых друзья'х.",
  "uz": "Где? О ком? О чём? — в но'вом магази'не, в но'вой кварти'ре, в но'вом кафе', о но'вом дру'ге, о но'вых друзья'х. Yangi doʻkonda, yangi kvartirada, yangi kafeda; yangi doʻst haqida; yangi doʻstlar haqida.",
  "en": "Где? О ком? О чём? — в но'вом магази'не, в но'вой кварти'ре, в но'вом кафе', о но'вом дру'ге, о но'вых друзья'х. In a new shop, in a new flat, in a new cafe; about a new friend; about new friends."
 }
];

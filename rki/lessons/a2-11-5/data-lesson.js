// Данные урока A2-11.5 «Который» (модуль A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Фотографии Ахмада», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Здесь только «который, которая, которое, которые» в именительном (кто/что делает: «друг, который живёт») и в винительном (что я делаю: «книга, которую я читаю») падеже. Винительный одушевлённого мужского рода («которого») и остальные падежи в уроке не вводятся.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Мария 23 (Ташкент, студентка), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик); продавцов и безымянных людей нет. Деталей вне базы нет.
// Колорит: фотографии друзей, поиск вещей дома, разговор о друге [А: семья, друзья, город; обычная бытовая сцена].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Кто э'то?",
  "l": [
   [
    "Ноди'ра: ",
    "Ахма'д, кто э'то на фотогра'фии?",
    "Ahmad, suratdagi bu kim?",
    "Ahmad, who is this in the photo?"
   ],
   [
    "Ахма'д: ",
    "Э'то Ре'за. Э'то перево'дчик, кото'рый живёт в Ташке'нте.",
    "Bu Reza. U Toshkentda yashaydigan tarjimon.",
    "This is Reza. He is a translator who lives in Tashkent."
   ],
   [
    "Ноди'ра: ",
    "А кто э'та де'вушка?",
    "Bu qiz kim?",
    "And who is this girl?"
   ],
   [
    "Ахма'д: ",
    "Э'то Кейт. Э'то учи'тельница, кото'рая рабо'тает в шко'ле.",
    "Bu Keyt. U maktabda ishlaydigan oʻqituvchi.",
    "This is Kate. She is a teacher who works at a school."
   ],
   [
    "Ноди'ра: ",
    "А э'то кни'га?",
    "Bu esa kitobmi?",
    "And is this a book?"
   ],
   [
    "Ахма'д: ",
    "Да, э'то кни'га, кото'рую я чита'ю. Она' о'чень интере'сная.",
    "Ha, bu men oʻqiyotgan kitob. U juda qiziqarli.",
    "Yes, it is a book that I am reading. It is very interesting."
   ]
  ]
 },
 {
  "t": "Диало'г 2. Что ты и'щешь?",
  "l": [
   [
    "Ноди'ра: ",
    "Алише'р, что ты и'щешь?",
    "Alisher, nima qidiryapsan?",
    "Alisher, what are you looking for?"
   ],
   [
    "Алише'р: ",
    "Я ищу' перча'тки, кото'рые я купи'л вчера'.",
    "Men kecha sotib olgan qoʻlqoplarimni qidiryapman.",
    "I am looking for the gloves that I bought yesterday."
   ],
   [
    "Ноди'ра: ",
    "Каки'е перча'тки? Чёрные?",
    "Qanday qoʻlqop? Qorami?",
    "What gloves? Black ones?"
   ],
   [
    "Алише'р: ",
    "Нет, си'ние. Они' о'чень тёплые.",
    "Yoʻq, koʻk. Ular juda iliq.",
    "No, dark blue. They are very warm."
   ],
   [
    "Ноди'ра: ",
    "Вот они'! Они' лежа'т на дива'не.",
    "Mana ular! Ular divanda yotibdi.",
    "Here they are! They are on the sofa."
   ],
   [
    "Алише'р: ",
    "Спаси'бо! А кни'га, кото'рая лежи'т на столе', твоя'?",
    "Rahmat! Stolda yotgan kitob senikimi?",
    "Thank you! Is the book that is on the table yours?"
   ],
   [
    "Ноди'ра: ",
    "Да, моя'. Э'то кни'га, кото'рую я чита'ю.",
    "Ha, meniki. Bu men oʻqiyotgan kitob.",
    "Yes, it is mine. It is a book that I am reading."
   ]
  ]
 },
 {
  "t": "Диало'г 3. Мой друг",
  "l": [
   [
    "Кейт: ",
    "Ноди'ра, у тебя' есть друг, кото'рый лю'бит путеше'ствовать?",
    "Nodira, sayohat qilishni yaxshi koʻradigan doʻsting bormi?",
    "Nodira, do you have a friend who likes to travel?"
   ],
   [
    "Ноди'ра: ",
    "Да, э'то Ахма'д. Он живёт в до'ме, кото'рый стои'т ря'дом с университе'том.",
    "Ha, bu Ahmad. U universitet yonida turgan uyda yashaydi.",
    "Yes, it is Ahmad. He lives in a house that stands next to the university."
   ],
   [
    "Кейт: ",
    "Интере'сно! А что он лю'бит?",
    "Qiziq! U nimani yaxshi koʻradi?",
    "Interesting! And what does he like?"
   ],
   [
    "Ноди'ра: ",
    "Он лю'бит фотогра'фии, кото'рые расска'зывают о лю'дях.",
    "U odamlar haqida hikoya qiladigan suratlarni yaxshi koʻradi.",
    "He likes photos that tell about people."
   ],
   [
    "Кейт: ",
    "Покажи', пожа'луйста!",
    "Koʻrsat, iltimos!",
    "Show me, please!"
   ],
   [
    "Ноди'ра: ",
    "Вот фотогра'фии, кото'рые он сде'лал в Бухаре'.",
    "Mana u Buxoroda olgan suratlar.",
    "Here are the photos that he took in Bukhara."
   ]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "кото'рый — по ро'ду и числу'",
  "l": [
   [
    "Э'то друг, кото'рый живёт в Ташке'нте. Э'то подру'га, кото'рая живёт в Самарка'нде. Э'то письмо', кото'рое лежи'т на столе'. Э'то друзья', кото'рые рабо'тают в шко'ле.",
    "Bu Toshkentda yashaydigan doʻst. Bu Samarqandda yashaydigan dugona. Bu stolda yotgan xat. Bu maktabda ishlaydigan doʻstlar.",
    "This is a friend who lives in Tashkent. This is a (female) friend who lives in Samarkand. This is a letter that is on the table. These are friends who work at a school."
   ],
   [
    "Э'то дом, кото'рый стои'т о'коло па'рка. Э'то су'мка, кото'рая лежи'т на дива'не. Э'то кафе', кото'рое нахо'дится ря'дом с вокза'лом. Э'то перча'тки, кото'рые лежа'т на столе'.",
    "Bu park yonida turgan uy. Bu divanda yotgan sumka. Bu vokzal yonidagi kafe. Bu stolda yotgan qoʻlqoplar.",
    "This is a house that stands near the park. This is a bag that is on the sofa. This is a cafe that is next to the station. These are gloves that are on the table."
   ]
  ]
 },
 {
  "t": "кото'рый — что я де'лаю?",
  "l": [
   [
    "Э'то кни'га, кото'рую я чита'ю. Э'то письмо', кото'рое я пишу'. Э'то дом, кото'рый я ви'жу. Э'то фи'льмы, кото'рые мы смо'трим.",
    "Bu men oʻqiyotgan kitob. Bu men yozayotgan xat. Bu men koʻrayotgan uy. Bu biz koʻrayotgan filmlar.",
    "This is a book that I am reading. This is a letter that I am writing. This is a house that I see. These are films that we are watching."
   ],
   [
    "Э'то су'мка, кото'рую Мари'я купи'ла. Э'то ключ, кото'рый Ахма'д и'щет. Э'то пе'сня, кото'рую Ноди'ра лю'бит.",
    "Bu Mariya sotib olgan sumka. Bu Ahmad qidirayotgan kalit. Bu Nodira yoqtiradigan qoʻshiq.",
    "This is a bag that Maria bought. This is a key that Ahmad is looking for. This is a song that Nodira likes."
   ]
  ]
 },
 {
  "t": "сло'во пе'ред запято'й: ра'зные фо'рмы",
  "l": [
   [
    "Я ви'жу же'нщину, кото'рая рабо'тает здесь. Мы зна'ем врача', кото'рый живёт в Самарка'нде.",
    "Men bu yerda ishlaydigan ayolni koʻryapman. Biz Samarqandda yashaydigan shifokorni bilamiz.",
    "I see a woman who works here. We know a doctor who lives in Samarkand."
   ],
   [
    "Ноди'ра чита'ет кни'гу, кото'рая лежи'т на дива'не. Алише'р и'щет перча'тки, кото'рые лежа'т на столе'.",
    "Nodira divanda yotgan kitobni oʻqiyapti. Alisher stolda yotgan qoʻlqoplarni qidiryapti.",
    "Nodira is reading a book that is on the sofa. Alisher is looking for gloves that are on the table."
   ]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Фотогра'фии Ахма'да»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня Ахма'д у нас до'ма.",
  "Он пока'зывает фотогра'фии, кото'рые он сде'лал в Бухаре'.",
  "На пе'рвой фотогра'фии — ста'рый дом, кото'рый стои'т о'коло ры'нка.",
  "На второ'й — же'нщина, кото'рая рабо'тает на ры'нке.",
  "На тре'тьей — кни'га, кото'рую Ахма'д чита'ет в по'езде.",
  "Алише'р лю'бит фотогра'фии, кото'рые вися'т на стене'.",
  "Ахма'д да'рит нам фотогра'фию, кото'рая нра'вится Алише'ру."
 ],
 "u": [
  "Mening ismim Nodira. Bugun Ahmad bizning uyimizda.",
  "U Buxoroda olgan suratlarini koʻrsatyapti.",
  "Birinchi suratda — bozor yonida turgan eski uy.",
  "Ikkinchisida — bozorda ishlaydigan ayol.",
  "Uchinchisida — Ahmad poyezdda oʻqiyotgan kitob.",
  "Alisher devorda osilib turgan suratlarni yaxshi koʻradi.",
  "Ahmad bizga Alisherga yoqadigan suratni sovgʻa qilyapti."
 ],
 "e": [
  "My name is Nodira. Today Ahmad is at our home.",
  "He is showing the photos that he took in Bukhara.",
  "In the first photo — an old house that stands near the market.",
  "In the second — a woman who works at the market.",
  "In the third — a book that Ahmad reads on the train.",
  "Alisher likes photos that hang on the wall.",
  "Ahmad gives us a photo that Alisher likes."
 ]
};
LESSON.models=[
 {
  "ru": "Кто? Что? — друг, кото'рый живёт; подру'га, кото'рая живёт; письмо', кото'рое лежи'т; друзья', кото'рые живу'т.",
  "uz": "Kim? Nima? — yashaydigan doʻst; yashaydigan dugona; yotgan xat; yashaydigan doʻstlar. Soʻz oldidagi otga mos: кото'рый, кото'рая, кото'рое, кото'рые.",
  "en": "Who? What? — a friend who lives; a (female) friend who lives; a letter that lies; friends who live. It fits the noun before it: кото'рый, кото'рая, кото'рое, кото'рые."
 },
 {
  "ru": "Что я де'лаю? — кни'га, кото'рую я чита'ю; дом, кото'рый я ви'жу; письмо', кото'рое я пишу'; фи'льмы, кото'рые мы смо'трим.",
  "uz": "Men nima qilyapman? — men oʻqiyotgan kitob; men koʻrayotgan uy; men yozayotgan xat; biz koʻrayotgan filmlar. Narsalarda faqat ayol jinsi oʻzgaradi: кото'рая → кото'рую.",
  "en": "What am I doing? — a book that I am reading; a house that I see; a letter that I am writing; films that we are watching. With things only the feminine changes: кото'рая → кото'рую."
 },
 {
  "ru": "Запята'я стои'т пе'ред «кото'рый»: Э'то друг, кото'рый живёт ря'дом. Э'то су'мка, кото'рую я купи'ла.",
  "uz": "Vergul «кото'рый» dan oldin turadi: Yaqinda yashaydigan doʻst. Men sotib olgan sumka.",
  "en": "The comma stands before «кото'рый»: a friend who lives near; a bag that I bought."
 }
];

// Данные урока A2-11.1 «Потому что / поэтому» (модуль A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Почему Алишер дома?», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
// Здесь только причина и следствие: «потому что» (ответ на «почему?») и «поэтому» (следствие), порядок частей, запятая. «Чтобы», «если», «когда», «который», косвенная речь и «хотел бы» — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Ташкент, учительница), Реза 34 (Ташкент, переводчик, любит чай). Деталей вне базы нет.
// Колорит: университет, дом в выходной день, кафе; причины — болезнь, дождь, усталость, закрытый магазин, пробка.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Почему' ты не пришла'?",
  "l": [
   ["Ахма'д: ","Ноди'ра, почему' ты вчера' не пришла' в университе'т?","Nodira, nega kecha universitetga kelmading?","Nodira, why did you not come to the university yesterday?"],
   ["Ноди'ра: ","Потому' что я боле'ла.","Chunki men kasal edim.","Because I was ill."],
   ["Ахма'д: ","Ты была' до'ма?","Uyda eding?","Were you at home?"],
   ["Ноди'ра: ","Да. Я боле'ла, поэ'тому была' до'ма.","Ha. Men kasal edim, shuning uchun uyda edim.","Yes. I was ill, so I was at home."],
   ["Ахма'д: ","А сего'дня?","Bugun-chi?","And today?"],
   ["Ноди'ра: ","Сего'дня всё хорошо'. Я здесь!","Bugun hammasi yaxshi. Men shu yerdaman!","Today everything is fine. I am here!"]
  ]
 },
 {
  "t": "Диало'г 2. Дождь",
  "l": [
   ["Алише'р: ","Ноди'ра, почему' мы до'ма? Сего'дня выходно'й!","Nodira, nega biz uydamiz? Bugun dam olish kuni!","Nodira, why are we at home? Today is a day off!"],
   ["Ноди'ра: ","Мы до'ма, потому' что идёт дождь.","Biz uydamiz, chunki yomgʻir yogʻyapti.","We are at home because it is raining."],
   ["Алише'р: ","Идёт дождь, поэ'тому мы не идём в парк?","Yomgʻir yogʻyapti, shuning uchun biz parkka bormaymizmi?","It is raining, so we are not going to the park?"],
   ["Ноди'ра: ","Да, поэ'тому мы до'ма.","Ha, shuning uchun biz uydamiz.","Yes, that is why we are at home."],
   ["Алише'р: ","Мне гру'стно.","Men gʻamginman.","I am sad."],
   ["Ноди'ра: ","Дава'й смотре'ть фотогра'фии!","Qani, fotosuratlarni koʻraylik!","Let us look at the photos!"]
  ]
 },
 {
  "t": "Диало'г 3. В кафе'",
  "l": [
   ["Кейт: ","Здра'вствуйте, Ре'за! Вы не на рабо'те?","Assalomu alaykum, Reza! Siz ishda emasmisiz?","Hello, Reza! You are not at work?"],
   ["Ре'за: ","Здра'вствуйте, Кейт! Я не на рабо'те, потому' что сего'дня выходно'й.","Assalomu alaykum, Keyt! Men ishda emasman, chunki bugun dam olish kuni.","Hello, Kate! I am not at work because today is a day off."],
   ["Кейт: ","Поэ'тому вы в кафе'! Вы пьёте чай?","Shuning uchun siz kafedasiz! Choy ichyapsizmi?","That is why you are in the cafe! Are you drinking tea?"],
   ["Ре'за: ","Да, но чай горя'чий, поэ'тому я жду.","Ha, lekin choy issiq, shuning uchun men kutyapman.","Yes, but the tea is hot, so I am waiting."],
   ["Кейт: ","А я спешу': у меня' уро'к. До свида'ния!","Men esa shoshyapman: darsim bor. Xayr!","And I am in a hurry: I have a lesson. Goodbye!"],
   ["Ре'за: ","До свида'ния!","Xayr!","Goodbye!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Почему'? — Потому' что",
  "l": [
   ["Почему' ты до'ма? — Потому' что я боле'ю. Почему' вы не пришли'? — Потому' что мы за'няты.","Nega uyda eding? — Chunki men kasalman. Nega kelmadingizlar? — Chunki biz bandmiz.","Why are you at home? — Because I am ill. Why did you not come? — Because we are busy."],
   ["Почему' магази'н закры'т? — Потому' что уже' по'здно. Почему' Алише'ру гру'стно? — Потому' что он до'ма.","Doʻkon nega yopiq? — Chunki allaqachon kech. Alisherga nega gʻamgin? — Chunki u uyda.","Why is the shop closed? — Because it is already late. Why is Alisher sad? — Because he is at home."]
  ]
 },
 {
  "t": "Причи'на → поэ'тому",
  "l": [
   ["Идёт дождь, поэ'тому я до'ма. Магази'н закры'т, поэ'тому мы идём домо'й.","Yomgʻir yogʻyapti, shuning uchun men uydaman. Doʻkon yopiq, shuning uchun biz uyga ketyapmiz.","It is raining, so I am at home. The shop is closed, so we are going home."],
   ["Ноди'ра уста'ла, поэ'тому она' идёт спать. Ахма'д голо'дный, поэ'тому он идёт в кафе'.","Nodira charchadi, shuning uchun u uxlagani ketyapti. Ahmad och, shuning uchun u kafega ketyapti.","Nodira is tired, so she is going to sleep. Ahmad is hungry, so he is going to a cafe."]
  ]
 },
 {
  "t": "Поря'док и запята'я",
  "l": [
   ["Я до'ма, потому' что идёт дождь. = Идёт дождь, поэ'тому я до'ма.","Men uydaman, chunki yomgʻir yogʻyapti. = Yomgʻir yogʻyapti, shuning uchun men uydaman.","I am at home because it is raining. = It is raining, so I am at home."],
   ["Авто'бус опозда'л, потому' что на доро'ге была' про'бка. На доро'ге была' про'бка, поэ'тому авто'бус опозда'л.","Avtobus kechikdi, chunki yoʻlda tirbandlik edi. Yoʻlda tirbandlik edi, shuning uchun avtobus kechikdi.","The bus was late because there was a traffic jam on the road. There was a traffic jam on the road, so the bus was late."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Почему' Алише'р до'ма?»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня Алише'р до'ма, потому' что он боле'ет.",
  "На у'лице идёт дождь, поэ'тому мы не гуля'ем.",
  "Алише'ру гру'стно, потому' что он не игра'ет в футбо'л.",
  "Ахма'д звони'т и говори'т: «Я за'нят, поэ'тому я не иду' к вам».",
  "Алише'р лю'бит фотографи'ровать, поэ'тому мы смо'трим фотогра'фии.",
  "Тепе'рь ему' не ску'чно.",
  "Ве'чером мы ждём ма'му и у'жинаем."
 ],
 "u": [
  "Mening ismim Nodira. Bugun Alisher uyda, chunki u kasal.",
  "Koʻchada yomgʻir yogʻyapti, shuning uchun biz sayr qilmayapmiz.",
  "Alisher gʻamgin, chunki u futbol oʻynamayapti.",
  "Ahmad qoʻngʻiroq qilib aytadi: «Men bandman, shuning uchun sizning oldingizga bormayman».",
  "Alisher suratga olishni yaxshi koʻradi, shuning uchun biz fotosuratlarni koʻryapmiz.",
  "Endi u zerikmayapti.",
  "Kechqurun biz onamizni kutamiz va kechki ovqat qilamiz."
 ],
 "e": [
  "My name is Nodira. Today Alisher is at home because he is ill.",
  "It is raining outside, so we are not going for a walk.",
  "Alisher is sad because he is not playing football.",
  "Ahmad calls and says: «I am busy, so I am not coming to you».",
  "Alisher likes to take photos, so we are looking at photos.",
  "Now he is not bored.",
  "In the evening we are waiting for Mum and having dinner."
 ]
};
LESSON.models=[
 {
  "ru": "Почему'? — Потому' что… Почему' ты до'ма? — Потому' что идёт дождь. Почему' вы не пришли'? — Потому' что мы за'няты.",
  "uz": "Nega? — Chunki… Nega uydasan? — Chunki yomgʻir yogʻyapti. Nega kelmadingizlar? — Chunki biz bandmiz.",
  "en": "Why? — Because… Why are you at home? — Because it is raining. Why did you not come? — Because we are busy."
 },
 {
  "ru": "Причи'на, поэ'тому результа'т. Идёт дождь, поэ'тому я до'ма. Магази'н закры'т, поэ'тому мы идём домо'й.",
  "uz": "Sabab, shuning uchun natija. Yomgʻir yogʻyapti, shuning uchun men uydaman. Doʻkon yopiq, shuning uchun biz uyga ketyapmiz.",
  "en": "A reason, so a result. It is raining, so I am at home. The shop is closed, so we are going home."
 },
 {
  "ru": "Две ча'сти, запята'я. Я до'ма, потому' что идёт дождь. Идёт дождь, поэ'тому я до'ма.",
  "uz": "Ikki qism, vergul. Men uydaman, chunki yomgʻir yogʻyapti. Yomgʻir yogʻyapti, shuning uchun men uydaman.",
  "en": "Two parts, a comma. I am at home because it is raining. It is raining, so I am at home."
 }
];

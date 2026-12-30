// Данные урока A2-8.4 «В новых домах, о хороших друзьях» (итог модуля A2-8 «Где и как?»): диалоги, ситуации, текст «Письмо из Самарканда», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-7.5 и слова этого урока. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Здесь предложный падеж множественного числа (-ах / -ях), прилагательные в предложном падеже готовыми сочетаниями (в новом доме, в большой комнате, о хорошем друге, в новых домах) и итог модуля A2-8 (8.1 -у, 8.2 о ком? о чём?, 8.3 лежит, стоит, висит — готовыми моделями, 8.4 много и какой).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог; рисует дома, читает), Алишер 12 (её брат, школьник), Ахмад 22 (Самарканд, студент технического университета, друг Нодиры; любит путешествовать), Анна 15 (Ташкент, школьница; рисует; подруга Нодиры по переписке), Кейт 24 (Ташкент, учительница английского в частной школе), Реза 34 (Тегеран → Ташкент, переводчик; фотографирует мосты). Колорит: Самарканд — «очень старый город» (tajik.md); гостиница, комната, улица — без названий и деталей вне базы.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. Где вы живёте?",
  "l": [
   ["Кейт: ","Реза, где вы живёте?","Reza, qayerda yashaysiz?","Reza, where do you live?"],
   ["Ре'за: ","Я живу в Ташкенте, в новом доме. А вы?","Men Toshkentda, yangi uyda yashayman. Siz-chi?","I live in Tashkent, in a new house. And you?"],
   ["Кейт: ","Я живу в большой квартире. В больших городах люди живут в новых домах.","Men katta kvartirada yashayman. Katta shaharlarda odamlar yangi uylarda yashaydi.","I live in a big flat. In big cities people live in new houses."],
   ["Ре'за: ","Да. Сегодня мы в Самарканде. Здесь красивые улицы.","Ha. Bugun biz Samarqanddamiz. Bu yerda koʻchalar chiroyli.","Yes. Today we are in Samarkand. The streets here are beautiful."],
   ["Кейт: ","Да, и на улицах всегда много людей.","Ha, koʻchalarda doim odam koʻp.","Yes, and there are always many people in the streets."]
  ]
 },
 {
  "t": "Диалог 2. О чём ты думаешь?",
  "l": [
   ["Ноди'ра: ","Анна, о чём ты думаешь?","Anna, nima haqida oʻylayapsan?","Anna, what are you thinking about?"],
   ["А'нна: ","Я думаю о школе и о хороших друзьях. А ты?","Men maktab va yaxshi doʻstlarim haqida oʻylayapman. Sen-chi?","I am thinking about school and about good friends. And you?"],
   ["Ноди'ра: ","Я думаю о красивых городах. Я рисую новые дома.","Men chiroyli shaharlar haqida oʻylayapman. Yangi uylarni chizaman.","I am thinking about beautiful cities. I draw new houses."],
   ["А'нна: ","Расскажи мне о Самарканде!","Menga Samarqand haqida gapirib ber!","Tell me about Samarkand!"],
   ["Ноди'ра: ","Самарканд — очень старый город. Там красивые улицы.","Samarqand — juda qadimiy shahar. U yerda koʻchalar chiroyli.","Samarkand is a very old city. The streets there are beautiful."]
  ]
 },
 {
  "t": "Диалог 3. В гостинице",
  "l": [
   ["Ахма'д: ","Добрый вечер, Кейт! Как ваша комната?","Xayrli kech, Keyt! Xonangiz qanday?","Good evening, Kate! How is your room?"],
   ["Кейт: ","Хорошая! Комната большая и красивая.","Yaxshi! Xona katta va chiroyli.","Good! The room is big and beautiful."],
   ["Ахма'д: ","А что в комнате?","Xonada nima bor?","And what is in the room?"],
   ["Кейт: ","Ключ лежит на столе. Лампа стоит на полу, а картина висит на стене.","Kalit stolda yotibdi. Chiroq polda turibdi, rasm esa devorda osilib turibdi.","The key is lying on the table. The lamp is standing on the floor, and the picture is hanging on the wall."],
   ["Ахма'д: ","В гостиницах Самарканда всегда красивые комнаты.","Samarqand mehmonxonalarida xonalar doim chiroyli.","In the hotels of Samarkand the rooms are always beautiful."],
   ["Кейт: ","Да. Я очень люблю старые города.","Ha. Men qadimiy shaharlarni juda yaxshi koʻraman.","Yes. I like old cities very much."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Где живут? В городах, в домах",
  "l": [
   ["Я живу в Ташкенте, в новом доме. Кейт живёт в большой квартире. Туристы живут в гостиницах.","Men Toshkentda, yangi uyda yashayman. Keyt katta kvartirada yashaydi. Turistlar mehmonxonalarda yashaydi.","I live in Tashkent, in a new house. Kate lives in a big flat. Tourists live in hotels."],
   ["В больших городах люди живут в новых домах. Дети гуляют на улицах и в парках.","Katta shaharlarda odamlar yangi uylarda yashaydi. Bolalar koʻchalarda va parklarda sayr qiladi.","In big cities people live in new houses. Children walk in the streets and in parks."]
  ]
 },
 {
  "t": "О ком? О чём? Говорим и думаем",
  "l": [
   ["Анна думает о друзьях. Кейт говорит о детях. Реза рассказывает о людях.","Anna doʻstlari haqida oʻylaydi. Keyt bolalar haqida gapiradi. Reza odamlar haqida gapirib beradi.","Anna thinks about friends. Kate talks about children. Reza tells about people."],
   ["Нодира рассказывает о городах. Мы говорим о школах. Ахмад рассказывает о Самарканде.","Nodira shaharlar haqida gapirib beradi. Biz maktablar haqida gaplashamiz. Ahmad Samarqand haqida gapirib beradi.","Nodira tells about cities. We talk about schools. Ahmad tells about Samarkand."]
  ]
 },
 {
  "t": "Какой? В новом доме, о хороших друзьях",
  "l": [
   ["Я живу в новом доме. Нодира живёт в большой квартире. Я читаю книгу о красивой девушке.","Men yangi uyda yashayman. Nodira katta kvartirada yashaydi. Men chiroyli qiz haqidagi kitobni oʻqiyman.","I live in a new house. Nodira lives in a big flat. I am reading a book about a beautiful girl."],
   ["Мы живём в новых домах. Анна думает о хороших друзьях. Реза рассказывает о красивых городах.","Biz yangi uylarda yashaymiz. Anna yaxshi doʻstlari haqida oʻylaydi. Reza chiroyli shaharlar haqida gapirib beradi.","We live in new houses. Anna thinks about good friends. Reza tells about beautiful cities."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Письмо из Самарканда»",
 "s": [
  "Привет, Анна!",
  "Я пишу тебе из Самарканда.",
  "Я живу в большой квартире, в новом доме.",
  "Самарканд — очень старый город. В городе красивые улицы, и на улицах всегда много людей.",
  "Я люблю рисовать красивые дома.",
  "Я часто думаю о хороших друзьях. Я думаю о тебе.",
  "Ты живёшь в Ташкенте.",
  "Пиши мне о Ташкенте, о школе и о друзьях!",
  "Нодира"
 ],
 "u": [
  "Salom, Anna!",
  "Men senga Samarqanddan yozyapman.",
  "Men yangi uydagi katta kvartirada yashayman.",
  "Samarqand — juda qadimiy shahar. Shaharda koʻchalar chiroyli, koʻchalarda doim odam koʻp.",
  "Men chiroyli uylarni chizishni yaxshi koʻraman.",
  "Men tez-tez yaxshi doʻstlarim haqida oʻylayman. Men sen haqingda oʻylayman.",
  "Sen Toshkentda yashaysan.",
  "Menga Toshkent, maktab va doʻstlar haqida yoz!",
  "Nodira"
 ],
 "e": [
  "Hi, Anna!",
  "I am writing to you from Samarkand.",
  "I live in a big flat in a new house.",
  "Samarkand is a very old city. In the city the streets are beautiful, and there are always many people in the streets.",
  "I like to draw beautiful houses.",
  "I often think about good friends. I think about you.",
  "You live in Tashkent.",
  "Write to me about Tashkent, about school and about friends!",
  "Nodira"
 ]
};
LESSON.models=[
 {
  "ru": "Дом — в домах: Мы живём в новых домах. Город — в городах: Реза рассказывает о городах. Улица — на улицах: Дети гуляют на улицах.",
  "uz": "Uy — uylarda: Biz yangi uylarda yashaymiz. Shahar — shaharlarda: Reza shaharlar haqida gapirib beradi. Koʻcha — koʻchalarda: Bolalar koʻchalarda sayr qiladi.",
  "en": "House — in houses: We live in new houses. City — in cities: Reza tells about cities. Street — in the streets: Children walk in the streets."
 },
 {
  "ru": "Друзья — о друзьях: Анна думает о друзьях. Дети — о детях: Кейт говорит о детях. Люди — о людях: Мы думаем о людях.",
  "uz": "Doʻstlar — doʻstlar haqida: Anna doʻstlari haqida oʻylaydi. Bolalar — bolalar haqida: Keyt bolalar haqida gapiradi. Odamlar — odamlar haqida: Biz odamlar haqida oʻylaymiz.",
  "en": "Friends — about friends: Anna thinks about friends. Children — about children: Kate talks about children. People — about people: We think about people."
 },
 {
  "ru": "В новом доме — в новых домах. В большой комнате. О хорошем друге — о хороших друзьях. О красивой девушке.",
  "uz": "Yangi uyda — yangi uylarda. Katta xonada. Yaxshi doʻst haqida — yaxshi doʻstlar haqida. Chiroyli qiz haqida.",
  "en": "In a new house — in new houses. In a big room. About a good friend — about good friends. About a beautiful girl."
 }
];

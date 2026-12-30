// Данные урока A2-9.5 «Куда? Откуда? Где?» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «Понедельник», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Здесь три вопроса и предлоги: где? — в / на + предложный (в школе, на работе); куда? — в / на + винительный (в школу, на работу); откуда? — из / с + родительный (из школы, с работы); о людях: у кого? — у врача, к кому? — к врачу, от кого? — от врача; дома — домой — из дома. Глаголы — только идти / ехать (иду, идёт, еду, едет) и ходить / ездить (хожу, езжу) в настоящем времени, известные с A1-6; «был» — готовая форма из A1-8.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, друг Нодиры, студент), Реза 34 (Тегеран → Ташкент, переводчик, фотографирует мосты), Кейт 24 (Лондон → Ташкент, учительница), Анна 15; мама и папа Нодиры и Алишера — безымянные («мама», «папа»); прохожий — безымянный, на «вы».
// Колорит: утро в Самарканде — школа, работа, рынок [А, uzbekistan-obshchee.md §9: на рынке здороваются с продавцом]; вокзал.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. У'тром",
  "l": [
   ["Ноди'ра: ","Алише'р, куда' ты идёшь?","Alisher, qayerga ketyapsan?","Alisher, where are you going?"],
   ["Алише'р: ","Я иду' в шко'лу. А ты?","Men maktabga ketyapman. Sen-chi?","I am going to school. And you?"],
   ["Ноди'ра: ","Я иду' в университе'т.","Men universitetga ketyapman.","I am going to the university."],
   ["Алише'р: ","А ма'ма?","Onamiz-chi?","And mom?"],
   ["Ноди'ра: ","Ма'ма е'дет на рабо'ту.","Onamiz ishga ketyapti.","Mom is going to work."],
   ["Алише'р: ","А па'па?","Dadamiz-chi?","And dad?"],
   ["Ноди'ра: ","Па'па уже' на рабо'те.","Dadamiz allaqachon ishda.","Dad is already at work."]
  ]
 },
 {
  "t": "Диало'г 2. По телефо'ну",
  "l": [
   ["Ноди'ра: ","Алло', Ахма'д! Где ты?","Allo, Ahmad! Qayerdasan?","Hello, Ahmad! Where are you?"],
   ["Ахма'д: ","Я на у'лице. Я иду' на ры'нок.","Men koʻchadaman. Bozorga ketyapman.","I am in the street. I am going to the market."],
   ["Ноди'ра: ","А отку'да ты идёшь?","Qayerdan kelyapsan?","And where are you coming from?"],
   ["Ахма'д: ","Я иду' с вокза'ла. Я был в Ташке'нте.","Men vokzaldan kelyapman. Men Toshkentda edim.","I am coming from the station. I was in Tashkent."],
   ["Ноди'ра: ","Хорошо'! Пока', Ахма'д!","Yaxshi! Xayr, Ahmad!","Good! Bye, Ahmad!"],
   ["Ахма'д: ","Пока', Ноди'ра!","Xayr, Nodira!","Bye, Nodira!"]
  ]
 },
 {
  "t": "Диало'г 3. От врача', к дру'гу",
  "l": [
   ["Алише'р: ","Ноди'ра, отку'да ты идёшь?","Nodira, qayerdan kelyapsan?","Nodira, where are you coming from?"],
   ["Ноди'ра: ","Я иду' от врача'.","Men shifokordan kelyapman.","I am coming from the doctor."],
   ["Алише'р: ","А куда' ты идёшь тепе'рь?","Endi qayerga ketyapsan?","And where are you going now?"],
   ["Ноди'ра: ","Я иду' к дру'гу. Ахма'д до'ма.","Men doʻstimnikiga ketyapman. Ahmad uyda.","I am going to a friend. Ahmad is at home."],
   ["Алише'р: ","Хорошо'! Пока'!","Yaxshi! Xayr!","Good! Bye!"],
   ["Ноди'ра: ","Пока'!","Xayr!","Bye!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Где? Куда'? Отку'да? В шко'ле, в шко'лу, из шко'лы",
  "l": [
   ["Алише'р в шко'ле. Алише'р идёт в шко'лу. Алише'р идёт из шко'лы.","Alisher maktabda. Alisher maktabga ketyapti. Alisher maktabdan kelyapti.","Alisher is at school. Alisher is going to school. Alisher is coming from school."],
   ["Ноди'ра в университе'те. Ноди'ра идёт в университе'т. Ноди'ра идёт из университе'та.","Nodira universitetda. Nodira universitetga ketyapti. Nodira universitetdan kelyapti.","Nodira is at the university. Nodira is going to the university. Nodira is coming from the university."]
  ]
 },
 {
  "t": "Где? Куда'? Отку'да? На рабо'те, на по'чте, на вокза'ле",
  "l": [
   ["Ма'ма на рабо'те. Ма'ма е'дет на рабо'ту. Ма'ма е'дет с рабо'ты.","Onamiz ishda. Onamiz ishga ketyapti. Onamiz ishdan kelyapti.","Mom is at work. Mom is going to work. Mom is coming from work."],
   ["Кейт на по'чте. Кейт идёт на по'чту. Кейт идёт с по'чты.","Keyt pochtada. Keyt pochtaga ketyapti. Keyt pochtadan kelyapti.","Kate is at the post office. Kate is going to the post office. Kate is coming from the post office."],
   ["Ахма'д на вокза'ле. Ахма'д идёт на вокза'л. Ахма'д идёт с вокза'ла.","Ahmad vokzalda. Ahmad vokzalga ketyapti. Ahmad vokzaldan kelyapti.","Ahmad is at the station. Ahmad is going to the station. Ahmad is coming from the station."]
  ]
 },
 {
  "t": "У кого'? К кому'? От кого'? У врача', к врачу', от врача'",
  "l": [
   ["А'нна у врача'. А'нна идёт к врачу'. А'нна идёт от врача'.","Anna shifokorda. Anna shifokorga ketyapti. Anna shifokordan kelyapti.","Anna is at the doctor's. Anna is going to the doctor. Anna is coming from the doctor."],
   ["Ре'за у дру'га. Ре'за идёт к дру'гу. Ре'за идёт от дру'га.","Reza doʻstinikida. Reza doʻstinikiga ketyapti. Reza doʻstinikidan kelyapti.","Reza is at a friend's. Reza is going to a friend. Reza is coming from a friend."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Понеде'льник»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня понеде'льник.",
  "У'тром я иду' из до'ма в университе'т.",
  "Алише'р идёт в шко'лу, а ма'ма е'дет на рабо'ту.",
  "Я иду' из университе'та на по'чту.",
  "Пото'м я иду' к дру'гу. Его' зову'т Ахма'д.",
  "Ве'чером я иду' от дру'га домо'й.",
  "Ве'чером мы все до'ма."
 ],
 "u": [
  "Mening ismim Nodira. Bugun dushanba.",
  "Ertalab men uydan universitetga ketaman.",
  "Alisher maktabga ketadi, onam esa ishga ketadi.",
  "Men universitetdan pochtaga ketaman.",
  "Keyin men doʻstimnikiga ketaman. Uning ismi Ahmad.",
  "Kechqurun men doʻstimnikidan uyga qaytaman.",
  "Kechqurun hammamiz uydamiz."
 ],
 "e": [
  "My name is Nodira. Today is Monday.",
  "In the morning I go from home to the university.",
  "Alisher goes to school, and mom goes to work.",
  "I go from the university to the post office.",
  "Then I go to a friend. His name is Ahmad.",
  "In the evening I go home from my friend.",
  "In the evening we are all at home."
 ]
};
LESSON.models=[
 {
  "ru": "Шко'ла: Я в шко'ле. Я иду' в шко'лу. Я иду' из шко'лы. Рабо'та: Ма'ма на рабо'те. Ма'ма е'дет на рабо'ту. Ма'ма е'дет с рабо'ты.",
  "uz": "Maktab: Men maktabdaman. Men maktabga ketyapman. Men maktabdan kelyapman. Ish: Onam ishda. Onam ishga ketyapti. Onam ishdan kelyapti.",
  "en": "School: I am at school. I am going to school. I am coming from school. Work: Mom is at work. Mom is going to work. Mom is coming from work."
 },
 {
  "ru": "Вокза'л: Ахма'д на вокза'ле. Ахма'д идёт на вокза'л. Ахма'д идёт с вокза'ла. По'чта: Кейт на по'чте. Кейт идёт на по'чту. Кейт идёт с по'чты.",
  "uz": "Vokzal: Ahmad vokzalda. Ahmad vokzalga ketyapti. Ahmad vokzaldan kelyapti. Pochta: Keyt pochtada. Keyt pochtaga ketyapti. Keyt pochtadan kelyapti.",
  "en": "Station: Ahmad is at the station. Ahmad is going to the station. Ahmad is coming from the station. Post office: Kate is at the post office. Kate is going to the post office. Kate is coming from the post office."
 },
 {
  "ru": "Врач: А'нна у врача'. А'нна идёт к врачу'. А'нна идёт от врача'. Дом: Алише'р до'ма. Алише'р идёт домо'й. Алише'р идёт из до'ма.",
  "uz": "Shifokor: Anna shifokorda. Anna shifokorga ketyapti. Anna shifokordan kelyapti. Uy: Alisher uyda. Alisher uyga ketyapti. Alisher uydan kelyapti.",
  "en": "Doctor: Anna is at the doctor's. Anna is going to the doctor. Anna is coming from the doctor. Home: Alisher is at home. Alisher is going home. Alisher is coming from home."
 }
];

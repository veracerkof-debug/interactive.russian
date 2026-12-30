// Данные урока A2-7.1 «С кем? С подругой, с братом» (модуль A2-7 «С кем? Чем?»): диалоги, ситуации, текст «Суббота», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь только творительный падеж ЛЮДЕЙ после «с» (совместность): гулять, обедать, жить, играть (в футбол), дружить, здороваться, прощаться, путешествовать. Единственное число; мн. ч. — только готовое слово «с родителями». «Чем?» (предметы, инструмент), «кем?», предлоги места и глаголы с творительным без «с» — НЕ здесь (другие уроки модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (её брат, школьник, 6 класс, любит футбол), Ахмад 22 (Самарканд, друг Нодиры), Анна 15 (Ташкент, школьница, брат Саша 5 лет — в тексте «брат»), Кейт 24, Мария 23 — только как подлежащие. Безымянные: мама, папа, учитель, подруга, друг, одноклассник.
// Колорит: «Marhamat!» и чай гостю [А, uzbek.md §12 п.1, §6]; обращение к старшей сестре «opa» (uz «Nodira opa») [Б, uzbek.md §6]; семья обедает вместе, старшие уважаемы [А, uzbek.md §6].
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. До'ма",
  "l": [
   ["Алише'р: ","Ноди'ра, с кем ты гуля'ешь сего'дня?","Nodira opa, bugun kim bilan sayr qilasan?","Nodira, who are you going for a walk with today?"],
   ["Ноди'ра: ","С подру'гой. А ты?","Dugonam bilan. Sen-chi?","With a friend. And you?"],
   ["Алише'р: ","Я игра'ю в футбо'л с однокла'ссником.","Men sinfdoshim bilan futbol oʻynayman.","I am playing football with a classmate."],
   ["Ноди'ра: ","Хорошо'! А пото'м я обе'даю с ма'мой и с па'пой.","Yaxshi! Keyin esa men onam va dadam bilan tushlik qilaman.","Good! And then I have lunch with mother and father."],
   ["Алише'р: ","И я то'же!","Men ham!","Me too!"]
  ]
 },
 {
  "t": "Диало'г 2. В па'рке",
  "l": [
   ["Ахма'д: ","Приве'т, Ноди'ра! С кем ты гуля'ешь?","Salom, Nodira! Kim bilan sayr qilyapsan?","Hi, Nodira! Who are you walking with?"],
   ["Ноди'ра: ","Приве'т, Ахма'д! Я гуля'ю с подру'гой. А ты с кем?","Salom, Ahmad! Men dugonam bilan sayr qilyapman. Sen kim bilan?","Hi, Ahmad! I am walking with a friend. And who are you with?"],
   ["Ахма'д: ","Я иду' в парк с дру'гом.","Men doʻstim bilan parkka ketyapman.","I am going to the park with a friend."],
   ["Ноди'ра: ","Хорошо'! А ве'чером ты идёшь в кино'?","Yaxshi! Kechqurun esa kinoga borasanmi?","Good! And in the evening, are you going to the cinema?"],
   ["Ахма'д: ","Да. Ты идёшь со мной?","Ha. Men bilan borasanmi?","Yes. Are you coming with me?"]
  ]
 },
 {
  "t": "Диало'г 3. В шко'ле",
  "l": [
   ["Алише'р: ","Здра'вствуйте!","Assalomu alaykum!","Hello!"],
   ["Учи'тель: ","Здра'вствуйте, Алише'р! С кем ты идёшь домо'й?","Assalomu alaykum, Alisher! Uyga kim bilan ketyapsan?","Hello, Alisher! Who are you going home with?"],
   ["Алише'р: ","Я иду' домо'й с сестро'й.","Men uyga opam bilan ketyapman.","I am going home with my sister."],
   ["Учи'тель: ","А кто твой друг?","Doʻsting kim?","And who is your friend?"],
   ["Алише'р: ","Мой друг — однокла'ссник. Я дружу' с ним и игра'ю с ним в футбо'л.","Mening doʻstim — sinfdoshim. Men u bilan doʻstman va u bilan futbol oʻynayman.","My friend is a classmate. I am friends with him and I play football with him."],
   ["Учи'тель: ","Хорошо'! До свида'ния, Алише'р!","Yaxshi! Xayr, Alisher!","Good! Goodbye, Alisher!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "С кем гуля'ю? С кем обе'даю?",
  "l": [
   ["Я гуля'ю с подру'гой. Ноди'ра гуля'ет с бра'том. Ахма'д гуля'ет с дру'гом.","Men dugonam bilan sayr qilaman. Nodira ukasi bilan sayr qiladi. Ahmad doʻsti bilan sayr qiladi.","I go for a walk with my friend. Nodira goes for a walk with her brother. Ahmad goes for a walk with his friend."],
   ["Я обе'даю с ма'мой и с па'пой. А'нна обе'дает с семьёй. Алише'р обе'дает с роди'телями.","Men onam va dadam bilan tushlik qilaman. Anna oilasi bilan tushlik qiladi. Alisher ota-onasi bilan tushlik qiladi.","I have lunch with my mother and father. Anna has lunch with her family. Alisher has lunch with his parents."]
  ]
 },
 {
  "t": "С кем игра'ю? С кем дружу'?",
  "l": [
   ["Алише'р игра'ет в футбо'л с однокла'ссником. Ахма'д путеше'ствует с дру'гом. Ноди'ра путеше'ствует с подру'гой.","Alisher sinfdoshi bilan futbol oʻynaydi. Ahmad doʻsti bilan sayohat qiladi. Nodira dugonasi bilan sayohat qiladi.","Alisher plays football with a classmate. Ahmad travels with his friend. Nodira travels with her friend."],
   ["Я дружу' с Ноди'рой. Алише'р дру'жит с Ахма'дом. Ноди'ра дру'жит с подру'гой.","Men Nodira bilan doʻstman. Alisher Ahmad bilan doʻst. Nodira dugonasi bilan doʻst.","I am friends with Nodira. Alisher is friends with Ahmad. Nodira is friends with her friend."]
  ]
 },
 {
  "t": "С кем здоро'ваюсь? С кем проща'юсь? С кем живу'?",
  "l": [
   ["Я здоро'ваюсь с учи'телем. Алише'р здоро'вается с однокла'ссником. Я проща'юсь с подру'гой.","Men oʻqituvchi bilan salomlashaman. Alisher sinfdoshi bilan salomlashadi. Men dugonam bilan xayrlashaman.","I say hello to the teacher. Alisher says hello to a classmate. I say goodbye to my friend."],
   ["Ноди'ра живёт с роди'телями и с бра'том. Я живу' с семьёй. А'нна живёт с па'пой, с ма'мой и с бра'том.","Nodira ota-onasi va ukasi bilan yashaydi. Men oilam bilan yashayman. Anna dadasi, onasi va ukasi bilan yashaydi.","Nodira lives with her parents and her brother. I live with my family. Anna lives with her father, her mother and her brother."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Суббо'та»",
 "s": [
  "Меня' зову'т Ноди'ра. Я студе'нтка. Сего'дня суббо'та.",
  "У'тром я гуля'ю с подру'гой.",
  "Днём я обе'даю с ма'мой и с па'пой.",
  "Мой брат Алише'р игра'ет в футбо'л с однокла'ссником.",
  "Ве'чером я иду' в кино' с Ахма'дом.",
  "Я живу' с роди'телями и с бра'том."
 ],
 "u": [
  "Mening ismim Nodira. Men talabaman. Bugun shanba.",
  "Ertalab men dugonam bilan sayr qilaman.",
  "Kunduzi men onam va dadam bilan tushlik qilaman.",
  "Mening ukam Alisher sinfdoshi bilan futbol oʻynaydi.",
  "Kechqurun men Ahmad bilan kinoga boraman.",
  "Men ota-onam va ukam bilan yashayman."
 ],
 "e": [
  "My name is Nodira. I am a student. Today is Saturday.",
  "In the morning I go for a walk with my friend.",
  "At midday I have lunch with my mother and father.",
  "My brother Alisher plays football with a classmate.",
  "In the evening I go to the cinema with Ahmad.",
  "I live with my parents and my brother."
 ]
};
LESSON.models=[
 {
  "ru": "Подру'га — с подру'гой: Я гуля'ю с подру'гой. Сестра' — с сестро'й: Я иду' домо'й с сестро'й.",
  "uz": "Dugona — dugona bilan: Men dugonam bilan sayr qilaman. Opa — opa bilan: Men opam bilan uyga boraman.",
  "en": "A friend — with a friend: I go for a walk with my friend. A sister — with a sister: I go home with my sister."
 },
 {
  "ru": "Брат — с бра'том: Я игра'ю в футбо'л с бра'том. Друг — с дру'гом: Я иду' в парк с дру'гом.",
  "uz": "Aka — aka bilan: Men akam bilan futbol oʻynayman. Doʻst — doʻst bilan: Men doʻstim bilan parkka boraman.",
  "en": "A brother — with a brother: I play football with my brother. A friend — with a friend: I go to the park with a friend."
 },
 {
  "ru": "Учи'тель — с учи'телем: Я здоро'ваюсь с учи'телем. Роди'тели — с роди'телями: Я живу' с роди'телями.",
  "uz": "Oʻqituvchi — oʻqituvchi bilan: Men oʻqituvchi bilan salomlashaman. Ota-ona — ota-ona bilan: Men ota-onam bilan yashayman.",
  "en": "A teacher — with a teacher: I say hello to the teacher. Parents — with parents: I live with my parents."
 }
];

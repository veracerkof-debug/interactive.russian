// Данные урока A2-7.5 «Интересоваться, заниматься, знакомиться» (итог модуля A2-7 «С кем? Чем?»): диалоги, ситуации, текст «Экскурсия», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-6.5, слова уроков 7.1–7.3 (как «повторите») и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь творительный падеж после глаголов интересоваться, заниматься (без предлога) и знакомиться с (с предлогом), творительный множественного числа готовыми словами (с друзьями, с коллегами, с детьми, с людьми, с туристами, со студентами) и итог модуля A2-7 (7.1 с кем?, 7.2 чем?, 7.3 кем?, 7.4 места — одной строкой, 7.5 глаголы). «Увлекаться» и «гордиться» — НЕ здесь.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка-филолог; рисует, читает), Алишер 12 (её брат, школьник, любит футбол), Ахмад 22 (Самарканд, студент, друг Нодиры; путешествия, фотография), Кейт 24 (Ташкент, учительница английского в частной школе; учит русский; фотография), Реза 34 (Тегеран → Ташкент, переводчик; учит русский; фотографирует мосты; любит чай). Безымянные: гид, туристы, дети, друзья, коллеги. Колорит: Самарканд — «очень старый город» (tajik.md, «ДА» 1); Реза любит чай (geroi.md).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. На экскурсии",
  "l": [
   ["Гид: ","Добрый день! Познакомьтесь: это Кейт, а это Реза.","Xayrli kun! Tanishing: bu Keyt, bu esa Reza.","Good afternoon! Meet each other: this is Kate, and this is Reza."],
   ["Ре'за: ","Очень приятно, Кейт. Я переводчик.","Juda yoqimli, Keyt. Men tarjimonman.","Nice to meet you, Kate. I am a translator."],
   ["Кейт: ","Очень приятно. Я учительница. Чем вы интересуетесь?","Juda yoqimli. Men oʻqituvchiman. Siz nimaga qiziqasiz?","Nice to meet you. I am a teacher. What are you interested in?"],
   ["Ре'за: ","Я интересуюсь фотографией. А вы?","Men fotografiyaga qiziqaman. Siz-chi?","I am interested in photography. And you?"],
   ["Кейт: ","Я тоже интересуюсь фотографией!","Men ham fotografiyaga qiziqaman!","I am also interested in photography!"],
   ["Гид: ","Это хорошо!","Bu yaxshi!","That is good!"]
  ]
 },
 {
  "t": "Диалог 2. Чем вы занимаетесь?",
  "l": [
   ["Кейт: ","Реза, вы занимаетесь спортом?","Reza, siz sport bilan shugʻullanasizmi?","Reza, do you do sport?"],
   ["Ре'за: ","Нет. Я занимаюсь русским языком. А вы?","Yoʻq. Men rus tilini oʻrganyapman. Siz-chi?","No. I study Russian. And you?"],
   ["Кейт: ","Я тоже занимаюсь русским языком. И я работаю с детьми.","Men ham rus tilini oʻrganyapman. Va bolalar bilan ishlayman.","I also study Russian. And I work with children."],
   ["Ре'за: ","Интересно! Давайте заниматься вместе!","Qiziq! Keling, birga oʻrganaylik!","Interesting! Let us study together!"],
   ["Кейт: ","Хорошо!","Yaxshi!","Good!"]
  ]
 },
 {
  "t": "Диалог 3. В Самарканде",
  "l": [
   ["Ноди'ра: ","Ахмад, с кем ты знакомишься сегодня?","Ahmad, bugun kim bilan tanishyapsan?","Ahmad, whom are you getting acquainted with today?"],
   ["Ахма'д: ","С туристами. Они на экскурсии в Самарканде. Самарканд — старый город. А ты?","Turistlar bilan. Ular Samarqandda ekskursiyada. Samarqand — qadimiy shahar. Sen-chi?","With tourists. They are on an excursion in Samarkand. Samarkand is an old city. And you?"],
   ["Ноди'ра: ","Я гуляю с друзьями. Я занимаюсь литературой.","Men doʻstlarim bilan sayr qilaman. Men adabiyotni oʻrganaman.","I walk with friends. I study literature."],
   ["Ахма'д: ","Я интересуюсь фотографией. Вечером я иду в кино с друзьями. Ты идёшь с нами?","Men fotografiyaga qiziqaman. Kechqurun doʻstlarim bilan kinoga boraman. Biz bilan borasanmi?","I am interested in photography. In the evening I go to the cinema with friends. Are you coming with us?"],
   ["Ноди'ра: ","Да, иду!","Ha, boraman!","Yes, I am coming!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Чем интересуемся? Чем занимаемся?",
  "l": [
   ["Нодира интересуется литературой. Ахмад интересуется фотографией. Я интересуюсь музыкой.","Nodira adabiyotga qiziqadi. Ahmad fotografiyaga qiziqadi. Men musiqaga qiziqaman.","Nodira is interested in literature. Ahmad is interested in photography. I am interested in music."],
   ["Алишер занимается спортом. Кейт занимается русским языком. Я занимаюсь музыкой.","Alisher sport bilan shugʻullanadi. Keyt rus tilini oʻrganadi. Men musiqa bilan shugʻullanaman.","Alisher does sport. Kate studies Russian. I do music."]
  ]
 },
 {
  "t": "С кем знакомимся?",
  "l": [
   ["Я знакомлюсь с Алишером. Ахмад знакомится с туристами. Мы знакомимся с гидом.","Men Alisher bilan tanishaman. Ahmad turistlar bilan tanishadi. Biz gid bilan tanishamiz.","I get acquainted with Alisher. Ahmad meets tourists. We get acquainted with the guide."],
   ["Познакомьтесь: это Нодира. Познакомьтесь: это Реза. Очень приятно!","Tanishing: bu Nodira. Tanishing: bu Reza. Juda yoqimli!","Meet Nodira. Meet Reza. Nice to meet you!"]
  ]
 },
 {
  "t": "С кем? Чем? Когда людей много",
  "l": [
   ["Алишер играет в футбол с друзьями. Кейт работает с детьми. Кейт обедает с коллегами.","Alisher doʻstlari bilan futbol oʻynaydi. Keyt bolalar bilan ishlaydi. Keyt hamkasblari bilan tushlik qiladi.","Alisher plays football with friends. Kate works with children. Kate has lunch with her colleagues."],
   ["Я живу с родителями. Я гуляю с друзьями. Я знакомлюсь с людьми.","Men ota-onam bilan yashayman. Men doʻstlarim bilan sayr qilaman. Men odamlar bilan tanishaman.","I live with my parents. I walk with friends. I get acquainted with people."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Экскурсия»",
 "s": [
  "Меня зовут Кейт. Я учительница.",
  "Я работаю с детьми в школе в Ташкенте.",
  "Сегодня я на экскурсии в Самарканде.",
  "Гид говорит: «Познакомьтесь, это Реза».",
  "Реза интересуется фотографией. Я тоже интересуюсь фотографией.",
  "Реза занимается русским языком. Я тоже занимаюсь русским языком.",
  "Вечером я ужинаю с Резой и с гидом.",
  "Я знакомлюсь с людьми. Это очень интересно!"
 ],
 "u": [
  "Mening ismim Keyt. Men oʻqituvchiman.",
  "Men Toshkentda, maktabda bolalar bilan ishlayman.",
  "Bugun men Samarqandda ekskursiyadaman.",
  "Gid aytadi: «Tanishing, bu Reza».",
  "Reza fotografiyaga qiziqadi. Men ham fotografiyaga qiziqaman.",
  "Reza rus tilini oʻrganadi. Men ham rus tilini oʻrganyapman.",
  "Kechqurun men Reza va gid bilan kechki ovqatlanaman.",
  "Men odamlar bilan tanishaman. Bu juda qiziq!"
 ],
 "e": [
  "My name is Kate. I am a teacher.",
  "I work with children at a school in Tashkent.",
  "Today I am on an excursion in Samarkand.",
  "The guide says: «Meet Reza».",
  "Reza is interested in photography. I am also interested in photography.",
  "Reza studies Russian. I also study Russian.",
  "In the evening I have dinner with Reza and with the guide.",
  "I get acquainted with people. It is very interesting!"
 ]
};
LESSON.models=[
 {
  "ru": "Музыка — музыкой: Я интересуюсь музыкой. Спорт — спортом: Алишер занимается спортом.",
  "uz": "Musiqa — musiqaga: Men musiqaga qiziqaman. Sport — sport bilan: Alisher sport bilan shugʻullanadi.",
  "en": "Music — music, as an interest: I am interested in music. Sport — sport: Alisher does sport."
 },
 {
  "ru": "Алишер — с Алишером: Я знакомлюсь с Алишером. Туристы — с туристами: Ахмад знакомится с туристами.",
  "uz": "Alisher — Alisher bilan: Men Alisher bilan tanishaman. Turistlar — turistlar bilan: Ahmad turistlar bilan tanishadi.",
  "en": "Alisher — with Alisher: I get acquainted with Alisher. Tourists — with tourists: Ahmad meets tourists."
 },
 {
  "ru": "Дети — с детьми: Кейт работает с детьми. Люди — с людьми: Я знакомлюсь с людьми. Друзья — с друзьями: Я гуляю с друзьями.",
  "uz": "Bolalar — bolalar bilan: Keyt bolalar bilan ishlaydi. Odamlar — odamlar bilan: Men odamlar bilan tanishaman. Doʻstlar — doʻstlar bilan: Men doʻstlarim bilan sayr qilaman.",
  "en": "Children — with children: Kate works with children. People — with people: I get acquainted with people. Friends — with friends: I walk with friends."
 }
];

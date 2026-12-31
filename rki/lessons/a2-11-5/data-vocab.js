// Словарь урока A2-11.5 «Который» (модуль A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков A1–A2-10).
// Новые (13): который (который, которая, которое, которые), писатель, художник, актёр, певец, гитара, пианино, посылка, свадьба, очки, перчатки, охранник, кольцо.
// Повторите (13): женщина / мужчина, сосед / соседка, письмо, книга / журнал, фильм / песня, ключ / сумка, телефон / паспорт, стоит / лежит / висит, находится, живёт / работает, читаю / ищу / жду, театр / музей, рядом / около.
// Слова «который» и «потому что», «чтобы», «если» из параллельных уроков модуля друг на друга не опираются. Вложенных скобок нет (движок обрезает перевод по первой «)»).
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["кото'рый, кото'рая, кото'рое, кото'рые", "bogʻlovchi soʻz «-gan / -adigan» (Э'то друг, кото'рый живёт в Ташке'нте. — Bu Toshkentda yashaydigan doʻst)", "who, which, that (Э'то друг, кото'рый живёт в Ташке'нте. — This is a friend who lives in Tashkent)", 0, 0],
 ["писа'тель", "yozuvchi (Э'то писа'тель. — Bu yozuvchi)", "a writer (Э'то писа'тель. — This is a writer)", 0, 0],
 ["худо'жник", "rassom (Э'то худо'жник. — Bu rassom)", "an artist, a painter (Э'то худо'жник. — This is an artist)", 0, 0],
 ["актёр", "aktyor (Э'то актёр. — Bu aktyor)", "an actor (Э'то актёр. — This is an actor)", 0, 0],
 ["певе'ц", "qoʻshiqchi (Э'то певе'ц. — Bu qoʻshiqchi)", "a (male) singer (Э'то певе'ц. — This is a singer)", 0, 0],
 ["гита'ра", "gitara (Э'то гита'ра. — Bu gitara)", "a guitar (Э'то гита'ра. — This is a guitar)", 0, 0],
 ["пиани'но", "pianino (Пиани'но стои'т в ко'мнате. — Pianino xonada turibdi)", "a piano (Пиани'но стои'т в ко'мнате. — The piano stands in the room)", 0, 0],
 ["посы'лка", "posilka (Посы'лка пришла' вчера'. — Posilka kecha keldi)", "a parcel (Посы'лка пришла' вчера'. — The parcel came yesterday)", 0, 0],
 ["сва'дьба", "toʻy (Э'то сва'дьба. — Bu toʻy)", "a wedding (Э'то сва'дьба. — This is a wedding)", 0, 0],
 ["очки'", "koʻzoynak (У Ре'зы есть очки'. — Rezada koʻzoynak bor)", "glasses (У Ре'зы есть очки'. — Reza has glasses)", 0, 0],
 ["перча'тки", "qoʻlqop (Э'то тёплые перча'тки. — Bu iliq qoʻlqop)", "gloves (Э'то тёплые перча'тки. — These are warm gloves)", 0, 0],
 ["охра'нник", "qoʻriqchi (Охра'нник рабо'тает в магази'не. — Qoʻriqchi doʻkonda ishlaydi)", "a guard (Охра'нник рабо'тает в магази'не. — The guard works in the shop)", 0, 0],
 ["кольцо'", "uzuk (Кольцо' лежи'т на столе'. — Uzuk stolda yotibdi)", "a ring (Кольцо' лежи'т на столе'. — The ring is on the table)", 0, 0],
 ["же'нщина, мужчи'на", "ayol, erkak (Э'то же'нщина. — Bu ayol)", "a woman, a man (Э'то же'нщина. — This is a woman)", 0, 1],
 ["сосе'д, сосе'дка", "qoʻshni (Э'то сосе'дка. — Bu qoʻshni ayol)", "a neighbour (Э'то сосе'дка. — This is a neighbour)", 0, 1],
 ["письмо'", "xat (Письмо' лежи'т на столе'. — Xat stolda yotibdi)", "a letter (Письмо' лежи'т на столе'. — The letter is on the table)", 0, 1],
 ["кни'га, журна'л", "kitob, jurnal (Э'то кни'га. — Bu kitob)", "a book, a magazine (Э'то кни'га. — This is a book)", 0, 1],
 ["фильм, пе'сня", "film, qoʻshiq (Э'то фильм. — Bu film)", "a film, a song (Э'то фильм. — This is a film)", 0, 1],
 ["ключ, су'мка", "kalit, sumka (Где ключ? — Kalit qayerda?)", "a key, a bag (Где ключ? — Where is the key?)", 0, 1],
 ["телефо'н, па'спорт", "telefon, pasport (Э'то телефо'н. — Bu telefon)", "a phone, a passport (Э'то телефо'н. — This is a phone)", 0, 1],
 ["стои'т, лежи'т, виси'т", "turibdi, yotibdi, osilib turibdi (Дом стои'т ря'дом. — Uy yonida turibdi)", "stands, lies, hangs (Дом стои'т ря'дом. — The house stands near)", 0, 1],
 ["нахо'дится", "joylashgan (Кафе' нахо'дится ря'дом. — Kafe yaqinda joylashgan)", "is situated (Кафе' нахо'дится ря'дом. — The cafe is near)", 0, 1],
 ["живёт, рабо'тает", "yashaydi, ishlaydi (Друг живёт в Ташке'нте. — Doʻst Toshkentda yashaydi)", "lives, works (Друг живёт в Ташке'нте. — A friend lives in Tashkent)", 0, 1],
 ["чита'ю, ищу', жду", "oʻqiyman, qidiryapman, kutyapman (Я чита'ю кни'гу. — Men kitob oʻqiyapman)", "I read, I look for, I wait (Я чита'ю кни'гу. — I am reading a book)", 0, 1],
 ["теа'тр, музе'й", "teatr, muzey (Э'то теа'тр. — Bu teatr)", "a theatre, a museum (Э'то теа'тр. — This is a theatre)", 0, 1],
 ["ря'дом, о'коло", "yonida, yaqinida (Дом ря'дом с па'рком. — Uy parkning yonida)", "near, next to (Дом ря'дом с па'рком. — The house is next to the park)", 0, 1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["кото'рый, кото'рая, кото'рое, кото'рые", "писа'тель", "гита'ра", "посы'лка", "перча'тки", "кольцо'"];

LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-6.2 «Кому нужно? Кому можно?» (модуль A2-6 «Кому?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Новые слова» (ребёнку, врачу, бабушке, нужен / нужна / нужно / нужны), 1 — «Повторите» (формы «кому?» из урока 6.1: сестре, подруге, Нодире, Марии, Алишеру, Ахмаду, учителю, дедушке; слова из A1-10 и более ранних уроков).
// Новые (4 записи): ребёнку, врачу, бабушке, нужен / нужна / нужно / нужны. «Повторите»: сестре, подруге, Нодире, Марии, Алишеру, Ахмаду, учителю, дедушке (новые в уроке 6.1) и кому, брату, маме, другу, нравится / нравятся, можно / нельзя, холодно / жарко, весело / скучно, надо.
// Слово «детям» стоит только в формуле модуля (перевод даётся там же); как слово словаря принадлежит уроку «Друзьям, детям, студентам» — здесь не вводится. Формы брату, маме, другу известны из A1-10; сестре, подруге, учителю, врачу, дедушке, бабушке — формы дательного: как новые здесь введены впервые в виде таблицы (в соседних уроках модуля те же слова могут стоять как «повторите»).
// Граница знаний: слова A1-0 … A2-5.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
LESSON.vocab.sits=["Но'вые слова'","Повтори'те: фо'рмы «кому'?», ну'жно, мо'жно, нра'вится"].map(s=>s.replace(/'/g,"\u0301"));
LESSON.vocab.words=[
 ["сестре'","opaga, singlisiga (Сестре́ нужна́ кни́га. — Opaga kitob kerak)","to a sister (Сестре́ нужна́ кни́га. — A sister needs a book)",0,1],
 ["подру'ге","dugonaga (Подру́ге жа́рко. — Dugonaga issiq)","to a female friend (Подру́ге жа́рко. — A female friend feels hot)",0,1],
 ["Ноди'ре","Nodiraga (Ноди́ре нужна́ кни́га. — Nodiraga kitob kerak)","to Nodira (Ноди́ре нужна́ кни́га. — Nodira needs a book)",0,1],
 ["Мари'и","Mariyaga (Мари́и хо́лодно. — Mariyaga sovuq)","to Maria (Мари́и хо́лодно. — Maria feels cold)",0,1],
 ["Алише'ру","Alisherga (Алише́ру ве́село. — Alisher xursand)","to Alisher (Алише́ру ве́село. — Alisher is having fun)",0,1],
 ["Ахма'ду","Ahmadga (Ахма́ду ну́жен биле́т. — Ahmadga chipta kerak)","to Ahmad (Ахма́ду ну́жен биле́т. — Ahmad needs a ticket)",0,1],
 ["ребёнку","bolaga (Ребёнку нельзя́ кури́ть. — Bolaga chekish mumkin emas)","to a child (Ребёнку нельзя́ кури́ть. — A child must not smoke)",0,0],
 ["учи'телю","oʻqituvchiga (Учи́телю на́до чита́ть. — Oʻqituvchiga oʻqish kerak)","to a teacher (Учи́телю на́до чита́ть. — The teacher has to read)",0,1],
 ["врачу'","shifokorga (Врачу́ ну́жен телефо́н. — Shifokorga telefon kerak)","to a doctor (Врачу́ ну́жен телефо́н. — The doctor needs a phone)",0,0],
 ["де'душке","boboga (Де́душке нра́вится чай. — Boboga choy yoqadi)","to a grandfather (Де́душке нра́вится чай. — Grandfather likes tea)",0,1],
 ["ба'бушке","buviga (Ба́бушке нра́вятся цветы́. — Buviga gullar yoqadi)","to a grandmother (Ба́бушке нра́вятся цветы́. — Grandmother likes flowers)",0,0],
 ["ну'жен / нужна' / ну'жно / нужны'","kerak (Алише́ру ну́жен слова́рь. — Alisherga lugʻat kerak)","needed (Алише́ру ну́жен слова́рь. — Alisher needs a dictionary)",0,0],
 ["кому'","kimga (Кому́ ну́жен чай? — Kimga choy kerak)","to whom (Кому́ ну́жен чай? — Who needs tea)",0,1],
 ["бра'ту","akaga, ukaga (Бра́ту ну́жен сок. — Akaga sharbat kerak)","to a brother (Бра́ту ну́жен сок. — A brother needs juice)",0,1],
 ["ма'ме","onaga (Ма́ме ну́жно молоко́. — Onaga sut kerak)","to a mother (Ма́ме ну́жно молоко́. — Mom needs milk)",0,1],
 ["дру'гу","doʻstga (Дру́гу ве́село. — Doʻst xursand)","to a friend (Дру́гу ве́село. — A friend is having fun)",0,1],
 ["нра'вится / нра'вятся","yoqadi (Ма́ме нра́вится му́зыка. — Onamga musiqa yoqadi)","likes, like (Ма́ме нра́вится му́зыка. — Mom likes music)",0,1],
 ["мо'жно / нельзя'","mumkin / mumkin emas (Ребёнку мо́жно игра́ть. — Bolaga oʻynash mumkin)","may / must not (Ребёнку мо́жно игра́ть. — A child may play)",0,1],
 ["на'до","kerak, zarur (Алише́ру на́до чита́ть. — Alisherga oʻqish kerak)","must, have to (Алише́ру на́до чита́ть. — Alisher has to read)",0,1],
 ["хо'лодно / жа'рко","sovuq / issiq (Мари́и хо́лодно. — Mariyaga sovuq)","cold / hot (Мари́и хо́лодно. — Maria feels cold)",0,1],
 ["ве'село / ску'чно","quvnoq / zerikarli (Ахма́ду ску́чно. — Ahmad zerikyapti)","fun / boring (Ахма́ду ску́чно. — Ahmad is bored)",0,1]
];
// основные слова (показываются первыми)
LESSON.vocab.core=["ну'жен / нужна' / ну'жно / нужны'","ребёнку","врачу'","ба'бушке"];

LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-6.1 «Кому? Подруге, брату» (модуль A2-6 «Кому?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: кому?» (новые), 1 — «Повторите» (слова из прежних уроков и их формы «кому?»).
// Новые (12): подруга (подруге), давать (даю, даёт), дарить (дарю, даришь, дарит), помогать (помогаю, помогает), отправлять (отправляю, отправляет), объяснять (объясняю, объясняет), передать (передай, передайте), открытка, конфеты, дедушка (дедушке), сообщение, ученик (ученику). Повторите (7): кому, брат (брату), друг (другу), мама (маме), сестра (сестре), учитель (учителю), дети (детям).
// Глаголы звонить, писать, говорить, покупать, показывать известны (A1-2, A2-4): здесь только «кому?» после них. Правило образования исчерпывающе не даётся: образцы и таблица готовых слов.
// Граница знаний: слова A1-0 … A2-5.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: кому'?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["подру'га / подру'ге","dugona / dugonaga (Я звоню' подру'ге. — Men dugonamga qoʻngʻiroq qilaman)","a female friend / to a female friend (Я звоню' подру'ге. — I call my friend)",0,0],
 ["дава'ть: даю', даёт","bermoq: beraman, beradi (Я даю' кни'гу бра'ту. — Men kitobni akamga beraman)","to give: I give, he gives (Я даю' кни'гу бра'ту. — I give a book to my brother)",0,0],
 ["дари'ть: дарю', да'ришь, да'рит","sovgʻa qilmoq: sovgʻa qilaman, qilasan, qiladi (Алише'р да'рит цветы' учи'телю. — Alisher oʻqituvchiga gul sovgʻa qiladi)","to give as a present: I give, you give, he gives (Алише'р да'рит цветы' учи'телю. — Alisher gives flowers to his teacher)",0,0],
 ["помога'ть: помога'ю, помога'ет","yordam bermoq: yordam beraman, beradi (Ноди'ра помога'ет ма'ме. — Nodira onasiga yordam beradi)","to help: I help, she helps (Ноди'ра помога'ет ма'ме. — Nodira helps her mother)",0,0],
 ["отправля'ть: отправля'ю, отправля'ет","joʻnatmoq: joʻnataman, joʻnatadi (Я отправля'ю письмо' подру'ге. — Men xatni dugonamga joʻnataman)","to send: I send, she sends (Я отправля'ю письмо' подру'ге. — I send a letter to my friend)",0,0],
 ["объясня'ть: объясня'ю, объясня'ет","tushuntirmoq: tushuntiraman, tushuntiradi (Ноди'ра объясня'ет пра'вило Алише'ру. — Nodira Alisherga qoidani tushuntiradi)","to explain: I explain, she explains (Ноди'ра объясня'ет пра'вило Алише'ру. — Nodira explains the rule to Alisher)",0,0],
 ["переда'ть: переда'й, переда'йте","yetkazmoq: yetkaz, yetkazing (Переда'й приве'т ма'ме. — Onamga salom yetkaz)","to pass on: pass on! (Переда'й приве'т ма'ме. — Say hello to my mother for me)",0,0],
 ["откры'тка","otkritka (Алише'р да'рит откры'тку учи'телю. — Alisher oʻqituvchiga otkritka sovgʻa qiladi)","a card, a postcard (Алише'р да'рит откры'тку учи'телю. — Alisher gives a card to his teacher)",0,0],
 ["конфе'ты","konfetlar (Я да'рю конфе'ты ба'бушке. — Men buvimga konfet sovgʻa qilaman)","sweets, candies (Я да'рю конфе'ты ба'бушке. — I give sweets to my grandmother)",0,0],
 ["де'душка / де'душке","bobo / boboga (Ма'ма даёт чай де'душке. — Onam bobomga choy beradi)","a grandfather / to a grandfather (Ма'ма даёт чай де'душке. — Mother gives tea to grandfather)",0,0],
 ["сообще'ние","xabar (Ахма'д отправля'ет сообще'ние Ноди'ре. — Ahmad Nodiraga xabar joʻnatadi)","a message, a text message (Ахма'д отправля'ет сообще'ние Ноди'ре. — Ahmad sends a message to Nodira)",0,0],
 ["учени'к / учени'ку","oʻquvchi / oʻquvchiga (Учи'тель объясня'ет пра'вило учени'ку. — Oʻqituvchi oʻquvchiga qoidani tushuntiradi)","a pupil / to a pupil (Учи'тель объясня'ет пра'вило учени'ку. — The teacher explains the rule to a pupil)",0,0],
 ["кому'?","kimga? (Кому' ты звони'шь? — Kimga qoʻngʻiroq qilyapsan?)","to whom? (Кому' ты звони'шь? — Whom are you calling?)",0,1],
 ["брат / бра'ту","aka, uka / akaga, ukaga (Я даю' кни'гу бра'ту. — Men kitobni akamga beraman)","a brother / to a brother (Я даю' кни'гу бра'ту. — I give a book to my brother)",0,1],
 ["друг / дру'гу","doʻst / doʻstga (Алише'р пи'шет сообще'ние дру'гу. — Alisher doʻstiga xabar yozadi)","a friend / to a friend (Алише'р пи'шет сообще'ние дру'гу. — Alisher writes a message to a friend)",0,1],
 ["ма'ма / ма'ме","ona / onaga (Я помога'ю ма'ме. — Men onamga yordam beraman)","a mother, mom / to a mother (Я помога'ю ма'ме. — I help my mother)",0,1],
 ["сестра' / сестре'","opa, singil / opaga, singilga (Алише'р звони'т сестре'. — Alisher opasiga qoʻngʻiroq qiladi)","a sister / to a sister (Алише'р звони'т сестре'. — Alisher calls his sister)",0,1],
 ["учи'тель / учи'телю","oʻqituvchi / oʻqituvchiga (Я говорю' учи'телю: «Здра'вствуйте!» — Men oʻqituvchiga: «Assalomu alaykum!» deyman)","a teacher / to a teacher (Я говорю' учи'телю: «Здра'вствуйте!» — I say to the teacher: «Hello!»)",0,1],
 ["де'ти / де'тям","bolalar / bolalarga (Я да'рю конфе'ты де'тям. — Men bolalarga konfet sovgʻa qilaman)","children / to children (Я да'рю конфе'ты де'тям. — I give sweets to the children)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["подру'га / подру'ге","дава'ть: даю', даёт","дари'ть: дарю', да'ришь, да'рит","помога'ть: помога'ю, помога'ет","отправля'ть: отправля'ю, отправля'ет","объясня'ть: объясня'ю, объясня'ет","откры'тка"];

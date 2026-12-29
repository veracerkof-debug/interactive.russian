LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-6.5 «Друзьям, детям, студентам» (итог модуля A2-6 «Кому?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: кому? (много)» (новые), 1 — «Повторите» (слова и формы уроков 6.1–6.3 и более ранних).
// Новые (13; дети — детям переведены в «повторите», введены в 6.1): друзья — друзьям, дети — детям, люди — людям, родители — родителям, студенты — студентам, туристы — туристам, ученики — ученикам, подруги — подругам, соседи — соседям, девочки — девочкам, мальчики — мальчикам, сувениры, шоколад, приезжать (приезжают). Повторите (15): кому, звонить, писать, помогать, давать, дарить, показывать, отправлять, объяснять, нравится / нравятся, нужен / нужна / нужно / нужны, можно / нельзя, Сколько тебе лет?, год / года / лет, день рождения.
// Дательный падеж мн. ч. даётся готовыми словами (друзьям, детям, людям — как слова, не как правило): окончания -ам / -ям видны по таблице. Исключения и беглые гласные не вводятся; слова с подвижным или спорным ударением (гостям, учителям) не берутся.
// Граница знаний: слова A1-0 … A2-5.3 и слова уроков 6.1–6.3 (как «повторите»), плюс слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: кому'? (мно'го)","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["друзья' / друзья'м","doʻstlar / doʻstlarga (Я звоню' друзья'м. — Men doʻstlarimga qoʻngʻiroq qilaman)","friends / to friends (Я звоню' друзья'м. — I call my friends)",0,0],
 ["де'ти / де'тям","bolalar / bolalarga (Я дарю' шокола'д де'тям. — Men bolalarga shokolad sovgʻa qilaman)","children / to children (Я дарю' шокола'д де'тям. — I give chocolate to the children)",0,1],
 ["лю'ди / лю'дям","odamlar / odamlarga (Мы помога'ем лю'дям. — Biz odamlarga yordam beramiz)","people / to people (Мы помога'ем лю'дям. — We help people)",0,0],
 ["роди'тели / роди'телям","ota-ona / ota-onaga (Ахма'д звони'т роди'телям. — Ahmad ota-onasiga qoʻngʻiroq qiladi)","parents / to parents (Ахма'д звони'т роди'телям. — Ahmad calls his parents)",0,0],
 ["студе'нты / студе'нтам","talabalar / talabalarga (Я помога'ю студе'нтам. — Men talabalarga yordam beraman)","students / to students (Я помога'ю студе'нтам. — I help the students)",0,0],
 ["тури'сты / тури'стам","turistlar / turistlarga (Ахма'д пока'зывает го'род тури'стам. — Ahmad turistlarga shaharni koʻrsatadi)","tourists / to tourists (Ахма'д пока'зывает го'род тури'стам. — Ahmad shows the city to the tourists)",0,0],
 ["учени'ки / учени'кам","oʻquvchilar / oʻquvchilarga (Кейт объясня'ет пра'вило учени'кам. — Keyt oʻquvchilarga qoidani tushuntiradi)","pupils / to pupils (Кейт объясня'ет пра'вило учени'кам. — Kate explains the rule to the pupils)",0,0],
 ["подру'ги / подру'гам","dugonalar / dugonalarga (Ноди'ра пи'шет подру'гам. — Nodira dugonalariga yozadi)","female friends / to female friends (Ноди'ра пи'шет подру'гам. — Nodira writes to her friends)",0,0],
 ["сосе'ди / сосе'дям","qoʻshnilar / qoʻshnilarga (Я звоню' сосе'дям. — Men qoʻshnilarga qoʻngʻiroq qilaman)","neighbours / to neighbours (Я звоню' сосе'дям. — I call the neighbours)",0,0],
 ["де'вочки / де'вочкам","qizlar / qizlarga (Я дарю' цветы' де'вочкам. — Men qizlarga gul sovgʻa qilaman)","girls / to girls (Я дарю' цветы' де'вочкам. — I give flowers to the girls)",0,0],
 ["ма'льчики / ма'льчикам","oʻgʻil bolalar / oʻgʻil bolalarga (Я дарю' кни'ги ма'льчикам. — Men oʻgʻil bolalarga kitob sovgʻa qilaman)","boys / to boys (Я дарю' кни'ги ма'льчикам. — I give books to the boys)",0,0],
 ["сувени'ры","suvenirlar (Я дарю' сувени'ры тури'стам. — Men turistlarga suvenir sovgʻa qilaman)","souvenirs (Я дарю' сувени'ры тури'стам. — I give souvenirs to the tourists)",0,0],
 ["шокола'д","shokolad (Ма'ма даёт шокола'д де'тям. — Onam bolalarga shokolad beradi)","chocolate (Ма'ма даёт шокола'д де'тям. — Mother gives chocolate to the children)",0,0],
 ["приезжа'ть: приезжа'ют","kelmoq (transportda): kelishadi (В Самарка'нд приезжа'ют тури'сты. — Samarqandga turistlar kelishadi)","to arrive, to come: they arrive (В Самарка'нд приезжа'ют тури'сты. — Tourists come to Samarkand)",0,0],
 ["кому'?","kimga? (Кому' ты звони'шь? — Kimga qoʻngʻiroq qilyapsan?)","to whom? (Кому' ты звони'шь? — Whom are you calling?)",0,1],
 ["звони'ть: звоню', звони'т, звони'м","qoʻngʻiroq qilmoq: qilaman, qiladi, qilamiz (Я звоню' роди'телям. — Men ota-onamga qoʻngʻiroq qilaman)","to call: I call, he calls, we call (Я звоню' роди'телям. — I call my parents)",0,1],
 ["писа'ть: пишу', пи'шет, пи'шем","yozmoq: yozaman, yozadi, yozamiz (Алише'р пи'шет друзья'м. — Alisher doʻstlariga yozadi)","to write: I write, he writes, we write (Алише'р пи'шет друзья'м. — Alisher writes to his friends)",0,1],
 ["помога'ть: помога'ю, помога'ет, помога'ем","yordam bermoq: yordam beraman, beradi, beramiz (Алише'р помога'ет друзья'м. — Alisher doʻstlariga yordam beradi)","to help: I help, he helps, we help (Алише'р помога'ет друзья'м. — Alisher helps his friends)",0,1],
 ["дава'ть: даю', даёт, даём","bermoq: beraman, beradi, beramiz (Ма'ма даёт чай де'тям. — Onam bolalarga choy beradi)","to give: I give, she gives, we give (Ма'ма даёт чай де'тям. — Mother gives tea to the children)",0,1],
 ["дари'ть: дарю', да'рит, да'рим","sovgʻa qilmoq: sovgʻa qilaman, qiladi, qilamiz (Я дарю' цветы' де'вочкам. — Men qizlarga gul sovgʻa qilaman)","to give as a present: I give, he gives, we give (Я дарю' цветы' де'вочкам. — I give flowers to the girls)",0,1],
 ["пока'зывать: пока'зываю, пока'зывает, пока'зываем","koʻrsatmoq: koʻrsataman, koʻrsatadi, koʻrsatamiz (Кейт пока'зывает фотогра'фии учени'кам. — Keyt oʻquvchilarga fotosuratlarni koʻrsatadi)","to show: I show, she shows, we show (Кейт пока'зывает фотогра'фии учени'кам. — Kate shows photos to the pupils)",0,1],
 ["отправля'ть: отправля'ю, отправля'ет, отправля'ем","joʻnatmoq: joʻnataman, joʻnatadi, joʻnatamiz (Я отправля'ю письмо' друзья'м. — Men doʻstlarimga xat joʻnataman)","to send: I send, she sends, we send (Я отправля'ю письмо' друзья'м. — I send a letter to my friends)",0,1],
 ["объясня'ть: объясня'ю, объясня'ет, объясня'ем","tushuntirmoq: tushuntiraman, tushuntiradi, tushuntiramiz (Кейт объясня'ет пра'вило учени'кам. — Keyt oʻquvchilarga qoidani tushuntiradi)","to explain: I explain, she explains, we explain (Кейт объясня'ет пра'вило учени'кам. — Kate explains the rule to the pupils)",0,1],
 ["нра'вится / нра'вятся","yoqadi / yoqadi (Де'тям нра'вится парк. — Bolalarga bogʻ yoqadi; Де'тям нра'вятся сла'дости. — Bolalarga shirinliklar yoqadi)","likes / like (Де'тям нра'вится парк. — The children like the park; Де'тям нра'вятся сла'дости. — The children like sweets)",0,1],
 ["ну'жен / нужна' / ну'жно / нужны'","kerak (Студе'нтам нужны' кни'ги. — Talabalarga kitoblar kerak)","needed (Студе'нтам нужны' кни'ги. — The students need books)",0,1],
 ["мо'жно / нельзя'","mumkin / mumkin emas (Де'тям нельзя' игра'ть но'чью. — Bolalarga tunda oʻynash mumkin emas)","may / must not (Де'тям нельзя' игра'ть но'чью. — Children must not play at night)",0,1],
 ["Ско'лько тебе' лет?","Yoshing nechada? (Ско'лько тебе' лет? — Мне 12 лет. — Yoshing nechada? — Men 12 yoshdaman)","How old are you? (Ско'лько тебе' лет? — Мне 12 лет. — How old are you? — I am 12)",0,1],
 ["год / го'да / лет","yosh (sondan keyin: 21 год, 22 го'да, 25 лет)","years of age (after a number: 21 год, 22 го'да, 25 лет)",0,1],
 ["день рожде'ния","tugʻilgan kun (Сего'дня день рожде'ния ма'мы. — Bugun onamning tugʻilgan kuni)","birthday (Сего'дня день рожде'ния ма'мы. — Today is my mother's birthday)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["друзья' / друзья'м","де'ти / де'тям","лю'ди / лю'дям","роди'тели / роди'телям","студе'нты / студе'нтам","тури'сты / тури'стам","учени'ки / учени'кам"];

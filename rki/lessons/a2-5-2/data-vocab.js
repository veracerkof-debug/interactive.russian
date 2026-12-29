LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-5.2 «Не читай! Не открывай!» (модуль A2-5 «Просьбы и советы», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Не + что делать?» (глаголы, формы ты/вы), 1 — «Слова в предложении».
// Новое (14): опаздывать, кричать, спешить, трогать, шуметь, терять, вовремя, опасно, паспорт, не забудь(те), не волнуйся / не волнуйтесь, открой(те), купи(те), возьми(те). Повторите (8): читать, открывать, писать, говорить, смотреть, брать (формы «ты» и «вы» известных глаголов), громко, осторожно.
// Императив — только готовыми образцами: -й после гласной, -и после согласной, «вы» = «ты» + -те; «неправильные» формы не даются (кроме «не забудь»).
// Граница знаний: слова A1-0 … A2-4.6 и слова этого урока. Единая формула модуля (дословно в теории): «Читай! (ты) — Читайте! (вы). Не читай! Не открывай! — не + что делать? (процесс).»
LESSON.vocab.sits=["Не' + что' де'лать?","Слова' в предложе'нии"].map(s=>s.replace(/'/g,"\u0301"));
LESSON.vocab.words=[
 ["опа'здывать — не опа'здывай / не опа'здывайте","kechikmoq (Алише́р опа́здывает на уро́к. Не опа́здывай! Не опа́здывайте на рабо́ту! — Alisher darsga kechikyapti. Kechikma! Ishga kechikmang!)","to be late (Алише́р опа́здывает на уро́к. Не опа́здывай! Не опа́здывайте на рабо́ту! — Alisher is late for the lesson. Do not be late! Do not be late for work!)",0,0],
 ["крича'ть — не кричи' / не кричи'те","qichqirmoq (Алише́р гро́мко кричи́т. Не кричи́! Не кричи́те! — Alisher baland qichqiryapti. Qichqirma! Qichqirmang!)","to shout (Алише́р гро́мко кричи́т. Не кричи́! Не кричи́те! — Alisher is shouting loudly. Do not shout! Do not shout!)",0,0],
 ["спеши'ть — не спеши' / не спеши'те","shoshmoq (Мари́я о́чень спеши́т. Не спеши́! Не спеши́те! — Mariya juda shoshyapti. Shoshma! Shoshmang!)","to hurry (Мари́я о́чень спеши́т. Не спеши́! Не спеши́те! — Maria is in a great hurry. Do not hurry! Do not hurry!)",0,0],
 ["тро'гать — не тро'гай / не тро'гайте","tegmoq, qoʻl tekkizmoq (Алише́р тро́гает телефо́н. Не тро́гай! Не тро́гайте! — Alisher telefonga tegyapti. Tegma! Tegmang!)","to touch (Алише́р тро́гает телефо́н. Не тро́гай! Не тро́гайте! — Alisher is touching the phone. Do not touch! Do not touch!)",0,0],
 ["шуме'ть — не шуми' / не шуми'те","shovqin qilmoq (Ахма́д шуми́т. Не шуми́! Не шуми́те! — Ahmad shovqin qilyapti. Shovqin qilma! Shovqin qilmang!)","to make noise (Ахма́д шуми́т. Не шуми́! Не шуми́те! — Ahmad is making noise. Do not make noise! Do not make noise!)",0,0],
 ["теря'ть — не теря'й / не теря'йте","yoʻqotmoq (Алише́р теря́ет ключи́. Не теря́й! Не теря́йте! — Alisher kalitlarni yoʻqotyapti. Yoʻqotma! Yoʻqotmang!)","to lose (Алише́р теря́ет ключи́. Не теря́й! Не теря́йте! — Alisher is losing the keys. Do not lose! Do not lose!)",0,0],
 ["во'время","oʻz vaqtida (Мы во́время на вокза́ле. — Biz vokzalda oʻz vaqtimizdamiz.)","on time (Мы во́время на вокза́ле. — We are on time at the station.)",0,1],
 ["опа'сно","xavfli (Э́то опа́сно. Не тро́гай! — Bu xavfli. Tegma!)","dangerous (Э́то опа́сно. Не тро́гай! — It is dangerous. Do not touch!)",0,1],
 ["па'спорт","pasport (Па́спорт в су́мке. — Pasport sumkada.)","a passport (Па́спорт в су́мке. — The passport is in the bag.)",0,1],
 ["не забу'дь / не забу'дьте","unutma / unutmang (Не забу́дь па́спорт! Не забу́дьте биле́т! — Pasportni unutma! Chiptani unutmang!)","do not forget (Не забу́дь па́спорт! Не забу́дьте биле́т! — Do not forget the passport! Do not forget the ticket!)",0,0],
 ["не волну'йся / не волну'йтесь","xavotir olma / xavotir olmang (Не волну́йся! Рабо́та готова́. — Xavotir olma! Ish tayyor.)","do not worry (Не волну́йся! Рабо́та готова́. — Do not worry! The work is done.)",0,0],
 ["откро'й / откро'йте","och / oching, bir marta (Откро́й окно́, пожа́луйста. — Oynani och, iltimos.)","open, once (Откро́й окно́, пожа́луйста. — Open the window, please.)",0,0],
 ["купи' / купи'те","sotib ol / sotib oling, bir marta (Купи́, пожа́луйста, во́ду. — Iltimos, suv sotib ol.)","buy, once (Купи́, пожа́луйста, во́ду. — Buy water, please.)",0,0],
 ["возьми' / возьми'те","ol / oling, bir marta (Возьми́, пожа́луйста, су́мку. — Iltimos, sumkani ol.)","take, once (Возьми́, пожа́луйста, су́мку. — Take the bag, please.)",0,0],
 ["чита'ть — чита'й / чита'йте","oʻqimoq — oʻqi / oʻqing (Чита́й текст. Чита́йте текст. — Matnni oʻqi. Matnni oʻqing.)","to read — read (Чита́й текст. Чита́йте текст. — Read the text. Read the text.)",0,0],
 ["открыва'ть — открыва'й / открыва'йте","ochmoq — och / oching, har doim (Ка́ждый день открыва́й окно́. — Har kuni oynani och.)","to open — open, always (Ка́ждый день открыва́й окно́. — Open the window every day.)",0,0],
 ["писа'ть — пиши' / пиши'те","yozmoq — yoz / yozing (Пиши́ письмо́. Пиши́те письмо́. — Xatni yoz. Xatni yozing.)","to write — write (Пиши́ письмо́. Пиши́те письмо́. — Write the letter. Write the letter.)",0,0],
 ["говори'ть — говори' / говори'те","gapirmoq — gapir / gapiring (Говори́ гро́мко. Говори́те гро́мко. — Baland gapir. Baland gapiring.)","to speak — speak (Говори́ гро́мко. Говори́те гро́мко. — Speak loudly. Speak loudly.)",0,0],
 ["смотре'ть — смотри' / смотри'те","qaramoq — qara / qarang (Смотри́ фильм. Смотри́те фильм. — Film koʻr. Film koʻring.)","to watch — watch (Смотри́ фильм. Смотри́те фильм. — Watch the film. Watch the film.)",0,0],
 ["брать — бери' / бери'те","olmoq — ol / oling (Не бери́ су́мку. Не бери́те су́мку. — Sumkani olma. Sumkani olmang.)","to take — take (Не бери́ су́мку. Не бери́те су́мку. — Do not take the bag. Do not take the bag.)",0,0],
 ["гро'мко","baland (ovozda) (Не кричи́ гро́мко! — Baland qichqirma!)","loudly (Не кричи́ гро́мко! — Do not shout loudly!)",0,1],
 ["осторо'жно","ehtiyot boʻling, ehtiyotkorlik bilan (Осторо́жно! Не тро́гай! — Ehtiyot boʻl! Tegma!)","carefully, careful (Осторо́жно! Не тро́гай! — Careful! Do not touch!)",0,1]
];
// основные слова (показываются первыми): четырнадцать новых слов
LESSON.vocab.core=["опа'здывать — не опа'здывай / не опа'здывайте", "крича'ть — не кричи' / не кричи'те", "спеши'ть — не спеши' / не спеши'те", "тро'гать — не тро'гай / не тро'гайте", "шуме'ть — не шуми' / не шуми'те", "теря'ть — не теря'й / не теря'йте", "во'время", "опа'сно", "па'спорт", "не забу'дь / не забу'дьте", "не волну'йся / не волну'йтесь", "откро'й / откро'йте", "купи' / купи'те", "возьми' / возьми'те"];

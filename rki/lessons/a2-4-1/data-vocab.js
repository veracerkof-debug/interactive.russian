LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-4.1 «Процесс и результат» (модуль A2-4 «Делаю и сделал», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Что делал? Что сделал?» (видовые пары), 1 — «Сигналы и слова».
// Новые (12): прочитать, написать, сделать, посмотреть, купить, открывать / открыть (шесть пар, в записи — вместе с известным глаголом), долго, за час, процесс, результат, готово. Повторите (3): каждый день, уже, часто.
// Видовые пары — только готовыми парами (читать — прочитать …); образование пар правилами здесь не объясняется. Спряжения СВ-настоящего не вводятся (в формуле — готовое «прочитаю»).
// Граница знаний: слова A1-0 … A2-3.3 и слова этого урока. Единая формула модуля (дословно в теории): «Что делать? — процесс, повторение: читал, читаю, буду читать. Что сделать? — результат: прочитал, прочитаю.»
LESSON.vocab.sits=["Что' де'лал? Что' сде'лал?","Сигна'лы и слова'"].map(s=>s.replace(/'/g,"\u0301"));
LESSON.vocab.words=[
 ["чита'ть / прочита'ть","oʻqimoq / oʻqib chiqmoq (Я чита́л кни́гу час. Я прочита́л кни́гу за час. — Men kitobni bir soat oʻqidim. Men kitobni bir soatda oʻqib chiqdim)","to read (Я чита́л кни́гу час. Я прочита́л кни́гу за час. — I was reading the book for an hour. I read the whole book in an hour)",0,0],
 ["писа'ть / написа'ть","yozmoq / yozib boʻlmoq (Я писа́л письмо́ час. Я написа́л письмо́ за час. — Men xatni bir soat yozdim. Men xatni bir soatda yozib boʻldim)","to write (Я писа́л письмо́ час. Я написа́л письмо́ за час. — I was writing the letter for an hour. I wrote the letter in an hour)",0,0],
 ["де'лать / сде'лать","qilmoq / qilib boʻlmoq (Али́шер два часа́ де́лал упражне́ние. Али́шер сде́лал упражне́ние за час. — Alisher mashqni ikki soat qildi. Alisher mashqni bir soatda bajarib boʻldi)","to do (Али́шер два часа́ де́лал упражне́ние. Али́шер сде́лал упражне́ние за час. — Alisher was doing the exercise for two hours. Alisher did the exercise in an hour)",0,0],
 ["смотре'ть / посмотре'ть","qaramoq, koʻrmoq / koʻrib chiqmoq (Ахма́д два часа́ смотре́л фотогра́фии. Ахма́д посмотре́л фотогра́фии за час. — Ahmad ikki soat fotosuratlarga qaradi. Ahmad fotosuratlarni bir soatda koʻrib chiqdi)","to watch, to look (Ахма́д два часа́ смотре́л фотогра́фии. Ахма́д посмотре́л фотогра́фии за час. — Ahmad was looking at photos for two hours. Ahmad looked through the photos in an hour)",0,0],
 ["покупа'ть / купи'ть","sotib olmoq (Ержа́н ка́ждый день покупа́л чай. Ержа́н купи́л биле́т за пять мину́т. — Yerjan har kuni choy sotib olardi. Yerjan chiptani besh daqiqada sotib oldi)","to buy (Ержа́н ка́ждый день покупа́л чай. Ержа́н купи́л биле́т за пять мину́т. — Yerzhan bought tea every day. Yerzhan bought a ticket in five minutes)",0,0],
 ["открыва'ть / откры'ть","ochmoq (Мари́я ка́ждый день открыва́ла окно́. Мари́я откры́ла окно́ за мину́ту. — Mariya har kuni derazani ochardi. Mariya derazani bir daqiqada ochdi)","to open (Мари́я ка́ждый день открыва́ла окно́. Мари́я откры́ла окно́ за мину́ту. — Maria opened the window every day. Maria opened the window in a minute)",0,0],
 ["до'лго","uzoq, uzoq vaqt (Я до́лго чита́л. — Men uzoq oʻqidim)","for a long time (Я до́лго чита́л. — I was reading for a long time)",0,1],
 ["ка'ждый день","har kuni (Ноди́ра ка́ждый день чита́ла. — Nodira har kuni oʻqirdi)","every day (Ноди́ра ка́ждый день чита́ла. — Nodira read every day)",0,1],
 ["ча'сто","tez-tez (Али́шер ча́сто смотре́л фи́льмы. — Alisher tez-tez filmlar koʻrardi)","often (Али́шер ча́сто смотре́л фи́льмы. — Alisher often watched films)",0,1],
 ["уже'","allaqachon (Я уже́ написа́л письмо́. — Men xatni allaqachon yozib boʻldim)","already (Я уже́ написа́л письмо́. — I have already written the letter)",0,1],
 ["за час","bir soatda, bir soat ichida (Я прочита́л кни́гу за час. — Men kitobni bir soatda oʻqib chiqdim)","in an hour (Я прочита́л кни́гу за час. — I read the book in an hour)",0,1],
 ["сигна'л","signal, belgi (За час — э́то сигна́л. — «За час» — signal)","signal (За час — э́то сигна́л. — «За час» is a signal)",0,1],
 ["гото'в / готова' / гото'во","tayyor (Письмо́ гото́во. Рабо́та готова́. — Xat tayyor. Ish tayyor)","ready, done (Письмо́ гото́во. Рабо́та готова́. — The letter is ready. The work is done)",0,1],
 ["проце'сс","jarayon (Чита́л — э́то проце́сс. — «Чита́л» — bu jarayon)","process (Чита́л — э́то проце́сс. — «Чита́л» is a process)",0,1],
 ["результа'т","natija (Прочита́л — э́то результа́т. — «Прочита́л» — bu natija)","result (Прочита́л — э́то результа́т. — «Прочита́л» is a result)",0,1]
];
// основные слова (показываются первыми): три главные пары, процесс, результат, долго, за час
LESSON.vocab.core=["чита'ть / прочита'ть","писа'ть / написа'ть","де'лать / сде'лать","проце'сс","результа'т","до'лго","за час"];

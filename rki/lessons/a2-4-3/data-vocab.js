LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-4.3 «Вчера, завтра, уже, ещё не» (модуль A2-4 «Делаю и сделал», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Вчера: что делал? что сделал?», 1 — «Завтра: буду читать, прочитаю», 2 — «Уже и ещё не».
// Новое здесь: вид глагола в прошедшем и будущем: НСВ («что делать?» — процесс, повторение) и СВ («что сделать?» — результат); готовые пары читал — прочитал, писал — написал, делал — сделал, смотрел — посмотрел, покупал — купил, брал — взял, пил — выпил; будущее: буду + инфинитив и готовые формы прочитаю, напишу, сделаю, куплю, возьму, прочитает…; «уже» и «ещё не» + СВ. Остальное — повторение (вчера, завтра, два часа, весь вечер, каждый день, ещё не — A1-8, A2-2, A2-3).
// Граница знаний: слова A1-0 … A2-3.3 и слова этого урока. НЕ вводятся: образование видовых пар (правила), спряжения СВ, кроме готовых форм 1 л. ед. ч. и 3 л.; «буду + СВ» не берётся.
LESSON.vocab.sits=["Вчера́: что де́лал? что сде́лал?","За́втра: бу́ду чита́ть, прочита́ю","Уже́ и ещё не"];
LESSON.vocab.words=[
 ["что де'лать? · что сде'лать?","nima qilmoq? (jarayon, takrorlanish) · nima qilib chiqmoq? (natija)","what to do? (process, repetition) · what to get done? (result)",0,0],
 ["чита'л — прочита'л","oʻqidi (jarayon) — oʻqib chiqdi (natija)","read (process) — read through (result)",0,0],
 ["писа'л — написа'л","yozdi (jarayon) — yozib boʻldi (natija)","wrote (process) — wrote, finished (result)",0,0],
 ["де'лал — сде'лал","qildi (jarayon) — bajardi (natija)","did (process) — did, got done (result)",0,0],
 ["смотре'л — посмотре'л","koʻrdi (jarayon) — koʻrib boʻldi (natija)","watched (process) — watched to the end (result)",0,0],
 ["покупа'л — купи'л","sotib olardi (takror) — sotib oldi (natija)","used to buy (repetition) — bought (result)",0,0],
 ["брал — взял","olardi (takror) — oldi (natija)","used to take (repetition) — took (result)",0,0],
 ["пил — вы'пил","ichdi (jarayon) — ichib boʻldi (natija)","drank (process) — drank up (result)",0,0],
 ["весь ве'чер · два часа' · ка'ждый день","butun kecha · ikki soat · har kuni","all evening · two hours · every day",0,0],
 ["бу'ду чита'ть · бу'ду писа'ть · бу'ду смотре'ть","oʻqiyman · yozaman · koʻraman (jarayon)","I will be reading · writing · watching (process)",0,1],
 ["прочита'ю · напишу' · сде'лаю · куплю' · возьму","oʻqib chiqaman · yozaman · bajaraman · sotib olaman · olaman (я, natija)","I will read · write · do · buy · take (я, result)",0,1],
 ["прочита'ет · напи'шет · сде'лает · ку'пит · возьмёт","oʻqib chiqadi · yozadi · bajaradi · sotib oladi · oladi (он, она́, natija)","he, she will read · write · do · buy · take (result)",0,1],
 ["уже' + купи'л, написа'ла","allaqachon + natija: allaqachon sotib oldi","already + result: has already bought",0,2],
 ["ещё не + купи'л, написа'ла","hali + natija yoʻq: hali sotib olmadi","not yet + result: has not bought yet",0,2],
 ["гото'в · готова' · гото'во","tayyor","ready, done",0,2]
];
// Основные слова урока — новое: пары брал — взял, пил — выпил, будущее СВ, «уже / ещё не + результат».
LESSON.vocab.core=LESSON.vocab.words.filter((w,i)=>i>5&&i!==8&&i!==14).map(w=>w[0].replace(/['\u0301]/g,""));

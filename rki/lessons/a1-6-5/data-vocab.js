LESSON.vocab=LESSON.vocab||{};
// Словарь урока A1-6.5 (итог модуля A1-6): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Куда?», 1 — «Идти, ходить, ехать, ездить», 2 — «Как пройти?».
// Накопительная граница: слова A1-0, A1-1.1–1.5, A1-2.1–2.8, A1-3.1–3.6, A1-4.1–4.6, A1-5.1–5.6 + 15 слов этого урока.
// Уроки A1-6.1–6.4 пишутся параллельно: на них не опираемся, всё нужное из модуля введено здесь с переводом (куда, идти/ходить, ехать/ездить, пешком, как пройти, направления).
// Места (школа, парк, вокзал, остановка, рынок, лекция, работа …), транспорт (автобус, метро, машина), «в/на + где?» (A1-4) и «Что?» (A1-5: -а → -у, -я → -ю) — уже известны.
LESSON.vocab.sits=["Куда?","Идти, ходить, ехать, ездить","Как пройти?"];
LESSON.vocab.words=[
 ["куда'","qayerga?","where to?",0,0],
 ["идти'","(piyoda) bormoq — hozir, bir tomonga","to go (on foot) — now, one way",0,1],
 ["ходи'ть","(piyoda) qatnamoq — odatda, borib kelmoq","to go (on foot) — regularly, there and back",0,1],
 ["е'хать","(transportda) bormoq — hozir, bir tomonga","to go (by vehicle) — now, one way",0,1],
 ["е'здить","(transportda) qatnamoq — odatda, borib kelmoq","to go (by vehicle) — regularly, there and back",0,1],
 ["пешко'м","piyoda","on foot",0,1],
 ["домо'й","uyga","home (going home)",0,0],
 ["пря'мо","toʻgʻri","straight on",0,2],
 ["нале'во","chapga","to the left",0,2],
 ["напра'во","oʻngga","to the right",0,2],
 ["пло'щадь","maydon","square (in a city)",0,2],
 ["как пройти'","qanday borsam boʻladi? (yoʻl soʻrash)","how do I get to …? (asking the way)",0,2],
 ["далеко'","uzoq","far",0,2],
 ["бли'зко","yaqin","near, close",0,2],
 ["поверни'те","buriling","turn! (polite)",0,2]
];
// Основные слова (8): учить сначала. Остальные — дополнительные (читать, понимать).
LESSON.vocab.core=["куда","идти","ехать","пешком","домой","прямо","налево","направо"];

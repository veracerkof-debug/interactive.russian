// Словарь урока A2-13.3 «Письмо и открытка; итоговый тест A2» (итог модуля A2-13 «Всё вместе» и всего уровня A2, ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: письмо и открытка» (13 новых), 1 — «Повторите» (слова A1–A2-12).
// Новые (13): приглашение, благодарю, поздравление, желаю, здоровья / счастья / успехов (готовые формы), отзыв, скучаю, обнимаю, уважаемый, с уважением, до встречи, понравилось, приезжай(те).
// Повторите (A1–A2-12): письмо, открытка, адрес; дорогой, привет; спасибо, пожалуйста; приходи, пиши; ждать; подарок, праздник; гостиница, номер, завтрак; союзы потому что, чтобы, если, который; кто-нибудь, никто не, ничего не.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула урока (дословно в теории): «Дорого́й друг! — Спаси́бо за письмо́. — До встре́чи!»
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: письмо' и откры'тка", "Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["приглаше'ние", "taklifnoma, taklif (Спаси'бо за приглаше'ние! — Taklif uchun rahmat!)", "an invitation (Спаси'бо за приглаше'ние! — Thank you for the invitation!)", 0, 0],
 ["благодарю'", "rahmat aytaman (rasmiy) (Благодарю' вас за по'мощь. — Yordam uchun sizga rahmat aytaman.)", "I thank (formal) (Благодарю' вас за по'мощь. — I thank you for your help.)", 0, 0],
 ["поздравле'ние", "tabrik (Поздравля'ю с пра'здником! — Bayram bilan tabriklayman!)", "congratulations (Поздравля'ю с пра'здником! — Congratulations on the holiday!)", 0, 0],
 ["жела'ю", "tilayman (Жела'ю тебе' успе'хов. — Senga muvaffaqiyat tilayman.)", "I wish (Жела'ю тебе' успе'хов. — I wish you success.)", 0, 0],
 ["здоро'вья, сча'стья, успе'хов", "sogʻliq, baxt, muvaffaqiyat (tayyor shakllar) (Жела'ю вам здоро'вья и сча'стья. — Sizga sogʻliq va baxt tilayman.)", "health, happiness, success (ready forms) (Жела'ю вам здоро'вья и сча'стья. — I wish you health and happiness.)", 0, 0],
 ["о'тзыв", "fikr, sharh (Я пишу' о'тзыв о гости'нице. — Men mehmonxona haqida fikr yozyapman.)", "a review (Я пишу' о'тзыв о гости'нице. — I am writing a review of the hotel.)", 0, 0],
 ["скуча'ю", "sogʻinaman (Приве'т! Я скуча'ю. — Salom! Sogʻinyapman.)", "I miss (you) (Приве'т! Я скуча'ю. — Hi! I miss you.)", 0, 0],
 ["обнима'ю", "quchoqlayman (xat oxirida) (Обнима'ю! До встре'чи! — Quchoqlayman! Koʻrishguncha!)", "hugs (at the end of a letter) (Обнима'ю! До встре'чи! — Hugs! See you soon!)", 0, 0],
 ["уважа'емый, уважа'емая, уважа'емые", "hurmatli (Уважа'емые колле'ги! — Hurmatli hamkasblar!)", "dear (formal) (Уважа'емые колле'ги! — Dear colleagues!)", 0, 0],
 ["с уваже'нием", "hurmat bilan (rasmiy xat oxirida) (С уваже'нием, Ре'за. — Hurmat bilan, Reza.)", "respectfully, yours sincerely (С уваже'нием, Ре'за. — Respectfully, Reza.)", 0, 0],
 ["до встре'чи", "koʻrishguncha (До встре'чи в воскресе'нье! — Yakshanba kuni koʻrishguncha!)", "see you soon (До встре'чи в воскресе'нье! — See you on Sunday!)", 0, 0],
 ["понра'вилось", "yoqdi (Мне понра'вилось. — Menga yoqdi.)", "I liked it (Мне понра'вилось. — I liked it.)", 0, 0],
 ["приезжа'й, приезжа'йте", "kel, keling (boshqa shahardan) (Приезжа'й в Самарка'нд! — Samarqandga kel!)", "come (from another city) (Приезжа'й в Самарка'нд! — Come to Samarkand!)", 0, 0],
 ["письмо', откры'тка, а'дрес", "xat, otkrytka, manzil (Э'то откры'тка из Бухары'. — Bu Buxorodan otkrytka.)", "a letter, a postcard, an address (Э'то откры'тка из Бухары'. — This is a postcard from Bukhara.)", 0, 1],
 ["дорого'й, дорога'я, приве'т", "aziz, aziz, salom (Дорога'я Ноди'ра, приве'т! — Aziz Nodira, salom!)", "dear, dear, hi (Дорога'я Ноди'ра, приве'т! — Dear Nodira, hi!)", 0, 1],
 ["спаси'бо, пожа'луйста", "rahmat, iltimos (Спаси'бо за письмо'! — Xat uchun rahmat!)", "thank you, please (Спаси'бо за письмо'! — Thank you for the letter!)", 0, 1],
 ["приходи', приходи'те, пиши', пиши'те", "kel, keling, yoz, yozing (Приходи' в воскресе'нье. — Yakshanba kuni kel.)", "come, write (Приходи' в воскресе'нье. — Come on Sunday.)", 0, 1],
 ["ждать: жду, ждём", "kutmoq: kutaman, kutamiz (Мы ждём тебя'. — Seni kutamiz.)", "to wait: I wait, we wait (Мы ждём тебя'. — We are waiting for you.)", 0, 1],
 ["пода'рок, пра'здник", "sovgʻa, bayram (Спаси'бо за пода'рок! — Sovgʻa uchun rahmat!)", "a present, a holiday (Спаси'бо за пода'рок! — Thank you for the present!)", 0, 1],
 ["гости'ница, но'мер, за'втрак", "mehmonxona, xona, nonushta (В гости'нице вку'сный за'втрак. — Mehmonxonada mazali nonushta bor.)", "a hotel, a room, breakfast (В гости'нице вку'сный за'втрак. — The hotel has a tasty breakfast.)", 0, 1],
 ["потому' что, что'бы, е'сли, кото'рый", "chunki, ... uchun, agar, qaysiki (Я прие'ду, потому' что жду встре'чи. — Uchrashuvni kutganim uchun kelaman.)", "because, in order to, if, which (Я прие'ду, потому' что жду встре'чи. — I will come because I look forward to the meeting.)", 0, 1],
 ["кто'-нибудь, никто' не, ничего' не", "biror kishi, hech kim, hech narsa (Кто'-нибудь зна'ет а'дрес? — Manzilni biror kishi biladimi?)", "anyone, nobody, nothing (Кто'-нибудь зна'ет а'дрес? — Does anyone know the address?)", 0, 1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["приглаше'ние", "благодарю'", "о'тзыв", "с уваже'нием", "до встре'чи", "понра'вилось"];

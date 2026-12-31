// Словарь урока A2-12.2 «Никто, ничего, нигде, никогда» (модуль A2-12 «Кто-то и никто», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков A1–A2-11).
// Новые (12): никто, ничего, никого, никому, ни с кем, нигде, стучать, звонок, пропасть, увидеть, тишина, закрыть.
// Повторите: тихо, пусто, найти, помочь (помог, помогла), адрес, никогда, никуда, нет / не было, все / всё / всегда, знать, видеть, звонить, ключ / сумка, стол / диван, холодильник, дверь, выходной, кафе / вокзал, дома / один.
// Слова «кто-то», «-нибудь» из параллельных уроков модуля здесь не используются; уроки модуля друг на друга не опираются. Вложенных скобок нет (движок обрезает перевод по первой «)»).
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["никто'", "hech kim (Никто' не звони'л. — Hech kim qoʻngʻiroq qilmadi)", "nobody, no one (Никто' не звони'л. — Nobody called)", 0, 0],
 ["ничего'", "hech narsa (Я ничего' не зна'ю. — Men hech narsa bilmayman)", "nothing, not anything (Я ничего' не зна'ю. — I do not know anything)", 0, 0],
 ["никого'", "hech kimni (Я никого' не ви'жу. — Men hech kimni koʻrmayapman)", "not anyone (Я никого' не ви'жу. — I do not see anyone)", 0, 0],
 ["никому'", "hech kimga (Я никому' не звоню'. — Men hech kimga qoʻngʻiroq qilmayapman)", "to nobody (Я никому' не звоню'. — I am not calling anyone)", 0, 0],
 ["ни с кем", "hech kim bilan (Я ни с кем не говорю'. — Men hech kim bilan gaplashmayapman)", "with nobody (Я ни с кем не говорю'. — I am not talking to anyone)", 0, 0],
 ["нигде'", "hech qayerda (Мы нигде' не бы'ли. — Biz hech qayerda boʻlmadik)", "in no place, nowhere (Мы нигде' не бы'ли. — We have not been anywhere)", 0, 0],
 ["стуча'ть, стучу', стучи'т; стуча'л, стуча'ла", "taqillatmoq (Никто' не стучи'т. — Hech kim taqillatmayapti)", "to knock (Никто' не стучи'т. — Nobody is knocking)", 0, 0],
 ["звоно'к", "eshik qoʻngʻirogʻi (Звонка' нет. — Qoʻngʻiroq yoʻq)", "a doorbell, a ring (Звонка' нет. — There is no doorbell)", 0, 0],
 ["пропа'сть, пропаду'; пропа'л, пропа'ла", "yoʻqolmoq (Ключ пропа'л. — Kalit yoʻqoldi)", "to get lost, to disappear (Ключ пропа'л. — The key is lost)", 0, 0],
 ["уви'деть, уви'жу; уви'дел, уви'дела", "koʻrib qolmoq (Ахма'д никого' не уви'дел. — Ahmad hech kimni koʻrmadi)", "to catch sight of (Ахма'д никого' не уви'дел. — Ahmad did not see anyone)", 0, 0],
 ["тишина'", "sukunat (В до'ме тишина'. — Uyda sukunat)", "silence (В до'ме тишина'. — There is silence at home)", 0, 0],
 ["закры'ть, закро'й, закро'йте", "yopmoq (Закро'й дверь! — Eshikni yop!)", "to close (Закро'й дверь! — Close the door!)", 0, 0],
 ["никогда'", "hech qachon (Ре'за никогда' не пьёт ко'фе. — Reza hech qachon qahva ichmaydi)", "never (Ре'за никогда' не пьёт ко'фе. — Reza never drinks coffee)", 0, 1],
 ["никуда'", "hech qayerga (Алише'р никуда' не идёт. — Alisher hech qayerga bormayapti)", "to no place, nowhere (Алише'р никуда' не идёт. — Alisher is not going anywhere)", 0, 1],
 ["ти'хо", "tinch (В до'ме ти'хо. — Uyda tinch)", "quiet (В до'ме ти'хо. — It is quiet at home)", 0, 1],
 ["пу'сто", "boʻsh (В су'мке пу'сто. — Sumka boʻsh)", "empty (В су'мке пу'сто. — The bag is empty)", 0, 1],
 ["найти', найду', найдёт; нашёл, нашла'", "topmoq (Ноди'ра нашла' ключ. — Nodira kalitni topdi)", "to find (Ноди'ра нашла' ключ. — Nodira found the key)", 0, 1],
 ["помо'чь, помогу', помо'жет; помо'г, помогла'", "yordam bermoq (Ахма'д помо'г Ноди'ре. — Ahmad Nodiraga yordam berdi)", "to help (Ахма'д помо'г Ноди'ре. — Ahmad helped Nodira)", 0, 1],
 ["а'дрес", "manzil (Никто' не зна'ет а'дрес. — Hech kim manzilni bilmaydi)", "an address (Никто' не зна'ет а'дрес. — Nobody knows the address)", 0, 1],
 ["все, всё, всегда'", "hamma, hamma narsa, doim (Все пришли'. — Hamma keldi)", "everyone, everything, always (Все пришли'. — Everyone came)", 0, 1],
 ["нет, не бы'ло", "yoʻq, yoʻq edi (До'ма никого' нет. — Uyda hech kim yoʻq)", "there is no, there was no (До'ма никого' нет. — Nobody is at home)", 0, 1],
 ["знать, зна'ю, зна'ет", "bilmoq (Никто' не зна'ет. — Hech kim bilmaydi)", "to know (Никто' не зна'ет. — Nobody knows)", 0, 1],
 ["ви'деть, ви'жу, ви'дит", "koʻrmoq (Я ви'жу ключ. — Men kalitni koʻryapman)", "to see (Я ви'жу ключ. — I see the key)", 0, 1],
 ["звони'ть, звони'т", "qoʻngʻiroq qilmoq (Ахма'д звони'т. — Ahmad qoʻngʻiroq qilyapti)", "to call (Ахма'д звони'т. — Ahmad is calling)", 0, 1],
 ["ключ, су'мка", "kalit, sumka (Где ключ? — Kalit qayerda?)", "a key, a bag (Где ключ? — Where is the key?)", 0, 1],
 ["стол, дива'н", "stol, divan (Ключ лежи'т на дива'не. — Kalit divanda yotibdi)", "a table, a sofa (Ключ лежи'т на дива'не. — The key is on the sofa)", 0, 1],
 ["холоди'льник", "muzlatgich (В холоди'льнике ничего' нет. — Muzlatgichda hech narsa yoʻq)", "a fridge (В холоди'льнике ничего' нет. — There is nothing in the fridge)", 0, 1],
 ["дверь", "eshik (Никто' не стучи'т в дверь. — Hech kim eshikni taqillatmayapti)", "a door (Никто' не стучи'т в дверь. — Nobody is knocking at the door)", 0, 1],
 ["выходно'й", "dam olish kuni (Сего'дня выходно'й. — Bugun dam olish kuni)", "a day off (Сего'дня выходно'й. — Today is a day off)", 0, 1],
 ["кафе', вокза'л", "kafe, vokzal (Кейт в кафе'. — Keyt kafede)", "a cafe, a station (Кейт в кафе'. — Kate is in the cafe)", 0, 1],
 ["до'ма, оди'н, одна'", "uyda, yolgʻiz (Алише'р до'ма оди'н. — Alisher uyda yolgʻiz)", "at home, alone (Алише'р до'ма оди'н. — Alisher is alone at home)", 0, 1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["никто'", "ничего'", "никого'", "никому'", "нигде'", "ни с кем"];

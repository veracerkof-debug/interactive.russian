// Словарь урока A2-12.1 «Кто-то, что-нибудь, где-нибудь» (модуль A2-12 «Кто-то и никто», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков A1–A2-11).
// Новые (14): кто-то, что-то, где-то, куда-то, когда-то, какой-то; кто-нибудь, что-нибудь, где-нибудь, куда-нибудь, когда-нибудь; готовые формы: кому-то/кому-нибудь, кого-то/кого-нибудь, с кем-то/с кем-нибудь/о ком-то/чем-нибудь.
// Повторите (14): звонить, письмо/дверь, ключ/сумка, телефон/очки, видеть, купить, искать, положить, открыть, принести/помочь, спросить/сказать, знать, пошёл/ушёл/уехал, кафе/магазин.
// Единая формула модуля (дословно в теории): «Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.» Здесь только -то и -нибудь: отрицательные местоимения и безличные предложения — в других уроках модуля.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения — апостроф после гласной, при показе — U+0301. Слова с «ё» и односложные знака не получают; в составных словах знак стоит на первой части (кто'-то).
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["кто'-то","kimdir (Кто'-то звони'л. — Kimdir qoʻngʻiroq qildi)","someone (Кто'-то звони'л. — Someone called)",0,0],
 ["что'-то","nimadir (Я что'-то слы'шу. — Men nimadir eshityapman)","something (Я что'-то слы'шу. — I can hear something)",0,0],
 ["где'-то","qayerdadir (Мой ключ где'-то лежи'т. — Mening kalitim qayerdadir yotibdi)","somewhere, in some place (Мой ключ где'-то лежи'т. — My key is lying somewhere)",0,0],
 ["куда'-то","qayergadir (Ахма'д куда'-то ушёл. — Ahmad qayergadir ketdi)","to somewhere, off somewhere (Ахма'д куда'-то ушёл. — Ahmad went off somewhere)",0,0],
 ["когда'-то","qachonlardir, bir paytlar (Ноди'ра когда'-то чита'ла э'ту кни'гу. — Nodira bir paytlar bu kitobni oʻqigan)","once, at some time (Ноди'ра когда'-то чита'ла э'ту кни'гу. — Nodira read this book once)",0,0],
 ["како'й-то, кака'я-то","qandaydir (Како'й-то челове'к звони'л в дверь. — Qandaydir odam eshik qoʻngʻirogʻini bosdi)","some, a certain (Како'й-то челове'к звони'л в дверь. — Some man rang the doorbell)",0,0],
 ["кто'-нибудь","birov, kimdir (Кто'-нибудь зна'ет отве'т? — Birov javobni biladimi?)","anyone, whoever (Кто'-нибудь зна'ет отве'т? — Does anyone know the answer?)",0,0],
 ["что'-нибудь","biror narsa (Купи' что'-нибудь. — Biror narsa sotib ol)","anything, whatever (Купи' что'-нибудь. — Buy something)",0,0],
 ["где'-нибудь","biror joyda (Здесь где'-нибудь есть кафе'? — Bu yerda biror joyda kafe bormi?)","anywhere, in any place (Здесь где'-нибудь есть кафе'? — Is there a cafe anywhere here?)",0,0],
 ["куда'-нибудь","biror joyga (Дава'й куда'-нибудь пойдём! — Qani, biror joyga boraylik!)","to anywhere, to some place (Дава'й куда'-нибудь пойдём! — Let us go somewhere!)",0,0],
 ["когда'-нибудь","qachondir, biror kuni (Когда'-нибудь я пое'ду в Бухару'. — Qachondir Buxoroga boraman)","some day, ever (Когда'-нибудь я пое'ду в Бухару'. — Some day I will go to Bukhara)",0,0],
 ["кому'-то, кому'-нибудь","kimgadir, birovga (Ноди'ра кому'-то звони'т. — Nodira kimgadir qoʻngʻiroq qilyapti)","to someone, to anyone (Ноди'ра кому'-то звони'т. — Nodira is calling someone)",0,0],
 ["кого'-то, кого'-нибудь","kimnidir, birovni (Спроси' кого'-нибудь. — Birovdan soʻra)","someone, anyone (Спроси' кого'-нибудь. — Ask someone)",0,0],
 ["с ке'м-то, с ке'м-нибудь, о ко'м-то, че'м-нибудь","kim bilandir; kim haqidadir; biror narsa bilan (Он с ке'м-то говори'т. — U kim bilandir gaplashyapti)","with someone, about someone, with anything (Он с ке'м-то говори'т. — He is talking with someone)",0,0],
 ["звони'ть, звони'т, позвони'","qoʻngʻiroq qilmoq (Ахма'д звони'т. — Ahmad qoʻngʻiroq qilyapti)","to call (Ахма'д звони'т. — Ahmad is calling)",0,1],
 ["письмо', дверь","xat, eshik (Письмо' у две'ри. — Xat eshik yonida)","a letter, a door (Письмо' у две'ри. — A letter by the door)",0,1],
 ["ключ, су'мка","kalit, sumka (Где ключ? — Kalit qayerda?)","a key, a bag (Где ключ? — Where is the key?)",0,1],
 ["телефо'н, очки'","telefon, koʻzoynak (Мой телефо'н здесь. — Mening telefonim shu yerda)","a phone, glasses (Мой телефо'н здесь. — My phone is here)",0,1],
 ["ви'деть, ви'дел","koʻrmoq (Ахма'д ви'дел Кейт. — Ahmad Keytni koʻrdi)","to see (Ахма'д ви'дел Кейт. — Ahmad saw Kate)",0,1],
 ["купи'ть, купи'л","sotib olmoq (Ахма'д купи'л кни'гу. — Ahmad kitob sotib oldi)","to buy (Ахма'д купи'л кни'гу. — Ahmad bought a book)",0,1],
 ["иска'ть, и'щет","qidirmoq (Алише'р и'щет ключ. — Alisher kalitni qidiryapti)","to look for (Алише'р и'щет ключ. — Alisher is looking for the key)",0,1],
 ["положи'ть, положи'л","qoʻymoq (Он положи'л письмо' на стол. — U xatni stolga qoʻydi)","to put (Он положи'л письмо' на стол. — He put the letter on the table)",0,1],
 ["откры'ть, откры'л","ochmoq (Ре'за откры'л окно'. — Reza oynani ochdi)","to open (Ре'за откры'л окно'. — Reza opened the window)",0,1],
 ["принести', помо'чь","olib kelmoq, yordam bermoq (Кейт мо'жет помо'чь. — Keyt yordam bera oladi)","to bring, to help (Кейт мо'жет помо'чь. — Kate can help)",0,1],
 ["спроси'ть, сказа'ть","soʻramoq, aytmoq (Спроси' Ноди'ру. — Nodiradan soʻra)","to ask, to say (Спроси' Ноди'ру. — Ask Nodira)",0,1],
 ["знать, зна'ет","bilmoq (Кейт зна'ет Ре'зу. — Keyt Rezani biladi)","to know (Кейт зна'ет Ре'зу. — Kate knows Reza)",0,1],
 ["пошёл, ушёл, уе'хал","ketdi (Он ушёл. — U ketdi)","went, left (Он ушёл. — He went away)",0,1],
 ["кафе', магази'н","kafe, doʻkon (Кафе' ря'дом. — Kafe yaqin)","a cafe, a shop (Кафе' ря'дом. — The cafe is near)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=LESSON.vocab.words.slice(0,7).map(w=>w[0]).concat([LESSON.vocab.words[7][0]]);

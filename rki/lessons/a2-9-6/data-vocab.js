LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-9.6 «Пришёл — ушёл, вошёл — вышел» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: пришёл — ушёл» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (14): приходить / прийти; пришёл, пришла, пришли; уходить / уйти; ушёл, ушла, ушли; входить / войти; вошёл, вошла, вошли; выходить / выйти; вышел, вышла, вышли; приезжать / приехать; приехал, приехала, приехали; уезжать / уехать; уехал, уехала, уехали; вход; выход. Пара — это инфинитив обоих видов; формы прошедшего времени — отдельные записи (готовые пары, без спряжения настоящего и будущего).
// Слово «приходить» известно из A2-6.4 только в командах «приходи, приходите»; здесь — инфинитив и прошедшее время (новые формы). Приставки по-, пере-, про-, за- не вводятся.
// Повторите (14): вокзал, поезд, автобус, пассажир, комната, дверь, домой, пешком, наконец, вдруг, каждый день, всегда, здесь, из / с.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301; односложные слова (вход, вышел с «ё» и т. п.) без знака.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: пришёл — ушёл","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["приходи'ть / прийти'","kelmoq (Алише'р пришёл домо'й. — Alisher uyga keldi)","to come on foot (Алише'р пришёл домо'й. — Alisher came home)",0,0],
 ["пришёл, пришла', пришли'","keldi (Ноди'ра пришла' домо'й. — Nodira uyga keldi)","came (Ноди'ра пришла' домо'й. — Nodira came home)",0,0],
 ["уходи'ть / уйти'","ketmoq (Алише'р ушёл в шко'лу. — Alisher maktabga ketdi)","to leave on foot (Алише'р ушёл в шко'лу. — Alisher left for school)",0,0],
 ["ушёл, ушла', ушли'","ketdi (Ноди'ра ушла' в университе'т. — Nodira universitetga ketdi)","left (Ноди'ра ушла' в университе'т. — Nodira left for the university)",0,0],
 ["входи'ть / войти'","kirmoq (Ахма'д вошёл в ко'мнату. — Ahmad xonaga kirdi)","to go in, to enter (Ахма'д вошёл в ко'мнату. — Ahmad went into the room)",0,0],
 ["вошёл, вошла', вошли'","kirdi (Мы вошли' в авто'бус. — Biz avtobusga kirdik)","went in (Мы вошли' в авто'бус. — We got on the bus)",0,0],
 ["выходи'ть / вы'йти","chiqmoq (Ахма'д вы'шел из ко'мнаты. — Ahmad xonadan chiqdi)","to go out, to get off (Ахма'д вы'шел из ко'мнаты. — Ahmad went out of the room)",0,0],
 ["вы'шел, вы'шла, вы'шли","chiqdi (Пассажи'ры вы'шли из по'езда. — Yoʻlovchilar poyezddan chiqdi)","went out (Пассажи'ры вы'шли из по'езда. — The passengers got off the train)",0,0],
 ["приезжа'ть / прие'хать","transportda kelmoq (Кейт прие'хала из Ташке'нта. — Keyt Toshkentdan keldi)","to arrive by transport (Кейт прие'хала из Ташке'нта. — Kate arrived from Tashkent)",0,0],
 ["прие'хал, прие'хала, прие'хали","transportda keldi (Ахма'д прие'хал на по'езде. — Ahmad poyezdda keldi)","arrived (Ахма'д прие'хал на по'езде. — Ahmad arrived by train)",0,0],
 ["уезжа'ть / уе'хать","transportda ketmoq (Ахма'д уе'хал в Ташке'нт. — Ahmad Toshkentga ketdi)","to leave by transport (Ахма'д уе'хал в Ташке'нт. — Ahmad left for Tashkent)",0,0],
 ["уе'хал, уе'хала, уе'хали","transportda ketdi (Мы уе'хали на по'езде. — Biz poyezdda ketdik)","left (Мы уе'хали на по'езде. — We left by train)",0,0],
 ["вход","kirish (Вход здесь. — Kirish shu yerda)","an entrance (Вход здесь. — The entrance is here)",0,0],
 ["вы'ход","chiqish (Вы'ход там. — Chiqish u yerda)","an exit (Вы'ход там. — The exit is there)",0,0],
 ["вокза'л / на вокза'ле","vokzal (Мы на вокза'ле. — Biz vokzaldamiz)","a station (Мы на вокза'ле. — We are at the station)",0,1],
 ["по'езд / на по'езде","poyezd (Ахма'д на по'езде. — Ahmad poyezdda)","a train (Ахма'д на по'езде. — Ahmad is on the train)",0,1],
 ["авто'бус / на авто'бусе","avtobus (Мы на авто'бусе. — Biz avtobusdamiz)","a bus (Мы на авто'бусе. — We are on the bus)",0,1],
 ["пассажи'р","yoʻlovchi (Пассажи'р на вокза'ле. — Yoʻlovchi vokzalda)","a passenger (Пассажи'р на вокза'ле. — The passenger is at the station)",0,1],
 ["ко'мната / в ко'мнате","xona (Ахма'д в ко'мнате. — Ahmad xonada)","a room (Ахма'д в ко'мнате. — Ahmad is in the room)",0,1],
 ["дверь","eshik (Дверь здесь. — Eshik shu yerda)","a door (Дверь здесь. — The door is here)",0,1],
 ["домо'й","uyga (Я иду' домо'й. — Men uyga ketyapman)","home, going home (Я иду' домо'й. — I am going home)",0,1],
 ["пешко'м","piyoda (Мы идём пешко'м. — Biz piyoda ketyapmiz)","on foot (Мы идём пешко'м. — We are walking)",0,1],
 ["наконе'ц","nihoyat (Наконе'ц по'езд пришёл. — Nihoyat poyezd keldi)","at last (Наконе'ц по'езд пришёл. — At last the train came)",0,1],
 ["вдруг","birdan (Вдруг ма'ма пришла'. — Birdan onam keldi)","suddenly (Вдруг ма'ма пришла'. — Suddenly mother came)",0,1],
 ["ка'ждый день","har kuni (Ка'ждый день я до'ма. — Har kuni men uydaman)","every day (Ка'ждый день я до'ма. — Every day I am at home)",0,1],
 ["всегда'","doim (Он всегда' до'ма. — U doim uyda)","always (Он всегда' до'ма. — He is always at home)",0,1],
 ["здесь","shu yerda (Ахма'д здесь. — Ahmad shu yerda)","here (Ахма'д здесь. — Ahmad is here)",0,1],
 ["из / с","dan (из шко'лы, с вокза'ла — maktabdan, vokzaldan)","from, out of (из шко'лы, с вокза'ла — from school, from the station)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["приходи'ть / прийти'","уходи'ть / уйти'","входи'ть / войти'","выходи'ть / вы'йти","приезжа'ть / прие'хать","уезжа'ть / уе'хать"];

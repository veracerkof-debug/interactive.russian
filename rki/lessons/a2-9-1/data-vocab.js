LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-9.1 «Шёл — ходил, ехал — ездил» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков, в том числе ходил/ездил из A1-8.2 и глаголы идти/ехать из A1-6).
// Новые (13): идти (шёл, шла, шли), ехать (ехал, ехала, ехали), по дороге, в это время, в одну сторону, туда и обратно, опоздать (опоздал, опоздала), вернуться (вернулся, вернулась), отправиться (отправился — слово формулы модуля), несколько раз, в прошлом году, шёл дождь / шёл снег, случайно.
// Повторите (13): ходить (ходил, ходила, ходили — A1-8.2), ездить (ездил, ездила, ездили — A1-8.2), вчера, каждый день, часто / иногда / всегда, раньше, на автобусе / на метро / на поезде, пешком, домой, встретить (A2-4), вдруг (A2-4), вокзал, был / была.
// Правило образования исчерпывающе не даётся: прошедшее время идти — шёл, шла, шли; ехать — ехал, ехала, ехали; ходить и ездить — готовые формы из A1-8.2. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["идти': шёл, шла, шли","piyoda bormoq, ketmoq: piyoda ketayotgan edi (Вчера' я шёл в шко'лу. — Kecha men maktabga ketayotgan edim)","to go on foot: was going (Вчера' я шёл в шко'лу. — Yesterday I was walking to school)",0,0],
 ["е'хать: е'хал, е'хала, е'хали","transportda bormoq: ketayotgan edi (Он е'хал на метро'. — U metroda ketayotgan edi)","to go by transport: was going (Он е'хал на метро'. — He was going by metro)",0,0],
 ["по доро'ге","yoʻlda (По доро'ге в шко'лу я встре'тил дру'га. — Maktabga ketayotib yoʻlda doʻstimni uchratdim)","on the way (По доро'ге в шко'лу я встре'тил дру'га. — On the way to school I met a friend)",0,0],
 ["в э'то вре'мя","shu paytda (В э'то вре'мя Ахма'д е'хал на по'езде. — Shu paytda Ahmad poyezdda ketayotgan edi)","at that time (В э'то вре'мя Ахма'д е'хал на по'езде. — At that time Ahmad was going by train)",0,0],
 ["в одну' сто'рону","bir tomonga (Биле'т в одну' сто'рону. — Bir tomonlama chipta)","one way (Биле'т в одну' сто'рону. — A one-way ticket)",0,0],
 ["туда' и обра'тно","borib-kelish (Биле'т туда' и обра'тно. — Borib-kelish chiptasi)","there and back (Биле'т туда' и обра'тно. — A return ticket)",0,0],
 ["опозда'ть: опозда'л, опозда'ла","kechikmoq (Я опозда'л на авто'бус. — Men avtobusga kechikdim)","to be late: was late (Я опозда'л на авто'бус. — I missed the bus)",0,0],
 ["верну'ться: верну'лся, вернула'сь","qaytmoq (Ахма'д верну'лся из Ташке'нта. — Ahmad Toshkentdan qaytdi)","to come back: came back (Ахма'д верну'лся из Ташке'нта. — Ahmad came back from Tashkent)",0,0],
 ["отпра'виться: отпра'вился","yoʻlga chiqmoq (Ахма'д отпра'вился в Ташке'нт. — Ahmad Toshkentga yoʻlga chiqdi)","to set off (Ахма'д отпра'вился в Ташке'нт. — Ahmad set off for Tashkent)",0,0],
 ["не'сколько раз","bir necha marta (Кейт не'сколько раз е'здила в Самарка'нд. — Keyt bir necha marta Samarqandga borib kelgan)","several times (Кейт не'сколько раз е'здила в Самарка'нд. — Kate went to Samarkand several times)",0,0],
 ["в про'шлом году'","oʻtgan yili (В про'шлом году' Ахма'д е'здил в Ташке'нт. — Oʻtgan yili Ahmad Toshkentga borib kelgan)","last year (В про'шлом году' Ахма'д е'здил в Ташке'нт. — Last year Ahmad went to Tashkent)",0,0],
 ["шёл дождь, шёл снег","yomgʻir yogʻdi, qor yogʻdi (Вчера' шёл дождь. — Kecha yomgʻir yogʻdi)","it was raining, it was snowing (Вчера' шёл дождь. — It rained yesterday)",0,0],
 ["случа'йно","tasodifan (Алише'р случа'йно встре'тил Ахма'да. — Alisher tasodifan Ahmadni uchratdi)","by chance (Алише'р случа'йно встре'тил Ахма'да. — Alisher met Ahmad by chance)",0,0],
 ["ходи'ть: ходи'л, ходи'ла, ходи'ли","borib kelmoq, piyoda yurmoq: borib keldi (Я ходи'л в парк. — Men parkka borib keldim)","to go on foot and come back: went (Я ходи'л в парк. — I went to the park and came back)",0,1],
 ["е'здить: е'здил, е'здила, е'здили","transportda borib kelmoq: borib keldi (Он е'здил в Ташке'нт. — U Toshkentga borib keldi)","to go by transport and come back: went (Он е'здил в Ташке'нт. — He went to Tashkent and came back)",0,1],
 ["вчера'","kecha (Вчера' я шёл домо'й. — Kecha men uyga ketayotgan edim)","yesterday (Вчера' я шёл домо'й. — Yesterday I was walking home)",0,1],
 ["ка'ждый день","har kuni (Я ходи'л в шко'лу ка'ждый день. — Men har kuni maktabga borardim)","every day (Я ходи'л в шко'лу ка'ждый день. — I went to school every day)",0,1],
 ["ча'сто, иногда', всегда'","tez-tez, baʼzan, doim (Мы ча'сто ходи'ли в кино'. — Biz tez-tez kinoga borardik)","often, sometimes, always (Мы ча'сто ходи'ли в кино'. — We often went to the cinema)",0,1],
 ["ра'ньше","ilgari (Ра'ньше Кейт е'здила в Самарка'нд. — Ilgari Keyt Samarqandga borib turardi)","earlier, before (Ра'ньше Кейт е'здила в Самарка'нд. — Kate used to go to Samarkand)",0,1],
 ["на авто'бусе, на метро', на по'езде","avtobusda, metroda, poyezdda (Ноди'ра е'хала на авто'бусе. — Nodira avtobusda ketayotgan edi)","by bus, by metro, by train (Ноди'ра е'хала на авто'бусе. — Nodira was going by bus)",0,1],
 ["пешко'м","piyoda (У'тром я шла пешко'м. — Ertalab men piyoda ketayotgan edim)","on foot (У'тром я шла пешко'м. — In the morning I was walking)",0,1],
 ["домо'й","uyga (Ве'чером я е'хала домо'й. — Kechqurun men uyga ketayotgan edim)","home, to home (Ве'чером я е'хала домо'й. — In the evening I was going home)",0,1],
 ["встре'тить: встре'тил, встре'тила","uchratmoq (По доро'ге я встре'тил Ахма'да. — Yoʻlda Ahmadni uchratdim)","to meet: met (По доро'ге я встре'тил Ахма'да. — On the way I met Ahmad)",0,1],
 ["вдруг","birdan (Вдруг я встре'тил дру'га. — Birdan doʻstimni uchratdim)","suddenly (Вдруг я встре'тил дру'га. — Suddenly I met a friend)",0,1],
 ["вокза'л","vokzal (Ноди'ра шла на вокза'л. — Nodira vokzalga ketayotgan edi)","a railway station (Ноди'ра шла на вокза'л. — Nodira was walking to the station)",0,1],
 ["был, была'","edi, boʻldi (Я был в Ташке'нте. — Men Toshkentda boʻlganman)","was (Я был в Ташке'нте. — I was in Tashkent)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["идти': шёл, шла, шли","е'хать: е'хал, е'хала, е'хали","по доро'ге","в э'то вре'мя","туда' и обра'тно","в одну' сто'рону"];

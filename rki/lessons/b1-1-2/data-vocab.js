// Словарь урока B1-1.2 «Прилагательные и местоимения в падежах» (модуль B1-1 «Падежи: система»), ступень Л2: [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–A2-13: мой, твой, наш, ваш, свой; этот, тот, весь, который; прилагательные; существительные; предлоги; вопросы падежей; глаголы).
// Новые (12): одолжить, вернуть, пользоваться, довольный, бумага, ноутбук, папка, этаж, лифт, личный, будущий, тот (сверены по data-vocab.js и по всем файлам уроков A1-0…A2-13.3 и по b1-1-1, b1-1-3…5). «Советовать» и «скучать» — уже известные (A2-5.3, A2-13.3): «повторите». «Группа» — «новое» в B1-1.3: здесь «повторите». «Склоняться» — «новое» в B1-1.1: здесь «повторите».
// Повторите: мой, твой, наш, ваш, свой; этот, тот, весь, который; новый, синий, хороший, большой; брат, сестра, друг, подруга, дети; в, на; из, с; к, по; о; кому, кого, кем, о ком; звонить, помогать, любить, верить, ждать
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: глаго'лы и слова'","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["одолжи'ть / одолжу', одолжи'т, одолжи'","qarzga bermoq, vaqtincha bermoq (Ноди'ра одолжи'т Ахма'ду свой ноутбу'к. — Nodira Ahmadga oʻz noutbukini qarzga beradi)","to lend (Ноди'ра одолжи'т Ахма'ду свой ноутбу'к. — Nodira will lend Ahmad her laptop)",0,0],
 ["верну'ть / верну', вернёт, верни'","qaytarmoq, qaytarib bermoq (Ахма'д вернёт Ноди'ре ноутбу'к ве'чером. — Ahmad kechqurun Nodiraga noutbukni qaytaradi)","to give back (Ахма'д вернёт Ноди'ре ноутбу'к ве'чером. — Ahmad will give Nodira the laptop back in the evening)",0,0],
 ["по'льзоваться / по'льзуюсь, по'льзуется","foydalanmoq (nima bilan? — твори'тельный) (Я по'льзуюсь э'тим ноутбу'ком. — Men bu noutbukdan foydalanaman)","to use (+ the instrumental) (Я по'льзуюсь э'тим ноутбу'ком. — I use this laptop)",0,0],
 ["бума'га, бума'ги","qogʻoz, hujjat (Все мои' бума'ги в па'пке. — Mening barcha qogʻozlarim papkada)","a paper, a document (Все мои' бума'ги в па'пке. — All my papers are in the folder)",0,0],
 ["ноутбу'к","noutbuk (Мой ноутбу'к до'ма. — Mening noutbukim uyda)","a laptop (Мой ноутбу'к до'ма. — My laptop is at home)",0,0],
 ["па'пка","papka (Докуме'нты в мое'й па'пке. — Hujjatlar mening papkamda)","a folder (Докуме'нты в мое'й па'пке. — The documents are in my folder)",0,0],
 ["лифт","lift (Лифт там. — Lift oʻsha yerda)","a lift, an elevator (Лифт там. — The lift is there)",0,0],
 ["эта'ж","qavat (Отде'л на второ'м этаже'. — Boʻlim ikkinchi qavatda)","a floor (Отде'л на второ'м этаже'. — The department is on the second floor)",0,0],
 ["дово'льный / дово'лен, дово'льна","mamnun (чем? — твори'тельный) (Ахма'д дово'лен свои'м ноутбу'ком. — Ahmad oʻz noutbukidan mamnun)","satisfied, pleased (чем? — the instrumental) (Ахма'д дово'лен свои'м ноутбу'ком. — Ahmad is pleased with his laptop)",0,0],
 ["тот, та, то, те","anavi, oʻsha (Тот дом но'вый. — Anavi uy yangi)","that, those (Тот дом но'вый. — That house is new)",0,0],
 ["ли'чный","shaxsiy (Э'то мой ли'чный ноутбу'к. — Bu mening shaxsiy noutbukim)","personal (Э'то мой ли'чный ноутбу'к. — This is my personal laptop)",0,0],
 ["бу'дущий","boʻlajak (Ноди'ра — бу'дущая учи'тельница. — Nodira — boʻlajak oʻqituvchi)","future (Ноди'ра — бу'дущая учи'тельница. — Nodira is a future teacher)",0,0],
 ["сове'товать / сове'тую, сове'тует","maslahat bermoq (кому'? — да'тельный) (Я сове'тую моему' дру'гу чита'ть. — Men doʻstimga oʻqishni maslahat beraman)","to advise (кому'? — the dative) (Я сове'тую моему' дру'гу чита'ть. — I advise my friend to read)",0,1],
 ["скуча'ть / скуча'ю, скуча'ет","sogʻinmoq (по кому'? — по + да'тельный) (Я скуча'ю по на'шей ба'бушке. — Men buvimizni sogʻinaman)","to miss (по кому'? — по + the dative) (Я скуча'ю по на'шей ба'бушке. — I miss our grandmother)",0,1],
 ["склоня'ться / склоня'ется, склоня'ются","turlanmoq, kelishiklar boʻyicha oʻzgarmoq (Сло'во склоня'ется. — Soʻz turlanadi)","to be declined, to change by case (Сло'во склоня'ется. — The word is declined)",0,1],
 ["мой, твой, наш, ваш, свой","mening, sening, bizning, sizning, oʻz (Э'то мой брат. — Bu mening ukam)","my, your, our, your, one's own (Э'то мой брат. — This is my brother)",0,1],
 ["э'тот, весь, кото'рый","bu, butun, qaysiki (Э'тот дом ста'рый. — Bu uy eski)","this, all, which (Э'тот дом ста'рый. — This house is old)",0,1],
 ["но'вый, си'ний, хоро'ший, большо'й","yangi, koʻk, yaxshi, katta (Э'то но'вый дом. — Bu yangi uy)","new, dark blue, good, big (Э'то но'вый дом. — This is a new house)",0,1],
 ["брат, сестра', друг, подру'га, де'ти, гру'ппа","aka yoki uka, opa yoki singil, doʻst, dugona, bolalar, guruh (Э'то мои' де'ти. — Bular mening bolalarim)","a brother, a sister, a friend, a friend (female), children, a group (Э'то мои' де'ти. — These are my children)",0,1],
 ["в, на; из, с; к, по; о","predloglar: «в, на» — qayerda, qayerga; «из, с» — qayerdan; «к, по» — kimga; «о» — kim haqida","prepositions: «в, на» — where, where to; «из, с» — from; «к, по» — to; «о» — about",0,1],
 ["кому'? кого'? кем? о ком?","kimga? kimni? kim bilan? kim haqida?","to whom? whom? with whom? about whom?",0,1],
 ["звони'ть, помога'ть, люби'ть, ве'рить, ждать","qoʻngʻiroq qilmoq, yordam bermoq, sevmoq, ishonmoq, kutmoq (Я звоню' дру'гу. — Men doʻstimga qoʻngʻiroq qilaman)","to call, to help, to love, to trust, to wait (Я звоню' дру'гу. — I call my friend)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["одолжи'ть / одолжу', одолжи'т, одолжи'","верну'ть / верну', вернёт, верни'","по'льзоваться / по'льзуюсь, по'льзуется","дово'льный / дово'лен, дово'льна","бума'га, бума'ги"];

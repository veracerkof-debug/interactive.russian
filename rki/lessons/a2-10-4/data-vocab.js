// Словарь урока A2-10.4 «Должен, рад, нужен: описание людей» (итог модуля A2-10 «Какой? Лучше?», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: описание людей» (новые), 1 — «Повторите» (слова A1–A2-9), 2 — «Итог модуля» (готовые модели из уроков 10.1–10.3, только для итоговой таблицы и комплексного упражнения).
// Новые (14): должен / должна / должны, рад / рада / рады (новая форма «рады»), согласен / согласна / согласны, спокойный, внимательный, строгий, вежливый, волосы, глаза, внешность, характер, помочь, короткий, невысокий.
// Повторите (A1–A2-9): высокий, молодой, красивый; добрый, умный, весёлый; низкий (новое в 10.2, о вещах); тёмный, светлый, длинный (новое в 10.3); шумный, тихий; нужен / нужна / нужно / нужны (A2-6); готов (A2-4); продавец, покупатель, куртка; тетрадь, ручка, словарь; красный, синий, тёплый; друг, подруга.
// Итог модуля (готовые модели из 10.1–10.3, без объяснения правил): какой? какая? какое? какие?; в новом доме, в большой комнате; быстрее, лучше, дешевле; самый, самая, самое, самые; такой же, такая же.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула модуля (дословно в теории): «Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.»
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: описа'ние люде'й","Повтори'те","Ито'г мо'дуля: гото'вые моде'ли"].map(AV);
LESSON.vocab.words=[
 ["до'лжен / должна' / должны'","lozim, kerak (Алише'р до'лжен идти' в шко'лу. — Alisher maktabga borishi kerak)","must, has to (Алише'р до'лжен идти' в шко'лу. — Alisher must go to school)",0,0],
 ["рад / ра'да / ра'ды","xursand, xursandman (Мы ра'ды вас ви'деть. — Sizni koʻrganimizdan xursandmiz)","glad (Мы ра'ды вас ви'деть. — We are glad to see you)",0,0],
 ["согла'сен / согласна' / согласны'","rozi, roziman (Я согла'сен. — Men roziman)","agree, in agreement (Я согла'сен. — I agree)",0,0],
 ["споко'йный","tinch, xotirjam (Ноди'ра споко'йная. — Nodira xotirjam)","calm (Ноди'ра споко'йная. — Nodira is calm)",0,0],
 ["внима'тельный","eʼtiborli, diqqatli (Еле'на внима'тельная. — Yelena eʼtiborli)","attentive (Еле'на внима'тельная. — Elena is attentive)",0,0],
 ["стро'гий","qattiqqoʻl (Еле'на стро'гая. — Yelena qattiqqoʻl)","strict (Еле'на стро'гая. — Elena is strict)",0,0],
 ["ве'жливый","odobli, muloyim (Ре'за ве'жливый. — Reza odobli)","polite (Ре'за ве'жливый. — Reza is polite)",0,0],
 ["во'лосы","soch, sochlar (У А'нны све'тлые во'лосы. — Annaning sochlari och rangda)","hair (У А'нны све'тлые во'лосы. — Anna has light hair)",0,0],
 ["глаза'","koʻzlar (У неё до'брые глаза'. — Uning koʻzlari mehribon)","eyes (У неё до'брые глаза'. — She has kind eyes)",0,0],
 ["вне'шность","tashqi koʻrinish (Во'лосы и глаза' — э'то вне'шность. — Soch va koʻz tashqi koʻrinishdir)","appearance (Во'лосы и глаза' — э'то вне'шность. — Hair and eyes are appearance)",0,0],
 ["хара'ктер","xarakter (Како'й у неё хара'ктер? — Uning xarakteri qanday?)","character, personality (Како'й у неё хара'ктер? — What is her character like?)",0,0],
 ["помо'чь","yordam bermoq (Я ра'да тебе' помо'чь. — Senga yordam berganimdan xursandman)","to help (Я ра'да тебе' помо'чь. — I am glad to help you)",0,0],
 ["коро'ткий / коро'ткая / коро'ткие","qisqa (У него' коро'ткие во'лосы. — Uning sochlari qisqa)","short (У него' коро'ткие во'лосы. — He has short hair)",0,0],
 ["невысо'кий / невысо'кая / невысо'кие","boʻyi baland emas (Он невысо'кий. — U boʻyi baland emas)","not tall (Он невысо'кий. — He is not tall)",0,0],
 ["высо'кий, молодо'й, краси'вый","baland boʻyli, yosh, chiroyli (Он высо'кий и молодо'й. — U baland boʻyli va yosh)","tall, young, beautiful (Он высо'кий и молодо'й. — He is tall and young)",0,1],
 ["до'брый, у'мный, весёлый","mehribon, aqlli, quvnoq (Она' у'мная и весёлая. — U aqlli va quvnoq)","kind, clever, cheerful (Она' у'мная и весёлая. — She is clever and cheerful)",0,1],
 ["тёмный, све'тлый, дли'нный","qora, och rangli, uzun (У неё дли'нные тёмные во'лосы. — Uning uzun qora sochlari bor)","dark, light, long (У неё дли'нные тёмные во'лосы. — She has long dark hair)",0,1],
 ["ни'зкий / ни'зкая / ни'зкие","past, narsa haqida (Стол ни'зкий. — Stol past)","low, about things (Стол ни'зкий. — The table is low)",0,1],
 ["шу'мный, ти'хий","shovqinli, tinch (Алише'р шу'мный. — Alisher shovqinli)","noisy, quiet (Алише'р шу'мный. — Alisher is noisy)",0,1],
 ["ну'жен / нужна' / ну'жно / нужны'","kerak (Мне нужна' ру'чка. — Menga ruchka kerak)","needed (Мне нужна' ру'чка. — I need a pen)",0,1],
 ["гото'в","tayyor (Тепе'рь я гото'в. — Endi tayyorman)","ready (Тепе'рь я гото'в. — Now I am ready)",0,1],
 ["продаве'ц, покупа'тель, ку'ртка","sotuvchi, xaridor, kurtka (Продаве'ц рад вам помо'чь. — Sotuvchi sizga yordam berishdan xursand)","a seller, a buyer, a jacket (Продаве'ц рад вам помо'чь. — The seller is glad to help you)",0,1],
 ["тетра'дь, ру'чка, слова'рь","daftar, ruchka, lugʻat (Мне нужна' тетра'дь. — Menga daftar kerak)","a notebook, a pen, a dictionary (Мне нужна' тетра'дь. — I need a notebook)",0,1],
 ["кра'сный, си'ний, тёплый","qizil, koʻk, iliq (Кра'сная ку'ртка тёплая. — Qizil kurtka iliq)","red, blue, warm (Кра'сная ку'ртка тёплая. — The red jacket is warm)",0,1],
 ["друг, подру'га","doʻst, dugona (У меня' но'вая подру'га. — Mening yangi dugonam bor)","a friend (m), a friend (f) (У меня' но'вая подру'га. — I have a new friend)",0,1],
 ["како'й? кака'я? како'е? каки'е?","qanday? (Кака'я она'? — Она' споко'йная. — U qanday? — U xotirjam)","what kind? (Кака'я она'? — Она' споко'йная. — What is she like? — She is calm)",0,2],
 ["в но'вом до'ме, в большо'й ко'мнате","yangi uyda, katta xonada (Я живу' в но'вом до'ме. — Men yangi uyda yashayman)","in a new house, in a big room (Я живу' в но'вом до'ме. — I live in a new house)",0,2],
 ["быстре'е, лу'чше, деше'вле","tezroq, yaxshiroq, arzonroq (Си'няя ку'ртка деше'вле, чем кра'сная. — Koʻk kurtka qizilidan arzonroq)","faster, better, cheaper (Си'няя ку'ртка деше'вле, чем кра'сная. — The blue jacket is cheaper than the red one)",0,2],
 ["са'мый, са'мая, са'мое, са'мые","eng (Э'то са'мая краси'вая ку'ртка. — Bu eng chiroyli kurtka)","the most (Э'то са'мая краси'вая ку'ртка. — This is the most beautiful jacket)",0,2],
 ["тако'й же, така'я же, таки'е же","xuddi shunday (У А'нны така'я же ку'ртка. — Annada xuddi shunday kurtka bor)","the same kind of (У А'нны така'я же ку'ртка. — Anna has the same kind of jacket)",0,2]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["до'лжен / должна' / должны'","рад / ра'да / ра'ды","согла'сен / согласна' / согласны'","споко'йный","внима'тельный","стро'гий","ве'жливый","во'лосы","глаза'","хара'ктер"];

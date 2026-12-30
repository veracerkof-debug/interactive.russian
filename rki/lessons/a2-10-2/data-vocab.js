LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-10.2 «Лучше, быстрее, больше» (модуль A2-10 «Какой? Лучше?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (14): быстрее, интереснее, красивее, лучше, хуже, больше, меньше, дороже, дешевле, выше, ниже, низкий, старше, чем. Основы (быстрый, хороший и др.) показаны подсказкой «основа → сравнение».
// Формула модуля (дословно в теории): «Какой? — новый, новая, новое, новые. Быстрее, лучше — сравнение. Самый большой — первый.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["быстре'е", "tezroq (По'езд быстре'е авто'буса. — Poyezd avtobusdan tezroq)", "faster (По'езд быстре'е авто'буса. — The train is faster than the bus)", 0, 0],
 ["интере'снее", "qiziqroq (Кни'га интере'снее журна'ла. — Kitob jurnaldan qiziqroq)", "more interesting (Кни'га интере'снее журна'ла. — The book is more interesting than the magazine)", 0, 0],
 ["краси'вее", "goʻzalroq (Сад краси'вее двора'. — Bogʻ hovlidan goʻzalroq)", "more beautiful (Сад краси'вее двора'. — The garden is more beautiful than the yard)", 0, 0],
 ["лу'чше", "yaxshiroq (Сего'дня пого'да лу'чше, чем вчера'. — Bugun ob-havo kechagidan yaxshiroq)", "better (Сего'дня пого'да лу'чше, чем вчера'. — The weather is better today than yesterday)", 0, 0],
 ["ху'же", "yomonroq (Вчера' пого'да была' ху'же. — Kecha ob-havo yomonroq edi)", "worse (Вчера' пого'да была' ху'же. — The weather was worse yesterday)", 0, 0],
 ["бо'льше", "kattaroq; koʻproq (Ташке'нт бо'льше Самарка'нда. — Toshkent Samarqanddan kattaroq)", "bigger; more (Ташке'нт бо'льше Самарка'нда. — Tashkent is bigger than Samarkand)", 0, 0],
 ["ме'ньше", "kichikroq; kamroq (Бухара' ме'ньше Самарка'нда. — Buxoro Samarqanddan kichikroq)", "smaller; less (Бухара' ме'ньше Самарка'нда. — Bukhara is smaller than Samarkand)", 0, 0],
 ["дороже'", "qimmatroq (Торт дороже' хле'ба. — Tort nondan qimmat)", "more expensive (Торт дороже' хле'ба. — The cake is more expensive than bread)", 0, 0],
 ["деше'вле", "arzonroq (Хлеб деше'вле то'рта. — Non tortdan arzon)", "cheaper (Хлеб деше'вле то'рта. — Bread is cheaper than the cake)", 0, 0],
 ["вы'ше", "balandroq (Шкаф вы'ше стола'. — Shkaf stoldan baland)", "taller; higher (Шкаф вы'ше стола'. — The wardrobe is taller than the table)", 0, 0],
 ["ни'же", "pastroq (Стол ни'же шка'фа. — Stol shkafdan past)", "lower (Стол ни'же шка'фа. — The table is lower than the wardrobe)", 0, 0],
 ["ни'зкий, ни'зкая, ни'зкое, ни'зкие", "past (Стол ни'зкий. — Stol past)", "low (Стол ни'зкий. — The table is low)", 0, 0],
 ["ста'рше", "yoshi kattaroq (Ноди'ра ста'рше Алише'ра. — Nodira Alisherdan katta)", "older (Ноди'ра ста'рше Алише'ра. — Nodira is older than Alisher)", 0, 0],
 ["чем", "-dan (чем авто'бус — avtobusdan)", "than (чем авто'бус — than the bus)", 0, 0],
 ["ды'ня", "qovun (Э'та ды'ня сто'ит 25 000 сум. — Bu qovun 25 000 soʻm turadi)", "a melon (Э'та ды'ня сто'ит 25 000 сум. — This melon costs 25 000 sum)", 0, 1],
 ["торт", "tort (Торт дороже' хле'ба. — Tort nondan qimmat)", "a cake (Торт дороже' хле'ба. — The cake is more expensive than bread)", 0, 1],
 ["хлеб", "non (Хлеб сто'ит 5 000 сум. — Non 5 000 soʻm turadi)", "bread (Хлеб сто'ит 5 000 сум. — Bread costs 5 000 sum)", 0, 1],
 ["чай, ко'фе", "choy, qahva (Чай деше'вле ко'фе. — Choy qahvadan arzon)", "tea, coffee (Чай деше'вле ко'фе. — Tea is cheaper than coffee)", 0, 1],
 ["кни'га, тетра'дь, журна'л", "kitob, daftar, jurnal (Кни'га дороже' тетра'ди. — Kitob daftardan qimmat)", "a book, a notebook, a magazine (Кни'га дороже' тетра'ди. — The book is more expensive than the notebook)", 0, 1],
 ["шкаф, стол", "shkaf, stol (Шкаф вы'ше стола'. — Shkaf stoldan baland)", "a wardrobe, a table (Шкаф вы'ше стола'. — The wardrobe is taller than the table)", 0, 1],
 ["самолёт", "samolyot (Самолёт быстре'е по'езда. — Samolyot poyezddan tez)", "a plane (Самолёт быстре'е по'езда. — The plane is faster than the train)", 0, 1],
 ["биле'т", "chipta (Биле'т на по'езд дороже'. — Poyezd chiptasi qimmatroq)", "a ticket (Биле'т на по'езд дороже'. — The train ticket is more expensive)", 0, 1],
 ["ско'лько сто'ит? сум", "necha pul turadi? soʻm (Ско'лько сто'ит ды'ня? — Qovun necha pul turadi?)", "how much is it? sum (Ско'лько сто'ит ды'ня? — How much is the melon?)", 0, 1],
 ["купи'л, купи'ла", "sotib oldi (Ноди'ра купи'ла кни'гу. — Nodira kitob sotib oldi)", "bought (Ноди'ра купи'ла кни'гу. — Nodira bought a book)", 0, 1],
 ["Да'йте, пожа'луйста", "Iltimos, bering (Да'йте, пожа'луйста, биле'т. — Iltimos, chipta bering)", "Give me, please (Да'йте, пожа'луйста, биле'т. — Please give me a ticket)", 0, 1],
 ["пого'да", "ob-havo (Сего'дня пого'да хоро'шая. — Bugun ob-havo yaxshi)", "the weather (Сего'дня пого'да хоро'шая. — The weather is good today)", 0, 1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["быстре'е", "лу'чше", "бо'льше", "дороже'", "деше'вле", "чем"];

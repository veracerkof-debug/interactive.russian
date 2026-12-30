LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-7.4 «Над, под, перед, за, между, рядом с» (модуль A2-7 «С кем? Чем?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: где?» (новые), 1 — «Повторите» (слова из прежних уроков: где?, метро, лампа, кошка, машина, стоять, находится, «рядом со мной…»).
// Новые (13): над, под, перед, за (за парком), между, рядом с, а также готовые формы «чем?»: столом, домом, парком, школой, окном, магазином, банком. Настоящие новые слова — шесть предлогов места; остальное — НОВЫЕ ФОРМЫ известных слов (творительный на -ом/-ой).
// Правило образования исчерпывающе не даётся: таблица готовых слов. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Другие слова после предлогов не берутся: только готовые формы столом, домом, парком, школой, окном, магазином, банком и слово «метро» (оно не меняется). «Куда?» (движение) не вводится.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: где?","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["над","ustida, tepasida (Ла'мпа над столо'м. — Chiroq stol tepasida)","above, over (Ла'мпа над столо'м. — The lamp is above the table)",0,0],
 ["под","tagida, ostida (Ко'шка под столо'м. — Mushuk stol tagida)","under (Ко'шка под столо'м. — The cat is under the table)",0,0],
 ["пе'ред","oldida (Маши'на пе'ред до'мом. — Mashina uy oldida)","in front of (Маши'на пе'ред до'мом. — The car is in front of the house)",0,0],
 ["за","orqasida (Банк за па'рком. — Bank park orqasida)","behind (Банк за па'рком. — The bank is behind the park)",0,0],
 ["ме'жду","orasida (Магази'н ме'жду ба'нком и шко'лой. — Doʻkon bank bilan maktab orasida)","between (Магази'н ме'жду ба'нком и шко'лой. — The shop is between the bank and the school)",0,0],
 ["ря'дом с","yonida (Апте'ка ря'дом с ба'нком. — Dorixona bank yonida)","next to (Апте'ка ря'дом с ба'нком. — The pharmacy is next to the bank)",0,0],
 ["стол / над столо'м","stol / stol tepasida (Над столо'м ла'мпа. — Stol tepasida chiroq bor)","a table / above the table (Над столо'м ла'мпа. — There is a lamp above the table)",0,0],
 ["дом / пе'ред до'мом","uy / uy oldida (Пе'ред до'мом маши'на. — Uy oldida mashina bor)","a house / in front of the house (Пе'ред до'мом маши'на. — There is a car in front of the house)",0,0],
 ["парк / за па'рком","park / park orqasida (За па'рком шко'ла. — Park orqasida maktab bor)","a park / behind the park (За па'рком шко'ла. — There is a school behind the park)",0,0],
 ["шко'ла / пе'ред шко'лой","maktab / maktab oldida (Мы встреча'емся пе'ред шко'лой. — Biz maktab oldida uchrashamiz)","a school / in front of the school (Мы встреча'емся пе'ред шко'лой. — We meet in front of the school)",0,0],
 ["окно' / под окно'м","deraza / deraza tagida (Под окно'м цветы'. — Deraza tagida gullar bor)","a window / under the window (Под окно'м цветы'. — There are flowers under the window)",0,0],
 ["магази'н / ря'дом с магази'ном","doʻkon / doʻkon yonida (Кафе' ря'дом с магази'ном. — Kafe doʻkon yonida)","a shop / next to the shop (Кафе' ря'дом с магази'ном. — The cafe is next to the shop)",0,0],
 ["банк / за ба'нком","bank / bank orqasida (Метро' за ба'нком. — Metro bank orqasida)","a bank / behind the bank (Метро' за ба'нком. — The metro is behind the bank)",0,0],
 ["где?","qayerda? (Где банк? — Bank qayerda?)","where? (Где банк? — Where is the bank?)",0,1],
 ["метро'","metro (Ря'дом с метро'. — Metro yonida)","the metro (Ря'дом с метро'. — Next to the metro)",0,1],
 ["ла'мпа","chiroq (Ла'мпа над столо'м. — Chiroq stol tepasida)","a lamp (Ла'мпа над столо'м. — The lamp is above the table)",0,1],
 ["ко'шка","mushuk (Ко'шка под столо'м. — Mushuk stol tagida)","a cat (Ко'шка под столо'м. — The cat is under the table)",0,1],
 ["маши'на","mashina (Маши'на пе'ред до'мом. — Mashina uy oldida)","a car (Маши'на пе'ред до'мом. — The car is in front of the house)",0,1],
 ["стоя'ть: стои'т, стоя'т","turmoq: turadi, turadi (Маши'на стои'т пе'ред до'мом. — Mashina uy oldida turibdi)","to stand: stands, stand (Маши'на стои'т пе'ред до'мом. — The car stands in front of the house)",0,1],
 ["нахо'дится","joylashgan (Банк нахо'дится за па'рком. — Bank park orqasida joylashgan)","is located (Банк нахо'дится за па'рком. — The bank is behind the park)",0,1],
 ["су'мка","sumka (Су'мка под столо'м. — Sumka stol tagida)","a bag (Су'мка под столо'м. — The bag is under the table)",0,1],
 ["ря'дом со мной, с тобо'й, с ним, с ней","yonimda, yoningda, yonida (Ты ря'дом со мной. — Sen yonimdasan)","next to me, you, him, her (Ты ря'дом со мной. — You are next to me)",0,1],
 ["ря'дом с на'ми, с ва'ми, с ни'ми","yonimizda, yoningizda, yonlarida (Ноди'ра ря'дом с на'ми. — Nodira yonimizda)","next to us, you, them (Ноди'ра ря'дом с на'ми. — Nodira is next to us)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["над","под","пе'ред","за","ме'жду","ря'дом с","стол / над столо'м"];

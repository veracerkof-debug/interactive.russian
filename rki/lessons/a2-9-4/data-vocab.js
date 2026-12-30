// Словарь урока A2-9.4 «Нести, везти, вести» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: нести, везти, вести» (новые), 1 — «Повторите» (слова из прежних уроков).
// Новые (13): нести (несу, несёт), везти (везу, везёт), вести (веду, ведёт), нёс/несла/несли, вёз/везла/везли, вёл/вела/вели, в руках, за руку, рюкзак, продукты, тяжело, коробка, багаж. Формы глаголов — новые; «идти», «ехать», «водитель» и др. — известны.
// Повторите (16): сумка, чемодан, пакет, цветы, подарок, дети, сын, водитель, гид, туристы, автобус, поезд, такси, машина, вокзал, аэропорт, идти, ехать, вчера.
// Формы даются готовой таблицей: несу, несёшь, несёт, несём, несёте, несут (как «иду, идёшь …»). Единая формула модуля (дословно в теории): «Иду, еду — сейчас, в одну сторону. Хожу, езжу — всегда, туда и обратно. Пошёл, поехал — отправился.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Сло'ва уро'ка: нести', везти', вести'","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["нести': несу', несёт","koʻtarib bormoq: koʻtarib boraman, koʻtarib boradi (Я несу' су'мку. — Men sumkani koʻtarib ketyapman)","to carry: I carry, he carries (Я несу' су'мку. — I am carrying a bag)",0,0],
 ["везти': везу', везёт","olib bormoq, tashimoq: olib boraman, olib boradi (Води'тель везёт дете'й. — Haydovchi bolalarni olib boryapti)","to take, to drive by transport: I take, he takes (Води'тель везёт дете'й. — The driver is taking the children)",0,0],
 ["вести': веду', ведёт","yetaklab bormoq: yetaklab boraman, yetaklab boradi (Ма'ма ведёт сына'. — Ona oʻgʻlini yetaklab boryapti)","to lead, to take on foot: I lead, he leads (Ма'ма ведёт сына'. — Mother is taking her son)",0,0],
 ["нёс, несла', несли'","koʻtarib bordi (Он нёс чемода'н. — U chamadon koʻtarib bordi)","carried: he, she, they (Он нёс чемода'н. — He carried a suitcase)",0,0],
 ["вёз, везла', везли'","olib bordi (Он вёз дете'й. — U bolalarni olib bordi)","took by transport: he, she, they (Он вёз дете'й. — He took the children)",0,0],
 ["вёл, вела', вели'","yetaklab bordi (Она' вела' Са'шу. — U Sashani yetaklab bordi)","led: he, she, they (Она' вела' Са'шу. — She led Sasha)",0,0],
 ["в рука'х","qoʻlda (Я несу' цветы' в рука'х. — Men qoʻlimda gul koʻtarib ketyapman)","in the hands (Я несу' цветы' в рука'х. — I am carrying flowers in my hands)",0,0],
 ["за ру'ку","qoʻlidan ushlab (Ма'ма ведёт сына' за ру'ку. — Ona oʻgʻlini qoʻlidan ushlab olib boryapti)","by the hand (Ма'ма ведёт сына' за ру'ку. — Mother is leading her son by the hand)",0,0],
 ["рюкза'к","ryukzak (Рюкза'к у меня'. — Ryukzak menda)","a backpack (Рюкза'к у меня'. — I have the backpack)",0,0],
 ["проду'кты","oziq-ovqat (Мы несём проду'кты. — Biz oziq-ovqat koʻtarib ketyapmiz)","groceries, food (Мы несём проду'кты. — We are carrying food)",0,0],
 ["тяжело'","ogʻir (Ему' тяжело'. — Unga ogʻir)","heavy, it is heavy (Ему' тяжело'. — It is heavy for him)",0,0],
 ["ко'робка: ко'робку","quti: qutini (Ба'бушка несёт ко'робку. — Buvi quti koʻtarib ketyapti)","a box: a box as an object (Ба'бушка несёт ко'робку. — Grandmother is carrying a box)",0,0],
 ["бага'ж","yuk, bagaj (Где ваш бага'ж? — Yukingiz qayerda?)","luggage (Где ваш бага'ж? — Where is your luggage?)",0,0],
 ["су'мка: су'мку","sumka: sumkani (Я несу' су'мку. — Men sumkani koʻtarib ketyapman)","a bag: a bag as an object (Я несу' су'мку. — I am carrying a bag)",0,1],
 ["чемода'н","chamadon (Чемода'н в маши'не. — Chamadon mashinada)","a suitcase (Чемода'н в маши'не. — The suitcase is in the car)",0,1],
 ["паке'т","paket (Там паке'т. — U yerda paket)","a plastic bag (Там паке'т. — There is a bag there)",0,1],
 ["цветы'","gullar (Ноди'ра несёт цветы'. — Nodira gul koʻtarib ketyapti)","flowers (Ноди'ра несёт цветы'. — Nodira is carrying flowers)",0,1],
 ["пода'рок","sovgʻa (Э'то пода'рок для ба'бушки. — Bu buvim uchun sovgʻa)","a present (Э'то пода'рок для ба'бушки. — It is a present for grandmother)",0,1],
 ["де'ти: дете'й","bolalar: bolalarni (Води'тель везёт дете'й. — Haydovchi bolalarni olib boryapti)","children: children as an object (Води'тель везёт дете'й. — The driver is taking the children)",0,1],
 ["сын: сына'","oʻgʻil: oʻgʻilni (Ма'ма ведёт сына'. — Ona oʻgʻlini yetaklab boryapti)","a son: a son as an object (Ма'ма ведёт сына'. — Mother is leading her son)",0,1],
 ["води'тель","haydovchi (Води'тель везёт дете'й. — Haydovchi bolalarni olib boryapti)","a driver (Води'тель везёт дете'й. — The driver is taking the children)",0,1],
 ["гид","gid (Гид ведёт тури'стов. — Gid turistlarni boshlab boryapti)","a guide (Гид ведёт тури'стов. — The guide is leading the tourists)",0,1],
 ["тури'сты: тури'стов","turistlar: turistlarni (Гид ведёт тури'стов. — Gid turistlarni boshlab boryapti)","tourists: tourists as an object (Гид ведёт тури'стов. — The guide is leading the tourists)",0,1],
 ["авто'бус, по'езд, такси'","avtobus, poyezd, taksi (Авто'бус везёт тури'стов. — Avtobus turistlarni olib boryapti)","a bus, a train, a taxi (Авто'бус везёт тури'стов. — The bus is taking tourists)",0,1],
 ["маши'на","mashina (Мы е'дем на маши'не. — Biz mashinada ketyapmiz)","a car (Мы е'дем на маши'не. — We are going by car)",0,1],
 ["вокза'л","vokzal (Мы на вокза'ле. — Biz vokzaldamiz)","a railway station (Мы на вокза'ле. — We are at the station)",0,1],
 ["аэропо'рт","aeroport (Такси' е'дет в аэропо'рт. — Taksi aeroportga ketyapti)","an airport (Такси' е'дет в аэропо'рт. — The taxi is going to the airport)",0,1],
 ["идти', е'хать","piyoda bormoq, transportda bormoq (Я иду'. Я е'ду. — Men piyoda ketyapman. Men transportda ketyapman)","to go on foot, to go by transport (Я иду'. Я е'ду. — I am going on foot. I am going by transport)",0,1],
 ["вчера'","kecha (Вчера' Ахма'д нёс чемода'н. — Kecha Ahmad chamadon koʻtarib bordi)","yesterday (Вчера' Ахма'д нёс чемода'н. — Yesterday Ahmad carried a suitcase)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["нести': несу', несёт","везти': везу', везёт","вести': веду', ведёт","в рука'х","за ру'ку","рюкза'к"];

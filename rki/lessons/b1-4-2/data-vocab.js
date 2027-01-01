// Словарь урока B1-4.2 «Приставки в-/вы-/при-/у-» (модуль B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: приставки и путь» (новые), 1 — «Повторите» (слова A1–B1-3.6).
// Новые (10): въезжать / въехать, выезжать / выехать, гараж, тоннель, аудитория, деканат, оттуда, провожать / проводить, перрон, будущие формы (приду, уйду, войду, выйду; приеду, уеду, въеду, выеду). Сверены по data-vocab.js всех уроков A1-0…B1-3.6.
// Повторите: входить — войти, выходить — выйти, приходить — прийти, уходить — уйти, приезжать — приехать, уезжать — уехать (A2-9), пришёл / ушёл / вошёл / вышел, в дом — из дома, к другу — от друга (B1-2.1), сюда / туда / отсюда, вчера / завтра / каждый день, места и транспорт.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: приста'вки и путь","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["въезжа'ть / въе'хать","kirib kelmoq, kirmoq (transportda) (Маши'на въе'хала во двор. — Mashina hovliga kirdi)","to drive in, to enter (by vehicle) (Маши'на въе'хала во двор. — The car drove into the yard)",0,0],
 ["выезжа'ть / вы'ехать","chiqib ketmoq, chiqmoq (transportda) (Авто'бус вы'ехал из гаража'. — Avtobus garajdan chiqdi)","to drive out (by vehicle) (Авто'бус вы'ехал из гаража'. — The bus drove out of the garage)",0,0],
 ["гара'ж","garaj (Маши'на въе'хала в гара'ж. — Mashina garajga kirdi)","a garage (Маши'на въе'хала в гара'ж. — The car drove into the garage)",0,0],
 ["тонне'ль","tunnel (По'езд въе'хал в тонне'ль. — Poyezd tunnelga kirdi)","a tunnel (По'езд въе'хал в тонне'ль. — The train entered the tunnel)",0,0],
 ["аудито'рия","auditoriya (Ноди'ра вошла' в аудито'рию. — Nodira auditoriyaga kirdi)","a lecture room (Ноди'ра вошла' в аудито'рию. — Nodira went into the lecture room)",0,0],
 ["декана'т","dekanat (Мари'я вошла' в декана'т. — Mariya dekanatga kirdi)","a dean's office (Мари'я вошла' в декана'т. — Maria went into the dean's office)",0,0],
 ["отту'да","oʻsha yerdan (Ре'за вошёл в кафе'. Пото'м он вы'шел отту'да. — Reza kafega kirdi. Keyin u oʻsha yerdan chiqdi)","from there (Ре'за вошёл в кафе'. Пото'м он вы'шел отту'да. — Reza went into the cafe. Then he went out from there)",0,0],
 ["провожа'ть / проводи'ть: провожа'ю, провожу', проводи'л","kuzatib qoʻymoq (Ержа'н проводи'л Ахма'да на вокза'л. — Yerjan Ahmadni vokzalga kuzatib qoʻydi)","to see off (Ержа'н проводи'л Ахма'да на вокза'л. — Yerzhan saw Ahmad off at the station)",0,0],
 ["перро'н / на перро'не","perron (Ержа'н ждал на перро'не. — Yerjan perronda kutdi)","a platform (Ержа'н ждал на перро'не. — Yerzhan waited on the platform)",0,0],
 ["приду', уйду', войду', вы'йду; прие'ду, уе'ду, въе'ду, вы'еду","kelaman, ketaman, kiraman, chiqaman; yetib kelaman, ketaman, kiraman, chiqaman (transportda) (За'втра я приду'. — Ertaga kelaman)","I will come, leave, go in, go out; I will arrive, leave, drive in, drive out (За'втра я приду'. — Tomorrow I will come)",0,0],
 ["входи'ть — войти', выходи'ть — вы'йти","kirmoq, chiqmoq (Друг вошёл в дом. Друг вы'шел из до'ма. — Doʻst uyga kirdi. Doʻst uydan chiqdi)","to go in, to go out (Друг вошёл в дом. Друг вы'шел из до'ма. — A friend went into the house. A friend went out of the house)",0,1],
 ["приходи'ть — прийти', уходи'ть — уйти'","kelmoq, ketmoq (Друг пришёл ко мне. Друг ушёл от меня'. — Doʻst oldimga keldi. Doʻst mendan ketdi)","to come, to leave (Друг пришёл ко мне. Друг ушёл от меня'. — A friend came to me. A friend left me)",0,1],
 ["приезжа'ть — прие'хать, уезжа'ть — уе'хать","yetib kelmoq, ketmoq (transportda) (Ахма'д прие'хал в Ташке'нт. — Ahmad Toshkentga yetib keldi)","to arrive, to leave (by transport) (Ахма'д прие'хал в Ташке'нт. — Ahmad arrived in Tashkent)",0,1],
 ["пришёл, ушёл, вошёл, вы'шел","keldi, ketdi, kirdi, chiqdi (Он пришёл. Он ушёл. — U keldi. U ketdi)","came, left, went in, went out (Он пришёл. Он ушёл. — He came. He left)",0,1],
 ["в дом — из до'ма, к дру'гу — от дру'га","uyga — uydan, doʻstga — doʻstdan (Он вошёл в дом. Он ушёл от дру'га. — U uyga kirdi. U doʻstidan ketdi)","into the house — out of the house, to a friend — from a friend (Он вошёл в дом. Он ушёл от дру'га. — He went into the house. He left his friend)",0,1],
 ["сюда', туда', отсю'да","bu yerga, u yerga, bu yerdan (Иди' сюда'! Я ушёл отсю'да. — Bu yoqqa kel! Men bu yerdan ketdim)","here, there, from here (Иди' сюда'! Я ушёл отсю'да. — Come here! I left from here)",0,1],
 ["вчера', за'втра, ка'ждый день","kecha, ertaga, har kuni (Вчера' он пришёл. За'втра он придёт. — Kecha u keldi. Ertaga u keladi)","yesterday, tomorrow, every day (Вчера' он пришёл. За'втра он придёт. — Yesterday he came. Tomorrow he will come)",0,1],
 ["магази'н, кафе', апте'ка, библиоте'ка, класс, ко'мната, подъе'зд, лифт, ваго'н, двор","doʻkon, kafe, dorixona, kutubxona, sinf, xona, kirish joyi, lift, vagon, hovli (Алише'р вошёл в класс. — Alisher sinfga kirdi)","a shop, a cafe, a pharmacy, a library, a classroom, a room, an entrance, a lift, a carriage, a yard (Алише'р вошёл в класс. — Alisher went into the classroom)",0,1],
 ["встреча'ть, вокза'л, по'езд, авто'бус, маши'на","kutib olmoq, vokzal, poyezd, avtobus, mashina (Ержа'н встреча'ет дру'га на вокза'ле. — Yerjan doʻstini vokzalda kutib oladi)","to meet, a station, a train, a bus, a car (Ержа'н встреча'ет дру'га на вокза'ле. — Yerzhan meets his friend at the station)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["въезжа'ть / въе'хать","выезжа'ть / вы'ехать","провожа'ть / проводи'ть: провожа'ю, провожу', проводи'л","приду', уйду', войду', вы'йду; прие'ду, уе'ду, въе'ду, вы'еду","аудито'рия"];

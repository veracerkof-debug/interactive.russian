// Словарь урока B1-4.7 «Контроль: маршрут и рассказ о поездке» (итог модуля B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: вокзал и дорога» (новые), 1 — «Повторите» (формы таблицы модуля 4.1–4.6 и слова A1–B1-3).
// Новые (11): путь, пересадка, отправление, прибытие, рейс, посадка, табло, очередь, добираться / добраться, команды маршрута (выйдите, перейдите, пройдите, дойдите, зайдите) и те же команды для друга на «ты» (выйди, перейди, пройди, дойди, зайди). Сверены по data-vocab.js и текстам всех уроков A1-0…B1-3.6 и по словарям b1-4-1…b1-4-5: ни одного нет.
// Повторите: «новые» слова уроков 4.1–4.5 и формы таблицы модуля — только как «повторите» (ничего не вводится заново).
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: вокза'л и доро'га","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["путь","yoʻl, yoʻnalish (Приста'вка меня'ет путь. — Prefiks yoʻlni oʻzgartiradi)","way, path (Приста'вка меня'ет путь. — A prefix changes the path)",0,0],
 ["переса'дка","koʻchib oʻtirish, peresadka (Переса'дка в Ташке'нте. — Toshkentda koʻchib oʻtirish)","a change, a transfer (Переса'дка в Ташке'нте. — A change in Tashkent)",0,0],
 ["отправле'ние","joʻnash (Отправле'ние в семь часо'в. — Joʻnash soat yettida)","departure (Отправле'ние в семь часо'в. — Departure at seven o'clock)",0,0],
 ["прибы'тие","yetib kelish (Прибы'тие в де'сять часо'в. — Yetib kelish soat oʻnda)","arrival (Прибы'тие в де'сять часо'в. — Arrival at ten o'clock)",0,0],
 ["рейс","reys (Рейс в Ташке'нт в де'вять часо'в. — Toshkentga reys soat toʻqqizda)","a flight, a run (Рейс в Ташке'нт в де'вять часо'в. — The flight to Tashkent is at nine o'clock)",0,0],
 ["поса'дка","transportga chiqish (Поса'дка на платфо'рме два. — Chiqish ikkinchi platformada)","boarding (Поса'дка на платфо'рме два. — Boarding is on platform two)",0,0],
 ["табло'","tablo (На табло' но'мер платфо'рмы. — Tabloda platforma raqami)","the board (На табло' но'мер платфо'рмы. — The board shows the platform number)",0,0],
 ["о'чередь","navbat (У ка'ссы больша'я о'чередь. — Kassada katta navbat)","a queue (У ка'ссы больша'я о'чередь. — There is a long queue at the ticket office)",0,0],
 ["добира'ться / добра'ться: добра'лся, добрала'сь, добра'лись","yetib bormoq (Как добра'ться до вокза'ла? — Vokzalga qanday yetib borish mumkin?)","to get to a place (Как добра'ться до вокза'ла? — How can I get to the station?)",0,0],
 ["вы'йдите, перейди'те, пройди'те, дойди'те, зайди'те","chiqing, oʻting, yonidan oʻting, yetib boring, kirib oʻting (Вы'йдите из гости'ницы. — Mehmonxonadan chiqing)","go out, cross, pass by, walk as far as, drop in (Вы'йдите из гости'ницы. — Go out of the hotel)",0,0],
 ["вы'йди, перейди', пройди', дойди', зайди'","chiq, oʻt, yonidan oʻt, yetib bor, kirib oʻt — doʻstga (Вы'йди из гости'ницы. — Mehmonxonadan chiq)","go out, cross, pass by, walk as far as, drop in — to a friend (Вы'йди из гости'ницы. — Go out of the hotel)",0,0],
 ["идти' — ходи'ть, е'хать — е'здить, лете'ть — лета'ть, плыть — пла'вать","yurmoq, bormoq, uchmoq, suzmoq (Сейча'с — идти', всегда' — ходи'ть. — Hozir — идти', doim — ходи'ть)","to go on foot, by transport, to fly, to swim (Сейча'с — идти', всегда' — ходи'ть. — Now — идти', always — ходи'ть)",0,1],
 ["бежа'ть — бе'гать, нести' — носи'ть, везти' — вози'ть, вести' — води'ть","yugurmoq, koʻtarib bormoq, olib bormoq, yetaklab bormoq","to run, to carry, to take by transport, to lead",0,1],
 ["входи'ть — войти', выходи'ть — вы'йти, приходи'ть — прийти', уходи'ть — уйти'","kirmoq, chiqmoq, kelmoq, ketmoq (piyoda)","to enter, to go out, to come, to leave (on foot)",0,1],
 ["въезжа'ть — въе'хать, выезжа'ть — вы'ехать, приезжа'ть — прие'хать, уезжа'ть — уе'хать; тонне'ль, аудито'рия, отту'да","kirmoq, chiqmoq, kelmoq, ketmoq (transportda); tunnel, auditoriya, oʻsha yerdan","to drive in, to drive out, to arrive, to leave (by transport); a tunnel, a lecture room, from there",0,1],
 ["подходи'ть — подойти', отходи'ть — отойти', доходи'ть — дойти', заходи'ть — зайти'","yaqinlashmoq, uzoqlashmoq, yetib bormoq, kirib oʻtmoq","to come up to, to move away, to walk as far as, to drop in",0,1],
 ["подъезжа'ть — подъе'хать, отъезжа'ть — отъе'хать, доезжа'ть — дое'хать, заезжа'ть — зае'хать","yaqinlashmoq, uzoqlashmoq, yetib bormoq, kirib oʻtmoq (transportda)","to drive up to, to drive away, to get as far as, to stop by (by transport)",0,1],
 ["переходи'ть — перейти', проходи'ть — пройти', обходи'ть — обойти', сходи'ть — сойти'","oʻtmoq, yonidan oʻtmoq, aylanib oʻtmoq, tushmoq","to cross, to pass by, to walk round, to get off",0,1],
 ["идёт дождь, идёт уро'к, идёт фильм, вре'мя идёт, дела' иду'т, тебе' идёт","yomgʻir yogʻyapti, dars boryapti, film qoʻyilyapti, vaqt oʻtyapti, ishlar ketyapti, senga yarashadi","it is raining, a lesson is on, a film is on, time passes, things go, it suits you",0,1],
 ["приноси'ть — принести', относи'ть — отнести', уноси'ть — унести', заноси'ть — занести'","olib kelmoq, olib bormoq, olib ketmoq, kirib oʻtib bermoq","to bring, to take to, to take away, to drop off",0,1],
 ["привози'ть — привезти', отвози'ть — отвезти', увози'ть — увезти'","olib kelmoq, olib bormoq, olib ketmoq (transportda)","to bring, to take to, to take away (by transport)",0,1],
 ["приводи'ть — привести', отводи'ть — отвести', уводи'ть — увести'","yetaklab kelmoq, yetaklab bormoq, yetaklab ketmoq","to bring, to take to, to take away (a person)",0,1],
 ["вокза'л, платфо'рма, ваго'н, биле'т, ка'сса, остано'вка, светофо'р","vokzal, platforma, vagon, chipta, kassa, bekat, svetofor","station, platform, carriage, ticket, ticket office, stop, traffic light",0,1],
 ["че'рез, ми'мо, вокру'г, до, к, от, в, из","orqali, yonidan, atrofida, gacha, ga, dan, ga, dan","across, past, around, up to, to, from, into, out of",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["отправле'ние","прибы'тие","переса'дка","о'чередь","добира'ться / добра'ться: добра'лся, добрала'сь, добра'лись"];

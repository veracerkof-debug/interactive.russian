// Словарь урока B1-3.3 «Вид с начать/кончить/продолжать и модальными» (модуль B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-2.5: начать, закончить, надо, нужно, можно, нельзя; пары видов; сигнальные слова).
// Новые (13): кончить, продолжать, перестать, зарядка, бегать, плавать, тренироваться, полезно, вредно, разрешено, запрещено, выключить — выключать, включить — включать. Слова сверены по data-vocab.js всех уроков A1-0…B1-2.5: ни в одном их нет.
// Повторите: начать — начинать, закончить — заканчивать, надо, нужно, можно, нельзя; пары читать — прочитать и др.; курить, шуметь, опаздывать; сигнальные слова (каждый день, всегда, часто, весь день, до обеда, сегодня).
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: привы'чки и пра'вила","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["ко'нчить / ко'нчил, ко'нчила","tugatmoq, ogʻzaki nutqda (Я ко'нчил рабо'тать. — Men ishni tugatdim)","to finish, in spoken Russian (Я ко'нчил рабо'тать. — I finished working)",0,0],
 ["продолжа'ть / продолжа'ю, продолжа'ет, продолжа'л","davom ettirmoq (Я продолжа'ю рабо'тать. — Men ishlashda davom etyapman)","to continue (Я продолжа'ю рабо'тать. — I continue to work)",0,0],
 ["переста'ть / переста'л, переста'ла, переста'ли","qilishni toʻxtatmoq (Алише'р переста'л игра'ть. — Alisher oʻynashni toʻxtatdi)","to stop doing something (Алише'р переста'л игра'ть. — Alisher stopped playing)",0,0],
 ["заря'дка","badan tarbiyasi, ertalabki mashq (Я де'лаю заря'дку. — Men badan tarbiyasi qilaman)","morning exercises (Я де'лаю заря'дку. — I do morning exercises)",0,0],
 ["бе'гать / бе'гаю, бе'гает, бе'гала","yugurmoq (Кейт бе'гает в па'рке. — Keyt parkda yuguradi)","to run, to jog (Кейт бе'гает в па'рке. — Kate runs in the park)",0,0],
 ["пла'вать / пла'ваю, пла'вает","suzmoq (Я пла'ваю в бассе'йне. — Men basseynda suzaman)","to swim (Я пла'ваю в бассе'йне. — I swim in the pool)",0,0],
 ["тренирова'ться / трениру'юсь, трениру'ется","mashq qilmoq (Ахма'д трениру'ется ка'ждый день. — Ahmad har kuni mashq qiladi)","to train (Ахма'д трениру'ется ка'ждый день. — Ahmad trains every day)",0,0],
 ["поле'зно","foydali (Бе'гать поле'зно. — Yugurish foydali)","useful, good for you (Бе'гать поле'зно. — Running is good for you)",0,0],
 ["вре'дно","zararli (До'лго бе'гать вре'дно. — Uzoq yugurish zararli)","harmful, bad for you (До'лго бе'гать вре'дно. — Running for a long time is bad for you)",0,0],
 ["разрешено'","ruxsat etilgan (Здесь фотографи'ровать разрешено'. — Bu yerda suratga olish mumkin)","allowed (Здесь фотографи'ровать разрешено'. — Taking photos is allowed here)",0,0],
 ["запрещено'","taqiqlangan (Здесь ку'рить запрещено'. — Bu yerda chekish taqiqlangan)","forbidden (Здесь ку'рить запрещено'. — Smoking is forbidden here)",0,0],
 ["выключи'ть — выключа'ть / выключи'л, выключа'ю","oʻchirmoq (На'до выключи'ть телефо'н. — Telefonni oʻchirish kerak)","to switch off (На'до выключи'ть телефо'н. — You need to switch off the phone)",0,0],
 ["включи'ть — включа'ть / включи'л, включа'ю","yoqmoq (Мо'жно включи'ть компью'тер? — Kompyuterni yoqsa boʻladimi?)","to switch on (Мо'жно включи'ть компью'тер? — May I switch on the computer?)",0,0],
 ["нача'ть — начина'ть, зако'нчить — зака'нчивать","boshlamoq, tugatmoq (Я нача'л чита'ть. Я зако'нчил чита'ть. — Men oʻqiy boshladim. Men oʻqishni tugatdim)","to begin, to finish (Я нача'л чита'ть. Я зако'нчил чита'ть. — I began reading. I finished reading)",0,1],
 ["на'до, ну'жно, мо'жно, нельзя' + инфинити'в","kerak, mumkin, mumkin emas + infinitiv (Мне на'до чита'ть. — Menga oʻqish kerak)","must, may, must not + infinitive (Мне на'до чита'ть. — I need to read)",0,1],
 ["чита'ть — прочита'ть, писа'ть — написа'ть","oʻqimoq, yozmoq (Я чита'ю письмо'. Я прочита'л письмо'. — Men xatni oʻqiyapman. Men xatni oʻqib boʻldim)","to read, to write (Я чита'ю письмо'. Я прочита'л письмо'. — I am reading a letter. I have read the letter)",0,1],
 ["звони'ть — позвони'ть, де'лать — сде'лать","qoʻngʻiroq qilmoq, qilmoq (Я звоню'. Я позвони'л. — Men qoʻngʻiroq qilyapman. Men qoʻngʻiroq qildim)","to call, to do (Я звоню'. Я позвони'л. — I am calling. I have called)",0,1],
 ["гото'вить — пригото'вить, покупа'ть — купи'ть","tayyorlamoq, sotib olmoq (Я гото'вил у'жин. Я пригото'вил у'жин. — Men kechki ovqat tayyorlayotgan edim. Men kechki ovqatni tayyorlab boʻldim)","to cook, to buy (Я гото'вил у'жин. Я пригото'вил у'жин. — I was cooking dinner. I have cooked dinner)",0,1],
 ["ку'рить, шуме'ть, опа'здывать","chekmoq, shovqin qilmoq, kechikmoq (Нельзя' ку'рить. — Chekish mumkin emas)","to smoke, to make noise, to be late (Нельзя' ку'рить. — You must not smoke)",0,1],
 ["ка'ждый день, всегда', ча'сто, весь день","har kuni, doim, tez-tez, butun kun (Я чита'ю ка'ждый день. — Men har kuni oʻqiyman)","every day, always, often, all day (Я чита'ю ка'ждый день. — I read every day)",0,1],
 ["до обе'да, до пяти' часо'в, сего'дня, за'втра","tushlikkacha, soat beshgacha, bugun, ertaga (Я позвоню' до обе'да. — Men tushlikkacha qoʻngʻiroq qilaman)","before lunch, before five, today, tomorrow (Я позвоню' до обе'да. — I will call before lunch)",0,1],
 ["догово'р, отчёт, клие'нт, письмо'","shartnoma, hisobot, mijoz, xat (Я чита'ю догово'р. — Men shartnomani oʻqiyapman)","a contract, a report, a client, a letter (Я чита'ю догово'р. — I am reading the contract)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["ко'нчить / ко'нчил, ко'нчила","продолжа'ть / продолжа'ю, продолжа'ет, продолжа'л","переста'ть / переста'л, переста'ла, переста'ли","заря'дка","бе'гать / бе'гаю, бе'гает, бе'гала","поле'зно","вре'дно","запрещено'"];

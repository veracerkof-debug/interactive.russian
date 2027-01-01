// Словарь урока B1-3.4 «Императив: вид и вежливость» (модуль B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-2.5: формы приказа, вежливые слова, люди и предметы).
// Новые (13): проходить, заходить — зайти, присылать — прислать, принимать — принять, оставлять — оставить, предупреждать — предупредить, закрывать, торопиться, внимательно, аккуратно, срочно, обязательно, будьте добры. Сверены по data-vocab.js всех уроков A1-0…B1-2.5: ни в одном нет.
// Повторите: волноваться (A2-5.2), звонить, писать, читать, открывать, брать, говорить, помогать, ждать, садиться, не забудь / не опоздай / не потеряй, пожалуйста, ты — вы, люди и предметы из текстов.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: про'сьбы и пригла'шения","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["проходи'ть / проходи', проходи'те","oʻtmoq, ichkariga kirmoq (Проходи'те, пожа'луйста! — Marhamat, oʻting!)","to come in, to go through (Проходи'те, пожа'луйста! — Please, come in!)",0,0],
 ["заходи'ть — зайти' / захо'дит, зайду', заходи'те, зайди'те","kirib oʻtmoq, mehmonga kelmoq (Заходи'те в го'сти! — Mehmonga kiring!)","to drop in, to come by (Заходи'те в го'сти! — Come and visit us!)",0,0],
 ["присыла'ть — присла'ть / присыла'ет, пришлю', присыла'йте, пришли'те","yubormoq, joʻnatmoq (Пришли'те мне а'дрес. — Menga manzilni yuboring.)","to send (Пришли'те мне а'дрес. — Send me the address.)",0,0],
 ["принима'ть — приня'ть / принима'йте, прими'те","ichmoq, qabul qilmoq (Прими'те лека'рство. — Dorini iching.)","to take, to accept (Прими'те лека'рство. — Take the medicine.)",0,0],
 ["оставля'ть — оста'вить / оставля'йте, оста'вьте","qoldirmoq (Оста'вьте ключ здесь. — Kalitni shu yerda qoldiring.)","to leave (Оста'вьте ключ здесь. — Leave the key here.)",0,0],
 ["предупрежда'ть — предупреди'ть / предупрежде'ние; предупрежда'йте, предупреди'те","oldindan xabar bermoq, ogohlantirmoq; ogohlantirish — предупрежде'ние (Предупреди'те меня'. — Meni oldindan ogohlantiring.)","to let know in advance, to warn; a warning — предупрежде'ние (Предупреди'те меня'. — Let me know in advance.)",0,0],
 ["закрыва'ть / закрыва'й, закрыва'йте","yopmoq (Закрыва'йте дверь ка'ждый ве'чер. — Har kuni kechqurun eshikni yoping.)","to close (Закрыва'йте дверь ка'ждый ве'чер. — Close the door every evening.)",0,0],
 ["торопи'ться / не торопи'сь, не торопи'тесь","shoshilmoq (Не торопи'тесь. — Shoshilmang.)","to hurry (Не торопи'тесь. — Do not hurry.)",0,0],
 ["волнова'ться / волну'ется; не волну'йся, не волну'йтесь","xavotir olmoq (Не волну'йтесь. — Xavotir olmang.)","to worry (Не волну'йтесь. — Do not worry.)",0,1],
 ["внима'тельно","diqqat bilan (Чита'йте внима'тельно. — Diqqat bilan oʻqing.)","attentively (Чита'йте внима'тельно. — Read attentively.)",0,0],
 ["акку'ратно","ehtiyotkorlik bilan, ozoda (Закрыва'йте окно' акку'ратно. — Oynani ehtiyotkorlik bilan yoping.)","carefully, neatly (Закрыва'йте окно' акку'ратно. — Close the window carefully.)",0,0],
 ["сро'чно","zudlik bilan, shoshilinch (Сро'чно позвони'те. — Zudlik bilan qoʻngʻiroq qiling.)","urgently (Сро'чно позвони'те. — Call urgently.)",0,0],
 ["обяза'тельно","albatta (Обяза'тельно позвони'те. — Albatta qoʻngʻiroq qiling.)","without fail, definitely (Обяза'тельно позвони'те. — Be sure to call.)",0,0],
 ["бу'дьте добры'","marhamat qilib, iltimos (Бу'дьте добры', позвони'те мне. — Marhamat qilib, menga qoʻngʻiroq qiling.)","be so kind, would you please (Бу'дьте добры', позвони'те мне. — Would you please call me.)",0,0],
 ["звони'ть — позвони'ть / звони'те, позвони'те","qoʻngʻiroq qilmoq (Позвони'те мне. — Menga qoʻngʻiroq qiling.)","to call (Позвони'те мне. — Call me.)",0,1],
 ["писа'ть — написа'ть / пиши'те, напиши'те","yozmoq (Напиши'те мне. — Menga yozing.)","to write (Напиши'те мне. — Write to me.)",0,1],
 ["чита'ть — прочита'ть / чита'йте, прочита'йте","oʻqimoq (Прочита'йте письмо'. — Xatni oʻqing.)","to read (Прочита'йте письмо'. — Read the letter.)",0,1],
 ["открыва'ть — откры'ть / открыва'йте, откро'йте","ochmoq (Откро'йте окно'. — Oynani oching.)","to open (Откро'йте окно'. — Open the window.)",0,1],
 ["брать — взять / бери'те, возьми'те","olmoq (Бери'те чай. — Choy oling.)","to take (Бери'те чай. — Take some tea.)",0,1],
 ["говори'ть — сказа'ть / говори'те, скажи'те","gapirmoq, aytmoq (Скажи'те мне. — Menga ayting.)","to speak, to say (Скажи'те мне. — Tell me.)",0,1],
 ["помога'ть — помо'чь / помога'йте, помоги'те","yordam bermoq (Помоги'те мне. — Menga yordam bering.)","to help (Помоги'те мне. — Help me.)",0,1],
 ["ждать — подожда'ть / жди'те, подожди'те","kutmoq (Подожди'те, пожа'луйста. — Iltimos, kuting.)","to wait (Подожди'те, пожа'луйста. — Please wait.)",0,1],
 ["сади'ться / сади'сь, сади'тесь","oʻtirmoq (Сади'тесь, пожа'луйста. — Iltimos, oʻtiring.)","to sit down (Сади'тесь, пожа'луйста. — Please, sit down.)",0,1],
 ["не забу'дь, не опозда'й, не потеря'й","unutma, kechikma, yoʻqotma (Не забу'дь ключ. — Kalitni unutma.)","do not forget, do not be late, do not lose (Не забу'дь ключ. — Do not forget the key.)",0,1],
 ["пожа'луйста","iltimos, marhamat (Позвони'те, пожа'луйста. — Iltimos, qoʻngʻiroq qiling.)","please (Позвони'те, пожа'луйста. — Please call.)",0,1],
 ["ты — вы: друг, брат — нача'льник, клие'нт","sen — siz: doʻst, aka-uka — boshliq, mijoz (Друг: позвони'. Нача'льник: позвони'те. — Doʻst: qoʻngʻiroq qil. Boshliq: qoʻngʻiroq qiling.)","ты — вы: a friend, a brother — a boss, a client (Друг: позвони'. Нача'льник: позвони'те. — A friend: call. A boss: call.)",0,1],
 ["дире'ктор, клие'нт, отчёт, докуме'нты, письмо', лека'рство","direktor, mijoz, hisobot, hujjatlar, xat, dori (Дире'ктор в о'фисе. — Direktor ofisda.)","a director, a client, a report, documents, a letter, a medicine (Дире'ктор в о'фисе. — The director is in the office.)",0,1],
 ["ключ, окно', дверь, а'дрес, телефо'н, зонт","kalit, deraza, eshik, manzil, telefon, soyabon (Ключ на столе'. — Kalit stolda.)","a key, a window, a door, an address, a phone, an umbrella (Ключ на столе'. — The key is on the table.)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["проходи'ть / проходи', проходи'те","заходи'ть — зайти' / захо'дит, зайду', заходи'те, зайди'те","присыла'ть — присла'ть / присыла'ет, пришлю', присыла'йте, пришли'те","предупрежда'ть — предупреди'ть / предупрежде'ние; предупрежда'йте, предупреди'те","бу'дьте добры'"];

// Словарь урока B1-3.5 «Вид в отрицании» (модуль B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-2.5: видовые пары A2-4, сигнальные слова, слова работы и дома).
// Новые (13): пропускать / пропустить, замечать / заметить, дочитать, оплачивать / оплатить, забирать / забрать, конверт, почтовый ящик, зарплата, рецепт, таблетка, квитанция, сайт, так и не. Сверены по data-vocab.js всех уроков A1-0…B1-2.5 и по готовым словарям b1-3-1…3: ни в одном нет.
// Повторите: видовые пары (читать — прочитать, писать — написать, делать — сделать, звонить — позвонить, покупать — купить, говорить — сказать, открывать — открыть, закрывать — закрыть, брать — взять), «никогда», «ещё», «уже», «весь день», слова работы и дома.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: что не сде'лано","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["пропуска'ть / пропусти'ть","oʻtkazib yubormoq (Алише'р пропусти'л уро'к. — Alisher darsni oʻtkazib yubordi)","to miss, to skip (Алише'р пропусти'л уро'к. — Alisher missed a lesson)",0,0],
 ["замеча'ть / заме'тить","payqamoq (Ре'за не заме'тил оши'бку. — Reza xatoni payqamadi)","to notice (Ре'за не заме'тил оши'бку. — Reza did not notice the mistake)",0,0],
 ["дочита'ть","oxirigacha oʻqimoq (Ноди'ра дочита'ла кни'гу. — Nodira kitobni oxirigacha oʻqidi)","to finish reading, to read to the end (Ноди'ра дочита'ла кни'гу. — Nodira finished reading the book)",0,0],
 ["опла'чивать / оплати'ть","toʻlamoq (Ре'за оплати'л счёт. — Reza hisobni toʻladi)","to pay for (Ре'за оплати'л счёт. — Reza paid the bill)",0,0],
 ["забира'ть / забра'ть","olib ketmoq (Кейт забрала' посы'лку. — Keyt posilkani olib ketdi)","to pick up, to collect (Кейт забрала' посы'лку. — Kate picked up the parcel)",0,0],
 ["конве'рт","konvert (Письмо' в конве'рте. — Xat konvertda)","an envelope (Письмо' в конве'рте. — The letter is in an envelope)",0,0],
 ["почто'вый я'щик","pochta qutisi (Письмо' в почто'вом я'щике. — Xat pochta qutisida)","a mailbox (Письмо' в почто'вом я'щике. — The letter is in the mailbox)",0,0],
 ["зарпла'та","oylik maosh (Ре'за получи'л зарпла'ту. — Reza oylik maoshini oldi)","a salary (Ре'за получи'л зарпла'ту. — Reza received his salary)",0,0],
 ["реце'пт","shifokor retsepti (Врач написа'л реце'пт. — Shifokor retsept yozdi)","a doctor's prescription (Врач написа'л реце'пт. — The doctor wrote a prescription)",0,0],
 ["табле'тка","tabletka (Он не пил табле'тку. — U tabletka ichmadi)","a tablet, a pill (Он не пил табле'тку. — He did not take a pill)",0,0],
 ["квита'нция","kvitansiya (Квита'нция в конве'рте. — Kvitansiya konvertda)","a receipt, a payment slip (Квита'нция в конве'рте. — The receipt is in an envelope)",0,0],
 ["сайт","sayt (А'дрес на са'йте. — Manzil saytda)","a website (А'дрес на са'йте. — The address is on the website)",0,0],
 ["так и не","oxiri ... madi (Я так и не позвони'л. — Men oxiri qoʻngʻiroq qilmadim)","never got round to ... (Я так и не позвони'л. — I never got round to calling)",0,0],
 ["чита'ть — прочита'ть, писа'ть — написа'ть, де'лать — сде'лать","oʻqimoq, yozmoq, qilmoq (Я чита'л. Я прочита'л. — Men oʻqidim. Men oʻqib chiqdim)","to read, to write, to do (Я чита'л. Я прочита'л. — I was reading. I read it through)",0,1],
 ["звони'ть — позвони'ть, покупа'ть — купи'ть, говори'ть — сказа'ть","qoʻngʻiroq qilmoq, sotib olmoq, aytmoq (Я звони'л. Я позвони'л. — Men qoʻngʻiroq qilardim. Men qoʻngʻiroq qildim)","to call, to buy, to say (Я звони'л. Я позвони'л. — I was calling. I called)",0,1],
 ["открыва'ть — откры'ть, закрыва'ть — закры'ть, брать — взять","ochmoq, yopmoq, olmoq (Я откры'л окно'. — Men oynani ochdim)","to open, to close, to take (Я откры'л окно'. — I opened the window)",0,1],
 ["никогда', ещё, уже', весь день","hech qachon, hali, allaqachon, kun boʻyi (Я никогда' не чита'л. — Men hech qachon oʻqimaganman)","never, still or yet, already, all day (Я никогда' не чита'л. — I have never read it)",0,1],
 ["письмо', отчёт, догово'р, счёт, посы'лка, биле'т","xat, hisobot, shartnoma, hisob, posilka, chipta (Письмо' на столе'. — Xat stolda)","a letter, a report, a contract, a bill, a parcel, a ticket (Письмо' на столе'. — The letter is on the table)",0,1],
 ["встре'ча, уро'ки, кни'га, текст, зада'ние","uchrashuv, darslar, kitob, matn, topshiriq (У меня' встре'ча. — Mening uchrashuvim bor)","a meeting, lessons or homework, a book, a text, a task (У меня' встре'ча. — I have a meeting)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["пропуска'ть / пропусти'ть","замеча'ть / заме'тить","дочита'ть","опла'чивать / оплати'ть","так и не"];

// Словарь урока B1-3.2 «Вид в будущем: обещания и планы» (модуль B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-2.5: пары видов, сигнальные слова, планы).
// Новые (11): обещание / обещать, планировать, перезвонить, отправить, сообщить, напомнить, договориться, оформить, подготовить, проверить, заявка. Слова сверены по data-vocab.js всех уроков A1-0…B1-2.5: ни в одном нет (обещать, отправлять, проверять, готовить — в составе пар и формы глагола).
// Повторите: «буду + инфинитив» и «позвоню»; пары видов; сигнальные слова процесса и результата; дни недели и время; документы и дом.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: обеща'ния и пла'ны","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["обеща'ние / обеща'ть, обеща'ю","vaʼda / vaʼda bermoq (Э'то моё обеща'ние. — Bu mening vaʼdam)","a promise / to promise (Э'то моё обеща'ние. — That is my promise)",0,0],
 ["плани'ровать / плани'рую, плани'рует","rejalashtirmoq (Ре'за плани'рует неде'лю. — Reza haftani rejalashtiryapti)","to plan (Ре'за плани'рует неде'лю. — Reza is planning the week)",0,0],
 ["перезвони'ть / перезвоню', перезвони'т","qayta qoʻngʻiroq qilmoq (Я перезвоню' вам. — Men sizga qayta qoʻngʻiroq qilaman)","to call back (Я перезвоню' вам. — I will call you back)",0,0],
 ["отпра'вить / отпра'влю, отпра'вит","joʻnatmoq, yubormoq (Я отпра'влю письмо'. — Men xatni joʻnataman)","to send, once (Я отпра'влю письмо'. — I will send the letter)",0,0],
 ["сообщи'ть / сообщу', сообщи'т; сообща'ть","xabar bermoq (Я сообщу' клие'нту. — Men mijozga xabar beraman)","to let know, to inform (Я сообщу' клие'нту. — I will let the client know)",0,0],
 ["напо'мнить / напо'мню, напо'мнит; напомина'ть","eslatmoq (Я напо'мню ма'ме. — Men onamga eslataman)","to remind (Я напо'мню ма'ме. — I will remind my mother)",0,0],
 ["договори'ться / договорю'сь, договори'тся","kelishmoq (Я договорю'сь о встре'че. — Men uchrashuv haqida kelishaman)","to agree, to arrange (Я договорю'сь о встре'че. — I will arrange a meeting)",0,0],
 ["оформи'ть / оформлю'; оформля'ть","rasmiylashtirmoq (Я оформлю' зая'вку. — Men arizani rasmiylashtiraman)","to process, to complete (Я оформлю' зая'вку. — I will process the application)",0,0],
 ["подгото'вить / подгото'влю, подгото'вит","tayyorlamoq (Я подгото'влю перево'д. — Men tarjimani tayyorlayman)","to prepare (Я подгото'влю перево'д. — I will prepare the translation)",0,0],
 ["прове'рить / прове'рю, прове'рит; проверя'ть","tekshirmoq (Я прове'рю отчёт. — Men hisobotni tekshiraman)","to check (Я прове'рю отчёт. — I will check the report)",0,0],
 ["зая'вка","ariza, buyurtma (Я отпра'влю зая'вку. — Men arizani joʻnataman)","an application, a request (Я отпра'влю зая'вку. — I will send an application)",0,0],
 ["бу'ду де'лать — сде'лаю, бу'ду чита'ть — прочита'ю","«бу'ду + инфинити'в» — jarayon, takror; «сде'лаю, прочита'ю» — natija (Я бу'ду чита'ть. Я прочита'ю. — Men oʻqiyman. Men oʻqib chiqaman)","«бу'ду + infinitive» — process, repetition; «сде'лаю, прочита'ю» — result (Я бу'ду чита'ть. Я прочита'ю. — I will be reading. I will read it through)",0,1],
 ["позвони'ть — звони'ть, написа'ть — писа'ть, прочита'ть — чита'ть","qoʻngʻiroq qilmoq, yozmoq, oʻqimoq (Я позвоню'. Я бу'ду звони'ть. — Men qoʻngʻiroq qilaman. Men qoʻngʻiroq qilib turaman)","to call, to write, to read (Я позвоню'. Я бу'ду звони'ть. — I will call. I will be calling)",0,1],
 ["сде'лать — де'лать, пригото'вить — гото'вить, реши'ть — реша'ть","qilmoq, tayyorlamoq, yechmoq (Я пригото'влю. Я бу'ду гото'вить. — Men tayyorlayman. Men tayyorlab turaman)","to do, to cook, to solve (Я пригото'влю. Я бу'ду гото'вить. — I will cook. I will be cooking)",0,1],
 ["купи'ть — покупа'ть, отпра'вить — отправля'ть","sotib olmoq, joʻnatmoq (Я куплю'. Я бу'ду покупа'ть. — Men sotib olaman. Men sotib olib turaman)","to buy, to send (Я куплю'. Я бу'ду покупа'ть. — I will buy. I will be buying)",0,1],
 ["весь ве'чер, весь день, до'лго, ка'ждый день","butun kech, butun kun, uzoq, har kuni (Я бу'ду гото'вить весь ве'чер. — Men butun kech tayyorlayman)","all evening, all day, for a long time, every day (Я бу'ду гото'вить весь ве'чер. — I will be cooking all evening)",0,1],
 ["к пяти' часа'м, за час, сра'зу","soat beshgacha, bir soatda, darhol (Я пригото'влю обе'д к пяти' часа'м. — Men tushlikni soat beshgacha tayyorlayman)","by five o'clock, in an hour, at once (Я пригото'влю обе'д к пяти' часа'м. — I will cook lunch by five o'clock)",0,1],
 ["понеде'льник, вто'рник, среда', четве'рг, пя'тница, суббо'та, воскресе'нье","dushanba, seshanba, chorshanba, payshanba, juma, shanba, yakshanba (В пя'тницу я бу'ду до'ма. — Juma kuni men uyda boʻlaman)","Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday (В пя'тницу я бу'ду до'ма. — On Friday I will be at home)",0,1],
 ["за'втра, сего'дня, на э'той неде'ле","ertaga, bugun, bu hafta (На э'той неде'ле я рабо'таю. — Bu hafta men ishlayman)","tomorrow, today, this week (На э'той неде'ле я рабо'таю. — I am working this week)",0,1],
 ["докуме'нты, отчёт, письмо', перево'д, кни'га, уро'ки","hujjatlar, hisobot, xat, tarjima, kitob, darslar (Я напишу' отчёт. — Men hisobotni yozaman)","documents, a report, a letter, a translation, a book, lessons (Я напишу' отчёт. — I will write the report)",0,1],
 ["обе'д, у'жин, хлеб, чай, пода'рок, биле'ты","tushlik, kechki ovqat, non, choy, sovgʻa, chiptalar (Я куплю' хлеб. — Men non sotib olaman)","lunch, dinner, bread, tea, a present, tickets (Я куплю' хлеб. — I will buy bread)",0,1],
 ["позвони' — звони', напиши' — пиши'","qoʻngʻiroq qil — qoʻngʻiroq qilib tur, yoz — yozib tur (Позвони' мне за'втра. Звони' мне ка'ждый день. — Ertaga menga qoʻngʻiroq qil. Har kuni menga qoʻngʻiroq qilib tur)","call — keep calling, write — keep writing (Позвони' мне за'втра. Звони' мне ка'ждый день. — Call me tomorrow. Call me every day)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["обеща'ние / обеща'ть, обеща'ю","плани'ровать / плани'рую, плани'рует","перезвони'ть / перезвоню', перезвони'т","отпра'вить / отпра'влю, отпра'вит","подгото'вить / подгото'влю, подгото'вит"];

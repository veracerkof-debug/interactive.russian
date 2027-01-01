// Словарь урока B1-3.1 «Вид в прошедшем: процесс, результат, повторяемость» (модуль B1-3 «Вид глагола в контексте», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-2: видовые пары, сигналы, вопросы вида).
// Новые (13): проверять / проверить, исправлять / исправить, убирать / убрать, стирать / постирать, повторять / повторить, перевести, заполнять / заполнить, проект, презентация, статья, график, анкета, целый. Сверены по data-vocab.js всех уроков A1-0…B1-2.5: ни одного нет.
// Повторите: пары читать — прочитать, писать — написать, делать — сделать, смотреть — посмотреть, готовить — приготовить, решать — решить, покупать — купить, звонить — позвонить, мыть — помыть; сигналы; «что делал? что сделал?».
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: рабо'та и дом","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["проверя'ть / прове'рить","tekshirmoq (Ре'за проверя'л перево'д. — Reza tarjimani tekshirdi)","to check (Ре'за проверя'л перево'д. — Reza was checking the translation)",0,0],
 ["исправля'ть / испра'вить","tuzatmoq (Он испра'вил текст. — U matnni tuzatdi)","to correct, to fix (Он испра'вил текст. — He corrected the text)",0,0],
 ["убира'ть / убра'ть","yigʻishtirmoq (Ноди'ра убрала' ко'мнату. — Nodira xonani yigʻishtirdi)","to clean up, to tidy (Ноди'ра убрала' ко'мнату. — Nodira cleaned the room)",0,0],
 ["стира'ть / постира'ть","kir yuvmoq (Она' постира'ла ве'щи. — U kiyimlarni yuvdi)","to wash clothes (Она' постира'ла ве'щи. — She washed the clothes)",0,0],
 ["повторя'ть / повтори'ть","takrorlamoq (Алише'р повторя'л слова'. — Alisher soʻzlarni takrorladi)","to repeat, to review (Алише'р повторя'л слова'. — Alisher was reviewing the words)",0,0],
 ["перевести' / перевёл, перевела', перевели'","tarjimani tugatmoq (Ре'за перевёл статью'. — Reza maqolani tarjima qilib boʻldi)","to translate, to finish translating (Ре'за перевёл статью'. — Reza translated the article)",0,0],
 ["заполня'ть / запо'лнить","toʻldirmoq (Она' запо'лнила анке'ту. — U anketani toʻldirdi)","to fill in (Она' запо'лнила анке'ту. — She filled in the form)",0,0],
 ["про'ект","loyiha (Они' де'лали про'ект. — Ular loyiha qilishdi)","a project (Они' де'лали про'ект. — They were working on a project)",0,0],
 ["презента'ция","taqdimot (Мари'я сде'лала презента'цию. — Mariya taqdimot tayyorladi)","a presentation (Мари'я сде'лала презента'цию. — Maria made a presentation)",0,0],
 ["статья'","maqola (Кейт чита'ла статью'. — Keyt maqola oʻqidi)","an article (Кейт чита'ла статью'. — Kate was reading an article)",0,0],
 ["гра'фик","jadval, grafik (Нача'льник проверя'л гра'фик. — Boshliq grafikni tekshirdi)","a schedule, a chart (Нача'льник проверя'л гра'фик. — The boss was checking the schedule)",0,0],
 ["анке'та","anketa (Я запо'лнил анке'ту. — Men anketani toʻldirdim)","a form, a questionnaire (Я запо'лнил анке'ту. — I filled in the form)",0,0],
 ["це'лый","butun (Он рабо'тал це'лый день. — U butun kun ishladi)","whole (Он рабо'тал це'лый день. — He worked the whole day)",0,0],
 ["чита'ть — прочита'ть, писа'ть — написа'ть, де'лать — сде'лать","oʻqimoq, yozmoq, qilmoq (Я чита'л. Я прочита'л. — Men oʻqidim. Men oʻqib chiqdim)","to read, to write, to do (Я чита'л. Я прочита'л. — I was reading. I read it through)",0,1],
 ["смотре'ть — посмотре'ть, гото'вить — пригото'вить, реша'ть — реши'ть","qaramoq, tayyorlamoq, yechmoq (Я гото'вил. Я пригото'вил. — Men tayyorladim. Men tayyorlab boʻldim)","to watch, to cook, to solve (Я гото'вил. Я пригото'вил. — I was cooking. I cooked it)",0,1],
 ["покупа'ть — купи'ть, звони'ть — позвони'ть, мыть — помы'ть","sotib olmoq, qoʻngʻiroq qilmoq, yuvmoq (Я мыл. Я помы'л. — Men yuvdim. Men yuvib boʻldim)","to buy, to call, to wash (Я мыл. Я помы'л. — I was washing. I washed it)",0,1],
 ["что де'лал? что сде'лал?","nima qilgan? nima qilib boʻlgan?","what was he doing? what did he do (and finish)?",0,1],
 ["весь ве'чер, весь день, до'лго, два часа'","butun kechqurun, kun boʻyi, uzoq, ikki soat (Я до'лго чита'л. — Men uzoq oʻqidim)","all evening, all day, for a long time, for two hours (Я до'лго чита'л. — I was reading for a long time)",0,1],
 ["ка'ждый день, ча'сто, ре'дко, всегда', обы'чно","har kuni, tez-tez, kamdan-kam, doim, odatda (Я ча'сто чита'л. — Men tez-tez oʻqirdim)","every day, often, rarely, always, usually (Я ча'сто чита'л. — I often read)",0,1],
 ["за час, за два дня, наконе'ц","bir soatda, ikki kunda, nihoyat (Я прочита'л за час. — Men bir soatda oʻqib chiqdim)","in an hour, in two days, at last (Я прочита'л за час. — I read it through in an hour)",0,1],
 ["письмо', кни'га, отчёт, у'жин, обе'д","xat, kitob, hisobot, kechki ovqat, tushlik (Я написа'л письмо'. — Men xat yozdim)","a letter, a book, a report, dinner, lunch (Я написа'л письмо'. — I wrote a letter)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["проверя'ть / прове'рить","убира'ть / убра'ть","перевести' / перевёл, перевела', перевели'","заполня'ть / запо'лнить","це'лый"];

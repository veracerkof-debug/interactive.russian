// Данные урока A2-9.1 «Шёл — ходил, ехал — ездил» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «Вчера», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.»
// Здесь только прошедшее время идти — шёл, шла, шли; ехать — ехал, ехала, ехали; ходить и ездить — готовые формы из A1-8.2 (ходил, ходила, ходили; ездил, ездила, ездили). «Пошёл / поехал», будущее, лететь / плыть / бежать, нести / везти / вести, предлоги, приставки — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент, любит путешествовать), Кейт 24 (Лондон → Ташкент, учительница), Реза 34 (Тегеран → Ташкент, переводчик), Анна 15 и Саша 5 (Ташкент); кассир безымянный. В Самарканде метро нет: Нодира, Алишер, Ахмад едут на автобусе или на поезде; метро — только в Ташкенте (Кейт, Реза, Анна).
// Колорит: поезд из Ташкента в Самарканд, билет «в одну сторону» или «туда и обратно» [А, geroi.md: Нодира и Ахмад — Самарканд; Кейт — путешествия]; обращение «Nodira opa» не нужно.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Вчера'",
  "l": [
   ["Ноди'ра: ","Ахма'д, где ты был вчера'?","Ahmad, kecha qayerda eding?","Ahmad, where were you yesterday?"],
   ["Ахма'д: ","Я е'здил в Ташке'нт.","Men Toshkentga borib keldim.","I went to Tashkent."],
   ["Ноди'ра: ","Как ты е'хал?","Qanday bording?","How did you travel?"],
   ["Ахма'д: ","На по'езде. Я е'хал три часа'.","Poyezdda. Men uch soat yoʻlda boʻldim.","By train. I travelled for three hours."],
   ["Ноди'ра: ","А я вчера' ходи'ла в университе'т. У'тром я шла пешко'м, а ве'чером е'хала домо'й на авто'бусе.","Men esa kecha universitetga borib keldim. Ertalab piyoda ketayotgan edim, kechqurun esa avtobusda uyga keldim.","And yesterday I went to the university. In the morning I walked, and in the evening I went home by bus."],
   ["Ахма'д: ","Ты ча'сто хо'дишь в университе'т пешко'м?","Sen universitetga tez-tez piyoda borasanmi?","Do you often walk to the university?"],
   ["Ноди'ра: ","Нет, иногда'.","Yoʻq, baʼzan.","No, sometimes."]
  ]
 },
 {
  "t": "Диало'г 2. На вокза'ле",
  "l": [
   ["Касси'р: ","Здра'вствуйте! Вам биле'т в одну' сто'рону и'ли туда' и обра'тно?","Assalomu alaykum! Sizga bir tomonlama chipta kerakmi yoki borib-kelish chiptasimi?","Hello! Do you need a one-way ticket or a return ticket?"],
   ["Кейт: ","Здра'вствуйте! Туда' и обра'тно, пожа'луйста. Мне в Самарка'нд.","Assalomu alaykum! Borib-kelish chiptasini bering. Menga Samarqandga.","Hello! A return ticket, please. I am going to Samarkand."],
   ["Касси'р: ","Вы е'здили в Самарка'нд ра'ньше?","Siz ilgari Samarqandga borganmisiz?","Have you been to Samarkand before?"],
   ["Кейт: ","Да, в про'шлом году'. Я е'здила на по'езде.","Ha, oʻtgan yili. Men poyezdda borib kelganman.","Yes, last year. I went by train."],
   ["Касси'р: ","Хорошо'. Вот ваш биле'т.","Yaxshi. Mana chiptangiz.","Good. Here is your ticket."],
   ["Кейт: ","Спаси'бо! До свида'ния!","Rahmat! Xayr!","Thank you! Goodbye!"]
  ]
 },
 {
  "t": "Диало'г 3. По доро'ге",
  "l": [
   ["Ноди'ра: ","Алише'р, почему' ты опозда'л?","Alisher, nega kechikding?","Alisher, why are you late?"],
   ["Алише'р: ","Я шёл домо'й и по доро'ге случа'йно встре'тил Ахма'да.","Men uyga ketayotgan edim, yoʻlda tasodifan Ahmadni uchratdim.","I was walking home and on the way I met Ahmad by chance."],
   ["Ноди'ра: ","Ахма'да? Он верну'лся из Ташке'нта?","Ahmadnimi? U Toshkentdan qaytdimi?","Ahmad? Has he come back from Tashkent?"],
   ["Алише'р: ","Да. Он е'хал с вокза'ла на авто'бусе, а я шёл пешко'м.","Ha. U vokzaldan avtobusda ketayotgan edi, men esa piyoda ketayotgan edim.","Yes. He was going from the station by bus, and I was walking."],
   ["Ноди'ра: ","Поня'тно! Тепе'рь ты до'ма.","Tushunarli! Endi sen uydasan.","I see! Now you are at home."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Шёл, шла, шли — в одну' сто'рону",
  "l": [
   ["Вчера' Алише'р шёл в шко'лу. Ноди'ра шла в университе'т. Ноди'ра и Алише'р шли в парк. Мы шли пешко'м.","Kecha Alisher maktabga ketayotgan edi. Nodira universitetga ketayotgan edi. Nodira va Alisher parkka ketayotgan edi. Biz piyoda ketayotgan edik.","Yesterday Alisher was walking to school. Nodira was walking to the university. Nodira and Alisher were walking to the park. We were walking."],
   ["Ахма'д е'хал на по'езде. Кейт е'хала на метро'. Тури'сты е'хали на авто'бусе. В э'то вре'мя шёл дождь.","Ahmad poyezdda ketayotgan edi. Keyt metroda ketayotgan edi. Turistlar avtobusda ketayotgan edi. Shu paytda yomgʻir yogʻayotgan edi.","Ahmad was going by train. Kate was going by metro. The tourists were going by bus. At that time it was raining."]
  ]
 },
 {
  "t": "Ходи'л, ходи'ла, ходи'ли; е'здил — туда' и обра'тно",
  "l": [
   ["Я ходи'л в шко'лу ка'ждый день. А'нна ходи'ла в парк иногда'. Мы ча'сто ходи'ли в кино'.","Men har kuni maktabga borardim. Anna baʼzan parkka borardi. Biz tez-tez kinoga borardik.","I went to school every day. Anna sometimes went to the park. We often went to the cinema."],
   ["Ахма'д е'здил в Ташке'нт. Кейт е'здила в Самарка'нд. Тури'сты не'сколько раз е'здили в аэропо'рт.","Ahmad Toshkentga borib keldi. Keyt Samarqandga borib keldi. Turistlar bir necha marta aeroportga borib kelishdi.","Ahmad went to Tashkent and came back. Kate went to Samarkand and came back. The tourists went to the airport several times."]
  ]
 },
 {
  "t": "Был = ходи'л, е'здил",
  "l": [
   ["Я был в Ташке'нте = я е'здил в Ташке'нт. Ноди'ра была' в па'рке = Ноди'ра ходи'ла в парк.","Men Toshkentda boʻlganman = men Toshkentga borib kelganman. Nodira parkda boʻlgan = Nodira parkka borib kelgan.","I was in Tashkent = I went to Tashkent. Nodira was in the park = Nodira went to the park."],
   ["Ре'за был в аэропорту' = Ре'за е'здил в аэропо'рт. Мы бы'ли в музе'е = мы ходи'ли в музе'й.","Reza aeroportda boʻlgan = Reza aeroportga borib kelgan. Biz muzeyda boʻlganmiz = biz muzeyga borib kelganmiz.","Reza was at the airport = Reza went to the airport. We were in the museum = we went to the museum."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Вчера'»",
 "s": [
  "Меня' зову'т Ноди'ра. Вчера' я ходи'ла в университе'т.",
  "У'тром я шла пешко'м.",
  "Ве'чером шёл дождь, и я е'хала домо'й на авто'бусе.",
  "В э'то вре'мя Ахма'д е'хал домо'й на по'езде.",
  "Он е'здил в Ташке'нт.",
  "Ахма'д позвони'л: «Я верну'лся!»",
  "Тепе'рь он до'ма."
 ],
 "u": [
  "Mening ismim Nodira. Kecha men universitetga borib keldim.",
  "Ertalab men piyoda ketayotgan edim.",
  "Kechqurun yomgʻir yogʻdi va men avtobusda uyga ketayotgan edim.",
  "Shu paytda Ahmad poyezdda uyga ketayotgan edi.",
  "U Toshkentga borib kelgan edi.",
  "Ahmad qoʻngʻiroq qildi: «Men qaytdim!»",
  "Endi u uyda."
 ],
 "e": [
  "My name is Nodira. Yesterday I went to the university.",
  "In the morning I was walking.",
  "In the evening it was raining, and I was going home by bus.",
  "At that time Ahmad was going home by train.",
  "He had been to Tashkent.",
  "Ahmad called: «I am back!»",
  "Now he is at home."
 ]
};
LESSON.models=[
 {
  "ru": "Идти': он шёл, она' шла, они' шли. Алише'р шёл в шко'лу. Ноди'ра шла в университе'т. Они' шли пешко'м.",
  "uz": "Идти': он шёл, она' шла, они' шли. Alisher maktabga ketayotgan edi. Nodira universitetga ketayotgan edi. Ular piyoda ketayotgan edi.",
  "en": "Идти': он шёл, она' шла, они' шли. Alisher was walking to school. Nodira was walking to the university. They were walking."
 },
 {
  "ru": "Е'хать: он е'хал, она' е'хала, они' е'хали. Ахма'д е'хал на по'езде. Кейт е'хала на метро'. Тури'сты е'хали на авто'бусе.",
  "uz": "Е'хать: он е'хал, она' е'хала, они' е'хали. Ahmad poyezdda ketayotgan edi. Keyt metroda ketayotgan edi. Turistlar avtobusda ketayotgan edi.",
  "en": "Е'хать: он е'хал, она' е'хала, они' е'хали. Ahmad was going by train. Kate was going by metro. The tourists were going by bus."
 },
 {
  "ru": "Ходи'ть, е'здить: он ходи'л, она' ходи'ла, они' ходи'ли; он е'здил, она' е'здила, они' е'здили. Я ходи'л в шко'лу ка'ждый день. Ахма'д е'здил в Ташке'нт. Я был в Ташке'нте = я е'здил в Ташке'нт.",
  "uz": "Ходи'ть, е'здить: он ходи'л, она' ходи'ла, они' ходи'ли; он е'здил, она' е'здила, они' е'здили. Men har kuni maktabga borardim. Ahmad Toshkentga borib keldi. Men Toshkentda boʻlganman = men Toshkentga borib kelganman.",
  "en": "Ходи'ть, е'здить: он ходи'л, она' ходи'ла, они' ходи'ли; он е'здил, она' е'здила, они' е'здили. I went to school every day. Ahmad went to Tashkent and came back. I was in Tashkent = I went to Tashkent."
 }
];

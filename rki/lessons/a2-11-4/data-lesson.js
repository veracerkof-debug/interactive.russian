// Данные урока A2-11.4 «Что и ли: Он сказал, что…» (модуль A2-11 «Потому что, чтобы, если»): диалоги, ситуации, текст «Новости», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова и слова с «ё» — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-10.4 и слова этого урока. Единая формула модуля (дословно в теории): «Почему? — потому что. Зачем? — чтобы. Когда? Если? — когда, если.»
// Здесь только косвенная речь: «что» после глаголов речи, знания и мысли (сказал, знаю, слышал, думаю, надеюсь, обещал), «ли» после слова, о котором спрашивают (дома ли, есть ли, будет ли, пойдёт ли), и вопросительные слова без «ли» (где, когда). Время глагола после «что» — как в прямой речи. Прямая речь → косвенная — только готовыми парами.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Алишер 12 (брат, школьник), Ахмад 22 (Самарканд, студент и друг Нодиры), Кейт 24 (Ташкент, учительница), Мария 23 (Ташкент, студентка); мама Нодиры (Дилфуза) — без имени; кассир безымянный (на «вы»). Деталей вне базы нет.
// Колорит: дом, семья, вокзал (билеты в Самарканд), университет (экзамен), погода [А, uzbekistan-obshchee.md: общие бытовые сцены]; без цен, расписаний с минутами и названий компаний.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. Где Алише'р?",
  "l": [
   ["Ноди'ра: ","Ма'ма, я до'ма. Где Алише'р?","Oyi, men uydaman. Alisher qayerda?","Mum, I am at home. Where is Alisher?"],
   ["Ма'ма: ","Не зна'ю. Он сказа'л, что бу'дет в шко'ле.","Bilmayman. U maktabda boʻlaman, dedi.","I do not know. He said that he would be at school."],
   ["Ноди'ра: ","Мне ка'жется, что он в па'рке. Он лю'бит футбо'л.","Menimcha, u parkda. U futbolni yaxshi koʻradi.","It seems to me that he is in the park. He likes football."],
   ["Ма'ма: ","Спроси' его' по телефо'ну.","Undan telefon orqali soʻra.","Ask him on the phone."],
   ["Ноди'ра: ","Алише'р, ты в па'рке?","Alisher, sen parkdamisan?","Alisher, are you in the park?"],
   ["Алише'р: ","Да, я в па'рке. Я обеща'л, что бу'ду до'ма в пять.","Ha, men parkdaman. Beshda uyda boʻlaman, deb vaʼda bergan edim.","Yes, I am in the park. I promised that I would be at home at five."]
  ]
 },
 {
  "t": "Диало'г 2. На вокза'ле",
  "l": [
   ["Кейт: ","Здра'вствуйте! Я хочу' узна'ть, есть ли биле'ты в Самарка'нд на за'втра.","Assalomu alaykum! Ertaga Samarqandga chiptalar bor-yoʻqligini bilmoqchiman.","Hello! I want to find out whether there are tickets to Samarkand for tomorrow."],
   ["Касси'р: ","Да, есть. Вам ну'жен оди'н биле'т?","Ha, bor. Sizga bitta chipta kerakmi?","Yes, there are. Do you need one ticket?"],
   ["Кейт: ","Да, оди'н. Вы зна'ете, когда' по'езд бу'дет в Самарка'нде?","Ha, bitta. Poyezd Samarqandda qachon boʻlishini bilasizmi?","Yes, one. Do you know when the train will be in Samarkand?"],
   ["Касси'р: ","Он бу'дет там ве'чером.","U yerda kechqurun boʻladi.","It will be there in the evening."],
   ["Кейт: ","Спаси'бо! Моя' подру'га Мари'я сказа'ла, что там о'чень краси'во.","Rahmat! Dugonam Mariya u yerda juda chiroyli ekanini aytdi.","Thank you! My friend Maria said that it is very beautiful there."],
   ["Касси'р: ","Э'то пра'вда. До свида'ния!","Bu rost. Xayr!","It is true. Goodbye!"]
  ]
 },
 {
  "t": "Диало'г 3. Экза'мен",
  "l": [
   ["Ахма'д: ","Ноди'ра, ты зна'ешь, что за'втра бу'дет экза'мен?","Nodira, ertaga imtihon boʻlishini bilasanmi?","Nodira, do you know that there will be an exam tomorrow?"],
   ["Ноди'ра: ","Нет, я не зна'ла. Кто тебе' сказа'л?","Yoʻq, bilmasdim. Senga kim aytdi?","No, I did not know. Who told you?"],
   ["Ахма'д: ","Преподава'тель. Он сказа'л, что экза'мен бу'дет в де'сять.","Oʻqituvchi. U imtihon oʻnda boʻladi, dedi.","The teacher. He said that the exam will be at ten."],
   ["Ноди'ра: ","Я не зна'ю, готова' ли я.","Men tayyormanmi, bilmayman.","I do not know whether I am ready."],
   ["Ахма'д: ","Я ду'маю, что ты готова'.","Menimcha, sen tayyorsan.","I think that you are ready."],
   ["Ноди'ра: ","Спаси'бо! Я слы'шала по ра'дио, что за'втра бу'дет дождь.","Rahmat! Radioda ertaga yomgʻir yogʻadi, deyishdi.","Thank you! I heard on the radio that it will rain tomorrow."],
   ["Ахма'д: ","Я наде'юсь, что дождя' не бу'дет. Но экза'мен — в университе'те.","Yomgʻir yogʻmaydi, deb umid qilaman. Lekin imtihon universitetda.","I hope that it will not rain. But the exam is at the university."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Что: «Я зна'ю, что он до'ма»",
  "l": [
   ["Я зна'ю, что он до'ма. Ма'ма ду'мает, что Алише'р в шко'ле. Ахма'д слы'шал, что за'втра бу'дет дождь. Кейт сказа'ла, что она' до'ма.","Men uning uyda ekanini bilaman. Onam Alisher maktabda, deb oʻylaydi. Ahmad ertaga yomgʻir yogʻishini eshitdi. Keyt uyda ekanini aytdi.","I know that he is at home. Mum thinks that Alisher is at school. Ahmad heard that it will rain tomorrow. Kate said that she is at home."],
   ["Мари'я узнала', что за'втра бу'дет уро'к. Ноди'ра ду'мает, что Ахма'д до'ма. Мне ка'жется, что он в па'рке. Алише'р обеща'л, что бу'дет до'ма.","Mariya ertaga dars boʻlishini bilib oldi. Nodira Ahmad uyda, deb oʻylaydi. Menimcha, u parkda. Alisher uyda boʻlishga vaʼda berdi.","Maria found out that there will be a lesson tomorrow. Nodira thinks that Ahmad is at home. It seems to me that he is in the park. Alisher promised that he would be at home."]
  ]
 },
 {
  "t": "Ли: «Я не зна'ю, до'ма ли он»",
  "l": [
   ["Я не зна'ю, до'ма ли он. Ма'ма спроси'ла, до'ма ли па'па. Ахма'д спроси'л, бу'дет ли за'втра уро'к. Кейт хо'чет узна'ть, есть ли биле'ты.","Men uning uydami-yoʻqligini bilmayman. Onam dadam uydami, deb soʻradi. Ahmad ertaga dars boʻladimi, deb soʻradi. Keyt chiptalar bormi, bilmoqchi.","I do not know whether he is at home. Mum asked whether Dad is at home. Ahmad asked whether there will be a lesson tomorrow. Kate wants to find out whether there are tickets."],
   ["Ноди'ра не зна'ет, пойдёт ли Ахма'д в кино'. Я не зна'ю, рабо'тает ли апте'ка. Мари'я спроси'ла, бу'дет ли за'втра дождь.","Nodira Ahmad kinoga boradimi, bilmaydi. Men dorixona ishlayaptimi, bilmayman. Mariya ertaga yomgʻir yogʻadimi, deb soʻradi.","Nodira does not know whether Ahmad will go to the cinema. I do not know whether the pharmacy is open. Maria asked whether it will rain tomorrow."]
  ]
 },
 {
  "t": "Вре'мя глаго'ла: как у того', кто говори'л",
  "l": [
   ["Ноди'ра сказа'ла: «Я до'ма». → Ноди'ра сказа'ла, что она' до'ма. Ахма'д сказа'л: «Я бу'ду в па'рке». → Ахма'д сказа'л, что бу'дет в па'рке.","Nodira: «Men uydaman», dedi. → Nodira uyda ekanini aytdi. Ahmad: «Men parkda boʻlaman», dedi. → Ahmad parkda boʻlishini aytdi.","Nodira said: «I am at home». → Nodira said that she is at home. Ahmad said: «I will be in the park». → Ahmad said that he will be in the park."],
   ["Алише'р сказа'л: «Я был в шко'ле». → Алише'р сказа'л, что был в шко'ле. Ма'ма спроси'ла: «Па'па до'ма?» → Ма'ма спроси'ла, до'ма ли па'па.","Alisher: «Men maktabda edim», dedi. → Alisher maktabda boʻlganini aytdi. Onam: «Dadam uydami?» deb soʻradi. → Onam dadam uydami, deb soʻradi.","Alisher said: «I was at school». → Alisher said that he was at school. Mum asked: «Is Dad at home?» → Mum asked whether Dad is at home."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Но'вости»",
 "s": [
  "Меня' зову'т Ноди'ра. Вчера' мне позвони'л Ахма'д.",
  "Он сказа'л, что за'втра бу'дет экза'мен. Я не зна'ла, что экза'мен за'втра.",
  "Ахма'д спроси'л, готова' ли я. Я отве'тила, что готова'.",
  "По ра'дио сказа'ли, что за'втра бу'дет дождь. Я наде'юсь, что дождя' не бу'дет.",
  "Ма'ма спроси'ла, до'ма ли Алише'р. Он был в па'рке.",
  "Он обеща'л, что бу'дет до'ма в пять. Ве'чером Алише'р был до'ма.",
  "Он знал, что у меня' за'втра экза'мен."
 ],
 "u": [
  "Mening ismim Nodira. Kecha menga Ahmad qoʻngʻiroq qildi.",
  "U ertaga imtihon boʻlishini aytdi. Men imtihon ertaga ekanini bilmasdim.",
  "Ahmad tayyormanmi, deb soʻradi. Men tayyorman, deb javob berdim.",
  "Radioda ertaga yomgʻir yogʻadi, deyishdi. Yomgʻir yogʻmaydi, deb umid qilaman.",
  "Onam Alisher uydami, deb soʻradi. U parkda edi.",
  "U beshda uyda boʻlaman, deb vaʼda bergan edi. Kechqurun Alisher uyda edi.",
  "U mening ertaga imtihonim borligini bilardi."
 ],
 "e": [
  "My name is Nodira. Yesterday Ahmad called me.",
  "He said that there will be an exam tomorrow. I did not know that the exam is tomorrow.",
  "Ahmad asked whether I am ready. I answered that I am ready.",
  "On the radio they said that it will rain tomorrow. I hope that it will not rain.",
  "Mum asked whether Alisher is at home. He was in the park.",
  "He promised that he would be at home at five. In the evening Alisher was at home.",
  "He knew that I have an exam tomorrow."
 ]
};
LESSON.models=[
 {
  "ru": "Что — э'то факт: Он сказа'л, что он до'ма. Я зна'ю, что за'втра бу'дет уро'к. Мне ка'жется, что Алише'р в па'рке.",
  "uz": "«Что» — fakt: u uyda ekanini aytdi; ertaga dars boʻlishini bilaman; menimcha, Alisher parkda.",
  "en": "«Что» is a fact: he said that he is at home; I know that there will be a lesson tomorrow; it seems to me that Alisher is in the park."
 },
 {
  "ru": "Ли — э'то вопро'с: Я не зна'ю, до'ма ли он. Ма'ма спроси'ла, есть ли биле'ты. Ахма'д спроси'л, бу'дет ли за'втра дождь.",
  "uz": "«Ли» — savol: u uydami, bilmayman; onam chiptalar bormi, deb soʻradi; Ahmad ertaga yomgʻir yogʻadimi, deb soʻradi.",
  "en": "«Ли» is a question: I do not know whether he is at home; Mum asked whether there are tickets; Ahmad asked whether it will rain tomorrow."
 },
 {
  "ru": "Ноди'ра сказа'ла: «Я до'ма». → Ноди'ра сказа'ла, что она' до'ма. Ма'ма спроси'ла: «Па'па до'ма?» → Ма'ма спроси'ла, до'ма ли па'па.",
  "uz": "Nodira: «Men uydaman», dedi. → Nodira uyda ekanini aytdi. Onam: «Dadam uydami?» deb soʻradi. → Onam dadam uydami, deb soʻradi.",
  "en": "Nodira said: «I am at home». → Nodira said that she is at home. Mum asked: «Is Dad at home?» → Mum asked whether Dad is at home."
 }
];

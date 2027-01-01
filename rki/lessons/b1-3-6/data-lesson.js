// Данные урока B1-3.6 «Образование пар: приставки и суффиксы; контроль» (итог модуля B1-3 «Вид глагола в контексте»): диалоги, ситуации, текст «Письмо коллегам», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения в исходнике (знак расставляется сборкой по словарю курса). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; ʼ как в eʼlon); -mi слитно.
// Граница знаний: слова A1-0 … B1-2.5, слова этого урока и формы таблицы модуля (теория). «Новые» слова уроков 3.2 и 3.3 здесь — только «повторите». Единая формула модуля (дословно в теории): см. FORMULA_RU.
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд, студентка), Ахмад 22 (Самарканд, студент, друг Нодиры), Алишер 12 (Самарканд, школьник, брат Нодиры), Кейт 24 (Ташкент, учительница английского), Реза 34 (Ташкент, переводчик), Ержан 30 (Ташкент, программист, клиент Резы).
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {"t":"Диало́г 1. Что ты де́лала вчера́?","l":[
  ["Ахма́д: ","Ноди́ра, что ты де́лала вчера́ ве́чером?","Nodira, kecha kechqurun nima qilding?","Nodira, what were you doing yesterday evening?"],
  ["Ноди́ра: ","Весь ве́чер вари́ла суп для ба́бушки. Свари́ла и позвони́ла ей.","Butun kechqurun buvim uchun shoʻrva qaynatdim. Pishirib boʻldim va unga qoʻngʻiroq qildim.","All evening I was cooking soup for my grandmother. I finished it and called her."],
  ["Ахма́д: ","А я весь ве́чер писа́л докла́д и наконе́ц написа́л его́.","Men esa butun kechqurun doklad yozdim va nihoyat yozib tugatdim.","And I was writing a report all evening and at last I wrote it."],
  ["Ноди́ра: ","Хорошо́! Ты уже́ о́тдал докла́д учи́телю?","Yaxshi! Dokladni oʻqituvchiga allaqachon topshirdingmi?","Good! Have you already handed in the report to the teacher?"],
  ["Ахма́д: ","Ещё не о́тдал. За́втра отда́м.","Hali topshirmadim. Ertaga topshiraman.","Not yet. I will hand it in tomorrow."],
  ["Ноди́ра: ","Позвони́ мне ве́чером и расскажи́!","Kechqurun menga qoʻngʻiroq qil va aytib ber!","Call me in the evening and tell me!"],
  ["Ахма́д: ","Хорошо́, позвоню́.","Xoʻp, qoʻngʻiroq qilaman.","Fine, I will call."]
 ]},
 {"t":"Диало́г 2. Догово́р","l":[
  ["Ержа́н: ","Здра́вствуйте, Ре́за! Вы уже́ прочита́ли догово́р?","Assalomu alaykum, Reza! Shartnomani allaqachon oʻqib chiqdingizmi?","Hello, Reza! Have you already read the contract?"],
  ["Ре́за: ","Здра́вствуйте! Пока́ нет. Вчера́ весь день чита́л други́е докуме́нты.","Assalomu alaykum! Hozircha yoʻq. Kecha kun boʻyi boshqa hujjatlarni oʻqidim.","Hello! Not yet. Yesterday I was reading other documents all day."],
  ["Ержа́н: ","Когда́ вы прочита́ете догово́р?","Shartnomani qachon oʻqib chiqasiz?","When will you read the contract?"],
  ["Ре́за: ","За́втра прочита́ю и позвоню́ вам. Вы бу́дете в о́фисе?","Ertaga oʻqib chiqaman va sizga qoʻngʻiroq qilaman. Ofisda boʻlasizmi?","I will read it tomorrow and call you. Will you be in the office?"],
  ["Ержа́н: ","Бу́ду. Позвони́те мне в три часа́, пожа́луйста.","Boʻlaman. Iltimos, soat uchda menga qoʻngʻiroq qiling.","I will. Please call me at three o'clock."],
  ["Ре́за: ","Хорошо́. Дире́ктору вы уже́ объясни́ли, что ну́жен ещё оди́н день?","Yaxshi. Direktorga yana bir kun kerakligini allaqachon tushuntirdingizmi?","Fine. Have you already explained to the director that one more day is needed?"],
  ["Ержа́н: ","Ещё не объясни́л: сего́дня я его́ не ви́дел.","Hali tushuntirmadim: bugun uni koʻrmadim.","Not yet: I did not see him today."]
 ]},
 {"t":"Диало́г 3. У́тром до́ма","l":[
  ["Ноди́ра: ","Алише́р, ты уже́ на́дел ку́ртку? Пора́ идти́ в шко́лу.","Alisher, kurtkangni allaqachon kiydingmi? Maktabga ketadigan vaqt boʻldi.","Alisher, have you put on your jacket yet? It is time to go to school."],
  ["Алише́р: ","Надева́ю! А ты положи́ла мои́ тетра́ди в су́мку?","Kiyyapman! Sen mening daftarlarimni sumkaga solib qoʻydingmi?","I am putting it on! And did you put my notebooks into the bag?"],
  ["Ноди́ра: ","Положи́ла. Ты вы́учил слова́?","Solib qoʻydim. Soʻzlarni yodlab oldingmi?","I did. Have you learned the words?"],
  ["Алише́р: ","Вы́учил! Я учи́л их два часа́.","Yodlab oldim! Ularni ikki soat oʻrgandim.","I have! I was learning them for two hours."],
  ["Ноди́ра: ","Хорошо́! Не забыва́й ключ.","Yaxshi! Kalitni unutma.","Good! Do not forget the key."],
  ["Алише́р: ","Не забу́ду! Я всегда́ беру́ ключ.","Unutmayman! Men doim kalitni olaman.","I will not! I always take the key."],
  ["Ноди́ра: ","Тогда́ идём. Позвони́ мне по́сле шко́лы.","Unda ketdik. Maktabdan keyin menga qoʻngʻiroq qil.","Then let us go. Call me after school."]
 ]}
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {"t":"Ве́чер Ноди́ры и Ахма́да","l":[
  ["Ноди́ра вари́ла суп для ба́бушки весь ве́чер. Она́ свари́ла суп и позвони́ла ба́бушке.","Nodira butun kechqurun buvisi uchun shoʻrva qaynatdi. U shoʻrva pishirib boʻldi va buvisiga qoʻngʻiroq qildi.","Nodira was cooking soup for her grandmother all evening. She cooked the soup and called her grandmother."],
  ["Ахма́д весь ве́чер писа́л докла́д. Он написа́л докла́д, но ещё не о́тдал его́. За́втра он отда́ст докла́д учи́телю.","Ahmad butun kechqurun doklad yozdi. U dokladni yozdi, lekin hali topshirmadi. Ertaga u dokladni oʻqituvchiga topshiradi.","Ahmad was writing a report all evening. He wrote the report, but has not handed it in yet. Tomorrow he will hand it in to the teacher."]
 ]},
 {"t":"Догово́р","l":[
  ["Ре́за — перево́дчик. Вчера́ он весь день чита́л докуме́нты. Догово́р он ещё не прочита́л.","Reza — tarjimon. Kecha u kun boʻyi hujjatlarni oʻqidi. Shartnomani u hali oʻqib chiqmadi.","Reza is a translator. Yesterday he was reading documents all day. He has not read the contract yet."],
  ["За́втра Ре́за прочита́ет догово́р и позвони́т Ержа́ну. Ержа́н проси́т: «Позвони́те мне в три часа́».","Ertaga Reza shartnomani oʻqib chiqadi va Yerjanga qoʻngʻiroq qiladi. Yerjan soʻraydi: «Soat uchda menga qoʻngʻiroq qiling».","Tomorrow Reza will read the contract and call Yerzhan. Yerzhan asks: «Call me at three o'clock»."]
 ]},
 {"t":"У́тром до́ма","l":[
  ["Алише́р идёт в шко́лу. Он на́дел ку́ртку и вы́учил слова́. Ноди́ра положи́ла его́ тетра́ди в су́мку.","Alisher maktabga ketyapti. U kurtkasini kiydi va soʻzlarni yodlab oldi. Nodira uning daftarlarini sumkaga solib qoʻydi.","Alisher is going to school. He put on his jacket and learned the words. Nodira put his notebooks into the bag."],
  ["Алише́р учи́л слова́ два часа́. Ноди́ра говори́т: «Не забыва́й ключ! Позвони́ мне по́сле шко́лы».","Alisher soʻzlarni ikki soat oʻrgandi. Nodira aytadi: «Kalitni unutma! Maktabdan keyin menga qoʻngʻiroq qil».","Alisher was learning the words for two hours. Nodira says: «Do not forget the key! Call me after school»."]
 ]}
];
LESSON.text={
 "t":"Чита́ем: «Письмо́ колле́гам»",
 "s":[
  "Уважа́емые колле́ги!",
  "Я пишу́ вам о на́шем семина́ре.",
  "Всю неде́лю я писа́ла докла́д, а вчера́ наконе́ц написа́ла его́.",
  "Ка́ждый день я чита́ла статьи́ и пока́зывала их учителя́м.",
  "Я начала́ писа́ть отчёт и продолжа́ю рабо́тать.",
  "За́втра я куплю́ биле́ты и позвоню́ дире́ктору.",
  "Ка́ждый ве́чер на э́той неде́ле я бу́ду звони́ть вам и расска́зывать о рабо́те.",
  "Пожа́луйста, позвони́те мне в понеде́льник.",
  "Приходи́те на семина́р ка́ждый вто́рник!",
  "Не забыва́йте: семина́р в пять часо́в.",
  "Ва́ши пи́сьма я ещё не прочита́ла, но за́втра прочита́ю.",
  "Таки́е статьи́ я ра́ньше не чита́ла.",
  "С уваже́нием, Кейт Бра́ун"
 ],
 "u":[
  "Hurmatli hamkasblar!",
  "Men sizga seminarimiz haqida yozyapman.",
  "Butun hafta doklad yozdim, kecha esa nihoyat yozib tugatdim.",
  "Har kuni maqolalar oʻqidim va ularni oʻqituvchilarga koʻrsatdim.",
  "Men hisobotni yoza boshladim va ishlashda davom etyapman.",
  "Ertaga chiptalarni sotib olaman va direktorga qoʻngʻiroq qilaman.",
  "Shu hafta har kech sizlarga qoʻngʻiroq qilib, ish haqida aytib turaman.",
  "Iltimos, dushanba kuni menga qoʻngʻiroq qiling.",
  "Har seshanba seminarga keling!",
  "Unutmang: seminar soat beshda.",
  "Xatlaringizni hali oʻqib chiqmadim, ertaga oʻqib chiqaman.",
  "Bunday maqolalarni ilgari oʻqimaganman.",
  "Hurmat bilan, Keyt Braun"
 ],
 "e":[
  "Dear colleagues!",
  "I am writing to you about our seminar.",
  "All week I was writing the report, and yesterday at last I finished writing it.",
  "Every day I was reading articles and showing them to the teachers.",
  "I began to write the paper and I am continuing to work.",
  "Tomorrow I will buy the tickets and call the director.",
  "Every evening this week I will be calling you and telling you about the work.",
  "Please call me on Monday.",
  "Come to the seminar every Tuesday!",
  "Do not forget: the seminar is at five o'clock.",
  "I have not read your letters yet, but I will read them tomorrow.",
  "I have not read such articles before.",
  "Yours sincerely, Kate Brown"
 ]
};
LESSON.models=[
 {"ru":"Вчера́ я весь ве́чер гото́вил у́жин. Я свари́л суп и пригото́вил сала́т. Пото́м я позвони́л дру́гу и попроси́л его́ прийти́. За́втра я куплю́ хлеб и пригото́влю плов. Хлеб я ещё не купи́л.",
  "uz":"Kecha butun kechqurun kechki ovqat tayyorladim. Shoʻrva pishirdim va salat tayyorladim. Keyin doʻstimga qoʻngʻiroq qildim va uni kelishini soʻradim. Ertaga non sotib olaman va palov tayyorlayman. Nonni hali sotib olmadim.",
  "en":"Yesterday I was cooking dinner all evening. I cooked a soup and made a salad. Then I called a friend and asked him to come. Tomorrow I will buy bread and cook plov. I have not bought the bread yet."},
 {"ru":"Здра́вствуйте, Ержа́н! Я весь день чита́л догово́р и наконе́ц прочита́л его́. За́втра в три часа́ я позвоню́ вам и объясню́ всё. Звони́те мне ка́ждый день, е́сли у вас есть вопро́сы. Письмо́ дире́ктору я ещё не написа́л, но за́втра напишу́. С уваже́нием, Ре́за Кари́ми",
  "uz":"Assalomu alaykum, Yerjan! Kun boʻyi shartnomani oʻqidim va nihoyat oʻqib chiqdim. Ertaga soat uchda sizga qoʻngʻiroq qilaman va hammasini tushuntiraman. Savollaringiz boʻlsa, har kuni menga qoʻngʻiroq qilib turing. Direktorga xatni hali yozmadim, lekin ertaga yozaman. Hurmat bilan, Reza Karimi",
  "en":"Hello, Yerzhan! I was reading the contract all day and at last I read it through. Tomorrow at three o'clock I will call you and explain everything. Call me every day if you have questions. I have not written the letter to the director yet, but I will write it tomorrow. Yours sincerely, Reza Karimi"}
];

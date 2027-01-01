// Данные урока B1-4.5 «Идти, ехать, ходить в переносных значениях и идиомах» (модуль B1-4 «Приставочные глаголы движения»): диалоги, ситуации, текст «Суббота в Ташкенте», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (U+0301), недостающие ставятся при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-3.6 и слова этого урока; идёт, шёл, пошёл, ходит, ездит, езжай — только готовыми сочетаниями; происхождение оборотов не объясняется; приставочные глаголы в уроке не вводятся (они — в уроках 4.1–4.4 и 4.6).
// Единая формула модуля (дословно в теории): «Приставка меняет путь: приходишь — уходишь, входишь — выходишь. Пришёл, ушёл, вошёл, вышел.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты, учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик), Алишер 12 (школьник, Самарканд), Мария 23 (Ташкент, студентка). Безымянный: начальник Резы.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало́г 1. В о́фисе",
  "l": [
   ["Нача́льник: ","До́брый день, Ре́за! Как иду́т дела́?","Xayrli kun, Reza! Ishlar qalay?","Good afternoon, Reza! How are things going?"],
   ["Ре́за: ","До́брый день! Дела́ иду́т хорошо́. Сейча́с иду́т перегово́ры, и я перевожу́.","Xayrli kun! Ishlar yaxshi. Hozir muzokaralar boryapti, men tarjima qilyapman.","Good afternoon! Things are going well. Negotiations are going on now, and I am interpreting."],
   ["Нача́льник: ","А как идёт подгото́вка к встре́че?","Uchrashuvga tayyorgarlik qanday ketyapti?","And how is the preparation for the meeting going?"],
   ["Ре́за: ","Подгото́вка идёт хорошо́. Докуме́нты уже́ гото́вы.","Tayyorgarlik yaxshi ketyapti. Hujjatlar allaqachon tayyor.","The preparation is going well. The documents are ready already."],
   ["Нача́льник: ","О́чень хорошо́! Вре́мя идёт бы́стро, а встре́ча за́втра в де́сять часо́в.","Juda yaxshi! Vaqt tez oʻtyapti, uchrashuv esa ertaga soat oʻnda.","Very good! Time is passing fast, and the meeting is tomorrow at ten."],
   ["Ре́за: ","Я зна́ю. Я приду́ во́время.","Bilaman. Oʻz vaqtida kelaman.","I know. I will come on time."]
  ]
 },
 {
  "t": "Диало́г 2. До́ма",
  "l": [
   ["Алише́р: ","Ноди́ра, ты идёшь на экза́мен?","Nodira, sen imtihonga ketyapsanmi?","Nodira, are you going to the exam?"],
   ["Ноди́ра: ","Да, иду́. Экза́мен идёт два часа́.","Ha, ketyapman. Imtihon ikki soat davom etadi.","Yes, I am going. The exam lasts two hours."],
   ["Алише́р: ","На у́лице идёт дождь. Дождь пошёл у́тром.","Koʻchada yomgʻir yogʻyapti. Yomgʻir ertalab boshlandi.","It is raining outside. The rain started in the morning."],
   ["Ноди́ра: ","Тогда́ я возьму́ ку́ртку.","Unday boʻlsa, kurtkani olaman.","Then I will take a jacket."],
   ["Алише́р: ","Тебе́ идёт э́та си́няя ку́ртка!","Senga bu koʻk kurtka yarashadi!","This blue jacket suits you!"],
   ["Ноди́ра: ","Спаси́бо, Алише́р! Пока́!","Rahmat, Alisher! Xayr!","Thank you, Alisher! Bye!"]
  ]
 },
 {
  "t": "Диало́г 3. По телефо́ну",
  "l": [
   ["Мари́я: ","Приве́т, Кейт! Пойдём в суббо́ту в теа́тр? Там идёт но́вый спекта́кль.","Salom, Keyt! Shanba kuni teatrga boramizmi? U yerda yangi spektakl qoʻyilyapti.","Hi, Kate! Shall we go to the theatre on Saturday? A new play is on there."],
   ["Кейт: ","Приве́т, Мари́я! Да, я о́чень хочу́! А как е́хать?","Salom, Mariya! Ha, juda xohlayman! Qanday boramiz?","Hi, Maria! Yes, I really want to! And how do we get there?"],
   ["Мари́я: ","Авто́бус но́мер пять идёт пря́мо к теа́тру. Он хо́дит по расписа́нию.","Beshinchi avtobus toʻgʻri teatrga boradi. U jadval boʻyicha qatnaydi.","Bus number five goes straight to the theatre. It runs on schedule."],
   ["Кейт: ","О́чень хорошо́! А по́сле спекта́кля я хочу́ ходи́ть по магази́нам.","Juda yaxshi! Spektakldan keyin doʻkonlarni aylangim keladi.","Very good! And after the play I want to go round the shops."],
   ["Мари́я: ","Хорошо́! Я то́же люблю́ ходи́ть по магази́нам.","Yaxshi! Men ham doʻkonlarni aylanishni yaxshi koʻraman.","Good! I also like going round the shops."],
   ["Кейт: ","До встре́чи!","Koʻrishguncha!","See you soon!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Идёт дождь, идёт уро́к, идёт фильм",
  "l": [
   ["В Ташке́нте идёт дождь. В шко́ле идёт уро́к. В кино́ идёт но́вый фильм.","Toshkentda yomgʻir yogʻyapti. Maktabda dars boryapti. Kinoda yangi film qoʻyilyapti.","It is raining in Tashkent. A lesson is going on at school. A new film is on at the cinema."],
   ["В теа́тре идёт спекта́кль. В па́рке идёт конце́рт. О́коло до́ма идёт стро́йка.","Teatrda spektakl qoʻyilyapti. Parkda konsert boryapti. Uy yonida qurilish ketyapti.","A play is on at the theatre. A concert is going on in the park. Building work is going on near the house."]
  ]
 },
 {
  "t": "Вре́мя идёт, дела́ иду́т, тебе́ идёт",
  "l": [
   ["Вре́мя идёт бы́стро. Дела́ у Ре́зы иду́т хорошо́. Часы́ иду́т пра́вильно.","Vaqt tez oʻtyapti. Rezaning ishlari yaxshi ketyapti. Soat toʻgʻri yuryapti.","Time is passing fast. Things are going well for Reza. The clock is right."],
   ["Мари́и идёт кра́сное пла́тье. Ноди́ре идёт си́няя ку́ртка. Тебе́ идёт э́тот цвет.","Mariyaga qizil koʻylak yarashadi. Nodiraga koʻk kurtka yarashadi. Senga bu rang yarashadi.","A red dress suits Maria. A blue jacket suits Nodira. This colour suits you."]
  ]
 },
 {
  "t": "Ходи́ть и е́здить: ка́ждый день, в го́сти, по магази́нам",
  "l": [
   ["Алише́р хо́дит в шко́лу ка́ждый день. Ахма́д ча́сто хо́дит в го́сти к дру́гу.","Alisher har kuni maktabga boradi. Ahmad doʻstinikiga tez-tez mehmonga boradi.","Alisher goes to school every day. Ahmad often goes to visit a friend."],
   ["Ре́за е́здит на рабо́ту в метро́. Авто́бус хо́дит ча́сто. По́езд идёт по расписа́нию.","Reza ishga metroda qatnaydi. Avtobus tez-tez qatnaydi. Poyezd jadval boʻyicha yuradi.","Reza goes to work by metro. The bus runs often. The train runs on schedule."]
  ]
 }
];
LESSON.text={
 "t": "Чита́ем: «Суббо́та в Ташке́нте»",
 "s": [
  "В суббо́ту у́тром в Ташке́нте шёл дождь.",
  "Кейт смотре́ла в окно́: дождь шёл уже́ два часа́.",
  "Пото́м дождь переста́л, и Кейт пошла́ на остано́вку.",
  "Авто́бус но́мер пять шёл пря́мо к теа́тру, и Кейт прие́хала во́время.",
  "Мари́я уже́ ждала́ Кейт у теа́тра.",
  "В теа́тре шёл но́вый спекта́кль.",
  "Спекта́кль шёл два часа́, и Кейт бы́ло о́чень интере́сно.",
  "Мари́я лю́бит ходи́ть по магази́нам, и де́вушки до́лго ходи́ли по магази́нам.",
  "Мари́я сказа́ла: «Тебе́ идёт э́тот си́ний цвет!»",
  "Кейт купи́ла си́нее пла́тье.",
  "Ве́чером она́ пое́хала домо́й на авто́бусе.",
  "Она́ позвони́ла ма́ме и сказа́ла: «У меня́ всё хорошо́, дела́ иду́т о́чень хорошо́!»"
 ],
 "u": [
  "Shanba kuni ertalab Toshkentda yomgʻir yogʻdi.",
  "Keyt derazadan qaradi: yomgʻir ikki soatdan beri yogʻardi.",
  "Keyin yomgʻir tindi, Keyt esa bekatga ketdi.",
  "Beshinchi avtobus toʻgʻri teatrga yurdi, Keyt oʻz vaqtida yetib keldi.",
  "Mariya Keytni allaqachon teatr yonida kutayotgan edi.",
  "Teatrda yangi spektakl qoʻyilgan edi.",
  "Spektakl ikki soat davom etdi, Keytga juda qiziq edi.",
  "Mariya doʻkonlarni aylanishni yaxshi koʻradi, qizlar uzoq doʻkonma-doʻkon yurishdi.",
  "Mariya dedi: «Senga bu koʻk rang yarashadi!»",
  "Keyt koʻk koʻylak sotib oldi.",
  "Kechqurun u avtobusda uyiga ketdi.",
  "U onasiga qoʻngʻiroq qilib dedi: «Menda hammasi yaxshi, ishlarim juda yaxshi ketyapti!»"
 ],
 "e": [
  "On Saturday morning it was raining in Tashkent.",
  "Kate looked out of the window: it had been raining for two hours.",
  "Then the rain stopped, and Kate went to the bus stop.",
  "Bus number five went straight to the theatre, and Kate arrived on time.",
  "Maria was already waiting for Kate near the theatre.",
  "A new play was on at the theatre.",
  "The play lasted two hours, and Kate found it very interesting.",
  "Maria likes going round the shops, and the girls walked round the shops for a long time.",
  "Maria said: «This blue suits you!»",
  "Kate bought a blue dress.",
  "In the evening she went home by bus.",
  "She phoned her mother and said: «Everything is fine with me, things are going very well!»"
 ]
};
LESSON.models=[
 {
  "ru": "Идёт дождь. Идёт уро́к. Идёт фильм. Вре́мя идёт. Дела́ иду́т хорошо́. Тебе́ идёт э́тот цвет.",
  "uz": "Yomgʻir yogʻyapti. Dars boryapti. Film qoʻyilyapti. Vaqt oʻtyapti. Ishlar yaxshi ketyapti. Senga bu rang yarashadi.",
  "en": "It is raining. A lesson is going on. A film is on. Time is passing. Things are going well. This colour suits you."
 },
 {
  "ru": "— Как иду́т дела́? — Хорошо́. Иду́т перегово́ры. — Авто́бус идёт в центр? — Да, он хо́дит ча́сто.",
  "uz": "— Ishlar qalay? — Yaxshi. Muzokaralar boryapti. — Avtobus markazga boradimi? — Ha, u tez-tez qatnaydi.",
  "en": "— How are things going? — Well. Negotiations are going on. — Does the bus go to the centre? — Yes, it runs often."
 }
];

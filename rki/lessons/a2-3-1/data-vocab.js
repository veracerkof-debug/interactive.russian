LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-3.1 «Вижу книги, вижу друзей» (модуль A2-3 «Кого? Что?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Что? Неодушевлённое», 1 — «Кого? Одушевлённое», 2 — «Глагол и слова».
// Новые слова (8): платья, куртки (формы мн. ч.), учителей, девушек, учеников (формы вин. мн. одушевлённых), искать, библиотекарь, одушевлённое / неодушевлённое. «Повторите» (7): книги, письма, билеты, друзей, студентов, детей, людей.
// Известны из прежних уроков (в словарь не входят): видеть, знать, любить, покупать, ждать, приглашать, читать (A1-5…A1-8), кого / что / кто, формы вин. п. ед. ч. (A1-5.2–5.5), родительный мн. (A2-2.3–2.4), хлеб, чай, библиотека, магазин, студент, студентка, каждый день, завтра, сегодня, тебя / меня.
// Граница знаний: слова A1-0 … A2-2.5 и слова этого урока. Единая формула модуля (дословно в теории): вижу: неодушевлённое — как в именительном (книги, столы); одушевлённое — как в родительном (друзей, студентов). Прилагательные в вин. мн., время в вин. п., числа с одушевлёнными — НЕ вводятся.
LESSON.vocab.sits=["Что? Неодушевлённое","Кого'? Одушевлённое","Глаго'л и слова"].map(s=>s.replace(/'/g,"\u0301"));
LESSON.vocab.words=[
 ["кни'ги","kitoblarni (Я чита́ю кни́ги — Men kitoblarni oʻqiyman)","books (Я чита́ю кни́ги — I read books)",0,0],
 ["пи'сьма","xatlarni (Я чита́ю пи́сьма — Men xatlarni oʻqiyman)","letters (Я чита́ю пи́сьма — I read letters)",0,0],
 ["библиоте'карь","kutubxonachi (Библиоте́карь — челове́к в библиотеке́ — kutubxonadagi odam)","librarian (Библиоте́карь — челове́к в библиотеке́ — a person in the library)",0,2],
 ["биле'ты","biletlarni (Я покупа́ю биле́ты — Men biletlarni sotib olaman)","tickets (Я покупа́ю биле́ты — I buy tickets)",0,0],
 ["пла'тья","ayollar koʻylaklarini (Я ищу́ пла́тья — Men koʻylaklarni izlayapman)","dresses (Я ищу́ пла́тья — I am looking for dresses)",0,0],
 ["ку'ртки","kurtkalarni (Я ищу́ ку́ртки — Men kurtkalarni izlayapman)","jackets (Я ищу́ ку́ртки — I am looking for jackets)",0,0],
 ["друзе'й","doʻstlarni (Я приглаша́ю друзе́й — Men doʻstlarni taklif qilaman)","friends (Я приглаша́ю друзе́й — I invite friends)",0,1],
 ["студе'нтов","talabalarni (Я зна́ю студе́нтов — Men talabalarni bilaman)","students (Я зна́ю студе́нтов — I know the students)",0,1],
 ["дете'й","bolalarni (Я люблю́ дете́й — Men bolalarni yaxshi koʻraman)","children (Я люблю́ дете́й — I love children)",0,1],
 ["люде'й","odamlarni (Я ви́жу люде́й — Men odamlarni koʻraman)","people (Я ви́жу люде́й — I see people)",0,1],
 ["учителе'й","oʻqituvchilarni (Я зна́ю учителе́й — Men oʻqituvchilarni bilaman)","teachers (Я зна́ю учителе́й — I know the teachers)",0,1],
 ["де'вушек","qizlarni (Я ви́жу де́вушек — Men qizlarni koʻraman)","girls, young women (Я ви́жу де́вушек — I see the girls)",0,1],
 ["ученико'в","oʻquvchilarni (Я жду ученико́в — Men oʻquvchilarni kutaman)","pupils (Я жду ученико́в — I am waiting for the pupils)",0,1],
 ["иска'ть","izlamoq (Я ищу́ кни́ги. Он и́щет друзе́й — Men kitoblarni izlayapman. U doʻstlarini izlayapti)","to look for (Я ищу́ кни́ги. Он и́щет друзе́й — I look for books. He looks for his friends)",0,2],
 ["одушевлённое / неодушевлённое","jonli (kim?) / jonsiz (nima?) (друг — одушевлённое; кни́га — неодушевлённое)","animate (who?) / inanimate (what?) (друг — одушевлённое; кни́га — неодушевлённое)",0,2]
];
// основные слова (показываются первыми)
LESSON.vocab.core=["книги","письма","билеты","друзей","студентов","детей","людей","искать"];

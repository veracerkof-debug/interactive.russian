LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-6.4 «К кому? К врачу, к другу; по» (модуль A2-6 «Кому?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «К кому? По» (новое), 1 — «Повторите» (слова и формы «кому?» из A1-8…A2-6.3).
// Новые (12): к / ко, ко мне, к тебе / к вам, к нему / к ней / к ним / к нам, приходить (приходи, приходите), в гости, начальнику, соседу, по телефону, по почте, по работе, по субботам / по воскресеньям.
// Повторите (7): к врачу / у врача (A1-9, A2-6.2), к другу / к подруге (A2-6.1), к учителю (A2-6.1), к бабушке / к дедушке (A2-6.2), идти / ехать (A1-8), к кому? (A2-6.1), отправлять (A2-6.1).
// Образование — по образцам, без исчерпывающих правил; «по» — только готовые сочетания (по телефону, по почте, по работе, по субботам). Исключения и беглые гласные не вводятся.
// Граница знаний: слова A1-0 … A2-6.3 и слова этого урока. Единая формула модуля (дословно в теории): «Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["К кому'? Но'вое","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["к / ко","kimningdir oldiga, kimnikigadir (Я иду' к врачу'. — Men shifokorga ketyapman)","to a person, to someone's place (Я иду' к врачу'. — I am going to the doctor)",0,0],
 ["ко мне","menikiga (Приходи' ко мне. — Menikiga kel)","to my place (Приходи' ко мне. — Come to my place)",0,0],
 ["к тебе' / к вам","senikiga / siznikiga (Я иду' к тебе'. — Men senikiga boraman)","to your place (Я иду' к тебе'. — I am coming to your place)",0,0],
 ["к нему' / к ней / к ним / к нам","unikiga, ularnikiga, biznikiga (Мы идём к ним. — Biz ularnikiga boramiz)","to his, her, their, our place (Мы идём к ним. — We are going to their place)",0,0],
 ["приходи'ть: приходи', приходи'те","kelmoq: kel, keling (Приходи'те ко мне. — Menikiga keling)","to come: come! to a friend; come! to several people or politely (Приходи'те ко мне. — Come to my place)",0,0],
 ["в го'сти","mehmonga (Ноди'ра идёт в го'сти к ба'бушке. — Nodira buvisinikiga mehmonga boradi)","as a guest, to visit (Ноди'ра идёт в го'сти к ба'бушке. — Nodira goes to visit her grandmother)",0,0],
 ["нача'льнику","boshliqqa (Ержа'н идёт к нача'льнику. — Yerjan boshliqning oldiga boradi)","to a boss (Ержа'н идёт к нача'льнику. — Yerzhan goes to his boss)",0,0],
 ["сосе'ду","qoʻshniga (Алише'р идёт к сосе'ду. — Alisher qoʻshnining oldiga boradi)","to a neighbour (Алише'р идёт к сосе'ду. — Alisher goes to the neighbour)",0,0],
 ["по телефо'ну","telefon orqali, telefonda (Я говорю' по телефо'ну. — Men telefonda gaplashyapman)","by phone, on the phone (Я говорю' по телефо'ну. — I am speaking on the phone)",0,0],
 ["по по'чте","pochta orqali (Мари'я отправля'ет письмо' по по'чте. — Mariya xatni pochta orqali joʻnatadi)","by post (Мари'я отправля'ет письмо' по по'чте. — Maria sends a letter by post)",0,0],
 ["по рабо'те","ish yuzasidan (Ержа'н идёт к нача'льнику по рабо'те. — Yerjan ish yuzasidan boshliqning oldiga boradi)","about work, on business (Ержа'н идёт к нача'льнику по рабо'те. — Yerzhan goes to his boss about work)",0,0],
 ["по суббо'там / по воскресе'ньям","shanba kunlari / yakshanba kunlari (По суббо'там я у ба'бушки. — Shanba kunlari men buvimnikidaman)","on Saturdays / on Sundays (По суббо'там я у ба'бушки. — On Saturdays I am at my grandmother's)",0,0],
 ["к врачу' / у врача'","shifokorga / shifokorda (Я иду' к врачу'. Я у врача'. — Men shifokorga ketyapman. Men shifokordaman)","to the doctor / at the doctor's (Я иду' к врачу'. Я у врача'. — I am going to the doctor. I am at the doctor's)",0,1],
 ["к дру'гу / к подру'ге","doʻstga / dugonaga (Ахма'д идёт к дру'гу. — Ahmad doʻstining oldiga boradi)","to a male friend / to a female friend (Ахма'д идёт к дру'гу. — Ahmad goes to his friend)",0,1],
 ["к учи'телю","oʻqituvchiga (Алише'р идёт к учи'телю. — Alisher oʻqituvchining oldiga boradi)","to a teacher (Алише'р идёт к учи'телю. — Alisher goes to the teacher)",0,1],
 ["к ба'бушке / к де'душке","buvisinikiga / bobosinikiga (Мы е'дем к де'душке. — Biz bobomnikiga ketyapmiz)","to grandmother's / to grandfather's (Мы е'дем к де'душке. — We are going to grandfather's)",0,1],
 ["идти' / е'хать","yurib bormoq / transportda bormoq (Я иду' к врачу'. Мы е'дем к ба'бушке. — Men shifokorga ketyapman. Biz buvimnikiga ketyapmiz)","to go on foot / to go by transport (Я иду' к врачу'. Мы е'дем к ба'бушке. — I walk to the doctor. We go to grandmother's)",0,1],
 ["к кому'?","kimning oldiga? (К кому' ты идёшь? — Kimning oldiga ketyapsan?)","to whom? to whose place? (К кому' ты идёшь? — Whom are you going to see?)",0,1],
 ["отправля'ть: отправля'ю, отправля'ешь, отправля'ете","joʻnatmoq: joʻnataman, joʻnatasan, joʻnatasiz (Я отправля'ю письмо' по по'чте. — Men xatni pochta orqali joʻnataman)","to send: I send, you send (Я отправля'ю письмо' по по'чте. — I send a letter by post)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["к / ко","ко мне","к тебе' / к вам","по телефо'ну","по по'чте","по суббо'там / по воскресе'ньям","приходи'ть: приходи', приходи'те"];

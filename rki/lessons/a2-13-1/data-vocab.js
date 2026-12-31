// Словарь урока A2-13.1 «Все падежи: таблица и вопросы» (модуль A2-13 «Всё вместе», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–A2-12: вопросы падежей, предлоги, глаголы, существительные таблицы).
// Новые (10): верить, радоваться, бояться, мешать, разрешать, улыбаться, обращаться, шум, напротив, падеж (слово «падеж» в курсе раньше только в объяснениях, как слово-карточка не вводилось). Слова сверены по data-vocab.js всех уроков A1-0…A2-12.3: ни в одном нет.
// Повторите (A1–A2-12): кто, кого, кому, кем, о ком (вопросы); шесть названий падежей; предлоги по падежам; дать, видеть, любить, ждать, думать, звонить, помогать, быть; брат, сестра, окно; друг, подруга, дети; письмо, подарок, цветы.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: глаго'лы и слова'","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["ве'рить / ве'рю, ве'рит","ishonmoq, ishonch bildirmoq (Я ве'рю дру'гу. — Men doʻstimga ishonaman)","to trust, to believe (Я ве'рю дру'гу. — I trust my friend)",0,0],
 ["ра'доваться / ра'дуюсь, ра'дуется","xursand boʻlmoq, quvonmoq (Ноди'ра ра'дуется письму'. — Nodira xatdan quvonadi)","to be glad (Ноди'ра ра'дуется письму'. — Nodira is glad about the letter)",0,0],
 ["боя'ться / бою'сь, бои'тся","qoʻrqmoq (Ко'шка бои'тся соба'ки. — Mushuk itdan qoʻrqadi)","to be afraid of (Ко'шка бои'тся соба'ки. — The cat is afraid of the dog)",0,0],
 ["меша'ть / меша'ет","xalaqit bermoq (Шум меша'ет Алише'ру. — Shovqin Alisherga xalaqit beradi)","to disturb, to get in the way (Шум меша'ет Алише'ру. — The noise disturbs Alisher)",0,0],
 ["разреша'ть / разреша'ю, разреша'ет","ruxsat bermoq (Ма'ма разреша'ет Алише'ру гуля'ть. — Onasi Alisherga sayr qilishga ruxsat beradi)","to allow (Ма'ма разреша'ет Алише'ру гуля'ть. — Mother allows Alisher to go out)",0,0],
 ["улыба'ться / улыба'юсь, улыба'ется","jilmaymoq (А'нна улыба'ется подру'ге. — Anna doʻstiga jilmayadi)","to smile (А'нна улыба'ется подру'ге. — Anna smiles at her friend)",0,0],
 ["обраща'ться / обраща'юсь","murojaat qilmoq (Я обраща'юсь к врачу'. — Men shifokorga murojaat qilaman)","to turn to, to apply to (Я обраща'юсь к врачу'. — I turn to the doctor)",0,0],
 ["шум","shovqin (В ко'мнате шум. — Xonada shovqin bor)","noise (В ко'мнате шум. — There is noise in the room)",0,0],
 ["напро'тив","roʻparasida (Шко'ла напро'тив па'рка. — Maktab parkning roʻparasida)","opposite (Шко'ла напро'тив па'рка. — The school is opposite the park)",0,0],
 ["паде'ж","kelishik (Шесть падеже'й. — Oltita kelishik)","a case (Шесть падеже'й. — Six cases)",0,0],
 ["кто? что? — кого'? чего'? — кому'? чему'?","kim? nima? — kimni? nimani? — kimga? nimaga?","who? what? — whom? of what? — to whom? to what?",0,1],
 ["кем? чем? — о ком? о чём?","kim bilan? nima bilan? — kim haqida? nima haqida?","with whom? with what? — about whom? about what?",0,1],
 ["в, на; из, с; у, от, до, без, для","predloglar: «в, на» — qayerda, qayerga; «из, с» — qayerdan; «у, от, до, без, для»","prepositions: «в, на» — where, where to; «из, с» — from; «у, от, до, без, для»",0,1],
 ["к, по; над, под, пе'ред, за; о","predloglar: «к, по» — kimga; «над, под, пе'ред, за» — ustida, ostida, oldida, orqasida (+ «с» — kim bilan); «о» — kim haqida","prepositions: «к, по» — to; «над, под, пе'ред, за» — above, under, in front of, behind; «о» — about",0,1],
 ["дать, ви'деть, люби'ть, ждать","bermoq, koʻrmoq, sevmoq, kutmoq (Я ви'жу бра'та. — Men akamni koʻryapman)","to give, to see, to love, to wait (Я ви'жу бра'та. — I see my brother)",0,1],
 ["ду'мать, звони'ть, помога'ть, быть","oʻylamoq, qoʻngʻiroq qilmoq, yordam bermoq, boʻlmoq (Я звоню' подру'ге. — Men doʻstimga qoʻngʻiroq qilaman)","to think, to call, to help, to be (Я звоню' подру'ге. — I call my friend)",0,1],
 ["брат, сестра', окно'","aka yoki uka, opa yoki singil, deraza (Э'то окно'. — Bu deraza)","a brother, a sister, a window (Э'то окно'. — This is a window)",0,1],
 ["друг, подру'га, де'ти","doʻst, dugona, bolalar (Э'то мои' де'ти. — Bular mening bolalarim)","a friend, a friend (female), children (Э'то мои' де'ти. — These are my children)",0,1],
 ["письмо', пода'рок, цветы'","xat, sovgʻa, gullar (Я пишу' письмо'. — Men xat yozyapman)","a letter, a present, flowers (Я пишу' письмо'. — I am writing a letter)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["ве'рить / ве'рю, ве'рит","ра'доваться / ра'дуюсь, ра'дуется","боя'ться / бою'сь, бои'тся","меша'ть / меша'ет","напро'тив"];

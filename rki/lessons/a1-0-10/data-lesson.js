// Данные теории урока A1-0.10. Все тексты — {ru,uz,en}. ' после гласной — знак ударения.
// Русские слова-примеры — из слов уроков 0.1–0.9 и новых слов этого урока (остальное — метаязык, он переведён; список — TH.gloss).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  steps:T3("Шесть шагов: как читать слово","Olti qadam: soʻzni qanday oʻqish kerak","Six steps: how to read a word"),
  work:T3("Шесть шагов в работе","Olti qadam amalda","The six steps at work"),
  chto:T3("Особое слово: что","Alohida soʻz: что","A special word: что"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  mel:T3("Мелодия голоса: интонация","Ovoz ohangi: intonatsiya","The melody of the voice: intonation"),
  ik1:T3("ИК-1: точка","ИК-1: nuqta","ИК-1: the full stop"),
  ik2:T3("ИК-2: вопрос со словом кто, что, где","ИК-2: кто, что, где soʻzi bilan savol","ИК-2: a question with кто, что, где"),
  ik3:T3("ИК-3: вопрос без вопросительного слова","ИК-3: soʻroq soʻzsiz savol","ИК-3: a question without a question word"),
  cmp:T3("Три мелодии рядом","Uch ohang yonma-yon","Three melodies side by side"),
  how:T3("Как тренироваться","Qanday mashq qilish kerak","How to practise"),
  texts:T3("Читаем тексты с мелодией","Matnlarni ohang bilan oʻqiymiz","Reading texts with melody"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  recap:T3("Итог модуля A1-0","A1-0 moduli yakuni","Module A1-0 in review"),
  abc:T3("Весь алфавит","Butun alifbo","The whole alphabet"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 // шесть шагов чтения: [номер урока, текст]
 steps:[
  ["0.1",T3("Слоги. Сколько в слове гласных букв — столько слогов. Читайте слово по слогам.","Boʻgʻinlar. Soʻzda nechta unli harf boʻlsa, shuncha boʻgʻin boʻladi. Soʻzni boʻgʻinlab oʻqing.","Syllables. A word has as many syllables as it has vowel letters. Read the word syllable by syllable.")],
  ["0.6",T3("Ударение. Найдите ударный слог (знак ´ в словаре; буква Ё всегда ударная). Ударную гласную читайте чётко.","Urgʻu. Urgʻuli boʻgʻinni toping (lugʻatdagi ´ belgisi; Ё harfi doim urgʻuli). Urgʻuli unlini aniq oʻqing.","Stress. Find the stressed syllable (the mark ´ in the word list; the letter Ё is always stressed). Read the stressed vowel clearly.")],
  ["0.6",T3("Безударные гласные. О читается как А, Е и Я — как И: молоко — [малако], река — [рика].","Urgʻusiz unlilar. О — А kabi, Е va Я — И kabi oʻqiladi: молоко — [малако], река — [рика].","Unstressed vowels. О is read as А; Е and Я as И: молоко — [малако], река — [рика].")],
  ["0.7, 0.8",T3("Мягкость. Ь делает согласную мягкой (день). Е, Ё, Ю, Я, И после согласной показывают мягкость. Ж, Ш, Ц всегда твёрдые: после них И читается как Ы (машина, цирк). Ч, Щ всегда мягкие.","Yumshoqlik. Ь undoshni yumshoq qiladi (день). Undoshdan keyingi Е, Ё, Ю, Я, И yumshoqlikni koʻrsatadi. Ж, Ш, Ц doim qattiq: ulardan keyin И — Ы kabi oʻqiladi (машина, цирк). Ч, Щ doim yumshoq.","Softness. Ь makes a consonant soft (день). Е, Ё, Ю, Я, И after a consonant show softness. Ж, Ш, Ц are always hard: after them И is read as Ы (машина, цирк). Ч, Щ are always soft.")],
  ["0.9",T3("Звонкие и глухие. В конце слова и перед глухой согласной звонкая читается как глухая: друг — [друк], ложка — [лошка].","Jarangli va jarangsiz undoshlar. Soʻz oxirida va jarangsiz undosh oldida jarangli undosh jarangsiz kabi oʻqiladi: друг — [друк], ложка — [лошка].","Voiced and voiceless consonants. At the end of a word and before a voiceless consonant a voiced one is read as voiceless: друг — [друк], ложка — [лошка].")],
  ["0.9",T3("Знаки Ь и Ъ не читаются как звуки. Перед Е, Ё, Ю, Я после Ъ слышно [й]: объект — [аб-йэкт].","Ь va Ъ belgilari tovush sifatida oʻqilmaydi. Ъ dan keyin Е, Ё, Ю, Я oldida [й] eshitiladi: объект — [аб-йэкт].","The signs Ь and Ъ are not read as sounds. After Ъ, before Е, Ё, Ю, Я, [й] is heard: объект — [аб-йэкт].")]
 ],
 // шесть шагов в работе: [слово, на что смотреть (T3), шаги]
 work:[
  ["молоко",T3("безударные О","urgʻusiz О","unstressed О"),"0.6"],
  ["письмо",T3("мягкий знак","yumshoq belgi","the soft sign"),"0.7"],
  ["машина",T3("И после Ш","Ш dan keyin И","И after Ш"),"0.8"],
  ["друг",T3("звонкая в конце","oxirida jarangli undosh","a voiced consonant at the end"),"0.9"],
  ["подъезд",T3("твёрдый знак","qattiq belgi","the hard sign"),"0.9"],
  ["обед",T3("безударное О и звонкая в конце","urgʻusiz О va oxirida jarangli undosh","unstressed О and a voiced consonant at the end"),"0.6, 0.9"]
 ],
 chto:[
  T3("Слово что пишется «ч-т-о», но читается [што]. Это слово нужно запомнить целиком. Оно очень частое: «Что это?» — вы будете говорить это в каждом уроке.",
     "Что soʻzi «ч-т-о» deb yoziladi, lekin [што] deb oʻqiladi. Bu soʻzni butunligicha yodlash kerak. U juda koʻp uchraydi: «Что это?» — buni har bir darsda aytasiz.",
     "The word что is written «ч-т-о» but read [што]. You need to remember this word as a whole. It is very common: you will say «Что это?» in every lesson.")
 ],
 mel:[
  T3("Одни и те же слова могут быть сообщением или вопросом. Разница — в мелодии голоса. Мелодия голоса называется интонацией. В русском языке есть несколько моделей интонации; они называются ИК (интонационная конструкция) с номером. Сегодня вы узнаете три: ИК-1, ИК-2 и ИК-3.",
     "Bir xil soʻzlar xabar ham, savol ham boʻlishi mumkin. Farq — ovoz ohangida. Ovoz ohangi intonatsiya deyiladi. Rus tilida intonatsiyaning bir nechta modeli bor; ular raqamli ИК (интонационная конструкция — intonatsion qolip) deb ataladi. Bugun uchtasini bilib olasiz: ИК-1, ИК-2 va ИК-3.",
     "The same words can be a statement or a question. The difference is the melody of the voice. The melody of the voice is called intonation. Russian has several intonation models; they are called ИК (интонационная конструкция, «intonation pattern») with a number. Today you will learn three: ИК-1, ИК-2 and ИК-3."),
  T3("Мелодию несёт ударный слог. Рисунок показывает голос: чем выше точка, тем выше голос. Жирная точка — ударный слог, на котором мелодия меняется. Знак после предложения: ↘ голос идёт вниз, ↗ голос идёт вверх.",
     "Ohangni urgʻuli boʻgʻin olib boradi. Rasm ovozni koʻrsatadi: nuqta qancha baland boʻlsa, ovoz shuncha baland. Qalin nuqta — ohang oʻzgaradigan urgʻuli boʻgʻin. Gapdan keyingi belgi: ↘ ovoz pasayadi, ↗ ovoz koʻtariladi.",
     "The stressed syllable carries the melody. The picture shows the voice: the higher the dot, the higher the voice. The bold dot is the stressed syllable where the melody changes. The mark after a sentence: ↘ the voice goes down, ↗ the voice goes up.")
 ],
 ik1:[
  T3("ИК-1 — сообщение и ответ, в конце точка. На ударном слоге последнего слова голос идёт вниз и остаётся низким: Там ма'ма. Э'то сло'во. Да. Нет.",
     "ИК-1 — xabar va javob, oxirida nuqta. Oxirgi soʻzning urgʻuli boʻgʻinida ovoz pasayadi va past qoladi: Там ма'ма. Э'то сло'во. Да. Нет.",
     "ИК-1 is a statement and an answer, with a full stop at the end. On the stressed syllable of the last word the voice goes down and stays low: Там ма'ма. Э'то сло'во. Да. Нет.")
 ],
 ik2:[
  T3("ИК-2 — вопрос со словом кто, что, где. Самое высокое место — на вопросительном слове; потом голос идёт вниз: Кто там? Что э'то? Где дом? В конце голос не поднимается.",
     "ИК-2 — кто, что, где soʻzi bilan savol. Eng baland joy — soʻroq soʻzda; soʻng ovoz pasayadi: Кто там? Что э'то? Где дом? Oxirida ovoz koʻtarilmaydi.",
     "ИК-2 is a question with кто, что or где. The highest place is on the question word; then the voice goes down: Кто там? Что э'то? Где дом? The voice does not rise at the end."),
  T3("Слово э'то после «что» звучит тише: это не пик.","«Что» dan keyin «э'то» soʻzi pastroq aytiladi: bu choʻqqi emas.","After «что» the word э'то is weaker: it is not the peak.")
 ],
 ik3:[
  T3("ИК-3 — вопрос без вопросительного слова, в конце «?». Слова стоят так же, как в сообщении, меняются только мелодия и знак. На ударном слоге слова, о котором спрашивают, голос идёт вверх, потом немного вниз: Там ма'ма? Э'то бу'ква? Да?",
     "ИК-3 — soʻroq soʻzsiz savol, oxirida «?». Soʻzlar xabardagidek turadi, faqat ohang va belgi oʻzgaradi. Nima haqida soʻralayotgan boʻlsa, oʻsha soʻzning urgʻuli boʻgʻinida ovoz koʻtariladi, soʻng biroz pasayadi: Там ма'ма? Э'то бу'ква? Да?",
     "ИК-3 is a question without a question word, with «?» at the end. The words stand just as in a statement; only the melody and the mark change. On the stressed syllable of the word you ask about the voice goes up, then a little down: Там ма'ма? Э'то бу'ква? Да?")
 ],
 // сравнение: [ИК, когда, голос, пример]
 cmp:[
  ["ИК-1",T3("сообщение, ответ (точка)","xabar, javob (nuqta)","a statement, an answer (full stop)"),T3("на ударном слоге вниз ↘","urgʻuli boʻgʻinda pasayadi ↘","down on the stressed syllable ↘"),"Э'то дом."],
  ["ИК-2",T3("вопрос со словом кто, что, где (?)","кто, что, где bilan savol (?)","a question with кто, что, где (?)"),T3("высоко на вопросительном слове, потом вниз ↘","soʻroq soʻzda baland, soʻng pasayadi ↘","high on the question word, then down ↘"),"Где дом?"],
  ["ИК-3",T3("вопрос без такого слова (?)","bunday soʻzsiz savol (?)","a question without such a word (?)"),T3("на слове вопроса вверх ↗, потом немного вниз","savol soʻzida koʻtariladi ↗, soʻng biroz pasayadi","up on the word you ask about ↗, then a little down"),"Э'то дом?"]
 ],
 how:[
  T3("1. Прочитайте предложение про себя и найдите ударные слоги. 2. Посмотрите на знак в конце: точка или «?». 3. Есть кто, что или где? Это ИК-2: высоко на этом слове, потом вниз. 4. Нет такого слова, но стоит «?»? Это ИК-3: на нужном слове голос вверх. 5. Точка? Это ИК-1: голос вниз. 6. Прочитайте вслух дважды, положив руку на горло или проводя пальцем по рисунку.",
     "1. Gapni ichingizda oʻqing va urgʻuli boʻgʻinlarni toping. 2. Oxiridagi belgiga qarang: nuqta yoki «?». 3. кто, что yoki где bormi? Bu ИК-2: shu soʻzda baland, soʻng past. 4. Bunday soʻz yoʻq, lekin «?» bormi? Bu ИК-3: kerakli soʻzda ovoz koʻtariladi. 5. Nuqtami? Bu ИК-1: ovoz pasayadi. 6. Ovoz chiqarib ikki marta oʻqing; qoʻlingizni boʻgʻizga qoʻying yoki barmoq bilan rasm boʻylab yuring.",
     "1. Read the sentence silently and find the stressed syllables. 2. Look at the mark at the end: a full stop or «?». 3. Is there кто, что or где? That is ИК-2: high on this word, then down. 4. No such word but there is «?»? That is ИК-3: the voice goes up on the right word. 5. A full stop? That is ИК-1: the voice goes down. 6. Read aloud twice, with your hand on your throat or tracing the picture with your finger.")
 ],
 gloss:[
  ["мелодия","ohang (melodiya)","melody"],
  ["точка","nuqta","full stop"],["голос","ovoz","voice"],["вверх / вниз","yuqoriga / pastga","up / down"],
  ["согласная","undosh","consonant"],["гласная","unli","vowel"],["звонкая","jarangli","voiced"],["глухая","jarangsiz","voiceless"],
  ["оглушение","jarangsizlanish","devoicing"],["слог","boʻgʻin","syllable"],
  ["ударение","urgʻu","stress"],
  ["предложение","gap","sentence"],["вывеска","peshlavha (vyveska)","sign (over a shop)"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],
  ["диалог","dialog","dialogue"],["партнёр","sherik","partner"],
  ["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["прочитайте","oʻqing","read"],
  ["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"]
 ],
 // итог модуля: [урок, что узнали, пример]
 recap:[
  ["0.1",T3("первые буквы А Е К М О Т, слоги, вывески","birinchi harflar А Е К М О Т, boʻgʻinlar, peshlavhalar","the first letters А Е К М О Т, syllables, signs"),"мама, кот"],
  ["0.2",T3("«ложные друзья» В Н Р С У Х","«yolgʻon doʻstlar» В Н Р С У Х","«false friends» В Н Р С У Х"),"нос, рука"],
  ["0.3",T3("новые буквы Б Г Д Л П И","yangi harflar Б Г Д Л П И","new letters Б Г Д Л П И"),"брат, дом"],
  ["0.4",T3("Ж З Ф Ц Ч Ш Щ","Ж З Ф Ц Ч Ш Щ","Ж З Ф Ц Ч Ш Щ"),"школа, чашка"],
  ["0.5",T3("Э Ю Я Й Ё: «двойные» гласные и Й","Э Ю Я Й Ё: «qoʻsh» unlilar va Й","Э Ю Я Й Ё: «double» vowels and Й"),"музей, ёлка"],
  ["0.6",T3("ударение и редукция гласных","urgʻu va unlilarning qisqarishi","stress and vowel reduction"),"молоко"],
  ["0.7",T3("твёрдые и мягкие согласные, Ь","qattiq va yumshoq undoshlar, Ь","hard and soft consonants, Ь"),"день, письмо"],
  ["0.8",T3("Ы и И; жи, ши, ци","Ы va И; жи, ши, ци","Ы and И; жи, ши, ци"),"рыба, машина"],
  ["0.9",T3("звонкие и глухие, оглушение, Ъ","jarangli va jarangsiz undoshlar, jarangsizlanish, Ъ","voiced and voiceless consonants, devoicing, Ъ"),"друг, подъезд"],
  ["0.10",T3("чтение слов и интонация ИК-1, ИК-2, ИК-3","soʻzlarni oʻqish va ИК-1, ИК-2, ИК-3 intonatsiyasi","reading words and the intonation ИК-1, ИК-2, ИК-3"),"Кто там?"]
 ],
 mother:{
  uz:["Oʻzbek tilida savol -mi yuklamasi bilan yasaladi («Bu harfmi?»). Rus tilida bunday yuklama yoʻq: «Это буква?» — soʻz tartibi oʻzgarmaydi, faqat ovoz (ИК-3) va «?» belgisi oʻzgaradi. Shuning uchun ovoz ohangiga alohida eʼtibor bering.",
      "«Кто?», «что?», «где?» bilan savolda ovoz oxirida koʻtarilmaydi (ИК-2). Eng baland joy — soʻroq soʻzda, soʻng ovoz pasayadi. Oxirida koʻtarsangiz, savol ИК-3 kabi eshitiladi.",
      "Ohang urgʻuli boʻgʻinga bogʻliq. Urgʻusiz boʻgʻinlar qisqa va tez aytiladi (A1-0.6): «хорошо» — [харашо], «ответ» — [атвет].",
      "«Что» soʻzi «shto» deb oʻqiladi, «chto» deb emas. Uni butunligicha yodlang."],
  en:["In English a yes/no question changes the word order («Is this a letter?»). In Russian the order stays the same: «Это буква?» — only the voice (ИК-3) and the question mark change. So listen to the melody carefully.",
      "In a question with «кто?», «что?», «где?» the voice does not rise at the end (ИК-2). The highest place is on the question word, then the voice goes down. If you rise at the end, the question sounds like ИК-3.",
      "The melody depends on the stressed syllable. Unstressed syllables are short and fast (A1-0.6): «хорошо» — [харашо], «ответ» — [атвет].",
      "The word «что» is read «shto», not «chto». Learn it as a whole."]
 },
 chk:[
  T3("Я знаю все 33 буквы русского алфавита и могу назвать их по порядку.","Men rus alifbosining barcha 33 harfini bilaman va ularni tartib bilan ayta olaman.","I know all 33 letters of the Russian alphabet and can say them in order."),
  T3("Я читаю слово по шести шагам: слоги, ударение, безударные гласные, мягкость, оглушение, Ь и Ъ.","Men soʻzni olti qadam boʻyicha oʻqiyman: boʻgʻinlar, urgʻu, urgʻusiz unlilar, yumshoqlik, jarangsizlanish, Ь va Ъ.","I read a word by six steps: syllables, stress, unstressed vowels, softness, devoicing, Ь and Ъ."),
  T3("Я знаю три мелодии: ИК-1 — точка, голос вниз; ИК-2 — вопрос со словом кто, что, где, высоко на этом слове; ИК-3 — вопрос без такого слова, голос вверх на нужном слове.","Men uch ohangni bilaman: ИК-1 — nuqta, ovoz pasayadi; ИК-2 — кто, что, где bilan savol, shu soʻzda baland; ИК-3 — bunday soʻzsiz savol, kerakli soʻzda ovoz koʻtariladi.","I know three melodies: ИК-1 — a full stop, the voice goes down; ИК-2 — a question with кто, что, где, high on that word; ИК-3 — a question without such a word, the voice goes up on the right word."),
  T3("Я различаю «Это дом.» и «Это дом?» по голосу и по знаку в конце.","Men «Это дом.» va «Это дом?» ni ovoz va oxiridagi belgi boʻyicha farqlayman.","I can tell «Это дом.» and «Это дом?» apart by the voice and by the mark at the end."),
  T3("Я читаю слово что как [што] и знаю, что его нужно запомнить целиком.","Men что soʻzini [што] deb oʻqiyman va uni butunligicha yodlash kerakligini bilaman.","I read the word что as [што] and know that it must be remembered as a whole.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий модуль — A1-1 «Первые слова»: урок A1-1.1 «Это… Кто это? Что это?». Три мелодии вам пригодятся сразу.","Keyingi modul — A1-1 «Birinchi soʻzlar»: A1-1.1 darsi «Это… Кто это? Что это?». Uch ohang sizga darrov kerak boʻladi.","The next module is A1-1 «First words»: lesson A1-1.1 «Это… Кто это? Что это?». The three melodies will be useful at once.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — буквы урока, среди них Ь, Ъ, Ы, И) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflari, ular orasida Ь, Ъ, Ы, И) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the letters of the lesson, Ь, Ъ, Ы, И among them) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог (или ударная буква Ё). Знак ′ — мягкость (в записи чтения).","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor (yoki urgʻuli harf Ё). Belgi ′ — yumshoqlik (oʻqilish yozuvida).","The mark ´ shows the stressed vowel. No mark — the word has one syllable (or the stressed letter Ё). The mark ′ means softness (in the notation of readings).")
};
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["ЦВЕТОК"],["ДЕРЕВО"],["ВОПРОС"]];
LESSON.menu=[["ОБЕД"],["ЩИ"],["ХЛЕБ"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Кто там?","Kim u yerda?","Who is there?"],
 ["Там мама.","U yerda ona.","Mum is there."],
 ["Там мама?","U yerda onami?","Is mum there?"],
 ["Что это?","Bu nima?","What is this?"],
 ["Это слово.","Bu soʻz.","This is a word."],
 ["Это буква?","Bu harfmi?","Is this a letter?"],
 ["Где дом?","Uy qayerda?","Where is the house?"],
 ["Здесь дом.","Uy bu yerda.","The house is here."],
 ["Там щи.","U yerda shchi.","Shchi is there."],
 ["Там ёж.","U yerda tipratikan.","A hedgehog is there."],
 ["Там цветок?","U yerda gulmi?","Is a flower there?"],
 ["Хорошо.","Yaxshi.","Good."]
];
// тексты с мелодией: s — строки (со знаками ударения), k — номер ИК каждой строки, u/e — перевод
LESSON.text={t:"Читаем: в классе",
 s:["— Что э'то?","— Э'то сло'во.","— Где сло'во?","— Здесь сло'во.","— Э'то бу'ква?","— Нет. Э'то сло'во.","— Хорошо'."],
 k:[2,1,2,1,3,1,1],
 u:["— Bu nima?","— Bu soʻz.","— Soʻz qayerda?","— Soʻz bu yerda.","— Bu harfmi?","— Yoʻq. Bu soʻz.","— Yaxshi."],
 e:["— What is this?","— This is a word.","— Where is the word?","— The word is here.","— Is this a letter?","— No. This is a word.","— Good."]};
LESSON.text2={t:"Читаем: в кафе",
 s:["— Где обе'д?","— Здесь.","— Там щи?","— Да. Там щи и хлеб.","— Хорошо'."],
 k:[2,1,3,1,1],
 u:["— Tushlik qayerda?","— Bu yerda.","— U yerda shchimi?","— Ha. U yerda shchi va non.","— Yaxshi."],
 e:["— Where is lunch?","— Here.","— Is shchi there?","— Yes. Shchi and bread are there.","— Good."]};

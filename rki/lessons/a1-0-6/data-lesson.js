// Данные теории урока A1-0.6. Все тексты — {ru,uz,en}. ' после гласной в русском слове — знак ударения (ac()).
// Русские слова-примеры — только из букв уроков 0.1–0.5. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в английских строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  stress:T3("Ударение","Urgʻu","Stress"),
  where:T3("Где стоит ударение","Urgʻu qayerda boʻladi","Where the stress stands"),
  free:T3("Ударение учат вместе со словом","Urgʻuni soʻz bilan birga yodlaydilar","Learn the stress together with the word"),
  meaning:T3("Ударение может менять слово (необязательно)","Urgʻu soʻzni oʻzgartirishi mumkin (ixtiyoriy)","Stress can change the word (optional)"),
  how:T3("Как найти ударный слог","Urgʻuli boʻgʻinni qanday topish kerak","How to find the stressed syllable"),
  weak:T3("Безударные гласные слабые","Urgʻusiz unlilar kuchsiz","Unstressed vowels are weak"),
  rule:T3("Правило: О → [а], Е и Я → [и] (в начале слова Я → [йи])","Qoida: О → [а], Е va Я → [и] (soʻz boshida Я → [йи])","The rule: О → [а], Е and Я → [и] (at the start of a word Я → [йи])"),
  words:T3("Читаем слова урока по правилу","Dars soʻzlarini qoida boʻyicha oʻqiymiz","Reading the words of the lesson by the rule"),
  write:T3("Читаем по правилу, пишем по словарю","Qoida boʻyicha oʻqiymiz, lugʻat boʻyicha yozamiz","Read by the rule, write as in the dictionary"),
  rev:T3("Слова урока A1-0.1: теперь с ударением","A1-0.1 darsi soʻzlari: endi urgʻu bilan","Words of lesson A1-0.1: now with stress"),
  trap:T3("Слово-исключение","Istisno soʻz","An exception"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Русская клавиатура","Rus klaviaturasi","The Russian keyboard")
 },
 stressIntro:[
  T3("В русском слове из двух и более слогов один слог — ударный. Его произносят громче, дольше и яснее остальных. Над ударной гласной ставят знак ´: ма'ма, вода', молоко'. В слове из одного слога знак не нужен (кот): слог один, и он ударный.",
     "Rus tilida ikki va undan ortiq boʻgʻinli soʻzda bitta boʻgʻin urgʻuli boʻladi. Uni qolganlaridan kuchliroq, uzunroq va aniqroq aytishadi. Urgʻuli unli ustiga ´ belgisi qoʻyiladi: ма'ма, вода', молоко'. Bir boʻgʻinli soʻzda (кот) belgi kerak emas: boʻgʻin bitta va u urgʻuli.",
     "In a Russian word of two or more syllables one syllable is stressed. It is said louder, longer and clearer than the others. The mark ´ goes over the stressed vowel: ма'ма, вода', молоко'. A word of one syllable (кот) needs no mark: it has one syllable, and it is stressed.")
 ],
 whereIntro:T3("Ударение в русском языке свободное: оно может стоять на любом слоге. Одного правила для всех слов нет.",
  "Rus tilida urgʻu erkin: u istalgan boʻgʻinda boʻlishi mumkin. Hamma soʻz uchun bitta qoida yoʻq.",
  "Russian stress is free: it can stand on any syllable. There is no single rule for all words."),
 whereRows:[
  [T3("Первый слог","Birinchi boʻgʻin","The first syllable"),["ма'ма","шко'ла","у'лица"]],
  [T3("Последний слог","Oxirgi boʻgʻin","The last syllable"),["вода'","река'","молоко'"]],
  [T3("Средний слог","Oʻrtadagi boʻgʻin","A middle syllable"),["соба'ка","кака'о","коме'та"]]
 ],
 free:[
  T3("Поэтому ударение запоминают вместе со словом. В словаре урока над ударной гласной стоит знак. Записывая слово в тетрадь, ставьте знак сразу.",
     "Shuning uchun urgʻu soʻz bilan birga yodlanadi. Dars lugʻatida urgʻuli unli ustida belgi bor. Soʻzni daftarga yozganda belgini darrov qoʻying.",
     "So the stress is learned together with the word. In the word list of the lesson the stressed vowel has a mark. When you write a word in your notebook, put the mark at once.")
 ],
 meaning:[
  T3("За'мок — большое здание, замо'к — то, чем закрывают дверь. Му'ка — страдание, мука' — то, из чего пекут хлеб. Это редкие случаи, но они показывают: ударение — часть слова.",
     "За'мок — qasr (katta bino), замо'к — qulf. Му'ка — azob, мука' — un. Bunday holatlar kam, lekin ular urgʻu soʻzning bir qismi ekanini koʻrsatadi.",
     "За'мок is a castle (a big building), замо'к is a lock. Му'ка is torment, мука' is flour. These cases are rare, but they show that stress is a part of the word.")
 ],
 how:[
  T3("1. Сосчитайте гласные: сколько гласных, столько и слогов. 2. Скажите слово вслух. Какой слог «выделяется»? 3. Проверьте по словарю урока (знак ´) и запишите слово со знаком. Буква Ё, как правило, ударная.",
     "1. Unlilarni sanang: unli nechta boʻlsa, boʻgʻin ham shuncha. 2. Soʻzni ovoz chiqarib ayting. Qaysi boʻgʻin «ajralib turadi»? 3. Dars lugʻati boʻyicha tekshiring (´ belgisi) va soʻzni belgi bilan yozing. «Ё» harfi odatda urgʻuli boʻladi.",
     "1. Count the vowels: as many vowels, as many syllables. 2. Say the word aloud. Which syllable «stands out»? 3. Check it in the word list of the lesson (the mark ´) and write the word with the mark. The letter Ё, as a rule, is stressed.")
 ],
 weak:[
  T3("В русском слове ударный слог «забирает» почти всю силу, поэтому безударные гласные звучат слабее и короче, а некоторые меняются на другой звук. Это называется редукцией. В узбекском языке безударные гласные почти не меняются, и «о» привыкли читать как «oʻ» везде. В русском так читать нельзя.",
     "Rus tilida urgʻuli boʻgʻin deyarli butun kuchni oladi, shuning uchun urgʻusiz unlilar kuchsizroq va qisqaroq aytiladi, baʼzilari esa boshqa tovushga aylanadi. Bunga reduksiya deyiladi. Oʻzbek tilida unlilar urgʻusiz boʻgʻinda ham deyarli oʻz tovushini saqlaydi, shuning uchun rus «о» harfini hamma joyda «oʻ» deb oʻqish odat boʻlib qolgan. Rus tilida bunday oʻqib boʻlmaydi.",
     "In a Russian word the stressed syllable takes almost all the energy, so unstressed vowels are weaker and shorter, and some change into another sound. This is called reduction. English does it too: a-BOUT, ba-NA-na. In Uzbek unstressed vowels keep their sound, so learners often read «о» as a clear «oʻ» everywhere. In Russian you cannot read like that."),
  T3("Квадратные скобки [ ] показывают, как слово звучит: [а] — это звук «а».",
     "Kvadrat qavs [ ] ichida soʻz qanday eshitilishi yoziladi: [а] — «а» tovushi.",
     "Square brackets [ ] show how a word sounds: [а] is the sound «а».")
 ],
 ruleHead:[T3("Буква без ударения","Urgʻusiz harf","Letter without stress"),T3("Читается","Oʻqiladi","Is read as"),T3("Пример","Misol","Example")],
 ruleRows:[
  ["О","[а]","молоко'","[малако']"],
  ["Е","[и]","река'","[рика']"],
  ["Я","[йи]","яйцо'","[йийцо']"],
  ["А","[а]","трава'","[трава']"]
 ],
 ruleNote:[
  T3("Безударная «а» тоже слабее и короче, но звучит как [а]. Под ударением гласная звучит чётко: шко'ла — [шко'ла], ма'ма — [ма'ма]. В начале слова «я» читается [йи]: яйцо' — [йийцо'] (я = йи, потом отдельное «й»).",
     "Urgʻusiz «а» ham kuchsizroq va qisqaroq, lekin [а] deb eshitiladi. Urgʻu ostida unli aniq eshitiladi: шко'ла — [шко'ла], ма'ма — [ма'ма]. Soʻz boshida «я» [йи] deb oʻqiladi: яйцо' — [йийцо'] (я = йи, keyin alohida «й»).",
     "Unstressed «а» is also weaker and shorter, but it sounds like [а]. Under stress a vowel is clear: шко'ла — [шко'ла], ма'ма — [ма'ма]. At the start of a word «я» is read [йи]: яйцо' — [йийцо'] (я = йи, then a separate «й»).")
 ],
 ruleWhy:T3("Почему так? Слабый слог короткий: гласная не успевает прозвучать чётко и упрощается — «о» звучит как «а», «е» как «и». Это простое правило для начала: слабые гласные звучат ещё тоньше, но [а] и [и] — хорошее приближение.",
  "Nega shunday? Kuchsiz boʻgʻin qisqa: unli aniq aytishga ulgurilmaydi va soddalashadi — «о» «а» kabi, «е» «и» kabi eshitiladi. Bu boshlanish uchun oddiy qoida: urgʻusiz unlilar yanada zaifroq eshitiladi, lekin [а] va [и] yaxshi yaqinlashuv.",
  "Why? A weak syllable is short: the vowel has no time to be clear and gets simpler — «о» sounds like «а», «е» like «и». This is a simple rule for a start: weak vowels sound even lighter, but [а] and [и] are a good approximation."),
 wordsNote:T3("Слог с ударением в записи — заглавными: ma-la-KO. Знак ´ и квадратные скобки [ ] показывают, как слово звучит.",
  "Yozuvda urgʻuli boʻgʻin bosh harflar bilan berilgan: ma-la-KO. ´ belgisi va kvadrat qavslar [ ] soʻz qanday eshitilishini koʻrsatadi.",
  "In the Latin spelling the stressed syllable is in capitals: ma-la-KO. The mark ´ and the square brackets [ ] show how the word sounds."),
 write:[
  T3("Читаем по правилу, а пишем так, как в словаре. «Малако» и «вада» — ошибки: пишите молоко, вода. Написание слова запоминают вместе со словом, как и ударение. Писать «как слышу» в русском нельзя.",
     "Qoida boʻyicha oʻqiymiz, yozishda esa lugʻatdagidek yozamiz. «Малако» va «вада» — xato: молоко, вода deb yozing. Soʻzning yozilishi ham urgʻu kabi soʻz bilan birga yodlanadi. Rus tilida «eshitganimcha» yozib boʻlmaydi.",
     "We read by the rule, but we write as in the dictionary. «Малако» and «вада» are mistakes: write молоко, вода. The spelling of a word is learned together with the word, like the stress. In Russian you cannot write «as I hear».")
 ],
 revIntro:T3("В уроке A1-0.1 вы читали слова так, как они написаны. Это был хороший старт. Теперь у вас есть правило: смотрите, как эти слова звучат на самом деле.",
  "A1-0.1 darsida soʻzlarni yozilganidek oʻqigansiz. Bu yaxshi boshlanish edi. Endi sizda qoida bor: shu soʻzlar aslida qanday eshitilishini koʻring.",
  "In lesson A1-0.1 you read the words as they are written. That was a good start. Now you have a rule: see how these words really sound."),
 revRows:["ма'ма","а'том","като'к","коме'та","кета'"],
 trap:[
  T3("Слово кака'о — исключение: последняя «о» не меняется, [кака'о]. Это иностранное слово. Запомните его целиком: ударение, чтение и написание.",
     "Кака'о soʻzi — istisno: oxirgi «о» oʻzgarmaydi, [кака'о]. Bu chet soʻzi. Uni butunlay yodlang: urgʻu, oʻqilishi va yozilishi.",
     "The word кака'о is an exception: the last «о» does not change, [кака'о]. It is a foreign word. Learn it as a whole: the stress, the reading and the spelling.")
 ],
 mother:{
  uz:["Rus «о» harfini odatda «oʻ» deb oʻqiymiz. Rus tilida esa urgʻusiz «о» — [а]: молоко' — «малако'», «moloʻkoʻ» emas. Urgʻuli «о» esa aniq eshitiladi: шко'ла.",
      "Urgʻusiz «е» va «я» — [и] ga yaqin (oʻzbekcha «i» kabi): река' — «рика'», весна' — «висна'». «Е» ni har doim «ye» deb oʻqimang.",
      "Urgʻuli boʻgʻinni kuchli va uzun, qolganlarini qisqa ayting: ma-la-KOʻ. Oxirgi boʻgʻinga urgʻu qoʻyish odatini (kitOB, maktAB) rus soʻzlariga koʻchirmang: ШКО'ла, У'лица, МА'ма.",
      "Yozuv oʻzgarmaydi: [а] eshitilsa ham, молоко deb yoziladi."],
  en:["Learners often read every «о» as a clear «o». In Russian unstressed «о» is [а]: молоко' is «malako», not «moloko». Stressed «о» is clear: шко'ла.",
      "Unstressed «е» and «я» sound close to [и] (like the short «i» in «sit»): река' — «рика'», весна' — «висна'». Do not always read «е» as «ye».",
      "English also saves energy on weak syllables (a-BOUT, ba-NA-na), so the idea is not new to you. Do the same in Russian, but with other letters: о → а, е → и.",
      "Spelling does not change: you hear [а], but you write молоко."]
 },
 chk:[
  T3("Я знаю: в слове из двух и более слогов один слог ударный — громче, дольше, яснее.","Men bilaman: ikki va undan ortiq boʻgʻinli soʻzda bitta boʻgʻin urgʻuli — kuchliroq, uzunroq, aniqroq.","I know: in a word of two or more syllables one syllable is stressed — louder, longer, clearer."),
  T3("Я ставлю знак ударения в словах урока.","Men dars soʻzlarida urgʻu belgisini qoʻyaman.","I put the stress mark in the words of the lesson."),
  T3("Я знаю: безударное «о» читается [а], безударные «е» и «я» — [и] (в начале слова «я» — [йи]).","Men bilaman: urgʻusiz «о» [а] deb, urgʻusiz «е» va «я» [и] deb oʻqiladi (soʻz boshida «я» — [йи]).","I know: unstressed «о» is read [а], unstressed «е» and «я» are read [и] (at the start of a word «я» is [йи])."),
  T3("Я читаю слова урока по правилу: молоко' — [малако'].","Men dars soʻzlarini qoida boʻyicha oʻqiyman: молоко' — [малако'].","I read the words of the lesson by the rule: молоко' — [малако']."),
  T3("Я пишу слова так, как в словаре, а не так, как слышу.","Men soʻzlarni eshitganimdek emas, lugʻatdagidek yozaman.","I write words as in the dictionary, not as I hear them.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить». Запоминайте слово со знаком ударения и чтением.","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish». Soʻzni urgʻu belgisi va oʻqilishi bilan yodlang.","Learn the core words: the «Words» tab → «Learn». Remember each word with its stress mark and its reading."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.7): твёрдые и мягкие согласные.","Keyingi dars (A1-0.7): qattiq va yumshoq undoshlar.","Next lesson (A1-0.7): hard and soft consonants.")
 ],
 kbd:T3("В тренажёре и тесте нажимайте буквы на экране («экранная клавиатура» — все 30 букв, которые вы уже знаете) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — siz bilgan barcha 30 harf) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with all 30 letters you already know) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Экранная клавиатура работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. В словарях и учебниках его ставят, в обычных текстах — нет: там ударение нужно знать.",
  "´ belgisi urgʻuli unlini koʻrsatadi. Lugʻat va darsliklarda u qoʻyiladi, oddiy matnlarda esa yoʻq: u yerda urgʻuni bilish kerak.",
  "The mark ´ shows the stressed vowel. Dictionaries and textbooks have it; ordinary texts do not: there you must know the stress."),
 goalRu:n=>`Находить по знаку и ставить ударение в русских словах; знать, что безударное «о» читается [а], а безударные «е» и «я» — [и]; читать ${n} слов урока по правилу; писать слова так, как в словаре.`,
 goalUz:n=>`Rus soʻzlarida urgʻuni belgi boʻyicha topish va qoʻyish; urgʻusiz «о» [а] deb, urgʻusiz «е» va «я» [и] deb oʻqilishini bilish; dars soʻzlaridan ${n} tasini qoida boʻyicha oʻqish; soʻzlarni lugʻatdagidek yozish.`,
 goalEn:n=>`To find and mark the stress in Russian words by the mark; to know that unstressed «о» is read [а] and unstressed «е» and «я» are read [и]; to read ${n} words of the lesson by the rule; to write words as in the dictionary.`
};
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там молоко'.","U yerda sut.","There is milk there."],
 ["Там вода'.","U yerda suv.","There is water there."],
 ["Там окно'.","U yerda deraza.","There is a window there."],
 ["Там дорога'.","U yerda yoʻl.","There is a road there."],
 ["Там трава'.","U yerda oʻt.","There is grass there."],
 ["Там соба'ка.","U yerda it.","There is a dog there."],
 ["Там река'.","U yerda daryo.","There is a river there."],
 ["Там у'лица.","U yerda koʻcha.","There is a street there."],
 ["Там шко'ла.","U yerda maktab.","There is a school there."],
 ["Там кака'о.","U yerda kakao.","There is cocoa there."],
 ["— Кто там? — Там сестра'.","— Kim u yerda? — U yerda opa yoki singil.","— Who is there? — A sister is there."],
 ["— Кто там? — Там ма'ма.","— Kim u yerda? — U yerda ona.","— Who is there? — Mum is there."]
];
LESSON.text={t:"Читаем: «Кто там?»",s:["— Кто там?","— Там ма'ма.","— Там сестра'?","— Там сестра'. Там соба'ка."],
 u:["— Kim u yerda?","— U yerda ona.","— Opa yoki singil u yerdami?","— U yerda opa yoki singil. U yerda it."],
 e:["— Who is there?","— Mum is there.","— Is a sister there?","— A sister is there. A dog is there."]};
LESSON.textT=["Oʻqiymiz: «Кто там?»","Reading: «Кто там?»"];

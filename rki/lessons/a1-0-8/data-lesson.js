// Данные теории урока A1-0.8 «Ы и И. Ж, Ш, Ц». Все тексты — {ru,uz,en}. ' после гласной — знак ударения.
// Русские слова-примеры — только из букв уроков 0.1–0.5, Ь (урок 0.7) и Ы (новая); Ъ нельзя (урок 0.9).
// Знак мягкости в чтении — ′ (не апостроф, чтобы не путать со знаком ударения); ï — латинская запись звука [ы].
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  y:T3("Новая буква Ы","Yangi harf Ы","The new letter Ы"),
  pair:T3("Ы и И — пара","Ы va И — juftlik","Ы and И are a pair"),
  yb:T3("Ы и Ь: не путайте","Ы va Ь: adashtirmang","Ы and Ь: do not mix them up"),
  zh:T3("Ж, Ш, Ц: буква И читается [ы]","Ж, Ш, Ц: И harfi [ы] deb oʻqiladi","Ж, Ш, Ц: the letter И is read [ы]"),
  how:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  write:T3("Как писать Ы","Ы ni qanday yozish kerak","How to write Ы"),
  syl:T3("Ы и слоги","Ы va boʻgʻinlar","Ы and syllables"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 ys:[
  T3("Ы — новая гласная буква. Звук [ы] похож на «и», но язык отодвинут назад. Попробуйте: скажите «и», потом, не меняя положения губ, отодвиньте язык назад — получится «ы». Губы не вытягивайте и не улыбайтесь.",
     "Ы — yangi unli harf. [ы] tovushi «и» ga oʻxshaydi, lekin til orqaga tortiladi. Sinab koʻring: «и» ni ayting, soʻng lablar holatini oʻzgartirmay tilni orqaga torting — «ы» chiqadi. Lablarni choʻzmang va jilmaymang.",
     "Ы is a new vowel letter. The sound [ы] is like «и», but the tongue is pulled back. Try it: say «и», then, without changing the position of your lips, pull your tongue back — you get «ы». Do not stretch your lips and do not smile."),
  T3("Русские слова не начинаются с Ы: эта буква стоит в середине или в конце слова, после согласной (мы, сын, рыба). Звук [ы] бывает только после твёрдой согласной.",
     "Rus soʻzlari Ы bilan boshlanmaydi: bu harf soʻz oʻrtasida yoki oxirida, undoshdan keyin turadi (мы, сын, рыба). [ы] tovushi faqat qattiq undoshdan keyin keladi.",
     "Russian words do not start with Ы: this letter stands in the middle or at the end of a word, after a consonant (мы, сын, рыба). The sound [ы] comes only after a hard consonant."),
  T3("В записи чтения латиницей [ы] — это ï: «ты» — tï, «сын» — sïn.",
     "Lotincha oʻqilishda [ы] — ï: «ты» — tï, «сын» — sïn.",
     "In the Latin-script reading [ы] is ï: «ты» is tï, «сын» is sïn.")
 ],
 // пары: [буква, твёрдый слог (Ы), мягкий слог (И)]
 pairs6:[["т","ты","ти"],["м","мы","ми"],["с","сы","си"],["р","ры","ри"],["б","бы","би"],["в","вы","ви"]],
 pair:[
  T3("Ы и И — пара, как А — Я, О — Ё, У — Ю, Э — Е. После твёрдой согласной пишут Ы, после мягкой — И: ты — ти, мы — ми, вы — ви (исключение — Ж, Ш, Ц: см. ниже). Это разные звуки, и они меняют слово: быть (boʻlmoq) — бить (urmoq).",
     "Ы va И — juftlik, xuddi А — Я, О — Ё, У — Ю, Э — Е kabi. Qattiq undoshdan keyin Ы, yumshoq undoshdan keyin И yoziladi: ты — ти, мы — ми, вы — ви (istisno — Ж, Ш, Ц: pastga qarang). Bular turli tovushlar va ular soʻzni oʻzgartiradi: быть (boʻlmoq) — бить (urmoq).",
     "Ы and И are a pair, like А — Я, О — Ё, У — Ю, Э — Е. After a hard consonant we write Ы, after a soft one — И: ты — ти, мы — ми, вы — ви (the exception is Ж, Ш, Ц: see below). These are different sounds, and they change the word: быть (to be) — бить (to hit)."),
  T3("Почему так? Мягкость, как и раньше, «записана» в гласной: Ы — твёрдая пара, И — мягкая пара. Теперь вы знаете пять пар гласных: А — Я, О — Ё, У — Ю, Э — Е, Ы — И. Берите Ы только в словах урока: после Г, К, Х Ы не пишут (об этом позже).",
     "Nega bunday? Yumshoqlik, avvalgidek, unli harfda «yozilgan»: Ы — qattiq juft, И — yumshoq juft. Endi siz beshta unli juftligini bilasiz: А — Я, О — Ё, У — Ю, Э — Е, Ы — И. Ы ni faqat dars soʻzlarida oling: Г, К, Х dan keyin Ы yozilmaydi (bu haqda keyinroq).",
     "Why is it so? As before, the softness is «written» in the vowel: Ы is the hard pair, И is the soft pair. Now you know five pairs of vowels: А — Я, О — Ё, У — Ю, Э — Е, Ы — И. Use Ы only in the words of this lesson: after Г, К, Х we do not write Ы (more about this later).")
 ],
 // слова-пары для чтения: [слово, перевод uz, перевод en]
 pairsT:[
  T3("Ы и И меняют слово. Читайте внимательно: быть (boʻlmoq) — бить (urmoq); был (boʻldi) — бил (urdi); мыло (sovun) — мило (yoqimli, shirin).",
     "Ы va И soʻzni oʻzgartiradi. Diqqat bilan oʻqing: быть (boʻlmoq) — бить (urmoq); был (boʻldi) — бил (urdi); мыло (sovun) — мило (yoqimli, shirin).",
     "Ы and И change the word. Read carefully: быть (to be) — бить (to hit); был (was) — бил (hit, past); мыло (soap) — мило (nice, cute).")
 ],
 yb:[
  T3("Ы — гласная буква: у неё есть звук [ы]. Ь — знак: звука нет, он только показывает мягкость согласной перед ним (урок A1-0.7). Ы похожа на Ь с палочкой справа.",
     "Ы — unli harf: uning [ы] tovushi bor. Ь — belgi: tovushi yoʻq, u faqat oldingi undosh yumshoqligini koʻrsatadi (A1-0.7 darsi). Ы oʻng tomonida tayoqchasi bor Ь ga oʻxshaydi.",
     "Ы is a vowel letter: it has the sound [ы]. Ь is a sign: it has no sound and only shows that the consonant before it is soft (lesson A1-0.7). Ы looks like Ь with a stem on the right.")
 ],
 zh:[
  T3("Вы помните (урок A1-0.7): Ж, Ш, Ц — всегда твёрдые. После твёрдой согласной звучит [ы]. Поэтому буква И после Ж, Ш, Ц читается [ы]: жи — [жы], ши — [шы], ци — [цы]. Пишем И, а читаем [ы]: жираф — [жыраф], машина — [машына], цирк — [цырк].",
     "Esingizda boʻlsa (A1-0.7 darsi): Ж, Ш, Ц — doim qattiq. Qattiq undoshdan keyin [ы] tovushi eshitiladi. Shuning uchun Ж, Ш, Ц dan keyingi И harfi [ы] deb oʻqiladi: жи — [жы], ши — [шы], ци — [цы]. И yozamiz, [ы] deb oʻqiymiz: жираф — [жыраф], машина — [машына], цирк — [цырк].",
     "You remember (lesson A1-0.7): Ж, Ш, Ц are always hard. After a hard consonant we hear [ы]. So the letter И after Ж, Ш, Ц is read [ы]: жи — [жы], ши — [шы], ци — [цы]. We write И and read [ы]: жираф — [жыраф], машина — [машына], цирк — [цырк]."),
  T3("В словах этого урока после Ж, Ш, Ц всегда стоит И. Ч и Щ — всегда мягкие, поэтому там И читается как обычно: чи — [чи], щи — [щи].",
     "Shu dars soʻzlarida Ж, Ш, Ц dan keyin doim И turadi. Ч va Щ — doim yumshoq, shuning uchun u yerda И odatdagidek oʻqiladi: чи — [чи], щи — [щи].",
     "In the words of this lesson Ж, Ш, Ц are always followed by И. Ч and Щ are always soft, so there И is read as usual: чи — [чи], щи — [щи].")
 ],
 // таблица «пишем — читаем»: [пишем, читаем кириллицей, читаем uz/en латиницей, пояснение]
 zhT:[["жи","жы","zhï"],["ши","шы","shï"],["ци","цы","tsï"],["ми","ми","mi"],["чи","чи","chi"]],
 how:[
  T3("1. Найдите гласные буквы. 2. Ы читайте [ы]: согласная перед ней твёрдая. 3. И после Ж, Ш, Ц читайте [ы]. 4. И после других согласных читайте [и]: согласная перед ней мягкая. 5. Ь не читайте: звука нет. Безударные о, е читайте по правилу урока A1-0.6.",
     "1. Unli harflarni toping. 2. Ы ni [ы] deb oʻqing: undosh qattiq. 3. Ж, Ш, Ц dan keyingi И ni [ы] deb oʻqing. 4. Boshqa undoshlardan keyingi И ni [и] deb oʻqing: undosh yumshoq. 5. Ь ni oʻqimang: tovushi yoʻq. Urgʻusiz о, е ni A1-0.6 darsi qoidasi boʻyicha oʻqing.",
     "1. Find the vowel letters. 2. Read Ы as [ы]: the consonant before it is hard. 3. Read И after Ж, Ш, Ц as [ы]. 4. Read И after other consonants as [и]: the consonant before it is soft. 5. Do not read Ь: it has no sound. Read unstressed о, е by the rule of lesson A1-0.6.")
 ],
 write:[
  T3("Ы состоит из двух частей: слева — как Ь, справа — прямая палочка. Заглавная Ы такая же, только выше. Слов на Ы нет, поэтому заглавную Ы видно только на вывесках: СЫР, РЫБА. В прописях: сначала Ь (одним штрихом), потом справа вертикальная палочка. Строчная ы — той же высоты, что «а».",
     "Ы ikki qismdan iborat: chapda — Ь kabi, oʻngda — toʻgʻri tayoqcha. Bosh Ы ham xuddi shunday, faqat balandroq. Ы bilan boshlanadigan soʻz yoʻq, shuning uchun bosh Ы faqat peshlavhalarda koʻrinadi: СЫР, РЫБА. Propisda: avval Ь (bir chiziq bilan), soʻng oʻng tomonda tik tayoqcha. Kichik ы — «а» bilan bir xil balandlikda.",
     "Ы has two parts: on the left it is like Ь, on the right a straight stem. The capital Ы is the same, only taller. No word starts with Ы, so you see the capital Ы only on signs: СЫР, РЫБА. In a copybook: first Ь (one stroke), then a vertical stem on the right. The small ы is as tall as «а».")
 ],
 syl:[
  T3("Ы — гласная, поэтому слогов столько, сколько гласных букв: сын — 1 слог, ры-ба — 2 слога, ма-ши-на — 3 слога. Если между гласными две согласные, граница слога проходит между ними: цифра делится «циф-ра». Так слоги написаны в таблице слов.",
     "Ы — unli, shuning uchun boʻgʻinlar unli harflar qancha boʻlsa, shuncha: сын — 1 boʻgʻin, ры-ба — 2 boʻgʻin, ма-ши-на — 3 boʻgʻin. Unlilar orasida ikkita undosh boʻlsa, boʻgʻin chegarasi ularning orasida: цифра «циф-ра» deb boʻlinadi. Soʻzlar jadvalida boʻgʻinlar shunday yozilgan.",
     "Ы is a vowel, so a word has as many syllables as it has vowel letters: сын — 1 syllable, ры-ба — 2, ма-ши-на — 3. If two consonants stand between vowels, the boundary is between them: цифра is split «циф-ра». The syllables in the word table are written this way.")
 ],
 gloss:[
  ["согласная","undosh","consonant"],["гласная","unli","vowel"],["твёрдая","qattiq","hard"],["мягкая","yumshoq","soft"],
  ["мягкий знак","yumshoq belgi","soft sign"],["пара","juftlik","pair"],["слог","boʻgʻin","syllable"],["слово","soʻz","word"],
  ["буква","harf","letter"],["звук","tovush","sound"],["предложение","gap","sentence"],["вывеска","peshlavha (vyveska)","sign (over a shop)"],
  ["меню","menyu","menu"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],["ключ","kalit (javoblar)","key (answers)"],
  ["образец","namuna","model"],["ударение","urgʻu","stress"],["выберите","tanlang","choose"],["вставьте","qoʻying","put in"],
  ["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["прочитайте","oʻqing","read"],["найдите","toping","find"],
  ["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"],["быть","boʻlmoq","to be"],["бить","urmoq","to hit"],["был","boʻldi","was"],["бил","urdi","hit (past)"],["мило","yoqimli, shirin","nice, cute"]
 ],
 mother:{
  uz:["Oʻzbek alifbosida «ы» harfi yoʻq. Oʻzbekcha «i» koʻpincha «ы» ga yaqin eshitiladi, shuning uchun rus «и» ni oldinga, jilmayib aytish kerak: «ти» — «ты» emas. «Сын» — «sïn», «мы» — «mï». Bu ikki tovush soʻzni oʻzgartiradi: быть (boʻlmoq) — бить (urmoq), был (boʻldi) — бил (urdi).",
      "«Ж», «Ш», «Ц» dan keyingi «и» harfiga ehtiyot boʻling: u «ы» deb oʻqiladi. «Машина» — «mashïna», «mashina» emas; «цирк» — «tsïrk», «tsirk» emas; «жираф» — «zhïraf».",
      "«Ты» va «вы» — oʻzbekchadagi «sen» va «siz» ga oʻxshash: «ты» — yaqin doʻstga yoki bolaga, «вы» — hurmat bilan yoki bir necha kishiga. Notanish kishiga «вы» deng."],
  en:["English has no letter for the sound [ы]. Do not read «сын» as «seen» or «sin»: the tongue is pulled back, the lips do not smile. «Мы» is not «me»: it is «mï».",
      "Watch the letter «и» after Ж, Ш, Ц: it is read [ы]. «Машина» is «ma-shï-na», not «ma-shee-na»; «цирк» is «tsïrk»; «жираф» is «zhï-raf».",
      "«Ты» and «вы» both mean «you». «Ты» is for one friend or a child; «вы» is polite, or for more than one person. Use «вы» to a stranger."]
 },
 chk:[
  T3("Я знаю: Ы — гласная буква со звуком [ы]; русские слова не начинаются с Ы. Я читаю: ты, мы, вы, сын, сыр.","Men bilaman: Ы — [ы] tovushli unli harf; rus soʻzlari Ы bilan boshlanmaydi. Men oʻqiyman: ты, мы, вы, сын, сыр.","I know: Ы is a vowel letter with the sound [ы]; Russian words do not start with Ы. I read: ты, мы, вы, сын, сыр."),
  T3("Я знаю пару Ы — И: после твёрдой согласной Ы (ты), после мягкой И (ти).","Men Ы — И juftligini bilaman: qattiq undoshdan keyin Ы (ты), yumshoq undoshdan keyin И (ти).","I know the pair Ы — И: after a hard consonant Ы (ты), after a soft one И (ти)."),
  T3("Я знаю: после Ж, Ш, Ц буква И читается [ы]: жираф, машина, цирк.","Men bilaman: Ж, Ш, Ц dan keyin И harfi [ы] deb oʻqiladi: жираф, машина, цирк.","I know: after Ж, Ш, Ц the letter И is read [ы]: жираф, машина, цирк."),
  T3("Я не путаю Ы и Ь: Ы — гласная со звуком, Ь — знак без звука.","Men Ы va Ь ni adashtirmayman: Ы — tovushli unli, Ь — tovushsiz belgi.","I do not mix up Ы and Ь: Ы is a vowel with a sound, Ь is a sign with no sound."),
  T3("Я пишу Ы: слева как Ь, справа палочка.","Men Ы ni yozaman: chapda Ь kabi, oʻngda tayoqcha.","I write Ы: like Ь on the left, a stem on the right.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.9): звонкие и глухие согласные, оглушение на конце слова.","Keyingi dars (A1-0.9): jarangli va jarangsiz undoshlar, soʻz oxirida jarangsizlanish.","Next lesson (A1-0.9): voiced and voiceless consonants, devoicing at the end of a word.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — буквы урока, среди них Ы и И) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflari, ular orasida Ы va И) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the letters of the lesson, Ы and И among them) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог. Знак ′ — мягкость, ï — звук [ы] (в записи чтения).","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor. Belgi ′ — yumshoqlik, ï — [ы] tovushi (oʻqilish yozuvida).","The mark ´ shows the stressed vowel. No mark — the word has one syllable. The mark ′ means softness, ï means the sound [ы] (in the notation of readings).")
};
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["ЦИРК"],["ЛЫЖИ"],["МАШИНА"]];
LESSON.menu=[["СЫР"],["РЫБА"],["УЖИН"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там сын.","U yerda oʻgʻil.","The son is there."],
 ["Там сыр.","U yerda pishloq.","Cheese is there."],
 ["Там рыба.","U yerda baliq.","Fish is there."],
 ["Там цирк.","U yerda sirk.","The circus is there."],
 ["Там машина.","U yerda mashina.","A car is there."],
 ["Там лыжи.","U yerda changʻi.","Skis are there."],
 ["Мы там.","Biz u yerdamiz.","We are there."],
 ["Вы там?","Siz u yerdamisiz?","Are you there? (polite, or more than one)"],
 ["Ты там?","Sen u yerdamisan?","Are you there? (to a friend)"]
];
LESSON.text={t:"Читаем: «Вы там?»",s:["— Вы там?","— Да. Мы там.","— Там сын?","— Нет. Там дочь."],
 u:["— Siz u yerdamisiz?","— Ha. Biz u yerdamiz.","— Oʻgʻil u yerdami?","— Yoʻq. Qiz u yerda."],
 e:["— Are you there?","— Yes. We are there.","— Is the son there?","— No. The daughter is there."]};

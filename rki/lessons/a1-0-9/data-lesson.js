// Данные теории урока A1-0.9. Все тексты — {ru,uz,en}. ' после гласной — знак ударения.
// Русские слова-примеры — из букв уроков 0.1–0.8 и Ъ (остальное — метаязык, он переведён; список — TH.gloss).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  hear:T3("Звонкие и глухие согласные","Jarangli va jarangsiz undoshlar","Voiced and voiceless consonants"),
  nopair:T3("Согласные без пары","Juftsiz undoshlar","Consonants without a pair"),
  end:T3("Оглушение: конец слова","Jarangsizlanish: soʻz oxiri","Devoicing: the end of a word"),
  before:T3("Оглушение: перед глухой","Jarangsizlanish: jarangsiz undosh oldida","Devoicing: before a voiceless consonant"),
  spell:T3("Как писать: слышим одно, пишем другое","Qanday yozish kerak: bir narsani eshitamiz, boshqasini yozamiz","How to spell: we hear one thing, we write another"),
  hs:T3("Твёрдый знак Ъ","Qattiq belgi Ъ","The hard sign Ъ"),
  cmp:T3("Ь и Ъ: сравните","Ь va Ъ: solishtiring","Ь and Ъ: compare"),
  how:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  write:T3("Как писать Ъ","Ъ ni qanday yozish kerak","How to write Ъ"),
  syl:T3("Ъ и слоги","Ъ va boʻgʻinlar","Ъ and syllables"),
  abc:T3("Весь алфавит","Butun alifbo","The whole alphabet"),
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
 hear:[
  T3("Согласные бывают звонкие и глухие. Положите ладонь на горло и скажите «ба», потом «па». В «б» горло дрожит — это звонкая согласная. В «п» не дрожит — это глухая. Шесть пар отличаются только этим: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С.",
     "Undoshlar jarangli va jarangsiz boʻladi. Kaftni boʻgʻizga qoʻyib, «ба» deng, soʻng «па». «Б» da boʻgʻiz titraydi — bu jarangli undosh. «П» da titramaydi — bu jarangsiz undosh. Oltita juftlik faqat shu bilan farq qiladi: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С.",
     "Consonants are voiced or voiceless. Put your palm on your throat and say «ба», then «па». In «б» the throat vibrates — it is a voiced consonant. In «п» it does not — it is a voiceless consonant. Six pairs differ only in this: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С."),
  T3("В вашем языке эти пары тоже есть, поэтому слух вам поможет. Новое в русском — другое: иногда звонкая согласная звучит как глухая. Это называется оглушение.",
     "Sizning tilingizda ham bu juftliklar bor, shuning uchun eshitish sizga yordam beradi. Rus tilida yangilik boshqa narsada: baʼzan jarangli undosh jarangsiz kabi eshitiladi. Bu jarangsizlanish deb ataladi.",
     "These pairs exist in your language too, so your ear will help. What is new in Russian is something else: sometimes a voiced consonant sounds voiceless. This is called devoicing.")
 ],
 // пары: [звонкая, глухая]
 pairs6:[["б","п"],["в","ф"],["г","к"],["д","т"],["ж","ш"],["з","с"]],
 nopair:[
  T3("У некоторых согласных пары нет. Всегда звонкие: М, Н, Л, Р, Й. Всегда глухие: Х, Ц, Ч, Щ. Их оглушение не касается.",
     "Baʼzi undoshlarning jufti yoʻq. Doim jarangli: М, Н, Л, Р, Й. Doim jarangsiz: Х, Ц, Ч, Щ. Jarangsizlanish ularga taalluqli emas.",
     "Some consonants have no pair. Always voiced: М, Н, Л, Р, Й. Always voiceless: Х, Ц, Ч, Щ. Devoicing does not touch them.")
 ],
 end:[
  T3("Главное правило. В конце слова звонкая согласная читается как её глухая пара. Пишем друг, а слышим [друк]. Пишем хлеб, а слышим [хл′еп]. Пишем сад — слышим [сат].",
     "Asosiy qoida. Soʻz oxirida jarangli undosh oʻzining jarangsiz jufti kabi oʻqiladi. Yozamiz: друг, eshitamiz: [друк]. Yozamiz: хлеб, eshitamiz: [хл′еп]. Yozamiz: сад — eshitamiz: [сат].",
     "The main rule. At the end of a word a voiced consonant is read as its voiceless pair. We write друг but we hear [друк]. We write хлеб but we hear [хл′еп]. We write сад — we hear [сат]."),
  T3("Почему так? Так произошло в языке исторически: на конце слова русский язык «не держит» звонкость. Это звук, не буква: буква остаётся прежней.",
     "Nega bunday? Bu tilda tarixan shunday boʻlgan: rus tili soʻz oxirida jaranglilikni «tutmaydi». Bu tovushga tegishli, harfga emas: harf oʻzgarmaydi.",
     "Why is it so? This came about in the language historically: at the end of a word Russian does not «hold» voicing. It concerns the sound, not the letter: the letter stays the same.")
 ],
 before:[
  T3("Второе правило. Перед глухой согласной звонкая тоже становится глухой: ложка [лошка], сказка [скаска], лодка [лотка], завтрак [зафтрак]. Пишем Ж, З, Д, В, а слышим Ш, С, Т, Ф.",
     "Ikkinchi qoida. Jarangsiz undosh oldida jarangli undosh ham jarangsiz boʻladi: ложка [лошка], сказка [скаска], лодка [лотка], завтрак [зафтрак]. Ж, З, Д, В yozamiz, Ш, С, Т, Ф eshitamiz.",
     "The second rule. Before a voiceless consonant a voiced one also becomes voiceless: ложка [лошка], сказка [скаска], лодка [лотка], завтрак [зафтрак]. We write Ж, З, Д, В but hear Ш, С, Т, Ф.")
 ],
 // [слово, как слышим (в квадратных скобках — русской транскрипцией), буква-источник, буква-звук]
 endw:[["друг","друк","г","к"],["хлеб","хл′еп","б","п"],["сад","сат","д","т"],["год","гот","д","т"],["зуб","зуп","б","п"],["глаз","глас","з","с"],["нож","нош","ж","ш"]],
 beforew:[["ложка","лошка","ж","ш"],["сказка","скаска","з","с"],["лодка","лотка","д","т"],["завтрак","зафтрак","в","ф"]],
 spell:[
  T3("Слышим одно, пишем другое. Как же не ошибиться? Пока запоминайте слово целиком: смотрите на слово в таблице и в «Словаре», читайте его вслух и пишите по памяти. Позже вы научитесь проверять букву: изменить слово так, чтобы согласная оказалась перед гласной, — и звонкая согласная «проснётся».",
     "Bir narsani eshitamiz, boshqasini yozamiz. Qanday xato qilmaslik kerak? Hozircha soʻzni butunligicha yodlang: jadvaldagi va «Lugʻat»dagi soʻzga qarang, ovoz chiqarib oʻqing va yoddan yozing. Keyinroq harfni tekshirishni oʻrganasiz: soʻzni shunday oʻzgartirish kerakki, undosh unli oldida kelsin — shunda jarangli undosh «uygʻonadi».",
     "We hear one thing and write another. How can we avoid mistakes? For now, remember the whole word: look at the word in the table and in the «Words» tab, read it aloud and write it from memory. Later you will learn to check the letter: change the word so that the consonant stands before a vowel — and the voiced consonant «wakes up».")
 ],
 hs:[
  T3("Твёрдый знак Ъ — буква, но у неё нет звука. Он показывает: согласная перед ним твёрдая, а гласная после него даёт два звука — [й] и гласный: объект [аб-йэкт], въезд [в-йэст], подъезд [пад-йэст], объём [аб-йом].",
     "Qattiq belgi Ъ — harf, lekin uning tovushi yoʻq. U oʻzidan oldingi undosh qattiq ekanini koʻrsatadi, undan keyingi unli esa ikki tovush beradi — [й] va unli: объект [аб-йэкт], въезд [в-йэст], подъезд [пад-йэст], объём [аб-йом].",
     "The hard sign Ъ is a letter, but it has no sound. It shows that the consonant before it is hard, and the vowel after it gives two sounds — [й] and a vowel: объект [аб-йэкт], въезд [в-йэст], подъезд [пад-йэст], объём [аб-йом]."),
  T3("Где пишется Ъ. Только после приставки (об-, в-, под-) и только перед буквами Е, Ё, Ю, Я. Слово никогда не начинается с Ъ, и после гласной Ъ не бывает.",
     "Ъ qayerda yoziladi. Faqat prefiksdan keyin (об-, в-, под-) va faqat Е, Ё, Ю, Я harflaridan oldin. Soʻz hech qachon Ъ bilan boshlanmaydi, unlidan keyin ham Ъ boʻlmaydi.",
     "Where Ъ is written. Only after a prefix (об-, в-, под-) and only before the letters Е, Ё, Ю, Я. A word never starts with Ъ, and Ъ never follows a vowel."),
  T3("Приставка — часть слова перед корнем: об-ъект, в-ъезд, под-ъезд. Подробно о приставках вы узнаете позже. Сейчас достаточно запомнить слова урока с Ъ.",
     "Prefiks — soʻzning ildizdan oldingi qismi: об-ъект, в-ъезд, под-ъезд. Prefikslar haqida keyinroq batafsil bilib olasiz. Hozir darsdagi Ъ li soʻzlarni yodlash kifoya.",
     "A prefix is a part of the word before the root: об-ъект, в-ъезд, под-ъезд. You will learn about prefixes in detail later. For now it is enough to remember the words of the lesson with Ъ.")
 ],
 // сравнение: [знак, где, что показывает, примеры]
 cmp:[
  [T3("Ь — мягкий знак","Ь — yumshoq belgi","Ь — the soft sign"),T3("после согласной: в конце слова или перед согласной","undoshdan keyin: soʻz oxirida yoki undosh oldida","after a consonant: at the end of a word or before a consonant"),T3("согласная мягкая","undosh yumshoq","the consonant is soft"),"день, письмо, мальчик"],
  [T3("Ъ — твёрдый знак","Ъ — qattiq belgi","Ъ — the hard sign"),T3("после приставки, перед Е, Ё, Ю, Я","prefiksdan keyin, Е, Ё, Ю, Я oldida","after a prefix, before Е, Ё, Ю, Я"),T3("согласная твёрдая, дальше слышно [й]","undosh qattiq, keyin [й] eshitiladi","the consonant is hard, then [й] is heard"),"объект, въезд, подъезд"]
 ],
 how:[
  T3("1. Прочитайте слово по слогам. 2. Звонкая согласная в конце слова? Читайте её глухой парой: сад — [сат]. 3. Звонкая согласная перед глухой? Читайте её глухой парой: ложка — [лошка]. 4. Видите Ъ — читайте согласную твёрдо, потом [й] и гласную: объект — [аб-йэкт]. 5. Ь и Ъ не читайте отдельным звуком.",
     "1. Soʻzni boʻgʻinlab oʻqing. 2. Soʻz oxirida jarangli undosh bormi? Uni jarangsiz jufti kabi oʻqing: сад — [сат]. 3. Jarangsiz undosh oldida jarangli undosh bormi? Uni jarangsiz jufti kabi oʻqing: ложка — [лошка]. 4. Ъ ni koʻrsangiz — undoshni qattiq, soʻng [й] va unlini oʻqing: объект — [аб-йэкт]. 5. Ь va Ъ ni alohida tovush qilib oʻqimang.",
     "1. Read the word by syllables. 2. A voiced consonant at the end of the word? Read it as its voiceless pair: сад — [сат]. 3. A voiced consonant before a voiceless one? Read it as its voiceless pair: ложка — [лошка]. 4. Do you see Ъ? Read the consonant hard, then [й] and the vowel: объект — [аб-йэкт]. 5. Do not read Ь and Ъ as separate sounds.")
 ],
 write:[
  T3("Ъ похожа на Ь, но у неё сверху слева короткая «шляпка» (горизонтальная чёрточка). Заглавная Ъ — такая же, только выше; её видно только на вывесках: ВЪЕЗД, ПОДЪЕЗД, ОБЪЕКТ. В прописях: сначала короткая чёрточка слева сверху, потом палочка вниз и, не отрывая руки, небольшая дуга справа внизу.",
     "Ъ Ь ga oʻxshaydi, lekin yuqorida chapda qisqa «qalpoqcha» (gorizontal chiziqcha) bor. Bosh Ъ ham xuddi shunday, faqat balandroq; u faqat peshlavhalarda koʻrinadi: ВЪЕЗД, ПОДЪЕЗД, ОБЪЕКТ. Propisda: avval yuqorida chapda qisqa chiziqcha, soʻng pastga tayoqcha va, qalamni uzmasdan, pastda oʻng tomonda kichik yoy.",
     "Ъ looks like Ь, but it has a short «hat» (a horizontal stroke) at the top left. The capital Ъ is the same, only taller; you see it only on signs: ВЪЕЗД, ПОДЪЕЗД, ОБЪЕКТ. In a copybook: first a short stroke at the top left, then a stem down and, without lifting the pen, a small bow at the bottom right.")
 ],
 syl:[
  T3("Ъ, как и Ь, не гласная и слога не образует. Он остаётся в слоге с согласной перед ним: объ-ект, подъ-езд, объ-ём. Слово въезд — один слог (одна гласная).",
     "Ъ ham, Ь kabi, unli emas va boʻgʻin hosil qilmaydi. U oʻzidan oldingi undosh bilan bir boʻgʻinda qoladi: объ-ект, подъ-езд, объ-ём. Въезд soʻzi — bitta boʻgʻin (bitta unli).",
     "Ъ, like Ь, is not a vowel and does not make a syllable. It stays in the syllable with the consonant before it: объ-ект, подъ-езд, объ-ём. The word въезд has one syllable (one vowel)."),
  T3("Между гласными одна согласная идёт ко второму слогу. Если согласных несколько, граница — после первой: лож-ка, зав-трак, сказ-ка. Так слоги написаны в таблице слов.",
     "Unlilar orasidagi bitta undosh ikkinchi boʻgʻinga oʻtadi. Undoshlar bir nechta boʻlsa, chegara birinchisidan keyin: лож-ка, зав-трак, сказ-ка. Soʻzlar jadvalida boʻgʻinlar shunday yozilgan.",
     "One consonant between vowels goes to the second syllable. If there are several consonants, the border is after the first: лож-ка, зав-трак, сказ-ка. The syllables in the word table are written this way.")
 ],
 gloss:[
  ["согласная","undosh","consonant"],["гласная","unli","vowel"],["звонкая","jarangli","voiced"],["глухая","jarangsiz","voiceless"],
  ["пара","juftlik","pair"],["оглушение","jarangsizlanish","devoicing"],["твёрдый знак","qattiq belgi","hard sign"],["мягкий знак","yumshoq belgi","soft sign"],
  ["приставка","prefiks (soʻz boshidagi qism)","prefix (a part at the start of a word)"],["слог","boʻgʻin","syllable"],["слово","soʻz","word"],
  ["буква","harf","letter"],["звук","tovush","sound"],["предложение","gap","sentence"],["вывеска","peshlavha (vyveska)","sign (over a shop)"],
  ["меню","menyu","menu"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],["ключ","kalit (javoblar)","key (answers)"],
  ["образец","namuna","model"],["ударение","urgʻu","stress"],["выберите","tanlang","choose"],["вставьте","qoʻying","put in"],
  ["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["прочитайте","oʻqing","read"],["найдите","toping","find"],
  ["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"]
 ],
 mother:{
  uz:["Oʻzbek tilida ham b—p, v—f, d—t, z—s juftliklari bor. Rus Ж — [zh] tovushi (oʻzbekcha «j» [dj] emas), uning jufti — Ш (zh—sh). Rus tilida muhimi shu: soʻz oxirida «б, д, г» yozuvda qoladi, tovush esa «п, т, к» boʻladi: «хлеб» — «khlyep», «друг» — «druk», «сад» — «sat». «Хлеб» ni «khleb» deb oʻqimang.",
      "Rus tilida yozuv va talaffuz bu yerda farq qiladi: harf B, D, G boʻlib qoladi, tovush esa P, T, K. Yozayotganda aynan harfni yozing («хлеб», «сад», «друг»).",
      "«Ъ» — tovush emas. Uni «yoʻq» deb oʻylang va faqat undoshdan keyin [й] eshitilishini yodda tuting: «объект» — «ab-yekt». Oʻzbek kirill yozuvidagi «ъ» tutuq (hamza) belgisi. Rus tilida Ъ da tutuq tovushi yoʻq: «объект» — [аб-йэкт], pauzasiz.",
      "Ь va Ъ ni adashtirmang: Ь undoshni yumshatadi («день»), Ъ undoshni qattiq qoldiradi («объект»)."],
  en:["English also has voiced and voiceless pairs (b–p, d–t, g–k, v–f, z–s). But in English the final voiced consonant is still pronounced («bad», «dog»). In Russian it is not: «хлеб» sounds like «khlyep», «друг» like «drook», «сад» like «sat». Do not read «хлеб» as «khleb».",
      "In Russian the spelling and the pronunciation differ here: the letter stays Б, Д, Г, but the sound is П, Т, К. When you write, write the letter itself («хлеб», «сад», «друг»).",
      "Ъ is not a sound. Think of it as a «gap»: after the consonant you hear [й] before the vowel: «объект» — «ab-yekt». Do not read Ъ as «o» or «u».",
      "Do not mix Ь and Ъ: Ь makes a consonant soft («день»), Ъ keeps the consonant hard («объект»)."]
 },
 chk:[
  T3("Я знаю шесть пар: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С. Я могу проверить: горло дрожит — звонкая, не дрожит — глухая.","Men oltita juftlikni bilaman: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С. Men tekshira olaman: boʻgʻiz titraydi — jarangli, titramaydi — jarangsiz.","I know six pairs: Б—П, В—Ф, Г—К, Д—Т, Ж—Ш, З—С. I can check: the throat vibrates — voiced, it does not — voiceless."),
  T3("Я знаю: в конце слова звонкая согласная читается как глухая: друг [друк], хлеб [хл′еп], сад [сат].","Men bilaman: soʻz oxirida jarangli undosh jarangsiz kabi oʻqiladi: друг [друк], хлеб [хл′еп], сад [сат].","I know: at the end of a word a voiced consonant is read as a voiceless one: друг [друк], хлеб [хл′еп], сад [сат]."),
  T3("Я знаю: перед глухой согласной звонкая тоже оглушается: ложка [лошка], сказка [скаска].","Men bilaman: jarangsiz undosh oldida jarangli undosh ham jarangsizlanadi: ложка [лошка], сказка [скаска].","I know: before a voiceless consonant a voiced one is also devoiced: ложка [лошка], сказка [скаска]."),
  T3("Я пишу слова с буквой, которая стоит в словаре, а не с той, которую слышу: друг, хлеб, сад.","Men soʻzlarni lugʻatdagi harf bilan yozaman, eshitgan harfim bilan emas: друг, хлеб, сад.","I write words with the letter that is in the word list, not with the one I hear: друг, хлеб, сад."),
  T3("Я знаю: Ъ — не звук. Он стоит после приставки перед Е, Ё, Ю, Я; согласная перед ним твёрдая, потом слышно [й]. Я читаю объект, въезд, подъезд, объём.","Men bilaman: Ъ tovush emas. U prefiksdan keyin Е, Ё, Ю, Я oldida turadi; undosh qattiq, keyin [й] eshitiladi. Men объект, въезд, подъезд, объём soʻzlarini oʻqiyman.","I know: Ъ is not a sound. It stands after a prefix before Е, Ё, Ю, Я; the consonant before it is hard, then [й] is heard. I read объект, въезд, подъезд, объём.")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.10): как читать целые слова и фразы, интонация.","Keyingi dars (A1-0.10): butun soʻz va iboralarni qanday oʻqish, ohang.","Next lesson (A1-0.10): how to read whole words and phrases, intonation.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — буквы урока, среди них Ь и Ъ) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — dars harflari, ular orasida Ь va Ъ) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the letters of the lesson, Ь and Ъ among them) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог (или ударная буква Ё). Знак ′ — мягкость (в записи звука и чтения).","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor (yoki urgʻuli harf Ё). Belgi ′ — yumshoqlik (tovush va oʻqilish yozuvida).","The mark ´ shows the stressed vowel. No mark — the word has one syllable (or the stressed letter Ё). The mark ′ means softness (in the notation of sounds and readings).")
};
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["ВЪЕЗД"],["ПОДЪЕЗД"],["САД"]];
LESSON.menu=[["ХЛЕБ"],["ЗАВТРАК"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Там друг.","U yerda doʻst.","A friend is there."],
 ["Там нож.","U yerda pichoq.","A knife is there."],
 ["Там ложка.","U yerda qoshiq.","A spoon is there."],
 ["Там хлеб.","U yerda non.","Bread is there."],
 ["Там завтрак.","U yerda nonushta.","Breakfast is there."],
 ["Там сад.","U yerda bogʻ.","A garden is there."],
 ["Там подъезд.","U yerda podyezd.","The entrance is there."],
 ["Там объект.","U yerda obyekt.","The site is there."],
 ["Кто там?","Kim u yerda?","Who is there?"]
];
LESSON.text={t:"Читаем: «Там…»",s:["— Кто там?","— Там друг.","— Там сад?","— Да. Там сад. Там хлеб."],
 u:["— Kim u yerda?","— U yerda doʻst.","— U yerda bogʻmi?","— Ha. U yerda bogʻ. U yerda non."],
 e:["— Who is there?","— A friend is there.","— Is a garden there?","— Yes. A garden is there. Bread is there."]};

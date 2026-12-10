// Данные теории урока A1-0.5. Все тексты — {ru,uz,en}. ' после гласной в русском тексте — знак ударения; мягкость обозначена знаком ′ (штрих).
// Русские слова-примеры — только из 30 изученных букв (остальное — метаязык, он переведён; список — TH.gloss).
// Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); в англ. строках апострофов нет.
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  why:T3("Последние буквы: Э Ю Я Й Ё","Oxirgi harflar: Э Ю Я Й Ё","The last letters: Э Ю Я Й Ё"),
  letters:T3("Пять букв урока","Dars harflari (beshta)","The five letters of the lesson"),
  e:T3("Э — простое «e»","Э — oddiy «e»","Э — the plain «e»"),
  y:T3("Й — «и краткое»","Й — «i qisqa»","Й — «short i»"),
  dbl:T3("Е, Ё, Ю, Я — «двойные» гласные","Е, Ё, Ю, Я — «qoʻsh» unlilar","Е, Ё, Ю, Я — the «double» vowels"),
  soft:T3("Что такое мягкая согласная","Yumshoq undosh nima","What is a soft consonant"),
  tya:T3("После согласной: ТЯ = Т′ + А","Undoshdan keyin: ТЯ = Т′ + А","After a consonant: ТЯ = Т′ + А"),
  start:T3("В начале слова и после гласной: «й» + гласная","Soʻz boshida va unlidan keyin: «y» + unli","At the start of a word and after a vowel: «y» + vowel"),
  yo:T3("Ё: точки и ударение","Ё: nuqtalar va urgʻu","Ё: the dots and the stress"),
  syl:T3("Слоги: Й не образует слог","Boʻgʻinlar: Й boʻgʻin hosil qilmaydi","Syllables: Й does not make a syllable"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  read:T3("Как читать слово","Soʻzni qanday oʻqish kerak","How to read a word"),
  sit:T3("Три ситуации: класс, улица, кафе","Uch vaziyat: sinf, koʻcha, kafe","Three situations: class, street, café"),
  phr:T3("Читаем маленькие фразы","Kichik gaplarni oʻqiymiz","Reading small phrases"),
  stress:T3("Ударение: Ё всегда ударная","Urgʻu: Ё har doim urgʻuli","Stress: Ё is always stressed"),
  case:T3("Прописные и строчные: маленькое «я»","Bosh va kichik harflar: kichik «я»","Capital and small letters: the small «я»"),
  hand:T3("Печатные и письменные буквы","Bosma va yozma harflar","Printed and handwritten letters"),
  punct:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  into:T3("Интонация вопроса","Savol ohangi","The melody of a question"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 why:[
  T3("В этом уроке пять букв: Э, Ю, Я, Й, Ё. Вместе с прежними (А Е К М О Т, В Н Р С У Х, Б Г Д Л П И, Ж З Ф Ц Ч Ш Щ) у вас будет 30 букв. В русском алфавите 33 буквы: осталось ещё три — Ы, Ь, Ъ (уроки A1-0.7–A1-0.9).",
     "Bu darsda beshta harf bor: Э, Ю, Я, Й, Ё. Oldingilari (А Е К М О Т, В Н Р С У Х, Б Г Д Л П И, Ж З Ф Ц Ч Ш Щ) bilan birga sizda 30 ta harf boʻladi. Rus alifbosida 33 ta harf bor: yana uchtasi qoldi — Ы, Ь, Ъ (A1-0.7–A1-0.9).",
     "This lesson has five letters: Э, Ю, Я, Й, Ё. Together with the earlier ones (А Е К М О Т, В Н Р С У Х, Б Г Д Л П И, Ж З Ф Ц Ч Ш Щ) you will have 30 letters. The Russian alphabet has 33: three more are left — Ы, Ь, Ъ (lessons A1-0.7–A1-0.9)."),
  T3("Главная идея урока: буквы Е, Ё, Ю, Я — «двойные». Каждая работает в двух местах и читается по-разному: после согласной и в начале слова. Сначала смотрите примеры, правило — потом.",
     "Darsning asosiy gʻoyasi: Е, Ё, Ю, Я harflari — «qoʻsh». Har biri ikki oʻrinda ishlaydi va turlicha oʻqiladi: undoshdan keyin va soʻz boshida. Avval misollarga qarang, qoida — keyin.",
     "The main idea of the lesson: the letters Е, Ё, Ю, Я are «double». Each works in two places and is read in two ways: after a consonant and at the start of a word. Look at the examples first, the rule comes after.")
 ],
 letHint:[
  ["«e»: el, ega. Е harfi emas: Э — oddiy «e»","«e» in «bed». Not the letter Е: Э is a plain «e»"],
  ["«yu»: yuz, yurak","«yu» in «you»"],
  ["«ya»: yangi, yaxshi","«ya» in «yard»"],
  ["«y»: oy, yoʻq. Unli emas, undosh!","«y» in «boy», «yes». A consonant, not a vowel!"],
  ["«yoʻ»: yoʻl, yoʻq. Doim urgʻuli","«yo» in «yonder», short. Always stressed"]
 ],
 e:[
  T3("Э читается как «e» в английском bed и как узбекское «e» (el, ega): [э]. Не путайте с Е: Е читается «ye» (после согласной — «tye», «mye»), а Э — всегда просто «e».",
     "Э ingliz tilidagi bed soʻzidagi «e» kabi va oʻzbekcha «e» (el, ega) kabi oʻqiladi: [э]. Е bilan adashtirmang: Е — «ye» (undoshdan keyin — «tye», «mye»), Э esa har doim oddiy «e».",
     "Э is read like the «e» in bed and like the Uzbek «e» (el, ega): [э]. Do not mix it up with Е: Е is «ye» (after a consonant — «tye», «mye»), and Э is always a plain «e»."),
  T3("Э пишут в начале слова и после гласной: это, эхо, поэт. После согласной внутри слова пишут Е (меню, музей): Э там бывает только в редких иностранных словах. Е бывает и в начале слова (еда, его): тогда она читается «ye».",
     "Э soʻz boshida va unlidan keyin yoziladi: это, эхо, поэт. Undoshdan keyin soʻz ichida Е yoziladi (меню, музей): Э u yerda faqat ayrim chet soʻzlarda boʻladi. Е soʻz boshida ham boʻladi (еда, его): u «ye» deb oʻqiladi.",
     "Э is written at the start of a word and after a vowel: это, эхо, поэт. After a consonant inside a word Е is written (меню, музей): Э is there only in a few foreign words. Е also occurs at the start of a word (еда, его): it is read «ye».")
 ],
 y:[
  T3("Й — «и краткое». Это согласная: звук [й], как узбекское «y» в oy, yoʻq и английское «y» в boy, yes. Й — не гласная: слога из одной Й не бывает.",
     "Й — «i qisqa». Bu undosh: [й] tovushi, oʻzbekcha «y» (oy, yoʻq) va inglizcha «y» (boy, yes) kabi. Й — unli emas: bitta Й dan boʻgʻin boʻlmaydi.",
     "Й is «short i». It is a consonant: the sound [й], like the Uzbek «y» in oy, yoʻq and the English «y» in boy, yes. Й is not a vowel: a syllable never consists of Й alone."),
  T3("Й пишут после гласной: чай, мой, музей, трамвай. Не путайте И и Й: И — гласная (урок A1-0.3), Й — согласная. Дужка над Й — часть буквы: без неё получится И.",
     "Й unlidan keyin yoziladi: чай, мой, музей, трамвай. И va Й ni aralashtirmang: И — unli (A1-0.3), Й — undosh. Й ustidagi yoy — harfning qismi: usiz И boʻlib qoladi.",
     "Й is written after a vowel: чай, мой, музей, трамвай. Do not mix up И and Й: И is a vowel (lesson A1-0.3), Й is a consonant. The arc over Й is a part of the letter: without it you get И.")
 ],
 dbl:[
  T3("Четыре буквы — Я, Ё, Ю, Е — «двойные» гласные. У каждой есть «твёрдая» пара: А — Я, О — Ё, У — Ю, Э — Е. Гласный звук в паре один и тот же (а, о, у, э); отличается то, что «двойная» буква делает с соседней буквой.",
     "Toʻrtta harf — Я, Ё, Ю, Е — «qoʻsh» unlilar. Har birining «qattiq» jufti bor: А — Я, О — Ё, У — Ю, Э — Е. Juftlikda unli tovush bir xil (а, о, у, э); farq — «qoʻsh» harf qoʻshni harfga nima qilishida.",
     "The four letters Я, Ё, Ю, Е are «double» vowels. Each has a «hard» pair: А — Я, О — Ё, У — Ю, Э — Е. The vowel sound in a pair is the same (а, о, у, э); the difference is what the «double» letter does to the neighbouring letter."),
  T3("«Двойная» буква работает в двух местах (таблица ниже). После согласной она показывает, что согласная мягкая: мя, ню, лё, зе. В начале слова и после гласной она читается как «й» + гласный: я, моя, ёлка, юмор.",
     "«Qoʻsh» harf ikki oʻrinda ishlaydi (quyidagi jadval). Undoshdan keyin u undosh yumshoq ekanini koʻrsatadi: мя, ню, лё, зе. Soʻz boshida va unlidan keyin «y» + unli deb oʻqiladi: я, моя, ёлка, юмор.",
     "A «double» letter works in two places (the table below). After a consonant it shows that the consonant is soft: мя, ню, лё, зе. At the start of a word and after a vowel it is read as «y» + vowel: я, моя, ёлка, юмор."),
  T3("Исключение — Ж, Ш, Ц: они всегда твёрдые, поэтому после них Е, Ё, Ю читаются как э, о, у (урок A1-0.7).",
     "Istisno — Ж, Ш, Ц: ular doim qattiq, shuning uchun ulardan keyin Е, Ё, Ю э, о, у kabi oʻqiladi (A1-0.7).",
     "The exception is Ж, Ш, Ц: they are always hard, so after them Е, Ё, Ю are read as э, о, у (lesson A1-0.7).")
 ],
 // строки таблицы: [буква, пара, начало слова/после гласной: чтение en, чтение uz, пример; после согласной: слог, чтение en, чтение uz, пример]
 dblRows:[
  ["Я","А","ya","ya","я, моя","мя","mya","mya","мясо"],
  ["Ё","О","yo","yoʻ","ёлка","лё","lyo","lyoʻ","полёт"],
  ["Ю","У","yu","yu","юмор","ню","nyu","nyu","меню"],
  ["Е","Э","ye","ye","еда","зе","zye","zye","музей"]
 ],
 soft:[
  T3("Мягкая согласная — согласная, в которой слышится короткое «й»: сравните «ма» и «мя». Мягкость обозначим значком ′: м′, т′, н′. В узбекском и английском такого различия нет, поэтому повторяйте: та — тя, ма — мя, ну — ню. Это один слог, а не два: не «т-йа». Пока достаточно уметь читать; подробно о твёрдости и мягкости — урок A1-0.7.",
     "Yumshoq undosh — ichida qisqa «y» eshitiladigan undosh: «ма» va «мя» ni solishtiring. Yumshoqlikni ′ belgisi bilan koʻrsatamiz: м′, т′, н′. Oʻzbek va ingliz tillarida bunday farq yoʻq, shuning uchun takrorlang: та — тя, ма — мя, ну — ню. Bu bitta boʻgʻin, ikkita emas: «т-йа» emas. Hozircha oʻqiy olish yetarli; qattiqlik va yumshoqlik haqida batafsil — A1-0.7.",
     "A soft consonant is one in which you hear a short «y»: compare «ма» and «мя». We mark softness with ′: м′, т′, н′. Uzbek and English have no such difference, so repeat: та — тя, ма — мя, ну — ню. It is one syllable, not two: not «t-ya». For now it is enough to be able to read; softness and hardness in detail — lesson A1-0.7.")
 ],
 tya:[
  T3("Схема: «двойная» гласная после согласной = мягкая согласная + твёрдая пара. Слово в слово: ТЯ = Т′ + А; ТЁ = Т′ + О; ТЮ = Т′ + У; ТЕ = Т′ + Э.",
     "Sxema: undoshdan keyin «qoʻsh» unli = yumshoq undosh + qattiq juftlik. Aynan: ТЯ = Т′ + А; ТЁ = Т′ + О; ТЮ = Т′ + У; ТЕ = Т′ + Э.",
     "The scheme: a «double» vowel after a consonant = a soft consonant + the hard pair. Exactly: ТЯ = Т′ + А; ТЁ = Т′ + О; ТЮ = Т′ + У; ТЕ = Т′ + Э.")
 ],
 start:[
  T3("В начале слова и после гласной «двойная» буква читается как «й» + гласный: я = й + а; мо-я = мо + й + а; ёлка = й + о + лка; ю-мор = й + у + мор. Русские не пишут для этих звуков «йа», «йу», «йо»: для них есть буквы я, ю, ё.",
     "Soʻz boshida va unlidan keyin «qoʻsh» harf «y» + unli deb oʻqiladi: я = y + а; мо-я = мо + y + а; ёлка = y + о + лка; ю-мор = y + у + мор. Ruslar bu tovushlar uchun «йа», «йу», «йо» deb yozmaydi: ular uchun я, ю, ё harflari bor.",
     "At the start of a word and after a vowel a «double» letter is read as «y» + vowel: я = y + а; мо-я = мо + y + а; ёлка = y + о + лка; ю-мор = y + у + мор. Russian does not write «йа», «йу», «йо» for these sounds: there are the letters я, ю, ё for them.")
 ],
 yo:[
  T3("Ё читается «yo» и всегда стоит под ударением: знак ударения над Ё не ставят. Две точки над Ё — часть буквы: без них получится Е.",
     "Ё «yo» deb oʻqiladi va har doim urgʻuli: Ё ustiga urgʻu belgisi qoʻyilmaydi. Ё ustidagi ikki nuqta — harfning qismi: usiz Е boʻlib qoladi.",
     "Ё is read «yo» and is always stressed: no stress mark is put over Ё. The two dots over Ё are a part of the letter: without them you get Е."),
  T3("В этом курсе Ё всегда пишется с точками: так сразу видно, что читать надо «yo», а не «ye».",
     "Bu kursda Ё har doim nuqtali yoziladi: «yo» deb oʻqilishi darrov koʻrinadi, «ye» emas.",
     "In this course Ё is always written with its dots: then you can see at once that it is «yo», not «ye».")
 ],
 syl:[
  T3("Гласные буквы теперь: А, Е, Ё, И, О, У, Э, Ю, Я (Ы — позже, урок A1-0.8). Слогов в слове столько, сколько в нём гласных букв. Я, Ю, Ё, Е — гласные: мо-я, по-лёт. Й — согласная: слога из одной Й не бывает, она остаётся в слоге с гласной перед ней: чай (один слог), му-зей, трам-вай.",
     "Unli harflar endi: А, Е, Ё, И, О, У, Э, Ю, Я (Ы — keyinroq, A1-0.8). Soʻzda unli harf nechta boʻlsa, boʻgʻin ham shuncha. Я, Ю, Ё, Е — unlilar: мо-я, по-лёт. Й — undosh: bitta Й dan boʻgʻin boʻlmaydi, u oldidagi unli bilan bir boʻgʻinda qoladi: чай (bitta boʻgʻin), му-зей, трам-вай.",
     "The vowel letters are now: А, Е, Ё, И, О, У, Э, Ю, Я (Ы comes later, lesson A1-0.8). A word has as many syllables as it has vowel letters. Я, Ю, Ё, Е are vowels: мо-я, по-лёт. Й is a consonant: it cannot make a syllable alone, it stays in the syllable with the vowel before it: чай (one syllable), му-зей, трам-вай.")
 ],
 read:[
  T3("1. Читайте по слогам: я-бло-ко. 2. Потом соедините слоги: яблоко. 3. Прочитайте слово ещё раз целиком и громко.",
     "1. Boʻgʻinlab oʻqing: я-бло-ко. 2. Soʻng boʻgʻinlarni qoʻshing: яблоко. 3. Soʻzni yana bir bor butunlay va ovoz chiqarib oʻqing.",
     "1. Read by syllables: я-бло-ко. 2. Then join the syllables: яблоко. 3. Read the whole word once more, aloud."),
  T3("В таблице слов слог с ударением отмечен знаком ´: я´-бло-ко. У слов с Ё знака нет: Ё всегда ударная. Нет знака и в односложных словах (чай).",
     "Soʻzlar jadvalida urgʻuli boʻgʻin ´ belgisi bilan koʻrsatilgan: я´-бло-ко. Ё li soʻzlarda belgi yoʻq: Ё har doim urgʻuli. Bir boʻgʻinli soʻzlarda ham belgi yoʻq (чай).",
     "In the word table the stressed syllable has the mark ´: я´-бло-ко. Words with Ё have no mark: Ё is always stressed. One-syllable words (чай) have no mark either.")
 ],
 stress:[
  T3("В словах этого урока все буквы Я, Ю, Ё, Е и Э — ударные, поэтому читать их просто. Безударные О, Е, Я читаются по-другому — об этом урок A1-0.6. Сейчас читайте так, как написано.",
     "Bu darsning soʻzlarida Я, Ю, Ё, Е va Э harflarining hammasi urgʻuli, shuning uchun ularni oʻqish oson. Urgʻusiz О, Е, Я boshqacha oʻqiladi — bu haqda A1-0.6. Hozircha yozilganidek oʻqing.",
     "In the words of this lesson all the letters Я, Ю, Ё, Е and Э are stressed, so they are easy to read. Unstressed О, Е, Я are read differently — that is lesson A1-0.6. For now read as written.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог или в слове есть Ё.","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor yoki soʻzda Ё bor.","The mark ´ shows the stressed vowel. No mark — the word has one syllable or contains Ё."),
 caseTxt:[
  T3("У каждой буквы две формы: прописная (большая) и строчная (маленькая): Э э, Ю ю, Я я, Й й, Ё ё.",
     "Har bir harfning ikki shakli bor: bosh (katta) va kichik: Э э, Ю ю, Я я, Й й, Ё ё.",
     "Every letter has two forms: capital (big) and small: Э э, Ю ю, Я я, Й й, Ё ё."),
  T3("Слово «я» (men, I) пишут с маленькой буквы, если оно не в начале предложения: «Это я.» В английском «I» всегда большая, в русском — нет.",
     "«Я» (men) soʻzi gap boshida boʻlmasa, kichik harf bilan yoziladi: «Это я.» Inglizchada «I» doim katta, ruschada esa yoʻq.",
     "The word «я» (I) is written with a small letter unless it starts a sentence: «Это я.» In English «I» is always capital, in Russian it is not.")
 ],
 hand:[
  T3("Картинок в курсе пока нет, поэтому письменные буквы описаны словами. Образцы смотрите в прописях или в тетради.",
     "Kursda hozircha rasmlar yoʻq, shuning uchun yozma harflar soʻz bilan tasvirlangan. Namunalarni yozuv daftarida (propis) yoki oʻz daftaringizda koʻring.",
     "The course has no pictures yet, so handwritten letters are described in words. Look at the models in a copybook or in your notebook."),
  T3("Э — полукруг, открытый влево, с короткой чертой посередине (как зеркальная латинская «c» с чертой). Ю — палочка и справа от неё овал: у прописной овал чуть ниже палочки, у строчной палочка и овал одной высоты. Я — как латинская «R», повёрнутая зеркально: палочка справа, петля слева вверху, ножка вниз налево.",
     "Э — chap tomoni ochiq yarim doira, oʻrtasida qisqa chiziq (chiziqli «c» ning oynadagi aksi kabi). Ю — tayoqcha va uning oʻng tomonida oval: bosh harfda oval tayoqchadan sal past, kichik harfda tayoqcha va oval bir xil balandlikda. Я — lotincha «R» ning oynadagi aksi: tayoqcha oʻngda, ilgak chap tomonda yuqorida, oyoq pastga chapga.",
     "Э is a half-circle open to the left with a short bar in the middle (like a mirrored Latin «c» with a bar). Ю is a stick with an oval on its right: in the capital the oval is a little lower than the stick, in the small letter the stick and the oval have the same height. Я is like the Latin «R» turned in a mirror: the stick on the right, the loop at the top left, the leg going down to the left."),
  T3("Й — это И с маленькой дужкой сверху (дужка как маленькая чашка). Ё — это Е и две точки сверху: точки ставят отдельно, не чёрточкой. Без дужки Й становится И, без точек Ё становится Е.",
     "Й — И ning ustida kichik yoyi bor (yoy kichik piyola kabi). Ё — Е va ustida ikki nuqta: nuqtalar alohida qoʻyiladi, chiziqcha bilan emas. Yoysiz Й — И, nuqtasiz Ё — Е boʻlib qoladi.",
     "Й is И with a small arc on top (the arc is like a little cup). Ё is Е with two dots on top: the dots are put separately, not as a dash. Without the arc Й becomes И, without the dots Ё becomes Е."),
  T3("В рукописи строчная «т» чаще похожа на маленькую латинскую «m». Не путайте с печатной «т».",
     "Qoʻlda yozilganda kichik «т» koʻpincha kichik lotincha «m» ga oʻxshaydi. Bosma «т» bilan adashtirmang.",
     "In handwriting small «т» often looks like a small Latin «m». Do not confuse it with the printed «т».")
 ],
 punct:[
  T3("Предложение начинается с заглавной буквы, в конце — точка или «?»: Это музей. Кто там? Имя — тоже с заглавной: Юра, Яна, Эмма, Эдик.",
     "Gap bosh harf bilan boshlanadi, oxirida — nuqta yoki «?»: Это музей. Кто там? Ism ham bosh harf bilan: Юра, Яна, Эмма, Эдик.",
     "A sentence starts with a capital letter and ends with a full stop or «?»: Это музей. Кто там? A name also starts with a capital letter: Юра, Яна, Эмма, Эдик."),
  T3("В диалоге перед репликой ставят тире: — Кто там? — Это я.",
     "Dialogda replikadan oldin tire qoʻyiladi: — Кто там? — Это я.",
     "In a dialogue a dash stands before each line: — Кто там? — Это я."),
  T3("Не пишите «йа», «йу», «йо»: для этих звуков есть я, ю, ё. И не забывайте точки над Ё и дужку над Й.",
     "«йа», «йу», «йо» deb yozmang: bu tovushlar uchun я, ю, ё bor. Ё ustidagi nuqtalarni va Й ustidagi yoyni unutmang.",
     "Do not write «йа», «йу», «йо»: for these sounds there are я, ю, ё. And do not forget the dots over Ё and the arc over Й.")
 ],
 gloss:[
  ["буква","harf","letter"],["слог","boʻgʻin","syllable"],["слово","soʻz","word"],["предложение","gap","sentence"],
  ["гласная / согласная","unli / undosh","vowel / consonant"],["твёрдая / мягкая","qattiq / yumshoq","hard / soft"],["пара","juftlik","pair"],["йотированные (двойные) гласные","yotlangan («qoʻsh») unlilar","iotated («double») vowels"],["звук","tovush","sound"],
  ["вывеска","peshlavha (vyveska)","sign (over a shop)"],["меню","menyu","menu"],["бейдж","nishon (beydj)","badge"],["реплика","replika (dialogdagi gap)","line (of a dialogue)"],
  ["образец","namuna","model"],["ключ","kalit (javoblar)","key (answers)"],["прописная буква","bosh (katta) harf","capital letter"],["строчная буква","kichik harf","small letter"],
  ["ударение","urgʻu","stress"],["выберите","tanlang","choose"],["вставьте","qoʻying","put in"],["составьте","tuzing","make"],
  ["найдите","toping","find"],["прочитайте","oʻqing","read"],["напишите / выпишите","yozing / koʻchirib yozing","write / copy out"],["верно / неверно","toʻgʻri / notoʻgʻri","right / wrong"]
 ],
 mother:{
  uz:["Oʻzbek lotin yozuvida «ya», «yu», «yoʻ», «ye» ikki harf bilan yoziladi (y + unli). Ruschada esa bitta harf: я, ю, ё, е. «йа», «йу», «йо» deb yozilmaydi.",
      "Oʻzbek tilida yumshoq undoshlar yoʻq. Ruscha «ма» va «мя» — boshqa-boshqa boʻgʻinlar: «мя» da undosh yumshoq, ichida qisqa «y» eshitiladi. Sekin mashq qiling: ма — мя, та — тя. Bu bitta boʻgʻin: «m-ya» deb ikkiga boʻlmang.",
      "Oʻzbekcha «e» (el, ega) — ruscha Э harfi. Ruscha Е — «ye» (undoshdan keyin yumshatadi: «tye», «mye»). Э bilan Е ni aralashtirmang.",
      "Oʻzbekcha «y» (oy, yoʻq) — ruscha Й: чай, мой. Й faqat unlidan keyin yoziladi va boʻgʻin hosil qilmaydi.",
      "Ruscha «я» (men) gap boshida boʻlmasa, kichik harf bilan yoziladi: «Это я.»"],
  en:["In English «ya», «yu», «yo», «ye» are written with two letters (y + a vowel); in Russian each is one letter: я, ю, ё, е. Russian never writes «йа», «йу», «йо».",
      "English has no soft consonants. In Russian «ма» and «мя» are different syllables: in «мя» the consonant is soft and you hear a short «y» inside it. Practise slowly: ма — мя, та — тя. It is one syllable: do not split it into «m-ya».",
      "The Russian Э is a plain «e» (as in bed). Е is «ye» (after a consonant it makes it soft: «tye», «mye»). Do not mix up Э and Е.",
      "The English «y» of boy and yes is Й: чай, мой. Й is written only after a vowel and never makes a syllable.",
      "The Russian «я» (I) is a small letter unless it starts a sentence: «Это я.» (English «I» is always capital.)"]
 },
 chk:[
  T3("Я знаю пять букв: Э, Ю, Я, Й, Ё — и прописные, и строчные.","Men beshta harfni bilaman: Э, Ю, Я, Й, Ё — bosh va kichik shakllarini.","I know five letters: Э, Ю, Я, Й, Ё — capital and small."),
  T3("Я знаю пары А — Я, О — Ё, У — Ю, Э — Е и читаю та — тя, ту — тю, то — тё.","Men А — Я, О — Ё, У — Ю, Э — Е juftliklarini bilaman va та — тя, ту — тю, то — тё ni oʻqiyman.","I know the pairs А — Я, О — Ё, У — Ю, Э — Е and read та — тя, ту — тю, то — тё."),
  T3("Я знаю: в начале слова и после гласной Я, Ю, Ё читаются с «й»; после согласной они смягчают согласную.","Men bilaman: soʻz boshida va unlidan keyin Я, Ю, Ё «y» bilan oʻqiladi; undoshdan keyin ular undoshni yumshatadi.","I know: at the start of a word and after a vowel Я, Ю, Ё are read with «y»; after a consonant they soften it."),
  T3("Я читаю слова урока по слогам и целиком; я знаю, что Й слога не образует и что Ё всегда ударная.","Men dars soʻzlarini boʻgʻinlab va butunlay oʻqiyman; Й boʻgʻin hosil qilmasligini va Ё har doim urgʻuli ekanini bilaman.","I read the words of the lesson by syllables and as a whole; I know that Й makes no syllable and that Ё is always stressed."),
  T3("Я пишу «я» с маленькой буквы в середине предложения и не пишу «йа», «йу», «йо».","Men «я» ni gap oʻrtasida kichik harf bilan yozaman va «йа», «йу», «йо» deb yozmayman.","I write «я» with a small letter in the middle of a sentence and I do not write «йа», «йу», «йо».")
 ],
 next:[
  T3("Выучите основные слова: вкладка «Словарь» → «Учить» (10 минут в день).","Asosiy soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa).","Learn the core words: the «Words» tab → «Learn» (10 minutes a day)."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения с пометкой «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» belgili mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-0.6): ударение и безударные гласные.","Keyingi dars (A1-0.6): urgʻu va urgʻusiz unlilar.","Next lesson (A1-0.6): stress and unstressed vowels.")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — 30 изученных букв) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — 30 ta oʻrganilgan harf) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the 30 letters you have learned) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ]
};
// таблицы слогов: пары «твёрдый — мягкий»
LESSON.sylp=[["та","тя"],["то","тё"],["ту","тю"],["тэ","те"]];
LESSON.sylp2=[["ма","мя"],["мо","мё"],["му","мю"],["мэ","ме"]];
// «вывески» и «меню»: [текст на вывеске / в меню]
LESSON.signs=[["МУЗЕЙ"],["ТРАМВАЙ"],["ЁЛКА"]];
LESSON.menu=[["ЧАЙ"],["МЯСО"],["ЯБЛОКО"]];
// маленькие фразы: [ru, uz, en]
LESSON.ph=[
 ["Я там.","Men u yerdaman.","I am there."],
 ["Это музей.","Bu muzey.","This is a museum."],
 ["Там мой кот.","Mening mushugim u yerda.","My cat is there."],
 ["Там моя мама.","Mening onam u yerda.","My mum is there."],
 ["Там чай и мясо.","U yerda choy va goʻsht bor.","There is tea and meat there."],
 ["Кто там? — Это я!","Kim u yerda? — Bu men!","Who is there? — It is me!"],
 ["Там ёлка.","U yerda archa bor.","There is a fir tree there."],
 ["Это моя мама.","Bu mening onam.","This is my mum."]
];
LESSON.text={t:"Читаем: «Кто там?»",s:["— Кто там?","— Это я.","— Там музей?","— Там музей и трамвай."],
 u:["— Kim u yerda?","— Bu men.","— U yerda muzey bormi?","— U yerda muzey va tramvay bor."],
 e:["— Who is there?","— It is me.","— Is there a museum there?","— There is a museum and a tram there."]};

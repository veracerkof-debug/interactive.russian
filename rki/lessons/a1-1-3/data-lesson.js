// Данные урока A1-1.3 «Я, ты, вы… Здравствуйте!»: диалоги, ситуации, текст, блоки теории.
// ' после гласной — знак ударения (показывается через fmt/ac). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Русские слова в примерах — только из словаря уроков A1-0, A1-1.1 и этого урока.
/* ---------- диалоги: [кто, ru, uz, en] ---------- */
LESSON.dlg=[
 {t:"Диалог 1. Здравствуйте! (вы)",l:[
  ["— ","Здра'вствуйте! Как вас зову'т?","Assalomu alaykum! Ismingiz nima?","Hello! What is your name?"],
  ["— ","Здра'вствуйте! Меня' зову'т А'нна.","Assalomu alaykum! Mening ismim Anna.","Hello! My name is Anna."],
  ["— ","Меня' зову'т Ахма'д. О'чень прия'тно.","Mening ismim Ahmad. Tanishganimdan xursandman.","My name is Ahmad. Nice to meet you."],
  ["— ","О'чень прия'тно. До свида'ния!","Men ham xursandman. Xayr!","Nice to meet you too. Goodbye!"]]},
 {t:"Диалог 2. Привет! (ты)",l:[
  ["— ","Приве'т! Как тебя' зову'т?","Salom! Isming nima?","Hi! What is your name?"],
  ["— ","Приве'т! Меня' зову'т Мари'я. Как тебя' зову'т?","Salom! Mening ismim Mariya. Isming nima?","Hi! My name is Maria. What is your name?"],
  ["— ","Меня' зову'т Али'шер. О'чень прия'тно.","Mening ismim Alisher. Tanishganimdan xursandman.","My name is Alisher. Nice to meet you."],
  ["— ","О'чень прия'тно. До свида'ния!","Men ham xursandman. Xayr!","Nice to meet you too. Goodbye!"]]},
 {t:"Диалог 3. Кто это? (фото)",l:[
  ["— ","Это фо'то. Это я. Это ма'ма. Она' врач.","Bu fotosurat. Bu men. Bu ona. U shifokor.","This is a photo. This is me. This is mum. She is a doctor."],
  ["— ","А это кто?","Bu esa kim?","And who is this?"],
  ["— ","Это па'па. Он учи'тель. А это мы.","Bu ota. U oʻqituvchi. Bu esa biz.","This is dad. He is a teacher. And this is us."]]}
];
/* ---------- ситуации ---------- */
LESSON.sit=[
 {t:"В классе (вы)",l:[["— Здра'вствуйте! Вы студе'нт?","— Assalomu alaykum! Siz talabamisiz?","— Hello! Are you a student? (polite)"],["— Да, я студе'нт. Меня' зову'т Ахма'д.","— Ha, men talabaman. Mening ismim Ahmad.","— Yes, I am a student. My name is Ahmad."]]},
 {t:"В парке (ты)",l:[["— Приве'т! Ты студе'нтка?","— Salom! Sen qiz talabamisan?","— Hi! Are you a student?"],["— Да, я студе'нтка. Меня' зову'т Мари'я.","— Ha, men qiz talabaman. Mening ismim Mariya.","— Yes, I am a student. My name is Maria."]]},
 {t:"Кто он? Кто она?",l:[["— Кто это? — Это Ахма'д. Он врач.","— Bu kim? — Bu Ahmad. U shifokor.","— Who is this? — This is Ahmad. He is a doctor."],["— А это кто? — Это А'нна. Она' студе'нтка.","— Bu esa kim? — Bu Anna. U qiz talaba.","— And who is this? — This is Anna. She is a student."]]},
 {t:"Где они? Где вы?",l:[["— Где А'нна и Ахма'д? — Они' там.","— Anna va Ahmad qayerda? — Ular u yerda.","— Where are Anna and Ahmad? — They are there."],["— А где вы? — Мы здесь.","— Siz esa qayerdasiz? — Biz bu yerdamiz.","— And where are you? — We are here."]]}
];
LESSON.text={t:"Читаем: «Привет!»",s:["Приве'т! Меня' зову'т Мари'я. Я студе'нтка.","Это Ахма'д. Он врач. Он здесь. Мы здесь.","Это А'нна и Али'шер. Они' там.","До свида'ния!"],
 u:["Salom! Mening ismim Mariya. Men qiz talabaman.","Bu Ahmad. U shifokor. U bu yerda. Biz bu yerdamiz.","Bu Anna va Alisher. Ular u yerda.","Xayr!"],
 e:["Hi! My name is Maria. I am a student.","This is Ahmad. He is a doctor. He is here. We are here.","This is Anna and Alisher. They are there.","Goodbye!"]};
/* ---------- блоки теории ---------- */
const T3=(ru,uz,en)=>({ru,uz,en});
LESSON.th={
 titles:{
  goal:T3("Цель урока","Darsning maqsadi","Aim of the lesson"),
  dlg:T3("Диалоги","Dialoglar","Dialogues"),
  words:T3("Слова урока","Dars soʻzlari","Words of the lesson"),
  text:T3("Текст","Matn","Text"),
  sit:T3("Одна тема — четыре ситуации","Bir mavzu — toʻrt vaziyat","One topic — four situations"),
  pron:T3("Я, ты, он, она, мы, вы, они","Men, sen, u, biz, siz, ular","I, you, he, she, we, you, they"),
  tv:T3("«Ты» или «вы»?","«ты» yoki «вы»?","«ты» or «вы»?"),
  name:T3("Меня зовут … Как вас зовут?","Меня зовут … Как вас зовут?","Меня зовут … Как вас зовут?"),
  greet:T3("Привет, Здравствуйте, До свидания","Привет, Здравствуйте, До свидания","Привет, Здравствуйте, До свидания"),
  noverb:T3("«Я студент»: слова «есть» нет","«Я студент»: «есть» soʻzi yoʻq","«Я студент»: there is no word for «am»"),
  read:T3("Как читать","Qanday oʻqiladi","How to read"),
  write:T3("Пишем правильно","Toʻgʻri yozamiz","Writing correctly"),
  mother:T3("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),
  gloss:T3("Слова из заданий","Topshiriqlardagi soʻzlar","Words from the tasks"),
  chk:T3("Проверьте себя","Oʻzingizni tekshiring","Check yourself"),
  next:T3("Что делать дальше","Keyin nima qilish kerak","What to do next"),
  kbd:T3("Как вводить буквы","Harflarni qanday kiritish kerak","How to type the letters"),
  nokb:T3("Что делать, если нет русской клавиатуры","Rus klaviaturasi boʻlmasa nima qilish kerak","What to do if you have no Russian keyboard")
 },
 goal:T3("Назвать себя и других людей: я, ты, он, она, мы, вы, они. Выбрать «ты» или «вы». Поздороваться и попрощаться: Здравствуйте! Привет! До свидания! Представиться: «Меня зовут …» — и спросить имя: «Как вас зовут?», «Как тебя зовут?».",
  "Oʻzingizni va boshqa odamlarni nomlash: я, ты, он, она, мы, вы, они. «ты» yoki «вы» ni tanlash. Salomlashish va xayrlashish: Здравствуйте! Привет! До свидания! Oʻzingizni tanishtirish: «Меня зовут …» — va ismni soʻrash: «Как вас зовут?», «Как тебя зовут?».",
  "To name yourself and other people: я, ты, он, она, мы, вы, они. To choose «ты» or «вы». To say hello and goodbye: Здравствуйте! Привет! До свидания! To introduce yourself: «Меня зовут …» — and to ask a name: «Как вас зовут?», «Как тебя зовут?»."),
 // три роли: кто говорит, с кем говорят, о ком говорят
 pron:[
  T3("Сначала примеры, правило — потом: «Я студент». «Ты студент?» «Он врач». «Она студентка». «Мы здесь». «Вы здесь?» «Они там». Семь слов показывают три роли: кто говорит (я, мы), с кем говорят (ты, вы) и о ком говорят (он, она, они).",
     "Avval misollar, qoida — keyin: «Я студент». «Ты студент?» «Он врач». «Она студентка». «Мы здесь». «Вы здесь?» «Они там». Yetti soʻz uch rolni koʻrsatadi: kim gapiryapti (я, мы), kim bilan gaplashyapti (ты, вы) va kim haqida gapiryapti (он, она, они).",
     "Examples first, the rule comes after: «Я студент». «Ты студент?» «Он врач». «Она студентка». «Мы здесь». «Вы здесь?» «Они там». The seven words show three roles: who speaks (я, мы), who is spoken to (ты, вы) and who is spoken about (он, она, они).")
 ],
 // таблица: [роль, один, несколько]: слова из словаря
 pronT:[
  [T3("Я говорю","Men gapiraman","I speak"),["я"],["мы"]],
  [T3("Я говорю с…","Men … bilan gaplashaman","I speak to…"),["ты","вы"],["вы"]],
  [T3("Я говорю о…","Men … haqida gapiraman","I speak about…"),["он","она"],["они"]]
 ],
 pronN:[
  T3("Здесь «он» и «она» — только люди: он — мужчина или мальчик, она — женщина или девочка. «Они» — несколько людей: Анна и Ахмад — они. Если среди людей есть «я», то это «мы»: я и Ахмад — мы.",
     "Bu yerda «он» va «она» — faqat odamlar: он — erkak yoki oʻgʻil bola, она — ayol yoki qiz bola. «Они» — bir necha odam: Anna va Ahmad — они. Agar ular orasida «я» (men) boʻlsa, bu «мы» (biz): я va Ahmad — мы.",
     "Here «он» and «она» are people only: он is a man or a boy, она is a woman or a girl. «Они» is several people: Anna and Ahmad are они. If «я» (I) is among the people, it is «мы» (we): я and Ahmad are мы.")
 ],
 tv:[
  T3("«Ты» — для своих: друг, подруга, семья, ребёнок. «Вы» — для уважения: учитель, врач, незнакомый человек. «Вы» — ещё и для нескольких людей: Ахмад и Алишер — «вы».",
     "«Ты» — oʻzimizniki uchun: doʻst, dugona, oila, bola. «Вы» — hurmat uchun: oʻqituvchi, shifokor, notanish odam. «Вы» — yana bir necha kishi uchun: Ahmad va Alisher — «вы».",
     "«Ты» is for your own people: a friend, family, a child. «Вы» is for respect: a teacher, a doctor, a stranger. «Вы» is also for several people: Ahmad and Alisher are «вы»."),
  T3("Почему так? Русский, как и узбекский («sen» — «siz»), показывает отношение к человеку: свой или чужой, младший или старший. Ошибка с «ты» и «вы» — не грамматическая, а вежливая: «Ты» учителю звучит невежливо. Если не уверены — говорите «вы»: так не обидите.",
     "Nega bunday? Rus tili, xuddi oʻzbek tili kabi («sen» — «siz»), odamga munosabatni koʻrsatadi: oʻzimizniki yoki begona, kichik yoki katta. «ты» va «вы» dagi xato — grammatik emas, odob xatosi: oʻqituvchiga «ты» deyish hurmatsizlik boʻladi. Ishonchingiz komil boʻlmasa — «вы» deng: xafa qilmaysiz.",
     "Why is it so? Russian, like Uzbek («sen» — «siz»), shows how you feel about the person: one of your own or a stranger, younger or older. A mistake with «ты» and «вы» is not about grammar but about politeness: «ты» sounds rude to a teacher. If you are not sure, say «вы»: you will not offend anyone."),
  T3("Бывает и по-другому: молодые люди часто говорят друг другу «ты», даже если не знакомы. Но учителю, врачу и старшему человеку говорят «вы». Для начала запомните правило: свой — «ты», чужой — «вы».",
     "Boshqacha ham boʻladi: yoshlar bir-biriga tanish boʻlmasa ham koʻpincha «ты» deydi. Lekin oʻqituvchiga, shifokorga va kattaroq odamga «вы» deyiladi. Hozircha qoidani eslab qoling: oʻzimizniki — «ты», begona — «вы».",
     "It can be different: young people often say «ты» to each other even if they do not know each other. But a teacher, a doctor and an older person are «вы». For now remember the rule: your own — «ты», a stranger — «вы».")
 ],
 // таблица ты/вы: [кому, слово, приветствие, вопрос об имени]
 tvT:[
  [T3("друг, семья, ребёнок","doʻst, oila, bola","a friend, family, a child"),"ты","Приве'т!","Как тебя' зову'т?"],
  [T3("учитель, врач, незнакомый человек, несколько людей","oʻqituvchi, shifokor, notanish odam, bir necha kishi","a teacher, a doctor, a stranger, several people"),"вы","Здра'вствуйте!","Как вас зову'т?"]
 ],
 name:[
  T3("Чтобы назвать имя, русские говорят «Меня зовут Анна» (дословно: «Меня называют Анна»). Слова «меня», «тебя», «вас» — другие формы слов «я», «ты», «вы». Об этих формах вы узнаете позже; пока запомните три фразы целиком.",
     "Ismni aytish uchun ruslar «Меня зовут Анна» deydi (soʻzma-soʻz: «meni Anna deb atashadi»). «Меня», «тебя», «вас» — «я», «ты», «вы» soʻzlarining boshqa shakllari. Bu shakllar haqida keyinroq bilib olasiz; hozircha uchta iborani butunicha yodlang.",
     "To give your name, Russians say «Меня зовут Анна» (literally: «they call me Anna»). The words «меня», «тебя», «вас» are other forms of «я», «ты», «вы». You will learn about these forms later; for now learn the three phrases as a whole."),
  T3("Имя пишем с заглавной буквы: Анна, Ахмад, Мария, Алишер. После «Очень приятно» отвечаем так же: «Очень приятно».",
     "Ismni bosh harf bilan yozamiz: Анна, Ахмад, Мария, Алишер. «Очень приятно» ga xuddi shunday javob beramiz: «Очень приятно».",
     "We write a name with a capital letter: Анна, Ахмад, Мария, Алишер. We answer «Очень приятно» in the same way: «Очень приятно».")
 ],
 // [вопрос/слово, ответ]: 3 фразы
 nameT:[
  [T3("Вы — учитель, врач, незнакомый человек","«Вы» — oʻqituvchi, shifokor, notanish odam","«Вы» — a teacher, a doctor, a stranger"),"Как вас зову'т?","Меня' зову'т Ахма'д."],
  [T3("Ты — друг, ребёнок","«Ты» — doʻst, bola","«Ты» — a friend, a child"),"Как тебя' зову'т?","Меня' зову'т Мари'я."],
  [T3("После имени","Ismdan keyin","After the name"),"О'чень прия'тно.","О'чень прия'тно."]
 ],
 // приветствия: [слово, кому, когда]
 greetT:[
  ["Здра'вствуйте!",T3("вам: учителю, врачу, незнакомому человеку","«вы» ga: oʻqituvchi, shifokor, notanish odam","for «вы»: a teacher, a doctor, a stranger"),T3("при встрече","uchrashganda","when you meet")],
  ["Приве'т!",T3("тебе: другу, подруге, семье, ребёнку","«ты» ga: doʻst, dugona, oila, bola","for «ты»: a friend, family, a child"),T3("при встрече","uchrashganda","when you meet")],
  ["До свида'ния!",T3("всем: и «ты», и «вы»","hammaga: «ты» ga ham, «вы» ga ham","everyone: both «ты» and «вы»"),T3("при прощании","xayrlashganda","when you leave")]
 ],
 greetN:[
  T3("Учителю не говорят «Привет». А «Здравствуйте» можно сказать любому человеку, но другу обычно говорят «Привет».",
     "Oʻqituvchiga «Привет» demaydilar. «Здравствуйте» ni har qanday odamga aytish mumkin, lekin doʻstga odatda «Привет» deyiladi.",
     "We do not say «Привет» to a teacher. «Здравствуйте» can be said to anyone, but to a friend people usually say «Привет».")
 ],
 noverb:[
  T3("«Я студент», «Ты врач?», «Он студент», «Она студентка», «Мы здесь», «Они там» — слова «есть» (bor) здесь нет. Не говорите «Я есть студент». Отрицание, как в уроке A1-1.1, — «не» перед словом: «Я не врач».",
     "«Я студент», «Ты врач?», «Он студент», «Она студентка», «Мы здесь», «Они там» — bu yerda «есть» (bor) soʻzi yoʻq. «Я есть студент» demang. Inkor, A1-1.1 darsidagidek, — «не» soʻzdan oldin: «Я не врач».",
     "«Я студент», «Ты врач?», «Он студент», «Она студентка», «Мы здесь», «Они там» — there is no word for «am/is/are» here. Do not say «Я есть студент». The negation, as in lesson A1-1.1, is «не» before the word: «Я не врач».")
 ],
 noverbT:[
  ["Я студе'нт.","Men talabaman.","I am a student."],
  ["Ты студе'нт?","Sen talabamisan?","Are you a student?"],
  ["Он врач.","U shifokor.","He is a doctor."],
  ["Она' студе'нтка.","U qiz talaba.","She is a student."],
  ["Мы здесь.","Biz bu yerdamiz.","We are here."],
  ["Они' там.","Ular u yerda.","They are there."],
  ["Я не врач.","Men shifokor emasman.","I am not a doctor."]
 ],
 // как читать: [пишем, читаем, пояснение]
 readT:[
  ["здра'вствуйте","[здра'ствуйте]",T3("«в» посередине не слышна","oʻrtadagi «в» eshitilmaydi","the first «в» is not heard")],
  ["до свида'ния","[да свида'ния]",T3("«до» → [да]: безударное «о» (A1-0.6)","«до» → [да]: urgʻusiz «о» (A1-0.6)","«до» → [да]: unstressed «о» (A1-0.6)")],
  ["меня'","[миня']",T3("безударное «е» и «я» → [и]","urgʻusiz «е» va «я» → [и]","unstressed «е» and «я» → [и]")],
  ["тебя'","[тибя']",T3("безударное «е» → [и]","urgʻusiz «е» → [и]","unstressed «е» → [и]")],
  ["зову'т","[заву'т]",T3("безударное «о» → [а]","urgʻusiz «о» → [а]","unstressed «о» → [а]")],
  ["о'чень","[о'чинь]",T3("безударное «е» → [и]","urgʻusiz «е» → [и]","unstressed «е» → [и]")],
  ["прия'тно","[прия'тна]",T3("безударное «о» на конце → [а]","oxiridagi urgʻusiz «о» → [а]","unstressed «о» at the end → [а]")]
 ],
 readN:[
  T3("Ударение стоит там, где знак ´: здра́вствуйте, приве́т, до свида́ния, меня́, тебя́, зову́т, о́чень, прия́тно. В слове «они» и «она» ударение на последнем слоге.",
     "Urgʻu ´ belgisi turgan joyda: здра́вствуйте, приве́т, до свида́ния, меня́, тебя́, зову́т, о́чень, прия́тно. «они» va «она» soʻzlarida urgʻu oxirgi boʻgʻinda.",
     "The stress is where the mark ´ stands: здра́вствуйте, приве́т, до свида́ния, меня́, тебя́, зову́т, о́чень, прия́тно. In «они» and «она» the stress is on the last syllable.")
 ],
 write:[
  T3("1. Имя и начало предложения пишем с заглавной буквы: Меня зовут Анна. 2. «Я» — с маленькой буквы, если слово не в начале предложения: «Да, я студент». (В английском «I» всегда большая.) 3. Вопрос кончается знаком «?»: Как вас зовут? 4. После приветствия обычно пишут «!»: Привет! Здравствуйте! До свидания! 5. После «Да» и «Нет» — запятая: Нет, я не студент.",
     "1. Ism va gap boshi bosh harf bilan yoziladi: Меня зовут Анна. 2. «Я» gap boshida boʻlmasa, kichik harf bilan yoziladi: «Да, я студент». (Inglizchada «I» doim bosh harf bilan.) 3. Savol «?» bilan tugaydi: Как вас зовут? 4. Salomdan keyin odatda «!» yoziladi: Привет! Здравствуйте! До свидания! 5. «Да» va «Нет» dan keyin vergul qoʻyiladi: Нет, я не студент.",
     "1. A name and the start of a sentence are written with a capital letter: Меня зовут Анна. 2. «Я» is written with a small letter if it is not at the start of a sentence: «Да, я студент». (In English «I» is always capital.) 3. A question ends with «?»: Как вас зовут? 4. After a greeting people usually write «!»: Привет! Здравствуйте! До свидания! 5. After «Да» and «Нет» there is a comma: Нет, я не студент.")
 ],
 mother:{
  uz:["«Меня зовут Ахмад» — ruscha «Mening ismim Ahmad» deyilmaydi: soʻzma-soʻz «meni Ahmad deb atashadi». «Меня» — «я» (men) ning boshqa shakli. Hozircha butun iborani yodlang.",
      "«Sen» — «ты», «siz» — «вы»: oʻzbek tilidagi kabi. Faqat rus tilida «вы» yana koʻplik ham: «Ахмад и Алишер — вы».",
      "Oʻzbekchada «u» — erkak ham, ayol ham. Ruscha ikki xil: «он» (erkak) va «она» (ayol). Chalkashtirmang.",
      "«Men talabaman» dagi «-man» qoʻshimchasi ruschada yoʻq: «Я студент». «Есть» soʻzi ham kerak emas.",
      "«Здравствуйте» — uzun soʻz; ichidagi birinchi «в» eshitilmaydi: [здра'ствуйте]."],
  en:["Russian does not say «My name is Ahmad». It says «Меня зовут Ахмад» — literally «they call me Ahmad». «Меня» is another form of «я» (I). For now learn the whole phrase.",
      "English has one «you». Russian has two: «ты» (a friend, a child, family) and «вы» (polite, or several people). Choose by the person you speak to.",
      "English has «am / is / are», Russian has nothing here: «Я студент», «Он врач». Do not add «есть».",
      "Russian does not use «I» with a capital letter inside a sentence: «Да, я студент».",
      "«Здравствуйте» is a long word; the first «в» in it is not heard: [здра'ствуйте]."]
 },
 // слова из заданий: [ru, uz, en]
 gloss:[
  ["Анна","Anna (ism)","Anna (a name)"],["Ахмад","Ahmad (ism)","Ahmad (a name)"],["Мария","Mariya (ism)","Maria (a name)"],["Алишер","Alisher (ism)","Alisher (a name)"],
  ["оба","ikkalasi ham","both"]
 ],
 chk:[
  T3("Я знаю: я, ты, вы, он, она, мы, они. Я не путаю «он» и «она».","Men bilaman: я, ты, вы, он, она, мы, они. «он» va «она» ni adashtirmayman.","I know: я, ты, вы, он, она, мы, они. I do not mix up «он» and «она»."),
  T3("Я выбираю «ты» для друга и «вы» для учителя, врача и незнакомого человека.","Doʻst uchun «ты», oʻqituvchi, shifokor va notanish odam uchun «вы» ni tanlayman.","I choose «ты» for a friend and «вы» for a teacher, a doctor and a stranger."),
  T3("Я могу поздороваться и попрощаться: Здравствуйте! Привет! До свидания!","Men salomlasha va xayrlasha olaman: Здравствуйте! Привет! До свидания!","I can say hello and goodbye: Здравствуйте! Привет! До свидания!"),
  T3("Я могу сказать «Меня зовут …» и спросить «Как вас зовут?» или «Как тебя зовут?».","Men «Меня зовут …» deya olaman va «Как вас зовут?» yoki «Как тебя зовут?» deb soʻray olaman.","I can say «Меня зовут …» and ask «Как вас зовут?» or «Как тебя зовут?».")
 ],
 next:[
  T3("Выучите слова: вкладка «Словарь» → «Учить» (10 минут в день). Сначала основные слова.","Soʻzlarni oʻrganing: «Lugʻat» boʻlimi → «Oʻrganish» (kuniga 10 daqiqa). Avval asosiy soʻzlar.","Learn the words: the «Words» tab → «Learn» (10 minutes a day). Core words first."),
  T3("Сделайте «Тренажёр» («Микс — 20 заданий»), потом обязательные упражнения в тетрадь и тест. Упражнения «по желанию» — если есть время.","«Trenajyor» ni bajaring («Aralash — 20 ta topshiriq»), soʻng daftarga majburiy mashqlarni va testni. «Ixtiyoriy» mashqlar — vaqt boʻlsa.","Do the «Trainer» («Mix — 20 tasks»), then the required exercises for your notebook and the test. Exercises marked «optional» are for when you have time."),
  T3("Следующий урок (A1-1.4): страны и национальности, «Я из …».","Keyingi dars (A1-1.4): mamlakatlar va millatlar, «Я из …».","Next lesson (A1-1.4): countries and nationalities, «Я из …».")
 ],
 kbd:T3("В тренажёре и тесте буквы нажимайте на экране («экранная клавиатура» — буквы этого урока) или печатайте на клавиатуре компьютера. Для упражнений в тетрадь клавиатура не нужна.",
  "Trenajyor va testda harflarni ekranda bosing («ekran klaviaturasi» — shu dars harflari) yoki kompyuter klaviaturasida yozing. Daftarga mashqlar uchun klaviatura kerak emas.",
  "In the trainer and the test, tap the letters on the screen (an «on-screen keyboard» with the letters of this lesson) or type on a computer keyboard. The notebook exercises need no keyboard."),
 nokb:[
  T3("Мини-клавиатура на экране работает всегда: русская раскладка для этого урока не нужна. Позже, когда вы будете печатать по-русски, добавьте русскую раскладку.",
     "Ekrandagi mini-klaviatura doim ishlaydi: bu dars uchun rus klaviaturasi shart emas. Keyinroq ruscha yozishda rus klaviaturasini qoʻshing.",
     "The on-screen mini keyboard always works: this lesson does not need a Russian layout. Later, when you type in Russian, add the Russian layout."),
  T3("Android: Настройки → Язык и ввод → Экранная клавиатура → Добавить клавиатуру → Русский. iPhone: Настройки → Основные → Клавиатура → Клавиатуры → Новые клавиатуры → Русская. Windows: Win + Пробел. Mac: Системные настройки → Клавиатура → Источники ввода → «+» → Русская.",
     "Android: Sozlamalar → Til va kiritish → Ekran klaviaturasi → Klaviatura qoʻshish → «Русский». iPhone: Sozlamalar → Asosiy → Klaviatura → Klaviaturalar → Yangi klaviatura → «Русская». Windows: Win + Probel. Mac: Tizim sozlamalari → Klaviatura → Kiritish manbalari → «+» → «Русская».",
     "Android: Settings → Language and input → On-screen keyboard → Add keyboard → «Русский». iPhone: Settings → General → Keyboard → Keyboards → Add New Keyboard → Russian. Windows: Win + Space. Mac: System Settings → Keyboard → Input Sources → «+» → Russian.")
 ],
 stressnote:T3("Знак ´ показывает ударную гласную. Нет знака — в слове один слог.","Belgi ´ urgʻuli unlini koʻrsatadi. Belgi yoʻq — soʻzda bitta boʻgʻin bor.","The mark ´ shows the stressed vowel. No mark — the word has one syllable.")
};
// карточки сцен для иллюстраций (картинки не нарисованы; описание — в отчёте автора)
LESSON.sceneCards=["klass-vy","park-ty","foto","vstrecha"];

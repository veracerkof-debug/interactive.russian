// Данные урока A1-3.2: диалоги, ситуации, текст, пары «один — много», модели. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Правила: ' после гласной — знак ударения (показывается через ac()). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно, -chi через дефис.
// Граница знаний: слова A1-0, A1-1.1–1.5, A1-2.1–2.5 и слова этого урока. Обычное множественное число (-ы/-и) — A1-3.1; здесь только слова, которые так не меняются.
// «дома'» (мн. число) и «до'ма» (наречие «uyda») пишутся только с явным знаком ударения.
LESSON.dlg=[
 {t:"Диалог 1. Кто это?",l:[
  ["— ","Ноди'ра, кто э'то?","Nodira, bu kim?","Nodira, who is this?"],
  ["— ","Э'то ма'ма и па'па. Они' учителя'.","Bu — ona va ota. Ular oʻqituvchilar.","This is mum and dad. They are teachers."],
  ["— ","А э'то кто?","Bu esa kim?","And who is this?"],
  ["— ","Э'то де'ти: Али'шер и А'нна.","Bu bolalar: Alisher va Anna.","These are the children: Alisher and Anna."]]},
 {t:"Диалог 2. Где дети?",l:[
  ["— ","Где де'ти?","Bolalar qayerda?","Where are the children?"],
  ["— ","Де'ти до'ма. Они' смо'трят фильм.","Bolalar uyda. Ular film koʻrmoqda.","The children are at home. They are watching a film."],
  ["— ","А где бра'тья?","Aka-ukalar qayerda?","And where are the brothers?"],
  ["— ","Бра'тья в па'рке. Они' игра'ют.","Aka-ukalar parkda. Ular oʻynamoqda.","The brothers are in the park. They are playing."]]},
 {t:"Диалог 3. Что это?",l:[
  ["— ","Что э'то?","Bu nima?","What is this?"],
  ["— ","Э'то дома' и дере'вья. Э'то го'род.","Bu uylar va daraxtlar. Bu shahar.","These are houses and trees. This is a city."],
  ["— ","А где лю'ди?","Odamlar qayerda?","And where are the people?"],
  ["— ","Лю'ди в па'рке. Друзья' то'же в па'рке. Они' гуля'ют.","Odamlar parkda. Doʻstlar ham parkda. Ular sayr qilmoqda.","The people are in the park. The friends are in the park too. They are walking."]]}
];
LESSON.sit=[
 {t:"На семейном фото",l:[["— Кто э'то? — Э'то бра'тья: Али'шер и Ахма'д.","— Bu kim? — Bu aka-ukalar: Alisher va Ahmad.","— Who is this? — These are brothers: Alisher and Ahmad."],["— А э'то сёстры: А'нна и Мари'я.","— Bu esa opa-singillar: Anna va Mariya.","— And these are sisters: Anna and Maria."]]},
 {t:"В школе",l:[["Учителя' рабо'тают в шко'ле.","Oʻqituvchilar maktabda ishlaydi.","The teachers work at school."],["Де'ти то'же в шко'ле. Они' чита'ют.","Bolalar ham maktabda. Ular oʻqimoqda.","The children are at school too. They are reading."]]},
 {t:"В парке",l:[["Де'ти игра'ют в па'рке.","Bolalar parkda oʻynaydi.","The children play in the park."],["Друзья' гуля'ют в па'рке. Там дере'вья.","Doʻstlar parkda sayr qiladi. U yerda daraxtlar bor.","The friends walk in the park. There are trees there."]]},
 {t:"В городе",l:[["Э'то го'род. Там дома' и дере'вья.","Bu shahar. U yerda uylar va daraxtlar bor.","This is a city. There are houses and trees there."],["Лю'ди рабо'тают в го'роде.","Odamlar shaharda ishlaydi.","People work in the city."]]}
];
LESSON.text={t:"Читаем: «Это фото»",
 s:["Э'то фо'то. Здесь А'нна, Али'шер и Ахма'д. Они' де'ти.","Али'шер и Ахма'д — бра'тья. А'нна — сестра'. Они' игра'ют в па'рке.","Здесь ма'ма и па'па. Они' учителя'. Они' рабо'тают в шко'ле."],
 u:["Bu surat. Bu yerda Anna, Alisher va Ahmad. Ular bolalar.","Alisher va Ahmad — aka-ukalar. Anna — opa (singil). Ular parkda oʻynaydi.","Bu yerda ona va ota. Ular oʻqituvchilar. Ular maktabda ishlaydi."],
 e:["This is a photo. Here are Anna, Alisher and Ahmad. They are children.","Alisher and Ahmad are brothers. Anna is a sister. They play in the park.","Here are mum and dad. They are teachers. They work at school."]};
// пары «один — много»: [единственное, множественное, uz ед., uz мн., en ед., en мн., группа]
LESSON.pairs=[
 ["брат","бра'тья","aka, uka","aka-ukalar","brother","brothers",0],
 ["друг","друзья'","doʻst","doʻstlar","friend","friends",0],
 ["сын","сыновья'","oʻgʻil","oʻgʻillar","son","sons",0],
 ["стул","сту'лья","stul","stullar","chair","chairs",0],
 ["де'рево","дере'вья","daraxt","daraxtlar","tree","trees",0],
 ["ребёнок","де'ти","bola","bolalar","child","children",1],
 ["челове'к","лю'ди","odam","odamlar","person","people",1],
 ["дом","дома'","uy","uylar","house","houses",2],
 ["го'род","города'","shahar","shaharlar","city","cities",2],
 ["учи'тель","учителя'","oʻqituvchi","oʻqituvchilar","teacher","teachers",2],
 ["мать","ма'тери","ona","onalar","mother","mothers",3],
 ["дочь","до'чери","qiz (farzand)","qizlar","daughter","daughters",3],
 ["сестра'","сёстры","opa, singil","opa-singillar","sister","sisters",4]
];
// согласование: один — много [единственное предложение, множественное, uz ед., uz мн., en ед., en мн.]
LESSON.agree=[
 ["Брат рабо'тает.","Бра'тья рабо'тают.","Aka ishlaydi.","Aka-ukalar ishlaydi.","The brother works.","The brothers work."],
 ["Ребёнок игра'ет.","Де'ти игра'ют.","Bola oʻynaydi.","Bolalar oʻynaydi.","The child plays.","The children play."],
 ["Друг гуля'ет.","Друзья' гуля'ют.","Doʻst sayr qiladi.","Doʻstlar sayr qiladi.","The friend walks.","The friends walk."],
 ["Дом стои'т в го'роде.","Дома' стоя'т в го'роде.","Uy shaharda turibdi.","Uylar shaharda turibdi.","The house stands in the city.","The houses stand in the city."]
];
// модели итогового рассказа
LESSON.models=[
 {ru:"Э'то Али'шер и Ахма'д. Они' бра'тья. Они' игра'ют в па'рке.",uz:"Bu Alisher va Ahmad. Ular aka-ukalar. Ular parkda oʻynaydi.",en:"These are Alisher and Ahmad. They are brothers. They play in the park."},
 {ru:"Ма'ма и па'па — учителя'. Они' рабо'тают в шко'ле. А'нна и Мари'я — сёстры. Они' чита'ют журна'л.",uz:"Ona va ota — oʻqituvchilar. Ular maktabda ishlaydi. Anna va Mariya — opa-singillar. Ular jurnal oʻqiydi.",en:"Mum and dad are teachers. They work at school. Anna and Maria are sisters. They read a magazine."},
 {ru:"Ахма'д и Ке'йт — друзья'. Они' ча'сто гуля'ют в па'рке. Они' лю'бят говори'ть по-ру'сски.",uz:"Ahmad va Keyt — doʻstlar. Ular tez-tez parkda sayr qiladi. Ular ruscha gapirishni yaxshi koʻradi.",en:"Ahmad and Kate are friends. They often walk in the park. They like to speak Russian."}
];

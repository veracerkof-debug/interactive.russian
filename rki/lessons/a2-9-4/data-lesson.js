// Данные урока A2-9.4 «Нести, везти, вести» (модуль A2-9 «Идти и ехать»): диалоги, ситуации, текст «На вокзале», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — со знаками ударения (апостроф после гласной; при показе — U+0301); односложные слова — без знака. Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-8.4 и слова этого урока. Единая формула модуля (дословно в теории): «Иду, еду — сейчас, в одну сторону. Хожу, езжу — всегда, туда и обратно. Пошёл, поехал — отправился.»
// Здесь: нести (в руках), везти (на транспорте), вести (за руку, пешком, как проводник): настоящее (несу, везу, веду …), прошедшее (нёс, несла, несли; вёз, везла, везли; вёл, вела, вели), винительный объект (сумку, детей, сына). «Носить, возить, водить» (всегда, туда и обратно), приставки, «пойти, поехать», «летать, плыть, бежать» — в других уроках модуля.
// Герои (канон docs/rki-geroi): Нодира 21 и Алишер 12 (Самарканд, брат и сестра), Ахмад 22 (Самарканд, студент, друг Нодиры), Кейт 24 (Лондон → Ташкент, учительница), Анна 15 и Саша 5 (Ташкент, брат и сестра), Елена 44 (мама Анны и Саши, врач), Лариса 38 (врач, мама Данила) и Данил 6 (Ташкент), Реза 34 (переводчик, фотографирует мосты); водитель, гид и бабушка — безымянные.
// Колорит: вокзал и такси (Ташкент, Самарканд), цветы в подарок бабушке [А, geroi.md: Хадича], большая семья помогает нести вещи.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. На у'лице",
  "l": [
   ["Ноди'ра: ","Алише'р, что ты несёшь?","Alisher, sen nima koʻtarib ketyapsan?","Alisher, what are you carrying?"],
   ["Алише'р: ","Я несу' паке'т. Там проду'кты.","Men paket koʻtarib ketyapman. Unda oziq-ovqat bor.","I am carrying a bag. There is food in it."],
   ["Ноди'ра: ","Тебе' тяжело'?","Senga ogʻirmi?","Is it heavy for you?"],
   ["Алише'р: ","Нет, легко'. А ты что несёшь?","Yoʻq, yengil. Sen-chi, nima koʻtarib ketyapsan?","No, it is light. And what are you carrying?"],
   ["Ноди'ра: ","Я несу' цветы' в рука'х. Э'то пода'рок для ба'бушки.","Men qoʻlimda gul koʻtarib ketyapman. Bu buvim uchun sovgʻa.","I am carrying flowers in my hands. It is a present for grandmother."],
   ["Алише'р: ","Краси'во!","Chiroyli!","Beautiful!"]
  ]
 },
 {
  "t": "Диало'г 2. В такси'",
  "l": [
   ["Води'тель: ","Здра'вствуйте! Куда' вы е'дете?","Assalomu alaykum! Qayerga ketyapsiz?","Hello! Where are you going?"],
   ["Кейт: ","Здра'вствуйте! В аэропо'рт, пожа'луйста.","Assalomu alaykum! Aeroportga, iltimos.","Hello! To the airport, please."],
   ["Води'тель: ","Хорошо'. Где ваш бага'ж?","Yaxshi. Yukingiz qayerda?","Good. Where is your luggage?"],
   ["Кейт: ","Вот чемода'н и рюкза'к.","Mana chamadon va ryukzak.","Here are a suitcase and a backpack."],
   ["Води'тель: ","Я несу' чемода'н в маши'ну, а вы несёте рюкза'к.","Men chamadonni mashinaga olib boraman, siz esa ryukzakni koʻtarasiz.","I carry the suitcase to the car, and you carry the backpack."],
   ["Кейт: ","Хорошо'. Спаси'бо!","Yaxshi. Rahmat!","Good. Thank you!"],
   ["Води'тель: ","Сейча'с я везу' вас в аэропо'рт.","Hozir sizni aeroportga olib boraman.","Now I am taking you to the airport."]
  ]
 },
 {
  "t": "Диало'г 3. До'ма",
  "l": [
   ["Еле'на: ","А'нна, куда' ты ведёшь Са'шу?","Anna, Sashani qayerga yetaklab ketyapsan?","Anna, where are you taking Sasha?"],
   ["А'нна: ","Я веду' Са'шу в парк. Я веду' его' за ру'ку.","Men Sashani bogʻga yetaklab ketyapman. Uni qoʻlidan ushlab olib ketyapman.","I am taking Sasha to the park. I am leading him by the hand."],
   ["Еле'на: ","Хорошо'. А где его' рюкза'к?","Yaxshi. Uning ryukzagi qayerda?","Good. And where is his backpack?"],
   ["А'нна: ","Рюкза'к у меня'. Я несу' его' в рука'х.","Ryukzak menda. Men uni qoʻlimda koʻtarib ketyapman.","I have the backpack. I am carrying it in my hands."],
   ["Еле'на: ","Спаси'бо, А'нна!","Rahmat, Anna!","Thank you, Anna!"]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Нести': в рука'х",
  "l": [
   ["Я несу' су'мку. Ты несёшь паке'т. Он несёт рюкза'к. Мы несём цветы'.","Men sumkani koʻtarib ketyapman. Sen paketni koʻtarib ketyapsan. U ryukzakni koʻtarib ketyapti. Biz gul koʻtarib ketyapmiz.","I am carrying a bag. You are carrying a plastic bag. He is carrying a backpack. We are carrying flowers."],
   ["Вы несёте чемода'н. Они' несу'т проду'кты. Ба'бушка несёт ко'робку. Дани'л несёт рюкза'к.","Siz chamadonni koʻtarib ketyapsiz. Ular oziq-ovqat koʻtarib ketyapti. Buvi quti koʻtarib ketyapti. Danil ryukzak koʻtarib ketyapti.","You are carrying a suitcase. They are carrying food. Grandmother is carrying a box. Danil is carrying a backpack."]
  ]
 },
 {
  "t": "Везти': на тра'нспорте",
  "l": [
   ["Води'тель везёт дете'й в шко'лу на авто'бусе. Авто'бус везёт тури'стов в музе'й. Такси' везёт Кейт в аэропо'рт.","Haydovchi bolalarni avtobusda maktabga olib boryapti. Avtobus turistlarni muzeyga olib boryapti. Taksi Keytni aeroportga olib boryapti.","The driver is taking the children to school by bus. The bus is taking tourists to the museum. The taxi is taking Kate to the airport."],
   ["Я везу' бага'ж на такси'. Мы везём чемода'н на по'езде. Они' везу'т проду'кты на маши'не.","Men yukni taksida olib boryapman. Biz chamadonni poyezdda olib boryapmiz. Ular oziq-ovqatni mashinada olib boryapti.","I am taking the luggage by taxi. We are taking the suitcase by train. They are taking the food by car."]
  ]
 },
 {
  "t": "Вести': за ру'ку, пешко'м",
  "l": [
   ["Ма'ма ведёт сы'на в шко'лу. А'нна ведёт Са'шу за ру'ку. Лари'са ведёт Дани'ла за ру'ку. Гид ведёт тури'стов в музе'й.","Ona oʻgʻlini maktabga yetaklab boryapti. Anna Sashani qoʻlidan ushlab olib boryapti. Larisa Danilni qoʻlidan ushlab olib boryapti. Gid turistlarni muzeyga boshlab boryapti.","Mother is taking her son to school. Anna is leading Sasha by the hand. Larisa is leading Danil by the hand. The guide is leading the tourists to the museum."],
   ["Я веду' бра'та в парк. Ты ведёшь сестру' в шко'лу. Мы ведём дете'й в парк. Вы ведёте тури'стов. Они' веду'т Са'шу за ру'ку.","Men ukamni bogʻga yetaklab ketyapman. Sen singlingni maktabga yetaklab ketyapsan. Biz bolalarni bogʻga yetaklab ketyapmiz. Siz turistlarni boshlab ketyapsiz. Ular Sashani qoʻlidan ushlab olib ketyapti.","I am taking my brother to the park. You are taking your sister to school. We are taking the children to the park. You are leading the tourists. They are leading Sasha by the hand."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «На вокза'ле»",
 "s": [
  "Меня' зову'т Ноди'ра. Сего'дня мы с Алише'ром на вокза'ле.",
  "Ахма'д е'дет в Ташке'нт. Он несёт чемода'н и рюкза'к.",
  "Ему' тяжело'. Алише'р несёт рюкза'к, а я несу' паке'т.",
  "Ря'дом гид ведёт тури'стов в авто'бус.",
  "Де'вочка ведёт бра'та за ру'ку.",
  "Вчера' Ахма'д шёл из магази'на и нёс проду'кты домо'й.",
  "Вот по'езд! Он везёт Ахма'да в Ташке'нт."
 ],
 "u": [
  "Mening ismim Nodira. Bugun biz Alisher bilan vokzaldamiz.",
  "Ahmad Toshkentga ketyapti. U chamadon va ryukzak koʻtarib ketyapti.",
  "Unga ogʻir. Alisher ryukzakni koʻtarib ketyapti, men esa paketni.",
  "Yonida gid turistlarni avtobusga boshlab ketyapti.",
  "Qiz ukasini qoʻlidan ushlab olib ketyapti.",
  "Kecha Ahmad doʻkondan uyga ketayotib, oziq-ovqat koʻtarib kelayotgan edi.",
  "Mana poyezd! U Ahmadni Toshkentga olib ketyapti."
 ],
 "e": [
  "My name is Nodira. Today Alisher and I are at the station.",
  "Ahmad is going to Tashkent. He is carrying a suitcase and a backpack.",
  "It is heavy for him. Alisher is carrying the backpack, and I am carrying the bag.",
  "Nearby a guide is leading tourists to the bus.",
  "A girl is leading her brother by the hand.",
  "Yesterday Ahmad was walking from the shop and carrying the food home.",
  "Here is the train! It is taking Ahmad to Tashkent."
 ]
};
LESSON.models=[
 {
  "ru": "Нести' — в рука'х: Я несу' су'мку. Ноди'ра несёт цветы' в рука'х. Они' несу'т проду'кты.",
  "uz": "Нести' — qoʻlda: Men sumkani koʻtarib ketyapman. Nodira qoʻlida gul koʻtarib ketyapti. Ular oziq-ovqat koʻtarib ketyapti.",
  "en": "Нести' — in the hands: I am carrying a bag. Nodira is carrying flowers in her hands. They are carrying food."
 },
 {
  "ru": "Везти' — на тра'нспорте: Води'тель везёт дете'й в шко'лу. Такси' везёт Кейт в аэропо'рт. Мы везём бага'ж на такси'.",
  "uz": "Везти' — transportda: Haydovchi bolalarni maktabga olib boryapti. Taksi Keytni aeroportga olib boryapti. Biz yukni taksida olib boryapmiz.",
  "en": "Везти' — by transport: The driver is taking the children to school. The taxi is taking Kate to the airport. We are taking the luggage by taxi."
 },
 {
  "ru": "Вести' — за ру'ку, пешко'м: Ма'ма ведёт сы'на в шко'лу. А'нна ведёт Са'шу за ру'ку. Гид ведёт тури'стов в музе'й.",
  "uz": "Вести' — yetaklab, piyoda: Ona oʻgʻlini maktabga yetaklab boryapti. Anna Sashani qoʻlidan ushlab olib boryapti. Gid turistlarni muzeyga boshlab boryapti.",
  "en": "Вести' — by the hand, on foot: Mother is taking her son to school. Anna is leading Sasha by the hand. The guide is leading the tourists to the museum."
 },
 {
  "ru": "Вчера': Ахма'д нёс чемода'н. Ноди'ра несла' цветы'. Они' несли' проду'кты. Води'тель вёз дете'й. Ма'ма везла' сы'на. А'нна вела' Са'шу.",
  "uz": "Kecha: Ahmad chamadon koʻtarib bordi. Nodira gul koʻtarib bordi. Ular oziq-ovqat koʻtarib bordi. Haydovchi bolalarni olib bordi. Ona oʻgʻlini olib bordi. Anna Sashani yetaklab bordi.",
  "en": "Yesterday: Ahmad carried a suitcase. Nodira carried flowers. They carried food. The driver took the children. Mother took her son. Anna led Sasha."
 }
];

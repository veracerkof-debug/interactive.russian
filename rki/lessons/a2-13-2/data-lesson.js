// Данные урока A2-13.2 «Числительные в предложении» (модуль A2-13 «Всё вместе»): диалоги, ситуации, текст «Неделя Нодиры», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-12.3 и слова этого урока. Числительные не склоняются: пять, двадцать, сто даны только в именительном; меняется слово после числа. Единая формула модуля (дословно в теории): «Кто́? Кого́? Кому́? Кем? О ком? — все паде́жи вме́сте. Одна́ кни́га, две кни́ги, пять книг.»
// Герои (канон docs/rki-geroi): Нодира 21 и Алишер 12 (Самарканд; сестра и брат; бабушка Хадича 71, дедушка Абдулла 80), Ахмад 22 (Самарканд, студент, друг Нодиры), Мария 23, Кейт 24, Реза 34, Лариса 38 (взрослые), Данил 6 и Саша 5 (дети), Анна 15. Безымянный: продавец. Числа возраста — только по базе героев.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. На ры'нке",
  "l": [
   ["Продаве'ц: ","Здра'вствуйте! Что вам ну'жно?","Assalomu alaykum! Sizga nima kerak?","Hello! What do you need?"],
   ["Ноди'ра: ","Здра'вствуйте. Ско'лько сто'ит килогра'мм помидо'ров?","Assalomu alaykum. Bir kilogramm pomidor qancha turadi?","Hello. How much is a kilogram of tomatoes?"],
   ["Продаве'ц: ","Три'дцать рубле'й.","Oʻttiz rubl.","Thirty roubles."],
   ["Ноди'ра: ","Да'йте, пожа'луйста, два килогра'мма помидо'ров и пять бана'нов.","Iltimos, ikki kilogramm pomidor va beshta banan bering.","Two kilograms of tomatoes and five bananas, please."],
   ["Продаве'ц: ","Пожа'луйста. Помидо'ры — шестьдеся'т рубле'й, бана'ны — шестьдеся'т рубле'й. Всего' сто два'дцать рубле'й.","Marhamat. Pomidorlar — oltmish rubl, bananlar — oltmish rubl. Hammasi yuz yigirma rubl.","Here you are. The tomatoes are sixty roubles, the bananas are sixty roubles. In total, a hundred and twenty roubles."],
   ["Ноди'ра: ","Вот сто пятьдеся'т рубле'й.","Mana, yuz ellik rubl.","Here is a hundred and fifty roubles."],
   ["Продаве'ц: ","Спаси'бо. Сда'ча — три'дцать рубле'й.","Rahmat. Qaytim — oʻttiz rubl.","Thank you. Your change is thirty roubles."]
  ]
 },
 {
  "t": "Диало'г 2. Ско'лько лет?",
  "l": [
   ["Алише'р: ","Ноди'ра, ско'лько лет Ахма'ду?","Nodira, Ahmad necha yoshda?","Nodira, how old is Ahmad?"],
   ["Ноди'ра: ","Ему' два'дцать два го'да. А тебе' двена'дцать лет.","U yigirma ikki yoshda. Sen esa oʻn ikki yoshdasan.","He is twenty-two. And you are twelve."],
   ["Алише'р: ","А тебе'?","Senchi?","And you?"],
   ["Ноди'ра: ","Мне два'дцать оди'н год.","Men yigirma bir yoshdaman.","I am twenty-one."],
   ["Алише'р: ","А ско'лько лет ба'бушке?","Buvim necha yoshda?","And how old is grandmother?"],
   ["Ноди'ра: ","Ей се'мьдесят оди'н год. А де'душке — во'семьдесят лет.","U yetmish bir yoshda. Bobom esa sakson yoshda.","She is seventy-one. And grandfather is eighty."]
  ]
 },
 {
  "t": "Диало'г 3. Уро'ки и дни",
  "l": [
   ["Ахма'д: ","Ноди'ра, ско'лько уро'ков у тебя' сего'дня?","Nodira, bugun sening nechta darsing bor?","Nodira, how many lessons do you have today?"],
   ["Ноди'ра: ","Три уро'ка. Пе'рвый уро'к — в де'вять часо'в, второ'й — в де'сять часо'в, тре'тий — в двена'дцать часо'в.","Uchta dars. Birinchi dars — soat toʻqqizda, ikkinchisi — soat oʻnda, uchinchisi — soat oʻn ikkida.","Three lessons. The first lesson is at nine o'clock, the second at ten, the third at twelve."],
   ["Ахма'д: ","А ско'лько дней в неде'лю ты в университе'те?","Haftasiga necha kun universitetdasan?","And how many days a week are you at the university?"],
   ["Ноди'ра: ","Пять дней. Ка'ждый уро'к — оди'н час.","Besh kun. Har bir dars — bir soat.","Five days. Every lesson is one hour."],
   ["Ахма'д: ","Тогда' ве'чером мы мо'жем гуля'ть приме'рно два часа'.","Unda kechqurun taxminan ikki soat sayr qila olamiz.","Then in the evening we can walk for about two hours."],
   ["Ноди'ра: ","Хорошо'! До свида'ния.","Yaxshi! Xayr.","Good! Goodbye."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Ско'лько сто'ит?",
  "l": [
   ["Килогра'мм помидо'ров сто'ит три'дцать рубле'й. Два килогра'мма — шестьдеся'т рубле'й. Пять килогра'ммов — сто пятьдеся'т рубле'й.","Bir kilogramm pomidor oʻttiz rubl turadi. Ikki kilogramm — oltmish rubl. Besh kilogramm — yuz ellik rubl.","A kilogram of tomatoes costs thirty roubles. Two kilograms are sixty roubles. Five kilograms are a hundred and fifty roubles."],
   ["Оди'н бана'н — двена'дцать рубле'й. Три бана'на — три'дцать шесть рубле'й. Пять бана'нов — шестьдеся'т рубле'й.","Bitta banan — oʻn ikki rubl. Uchta banan — oʻttiz olti rubl. Beshta banan — oltmish rubl.","One banana is twelve roubles. Three bananas are thirty-six roubles. Five bananas are sixty roubles."]
  ]
 },
 {
  "t": "Оди'н год, два го'да, пять лет",
  "l": [
   ["Алише'ру двена'дцать лет. Дани'лу шесть лет. Са'ше пять лет.","Alisher oʻn ikki yoshda. Danil olti yoshda. Sasha besh yoshda.","Alisher is twelve. Danil is six. Sasha is five."],
   ["Ноди'ре два'дцать оди'н год. Ахма'ду два'дцать два го'да. Мари'и два'дцать три го'да.","Nodira yigirma bir yoshda. Ahmad yigirma ikki yoshda. Mariya yigirma uch yoshda.","Nodira is twenty-one. Ahmad is twenty-two. Maria is twenty-three."]
  ]
 },
 {
  "t": "Оди'н день, два дня, пять дней",
  "l": [
   ["В неде'ле семь дней. Ноди'ра в университе'те пять дней в неде'лю.","Haftada yetti kun bor. Nodira haftasiga besh kun universitetda.","There are seven days in a week. Nodira is at the university five days a week."],
   ["Оди'н уро'к — оди'н час. Два уро'ка — два часа'. Пять уро'ков — пять часо'в.","Bitta dars — bir soat. Ikkita dars — ikki soat. Beshta dars — besh soat.","One lesson is one hour. Two lessons are two hours. Five lessons are five hours."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Неде'ля Ноди'ры»",
 "s": [
  "Ноди'ра — студе'нтка.",
  "Ей два'дцать оди'н год.",
  "В неде'ле семь дней.",
  "Ноди'ра в университе'те пять дней в неде'лю.",
  "Ка'ждый день у неё три уро'ка.",
  "Пе'рвый уро'к — в де'вять часо'в.",
  "Второ'й уро'к — в де'сять часо'в.",
  "Тре'тий уро'к — в двена'дцать часо'в.",
  "Оди'н уро'к — оди'н час.",
  "По'сле уро'ков Ноди'ра чита'ет два часа'.",
  "В суббо'ту она' идёт на ры'нок.",
  "Она' берёт два килогра'мма помидо'ров и пять бана'нов.",
  "Всего' э'то сто два'дцать рубле'й.",
  "Ве'чером она' гуля'ет с Ахма'дом."
 ],
 "u": [
  "Nodira — talaba.",
  "U yigirma bir yoshda.",
  "Haftada yetti kun bor.",
  "Nodira haftasiga besh kun universitetda.",
  "Har kuni uning uchta darsi bor.",
  "Birinchi dars — soat toʻqqizda.",
  "Ikkinchi dars — soat oʻnda.",
  "Uchinchi dars — soat oʻn ikkida.",
  "Bitta dars — bir soat.",
  "Darslardan keyin Nodira ikki soat kitob oʻqiydi.",
  "Shanba kuni u bozorga boradi.",
  "U ikki kilogramm pomidor va beshta banan oladi.",
  "Hammasi yuz yigirma rubl boʻladi.",
  "Kechqurun u Ahmad bilan sayr qiladi."
 ],
 "e": [
  "Nodira is a student.",
  "She is twenty-one.",
  "There are seven days in a week.",
  "Nodira is at the university five days a week.",
  "Every day she has three lessons.",
  "The first lesson is at nine o'clock.",
  "The second lesson is at ten o'clock.",
  "The third lesson is at twelve o'clock.",
  "One lesson is one hour.",
  "After the lessons Nodira reads for two hours.",
  "On Saturday she goes to the market.",
  "She buys two kilograms of tomatoes and five bananas.",
  "In total that is a hundred and twenty roubles.",
  "In the evening she walks with Ahmad."
 ]
};
LESSON.models=[
 {
  "ru": "Оди'н день, два дня, пять дней. Одна' неде'ля, две неде'ли, пять неде'ль. Оди'н год, два го'да, пять лет.",
  "uz": "Bir kun, ikki kun, besh kun. Bir hafta, ikki hafta, besh hafta. Bir yil, ikki yil, besh yil.",
  "en": "One day, two days, five days. One week, two weeks, five weeks. One year, two years, five years."
 },
 {
  "ru": "Мне два'дцать лет. Ему' два'дцать оди'н год. Ей два'дцать два го'да. Уро'к в два часа'. Уро'к в пять часо'в.",
  "uz": "Men yigirma yoshdaman. U yigirma bir yoshda. U yigirma ikki yoshda. Dars soat ikkida. Dars soat beshda.",
  "en": "I am twenty. He is twenty-one. She is twenty-two. The lesson is at two o'clock. The lesson is at five o'clock."
 },
 {
  "ru": "Ско'лько сто'ит? — Сто рубле'й. Килогра'мм помидо'ров — три'дцать рубле'й. Два килогра'мма — шестьдеся'т рубле'й. У меня' мно'го книг. Пе'рвый уро'к, втора'я неде'ля, тре'тье окно'.",
  "uz": "Qancha turadi? — Yuz rubl. Bir kilogramm pomidor — oʻttiz rubl. Ikki kilogramm — oltmish rubl. Mening kitoblarim koʻp. Birinchi dars, ikkinchi hafta, uchinchi deraza.",
  "en": "How much is it? — A hundred roubles. A kilogram of tomatoes is thirty roubles. Two kilograms are sixty roubles. I have many books. The first lesson, the second week, the third window."
 }
];

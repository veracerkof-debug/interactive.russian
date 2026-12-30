// Данные урока A2-7.4 «Над, под, перед, за, между, рядом с» (модуль A2-7 «С кем? Чем?»): диалоги, ситуации, текст «Мой город», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ); -mi слитно.
// Граница знаний: слова A1-0 … A2-6.5 и слова этого урока. Единая формула модуля (дословно в теории): «С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.»
// Здесь только предлоги МЕСТА с творительным падежом (ответ на «Где?»): над, под, перед, за, между, рядом с. Единственное число. После предлогов — только готовые слова: столом, домом, парком, школой, окном, магазином, банком и «метро» (не меняется); «рядом со мной, с тобой, с ним, с ней, с нами, с вами, с ними» — повторение. «Куда?» (движение), «чем?» (инструмент), «с кем?», «кем?» — НЕ здесь (другие уроки модуля).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (её брат, Самарканд), Ахмад 22 (Самарканд), Анна 15 (Ташкент, школьница), Кейт 24 (Ташкент, учительница английского) — только эти. Безымянные: продавец, прохожий не используется. Метро — только в Ташкенте (в Самарканде метро нет).
// Колорит: «Marhamat!» и чай гостю [А, uzbek.md §12 п.1]; обращение «Nodira opa» [Б, uzbek.md §6]; махалля — соседи знают, где что находится [А, uzbek.md]. Названия реальных улиц и мест не выдумываются.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диало'г 1. До'ма",
  "l": [
   ["Алише'р: ","Ноди'ра, я ищу' мяч. Где он?","Nodira opa, men toʻp qidiryapman. U qayerda?","Nodira, I am looking for the ball. Where is it?"],
   ["Ноди'ра: ","Мяч под столо'м.","Toʻp stol tagida.","The ball is under the table."],
   ["Алише'р: ","А су'мка?","Sumka-chi?","And the bag?"],
   ["Ноди'ра: ","Су'мка ря'дом с окно'м.","Sumka deraza yonida.","The bag is next to the window."],
   ["Алише'р: ","Спаси'бо!","Rahmat!","Thank you!"],
   ["Ноди'ра: ","Пожа'луйста!","Marhamat!","You are welcome!"]
  ]
 },
 {
  "t": "Диало'г 2. В магази'не",
  "l": [
   ["Кейт: ","Здра'вствуйте! Скажи'те, пожа'луйста, где банк?","Assalomu alaykum! Ayting-chi, bank qayerda?","Hello! Tell me, please, where is the bank?"],
   ["Продаве'ц: ","Здра'вствуйте! Банк за па'рком.","Assalomu alaykum! Bank park orqasida.","Hello! The bank is behind the park."],
   ["Кейт: ","А апте'ка?","Dorixona-chi?","And the pharmacy?"],
   ["Продаве'ц: ","Апте'ка ря'дом с ба'нком.","Dorixona bank yonida.","The pharmacy is next to the bank."],
   ["Кейт: ","Спаси'бо!","Rahmat!","Thank you!"],
   ["Продаве'ц: ","Пожа'луйста!","Marhamat!","You are welcome!"]
  ]
 },
 {
  "t": "Диало'г 3. Где ты?",
  "l": [
   ["Ахма'д: ","Ноди'ра, где ты?","Nodira, sen qayerdasan?","Nodira, where are you?"],
   ["Ноди'ра: ","Я пе'ред шко'лой. А ты?","Men maktab oldidaman. Sen-chi?","I am in front of the school. And you?"],
   ["Ахма'д: ","Я ря'дом с магази'ном. Подожди' меня'!","Men doʻkon yonidaman. Meni kut!","I am next to the shop. Wait for me!"],
   ["Ноди'ра: ","Хорошо', я жду.","Yaxshi, men kutyapman.","Good, I am waiting."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Где ла'мпа? Где ко'шка?",
  "l": [
   ["Ла'мпа над столо'м. Су'мка под столо'м. Ко'шка под столо'м.","Chiroq stol tepasida. Sumka stol tagida. Mushuk stol tagida.","The lamp is above the table. The bag is under the table. The cat is under the table."],
   ["Пе'ред до'мом маши'на. Под окно'м цветы'. Стол ря'дом с окно'м.","Uy oldida mashina bor. Deraza tagida gullar bor. Stol deraza yonida.","There is a car in front of the house. There are flowers under the window. The table is next to the window."]
  ]
 },
 {
  "t": "Где банк? Где магази'н?",
  "l": [
   ["Банк за па'рком. Магази'н пе'ред шко'лой. Апте'ка ря'дом с ба'нком.","Bank park orqasida. Doʻkon maktab oldida. Dorixona bank yonida.","The bank is behind the park. The shop is in front of the school. The pharmacy is next to the bank."],
   ["Шко'ла ме'жду магази'ном и па'рком. Метро' ря'дом с ба'нком. Кафе' за магази'ном.","Maktab doʻkon bilan park orasida. Metro bank yonida. Kafe doʻkon orqasida.","The school is between the shop and the park. The metro is next to the bank. The cafe is behind the shop."]
  ]
 },
 {
  "t": "Ря'дом со мной. Я жду тебя'.",
  "l": [
   ["Я жду тебя' пе'ред шко'лой. Ахма'д ждёт Ноди'ру пе'ред магази'ном.","Men seni maktab oldida kutyapman. Ahmad Nodirani doʻkon oldida kutyapti.","I am waiting for you in front of the school. Ahmad is waiting for Nodira in front of the shop."],
   ["Алише'р стои'т ря'дом со мной. Ноди'ра стои'т ря'дом с ним. Мы ря'дом с ни'ми.","Alisher yonimda turibdi. Nodira uning yonida turibdi. Biz ularning yonidamiz.","Alisher is standing next to me. Nodira is standing next to him. We are next to them."]
  ]
 }
];
LESSON.text={
 "t": "Чита'ем: «Мой го'род»",
 "s": [
  "Меня' зову'т А'нна. Я шко'льница. Я живу' в Ташке'нте.",
  "Мой дом ря'дом с метро'.",
  "Пе'ред до'мом парк.",
  "За па'рком шко'ла.",
  "Ме'жду шко'лой и ба'нком магази'н.",
  "Ве'чером я гуля'ю в па'рке."
 ],
 "u": [
  "Mening ismim Anna. Men maktab oʻquvchisiman. Men Toshkentda yashayman.",
  "Mening uyim metro yonida.",
  "Uy oldida park bor.",
  "Park orqasida maktab bor.",
  "Maktab bilan bank orasida doʻkon bor.",
  "Kechqurun men parkda sayr qilaman."
 ],
 "e": [
  "My name is Anna. I am a schoolgirl. I live in Tashkent.",
  "My house is next to the metro.",
  "There is a park in front of the house.",
  "There is a school behind the park.",
  "There is a shop between the school and the bank.",
  "In the evening I go for a walk in the park."
 ]
};
LESSON.models=[
 {
  "ru": "Над: Ла'мпа над столо'м. Под: Ко'шка под столо'м.",
  "uz": "Над — tepada: Chiroq stol tepasida. Под — pastda: Mushuk stol tagida.",
  "en": "Над — higher: The lamp is above the table. Под — lower: The cat is under the table."
 },
 {
  "ru": "Пе'ред: Маши'на пе'ред до'мом. За: За па'рком шко'ла.",
  "uz": "Пе'ред — oldida: Mashina uy oldida. За — orqasida: Park orqasida maktab bor.",
  "en": "Пе'ред — in front: The car is in front of the house. За — behind: There is a school behind the park."
 },
 {
  "ru": "Ме'жду: Магази'н ме'жду ба'нком и шко'лой. Ря'дом с: Метро' ря'дом с ба'нком.",
  "uz": "Ме'жду — oʻrtasida: Doʻkon bank bilan maktab orasida. Ря'дом с — yonida: Metro bank yonida.",
  "en": "Ме'жду — in the middle: The shop is between the bank and the school. Ря'дом с — close: The metro is next to the bank."
 }
];

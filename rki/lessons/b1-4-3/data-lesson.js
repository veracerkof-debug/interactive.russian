// Данные урока B1-4.3 «Приставки под-, от-, до-, за-» (модуль B1-4 «Приставочные глаголы движения»): диалоги, ситуации, текст «Дорога на вокзал», образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения (кроме подписей реплик): знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ; тутук ʼ); -mi слитно.
// Граница знаний: слова A1-0 … B1-3.6 и слова этого урока; приставочные глаголы — только готовые пары НСВ — СВ (подходить — подойти, отходить — отойти, доходить — дойти, заходить — зайти; подъезжать — подъехать, отъезжать — отъехать, доезжать — доехать, заезжать — заехать). Правила образования пар не объясняются.
// Предлог задаёт приставку: к + Д. (подойти), от + Р. (отойти), до + Р. (дойти), в/на + В. или к + Д. (зайти).
// Единая формула модуля (дословно в теории): «Приста́вка меня́ет путь: прихо́дишь — ухо́дишь, вхо́дишь — выхо́дишь. Пришёл, ушёл, вошёл, вы́шел.»
// Герои (канон docs/rki-geroi): Нодира 21 и Ахмад 22 (Самарканд; студенты — друзья; учатся в разных вузах), Кейт 24 (Ташкент, учительница английского), Реза 34 (Тегеран → Ташкент, переводчик; фотографирует мосты, любит чай), Алишер 12 (школьник, Самарканд), Мария 23 (Ташкент, студентка). Безымянный: кассир. Бабушка Нодиры (Хадича) — только упоминается.
{const AL=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.dlg=[
 {
  "t": "Диалог 1. На вокзале",
  "l": [
   ["Кейт: ","Здравствуйте! У меня билет в Самарканд. Как мне дойти до перрона?","Assalomu alaykum! Menda Samarqandga chipta bor. Perronga qanday borsam boʻladi?","Hello! I have a ticket to Samarkand. How do I get to the platform?"],
   ["Касси'р: ","Идите прямо, потом налево. Вы дойдёте до перрона за пять минут.","Toʻgʻri yuring, keyin chapga. Besh daqiqada perronga yetib borasiz.","Go straight, then left. You will get to the platform in five minutes."],
   ["Кейт: ","Спасибо! А когда поезд отходит от перрона?","Rahmat! Poyezd perrondan soat nechada joʻnaydi?","Thank you! And when does the train leave the platform?"],
   ["Касси'р: ","В девять часов. У вас есть время.","Soat toʻqqizda. Vaqtingiz bor.","At nine o'clock. You have time."],
   ["Кейт: ","Тогда я зайду в магазин на минуту. Мне нужна вода.","Unda men doʻkonga bir daqiqaga kirib oʻtaman. Menga suv kerak.","Then I will drop into the shop for a minute. I need some water."],
   ["Касси'р: ","Хорошо. Магазин рядом.","Yaxshi. Doʻkon yaqin.","Fine. The shop is close by."]
  ]
 },
 {
  "t": "Диалог 2. По телефону",
  "l": [
   ["Ахма'д: ","Привет, Нодира! Я подошёл к твоему университету. Где ты?","Salom, Nodira! Men sening universitetingga yaqinlashdim. Qayerdasan?","Hi, Nodira! I have walked up to your university. Where are you?"],
   ["Ноди'ра: ","Привет, Ахмад! Я зашла в аптеку на минуту. Я дойду до университета через пять минут.","Salom, Ahmad! Men dorixonaga bir daqiqaga kirib oʻtdim. Besh daqiqadan keyin universitetga yetib boraman.","Hi, Ahmad! I dropped into the pharmacy for a minute. I will get to the university in five minutes."],
   ["Ахма'д: ","Хорошо, я подожду у двери.","Yaxshi, men eshik yonida kutaman.","OK, I will wait at the door."],
   ["Ноди'ра: ","Там много людей?","U yerda odam koʻpmi?","Are there many people there?"],
   ["Ахма'д: ","Да, я отошёл от двери и стою у окна.","Ha, men eshikdan chetga chiqdim va deraza yonida turibman.","Yes, I stepped away from the door and I am standing by the window."],
   ["Ноди'ра: ","Вижу тебя! Я уже иду к тебе.","Seni koʻryapman! Men allaqachon yoningga kelyapman.","I can see you! I am already coming to you."]
  ]
 },
 {
  "t": "Диалог 3. Друзья в городе",
  "l": [
   ["Ре'за: ","Кейт, привет! Что ты делала сегодня?","Keyt, salom! Bugun nima qilding?","Kate, hi! What did you do today?"],
   ["Кейт: ","Привет, Реза! Я долго ходила по городу. Я подошла к памятнику и сфотографировала его.","Salom, Reza! Men shaharda uzoq yurdim. Yodgorlikka yaqinlashdim va uni suratga oldim.","Hi, Reza! I walked around the city for a long time. I walked up to the monument and photographed it."],
   ["Ре'за: ","А я дошёл до моста. Там красиво! Каждый день я подходил к мосту и фотографировал его.","Men esa koʻprikka yetib bordim. U yerda chiroyli! Har kuni koʻprikka yaqinlashardim va uni suratga olardim.","And I got as far as the bridge. It is beautiful there! Every day I walked up to the bridge and photographed it."],
   ["Кейт: ","Как интересно! Завтра я зайду к тебе после работы, хорошо?","Qiziq ekan! Ertaga ishdan keyin senikiga kirib oʻtaman, durustmi?","How interesting! Tomorrow I will drop in on you after work, OK?"],
   ["Ре'за: ","Хорошо, заходи! Я приготовлю чай.","Yaxshi, kirib oʻt! Men choy tayyorlayman.","OK, drop in! I will make tea."]
  ]
 }
];
LESSON.dlg.forEach(d=>d.l.forEach(r=>{r[0]=AL(r[0])}));
}
LESSON.sit=[
 {
  "t": "Пешком: подошёл к, отошёл от, дошёл до",
  "l": [
   ["Ахмад подошёл к окну. Нодира отошла от окна. Кейт дошла до остановки.","Ahmad derazaga yaqinlashdi. Nodira derazadan chetga chiqdi. Keyt bekatgacha yetib bordi.","Ahmad walked up to the window. Nodira stepped away from the window. Kate got as far as the bus stop."],
   ["Реза дошёл до моста. Друзья подошли к кассе. Алишер отошёл от двери.","Reza koʻprikka yetib bordi. Doʻstlar kassaga yaqinlashdi. Alisher eshikdan chetga chiqdi.","Reza got as far as the bridge. The friends walked up to the ticket office. Alisher stepped away from the door."]
  ]
 },
 {
  "t": "На транспорте: подъехал, отъехал, доехал",
  "l": [
   ["Автобус подъехал к остановке. Друг подъехал к гостинице на такси. Поезд отошёл от перрона.","Avtobus bekatga yaqinlashdi. Doʻsti taksida mehmonxonaga yaqinlashdi. Poyezd perrondan joʻnadi.","The bus drove up to the bus stop. A friend drove up to the hotel in a taxi. The train left the platform."],
   ["Ахмад на автобусе доехал до Бухары за три часа. Друг заехал к Ахмаду на машине.","Ahmad avtobusda uch soatda Buxorogacha yetib bordi. Doʻsti mashinada Ahmadning oldiga kirib oʻtdi.","Ahmad got as far as Bukhara by bus in three hours. A friend dropped in on Ahmad by car."]
  ]
 },
 {
  "t": "Зайти: в магазин, к бабушке, на минуту",
  "l": [
   ["Нодира зашла в аптеку. Ахмад зашёл к другу на минуту.","Nodira dorixonaga kirib oʻtdi. Ahmad doʻstining oldiga bir daqiqaga kirib oʻtdi.","Nodira dropped into the pharmacy. Ahmad dropped in on a friend for a minute."],
   ["Мария зашла в магазин за хлебом. Алишер зашёл к бабушке, и она приготовила ему чай.","Mariya non olish uchun doʻkonga kirib oʻtdi. Alisher buvisining oldiga kirdi, u unga choy tayyorladi.","Maria dropped into the shop to get bread. Alisher dropped in on his grandmother, and she made him some tea."]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Дорога на вокзал»",
 "s": [
  "Сегодня Кейт едет на поезде в Самарканд.",
  "До вокзала пять километров, и она едет на автобусе.",
  "Утром Кейт вышла из дома и за пять минут дошла до остановки.",
  "Через десять минут к остановке подъехал автобус.",
  "Кейт доехала до вокзала за полчаса.",
  "Около вокзала она зашла в магазин на минуту и купила воду.",
  "Потом она подошла к кассе и показала билет.",
  "Кассир сказал: «Поезд отходит от перрона в девять часов».",
  "Кейт дошла до перрона и вошла в вагон.",
  "В девять часов поезд отошёл от перрона.",
  "Кейт подошла к окну и посмотрела на город.",
  "«До свидания, Ташкент!» — сказала она."
 ],
 "u": [
  "Bugun Keyt poyezdda Samarqandga ketyapti.",
  "Vokzalgacha besh kilometr, shuning uchun u avtobusda boradi.",
  "Ertalab Keyt uydan chiqdi va besh daqiqada bekatgacha yetib bordi.",
  "Oʻn daqiqadan keyin bekatga avtobus keldi.",
  "Keyt vokzalgacha yarim soatda yetib bordi.",
  "Vokzal yaqinida u doʻkonga bir daqiqaga kirib oʻtdi va suv sotib oldi.",
  "Keyin u kassaga yaqinlashdi va chiptani koʻrsatdi.",
  "Kassir dedi: «Poyezd perrondan soat toʻqqizda joʻnaydi».",
  "Keyt perronga yetib bordi va vagonga kirdi.",
  "Soat toʻqqizda poyezd perrondan joʻnadi.",
  "Keyt derazaga yaqinlashdi va shaharga qaradi.",
  "«Xayr, Toshkent!» — dedi u."
 ],
 "e": [
  "Today Kate is going to Samarkand by train.",
  "It is five kilometres to the station, and she goes by bus.",
  "In the morning Kate left the house and in five minutes got as far as the bus stop.",
  "Ten minutes later a bus drove up to the stop.",
  "Kate reached the station in half an hour.",
  "Near the station she dropped into a shop for a minute and bought some water.",
  "Then she walked up to the ticket office and showed her ticket.",
  "The cashier said: «The train leaves the platform at nine o'clock».",
  "Kate got to the platform and got into the carriage.",
  "At nine o'clock the train left the platform.",
  "Kate walked up to the window and looked at the city.",
  "«Goodbye, Tashkent!» — she said."
 ]
};
LESSON.models=[
 {
  "ru": "Ахмад подошёл к кассе. Он отошёл от окна. Он дошёл до вокзала. Он зашёл в магазин.",
  "uz": "Ahmad kassaga yaqinlashdi. U derazadan chetga chiqdi. U vokzalgacha yetib bordi. U doʻkonga kirib oʻtdi.",
  "en": "Ahmad walked up to the ticket office. He stepped away from the window. He got as far as the station. He dropped into a shop."
 },
 {
  "ru": "Автобус подъехал к остановке и отъехал от остановки. Я доехал до вокзала и заехал к другу.",
  "uz": "Avtobus bekatga yaqinlashdi va bekatdan joʻnadi. Men vokzalgacha yetib bordim va doʻstimning oldiga kirib oʻtdim.",
  "en": "The bus drove up to the stop and drove away from the stop. I reached the station and dropped in on a friend."
 }
];

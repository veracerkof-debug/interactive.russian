// Словарь урока B1-4.3 «Приставки под-, от-, до-, за-» (модуль B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-3: зайти — заходить, пришёл — ушёл, вокзал, касса, окно, мост, магазин, аптека; сигналы; предлоги).
// Новые (11): подходить — подойти, отходить — отойти, доходить — дойти, подъезжать — подъехать, отъезжать — отъехать, доезжать — доехать, заезжать — заехать, памятник, километр, квартал, готовая фраза «вы дойдёте; поезд отходит от перрона». Сверены по data-vocab.js всех уроков A1-0…B1-3.6 и параллельных B1-4.1, 4.2, 4.4.
// Из модуля (ситуация 1, тег «из модуля»): перрон (новое в B1-4.2) — в этом уроке только дан перевод; сам урок его не вводит. Светофор в уроке не используется (новое слово B1-4.1).
// Повторите: зайти — заходить (B1-3.4), пары A2-9, места города, транспорт, сигналы, предлоги к, от, до, в, на, за.
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: путь и ме'сто","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["подходи'ть / подойти'; подошёл, подошла', подошли'","yaqinlashmoq, yaqin kelmoq (Ахма'д подошёл к ка'ссе. — Ahmad kassaga yaqinlashdi)","to walk up to, to approach on foot (Ахма'д подошёл к ка'ссе. — Ahmad walked up to the ticket office)",0,0],
 ["отходи'ть / отойти'; отошёл, отошла', отошли'","chetga chiqmoq, uzoqlashmoq (Он отошёл от окна'. — U derazadan chetga chiqdi)","to step away from, to move away on foot (Он отошёл от окна'. — He stepped away from the window)",0,0],
 ["доходи'ть / дойти'; дошёл, дошла', дошли'","piyoda yetib bormoq (Она' дошла' до вокза'ла. — U vokzalgacha yetib bordi)","to get as far as on foot (Она' дошла' до вокза'ла. — She got as far as the station)",0,0],
 ["подъезжа'ть / подъе'хать","transportda yaqinlashmoq (Авто'бус подъе'хал к остано'вке. — Avtobus bekatga yaqinlashdi)","to drive up to (Авто'бус подъе'хал к остано'вке. — The bus drove up to the stop)",0,0],
 ["отъезжа'ть / отъе'хать","transportda uzoqlashmoq, joʻnamoq (Авто'бус отъе'хал от остано'вки. — Avtobus bekatdan joʻnadi)","to drive away from, to pull away (Авто'бус отъе'хал от остано'вки. — The bus pulled away from the stop)",0,0],
 ["доезжа'ть / дое'хать","transportda yetib bormoq (Мы дое'хали до вокза'ла. — Biz vokzalgacha yetib bordik)","to reach by vehicle (Мы дое'хали до вокза'ла. — We reached the station)",0,0],
 ["заезжа'ть / зае'хать","yoʻlda kirib oʻtmoq (transportda) (Друг зае'хал ко мне. — Doʻstim oldimga kirib oʻtdi)","to drop in by vehicle (Друг зае'хал ко мне. — A friend dropped in on me)",0,0],
 ["перро'н","perron (По'езд стои'т у перро'на. — Poyezd perron yonida turibdi)","a platform (По'езд стои'т у перро'на. — The train is standing at the platform)",0,1],
 ["па'мятник","yodgorlik, haykal (Кейт подошла' к па'мятнику. — Keyt yodgorlikka yaqinlashdi)","a monument (Кейт подошла' к па'мятнику. — Kate walked up to the monument)",0,0],
 ["киломе'тр","kilometr (До вокза'ла пять киломе'тров. — Vokzalgacha besh kilometr)","a kilometre (До вокза'ла пять киломе'тров. — It is five kilometres to the station)",0,0],
 ["кварта'л","kvartal, uylar bloki (Мы дошли' до кварта'ла. — Biz kvartalgacha yetib bordik)","a block of houses (Мы дошли' до кварта'ла. — We got as far as the block)",0,0],
 ["вы дойдёте; по'езд отхо'дит от перро'на","siz yetib borasiz; poyezd perrondan joʻnaydi (Вы дойдёте до перро'на за пять мину'т. — Besh daqiqada perronga yetib borasiz)","you will get as far as; the train leaves the platform (Вы дойдёте до перро'на за пять мину'т. — You will get to the platform in five minutes)",0,0],
 ["заходи'ть / зайти'; зашёл, зашла', зашли'","kirib oʻtmoq (Я зашёл в магази'н. — Men doʻkonga kirib oʻtdim)","to drop in, to stop by (Я зашёл в магази'н. — I dropped into a shop)",0,1],
 ["пришёл — ушёл, вошёл — вы'шел, прие'хал — уе'хал","keldi — ketdi, kirdi — chiqdi, (transportda) keldi — ketdi (Он пришёл. Он ушёл. — U keldi. U ketdi)","came — left, went in — went out, arrived — left by vehicle (Он пришёл. Он ушёл. — He came. He left)",0,1],
 ["идти' — ходи'ть, е'хать — е'здить","bormoq (bir yoʻnalishda), qatnamoq (Я иду'. Я хожу'. — Men ketyapman. Men qatnayman)","to go on foot, to go by vehicle (Я иду'. Я хожу'. — I am going. I go regularly)",0,1],
 ["вокза'л, остано'вка, ка'сса, окно', мост","vokzal, bekat, kassa, deraza, koʻprik (Я стою' у окна'. — Men deraza yonida turibman)","a station, a stop, a ticket office, a window, a bridge (Я стою' у окна'. — I am standing by the window)",0,1],
 ["магази'н, апте'ка, банк, по'чта, гости'ница","doʻkon, dorixona, bank, pochta, mehmonxona (Я зашла' в апте'ку. — Men dorixonaga kirib oʻtdim)","a shop, a pharmacy, a bank, a post office, a hotel (Я зашла' в апте'ку. — I dropped into a pharmacy)",0,1],
 ["на авто'бусе, на такси', пешко'м, по'езд","avtobusda, taksida, piyoda, poyezd (Я е'ду на авто'бусе. — Men avtobusda ketyapman)","by bus, by taxi, on foot, a train (Я е'ду на авто'бусе. — I am going by bus)",0,1],
 ["на мину'ту, за час, наконе'ц, ка'ждый день, ча'сто, обы'чно","bir daqiqaga, bir soatda, nihoyat, har kuni, tez-tez, odatda (Я зайду' на мину'ту. — Men bir daqiqaga kirib oʻtaman)","for a minute, in an hour, at last, every day, often, usually (Я зайду' на мину'ту. — I will drop in for a minute)",0,1],
 ["к, от, до, в, на, за + паде'ж","ga, dan, gacha, da / ga (Я иду' к дру'гу. — Men doʻstimning oldiga ketyapman)","to, from, as far as, in / into (Я иду' к дру'гу. — I am going to a friend)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["подходи'ть / подойти'; подошёл, подошла', подошли'","отходи'ть / отойти'; отошёл, отошла', отошли'","доходи'ть / дойти'; дошёл, дошла', дошли'","подъезжа'ть / подъе'хать","киломе'тр"];

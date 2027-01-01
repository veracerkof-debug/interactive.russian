// Словарь урока B1-4.4 «Приставки пере-, про-, об-, с-» (модуль B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-3: основные глаголы движения A2-9, пришёл / ушёл / вошёл / вышел, предлоги через / по / вокруг, места города, транспорт).
// Новые (11): переходить / перейти, переезжать / переехать, проезжать / проехать, обходить / обойти, объезжать / объехать, сходить / сойти (с транспорта), сходить / съездить (туда и обратно), мимо, переход, озеро, фонтан. Сверены по data-vocab.js и текстам всех уроков A1-0…B1-3.6: ни одного нет (проходить / пройти известны из A1-6.4 и B1-3.4 — «повторите»). «Светофор» и «тротуар» вводятся «новыми» в b1-4-1 (светофор — и в b1-4-3), здесь — «из модуля» с переводом (метка MOD в meta-l0.js).
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: путь по го'роду","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["переходи'ть / перейти': перешёл, перешла', перешли'","koʻchadan oʻtmoq (Ноди'ра перешла' че'рез доро'гу. — Nodira yoʻlni kesib oʻtdi)","to cross on foot (Ноди'ра перешла' че'рез доро'гу. — Nodira crossed the road)",0,0],
 ["переезжа'ть / перее'хать: перее'хал, перее'хала","transportda oʻtmoq (Авто'бус перее'хал че'рез мост. — Avtobus koʻprikdan oʻtdi)","to cross by vehicle (Авто'бус перее'хал че'рез мост. — The bus crossed the bridge)",0,0],
 ["проезжа'ть / прое'хать: прое'хал, прое'хала","transportda yonidan oʻtmoq (Авто'бус прое'хал ми'мо вокза'ла. — Avtobus bekatdan oʻtib ketdi)","to drive past (Авто'бус прое'хал ми'мо вокза'ла. — The bus drove past the station)",0,0],
 ["обходи'ть / обойти': обошёл, обошла', обошли'","piyoda aylanib oʻtmoq (Мы обошли' вокру'г о'зера. — Biz koʻlni aylanib oʻtdik)","to walk around (Мы обошли' вокру'г о'зера. — We walked around the lake)",0,0],
 ["объезжа'ть / объе'хать: объе'хал, объе'хала","transportda aylanib oʻtmoq (Води'тель объе'хал вокру'г пло'щади. — Haydovchi maydonni aylanib oʻtdi)","to drive around (Води'тель объе'хал вокру'г пло'щади. — The driver drove around the square)",0,0],
 ["сходи'ть / сойти': сошёл, сошла', сошли'","transportdan tushmoq (Ре'за сошёл с авто'буса. — Reza avtobusdan tushdi)","to get off (Ре'за сошёл с авто'буса. — Reza got off the bus)",0,0],
 ["сходи'ть, съе'здить: сходи'л, съе'здил","borib kelmoq, bir marta (Алише'р сходи'л в магази'н. — Alisher doʻkonga borib keldi)","to go and come back, once (Алише'р сходи'л в магази'н. — Alisher went to the shop and came back)",0,0],
 ["ми'мо","yonidan (Она' прошла' ми'мо шко'лы. — U maktabning yonidan oʻtdi)","past, by (Она' прошла' ми'мо шко'лы. — She walked past the school)",0,0],
 ["перехо'д","oʻtish joyi (Здесь перехо'д. — Bu yerda oʻtish joyi)","a crossing (Здесь перехо'д. — Here is a crossing)",0,0],
 ["светофо'р","svetofor (Там есть светофо'р. — U yerda svetofor bor)","traffic lights (Там есть светофо'р. — There are traffic lights there)",0,1],
 ["о'зеро","koʻl (В па'рке есть о'зеро. — Bogʻda koʻl bor)","a lake (В па'рке есть о'зеро. — There is a lake in the park)",0,0],
 ["фонта'н","favvora (Ря'дом фонта'н. — Yonida favvora bor)","a fountain (Ря'дом фонта'н. — There is a fountain nearby)",0,0],
 ["тротуа'р","trotuar (Ахма'д идёт по тротуа'ру. — Ahmad trotuar boʻylab ketyapti)","a pavement (Ахма'д идёт по тротуа'ру. — Ahmad is walking along the pavement)",0,1],
 ["проходи'ть / пройти': прошёл, прошла', прошли'","oʻtmoq, yurib oʻtmoq (Мы прошли' по па'рку. — Biz bogʻ boʻylab oʻtdik)","to pass, to walk through (Мы прошли' по па'рку. — We walked through the park)",0,1],
 ["идти' — ходи'ть, е'хать — е'здить","bormoq — qatnamoq (Я шёл. Я ходи'л. — Men ketyapman edim. Men qatnardim)","to go — to go regularly (Я шёл. Я ходи'л. — I was going. I used to go)",0,1],
 ["пришёл, ушёл, вошёл, вы'шел","keldi, ketdi, kirdi, chiqdi (Он пришёл. Он вы'шел. — U keldi. U chiqdi)","came, left, went in, went out (Он пришёл. Он вы'шел. — He came. He went out)",0,1],
 ["че'рез, вокру'г, по, с","orqali, atrofida, boʻylab, dan (Мы шли по па'рку. — Biz bogʻ boʻylab ketdik)","across, around, along, from (Мы шли по па'рку. — We walked along the park)",0,1],
 ["у'лица, доро'га, мост, пло'щадь","koʻcha, yoʻl, koʻprik, maydon (Мост большо'й. — Koʻprik katta)","a street, a road, a bridge, a square (Мост большо'й. — The bridge is big)",0,1],
 ["парк, река', вокза'л, остано'вка","bogʻ, daryo, vokzal, bekat (Река' в па'рке. — Daryo bogʻda)","a park, a river, a station, a stop (Река' в па'рке. — The river is in the park)",0,1],
 ["магази'н, апте'ка, по'чта, ры'нок","doʻkon, dorixona, pochta, bozor (Я иду' в апте'ку. — Men dorixonaga ketyapman)","a shop, a pharmacy, a post office, a market (Я иду' в апте'ку. — I am going to the pharmacy)",0,1],
 ["авто'бус, трамва'й, по'езд","avtobus, tramvay, poyezd (Я е'ду на авто'бусе. — Men avtobusda ketyapman)","a bus, a tram, a train (Я е'ду на авто'бусе. — I am going by bus)",0,1],
 ["пешко'м, обра'тно, туда' и обра'тно","piyoda, orqaga, borib-kelish (Я иду' пешко'м. — Men piyoda ketyapman)","on foot, back, there and back (Я иду' пешко'м. — I am going on foot)",0,1],
 ["Бухара', Ташке'нт, Самарка'нд","Buxoro, Toshkent, Samarqand (Я е'ду в Бухару'. — Men Buxoroga ketyapman)","Bukhara, Tashkent, Samarkand (Я е'ду в Бухару'. — I am going to Bukhara)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["переходи'ть / перейти': перешёл, перешла', перешли'","обходи'ть / обойти': обошёл, обошла', обошли'","сходи'ть / сойти': сошёл, сошла', сошли'","ми'мо","сходи'ть, съе'здить: сходи'л, съе'здил"];

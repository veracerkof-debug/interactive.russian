LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-9.2 «Пойду, поеду; пошёл, поехал» (модуль A2-9 «Идти и ехать», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: пойду, поеду» (новые), 1 — «Повторите» (слова из прежних уроков: идти, ехать, ходить, ездить, ходил, ездил, места и транспорт).
// Новые (11; «отправился» и «в одну сторону» — повтор из A2-9.1): пойти (пойду), пойдёшь и пойдёт, пойдём и пойдёте и пойдут, поехать (поеду), поедешь и поедет, поедем и поедете и поедут, пошёл и пошла и пошли, поехал и поехала и поехали, «Пойдём! Поедем!», отправился (отправилась), в одну сторону, Бухара (в Бухару), в пути. Новые формы глаголов считаются новыми (пойти, поехать — совершенный вид, «что сделать?»).
// Повторите (16): идти, ехать, ходить (хожу), ездить (езжу), ходил и ходила, ездил и ездила, в кино, музей, вокзал, поезд, пешком, билет, давай и давайте, к врачу и к другу, уже, вчера и завтра.
// Правило образования исчерпывающе не даётся: формы пойти и поехать — готовыми таблицами. Единая формула модуля (дословно в теории): «Иду, еду — сейчас, в одну сторону. Хожу, езжу — всегда, туда и обратно. Пошёл, поехал — отправился.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: пойду', пое'ду","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["пойти': пойду'","piyoda bormoq, yoʻlga chiqmoq: boraman (За'втра я пойду' в кино'. — Ertaga kinoga boraman)","to go on foot, to set off: I will go (За'втра я пойду' в кино'. — Tomorrow I will go to the cinema)",0,0],
 ["пойдёшь, пойдёт","piyoda borasan, piyoda boradi (Ноди'ра пойдёт в парк. — Nodira parkka boradi)","on foot: you will go, he or she will go (Ноди'ра пойдёт в парк. — Nodira will go to the park)",0,0],
 ["пойдём, пойдёте, пойду'т","piyoda boramiz, borasiz, boradilar (Мы пойдём в музе'й. — Biz muzeyga boramiz)","on foot: we will go, you will go, they will go (Мы пойдём в музе'й. — We will go to the museum)",0,0],
 ["пое'хать: пое'ду","transportda bormoq: boraman (За'втра я пое'ду в Бухару'. — Ertaga Buxoroga boraman)","to go by transport, to set off: I will go (За'втра я пое'ду в Бухару'. — Tomorrow I will go to Bukhara)",0,0],
 ["пое'дешь, пое'дет","transportda borasan, boradi (Ахма'д пое'дет в Бухару'. — Ahmad Buxoroga boradi)","by transport: you will go, he or she will go (Ахма'д пое'дет в Бухару'. — Ahmad will go to Bukhara)",0,0],
 ["пое'дем, пое'дете, пое'дут","transportda boramiz, borasiz, boradilar (Мы пое'дем на по'езде. — Biz poyezdda boramiz)","by transport: we will go, you will go, they will go (Мы пое'дем на по'езде. — We will go by train)",0,0],
 ["пошёл, пошла', пошли'","piyoda ketdi, yoʻlga chiqdi (Алише'р пошёл в шко'лу. — Alisher maktabga ketdi)","he, she, they set off on foot (Алише'р пошёл в шко'лу. — Alisher went to school)",0,0],
 ["пое'хал, пое'хала, пое'хали","transportda ketdi (Ахма'д пое'хал в Бухару'. — Ahmad Buxoroga ketdi)","he, she, they set off by transport (Ахма'д пое'хал в Бухару'. — Ahmad went to Bukhara)",0,0],
 ["Пойдём! Пое'дем!","Qani, boraylik! (Пойдём в парк! — Qani, parkka boraylik!)","Let us go! (Пойдём в парк! — Let us go to the park!)",0,0],
 ["отпра'вился, отпра'вилась","yoʻlga chiqdi (Ахма'д отпра'вился в Бухару'. — Ahmad Buxoroga yoʻlga chiqdi)","he set off, she set off (Ахма'д отпра'вился в Бухару'. — Ahmad set off for Bukhara)",0,1],
 ["в одну' сто'рону","bir tomonga (Биле'т в одну' сто'рону. — Bir tomonga chipta)","one way (Биле'т в одну' сто'рону. — A one-way ticket)",0,1],
 ["Бухара' / в Бухару'","Buxoro / Buxoroga (Ахма'д е'дет в Бухару'. — Ahmad Buxoroga ketyapti)","Bukhara / to Bukhara (Ахма'д е'дет в Бухару'. — Ahmad is going to Bukhara)",0,0],
 ["в пути'","yoʻlda (Ахма'д в пути'. — Ahmad yoʻlda)","on the way (Ахма'д в пути'. — Ahmad is on the way)",0,0],
 ["идти': иду', идёшь","piyoda bormoq: boraman, borasan (Я иду' в парк. — Men parkka ketyapman)","to go on foot: I am going, you are going (Я иду' в парк. — I am going to the park)",0,1],
 ["е'хать: е'ду, е'дешь","transportda bormoq: boraman, borasan (Я е'ду на метро'. — Men metroda ketyapman)","to go by transport: I am going, you are going (Я е'ду на метро'. — I am going by metro)",0,1],
 ["ходи'ть: хожу'","muntazam piyoda bormoq: boraman (Я хожу' в шко'лу. — Men maktabga qatnayman)","to go regularly on foot: I go (Я хожу' в шко'лу. — I go to school)",0,1],
 ["е'здить: е'зжу","muntazam transportda bormoq: boraman (Я е'зжу на авто'бусе. — Men avtobusda qatnayman)","to go regularly by transport: I go (Я е'зжу на авто'бусе. — I go by bus)",0,1],
 ["ходи'л, ходи'ла","borib keldi (Вчера' Алише'р ходи'л в кино'. — Kecha Alisher kinoga borib keldi)","he went and came back, she went and came back (Вчера' Алише'р ходи'л в кино'. — Yesterday Alisher went to the cinema and came back)",0,1],
 ["е'здил, е'здила","transportda borib keldi (Вчера' Ахма'д е'здил в Бухару'. — Kecha Ahmad Buxoroga borib keldi)","he went and came back, she went and came back, by transport (Вчера' Ахма'д е'здил в Бухару'. — Yesterday Ahmad went to Bukhara and came back)",0,1],
 ["кино' / в кино'","kino / kinoga (Мы идём в кино'. — Biz kinoga ketyapmiz)","a cinema / to the cinema (Мы идём в кино'. — We are going to the cinema)",0,1],
 ["музе'й / в музе'й","muzey / muzeyga (Мы идём в музе'й. — Biz muzeyga ketyapmiz)","a museum / to the museum (Мы идём в музе'й. — We are going to the museum)",0,1],
 ["вокза'л / на вокза'л","vokzal / vokzalga (Кейт е'дет на вокза'л. — Keyt vokzalga ketyapti)","a station / to the station (Кейт е'дет на вокза'л. — Kate is going to the station)",0,1],
 ["по'езд / на по'езде","poyezd / poyezdda (Мы е'дем на по'езде. — Biz poyezdda ketyapmiz)","a train / by train (Мы е'дем на по'езде. — We are going by train)",0,1],
 ["пешко'м","piyoda (Я иду' пешко'м. — Men piyoda ketyapman)","on foot (Я иду' пешко'м. — I am going on foot)",0,1],
 ["биле'т","chipta (Кейт купи'ла биле'т. — Keyt chipta sotib oldi)","a ticket (Кейт купи'ла биле'т. — Kate bought a ticket)",0,1],
 ["дава'й, дава'йте","qani, … (Дава'й пойдём! — Qani, boraylik!)","let us … (Дава'й пойдём! — Let us go!)",0,1],
 ["к врачу', к дру'гу","shifokorga, doʻstga (Я иду' к врачу'. — Men shifokorga ketyapman)","to the doctor, to a friend (Я иду' к врачу'. — I am going to the doctor)",0,1],
 ["уже'","allaqachon (Он уже' до'ма. — U allaqachon uyda)","already (Он уже' до'ма. — He is already at home)",0,1],
 ["вчера', за'втра","kecha, ertaga (Вчера' я была' до'ма. — Kecha men uyda edim)","yesterday, tomorrow (Вчера' я была' до'ма. — Yesterday I was at home)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["пойти': пойду'","пое'хать: пое'ду","пошёл, пошла', пошли'","пое'хал, пое'хала, пое'хали","Пойдём! Пое'дем!"];

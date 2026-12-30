LESSON.vocab=LESSON.vocab||{};
// Словарь урока A2-8.3 «Что где стоит, лежит, висит?» (модуль A2-8 «Где и как?», ступень Л2): [русское слово (' — ударение), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: стоит, лежит, висит» (новые), 1 — «Повторите» (слова из прежних уроков, в том числе «на столе», «на диване» из A1-8…A1-9).
// Новые (13): стоять (стоит, стоят), лежать (лежит, лежат), висеть (висит, висят), ставить (ставлю, ставит), класть (кладу, кладёт), вешать (вешаю, вешает), поставь(те), положи(те), повесь(те) — готовые формы просьбы (A2-5: просьба один раз — СВ), ваза (в вазе, в вазу), в углу (угол), на полу (пол), в шкафу (шкаф) — готовые формы с -у: ударение на окончании. «Положу», «поставлю» не вводятся.
// Повторите (12): где? куда? (A1-8), стол, диван, полка, сумка, стена, кровать, комната, картина, лампа, ключи, журнал — слова и формы «на столе / в сумке / на кровати» из A1-8…A2-7.
// Правило образования исчерпывающе не даётся: образцы и таблица готовых слов. Единая формула модуля (дословно в теории): «О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.»
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301.
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: стои'т, лежи'т, виси'т","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["стоя'ть: стои'т, стоя'т","turmoq: turadi, turishadi — tik turmoq (Ва'за стои'т на столе'. — Vaza stolda turibdi)","to stand: stands, stand (Ва'за стои'т на столе'. — The vase stands on the table)",0,0],
 ["лежа'ть: лежи'т, лежа'т","yotmoq: yotadi, yotishadi (Кни'га лежи'т на столе'. — Kitob stolda yotibdi)","to lie: lies, lie (Кни'га лежи'т на столе'. — The book lies on the table)",0,0],
 ["висе'ть: виси'т, вися'т","osilib turmoq: osilib turadi, osilib turishadi (Карти'на виси'т на стене'. — Rasm devorda osilib turibdi)","to hang: hangs, hang (Карти'на виси'т на стене'. — The picture hangs on the wall)",0,0],
 ["ста'вить: ста'влю, ста'вит","qoʻymoq, tik qoʻymoq: qoʻyaman, qoʻyadi (Я ста'влю ва'зу на стол. — Men vazani stolga qoʻyaman)","to put, to stand something: I put, he puts (Я ста'влю ва'зу на стол. — I put the vase on the table)",0,0],
 ["класть: кладу', кладёт","qoʻymoq, yotqizib qoʻymoq: qoʻyaman, qoʻyadi (Я кладу' кни'гу на стол. — Men kitobni stolga qoʻyaman)","to put, to lay: I put, he puts (Я кладу' кни'гу на стол. — I put the book on the table)",0,0],
 ["ве'шать: ве'шаю, ве'шает","osmoq: osaman, osadi (Я ве'шаю ку'ртку в шкаф. — Men kurtkani shkafga osaman)","to hang up: I hang up, he hangs up (Я ве'шаю ку'ртку в шкаф. — I hang the jacket in the wardrobe)",0,0],
 ["поста'вь, поста'вьте","qoʻy, qoʻying — tik qoʻyish (Поста'вь ва'зу на стол. — Vazani stolga qoʻy)","put it, stand it up (Поста'вь ва'зу на стол. — Put the vase on the table)",0,0],
 ["положи', положи'те","qoʻy, qoʻying — yotqizib qoʻyish (Положи' кни'гу на стол. — Kitobni stolga qoʻy)","put it, lay it down (Положи' кни'гу на стол. — Put the book on the table)",0,0],
 ["пове'сь, пове'сьте","osib qoʻy, osing (Пове'сь ку'ртку в шкаф. — Kurtkani shkafga osib qoʻy)","hang it up (Пове'сь ку'ртку в шкаф. — Hang the jacket in the wardrobe)",0,0],
 ["ва'за / в ва'зе","vaza / vazada (Цветы' стоя'т в ва'зе. — Gullar vazada turibdi)","a vase / in a vase (Цветы' стоя'т в ва'зе. — The flowers stand in a vase)",0,0],
 ["у'гол: в углу'","burchak: burchakda (Ла'мпа стои'т в углу'. — Lampa burchakda turibdi)","a corner: in the corner (Ла'мпа стои'т в углу'. — The lamp stands in the corner)",0,0],
 ["пол: на полу'","pol: polda (Мяч лежи'т на полу'. — Toʻp polda yotibdi)","a floor: on the floor (Мяч лежи'т на полу'. — The ball lies on the floor)",0,0],
 ["шкаф: в шкафу'","shkaf: shkafda (Ку'ртка виси'т в шкафу'. — Kurtka shkafda osilib turibdi)","a wardrobe: in the wardrobe (Ку'ртка виси'т в шкафу'. — The jacket hangs in the wardrobe)",0,0],
 ["где? куда'?","qayerda? qayerga? (Куда' поста'вить ва'зу? — Vazani qayerga qoʻyay?)","where? where to? (Куда' поста'вить ва'зу? — Where shall I put the vase?)",0,1],
 ["стол / на столе'","stol / stolda (Ва'за стои'т на столе'. — Vaza stolda turibdi)","a table / on the table (Ва'за стои'т на столе'. — The vase stands on the table)",0,1],
 ["дива'н / на дива'не","divan / divanda (Телефо'н лежи'т на дива'не. — Telefon divanda yotibdi)","a sofa / on the sofa (Телефо'н лежи'т на дива'не. — The phone lies on the sofa)",0,1],
 ["по'лка / на по'лке","tokcha / tokchada (Журна'л лежи'т на по'лке. — Jurnal tokchada yotibdi)","a shelf / on the shelf (Журна'л лежи'т на по'лке. — The magazine lies on the shelf)",0,1],
 ["су'мка / в су'мке","sumka / sumkada (Ключи' лежа'т в су'мке. — Kalitlar sumkada yotibdi)","a bag / in the bag (Ключи' лежа'т в су'мке. — The keys lie in the bag)",0,1],
 ["стена' / на стене'","devor / devorda (Часы' вися'т на стене'. — Soat devorda osilib turibdi)","a wall / on the wall (Часы' вися'т на стене'. — The clock hangs on the wall)",0,1],
 ["крова'ть / на крова'ти","karavot / karavotda (Мяч лежи'т на крова'ти. — Toʻp karavotda yotibdi)","a bed / on the bed (Мяч лежи'т на крова'ти. — The ball lies on the bed)",0,1],
 ["ко'мната / в ко'мнате","xona / xonada (Я в ко'мнате. — Men xonadaman)","a room / in the room (Я в ко'мнате. — I am in the room)",0,1],
 ["карти'на","rasm, surat (Карти'на виси'т на стене'. — Rasm devorda osilib turibdi)","a picture (Карти'на виси'т на стене'. — The picture hangs on the wall)",0,1],
 ["ла'мпа","lampa, chiroq (Ла'мпа стои'т в углу'. — Lampa burchakda turibdi)","a lamp (Ла'мпа стои'т в углу'. — The lamp stands in the corner)",0,1],
 ["ключи'","kalitlar (Ключи' лежа'т на столе'. — Kalitlar stolda yotibdi)","keys (Ключи' лежа'т на столе'. — The keys lie on the table)",0,1],
 ["журна'л","jurnal (Журна'л лежи'т на по'лке. — Jurnal tokchada yotibdi)","a magazine (Журна'л лежи'т на по'лке. — The magazine lies on the shelf)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["стоя'ть: стои'т, стоя'т","лежа'ть: лежи'т, лежа'т","висе'ть: виси'т, вися'т","ста'вить: ста'влю, ста'вит","класть: кладу', кладёт","ве'шать: ве'шаю, ве'шает"];

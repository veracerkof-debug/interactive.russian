// Словарь урока B1-2.1 «Где? Куда? Откуда?» (модуль B1-2 «Предлоги и значения падежей», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-1: предлоги, слова-места, города и страны, люди).
// Новые (12): командировка, конференция, центр, деревня, факультет, лаборатория, регистратура, перекрёсток, автовокзал, приём, пляж, возвращаться. Слова сверены по data-vocab.js всех уроков A1-0…B1-1.5: ни в одном нет.
// Повторите: вопросы «где? куда? откуда?», предлоги в, на, из, с, у, к, от; слова-места на «в» и на «на»; города и страны; дома и домой; люди (у кого, к кому, от кого).
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: места' и доро'га","Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["командиро'вка","xizmat safari (Па'па в командиро'вке. — Dadam xizmat safarida)","a business trip (Па'па в командиро'вке. — Dad is on a business trip)",0,0],
 ["конфере'нция","konferensiya (Конфере'нция в Бухаре'. — Konferensiya Buxoroda)","a conference (Конфере'нция в Бухаре'. — The conference is in Bukhara)",0,0],
 ["центр","markaz (Музе'й в це'нтре го'рода. — Muzey shahar markazida)","a centre (Музе'й в це'нтре го'рода. — The museum is in the city centre)",0,0],
 ["дере'вня","qishloq (Мы е'дем в дере'вню. — Biz qishloqqa ketyapmiz)","a village (Мы е'дем в дере'вню. — We are going to a village)",0,0],
 ["факульте'т","fakultet (Ноди'ра на факульте'те. — Nodira fakultetda)","a faculty (Ноди'ра на факульте'те. — Nodira is at the faculty)",0,0],
 ["лаборато'рия","laboratoriya (Ахма'д в лаборато'рии. — Ahmad laboratoriyada)","a laboratory (Ахма'д в лаборато'рии. — Ahmad is in the laboratory)",0,0],
 ["регистрату'ра","registratura (Я иду' в регистрату'ру. — Men registraturaga ketyapman)","a registration desk (Я иду' в регистрату'ру. — I am going to the registration desk)",0,0],
 ["перекрёсток","chorraha (Остано'вка на перекрёстке. — Bekat chorrahada)","a crossroads (Остано'вка на перекрёстке. — The stop is at the crossroads)",0,0],
 ["автовокза'л","avtovokzal (Авто'бус на автовокза'ле. — Avtobus avtovokzalda)","a bus station (Авто'бус на автовокза'ле. — The bus is at the bus station)",0,0],
 ["приём","qabul, shifokor qabuli (Я на приёме у врача'. — Men shifokor qabulidaman)","a medical appointment (Я на приёме у врача'. — I am at a doctor's appointment)",0,0],
 ["пляж","plyaj (Мы на пля'же. — Biz plyajdamiz)","a beach (Мы на пля'же. — We are at the beach)",0,0],
 ["возвраща'ться / возвраща'юсь, возвраща'ется, возвраща'ются","qaytmoq (Я возвраща'юсь домо'й. — Men uyga qaytyapman)","to come back, to return (Я возвраща'юсь домо'й. — I am coming back home)",0,0],
 ["где? куда'? отку'да?","qayerda? qayerga? qayerdan?","where? where to? where from?",0,1],
 ["в, на — где? куда'?; из, с — отку'да?","«в, на» — qayerda, qayerga; «из, с» — qayerdan","«в, на» — where, where to; «из, с» — where from",0,1],
 ["у, к, от — у врача', к врачу', от врача'","«у, к, от» — odam oldida, odamning oldiga, odamdan","«у, к, от» — at a person's, to a person, from a person",0,1],
 ["шко'ла, университе'т, банк, магази'н, больни'ца, о'фис","maktab, universitet, bank, doʻkon, kasalxona, ofis (Я в шко'ле. — Men maktabdaman)","a school, a university, a bank, a shop, a hospital, an office (Я в шко'ле. — I am at school)",0,1],
 ["рабо'та, по'чта, вокза'л, ры'нок, у'лица, пло'щадь","ish, pochta, vokzal, bozor, koʻcha, maydon (Я на рабо'те. — Men ishdaman)","work, a post office, a station, a market, a street, a square (Я на рабо'те. — I am at work)",0,1],
 ["уро'к, конце'рт, собра'ние, остано'вка, ле'кция","dars, konsert, yigʻilish, bekat, leksiya (Я на уро'ке. — Men darsdaman)","a lesson, a concert, a meeting, a stop, a lecture (Я на уро'ке. — I am at a lesson)",0,1],
 ["Ташке'нт, Самарка'нд, Бухара', Москва', Росси'я, Узбекиста'н","Toshkent, Samarqand, Buxoro, Moskva, Rossiya, Oʻzbekiston (Я в Ташке'нте. — Men Toshkentdaman)","Tashkent, Samarkand, Bukhara, Moscow, Russia, Uzbekistan (Я в Ташке'нте. — I am in Tashkent)",0,1],
 ["до'ма, домо'й, из до'ма","uyda, uyga, uydan (Я до'ма. — Men uydaman)","at home, home, from home (Я до'ма. — I am at home)",0,1],
 ["врач, друг, подру'га, ма'ма, ба'бушка, колле'га","shifokor, doʻst, dugona, ona, buvi, hamkasb (Я у врача'. — Men shifokorning oldidaman)","a doctor, a friend, a friend, a mother, a grandmother, a colleague (Я у врача'. — I am at the doctor's)",0,1],
 ["идти', е'хать, приходи'ть, приезжа'ть","bormoq (piyoda), bormoq (transportda), kelmoq (piyoda), kelmoq (transportda) (Я иду' домо'й. — Men uyga ketyapman)","to go on foot, to go by transport, to come on foot, to come by transport (Я иду' домо'й. — I am going home)",0,1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["командиро'вка","конфере'нция","факульте'т","приём","возвраща'ться / возвраща'юсь, возвраща'ется, возвраща'ются"];

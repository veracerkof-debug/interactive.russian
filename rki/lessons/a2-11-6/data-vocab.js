// Словарь урока A2-11.6 «Хотел бы, если бы» (итог модуля A2-11 «Потому что, чтобы, если», ступень Л2): [русское слово (знак ударения — апостроф после гласной), uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока: просьба и мечта» (новые), 1 — «Повторите» (слова A1–A2-10), 2 — «Итог модуля» (готовые модели из уроков 11.1–11.5, только для итоговой таблицы и комплексного упражнения).
// Новые (11): хотел бы / хотела бы / хотели бы, мог бы / могла бы / могли бы, не могли бы вы…?, если бы, пошёл бы / пошла бы / пошли бы, поехал бы / поехала бы / поехали бы, принести (принесите), столик, счёт, конечно, горы.
// Повторите (A1–A2-10): заказать, кофе, чай, меню; время, деньги, каникулы, отпуск; театр, билет, парк; мечтать; идти, пойти, поехать; помочь, позвонить; хотеть; пожалуйста, спасибо; летом, завтра, вместе; было / были.
// Итог модуля (готовые модели из 11.1–11.5, без объяснения правил): потому что, поэтому; чтобы + глагол; если, когда; что и ли; который.
// Вложенных скобок нет (движок обрезает перевод по первой «)»). Знак ударения в русских примерах — апостроф после гласной, при показе — U+0301. Единая формула модуля (дословно в теории): «Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.»
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: про'сьба и мечта'","Повтори'те","Ито'г мо'дуля: гото'вые моде'ли"].map(AV);
LESSON.vocab.words=[
 ["хоте'л бы / хоте'ла бы / хоте'ли бы","xohlardim, xohlardik, bormoqchi edim (Я хоте'л бы заказа'ть ко'фе. — Men qahva buyurtma qilmoqchi edim)","I would like (Я хоте'л бы заказа'ть ко'фе. — I would like to order coffee)",0,0],
 ["мог бы / могла' бы / могли' бы","qila olardim (Е'сли бы я мог, я бы пошёл. — Agar imkonim boʻlsa, borardim)","could, would be able (Е'сли бы я мог, я бы пошёл. — If I could, I would go)",0,0],
 ["не могли' бы вы…?","… olmaysizmi? muloyim iltimos (Не могли' бы вы помо'чь? — Yordam bera olmaysizmi?)","could you…? a polite request (Не могли' бы вы помо'чь? — Could you help?)",0,0],
 ["е'сли бы","agar … boʻlsa (Е'сли бы у меня' бы'ло вре'мя… — Agar vaqtim boʻlsa…)","if, would (Е'сли бы у меня' бы'ло вре'мя… — If I had time…)",0,0],
 ["пошёл бы / пошла' бы / пошли' бы","borardim (Я бы пошёл в парк. — Men bogʻga borardim)","would go on foot (Я бы пошёл в парк. — I would go to the park)",0,0],
 ["пое'хал бы / пое'хала бы / пое'хали бы","ketardim, borardik (Мы бы пое'хали в го'ры. — Biz togʻga borardik)","would go by transport (Мы бы пое'хали в го'ры. — We would go to the mountains)",0,0],
 ["принести': принеси'те","olib kelmoq: olib keling (Принеси'те, пожа'луйста, воды'. — Suv olib keling, marhamat)","to bring: bring (Принеси'те, пожа'луйста, воды'. — Please bring some water)",0,0],
 ["сто'лик","stol, kafedagi stol (Я хоте'л бы заказа'ть сто'лик. — Men stol buyurtma qilmoqchi edim)","a table in a cafe (Я хоте'л бы заказа'ть сто'лик. — I would like to book a table)",0,0],
 ["счёт","hisob, chek (Счёт, пожа'луйста. — Hisobni, marhamat)","the bill (Счёт, пожа'луйста. — The bill, please)",0,0],
 ["коне'чно","albatta (Мо'жно? — Коне'чно. — Mumkinmi? — Albatta)","of course (Мо'жно? — Коне'чно. — May I? — Of course)",0,0],
 ["го'ры","togʻlar (Ахма'д мечта'ет пое'хать в го'ры. — Ahmad togʻga borishni orzu qiladi)","mountains (Ахма'д мечта'ет пое'хать в го'ры. — Ahmad dreams of going to the mountains)",0,0],
 ["заказа'ть, ко'фе, чай, меню'","buyurtma qilmoq, qahva, choy, menyu (Ре'за хо'чет заказа'ть чай. — Reza choy buyurtma qilmoqchi)","to order, coffee, tea, the menu (Ре'за хо'чет заказа'ть чай. — Reza wants to order tea)",0,1],
 ["вре'мя, де'ньги, кани'кулы, о'тпуск","vaqt, pul, maktab taʼtili, ishdan taʼtil (У меня' нет вре'мени. — Mening vaqtim yoʻq)","time, money, school holidays, holiday from work (У меня' нет вре'мени. — I have no time)",0,1],
 ["теа'тр, биле'т, парк","teatr, chipta, bogʻ (Мы идём в теа'тр. — Biz teatrga ketyapmiz)","a theatre, a ticket, a park (Мы идём в теа'тр. — We are going to the theatre)",0,1],
 ["мечта'ть: мечта'ю, мечта'ет","orzu qilmoq (Ахма'д мечта'ет пое'хать в го'ры. — Ahmad togʻga borishni orzu qiladi)","to dream (Ахма'д мечта'ет пое'хать в го'ры. — Ahmad dreams of going to the mountains)",0,1],
 ["идти', пойти', пое'хать","bormoq, ketmoq (Мы пойдём в парк. — Biz bogʻga boramiz)","to go on foot, to set off, to go by transport (Мы пойдём в парк. — We will go to the park)",0,1],
 ["помо'чь, позвони'ть","yordam bermoq, qoʻngʻiroq qilmoq (Я хоте'л бы помо'чь. — Men yordam bergim keladi)","to help, to call (Я хоте'л бы помо'чь. — I would like to help)",0,1],
 ["хочу', хо'чет, хоти'м","xohlayman, xohlaydi, xohlaymiz (Я хочу' ко'фе. — Men qahva xohlayman)","I want, he or she wants, we want (Я хочу' ко'фе. — I want coffee)",0,1],
 ["пожа'луйста, спаси'бо","marhamat, rahmat (Воды', пожа'луйста. — Suv, marhamat)","please, thank you (Воды', пожа'луйста. — Water, please)",0,1],
 ["ле'том, за'втра, вме'сте","yozda, ertaga, birga (Ле'том мы пое'дем вме'сте. — Yozda birga boramiz)","in the summer, tomorrow, together (Ле'том мы пое'дем вме'сте. — In the summer we will go together)",0,1],
 ["потому' что, поэ'тому","chunki, shuning uchun (Я до'ма, потому' что идёт дождь. — Men uydaman, chunki yomgʻir yogʻyapti)","because, so (Я до'ма, потому' что идёт дождь. — I am at home because it is raining)",0,2],
 ["что'бы + глаго'л","uchun (Я учу' ру'сский, что'бы рабо'тать. — Ishlash uchun rus tilini oʻrganaman)","in order to (Я учу' ру'сский, что'бы рабо'тать. — I learn Russian in order to work)",0,2],
 ["е'сли, когда'","agar, qachon (Е'сли бу'дет дождь, мы бу'дем до'ма. — Agar yomgʻir yogʻsa, uyda boʻlamiz)","if, when (Е'сли бу'дет дождь, мы бу'дем до'ма. — If it rains, we will be at home)",0,2],
 ["что и ли","ki; … mi (Я зна'ю, что ты до'ма. — Sening uyda ekaningni bilaman)","that; whether (Я зна'ю, что ты до'ма. — I know that you are at home)",0,2],
 ["кото'рый, кото'рая","qaysi, qanday (Э'то друг, кото'рый живёт в Ташке'нте. — Bu Toshkentda yashaydigan doʻst)","who, which (Э'то друг, кото'рый живёт в Ташке'нте. — This is a friend who lives in Tashkent)",0,2]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["хоте'л бы / хоте'ла бы / хоте'ли бы","мог бы / могла' бы / могли' бы","не могли' бы вы…?","е'сли бы","пошёл бы / пошла' бы / пошли' бы","сто'лик","счёт"];

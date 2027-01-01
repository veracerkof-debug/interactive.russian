// Словарь урока B1-4.6 «Нести, везти, вести с приставками» (модуль B1-4 «Приставочные глаголы движения», ступень Л2): [русское слово, uz (латиница 1995), en, 0, ситуация]
// Ситуации: 0 — «Слова урока» (новые), 1 — «Повторите» (слова A1–B1-3: нести, везти, вести, нёс, вёз, вёл, пришёл, ушёл, способы, предлоги, сигналы вида).
// Новые (12): относить / отнести, уносить / унести, заносить / занести, привозить / привезти, отвозить / отвезти, увозить / увезти, приводить / привести, отводить / отвести, уводить / увести, курьер, заказ, Принеси! Приведи! (готовые модели). «приносить / принести» — «повторите» (принести — A2-11.6, A2-12.1). Старый список: приносить / принести, относить / отнести, уносить / унести, заносить / занести, привозить / привезти, отвозить / отвезти, увозить / увезти, приводить / привести, отводить / отвести, уводить / увести, курьер, заказ, Принеси! Приведи! (готовые модели). Сверены по data-vocab.js всех уроков A1-0…B1-3.6: целых слов с такими приставками нет («принести» есть в A2-11.6 и A2-12.1 только как «принесите» и «принести, помочь»).
// Вложенных скобок нет (движок обрезает перевод по первой «)»).
LESSON.vocab=LESSON.vocab||{};
const AV=s=>s.replace(/(?<=[А-Яа-яЁё])'/g,"\u0301");
LESSON.vocab.sits=["Слова' уро'ка: отнести', привезти', привести'", "Повтори'те"].map(AV);
LESSON.vocab.words=[
 ["приноси'ть / принести'", "olib kelmoq, qoʻlda (Ахма'д принёс цветы'. — Ahmad gul olib keldi)", "to bring, carrying in the hands (Ахма'д принёс цветы'. — Ahmad brought flowers)", 0, 1],
 ["относи'ть / отнести'", "olib bormoq, qoʻlda (Алише'р отнёс письмо' на по'чту. — Alisher xatni pochtaga olib bordi)", "to take there, carrying (Алише'р отнёс письмо' на по'чту. — Alisher took the letter to the post office)", 0, 0],
 ["уноси'ть / унести'", "olib ketmoq, qoʻlda (Кейт унесла' чемода'н из ко'мнаты. — Keyt chamadonni xonadan olib chiqib ketdi)", "to take away, carrying (Кейт унесла' чемода'н из ко'мнаты. — Kate took the suitcase out of the room)", 0, 0],
 ["заноси'ть / занести'", "yoʻl-yoʻlakay olib kirmoq (Сосе'д занёс письмо' по доро'ге. — Qoʻshni yoʻlida xat olib kirdi)", "to drop off on the way (Сосе'д занёс письмо' по доро'ге. — A neighbour dropped the letter off on his way)", 0, 0],
 ["привози'ть / привезти'", "olib kelmoq, transportda (Курье'р привёз зака'з. — Kuryer buyurtma olib keldi)", "to bring by vehicle (Курье'р привёз зака'з. — The courier brought the order)", 0, 0],
 ["отвози'ть / отвезти'", "olib bormoq, transportda (Руста'м отвёз Алише'ра в шко'лу. — Rustam Alisherni maktabga olib bordi)", "to take there by vehicle (Руста'м отвёз Алише'ра в шко'лу. — Rustam drove Alisher to school)", 0, 0],
 ["увози'ть / увезти'", "olib ketmoq, transportda (Ахма'д увёз бага'ж на такси'. — Ahmad yukni taksida olib ketdi)", "to take away by vehicle (Ахма'д увёз бага'ж на такси'. — Ahmad took the luggage away by taxi)", 0, 0],
 ["приводи'ть / привести'", "boshlab kelmoq (Ахма'д привёл дру'га. — Ahmad doʻstini boshlab keldi)", "to bring someone along, leading (Ахма'д привёл дру'га. — Ahmad brought a friend along)", 0, 0],
 ["отводи'ть / отвести'", "boshlab bormoq (Ноди'ра отвела' Алише'ра к ба'бушке. — Nodira Alisherni buvisinikiga boshlab bordi)", "to lead there (Ноди'ра отвела' Алише'ра к ба'бушке. — Nodira took Alisher to Grandma)", 0, 0],
 ["уводи'ть / увести'", "boshlab ketmoq (Гид увёл тури'стов с пло'щади. — Gid turistlarni maydondan boshlab ketdi)", "to lead away (Гид увёл тури'стов с пло'щади. — The guide led the tourists away from the square)", 0, 0],
 ["курье'р", "kuryer (Курье'р привёз зака'з. — Kuryer buyurtma olib keldi)", "a courier (Курье'р привёз зака'з. — The courier brought the order)", 0, 0],
 ["зака'з", "buyurtma (Вот ваш зака'з. — Mana buyurtmangiz)", "an order (Вот ваш зака'з. — Here is your order)", 0, 0],
 ["Принеси'! Приведи'!", "Olib kel! Yetaklab kel! (Принеси' цветы'! — Gul olib kel!)", "Bring! Bring along! (Принеси' цветы'! — Bring flowers!)", 0, 0],
 ["нести', везти', вести'; нёс, вёз, вёл", "koʻtarib, olib, boshlab (Он нёс су'мку. — U sumka koʻtarib bordi)", "to carry, to take by vehicle, to lead (Он нёс су'мку. — He was carrying a bag)", 0, 1],
 ["пришёл, ушёл, вошёл, вы'шел", "keldi, ketdi, kirdi, chiqdi (Он пришёл. — U keldi)", "came, left, went in, went out (Он пришёл. — He came)", 0, 1],
 ["в рука'х, за ру'ку, пешко'м, на маши'не, на такси'", "qoʻlda, qoʻlidan ushlab, piyoda, mashinada, taksida (Она' несла' су'мку в рука'х. — U sumkani qoʻlida koʻtarib bordi)", "in the hands, by the hand, on foot, by car, by taxi (Она' несла' су'мку в рука'х. — She carried the bag in her hands)", 0, 1],
 ["сюда', туда', домо'й", "bu yerga, u yerga, uyga (Приходи' сюда'. — Bu yerga kel)", "here, there, home (Приходи' сюда'. — Come here)", 0, 1],
 ["цветы', торт, пиро'г, проду'кты, паке'т, су'мка, чемода'н, бага'ж", "gullar, tort, pirog, mahsulotlar, paket, sumka, chamadon, yuk (Я купи'л цветы'. — Men gul sotib oldim)", "flowers, a cake, a pie, groceries, a plastic bag, a handbag, a suitcase, luggage (Я купи'л цветы'. — I bought flowers)", 0, 1],
 ["го'сти, де'ти, тури'сты, води'тель, гид", "mehmonlar, bolalar, turistlar, haydovchi, gid (Гид говори'т. — Gid gapiradi)", "guests, children, tourists, a driver, a guide (Гид говори'т. — The guide is speaking)", 0, 1],
 ["в, на, из, с, к, от", "-da/-ga, -dan (Он в шко'ле. — U maktabda)", "in / to, on / to, from, from, to, from (Он в шко'ле. — He is at school)", 0, 1],
 ["ка'ждый день, всегда', ра'ньше, наконе'ц, за час", "har kuni, doim, ilgari, nihoyat, bir soatda (Я пришёл наконе'ц. — Men nihoyat keldim)", "every day, always, earlier, at last, in an hour (Я пришёл наконе'ц. — I came at last)", 0, 1]
].map(w=>[w[0],AV(w[1]),AV(w[2]),w[3],w[4]]);
// основные слова (показываются первыми)
LESSON.vocab.core=["относи'ть / отнести'", "привози'ть / привезти'", "приводи'ть / привести'", "отводи'ть / отвести'", "курье'р"];

// Данные урока A1-5.4: диалоги, ситуации, текст, таблица «Кто? → Кого?» (местоимения), глаголы, образцы. Упражнения — ex-a.js, ex-b.js, ex-c.js.
// Русский текст — без знаков ударения: знак подставляется при показе (LESSON.stress в meta-l0.js). Узбекский — латиница 1995 (ʻ как в oʻ, gʻ).
// Граница знаний: слова A1-0 … A1-5.3 и слова этого урока. Формы «кого?» — готовая таблица из семи местоимений (падежной теории нет).
// Герои (канон docs/rki-geroi): Нодира 21 (Самарканд), Алишер 12 (её брат), Ахмад 22 (Самарканд, друг Нодиры), Анна 15 (Ташкент, подруга Нодиры по переписке), Ержан 30 (Ташкент, друг Ахмада), Мария 23 (Ташкент), её папа Арам.
// Колорит (docs/rki-geroi/narody/uzbek.md, §12 «ДА»): «Marhamat!» и чай гостю; обращение «aka» к старшему вместо голого имени [Б].
LESSON.dlg=[
 {
  "t": "Диалог 1. По телефону",
  "l": [
   ["— ","Алло, Анна! Это Нодира. Ты меня слышишь?","Allo, Anna! Bu Nodira. Meni eshityapsanmi?","Hello, Anna! This is Nodira. Can you hear me?"],
   ["— ","Да, Нодира! Я тебя слышу. Рада тебя слышать!","Ha, Nodira! Men seni eshityapman. Seni eshitganimdan xursandman!","Yes, Nodira! I can hear you. Glad to hear you!"],
   ["— ","Я тоже рада. Здесь мой брат Алишер. Ты его знаешь?","Men ham xursandman. Bu yerda mening ukam Alisher. Sen uni taniysanmi?","I am glad too. My brother Alisher is here. Do you know him?"],
   ["— ","Нет, я его не знаю. Привет, Алишер!","Yoʻq, men uni tanimayman. Salom, Alisher!","No, I do not know him. Hi, Alisher!"]
  ]
 },
 {
  "t": "Диалог 2. На вокзале",
  "l": [
   ["— ","Привет, Ахмад! Рад тебя видеть! Я тебя встречаю.","Salom, Ahmad! Seni koʻrganimdan xursandman! Men seni kutib olyapman.","Hi, Ahmad! Glad to see you! I am meeting you."],
   ["— ","Привет, Ержан! Я тоже рад тебя видеть. Ты меня видишь?","Salom, Yerjan! Men ham seni koʻrganimdan xursandman. Meni koʻryapsanmi?","Hi, Yerjan! I am glad to see you too. Can you see me?"],
   ["— ","Да, вот ты! Я тебя вижу!","Ha, mana sen! Men seni koʻryapman!","Yes, there you are! I can see you!"]
  ]
 },
 {
  "t": "Диалог 3. Дома у Нодиры",
  "l": [
   ["— ","Привет, Алишер! Где Нодира? Ты её видишь?","Salom, Alisher! Nodira qayerda? Sen uni koʻryapsanmi?","Hi, Alisher! Where is Nodira? Can you see her?"],
   ["— ","Здравствуйте, Ахмад! Да, вот она. Она вас ждёт.","Assalomu alaykum, Ahmad aka! Ha, mana u. U sizni kutyapti.","Hello, Ahmad aka! Yes, here she is. She is waiting for you."],
   ["— ","А мама и папа? Я их не вижу.","Onang va otang-chi? Men ularni koʻrmayapman.","And mum and dad? I do not see them."],
   ["— ","Вот они! Они нас тоже ждут. Пожалуйста! Чай!","Mana ular! Ular bizni ham kutyapti. Marhamat! Choy!","Here they are! They are waiting for us too. Marhamat! Tea!"]
  ]
 }
];
LESSON.sit=[
 {
  "t": "Я тебя слышу",
  "l": [
   ["Я тебя слышу. Ты меня слышишь.","Men seni eshityapman. Sen meni eshityapsan.","I hear you. You hear me."],
   ["Анна знает меня. Я знаю её.","Anna meni taniydi. Men uni taniyman.","Anna knows me. I know her."]
  ]
 },
 {
  "t": "Мы и вы",
  "l": [
   ["Мама любит нас. Мы любим её.","Onam bizni yaxshi koʻradi. Biz uni yaxshi koʻramiz.","Mum loves us. We love her."],
   ["Учитель слушает вас. Я слышу вас.","Oʻqituvchi sizlarni tinglayapti. Men sizlarni eshityapman.","The teacher is listening to you (all). I hear you (all)."]
  ]
 },
 {
  "t": "Он, она, они",
  "l": [
   ["Ахмад ждёт её. Нодира знает его.","Ahmad uni kutyapti. Nodira uni taniydi.","Ahmad is waiting for her. Nodira knows him."],
   ["Алишер видит их. Мама приглашает их.","Alisher ularni koʻryapti. Onam ularni taklif qilyapti.","Alisher sees them. Mum invites them."]
  ]
 },
 {
  "t": "Рад вас видеть!",
  "l": [
   ["Рад вас видеть! Рада вас слышать!","Sizni koʻrganimdan xursandman! Sizni eshitganimdan xursandman!","Glad to see you! Glad to hear you!"],
   ["Я вас помню. Я вас поздравляю!","Men sizni eslayman. Men sizni tabriklayman!","I remember you. I congratulate you!"]
  ]
 }
];
LESSON.text={
 "t": "Читаем: «Мой брат Алишер»",
 "s": [
  "Меня зовут Нодира. Алишер — мой брат.",
  "Я его люблю. Он меня тоже любит.",
  "Мама и папа любят нас. Мы любим их.",
  "Сегодня мы дома. Мы ждём Ахмада. Он мой друг.",
  "Вот он! Мы его видим."
 ],
 "u": [
  "Mening ismim Nodira. Alisher mening ukam.",
  "Men uni yaxshi koʻraman. U ham meni yaxshi koʻradi.",
  "Onam va dadam bizni yaxshi koʻradi. Biz ularni yaxshi koʻramiz.",
  "Bugun biz uydamiz. Biz Ahmadni kutyapmiz. U mening doʻstim.",
  "Mana u! Biz uni koʻryapmiz."
 ],
 "e": [
  "My name is Nodira. Alisher is my brother.",
  "I love him. He loves me too.",
  "Mum and dad love us. We love them.",
  "Today we are at home. We are waiting for Ahmad. He is my friend.",
  "Here he is! We see him."
 ]
};
// местоимения: [Кто?, Кого?, пример ru, пример uz, пример en, uz-слово, en-слово]
LESSON.pron=[
 ["я","меня","Ты меня слышишь.","Sen meni eshityapsan.","You hear me.","men → meni","I → me"],
 ["ты","тебя","Я тебя вижу.","Men seni koʻryapman.","I see you.","sen → seni","you → you"],
 ["он","его","Мы его знаем.","Biz uni taniymiz.","We know him.","u → uni","he → him"],
 ["она","её","Я её жду.","Men uni kutyapman.","I am waiting for her.","u → uni","she → her"],
 ["мы","нас","Мама нас любит.","Onam bizni yaxshi koʻradi.","Mum loves us.","biz → bizni","we → us"],
 ["вы","вас","Я вас слушаю.","Men sizni tinglayapman.","I am listening to you.","siz → sizni","you → you"],
 ["они","их","Алишер их видит.","Alisher ularni koʻryapti.","Alisher sees them.","ular → ularni","they → them"]
];
// глаголы: [инфинитив, [я, ты, он, мы, вы, они]]
LESSON.verbs=[
 ["встречать",["встречаю","встречаешь","встречает","встречаем","встречаете","встречают"]],
 ["приглашать",["приглашаю","приглашаешь","приглашает","приглашаем","приглашаете","приглашают"]],
 ["помнить",["помню","помнишь","помнит","помним","помните","помнят"]],
 ["поздравлять",["поздравляю","поздравляешь","поздравляет","поздравляем","поздравляете","поздравляют"]],
 ["видеть",["вижу","видишь","видит","видим","видите","видят"]],
 ["слышать",["слышу","слышишь","слышит","слышим","слышите","слышат"]],
 ["знать",["знаю","знаешь","знает","знаем","знаете","знают"]],
 ["любить",["люблю","любишь","любит","любим","любите","любят"]],
 ["ждать",["жду","ждёшь","ждёт","ждём","ждёте","ждут"]],
 ["слушать",["слушаю","слушаешь","слушает","слушаем","слушаете","слушают"]],
 ["понимать",["понимаю","понимаешь","понимает","понимаем","понимаете","понимают"]],
 ["спрашивать",["спрашиваю","спрашиваешь","спрашивает","спрашиваем","спрашиваете","спрашивают"]]
];
LESSON.models=[
 {
  "ru": "Меня зовут Ахмад. Я студент. Ержан — мой друг. Я его знаю. Я часто его вижу. Он меня тоже знает. Я рад его видеть.",
  "uz": "Mening ismim Ahmad. Men talabaman. Yerjan mening doʻstim. Men uni taniyman. Men uni tez-tez koʻraman. U ham meni taniydi. Men uni koʻrganimdan xursandman.",
  "en": "My name is Ahmad. I am a student. Yerjan is my friend. I know him. I often see him. He knows me too. I am glad to see him."
 },
 {
  "ru": "Меня зовут Нодира. Алишер — мой брат. Мама и папа нас любят. Мы их тоже любим. Анна — мой друг. Я её знаю. Я её слышу.",
  "uz": "Mening ismim Nodira. Alisher mening ukam. Onam va dadam bizni yaxshi koʻradi. Biz ham ularni yaxshi koʻramiz. Anna mening doʻstim. Men uni taniyman. Men uni eshityapman.",
  "en": "My name is Nodira. Alisher is my brother. Mum and dad love us. We love them too. Anna is my friend. I know her. I can hear her."
 },
 {
  "ru": "Меня зовут Мария. Мне 23 года. Папа меня любит. Я его тоже люблю. Сегодня я на вокзале. Я встречаю его. Вот он! Я рада его видеть.",
  "uz": "Mening ismim Mariya. Men 23 yoshdaman. Dadam meni yaxshi koʻradi. Men ham uni yaxshi koʻraman. Bugun men vokzaldaman. Men uni kutib olyapman. Mana u! Men uni koʻrganimdan xursandman.",
  "en": "My name is Maria. I am 23 years old. Dad loves me. I love him too. Today I am at the station. I am meeting him. Here he is! I am glad to see him."
 }
];

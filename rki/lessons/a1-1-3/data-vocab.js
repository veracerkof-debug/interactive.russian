LESSON.vocab=LESSON.vocab||{};
// Словарь урока A1-1.3 «Я, ты, вы… Здравствуйте!».
// Поля: 0 русское слово или формула (' после гласной — знак ударения), 1 uz (латиница 1995), 2 en, 3 ситуация (индекс в sits),
//       4 пример-фраза, 5 пример uz, 6 пример en.
// Граница знаний: слова A1-0 (0.1–0.10) и A1-1.1; новые — только слова этого списка.
LESSON.vocab.sits=["Я, ты, он, она…","Приветствие","Знакомство"];
LESSON.vocab.sitN=[["Men, sen, u…","Salomlashish","Tanishuv"],["I, you, he, she…","Greetings","Meeting people"]];
LESSON.vocab.words=[
 // 0 Местоимения
 ["я","men","I",0,"Я студент.","Men talabaman.","I am a student."],
 ["ты","sen","you (to a friend)",0,"Ты студент?","Sen talabamisan?","Are you a student?"],
 ["вы","siz (hurmat bilan yoki koʻplik)","you (polite, or more than one)",0,"Вы врач?","Siz shifokormisiz?","Are you a doctor? (polite)"],
 ["он","u (erkak)","he",0,"Он студент.","U yigit talaba.","He is a student."],
 ["она'","u (ayol)","she",0,"Она студентка.","U qiz talaba.","She is a student."],
 ["мы","biz","we",0,"Мы здесь.","Biz bu yerdamiz.","We are here."],
 ["они'","ular","they",0,"Они там.","Ular oʻsha yerda.","They are there."],
 // 1 Приветствие
 ["здра'вствуйте","assalomu alaykum (hurmat bilan)","hello (polite)",1,"Здра'вствуйте!","Assalomu alaykum!","Hello!"],
 ["приве'т","salom (doʻstga)","hi (to a friend)",1,"Приве'т!","Salom!","Hi!"],
 ["до свида'ния","xayr, koʻrishguncha","goodbye",1,"До свида'ния!","Xayr!","Goodbye!"],
 // 2 Знакомство
 ["меня' зову'т","mening ismim … (meni … deb atashadi)","my name is … (literally: they call me …)",2,"Меня' зову'т Нодира.","Mening ismim Nodira.","My name is Nodira."],
 ["как вас зову'т","ismingiz nima? (hurmat bilan)","what is your name? (polite)",2,"Как вас зову'т?","Ismingiz nima?","What is your name?"],
 ["как тебя' зову'т","isming nima? (doʻstga)","what is your name? (to a friend)",2,"Как тебя' зову'т?","Isming nima?","What is your name?"],
 ["о'чень прия'тно","tanishganimdan xursandman","nice to meet you",2,"О'чень прия'тно.","Tanishganimdan xursandman.","Nice to meet you."]
];
// Основные слова (учить в первую очередь): 12 из 14; «мы» и «они» — дополнительные
LESSON.vocab.core=["я","ты","вы","он","она","здравствуйте","привет","до свидания","меня зовут","как вас зовут","как тебя зовут","очень приятно"];

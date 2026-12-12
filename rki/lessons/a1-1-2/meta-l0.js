LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-1.2 на родных языках (ступень Л0, решение 10.12.2026). Русские поля метаязыка в данных — исходник и режим «Русский».
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Он, она, оно":["Он, она, оно","Он, она, оно"],"По последней букве":["Oxirgi harf boʻyicha","By the last letter"],"Слова на -ь":["-ь li soʻzlar","Words in -ь"],
 "Люди":["Odamlar","People"],"Таблица":["Jadval","A table"],"Лишнее слово":["Ortiqcha soʻz","The odd word out"],"Где? Вот…":["Qayerda? Mana…","Where? Here…"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Кто? Что? Он, она, оно?":["Kim? Nima? Он, она, оно?","Who? What? Он, она, оно?"],"Два предложения":["Ikki gap","Two sentences"],
 "Закончи диалог":["Dialogni tugatish","Finish the dialogue"],"Чтение":["Oʻqish","Reading"],"Пары слов":["Soʻz juftliklari","Word pairs"],
 "Устно: покажи и назови":["Ogʻzaki: koʻrsating va ayting","Spoken: point and name"],"Устно: Где…?":["Ogʻzaki: Qayerda…?","Spoken: Where…?"],
 "В паре: спроси соседа":["Juftlikda: qoʻshningizdan soʻrang","In pairs: ask your neighbour"],"В паре: угадай слово":["Juftlikda: soʻzni toping","In pairs: guess the word"],
 "В паре: диалог по ролям":["Juftlikda: rollar boʻyicha dialog","In pairs: a dialogue in roles"],"Мой класс":["Mening sinfim","My classroom"],
 "Комплексное: Курс":["Murakkab topshiriq: Kurs","Complex task: The course"],"Семья":["Oila","Family"],"Вопрос к ответу":["Javobga savol","A question for the answer"],
 "Не и местоимение":["«не» va olmosh","«не» and the pronoun"],"Правило своими словами":["Qoidani oʻz soʻzingiz bilan","The rule in your own words"],
 "Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],"Диалог в кафе":["Kafedagi dialog","A dialogue in the café"]
};
// заголовки диалогов, ситуаций и текста — в данных (LESSON.dlg[i].t, LESSON.sit[i].t, LESSON.text.t)
// Русский материал под заданием (поле mat) и переопределения полей упражнений.
LESSON.ovr={
 12:{mat:"Это класс. Он здесь. Это сту'л. Он там. Это окно' и дверь. Оно' здесь, а она' там. Это Нодира'. Она' студе'нтка. Это Ахма'д. Он студе'нт. Это ма'ма и па'па. Она' здесь, а он там. Это кафе'. Оно' там."},
 18:{mat:"А: — Где слова'рь? Б: — Вот он. А: — А где тетра'дь? Б: — Вот она'. А: — А где окно'? Б: — Вот оно'."},
 20:{mat:"Это курс. Она' здесь. Это окно' и дверь. Оно' здесь, а она' там. Это Ахма'д. Она' студе'нт. Это кафе'. Он там."}
};
LESSON.sample=["Namuna javob:","Sample answer:"];
/* ---------- настройки урока для движка ---------- */
// знак ударения подставляется в русский текст при показе (по словарю урока и этим словам)
LESSON.stress={extra:[["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["она","она'"],["оно","оно'"],["метро","метро'"],["семья","семья'"],["бабушка","ба'бушка"],["дедушка","де'душка"],["сестра","сестра'"],["подруга","подру'га"],["учитель","учи'тель"]]};
LESSON.cats=["Кто","Что"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Кто":["kim","who"],"Что":["nima","what"],"Да":["ha","yes"],"Нет":["yoʻq","no"],"не":["emas","not"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],sort:["Har bir soʻz uchun tanlang.","For each word choose."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni yozing.","Type the answer."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Soʻzning tarjimasini tanlang.","Choose the translation of the word."]};
const INSR={choice:"Выберите правильный ответ.",sort:"Для каждого слова выберите.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ.",many:"Возможно несколько ответов.",tr:"Выберите перевод слова."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// экранная мини-клавиатура: в заданиях с вводом нужны только буквы слов «он», «она», «оно»
LESSON.keyboard={letters:[["О","о"],["Н","н"],["А","а"]]};
LESSON.keyRu=true;

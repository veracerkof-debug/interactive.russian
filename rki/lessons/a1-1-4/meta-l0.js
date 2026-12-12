LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-1.4 (ступень Л0, решение 10.12.2026): весь метаязык — на родном языке (uz/en); русский на экране — изучаемый материал.
// Русские поля метаязыка в данных остаются как исходник (для режима «Русский»). ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слово и перевод":["Soʻz va tarjima","Word and translation"],"Кто или что?":["Kim yoki nima?","Who or what?"],
 "Устно: читаем и называем":["Ogʻzaki: oʻqiymiz va nomlaymiz","Spoken: read and name"],"Устно: он — она":["Ogʻzaki: u (erkak) — u (ayol)","Spoken: он — она"],
 "Пропущенная буква":["Tushib qolgan harf","Missing letter"],"Где ударение":["Urgʻu qayerda","Where is the stress"],"Он или она?":["Он yoki она?","Он or она?"],
 "Пара: он — она":["Juft: он — она","A pair: он — она"],"Дополни слово":["Soʻzni toʻldiring","Fill in the word"],"Страна и «Я из …»":["Mamlakat va «Я из …»","A country and «Я из …»"],
 "Откуда он, откуда она":["U qayerdan?","Where is he, she from?"],"Страна и национальность":["Mamlakat va millat","Country and nationality"],"Порядок слов":["Soʻzlar tartibi","Word order"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Чтение":["Oʻqish","Reading"],"Закончи диалог":["Dialogni tugating","Finish the dialogue"],"Вопрос к ответу":["Javobga savol","A question for the answer"],
 "Карточка и рассказ":["Kartochka va hikoya","A card and a story"],"Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],"Диалог по образцу":["Namuna boʻyicha dialog","A dialogue from a model"],
 "Словарный диктант":["Lugʻat diktanti","Vocabulary dictation"],"О себе и друге":["Oʻzim va doʻstim haqida","About me and a friend"],"Комплексное: знакомство":["Murakkab topshiriq: tanishuv","Complex task: meeting people"],
 "В паре: Откуда ты?":["Juftlikda: Откуда ты?","In pairs: Откуда ты?"],"В паре: диалог по ролям":["Juftlikda: rollar boʻyicha dialog","In pairs: a dialogue in roles"],"В паре: угадай человека":["Juftlikda: odamni toping","In pairs: guess the person"]
};
// названия ситуаций словаря: индекс как в LESSON.vocab.sits
LESSON.vocab.sitN=[["Savol va javob","Mamlakatlar","Millatlar"],["Question and answer","Countries","Nationalities"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Sen qayerdansan?","Dialogue 1. Where are you from?"],["2-dialog. Siz inglizmisiz?","Dialogue 2. Are you English?"],["3-dialog. Bu Meymi?","Dialogue 3. Is this Mey?"]];
LESSON.sitT=[["«Qayerdan?» savoli","The question «Where from?»"],["U (erkak) yoki u (ayol)","He or she"],["Ha yoki yoʻq","Yes or no"],["Mamlakat","A country"]];
LESSON.textT=["Oʻqiymiz: «Э'то Али'шер»","We read: «Э'то Али'шер»"];
// Переопределения полей упражнений там, где русское поле смешивает инструкцию и материал (материал — русский текст под заданием).
LESSON.ovr={
 16:{mat:"Э'то Али'шер. Он из Узбекиста'на. Он узбе'к. Э'то Ноди'ра. Она' из Узбекиста'на. Она' узбе'чка. Э'то Том. Он из А'нглии. Он англича'нин. Э'то О'льга. Она' из Росси'и. Она' ру'сская."},
 24:{mat:"Э'то Мэй. Она' из Кита'й. Она' китая'нка. Э'то Мура'т. Он из Ту'рции. Он турча'нка. Э'то Э'лис. Она' из США. Она' америка'нец."},
 26:{mat:"А: — Отку'да вы? Б: — Я из Ту'рции. А: — Вы ту'рок? Б: — Да, я ту'рок. А вы? А: — Я из Узбекиста'на. Я узбе'к."}
};
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["З","з"],["И","и"],["Й","й"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Ц","ц"],["Ч","ч"],["Ш","ш"],["Ы","ы"],["Э","э"],["Я","я"]]};
LESSON.sample=["Namuna javob:","Sample answer:"];
/* ---------- настройки урока для движка ---------- */
// знак ударения подставляется в русский текст при показе (по словарю урока и этим словами и именам)
LESSON.stress={extra:[
 ["узбекистана","узбекиста'на"],["россии","росси'и"],["англии","а'нглии"],["китая","кита'я"],["турции","ту'рции"],["кореи","коре'и"],["корея","коре'я"],
 ["узбек","узбе'к"],["узбечка","узбе'чка"],["русский","ру'сский"],["русская","ру'сская"],["англичанин","англича'нин"],["англичанка","англича'нка"],
 ["американец","америка'нец"],["американка","америка'нка"],["китаец","кита'ец"],["китаянка","китая'нка"],["турок","ту'рок"],["турчанка","турча'нка"],
 ["алишер","али'шер"],["малика","мали'ка"],["иван","ива'н"],["анна","а'нна"],["эмма","э'мма"],["майкл","ма'йкл"],["элис","э'лис"],["мурат","мура'т"],["айше","а'йше"],
 ["это","э'то"],["она","она'"],["они","они'"]
]};
LESSON.cats=["Кто","Что"];   // кнопки в задании-сортировке
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Кто":["kim","who"],"Что":["nima","what"],"Да":["ha","yes"],"Нет":["yoʻq","no"],"Не":["emas","not"],"не":["emas","not"],"из":["-dan","from"],"и":["va","and"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Откуда":["qayerdan","where from"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"],"Кто это?":["bu kim?","who is this?"],"Что это?":["bu nima?","what is this?"],"Откуда ты?":["sen qayerdansan?","where are you from?"],"Откуда вы?":["siz qayerdansiz?","where are you from?"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],sort:["Har bir soʻz uchun tanlang: «Кто это?» (kim) yoki «Что это?» (nima).","For each word choose «Кто это?» (who) or «Что это?» (what)."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni yozing.","Type the answer."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Soʻzning tarjimasini tanlang.","Choose the translation of the word."]};
const INSR={choice:"Выберите правильный ответ.",sort:"Для каждого слова выберите: «Кто это?» или «Что это?».",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ.",many:"Возможно несколько ответов.",tr:"Выберите перевод слова."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// словарь: порядок «по ситуациям», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.newPer=8;
(function(){
 const GEN={"Узбекистан":"Узбекиста'на","Россия":"Росси'и","Англия":"А'нглии","США":"США","Китай":"Кита'я","Турция":"Ту'рции"};
 const KIND=w=>w[3]===0?"Что?":w[3]===1?"Кто?":"";
 LESSON.vocab.tags=(w,E)=>KIND(w)?`<span class="tag">${KIND(w)}</span>`:"";
 LESSON.vocab.example=(w,E)=>{const x=E.P(w);
  if(w[3]===0)return E.fmt(`Я из ${GEN[x]}.`);
  if(w[3]===1){const a=w[0].split(" / ");return E.fmt(`Он ${a[0]}. Она' ${a[1]}.`)}
  if(x==="откуда")return E.fmt("Отку'да вы? — Я из Росси'и.");
  if(x==="из")return E.fmt("Я из Кита'я.");
  return E.fmt("Что э'то? — Э'то страна'. Э'то Росси'я.")};
 LESSON.vocab.card=(w,E)=>`<p class="tag-line">${KIND(w)?`<span class="tag">${KIND(w)}</span> `:""}<span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
})();
LESSON.keyRu=true;   // ключи упражнений показываются шрифтом русского материала

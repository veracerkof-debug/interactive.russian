LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-2.2 на родных языках (ступень Л0, решение 10.12.2026): весь метаязык — uz/en; русский на экране — только изучаемый материал.
// ' после гласной — знак ударения (показывается через ac()).
LESSON.LL=0;                       // ступень языка инструкций (0 — только родной; см. docs/plans/rki-printsipy.md §0)
/* ---------- модель урока: семь глаголов I спряжения ----------
   Основа (s) с ударением + окончание. Ударение во всех семи глаголах стоит на основе и не движется (в «Тонкостях» учителя: так у этих глаголов, не у всех). */
LESSON.PERS=["я","ты","он","она","мы","вы","они"];
LESSON.END={"я":"ю","ты":"ешь","он":"ет","она":"ет","мы":"ем","вы":"ете","они":"ют"};
LESSON.VF={
 "читать":{s:"чита'",inf:"чита'ть"},
 "работать":{s:"рабо'та",inf:"рабо'тать"},
 "знать":{s:"зна'",inf:"знать"},
 "гулять":{s:"гуля'",inf:"гуля'ть"},
 "играть":{s:"игра'",inf:"игра'ть"},
 "думать":{s:"ду'ма",inf:"ду'мать"},
 "отдыхать":{s:"отдыха'",inf:"отдыха'ть"}
};
LESSON.VERBS=Object.keys(LESSON.VF);
// форма с ударением: fm("читать","они") → «чита'ют»
LESSON.fm=(v,p)=>LESSON.VF[v].s+LESSON.END[p];
// форма без знака ударения
LESSON.fp=(v,p)=>LESSON.fm(v,p).replace(/'/g,"");
// названия групп упражнений: ключ — русское g из данных → [uz, en]
LESSON.gn={
 "Слова и перевод":["Soʻz va tarjima","Words and translation"],"Окончание":["Oxiri (qoʻshimcha)","The ending"],"Где ударение":["Urgʻu qayerda","Where is the stress"],
 "Какое местоимение?":["Qaysi olmosh?","Which pronoun?"],"Форма глагола":["Feʼl shakli","The verb form"],"Таблица: спряжение":["Jadval: tuslanish","Table: the conjugation"],
 "Один или много?":["Bitta yoki koʻp?","One or many?"],"Перевод: форма":["Tarjima: shakl","Translation: the form"],"Вопрос и ответ":["Savol va javob","Question and answer"],
 "Найди ошибку":["Xatoni toping","Find the mistake"],"Порядок слов":["Soʻzlar tartibi","Word order"],"Нет, не …":["Yoʻq, … emas","No, not …"],"Закончи диалог":["Dialogni tugatish","Finish the dialogue"],
 "Слова по переводу":["Tarjima boʻyicha soʻzlar","Words from the translation"],"Читаем и отвечаем":["Oʻqiymiz va javob beramiz","Read and answer"],"Он — они":["U — ular","He — they"],
 "Закончи текст":["Matnni tugatish","Finish the text"],"Составь предложения":["Gaplar tuzing","Make sentences"],"Диалоги с ошибками":["Xatoli dialoglar","Dialogues with mistakes"],
 "Перевод предложений":["Gaplarni tarjima qilish","Translating sentences"],"Вопросы к словам":["Soʻzlarga savollar","Questions for words"],"Расскажи о друге":["Doʻstingiz haqida gapirib bering","Tell about a friend"],
 "Комплексное: дом и город":["Murakkab topshiriq: uy va shahar","Complex task: home and city"],"Устно: читаем":["Ogʻzaki: oʻqiymiz","Spoken: we read"],"В паре: вопросы и ответы":["Juftlikda: savol va javob","In pairs: questions and answers"],
 "В паре: угадай действие":["Juftlikda: harakatni toping","In pairs: guess the action"],"Устно: расскажи о себе":["Ogʻzaki: oʻzingiz haqingizda gapiring","Spoken: tell about yourself"],"В паре: интервью в группе":["Juftlikda: guruhda intervyu","In pairs: an interview in a group"]
};
// названия ситуаций словаря: индекс как в SITS
LESSON.vocab.sitN=[["Nima qilishadi?","Feʼllar bilan keladigan soʻzlar"],["What do they do?","Words with verbs"]];
// заголовки диалогов, ситуаций и текста
LESSON.dlgT=[["1-dialog. Sen oʻqiysanmi?","Dialogue 1. Do you read?"],["2-dialog. Siz ishlaysizmi?","Dialogue 2. Do you work?"],["3-dialog. Ular uyda","Dialogue 3. They are at home"]];
LESSON.sitT=[["Sinfda","In the classroom"],["Uyda","At home"],["Shaharda","In the city"],["Maktabda va kasalxonada","At the school and the hospital"]];
LESSON.textT=["Oʻqiymiz: «Нодира и Ахмад»","We read: «Нодира и Ахмад»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// слова-варианты ответов: рядом даём перевод
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Он":["u (erkak)","he"],"Она":["u (ayol)","she"],"Я":["men","I"],"Ты":["sen","you (friend)"],"Мы":["biz","we"],"Вы":["siz","you (polite)"],"Они":["ular","they"],"я":["men","I"],"ты":["sen","you (friend)"],"он":["u (erkak)","he"],"она":["u (ayol)","she"],"мы":["biz","we"],"вы":["siz","you (polite)"],"они":["ular","they"],"Кто":["kim","who"],"Что":["nima","what"],"Где":["qayerda","where"],"не":["emas","not"],"и":["va","and"],"Да, так":["ha, shunday","yes, so"],"Нет, не так":["yoʻq, unday emas","no, not so"],"дома":["uyda","at home"],"сейчас":["hozir","now"]};
LESSON.optN={"Да, так":["Ha, shunday","Yes, it is so"],"Нет, не так":["Yoʻq, unday emas","No, it is not so"]};
// знак ударения подставляется в русский текст при показе (по словарю урока и этим именам и формам)
LESSON.stress={extra:[["анна","а'нна"],["ахмад","ахма'д"],["мария","мари'я"],["алишер","али'шер"],["нодира","ноди'ра"],["это","э'то"],["меня","меня'"],["зовут","зову'т"],["она","она'"],["они","они'"],
 ["школе","шко'ле"],["школа","шко'ла"],["городе","го'роде"],["город","го'род"],["больнице","больни'це"],["письмо","письмо'"],["слово","сло'во"],["словарь","слова'рь"],["ответ","отве'т"],["вопрос","вопро'с"],["студент","студе'нт"],["студентка","студе'нтка"],["студенты","студе'нты"],["мальчик","ма'льчик"],["девочка","де'вочка"],["здесь","зде'сь"],["тоже","то'же"],["учусь","учу'сь"],["работаю","рабо'таю"],["профессии","профе'ссии"],["школу","шко'лу"]]};
// формы семи глаголов: все 6 лиц (+ «она») — знак ударения добавляется при показе
Object.keys(LESSON.VF).forEach(v=>{LESSON.PERS.forEach(p=>{LESSON.stress.extra.push([LESSON.fp(v,p),LESSON.fm(v,p)])});if(/'/.test(LESSON.VF[v].inf))LESSON.stress.extra.push([LESSON.VF[v].inf.replace(/'/g,""),LESSON.VF[v].inf])});

// ---------- ударения в данных упражнений: в исходниках слова пишутся без знака, знак ' добавляется при загрузке (по словарю урока, формам и именам) ----------
let _STR=null;
LESSON.addSt=function(s){
 if(!_STR){_STR=new Map();((LESSON.vocab&&LESSON.vocab.words)||[]).forEach(w=>{if(/'/.test(w[0]))_STR.set(w[0].replace(/'/g,"").toLowerCase(),w[0])});LESSON.stress.extra.forEach(([k,v])=>_STR.set(k,v))}
 return String(s).replace(/[А-ЯЁа-яё']{2,}/g,t=>{if(t.indexOf("'")>=0)return t;const a=_STR.get(t.toLowerCase());if(!a)return t;const i=a.indexOf("'");return t.slice(0,i)+"'"+t.slice(i)});
};
LESSON.stressEx=function f(x,key){
 if(typeof x==="string")return (key==="g"||key==="fmt")?x:LESSON.addSt(x);
 if(Array.isArray(x))return x.map(v=>f(v,key));
 if(x&&typeof x==="object"){const o={};Object.keys(x).forEach(k=>{o[k]=f(x[k],k)});if(Array.isArray(x.raw)){x.raw.forEach(k=>{o[k]=x[k]});delete o.raw}return o}
 return x;
};
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Soʻzlarni toʻgʻri tartibga qoʻying.","Put the words in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте слова в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// словарь: порядок «основные слова сначала», ситуация — индекс w[4]
LESSON.vocab.sitOf=w=>w[4];
LESSON.vocab.coreFirst=true;
LESSON.vocab.newPer=8;
const EXW={"читать":"Я читаю журнал. Они читают.","работать":"Я работаю в школе.","знать":"Я знаю слово.","гулять":"Мы гуляем в городе.","играть":"Мальчик играет.","думать":"Я думаю.","отдыхать":"Мы отдыхаем дома.","журнал":"Я читаю журнал.","текст":"Мы читаем текст.","сейчас":"Сейчас они отдыхают.","дома":"Я дома.","часто":"Мы часто гуляем."};
LESSON.vocab.tags=(w,E)=>w[3]===1?`<span class="tag">${E.nat("feʼl","a verb","глагол")}</span>`:"";
LESSON.vocab.example=(w,E)=>E.fmt(EXW[E.P(w)]||"");
LESSON.vocab.card=(w,E)=>`<p class="tag-line"><span class="tag">${E.esc(E.sitN(w[4]))}</span></p><p class="ru">${LESSON.vocab.example(w,E)}</p>`;
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring; ogʻzaki va juftlikdagi mashqlar — ovoz chiqarib. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do the written ones in your notebook; the spoken and pair ones aloud. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Письменные — в тетрадь; устные и парные — вслух. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;
// мини-клавиатура: буквы, нужные в заданиях на ввод (проверено скриптом по тренажёру и тесту)
LESSON.keyboard={letters:[["А","а"],["Б","б"],["В","в"],["Г","г"],["Д","д"],["Е","е"],["Ж","ж"],["З","з"],["И","и"],["К","к"],["Л","л"],["М","м"],["Н","н"],["О","о"],["П","п"],["Р","р"],["С","с"],["Т","т"],["У","у"],["Х","х"],["Ч","ч"],["Ш","ш"],["Ы","ы"],["Ь","ь"],["Ю","ю"],["Я","я"]]};

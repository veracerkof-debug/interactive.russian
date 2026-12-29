/* Теория урока A1-11.1 «Буду + инфинитив» (модуль A1-11 «Планы»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать, что вы будете делать («Я буду читать») и где вы будете («Я буду дома»). Спросить: «Что ты будешь делать завтра?» Ответить: «Да, буду.» или «Нет, не буду.» Сказать «Я не буду работать». Знать шесть форм: буду, будешь, будет, будем, будете, будут.`;
const goalUz=`Nima qilishingizni aytish («Я буду читать») va qayerda boʻlishingizni aytish («Я буду дома»). Soʻrash: «Что ты будешь делать завтра?» Javob berish: «Да, буду.» yoki «Нет, не буду.» «Я не буду работать» deyish. Oltita shaklni bilish: буду, будешь, будет, будем, будете, будут.`;
const goalEn=`To say what you will do («Я буду читать») and where you will be («Я буду дома»). To ask: «Что ты будешь делать завтра?» To answer: «Да, буду.» or «Нет, не буду.» To say «Я не буду работать». To know six forms: буду, будешь, будет, будем, будете, будут.`;
const compUz=[`Oʻzbek tilida: «Men ertaga oʻqiyman» — bitta soʻz («oʻqiyman»). Ruscha — ikkita soʻz: «буду» + «читать»: «Я завтра буду читать». «Ertaga oʻqimayman» — inkor fe'l ichida; ruscha «не» alohida soʻz: «Я не буду читать». «Я буду читаю» demang: «буду» dan keyin — infinitiv (-ть).`];
const compEn=[`In English the future is «will» + a verb: «I will read». Russian is the same: «буду» (will) + the infinitive: «Я буду читать». «I will not read» — «Я не буду читать»: «не» stands before «буду». Not «Я буду читаю»: after «буду» comes the infinitive (-ть).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Закончите","Tugating","Finish"],["Скажите","Ayting","Say"],["Смотрите","Qarang","Look"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["по образцу","namuna boʻyicha","by the model"],["формы готовы","shakllar tayyor","the forms are ready"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["первое слово не меняйте","birinchi soʻzni oʻzgartirmang","do not change the first word"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, so / No, not so"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Будущее время: быть → я буду · ты будешь · он, она будет · мы будем · вы будете · они будут + инфинитив (читать, идти, работать)";
const FORMULA_UZ="Будущее время: быть → я буду · ты будешь · он, она будет · мы будем · вы будете · они будут + инфинитив (читать, идти, работать). Kelasi zamon: «быть» fe'li + harakatning boshlangʻich shakli (infinitiv).";
const FORMULA_EN="Будущее время: быть → я буду · ты будешь · он, она будет · мы будем · вы будете · они будут + инфинитив (читать, идти, работать). The future: the verb «быть» + the basic form of the action (the infinitive).";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Opa","Opa","Opa"),NT("Младший брат говорит старшей сестре «opa»; по-русски в диалоге просто имя: «Нодира».","Ukasi opasini «opa» deb chaqiradi; ruscha dialogda esa oddiy ism: «Нодира».","A younger brother calls his older sister «opa»; in the Russian dialogue it is just the name: «Нодира»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут, за́втра, пото́м, ско́ро, гото́вить, де́лать — первый слог, кроме «потом» и «готовить». В слове «завтра» буква «в» читается как [ф]: [за́фтра].","Urgʻu: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут, за́втра, пото́м, ско́ро, гото́вить, де́лать — birinchi boʻgʻinda, faqat «потом» va «готовить» dan boshqa. «завтра» soʻzida «в» harfi [ф] deb oʻqiladi: [за́фтра].","The stress: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут, за́втра, пото́м, ско́ро, гото́вить, де́лать — on the first syllable, except «потом» and «готовить». In the word «завтра» the letter «в» is read as [ф]: [за́фтра].")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Буду, будешь, будет …","1. Буду, будешь, будет …","1. Буду, будешь, будет …")}
${P("Чтобы сказать о завтра, берём глагол «быть» в форме «буду, будешь, будет …» и действие в инфинитиве: «Я буду читать». Если надо сказать только, где вы будете, инфинитива нет: «Я буду дома». «Буду» — для мужчины и для женщины одинаково (а в прошедшем: «я был» и «я была»).","Ertaga haqida gapirish uchun «быть» fe'lining «буду, будешь, будет …» shaklini va harakatni infinitivda olamiz: «Я буду читать». Faqat qayerda boʻlishni aytsak, infinitiv kerak emas: «Я буду дома». «Буду» erkak va ayol uchun bir xil (oʻtgan zamonda esa: «я был» va «я была»).","To speak about tomorrow, take the verb «быть» in the form «буду, будешь, будет …» and the action in the infinitive: «Я буду читать». If you only say where you will be, there is no infinitive: «Я буду дома». «Буду» is the same for a man and a woman (in the past it is «я был» and «я была»).")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${TBL([["Кто?","Kim?","Who?"],["Будущее","Kelasi zamon","The future"],["Пример","Misol","Example"]],[[["я","men","I"],"буду","Я буду читать."],[["ты","sen","you"],"будешь","Ты будешь писать."],[["он, она","u","he, she"],"будет","Он будет работать."],[["мы","biz","we"],"будем","Мы будем гулять."],[["вы","siz; sizlar","you (formal or plural)"],"будете","Вы будете отдыхать?"],[["они","ular","they"],"будут","Они будут играть."]])}
${P("Сравните: «Сегодня я читаю. Завтра я буду читать.» Слово «завтра» подсказывает: будущее время.","Solishtiring: «Сегодня я читаю. Завтра я буду читать.» «Завтра» soʻzi kelasi zamonni bildiradi.","Compare: «Сегодня я читаю. Завтра я буду читать.» The word «завтра» shows the future.")}
${HD("h3","","2. Вопрос и ответ","2. Savol va javob","2. Question and answer")}
${P("Вопрос о действии: «Что ты будешь делать завтра?» Вопрос о месте: «Где ты будешь?» Вопрос «да или нет»: «Ты будешь дома?» — голос поднимается, слов не меняем. Короткий ответ — одно слово: «Да, буду.» «Нет, не буду.»","Harakat haqida savol: «Что ты будешь делать завтра?» Joy haqida savol: «Где ты будешь?» «Ha yoki yoʻq» savoli: «Ты будешь дома?» — ovoz koʻtariladi, soʻzlar oʻzgarmaydi. Qisqa javob — bitta soʻz: «Да, буду.» «Нет, не буду.»","A question about an action: «Что ты будешь делать завтра?» About a place: «Где ты будешь?» A yes-no question: «Ты будешь дома?» — the voice goes up, the words do not change. A short answer is one word: «Да, буду.» «Нет, не буду.»")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— Что ты будешь делать завтра?","— Я буду читать."],["— Где ты будешь вечером?","— Я буду дома."],["— Ты будешь дома?","— Да, буду."],["— Вы будете в кафе?","— Нет, мы не будем."]])}
${HD("h3","","3. Не буду","3. Не буду","3. Не буду")}
${P("«Не» — отдельное слово, оно стоит перед «буду»: «Я не буду работать», «Он не будет спать», «Мы не будем играть». Перед глаголом ставим «не», а не «нет»: не «Я нет буду», а «Я не буду».","«Не» — alohida soʻz, u «буду» dan oldin turadi: «Я не буду работать», «Он не будет спать», «Мы не будем играть». Fe'l oldidan «не» qoʻyiladi, «нет» emas: «Я нет буду» emas, «Я не буду».","«Не» is a separate word before «буду»: «Я не буду работать», «Он не будет спать», «Мы не будем играть». Before a verb use «не», not «нет»: not «Я нет буду», but «Я не буду».")}
${HD("h3","","4. Когда? Завтра, потом, вечером, скоро","4. Qachon? Завтра, потом, вечером, скоро","4. When? Завтра, потом, вечером, скоро")}
${P("Эти слова стоят рядом с будущим: «Завтра я буду дома», «Потом буду читать», «Вечером буду гулять», «Скоро буду дома». Они не меняются.","Bu soʻzlar kelasi zamon yonida turadi: «Завтра я буду дома», «Потом буду читать», «Вечером буду гулять», «Скоро буду дома». Ular oʻzgarmaydi.","These words stand next to the future: «Завтра я буду дома», «Потом буду читать», «Вечером буду гулять», «Скоро буду дома». They do not change.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Не буду» — два слова. «Будет» пишется с «д» и «е»: будет.","«Не буду» — ikki soʻz. «Будет» — «д» va «е» bilan yoziladi: будет.","«Не буду» — two words. «Будет» is written with «д» and «е»: будет.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю шесть форм: буду, будешь, будет, будем, будете, будут.","Men oltita shaklni bilaman: буду, будешь, будет, будем, будете, будут.","I know the six forms: буду, будешь, будет, будем, будете, будут.")}</li>
<li>${NT("Я говорю: «Завтра я буду читать», «Я буду дома» и спрашиваю: «Что ты будешь делать?»","Men «Завтра я буду читать», «Я буду дома» deyman va «Что ты будешь делать?» deb soʻrayman.","I say «Завтра я буду читать», «Я буду дома» and ask «Что ты будешь делать?»")}</li>
<li>${NT("Я знаю «не буду»: «Я не буду работать».","Men «не буду» ni bilaman: «Я не буду работать».","I know «не буду»: «Я не буду работать».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

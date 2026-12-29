/* Теория урока A1-11.2 «Завтра, на неделе, в субботу» (модуль A1-11 «Планы»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, где вы будете и что будете делать: «Завтра я буду дома», «В субботу я буду читать». Сказать, когда: завтра, послезавтра, в субботу, на этой неделе, через час, летом. Спросить: «Когда ты будешь дома?» Знать шесть форм: буду, будешь, будет, будем, будете, будут.`;
const goalUz=`Qayerda boʻlishingizni va nima qilishingizni aytish: «Завтра я буду дома», «В субботу я буду читать». Qachon ekanini aytish: завтра, послезавтра, в субботу, на этой неделе, через час, летом. Soʻrash: «Когда ты будешь дома?» Oltita shaklni bilish: буду, будешь, будет, будем, будете, будут.`;
const goalEn=`To say where you will be and what you will do: «Завтра я буду дома», «В субботу я буду читать». To say when: завтра, послезавтра, в субботу, на этой неделе, через час, летом. To ask: «Когда ты будешь дома?» To know six forms: буду, будешь, будет, будем, будете, будут.`;
const compUz=[`Oʻzbek tilida «oʻqiyman» — hozir ham, ertaga ham. Rus tilida ikki xil aytiladi: «Я читаю» — hozir, «Я буду читать» — ertaga yoki keyin. «Boʻlaman» — «буду», «boʻlasan» — «будешь»: ruscha ham shaxsga qarab oʻzgaradi.`,`Oʻzbekcha «shanba kuni» — ruscha «в субботу»: «в» oldin turadi, «kuni» yoʻq. «Bir haftadan keyin» — «через неделю»: «через» soʻzdan oldin turadi.`];
const compEn=[`English «I will read» is Russian «Я буду читать»: «буду» is like «will». But «буду» changes with the person (буду, будешь, будет …), and «will» does not. «I read» is «Я читаю» (now), «I will read» is «Я буду читать» (later).`,`English «in a week» is «через неделю»: «через» comes before the word. English «on Saturday» is «в субботу».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Закончите","Tugating","Finish"],["Скажите","Ayting","Say"],["Смотрите","Qarang","Look"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Toʻgʻrilang","Correct"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Расскажите","Gapirib bering","Tell"],["в скобках","qavs ichida","in brackets"],["по порядку","tartib bilan","in order"],["список","roʻyxat","the list"],["карточка","kartochka","the card"],["ошибка","xato","a mistake"],["предложение","gap","a sentence"],["реплика","replika","a line (of a dialogue)"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"],["по образцу","namuna boʻyicha","by the model"],["Да, так / Нет, не так","Ha, shunday / Yoʻq, unday emas","Yes, that is right / No, that is not right"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA="Будущее время: быть → я буду · ты будешь · он, она будет · мы будем · вы будете · они будут + инфинитив (читать, идти, работать)";
const FORMULA_RU=FORMULA,FORMULA_UZ=FORMULA,FORMULA_EN=FORMULA;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Навруз","Navroʻz","Navruz"),NT("Навруз — весенний праздник, 21 марта. Поэтому говорят: «Весной будет Навруз».","Navroʻz — bahor bayrami, 21-mart. Shuning uchun aytiladi: «Весной будет Навруз» («Bahorda Navroʻz boʻladi»).","Navruz is a spring holiday, 21 March. So people say: «Весной будет Навруз» («In spring there will be Navruz»)."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут — всегда на первом слоге; за́втра, послеза́втра, че́рез, суббо́ту, неде́ле, ле́том, зимо́й, весно́й, о́сенью.","Urgʻu: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут — doim birinchi boʻgʻinda; за́втра, послеза́втра, че́рез, суббо́ту, неде́ле, ле́том, зимо́й, весно́й, о́сенью.","The stress: бу́ду, бу́дешь, бу́дет, бу́дем, бу́дете, бу́дут — always on the first syllable; за́втра, послеза́втра, че́рез, суббо́ту, неде́ле, ле́том, зимо́й, весно́й, о́сенью.")}</li>
<li>${NT("Читаем: «завтра» — [за́фтра], «послезавтра» — [послеза́фтра].","Oʻqiladi: «завтра» — [за́фтра], «послезавтра» — [послеза́фтра]; «в» harfi «т» dan oldin [ф] kabi eshitiladi. Yozilishi esa: завтра, послезавтра.","It is read: «завтра» — [за́фтра], «послезавтра» — [послеза́фтра]; «в» before «т» sounds like [ф]. It is written: завтра, послезавтра.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of the instructions of this lesson.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Буду, будешь …","1. Буду, будешь …","1. Буду, будешь …")}
${P("Чтобы сказать, что будет потом, берём «быть» в будущем: «я буду, ты будешь …» + действие (инфинитив): «Завтра я буду читать». Если действия нет — место: «Завтра я буду дома».","Keyinroq nima boʻlishini aytish uchun «быть» ning kelasi zamon shaklini olamiz: «я буду, ты будешь …» + harakat (инфинитив): «Завтра я буду читать» («Ertaga men oʻqiyman»). Harakat boʻlmasa — joy: «Завтра я буду дома» («Ertaga men uyda boʻlaman»). «Буду» dan keyin fe'l oʻzgarmaydi: «буду читать», «будешь читать», «будем читать».","To say what will be later, take «быть» in the future: «я буду, ты будешь …» + an action (the infinitive): «Завтра я буду читать» («Tomorrow I will read»). If there is no action — a place: «Завтра я буду дома» («Tomorrow I will be at home»). After «буду» the verb does not change: «буду читать», «будешь читать», «будем читать».")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${TBL([["Кто?","Kim?","Who?"],["Быть","«Быть»","«Быть»"],["Пример","Misol","Example"]],[[["я","men","I"],"буду","Завтра я буду дома."],[["ты","sen","you"],"будешь","Ты будешь дома?"],[["он, она","u","he, she"],"будет","Нодира будет в университете."],[["мы","biz","we"],"будем","Мы будем гулять."],[["вы","siz; sizlar","you (formal or plural)"],"будете","Вы будете дома?"],[["они","ular","they"],"будут","Они будут читать."]])}
${P("«Не» ставим перед «буду»: «Я не буду дома». Ответ на вопрос: «Да, буду.» или «Нет, не буду.» Если спрашивают нескольких людей («вы»), отвечаем «Да, будем.»","«Не» «буду» dan oldin qoʻyiladi: «Я не буду дома» («Men uyda boʻlmayman»). Savolga javob: «Да, буду.» yoki «Нет, не буду.» Bir nechta odamga soʻrashsa («вы»), «Да, будем.» deb javob beramiz.","«Не» goes before «буду»: «Я не буду дома» («I will not be at home»). The answer to a question: «Да, буду.» or «Нет, не буду.» If several people are asked («вы»), we answer «Да, будем.»")}
${HD("h3","","2. Когда?","2. Когда?","2. Когда?")}
${P("На вопрос «когда?» отвечают словами времени. Одни слова стоят одни (завтра), к другим нужен «в», «на» или «через».","«Когда?» (qachon?) soʻroqqa vaqt soʻzlari bilan javob beriladi. Baʼzilari yolgʻiz turadi (завтра), baʼzilariga «в», «на» yoki «через» kerak.","The question «когда?» (when?) is answered with time words. Some stand alone (завтра), others need «в», «на» or «через».")}
${TBL([["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[[["завтра, послезавтра","ertaga, indin","tomorrow, the day after tomorrow"],"Послезавтра я буду в школе."],[["в + день","в + kun","в + the day"],"В субботу я буду в парке."],[["в выходные","dam olish kunlari","at the weekend"],"В выходные мы будем дома."],[["на этой неделе","shu haftada","this week"],"На этой неделе я буду читать."],[["через + время","через + vaqt","через + a time"],"Урок будет через час."],[["летом, зимой, весной, осенью","yozda, qishda, bahorda, kuzda","in summer, winter, spring, autumn"],"Летом мы будем гулять."]])}
${P("День недели после «в»: -а → -у (среда → в среду, пятница → в пятницу, суббота → в субботу); остальные — без перемены (в понедельник, в четверг, в воскресенье); вторник → во вторник. «На этой неделе» — готовая фраза, так говорят.","«в» dan keyin kun nomi: -а → -у (среда → в среду, пятница → в пятницу, суббота → в субботу); qolganlari oʻzgarmaydi (в понедельник, в четверг, в воскресенье); вторник → во вторник. «На этой неделе» — tayyor ibora, shunday deyishadi.","A day after «в»: -а → -у (среда → в среду, пятница → в пятницу, суббота → в субботу); the others do not change (в понедельник, в четверг, в воскресенье); вторник → во вторник. «На этой неделе» is a ready phrase, this is how people say it.")}
${HD("h3","","3. Через …","3. Через …","3. Через …")}
${P("«Через» показывает, сколько времени пройдёт: «через час». После «через» слово такое же, как после «в» (час, минуту, неделю, месяц). С числом — как в уроке «Сколько времени?»: 2–4 — часа, минуты; 5 и больше — часов, минут.","«Через» qancha vaqt oʻtishini koʻrsatadi: «через час» (bir soatdan keyin). «Через» dan keyin soʻz «в» dan keyingi kabi: час, минуту, неделю, месяц. Son bilan — «Который час?» darsidagidek: 2–4 — часа, минуты; 5 va undan koʻp — часов, минут.","«Через» shows how much time will pass: «через час» (in an hour). After «через» the word is the same as after «в» (час, минуту, неделю, месяц). With a number — as in the lesson «What time is it?»: 2–4 — часа, минуты; 5 and more — часов, минут.")}
<p class="ru">${fmt("через час · через два часа · через минуту · через пять минут · через неделю · через месяц")}</p>
${HD("h3","","4. Вопрос и ответ","4. Savol va javob","4. Question and answer")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— Когда ты будешь дома?","— Завтра."],["— Ты будешь дома в субботу?","— Да, буду."],["— Вы будете в кафе завтра?","— Нет, не будем."]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Послезавтра» — одно слово. «На этой неделе» — три слова. «Не буду» — два слова.","«Послезавтра» — bitta soʻz. «На этой неделе» — uchta soʻz. «Не буду» — ikkita soʻz.","«Послезавтра» — one word. «На этой неделе» — three words. «Не буду» — two words.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю шесть форм: буду, будешь, будет, будем, будете, будут.","Men oltita shaklni bilaman: буду, будешь, будет, будем, будете, будут.","I know the six forms: буду, будешь, будет, будем, будете, будут.")}</li>
<li>${NT("Я говорю: «Завтра я буду дома», «В субботу мы будем гулять» и спрашиваю: «Когда ты будешь дома?»","Men «Завтра я буду дома», «В субботу мы будем гулять» deyman va «Когда ты будешь дома?» deb soʻrayman.","I say «Завтра я буду дома», «В субботу мы будем гулять» and ask «Когда ты будешь дома?»")}</li>
<li>${NT("Я знаю: завтра, послезавтра, в субботу, на этой неделе, через час, летом.","Men bilaman: завтра, послезавтра, в субботу, на этой неделе, через час, летом.","I know: завтра, послезавтра, в субботу, на этой неделе, через час, летом.")}</li>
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

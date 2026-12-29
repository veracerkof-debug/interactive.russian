/* Теория урока A1-11.4 (итог модуля A1-11 «Планы» и A1): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула будущего времени (для всех уроков модуля A1-11), дословно
const FUT=`Будущее время: быть → я буду · ты будешь · он, она будет · мы будем · вы будете · они будут + инфинитив (читать, идти, работать)`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Рассказать о себе: что вы делали вчера («Вчера я был дома»), что делаете сегодня («Сегодня я читаю») и что будете делать завтра («Завтра я буду в Ташкенте»). Сказать вежливо: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!». Повторить весь A1.";
const goalUz="Oʻzingiz haqingizda gapirish: kecha nima qildingiz («Вчера я был дома»), bugun nima qilyapsiz («Сегодня я читаю») va ertaga nima qilasiz («Завтра я буду в Ташкенте»). Odob bilan soʻrash: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!». A1 darajasining hammasini takrorlash.";
const goalEn="To tell about yourself: what you did yesterday («Вчера я был дома»), what you do today («Сегодня я читаю») and what you will do tomorrow («Завтра я буду в Ташкенте»). To ask politely: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!». To review the whole level A1.";
const compUz=["Oʻzbekchada «ertaga oʻqiyman» deymiz: hozirgi va kelasi zamon shakli bir xil. Ruscha kelasi zamonda «быть» keladi: «Завтра я буду читать».","«Давайте гулять!» — oʻzbekcha «Keling, sayr qilaylik!»; «Дайте, пожалуйста» — «Iltimos, bering»."];
const compEn=["English says «I will read» — «will» is a separate word. Russian does it with the verb «быть»: «Я буду читать». The verb «быть» changes by person: буду, будешь, будет …","«Давайте гулять!» means «Let's walk!»; «Дайте, пожалуйста» means «Give me, please»."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Это итог модуля «Планы» и всего A1. Нужные формы даны здесь готовыми моделями.`,`Bu «Планы» moduli va butun A1 yakuni. Kerakli shakllar bu yerda tayyor modellar bilan berilgan.`,`This is the review of the module «Планы» and of the whole level A1. All the forms you need are given here as ready models.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новые слова — только каникулы и «о себе». Остальные слова вы уже знаете.","Yangi soʻzlar — faqat каникулы va «о себе». Qolgan soʻzlarni siz bilasiz.","New words — only каникулы and «о себе». You already know the other words.")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение на первом слоге: будет, будем, будут, будешь, будете; дайте. Ударение на последнем: скажите, вчера. «Давайте» — давайте.","Urgʻu birinchi boʻgʻinda: будет, будем, будут, будешь, будете; дайте. Oxirgi boʻgʻinda: скажите, вчера. «Давайте» — давайте.","Stress on the first syllable: будет, будем, будут, будешь, будете; дайте. On the last: скажите, вчера. «Давайте» — давайте.")}</li>
<li>${NT("«Давайте гулять!» — готовая фраза: мы говорим так, когда хотим гулять вместе.","«Давайте гулять!» — tayyor ibora: birgalikda biror ish qilishni taklif qilishda shunday deyiladi.","«Давайте гулять!» is a ready phrase: it is how you suggest doing something together.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Вчера, сегодня, завтра","1. Вчера, сегодня, завтра","1. Вчера, сегодня, завтра")}
${P("Три времени — три формы глагола. Слово «вчера», «сегодня» или «завтра» показывает, какую форму взять.","Uch zamon — feʼlning uch shakli. «Вчера», «сегодня», «завтра» soʻzlari qaysi shaklni olishni koʻrsatadi.","Three times — three forms of the verb. The words «вчера», «сегодня», «завтра» show which form to take.")}
${TBL([["Когда","Qachon","When"],["Форма","Shakl","Form"],["Модель","Model","Model"]],[["вчера",["−ть → −л, −ла, −ли; был, была, были","−ть → −л, −ла, −ли; был, была, были"],"Вчера я был дома. Нодира читала. Мы гуляли."],["сегодня",["читаю, читает, читаем …","читаю, читает, читаем …"],"Сегодня Ахмад читает. Я дома."],["завтра",["буду, будешь, будет … + инфинитив","буду, будешь, будет … + the infinitive"],"Завтра я буду читать. Мы будем дома."]])}
${HD("h3","","2. Будущее время: буду + инфинитив","2. Kelasi zamon: буду + инфинитив","2. The future: буду + the infinitive")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FUT)}</div>
${P("Слово «быть» меняется: я буду, ты будешь … Второй глагол — инфинитив: «Я буду читать». «Я буду работать».","«Быть» feʼli shaxsga qarab oʻzgaradi, ikkinchi feʼl esa инфинитив boʻlib qoladi: «Я буду читать». Har qanday feʼlga shunday.","The verb «быть» changes by person, the second verb stays an infinitive: «Я буду читать». It is the same for any verb.")}
${TBL([["Кто","Kim","Who"],["Модель","Model","Model"]],[["я","Я буду читать."],["ты","Ты будешь работать?"],["он, она","Он будет играть в футбол. Она будет дома."],["мы","Мы будем гулять в парке."],["вы","Вы будете в Ташкенте?"],["они","Они будут работать."]])}
${NOTE(BT("Не буду","Не буду","Not"),MT("«Не» стоит перед «буду»: Я не буду читать. Нодира не будет дома. Одно «быть» тоже меняется: «Завтра я буду в Ташкенте».","«Не» «буду» dan oldin turadi: Я не буду читать. Нодира не будет дома. Yolgʻiz «быть» ham shunday oʻzgaradi: «Завтра я буду в Ташкенте».","«Не» stands before «буду»: Я не буду читать. Нодира не будет дома. «Быть» alone also changes this way: «Завтра я буду в Ташкенте»."))}
${compare}
${HD("h3","","3. Скажите, дайте, давайте, можно","3. Скажите, дайте, давайте, можно","3. Скажите, дайте, давайте, можно")}
${P("Это готовые фразы. С учителем говорим «вы».","Bular iltimos uchun tayyor iboralar. Notanish odam va oʻqituvchi bilan «siz» deymiz.","These are ready phrases for a request. With a stranger and with a teacher we say «вы».")}
${TBL([["Фраза","Ibora","Phrase"],["Модель","Model","Model"]],[[["Скажите, пожалуйста, …?","Скажите, пожалуйста, …? (savol)","Скажите, пожалуйста, …? (a question)"],"Скажите, пожалуйста, где касса?"],[["Дайте, пожалуйста, …","Дайте, пожалуйста, … (nimadir soʻraymiz)","Дайте, пожалуйста, … (we ask for something)"],"Дайте, пожалуйста, билет."],[["Давайте + инфинитив!","Давайте + инфинитив! (keling …)","Давайте + the infinitive! (let's …)"],"Давайте гулять! Давайте читать вместе!"],[["Можно + инфинитив?","Можно + инфинитив? (ruxsat soʻraymiz)","Можно + the infinitive? (we ask permission)"],"Можно фотографировать? Можно здесь сидеть?"]])}
${HD("h2","part","Часть 3. Итог A1","3-qism. A1 darajasi yakuni","Part 3. A1 review")}
${P("Все формы A1 вместе. Новых форм здесь нет.","A1 darajasining barcha shakllari bir sahifada. Yangi shakllar yoʻq.","All the forms of level A1 on one page. There are no new forms here.")}
${TBL([["Вопрос","Savol","Question"],["Форма","Shakl","Form"],["Модель","Model","Model"]],[["Где?","«в», «на», «о» + -е","в школе · на работе · о музыке"],["Куда?","«в», «на» + -а → -у · -я → -ю","в школу · на работу · в парк"],["Нет, много, без, для …","родительный: -а/-я · -ы/-и","нет книги · много чая · чай без сахара"],["Кому?","я → мне · ты → тебе · он → ему · она → ей · мы → нам · вы → вам · они → им","Мне нравится чай. Ему 12 лет."],["С кем?","«с» + -ом/-ем · -ой/-ей","с другом · с мамой · работать врачом"]])}
${TBL([["Модуль","Modul","Module"],["Модель","Model","Model"]],[["A1-6 Куда?","Я иду в школу. Мы едем на автобусе."],["A1-7 Время","Сейчас три часа. Во вторник. Сегодня первое июня."],["A1-8 Было","Вчера я был дома. Нодира читала."],["A1-9 Есть и нет","У меня нет книги. Чай без сахара."],["A1-10 Мне и с кем","Мне нравится чай. Я гуляю с другом."],["A1-11 Планы","Завтра я буду дома. Давайте гулять!"]])}
${HD("h2","part","Часть 4. Расскажите о себе","4-qism. Oʻzingiz haqingizda gapirib bering","Part 4. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «Вчера я был дома», «Сегодня я читаю», «Завтра я буду в парке».","Men «Вчера я был дома», «Сегодня я читаю», «Завтра я буду в парке» deya olaman.","I can say «Вчера я был дома», «Сегодня я читаю», «Завтра я буду в парке».")}</li>
<li>${NT("Я знаю: буду, будешь, будет, будем, будете, будут + инфинитив.","Men bilaman: буду, будешь, будет, будем, будете, будут + инфинитив.","I know: буду, будешь, будет, будем, будете, будут + the infinitive.")}</li>
<li>${NT("Я могу сказать: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!».","Men soʻray olaman: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!».","I can ask: «Скажите, пожалуйста …», «Дайте, пожалуйста …», «Давайте гулять!».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым. «Тест»: тест урока, «Итог A1» (20 вопросов) и «Формат ТРКИ» — без подсказок.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida. «Test»: dars testi, «A1 darajasi yakuni» (20 ta savol) va «TRKI formati» — maslahatsiz.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one. «Test»: the lesson test, the «A1 review» (20 questions) and the «TRKI format», without hints.`)}</li></ol>
`;
};

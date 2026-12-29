/* Теория урока A2-6.3 «Сколько тебе лет?» (модуль A2-6 «Кому?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Узнать и сказать возраст: «Мне 21 год», «Алишеру 12 лет», «Сколько тебе лет?», «Сколько лет Ахмаду?». Выбрать слово год, года или лет по последней цифре. Сказать, сколько лет было вчера и будет завтра. Сказать «кому?» для имён и членов семьи: Нодире, Алишеру, маме.`;
const goalUz=`Yoshni soʻrash va aytish: «Мне 21 год», «Алишеру 12 лет», «Сколько тебе лет?», «Сколько лет Ахмаду?». Oxirgi raqamga qarab год, года yoki лет ni tanlash. Kecha necha yosh boʻlgani va ertaga necha yosh boʻlishini aytish. Ism va oila aʼzolari uchun «кому?» (kimga?) ni aytish: Нодире, Алишеру, маме.`;
const goalEn=`To ask and say age: «Мне 21 год», «Алишеру 12 лет», «Сколько тебе лет?», «Сколько лет Ахмаду?». To choose год, года or лет by the last digit. To say how old someone was yesterday and will be tomorrow. To say «кому?» (to whom?) for names and family members: Нодире, Алишеру, маме.`;
const compUz=[`Oʻzbek tilida: «Men 21 yoshdaman» — «men» ega. Ruscha «Мне 21 год» boshqacha: «мне» — «kimga?» (menga). «Я 21 год» deb boʻlmaydi.`,`Oʻzbek tilida son bilan «yosh» oʻzgarmaydi: 21 yosh, 22 yosh, 25 yosh. Ruscha soʻz oʻzgaradi: 21 год, 22 года, 25 лет. Oxirgi raqamga qarang.`,`Oʻzbek tilida ism oʻzgarmaydi: «Alisher 12 yoshda». Ruscha ism «кому?» shaklida turadi: «Алишеру 12 лет». «-ga» boshqa gapda: «Alisherga kitob kerak» — «Алишеру нужна книга».`,`Savol: «Yoshing nechada?» — ruscha «Сколько тебе лет?». Sizga («siz») — «Сколько вам лет?».`];
const compEn=[`English: «I am 21» — «I» is the subject. Russian «Мне 21 год» is different: «мне» is «to me» (кому?). You cannot say «Я 21 год».`,`In English «years» is the same after any number. In Russian the word changes: 21 год, 22 года, 25 лет. Look at the last digit.`,`In Uzbek the name does not change: «Alisher 12 yoshda». In Russian the name is in the «кому?» form: «Алишеру 12 лет» (not «Алишер 12 лет»).`,`The question: «How old are you?» — «Сколько тебе лет?» (to a friend, a child). To «вы» (a doctor, an official): «Сколько вам лет?».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Смотрите","Qarang","Look at"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_UZ="«Кому? Чему?» = kimga? nimaga? — подруге = dugonaga, брату = akaga, детям = bolalarga: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_EN="«Кому? Чему?» = to whom? to what? — подруге = to a friend (f.), брату = to a brother, детям = to children: -е / -у / -ю / -ам / -ям.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Чай гостю","Mehmonga choy","Tea for a guest"),NT("Когда дома гость или день рождения, сразу — чай. Хозяйка говорит: «Marhamat!» — это по-узбекски «пожалуйста, угощайтесь».","Uyga mehmon kelsa yoki tugʻilgan kun boʻlsa, darrov choy qoʻyiladi. Mezbon aytadi: «Marhamat!» — bu «iltimos, tortinmang» degani.","When a guest comes or it is a birthday, tea comes at once. The host says: «Marhamat!» — in Uzbek it means «please, help yourself»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение. Имена: Алише́ру, Ноди́ре, Ахма́ду, Ержа́ну, Дани́лу, А́нне, Са́ше, Мари́и. Семья: ма́ме, па́пе, ба́бушке, де́душке, бра́ту, сестре́. Слова: ско́лько, го́да, бы́ло, бу́дет. Слова с одним слогом знака не имеют: год, лет, мне, вам.","Urgʻu. Ismlar: Алише́ру, Ноди́ре, Ахма́ду, Ержа́ну, Дани́лу, А́нне, Са́ше, Мари́и. Oila: ма́ме, па́пе, ба́бушке, де́душке, бра́ту, сестре́. Soʻzlar: ско́лько, го́да, бы́ло, бу́дет. Bir boʻgʻinli soʻzlarda belgi yoʻq: год, лет, мне, вам.","Stress. Names: Алише́ру, Ноди́ре, Ахма́ду, Ержа́ну, Дани́лу, А́нне, Са́ше, Мари́и. Family: ма́ме, па́пе, ба́бушке, де́душке, бра́ту, сестре́. Words: ско́лько, го́да, бы́ло, бу́дет. One-syllable words have no mark: год, лет, мне, вам.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
<p>${NT("Инструкции к заданиям — это команды на «вы»: Читайте! Напишите! Выберите! Вы уже знаете эти формы.","Topshiriqlar sizga «вы» da murojaat qiladi: Читайте! Напишите! Выберите! Bu shakllarni bilasiz.","The tasks speak to you with «вы»: Читайте! Напишите! Выберите! You know these forms.")}</p>
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Мне 21 год","1. Мне 21 год","1. Мне 21 год")}
${P("По-русски возраст — это «кому?»: не «я 21», а «мне 21 год». Вы это знаете: мне, тебе, ему, ей, нам, вам, им. Вопрос: «Сколько тебе лет?» — «Мне 12 лет.» В вопросе всегда «лет».","Ruschada yosh — «кому?» (kimga?): «я 21» emas, «мне 21 год». Buni bilasiz: мне, тебе, ему, ей, нам, вам, им. Savol: «Сколько тебе лет?» — «Мне 12 лет.» Savolda doim «лет».","In Russian age is «кому?»: not «я 21», but «мне 21 год». You know this: мне, тебе, ему, ей, нам, вам, им. The question: «Сколько тебе лет?» — «Мне 12 лет.» In the question it is always «лет».")}
${TBL([["Кому?","Kimga?","Кому?"],["Пример","Misol","Example"]],[["мне","Мне 21 год."],["тебе","Сколько тебе лет? Тебе 12 лет."],["ему","Ему 22 года."],["ей","Ей 15 лет."],["вам","Сколько вам лет? (врач — «вы»)"]])}
${HD("h3","","2. Алишеру 12 лет","2. Алишеру 12 лет","2. Алишеру 12 лет")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Вместо «мне, ему, ей» можно назвать человека. Тогда имя тоже отвечает на вопрос «кому?»: Алишеру 12 лет, Нодире 21 год. Образцы — таблица. Учите готовыми формами.","«Мне, ему, ей» oʻrniga odamning ismini aytish mumkin. Unda ism ham «кому?» savoliga javob beradi: Алишеру 12 лет, Нодире 21 год. Namuna — jadval. Tayyor shakllarni yodlang.","Instead of «мне, ему, ей» you can name the person. Then the name also answers «кому?»: Алишеру 12 лет, Нодире 21 год. The models are in the table. Learn the forms as ready words.")}
${TBL([["Кто? → кому?","Kim? → kimga?","Кто? → кому?"],["Пример","Misol","Example"]],[[["-а → -е","-а → -е","-а → -е"],"Нодира → Нодире, Анна → Анне, Саша → Саше, мама → маме, папа → папе, сестра → сестре, бабушка → бабушке, дедушка → дедушке"],[["мужской род + -у","erkak: + -у","masculine: + -у"],"Алишер → Алишеру, Ахмад → Ахмаду, Ержан → Ержану, Данил → Данилу, брат → брату"],[["-ия → -ии (готовая форма)","-ия → -ии (tayyor shakl)","-ия → -ии (ready form)"],"Мария → Марии"]])}
${P("В вопросе имя тоже в форме «кому?»: «Сколько лет Алишеру?» — не «Сколько лет Алишер?». Мужские имена на согласную берут -у (Алишеру); женские и «мама, папа» — -е (Нодире, маме).","Savolda ham ismni «кому?» shaklida ayting: «Сколько лет Алишеру?» — «Сколько лет Алишер?» emas. Undoshga tugagan erkak ismlar -у oladi (Алишеру); ayol ismlari va «мама, папа» — -е (Нодире, маме).","In the question too, put the name in the «кому?» form: «Сколько лет Алишеру?» — not «Сколько лет Алишер?». Masculine names ending in a consonant take -у (Алишеру); feminine names and «мама, папа» take -е (Нодире, маме).")}
${HD("h3","","3. Год, года, лет","3. Год, года, лет","3. Год, года, лет")}
${P("После числа слово меняется. Смотрите на последнюю цифру (вы это знаете из урока о числах). Исключение: 11, 12, 13, 14 — всегда «лет».","Sondan keyin soʻz oʻzgaradi. Oxirgi raqamga qarang (buni sonlar darsidan bilasiz). Istisno: 11, 12, 13, 14 — doim «лет».","After a number the word changes. Look at the last digit (you know this from the lesson on numbers). The exception: 11, 12, 13, 14 — always «лет».")}
${TBL([["Последняя цифра","Oxirgi raqam","Last digit"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[[["1","1","1"],"год","21 год, 31 год, 71 год"],[["2, 3, 4","2, 3, 4","2, 3, 4"],"года","22 года, 23 года, 24 года"],[["0, 5–9","0, 5–9","0, 5–9"],"лет","20 лет, 25 лет, 48 лет"],[["11–14","11–14","11–14"],"лет","11 лет, 12 лет, 14 лет"]])}
${HD("h3","","4. Вчера было, завтра будет","4. Вчера было, завтра будет","4. Вчера было, завтра будет")}
${P("Вчера — «было», завтра — «будет». Остальное то же: «кому?», число, год/года/лет. Сегодня говорим без «было»: «Ему сегодня 22 года.» Слова «день рождения» вы знаете: «Сегодня день рождения Ержана.» В уроке «вчера было» — это возраст до дня рождения: у Ахмада сегодня день рождения.","Вчера — «было», завтра — «будет». Qolgani oʻsha: «кому?», son, год/года/лет. Bugun «было» ishlatilmaydi: «Ему сегодня 22 года.» «День рождения» soʻzlarini bilasiz: «Сегодня день рождения Ержана.» Darsda «вчера было» — tugʻilgan kundan oldingi yosh: Ahmadning bugun tugʻilgan kuni. (Boshqa kunlarda kecha ham oʻsha yosh.)","Вчера — «было», завтра — «будет». The rest is the same: «кому?», the number, год/года/лет. For today there is no «было»: «Ему сегодня 22 года.» You know the words «день рождения»: «Сегодня день рождения Ержана.» In this lesson «вчера было» is the age before the birthday: today is Ahmad's birthday. (On other days, yesterday the age was the same.)")}
${TBL([["Когда","Qachon","When"],["Пример","Misol","Example"]],[["вчера","Вчера Ахмаду было 21 год."],["сегодня","Сегодня ему 22 года."],["завтра","Завтра Алишеру будет 13 лет."]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Число пишут цифрами: 21 год. Слово — отдельно: «Нодире 21 год.» В конце — точка, в вопросе — «?»: «Сколько тебе лет?»","Son raqam bilan yoziladi: 21 год. Soʻz — alohida: «Нодире 21 год.» Oxirida — nuqta, savolda — «?»: «Сколько тебе лет?»","The number is written with digits: 21 год. The word is separate: «Нодире 21 год.» A full stop at the end, «?» in a question: «Сколько тебе лет?»")}</li>
<li>${NT("Не пишите «Я 21 год», «Алишер 12 лет», «21 лет», «22 год». Правильно: «Мне 21 год», «Алишеру 12 лет», «21 год», «22 года».","«Я 21 год», «Алишер 12 лет», «21 лет», «22 год» deb yozmang. Toʻgʻrisi: «Мне 21 год», «Алишеру 12 лет», «21 год», «22 года».","Do not write «Я 21 год», «Алишер 12 лет», «21 лет», «22 год». Correct: «Мне 21 год», «Алишеру 12 лет», «21 год», «22 года».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю о возрасте: «Мне 21 год», «Тебе 12 лет», «Сколько вам лет?».","Men yosh haqida aytaman: «Мне 21 год», «Тебе 12 лет», «Сколько вам лет?».","I speak about age: «Мне 21 год», «Тебе 12 лет», «Сколько вам лет?».")}</li>
<li>${NT("Я называю человека: «Алишеру 12 лет», «Нодире 21 год», «Маме 45 лет».","Men odamning ismini aytaman: «Алишеру 12 лет», «Нодире 21 год», «Маме 45 лет».","I name the person: «Алишеру 12 лет», «Нодире 21 год», «Маме 45 лет».")}</li>
<li>${NT("Я выбираю год, года или лет по последней цифре; 11–14 — «лет».","Men oxirgi raqamga qarab год, года yoki лет ni tanlayman; 11–14 — «лет».","I choose год, года or лет by the last digit; 11–14 — «лет».")}</li>
<li>${NT("Я говорю: «Вчера … было …», «Завтра … будет …».","Men aytaman: «Вчера … было …», «Завтра … будет …».","I say: «Вчера … было …», «Завтра … будет …».")}</li>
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

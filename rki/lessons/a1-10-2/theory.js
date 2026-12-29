/* Теория урока A1-10.2 «Мне 12 лет / Мне холодно / Мне интересно» (модуль A1-10 «Мне и с кем»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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

const goalRu=`Сказать, сколько вам лет и сколько лет другим («Мне 12 лет», «Ей 21 год»). Сказать, как вам («Мне холодно», «Нам весело») и спросить: «Как тебе здесь?» Знать семь форм: мне, тебе, ему, ей, нам, вам, им.`;
const goalUz=`Yoshingizni va boshqalarning yoshini aytish («Мне 12 лет», «Ей 21 год»). Holatingizni aytish («Мне холодно», «Нам весело») va soʻrash: «Как тебе здесь?» Yettita shaklni bilish: мне, тебе, ему, ей, нам, вам, им.`;
const goalEn=`To say how old you are and how old others are («Мне 12 лет», «Ей 21 год»). To say how you feel («Мне холодно», «Нам весело») and to ask: «Как тебе здесь?» To know seven forms: мне, тебе, ему, ей, нам, вам, им.`;
const compUz=[`Oʻzbek tilida ham holat «-ga» bilan aytiladi: «menga issiq», «menga qiziq» — ruscha «Мне жарко», «Мне интересно». Yosh esa boshqacha: «Men 12 yoshdaman» — ruscha «Мне 12 лет» («мне» — «men» emas, «kimga?»).`,`Ruschada «я» bilan aytilmaydi. Xato: «Я холодно», «Я 12 лет». Toʻgʻrisi: «Мне холодно», «Мне 12 лет».`];
const compEn=[`In English you say «I am cold», «I am 12», «I am bored» with «am». In Russian there is no «am»: «Мне холодно» is, word for word, «to me cold». The person is in the dative: мне, тебе, ему …`,`Common mistakes: «Я холодно», «Я 12 лет», «Меня скучно». Say: «Мне холодно», «Мне 12 лет», «Мне скучно».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// русские слова инструкций с переводом: [ru, uz, en]
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Закончите","Tugating","Finish"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Скажите","Ayting","Say"],["Расскажите","Gapirib bering","Tell"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильный","toʻgʻri","correct"],["ошибка","xato","a mistake"],["предложение","gap","a sentence"],["реплика","replika","a line (of a dialogue)"],["в скобках","qavs ichida","in brackets"],["готовый","tayyor","ready"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["Вставьте","Qoʻying (yozing)","Insert"],["карточка","kartochka","a card"],["А спрашивает, Б отвечает","A soʻraydi, B javob beradi","A asks, B answers"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Для возраста и состояния — дательный падеж: я → мне · ты → тебе · он → ему · она → ей · мы → нам · вы → вам · они → им";
const FORMULA_UZ="Yosh va holat haqida — joʻnalish kelishigi (дательный падеж): я → мне · ты → тебе · он → ему · она → ей · мы → нам · вы → вам · они → им";
const FORMULA_EN="For age and state — the dative case (дательный падеж): я → мне · ты → тебе · он → ему · она → ей · мы → нам · вы → вам · они → им";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Чай и хлеб","Choy va non","Tea and bread"),NT("В Узбекистане гостю сразу предлагают чай и хлеб: «Marhamat!» — «Пожалуйста!», в ответ: «Rahmat!» — «Спасибо!». Младший брат зовёт старшую сестру «opa»; по-русски в диалоге просто имя: «Нодира».","Oʻzbekistonda mehmonga darrov choy va non taklif qilishadi: «Marhamat!» — ruscha «Пожалуйста!», javobi: «Rahmat!» — ruscha «Спасибо!». Ukasi opasini «opa» deb chaqiradi; ruscha dialogda esa oddiy ism: «Нодира».","In Uzbekistan a guest is at once offered tea and bread: «Marhamat!» — «Пожалуйста!», and the answer is «Rahmat!» — «Спасибо!». A younger brother calls his older sister «opa»; in the Russian dialogue it is just the name: «Нодира»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Слова «мне, тебе, ему, ей, вам, холодно, жарко, интересно, весело» вы уже знаете. Новое здесь: нам, им, тепло, скучно, «Как тебе?».","«мне, тебе, ему, ей, вам, холодно, жарко, интересно, весело» soʻzlarini bilasiz. Bu yerda yangilari: нам, им, тепло, скучно, «Как тебе?».","You already know «мне, тебе, ему, ей, вам, холодно, жарко, интересно, весело». New here: нам, им, тепло, скучно, «Как тебе?».")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: тебе́, ему́, хо́лодно, жа́рко, те́пло, ску́чно, интере́сно, ве́село. В словах «мне, ей, нам, вам, им» один слог — знака ударения нет.","Urgʻu: тебе́, ему́, хо́лодно, жа́рко, те́пло, ску́чно, интере́сно, ве́село. «мне, ей, нам, вам, им» soʻzlarida bitta boʻgʻin — urgʻu belgisi yoʻq.","The stress: тебе́, ему́, хо́лодно, жа́рко, те́пло, ску́чно, интере́сно, ве́село. The words «мне, ей, нам, вам, им» have one syllable: no stress mark.")}</li>
<li>${NT("«Ску́чно» читается [ску́шна]: «чн» — как «шн». Так говорят: слушайте и повторяйте.","«Ску́чно» [ску́шна] deb oʻqiladi: «чн» — «шн» kabi. Shunday aytishadi: tinglang va takrorlang.","«Ску́чно» is read [ску́шна]: «чн» sounds like «шн». This is how people say it: listen and repeat.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Мне, тебе, ему, ей, нам, вам, им","1. Мне, тебе, ему, ей, нам, вам, им","1. Мне, тебе, ему, ей, нам, вам, им")}
${P("Когда мы говорим о возрасте и о том, как нам («холодно», «весело»), человек стоит в особой форме — отвечает на вопрос «кому?». Это дательный падеж. Здесь нужны только семь форм местоимений.","Yosh haqida va «qanday holatda?» (sovuq, quvnoq) haqida gapirganda odam alohida shaklda turadi — «kimga?» savoliga javob beradi. Bu — joʻnalish kelishigi (дательный падеж). Bu yerda faqat olmoshlarning yettita shakli kerak.","When we speak about age and about how we feel («cold», «fun»), the person stands in a special form that answers «to whom?». This is the dative case. Here you need only seven pronoun forms.")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)}</div>
${TBL([["Кто?","Kim?","Who?"],["Кому?","Kimga?","To whom?"],["Пример","Misol","Example"]],[[["я","men","I"],"мне","Мне 12 лет. Мне холодно."],[["ты","sen","you"],"тебе","Тебе 15 лет? Тебе жарко?"],[["он","u (erkak)","he"],"ему","Ему 22 года. Ему скучно."],[["она","u (ayol)","she"],"ей","Ей 21 год. Ей интересно."],[["мы","biz","we"],"нам","Нам тепло. Нам весело."],[["вы","siz; sizlar","you (вы)"],"вам","Вам 30 лет? Вам холодно?"],[["они","ular","they"],"им","Им хорошо. Им весело."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("«Мне холодно»: человек, которому холодно или у которого столько-то лет, стоит в форме «кому?». Слова «мне, тебе, ему …» — готовые: учите их целиком. «Ты» говорят другу, «вы» — одному взрослому вежливо и нескольким людям.","«Мне холодно» — soʻzma-soʻz «menga sovuq». Sovuq qotgan yoki shuncha yoshdagi odam «kimga?» shaklida turadi. «Мне, тебе, ему …» — tayyor shakllar: butunlay yodlang. «Ты» doʻstga aytiladi, «вы» — bitta katta yoshli odamga hurmat bilan va bir necha kishiga.","«Мне холодно» is, word for word, «to me cold». The person who is cold or of a certain age stands in the form «to whom?». The words «мне, тебе, ему …» are ready ones: learn them whole. «Ты» is said to a friend; «вы» — to one adult politely and to several people."))}
${HD("h3","","2. Мне … лет","2. Мне … лет","2. Мне … лет")}
${P("Возраст — «кому + число + год / года / лет». Выбор слова — по последней цифре (это вы знаете из урока 3.5): 1 → год (21 год), 2–4 → года (22 года), 0 и 5–9 → лет (25 лет); 11–14 → лет (11 лет, 12 лет).","Yosh — «kimga + son + год / года / лет». Soʻzni oxirgi raqamga qarab tanlang (3.5-darsdan bilasiz): 1 → год (21 год), 2–4 → года (22 года), 0 va 5–9 → лет (25 лет); 11–14 → лет (11 лет, 12 лет).","Age is «to whom + number + год / года / лет». Choose the word by the last digit (you know this from lesson 3.5): 1 → год (21 год), 2–4 → года (22 года), 0 and 5–9 → лет (25 лет); 11–14 → лет (11 лет, 12 лет).")}
${P("Если человека называют по имени, имя тоже стоит в форме «кому?». Пока это готовые формы, правила нет: «так говорят». Учите их целиком.","Agar odamni ism bilan atasak, ism ham «kimga?» shaklida turadi. Hozircha bular tayyor shakllar, qoidasi yoʻq: «shunday aytishadi». Butunlay yodlang.","If we name the person, the name also stands in the form «to whom?». For now these are ready forms, there is no rule: «people say so». Learn them whole.")}
${TBL([["Кто?","Kim?","Who?"],["Кому?","Kimga?","To whom?"],["Пример","Misol","Example"]],[["Нодира","Нодире","Нодире 21 год."],["Алишер","Алишеру","Алишеру 12 лет."],["Ахмад","Ахмаду","Ахмаду 22 года."],["Анна","Анне","Анне 15 лет."],["Мария","Марии","Марии 23 года."],["Кейт","Кейт",["не меняется","oʻzgarmaydi","does not change"]],["мама · папа","маме · папе","Маме 44 года. Папе 46 лет."],["брат · друг","брату · другу","Брату 5 лет. Другу 15 лет."]])}
${HD("h3","","3. Мне холодно","3. Мне холодно","3. Мне холодно")}
${P("Слово-состояние не меняется: «Мне холодно», «Ему холодно», «Нам холодно». Меняется только форма «кому?».","Holat soʻzi oʻzgarmaydi: «Мне холодно», «Ему холодно», «Нам холодно». Faqat «kimga?» shakli oʻzgaradi.","The state word does not change: «Мне холодно», «Ему холодно», «Нам холодно». Only the form «to whom?» changes.")}
${TBL([["Слово","Soʻz","Word"],["Значит","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[["холодно",["sovuq","cold"],"На улице снег. Мне холодно."],["жарко",["issiq","hot"],"Летом нам жарко."],["тепло",["iliq","warm"],"В кафе тепло. Нам тепло."],["скучно",["zerikdim; zerikarli","bored, boring"],"Ему скучно."],["интересно",["qiziq","interesting"],"Ей интересно."],["весело",["quvnoq","fun"],"Им весело."],["хорошо · плохо",["yaxshi · yomon","good · bad"],"Мне здесь хорошо."]])}
${compare}
${HD("h3","","4. Как тебе здесь?","4. Как тебе здесь?","4. Как тебе здесь?")}
${P("Вопрос «Как тебе здесь?» — «кому» в форме «тебе» (другу) или «вам» (вежливо или двум людям). Ответ — с «мне» или «нам».","«Как тебе здесь?» — «kimga» «тебе» shaklida (doʻstga) yoki «вам» (hurmat bilan yoki ikki kishiga). Javob — «мне» yoki «нам» bilan.","The question «Как тебе здесь?» has «to whom» in the form «тебе» (to a friend) or «вам» (politely or to two people). The answer has «мне» or «нам».")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— Как тебе здесь?","— Мне здесь хорошо."],["— Как вам в кафе?","— Нам тепло и весело."],["— Тебе холодно?","— Да, мне холодно."],["— Сколько тебе лет?","— Мне 21 год."],["— Как им там?","— Им там интересно."]])}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Мне», «Ей», «Нам» в начале предложения — с большой буквы: «Мне 12 лет.» Возраст пишем цифрами: «Ей 21 год.»","Gap boshida «Мне», «Ей», «Нам» — bosh harf bilan: «Мне 12 лет.» Yoshni raqam bilan yozamiz: «Ей 21 год.»","«Мне», «Ей», «Нам» at the start of a sentence have a capital letter: «Мне 12 лет.» We write the age in digits: «Ей 21 год.»")}</li>
<li>${NT("Вопрос — со знаком «?» в конце: «Как тебе здесь?» После «Да» — запятая: «Да, мне холодно.»","Savolning oxirida «?» yoziladi: «Как тебе здесь?» «Да» dan keyin — vergul: «Да, мне холодно.»","A question ends with «?»: «Как тебе здесь?» After «Да» — a comma: «Да, мне холодно.»")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю семь форм: мне, тебе, ему, ей, нам, вам, им.","Men yettita shaklni bilaman: мне, тебе, ему, ей, нам, вам, им.","I know the seven forms: мне, тебе, ему, ей, нам, вам, им.")}</li>
<li>${NT("Я говорю: «Мне 12 лет» и выбираю год, года или лет по числу.","Men «Мне 12 лет» deyman va год, года yoki лет ni songa qarab tanlayman.","I say «Мне 12 лет» and choose год, года or лет by the number.")}</li>
<li>${NT("Я говорю: «Мне холодно», «Нам весело» — и не говорю «Я холодно».","Men «Мне холодно», «Нам весело» deyman — «Я холодно» demayman.","I say «Мне холодно», «Нам весело» — and I do not say «Я холодно».")}</li>
<li>${NT("Я спрашиваю: «Как тебе здесь?» и отвечаю: «Мне здесь хорошо».","Men «Как тебе здесь?» deb soʻrayman va «Мне здесь хорошо» deb javob beraman.","I ask «Как тебе здесь?» and answer «Мне здесь хорошо».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

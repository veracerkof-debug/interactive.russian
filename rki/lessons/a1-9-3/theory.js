/* Теория урока A1-9.3 «Много, мало, сколько»: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,TEXT=L.text,DLGT=L.dlgT,MODELS=L.models;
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
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

const goalRu=`Сказать, много или мало: «У меня много времени», «У меня мало денег». Спросить «Сколько …?». Узнать, как меняется слово после «много», «мало», «сколько»: хлеб → хлеба, вода → воды, молоко → молока.`;
const goalUz=`«У меня много времени», «У меня мало денег» deb aytish: koʻp yoki oz. «Сколько …?» deb soʻrash. «Много», «мало», «сколько» dan keyin soʻz qanday oʻzgarishini bilish: хлеб → хлеба, вода → воды, молоко → молока.`;
const goalEn=`To say that you have a lot or a little: «У меня много времени», «У меня мало денег». To ask «Сколько …?». To learn how the word changes after «много», «мало», «сколько»: хлеб → хлеба, вода → воды, молоко → молока.`;
const compUz=[`Oʻzbek tilida «koʻp», «oz» dan keyin soʻzga kelishik qoʻshimchasi qoʻshilmaydi: koʻp suv, oz vaqt, koʻp non (koʻplik -lar boʻlishi mumkin: koʻp odamlar). Ruscha esa oʻzgaradi: много воды, мало времени, много хлеба.`,`«Qancha?» — «Сколько?». «Сколько» dan keyin ham soʻz oʻzgaradi: «Сколько воды?», «Сколько времени?».`];
const compEn=[`In English the word does not change: much water, little time, a lot of bread. In Russian it does: много воды, мало времени, много хлеба.`,`English has two words: «much» (water) and «many» (friends). Russian has one: «много». And «сколько» means both «how much?» and «how many?».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// русские слова инструкций с переводом: [ru, uz, en]
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Соедините","Bogʻlang","Match"],["Напишите","Yozing","Write"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make (a sentence)"],["Спросите","Soʻrang","Ask"],["Закончите","Tugating","Finish"],["Сравните","Solishtiring","Compare"],["Ответьте","Javob bering","Answer"],["Расскажите","Gapirib bering","Tell"],["Скажите","Ayting","Say"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильное слово","toʻgʻri soʻz","the correct word"],["в нужной форме","kerakli shaklda","in the right form"],["полное предложение","toʻliq gap","a full sentence"],["по карточке","kartochka boʻyicha","from the card"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова «много», «немного», «сколько» вы уже знаете. Новое — слово «мало», слова «у меня, у тебя…» и форма слова после «много» (вкладка «${tabN("voc")}»).`,`«Много», «немного», «сколько» soʻzlarini bilasiz. Yangi: «мало», «у меня, у тебя…» va «много» dan keyingi soʻz shakli («${tabN("voc")}» boʻlimi).`,`You already know «много», «немного», «сколько». New: the word «мало», the words «у меня, у тебя…» and the form of the word after «много» (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: хлеб — хле́ба (на том же месте), но вода́ — воды́, молоко́ — молока́: ударение уходит на окончание. У готовых слов: вре́мя — вре́мени, де́ньги — де́нег, друзья́ — друзе́й, лю́ди — люде́й.","Urgʻu: хлеб — хле́ба (oʻsha joyda), lekin вода́ — воды́, молоко́ — молока́: urgʻu oxirgi qoʻshimchaga oʻtadi. Tayyor soʻzlarda: вре́мя — вре́мени, де́ньги — де́нег, друзья́ — друзе́й, лю́ди — люде́й.","The stress: хлеб — хле́ба (the same place), but вода́ — воды́, молоко́ — молока́: the stress moves to the ending. In the ready words: вре́мя — вре́мени, де́ньги — де́нег, друзья́ — друзе́й, лю́ди — люде́й.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Много, мало, сколько + родительный падеж","1. «Много», «мало», «сколько» + родительный падеж","1. «Много», «мало», «сколько» + the genitive case")}
${P("После слов «много», «мало», «сколько» слово меняет окончание: «Много хлеба», «Мало воды», «Сколько молока?».","«Много», «мало», «сколько» soʻzlaridan keyin soʻzning oxiri oʻzgaradi: «Много хлеба», «Мало воды», «Сколько молока?».","After the words «много», «мало», «сколько» the word changes its ending: «Много хлеба», «Мало воды», «Сколько молока?».")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT("После «нет», «много», «мало», «сколько» и предлогов — родительный падеж: -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)","«нет», «много», «мало», «сколько» va predloglardan keyin — qaratqich kelishigi (родительный падеж): -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)","After «нет», «много», «мало», «сколько» and prepositions — the genitive case (родительный падеж): -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)")}</div>
${P("В этом уроке — «много», «мало», «сколько». Слово «нет» вы уже знаете из урока 9.2, а предлоги будут в уроке 9.4.","Bu darsda — «много», «мало», «сколько». «Нет» soʻzini 9.2-darsdan bilasiz, predloglar esa 9.4-darsda boʻladi.","In this lesson — «много», «мало», «сколько». You already know «нет» from lesson 9.2; the prepositions are in lesson 9.4.")}
${TBL([["Род","Jins","Gender"],["Первая форма → после «много»","Boshlangʻich shakl → «много» dan keyin","First form → after «много»"]],[[["мужской: -а / -я","erkak jinsi: -а / -я","masculine: -а / -я"],"хлеб → хлеба · чай → чая · сахар → сахара · сыр → сыра · сок → сока"],[["женский: -ы / -и","ayol jinsi: -ы / -и","feminine: -ы / -и"],"вода → воды · работа → работы"],[["средний: -а / -я","oʻrta jins: -а / -я","neuter: -а / -я"],"молоко → молока · мясо → мяса"]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",NT("Вы уже знаете такое: рубль → рубля. После «много», «мало», «сколько» слово тоже получает другое окончание. Это не нужно «понимать» — выучите: много хлеба, много воды, много молока.","Siz buni bilasiz: рубль → рубля. «Много», «мало», «сколько» dan keyin ham soʻzning oxiri oʻzgaradi. Buni «tushunish» shart emas — yodlang: много хлеба, много воды, много молока.","You already know this: рубль → рубля. After «много», «мало», «сколько» the word also gets a different ending. You do not need to «understand» it — learn it: много хлеба, много воды, много молока."))}
${P("Четыре слова тоже меняются, но не по этой формуле — их надо выучить: время → времени, деньги → денег, друзья → друзей, люди → людей.","Toʻrtta soʻz ham oʻzgaradi, lekin bu qoida boʻyicha emas — ularni yodlash kerak: время → времени, деньги → денег, друзья → друзей, люди → людей.","Four words change too, but not by this rule — you have to learn them: время → времени, деньги → денег, друзья → друзей, люди → людей.")}
${HD("h3","","2. Сколько? Много, немного, мало","2. Сколько? Много, немного, мало","2. Сколько? Много, немного, мало")}
${TBL([["Слово","Soʻz","Word"],["Перевод","Tarjima","Translation"],["Пример","Misol","Example"]],[["сколько",["qancha","how much, how many"],"Сколько воды?"],["много",["koʻp","a lot"],"Много воды."],["немного",["biroz","some, not much"],"Немного воды."],["мало",["oz (yetarli emas)","too little, few"],"Мало воды."]])}
${P("«Мало» — это недостаточно: мало денег. «Немного» — не очень много, но нормально. Точки в заданиях: ● или ●● — мало; ●●●●●●●● и больше — много.","«Мало» — yetarli emas: мало денег. «Немного» — juda koʻp emas, lekin yomon ham emas. Topshiriqlardagi nuqtalar: ● yoki ●● — мало; ●●●●●●●● va undan koʻp — много.","«Мало» means not enough: мало денег. «Немного» means not very much, but fine. Dots in the tasks: ● or ●● — мало; ●●●●●●●● or more — много.")}
${P("Если «много» стоит перед глаголом, ничего не меняется: «Ахмад много работает».","Agar «много» feʼl oldida tursa, hech narsa oʻzgarmaydi: «Ахмад много работает».","If «много» stands before a verb, nothing changes: «Ахмад много работает».")}
${HD("h3","","3. У меня, у тебя, у нас, у вас","3. У меня, у тебя, у нас, у вас","3. У меня, у тебя, у нас, у вас")}
${TBL([["Кто?","Kim?","Who?"],["Модель","Model","Model"],["Пример","Misol","Example"]],[[["я","men","I"],"у меня","У меня много времени."],[["ты","sen","you (one friend)"],"у тебя","У тебя мало денег?"],[["мы","biz","we"],"у нас","У нас много чая."],[["вы","siz; sizlar","you (polite, or several people)"],"у вас","У вас много друзей?"],[["Нодира, Алишер","Nodira, Alisher","Nodira, Alisher"],"у Нодиры · у Алишера","У Нодиры много друзей. У Алишера мало времени."]])}
${P("Формы «у меня, у тебя, у нас, у вас» учите готовыми. Имена меняются по формуле: Нодира → у Нодиры (-ы), Алишер → у Алишера (-а), Ахмад → у Ахмада. Имя «Кейт» не меняется: у Кейт.","«У меня, у тебя, у нас, у вас» shakllarini tayyor holda yodlang. Ismlar qoida boʻyicha oʻzgaradi: Нодира → у Нодиры (-ы), Алишер → у Алишера (-а), Ахмад → у Ахмада. «Кейт» ismi oʻzgarmaydi: у Кейт.","Learn «у меня, у тебя, у нас, у вас» as ready forms. Names change by the rule: Нодира → у Нодиры (-ы), Алишер → у Алишера (-а), Ахмад → у Ахмада. The name «Кейт» does not change: у Кейт.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Предложение начинается с большой буквы и заканчивается точкой; вопрос — знаком «?». Имя — с большой буквы: Нодира, Ахмад.","Gap bosh harf bilan boshlanadi va nuqta bilan tugaydi; savol — «?» belgisi bilan. Ism bosh harf bilan: Нодира, Ахмад.","A sentence starts with a capital letter and ends with a full stop; a question ends with «?». A name has a capital letter: Нодира, Ахмад.")}</li>
<li>${NT("Порядок слов может быть разным: «У меня много времени» и «Времени у меня много». В заданиях главный порядок: кто — много (мало) — чего.","Soʻzlar tartibi har xil boʻlishi mumkin: «У меня много времени» va «Времени у меня много». Topshiriqlarda asosiy tartib: kimda — много (мало) — nima.","The word order can differ: «У меня много времени» and «Времени у меня много». In the tasks the main order is: who — много (мало) — what.")}</li>
</ul>
${HD("h2","part","Часть 3. Расскажите о себе","3-qism. Oʻzingiz haqingizda gapirib bering","Part 3. Tell about yourself")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю «много хлеба», «мало воды», «сколько молока?» — слово меняет окончание.","Men «много хлеба», «мало воды», «сколько молока?» deyman — soʻz oxiri oʻzgaradi.","I say «много хлеба», «мало воды», «сколько молока?» — the word changes its ending.")}</li>
<li>${NT("Я знаю готовые слова: времени, денег, друзей, людей.","Men tayyor soʻzlarni bilaman: времени, денег, друзей, людей.","I know the ready words: времени, денег, друзей, людей.")}</li>
<li>${NT("Я могу сказать «У меня много …», «У тебя мало …» и спросить «Сколько у тебя …?».","Men «У меня много …», «У тебя мало …» deb ayta olaman va «Сколько у тебя …?» deb soʻray olaman.","I can say «У меня много …», «У тебя мало …» and ask «Сколько у тебя …?».")}</li>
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

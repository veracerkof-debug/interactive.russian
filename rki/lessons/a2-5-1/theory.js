/* Теория урока A2-5.1 «Читай! Читайте!» (модуль A2-5 «Просьбы и советы»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Попросить друга: «Алишер, читай текст», «Ахмад, садись». Попросить учителя, кассира, начальника: «Откройте окно», «Возьмите билет». Выбрать «ты» или «вы» по тому, с кем вы говорите. Образовать команду: читать → читай → читайте.`;
const goalUz=`Doʻstingizdan iltimos qilish: «Алишер, читай текст», «Ахмад, садись». Oʻqituvchi, kassir, boshliqdan iltimos qilish: «Откройте окно», «Возьмите билет». Kim bilan gaplashayotganingizga qarab «ты» yoki «вы» ni tanlash. Buyruq yasash: читать → читай → читайте.`;
const goalEn=`To ask a friend: «Алишер, читай текст», «Ахмад, садись». To ask a teacher, a cashier, a boss: «Откройте окно», «Возьмите билет». To choose «ты» or «вы» by the person you speak to. To make a command: читать → читай → читайте.`;
const compUz=[`Oʻzbek tilida ham ikki xil: «oʻqi!» (sen) va «oʻqing!» (siz). Ruscha ham shunday: «читай!» («ты») va «читайте!» («вы»). Siz «oʻqing» deydigan odamga ruscha «читайте» deysiz.`,`Ruscha «вы» — koʻplik ham, hurmat ham: bitta oʻqituvchiga ham «Откройте окно» deyiladi. Doʻstga, aka-ukaga — «Открой окно».`,`«Пожалуйста» — «iltimos». Iltimos qilganda uni qoʻshing: «Откройте окно, пожалуйста».`];
const compEn=[`English has one form: «Read!» — for a friend and for a teacher. Russian has two: «читай!» («ты») and «читайте!» («вы»). You must choose by the person you speak to.`,`Russian «вы» is both «you (many)» and «you (polite)»: one teacher also gets «Откройте окно». A friend or a brother gets «Открой окно».`,`«Пожалуйста» is «please». Add it when you ask: «Откройте окно, пожалуйста».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Задайте вопрос","Savol bering","Ask a question"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Смотрите","Qarang","Look at"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Читай! (ты) — Читайте! (вы). Не читай! Не открывай! — не + что делать? (процесс).";
const FORMULA_TR_UZ="«Читай!» = oʻqi! («ты» — doʻst, aka-uka). «Читайте!» = oʻqing! («вы» — oʻqituvchi, kassir). «Не читай!» = oʻqima! — «не» + «что делать?» (nima qilmoq? — jarayon feʼli). Taqiq haqida batafsil — keyinroq.";
const FORMULA_TR_EN="«Читай!» = read! («ты» — a friend, a brother). «Читайте!» = read! («вы» — a teacher, a cashier). «Не читай!» = do not read! — «не» + «что делать?» (what to do? — a process verb). More about prohibition — later.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Чай гостю","Mehmonga choy","Tea for a guest"),NT("Когда дома гость, сразу — чай. Хозяйка говорит: «Marhamat!» — это по-узбекски «пожалуйста, угощайтесь». Нодира говорит: «Садись. Возьми чай». Друзьям говорят «ты».","Uyga mehmon kelsa, darrov choy qoʻyiladi. Mezbon aytadi: «Marhamat!» — bu «iltimos, tortinmang» degani. Nodira aytadi: «Садись. Возьми чай». Doʻstlarga «ты» deyiladi.","When a guest is at home, tea comes at once. The host says: «Marhamat!» — in Uzbek it means «please, help yourself». Nodira says: «Садись. Возьми чай». Friends are addressed with «ты»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение. «Ты»: чита́й, слу́шай, де́лай, повторя́й — и пиши́, говори́, звони́, возьми́, иди́. Со словом «вы» ударение то же: чита́йте, пиши́те, звони́те. Слова с одним слогом знака не имеют: жди, час. Смотри́те! (команда) — это не «вы смо́трите»: ударение другое.","Urgʻu. «Ты»: чита́й, слу́шай, де́лай, повторя́й — va пиши́, говори́, звони́, возьми́, иди́. «Вы» da urgʻu oʻsha joyda: чита́йте, пиши́те, звони́те. Bir boʻgʻinli soʻzlarda belgi yoʻq: жди, час. Смотри́те! (buyruq) — «вы смо́трите» emas: urgʻu boshqa.","Stress. «Ты»: чита́й, слу́шай, де́лай, повторя́й — and пиши́, говори́, звони́, возьми́, иди́. With «вы» the stress stays: чита́йте, пиши́те, звони́те. One-syllable words have no mark: жди, час. Смотри́те! (a command) is not «вы смо́трите»: the stress is different.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
<p>${NT("Инструкции к заданиям — это команды на «вы»: Читайте! Напишите! Выберите! Это те же формы.","Topshiriqlar sizga «вы» da murojaat qiladi: Читайте! Напишите! Выберите! Bular ham shu shakllar.","The tasks speak to you with «вы»: Читайте! Напишите! Выберите! These are the same forms.")}</p>
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Читай! Читайте!","1. Читай! Читайте!","1. Читай! Читайте!")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Чтобы попросить, берут особую форму глагола — команду. Для «ты» команда короткая: читай, пиши. Для «вы» к ней добавляют «-те»: читайте, пишите.","Iltimos qilish uchun feʼlning maxsus shakli — buyruq ishlatiladi. «Ты» uchun buyruq qisqa: читай, пиши. «Вы» uchun unga «-те» qoʻshiladi: читайте, пишите.","To ask, Russian uses a special verb form — the command. For «ты» it is short: читай, пиши. For «вы» you add «-те»: читайте, пишите.")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Ты","Ты","Ты"],["Вы","Вы","Вы"]],[["читать","читай","читайте"],["писать","пиши","пишите"],["слушать","слушай","слушайте"],["говорить","говори","говорите"],["смотреть","смотри","смотрите"],["делать","делай","делайте"],["звонить","звони","звоните"],["ждать","жди","ждите"]])}
${P("Как образовать «ты»? Чаще так: в конце основы гласная — «-й» (читай, слушай, делай); согласная — «-и» (пиши, говори, смотри, звони, жди). Учите готовыми: это не правило для всех слов.","«Ты» buyrugʻi qanday yasaladi? Koʻpincha shunday: asos oxirida unli boʻlsa — «-й» (читай, слушай, делай); undosh boʻlsa — «-и» (пиши, говори, смотри, звони, жди). Tayyor holda yodlang: bu hamma soʻz uchun qoida emas.","How to make the «ты» form? Usually: a vowel at the end of the stem — «-й» (читай, слушай, делай); a consonant — «-и» (пиши, говори, смотри, звони, жди). Learn them as ready words: this is not a rule for all words.")}
${HD("h3","","2. Особые формы","2. Maxsus shakllar","2. Special forms")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Ты","Ты","Ты"],["Вы","Вы","Вы"]],[["открыть","открой","откройте"],["закрыть","закрой","закройте"],["взять","возьми","возьмите"],["садиться","садись","садитесь"],["идти","иди","идите"]])}
${P("Запомните готовыми: открой — откройте, закрой — закройте, возьми — возьмите, садись — садитесь, иди — идите. Когда просят сделать один раз (открыть окно, взять билет), берут «что сделать?»: открыть, закрыть, взять. Это пары, которые вы уже знаете.","Tayyor holda yodlang: открой — откройте, закрой — закройте, возьми — возьмите, садись — садитесь, иди — идите. Bir marta qilishni iltimos qilganda (oynani ochish, chipta olish) «что сделать?» ishlatiladi: открыть, закрыть, взять. Bular sizga tanish juftliklar.","Learn them as ready words: открой — откройте, закрой — закройте, возьми — возьмите, садись — садитесь, иди — идите. When you ask to do something once (to open a window, to take a ticket), «что сделать?» is used: открыть, закрыть, взять. These are the pairs you already know.")}
${HD("h3","","3. Ты или вы?","3. «Ты» yoki «вы»?","3. «Ты» or «вы»?")}
${P("Выбирайте по тому, с кем вы говорите. Смотрите: кто → с кем.","Kim bilan gaplashayotganingizga qarab tanlang. Qarang: kim → kim bilan.","Choose by the person you speak to. Look: who → with whom.")}
${TBL([["С кем","Kim bilan","With whom"],["Пример","Misol","Example"]],[[["«ты»: друг, брат, сестра, ученик (учитель говорит с учеником)","«ты»: doʻst, aka-uka, opa-singil, oʻquvchi (oʻqituvchi oʻquvchi bilan gaplashadi)","«ты»: a friend, a brother, a sister, a pupil (a teacher speaks to a pupil)"],"Нодира → Алишер: «Алишер, открой окно, пожалуйста.» Учитель → Алишер: «Алишер, читай текст.»"],[["«вы»: учитель, кассир, продавец, начальник, незнакомый человек, класс","«вы»: oʻqituvchi, kassir, sotuvchi, boshliq, notanish odam, sinf","«вы»: a teacher, a cashier, a seller, a boss, a stranger, a class"],"Алишер → учитель: «Откройте окно, пожалуйста.» Кассир → Кейт: «Возьмите билет, пожалуйста.» Учитель → класс: «Читайте текст.»"]])}
${P("Слово «пожалуйста» делает просьбу вежливой: «Откройте окно, пожалуйста». Знак «!» ставят, когда говорят громко или быстро: «Садись!»","«Пожалуйста» soʻzi iltimosni muloyim qiladi: «Откройте окно, пожалуйста». «!» belgisini baland yoki tez aytilganda qoʻyishadi: «Садись!»","The word «пожалуйста» makes a request polite: «Откройте окно, пожалуйста». The sign «!» is used when it is said loudly or quickly: «Садись!»")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Читайте», «откройте» — одно слово: «-те» не пишется отдельно. Имя — запятая: «Алишер, читай текст!». «Садись» и «садитесь» — с «ь» и «те».","«Читайте», «откройте» — bitta soʻz: «-те» alohida yozilmaydi. Ismdan keyin vergul: «Алишер, читай текст!». «Садись» va «садитесь» — «ь» bilan.","«Читайте», «откройте» are one word: «-те» is not written separately. A comma after the name: «Алишер, читай текст!». «Садись» and «садитесь» have «ь».")}</li>
<li>${NT("Не смешивайте: не «Ахмад, садитесь» другу, не «Откройте» — брату. Другу — «ты», учителю — «вы».","Aralashtirmang: doʻstga «Ахмад, садитесь» emas, ukaga «Откройте» emas. Doʻstga — «ты», oʻqituvchiga — «вы».","Do not mix: not «Ахмад, садитесь» to a friend, not «Откройте» to a brother. A friend — «ты», a teacher — «вы».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю другу: «Читай!», «Открой окно, пожалуйста», «Садись».","Men doʻstimga aytaman: «Читай!», «Открой окно, пожалуйста», «Садись».","I say to a friend: «Читай!», «Открой окно, пожалуйста», «Садись».")}</li>
<li>${NT("Я говорю учителю, кассиру: «Читайте!», «Откройте окно, пожалуйста», «Возьмите билет».","Men oʻqituvchiga, kassirga aytaman: «Читайте!», «Откройте окно, пожалуйста», «Возьмите билет».","I say to a teacher, a cashier: «Читайте!», «Откройте окно, пожалуйста», «Возьмите билет».")}</li>
<li>${NT("Я знаю: «вы» = «ты» + -те: читай — читайте, пиши — пишите, жди — ждите.","Men bilaman: «вы» = «ты» + -те: читай — читайте, пиши — пишите, жди — ждите.","I know: «вы» = «ты» + -те: читай — читайте, пиши — пишите, жди — ждите.")}</li>
<li>${NT("Я выбираю «ты» или «вы» по тому, с кем говорю.","Men kim bilan gaplashayotganimga qarab «ты» yoki «вы» ni tanlayman.","I choose «ты» or «вы» by the person I speak to.")}</li>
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

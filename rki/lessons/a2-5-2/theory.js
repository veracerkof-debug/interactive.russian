/* Теория урока A2-5.2 «Не читай! Не открывай!» (модуль A2-5 «Просьбы и советы»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,P:PW,WORDS,ALL,TESTN,tabN}=E;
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
// в сетке слов перевод показан только у новых слов (остальные — повторение)
const REPW=new Set(["читать — читай / читайте","открывать — открывай / открывайте","писать — пиши / пишите","говорить — говори / говорите","смотреть — смотри / смотрите","брать — бери / берите","громко","осторожно"]);
const isNew=w=>!REPW.has(PW(w));
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru||!isNew(w)?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать просьбу и запрет: «Читай!» (ты) — «Читайте!» (вы); «Не читай!», «Не открывай!». Выбрать «ты» или «вы». Сказать «не» + что делать? (не опаздывай, не кричи, не теряй). Сказать готовое «Не забудь!» Выбрать: «Открой окно, пожалуйста» (один раз) — «Не открывай окно!» (запрет).`;
const goalUz=`Iltimos va taqiqni aytish: «Читай!» (sen) — «Читайте!» (siz); «Не читай!», «Не открывай!». «Ты» yoki «вы» ni tanlash. «Не» + что делать? ni aytish (не опаздывай, не кричи, не теряй). Tayyor «Не забудь!» ni aytish. Tanlash: «Открой окно, пожалуйста» (bir marta) — «Не открывай окно!» (taqiq).`;
const goalEn=`To say a request and a ban: «Читай!» (ты) — «Читайте!» (вы); «Не читай!», «Не открывай!». To choose «ты» or «вы». To say «не» + что делать? (не опаздывай, не кричи, не теряй). To say the ready «Не забудь!» To choose: «Открой окно, пожалуйста» (once) — «Не открывай окно!» (a ban).`;
const compUz=[`Oʻzbek tilida taqiq feʼlga -ma qoʻshiladi: «oʻqima!», «ochma!». Rus tilida «не» feʼldan oldin alohida turadi: «не читай!», «не открывай!». «Sen» va «siz» oʻzbekchada ham bor: «oʻqi» — «oʻqing»; ruscha: «читай» — «читайте».`,`Diqqat: «не» dan keyin «открой» deb boʻlmaydi — faqat «не открывай». Bir marta iltimos qilsangiz — «открой, пожалуйста».`];
const compEn=[`In English a ban is «Don't read!» — one form for everyone. Russian has two forms: «Не читай!» (a friend, a brother) and «Не читайте!» (a boss, a stranger, many people). «Не» goes before the verb, there is no «do».`,`Do not say «не открой»: after «не» say «не открывай». For one request, once, say «открой, пожалуйста».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Расставьте","Joylashtiring","Put in order"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
// единая формула модуля A2-5 (дословно)
const FORMULA_RU="Читай! (ты) — Читайте! (вы). Не читай! Не открывай! — не + что делать? (процесс).";
const FORMULA_TR_UZ="«Читай!» = oʻqi! (sen). «Читайте!» = oʻqing! (siz). «Не читай!» = oʻqima! «Не открывай!» = ochma! — «не» + «что делать?» (nima qilmoq?, jarayon feʼli).";
const FORMULA_TR_EN="«Читай!» = read! (you, a friend). «Читайте!» = read! (you, a boss or many people). «Не читай!» = don't read! «Не открывай!» = don't open! — «не» + «что делать?» (what to do?, the process verb).";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова' урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова' урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение в формах «ты» и «вы» чаще на том же слоге: чита́й — чита́йте, откры́вай — откры́вайте, опа́здывай — опа́здывайте. Если форма на -и, ударение часто на «и»: говори́ — говори́те, смотри́ — смотри́те, кричи́ — кричи́те, спеши́ — спеши́те. Запомните готовыми: забу́дь — забу́дьте, волну́йся — волну́йтесь.","«Ты» va «вы» shakllarida urgʻu koʻpincha bir xil boʻgʻinda: чита́й — чита́йте, откры́вай — откры́вайте, опа́здывай — опа́здывайте. Shakl -и bilan tugasa, urgʻu koʻpincha «и» da: говори́ — говори́те, смотри́ — смотри́те, кричи́ — кричи́те, спеши́ — спеши́те. Tayyor holda yodlang: забу́дь — забу́дьте, волну́йся — волну́йтесь.","In the «ты» and «вы» forms the stress is often on the same syllable: чита́й — чита́йте, откры́вай — откры́вайте, опа́здывай — опа́здывайте. If the form ends in -и, the stress is often on «и»: говори́ — говори́те, смотри́ — смотри́те, кричи́ — кричи́те, спеши́ — спеши́те. Learn as ready words: забу́дь — забу́дьте, волну́йся — волну́йтесь.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Просьба: «ты» и «вы»","1. Iltimos: «ты» va «вы»","1. A request: «ты» and «вы»")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Читай!» — просьба или команда. Слова «просьба» (iltimos) и «запрет» (taqiq) учить не нужно: запрет — это «не читай!». Друг, брат, сестра, ребёнок — «ты»: читай. Начальник, коллега, незнакомый человек, много людей — «вы»: читайте. «Вы» = «ты» + -те.","«Читай!» — iltimos yoki buyruq. «Просьба» (iltimos) va «запрет» (taqiq) soʻzlarini yodlash shart emas: запрет — bu «не читай!». Doʻst, aka-uka, opa-singil, bola — «ты»: читай. Boshliq, hamkasb, notanish odam, koʻp odam — «вы»: читайте. «Вы» = «ты» + -те.","«Читай!» is a request or a command. You do not have to learn the words «просьба» (a request) and «запрет» (a ban): a ban is «не читай!». A friend, a brother, a sister, a child — «ты»: читай. A boss, a colleague, a stranger, many people — «вы»: читайте. «Вы» = «ты» + -те.")}
${TBL([["Что делать?","Что делать?","Что делать?"],["ты","sen","ты"],["вы","siz","вы"]],[["читать","читай","читайте"],["открывать","открывай","открывайте"],["опаздывать","опаздывай","опаздывайте"],["говорить","говори","говорите"],["смотреть","смотри","смотрите"],["писать","пиши","пишите"],["брать","бери","берите"]])}
${P("Подсказка, не правило для всех слов: если перед окончанием гласная — «-й» (читай, открывай); если согласная — «-и» (говори, смотри, пиши). Учите формы готовыми парами.","Maslahat, istisnosiz qoida emas: oxiridan oldin unli boʻlsa — «-й» (читай, открывай); undosh boʻlsa — «-и» (говори, смотри, пиши). Shakllarni tayyor juftlik qilib yodlang.","A hint, not a rule without exceptions: a vowel before the ending — «-й» (читай, открывай); a consonant — «-и» (говори, смотри, пиши). Learn the forms as ready pairs.")}
${HD("h3","","2. Запрет: не + что делать?","2. Taqiq: не + что делать?","2. A ban: не + что делать?")}
${P("Запрет — слово «не» и глагол «что делать?» (процесс): не открывай, не кричи. Глагол «что сделать?» после «не» не ставим: нельзя «не открой». Друг: «не…» — ты; начальник: «не…» — вы.","Taqiq — «не» soʻzi va «что делать?» feʼli (jarayon): не открывай, не кричи. «Не» dan keyin «что сделать?» feʼlini qoʻymaymiz: «не открой» deb boʻlmaydi. Doʻst: «не…» — ты; boshliq: «не…» — вы.","A ban is the word «не» and the «что делать?» verb (a process): не открывай, не кричи. After «не» we do not put the «что сделать?» verb: you cannot say «не открой». A friend: «не…» — ты; a boss: «не…» — вы.")}
${TBL([["Не + что делать?","Не + что делать?","Не + что делать?"],["ты","sen","ты"],["вы","siz","вы"]],[["опаздывать","не опаздывай","не опаздывайте"],["кричать","не кричи","не кричите"],["спешить","не спеши","не спешите"],["шуметь","не шуми","не шумите"],["трогать","не трогай","не трогайте"],["терять","не теряй","не теряйте"],["открывать","не открывай","не открывайте"]])}
${P("Готовые фразы: «Не волнуйся!» (ты) — «Не волнуйтесь!» (вы). «Не забудь!» (ты) — «Не забудьте!» (вы): так говорят, это готовая форма («забудь» — не «что делать?», но говорим так).","Tayyor iboralar: «Не волнуйся!» (sen) — «Не волнуйтесь!» (siz). «Не забудь!» (sen) — «Не забудьте!» (siz): shunday aytiladi, bu tayyor shakl («забудь» — «что делать?» emas, lekin shunday aytamiz).","Ready phrases: «Не волнуйся!» (ты) — «Не волнуйтесь!» (вы). «Не забудь!» (ты) — «Не забудьте!» (вы): this is how people say it, a ready form («забудь» is not «что делать?», but we say it so).")}
${HD("h3","","3. Просьба один раз и запрет","3. Bir martalik iltimos va taqiq","3. A request once and a ban")}
${P("Один раз, «пожалуйста» — «что сделать?»: «Открой окно, пожалуйста». Каждый день, всегда, запрет — «что делать?»: «Каждый день открывай окно». «Не открывай окно!»","Bir marta, «пожалуйста» — «что сделать?»: «Открой окно, пожалуйста». Har kuni, doim, taqiq — «что делать?»: «Каждый день открывай окно». «Не открывай окно!»","Once, with «пожалуйста» — «что сделать?»: «Открой окно, пожалуйста». Every day, always, a ban — «что делать?»: «Каждый день открывай окно». «Не открывай окно!»")}
${TBL([["Один раз (что сделать?)","Один раз (что сделать?)","Один раз (что сделать?)"],["Каждый день, запрет (что делать?)","Каждый день, запрет (что делать?)","Каждый день, запрет (что делать?)"]],[["открой · откройте","открывай · открывайте"],["прочитай · прочитайте","читай · читайте"],["возьми · возьмите","бери · берите"],["напиши · напишите","пиши · пишите"],["купи · купите","—"]])}
${P("«Открой окно, пожалуйста» — один раз. «Не открывай окно!» — запрет. «Каждый день открывай окно» — привычка. «Не» — всегда «что делать?».","«Открой окно, пожалуйста» — bir marta. «Не открывай окно!» — taqiq. «Каждый день открывай окно» — odat. «Не» — har doim «что делать?».","«Открой окно, пожалуйста» — once. «Не открывай окно!» — a ban. «Каждый день открывай окно» — a habit. «Не» — always «что делать?».")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «Не кричи! Не опаздывай!» (друг) и «Не волнуйтесь!» (начальник).","Men ayta olaman: «Не кричи! Не опаздывай!» (doʻst) va «Не волнуйтесь!» (boshliq).","I can say: «Не кричи! Не опаздывай!» (a friend) and «Не волнуйтесь!» (a boss).")}</li>
<li>${NT("Я знаю: после «не» — «что делать?» (не открывай), а просьбу один раз — «что сделать?» (открой, пожалуйста).","Men bilaman: «не» dan keyin — «что делать?» (не открывай), bir martalik iltimos esa — «что сделать?» (открой, пожалуйста).","I know: after «не» — «что делать?» (не открывай), and a request once — «что сделать?» (открой, пожалуйста).")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова': «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

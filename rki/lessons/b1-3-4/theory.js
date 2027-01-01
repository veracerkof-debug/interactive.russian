/* Теория урока B1-3.4 «Императив: вид и вежливость» (модуль B1-3 «Вид глагола в контексте»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=(c,st)=>typeof c==="string"?`<td class="ru"${st}>${fmt(c)}</td>`:c.length===3?`<td${st}>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td${st}>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows,compact=1)=>{const st=compact?' style="padding:5px 2px"':"";return `<div class="card tw"${compact?' style="padding:4px 4px"':""}><table${compact?` style="font-size:${compact===2?12:12.5}px"`:""}>${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c,st)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

const goalRu=`Выбирать вид команды по ситуации: «Позвоните мне сегодня» (один раз) и «Звоните мне каждый день» (повтор, приглашение). Говорить «нельзя»: «Не открывай окно!». Предупреждать: «Смотри, не потеряй ключ!». Говорить вежливо: ты — вы, «пожалуйста», «будьте добры».`;
const goalUz=`Vaziyatga qarab buyruq turini tanlash: «Позвоните мне сегодня» (bir marta) va «Звоните мне каждый день» (takror, taklif). Taqiqlash («Не открывай окно!») va ogohlantirish («Смотри, не потеряй ключ!»). Odob bilan gapirish: ты — вы, «пожалуйста», «будьте добры».`;
const goalEn=`To choose the aspect of a command by the situation: «Позвоните мне сегодня» (once) and «Звоните мне каждый день» (repetition, invitation). To forbid («Не открывай окно!») and to warn («Смотри, не потеряй ключ!»). To speak politely: ты — вы, «пожалуйста», «будьте добры».`;
const compUz=[`Oʻzbek tilida feʼlning turi alohida shaklda ifodalanmaydi, maʼno soʻzlar bilan beriladi: «qoʻngʻiroq qiling» (bir marta) — «qoʻngʻiroq qilib turing» (takror). Rus tilida ikki shakl bor: bir marta — «Позвоните», takror yoki taklif — «Звоните».`,`«Marhamat, oʻting» — bu taklif: ruscha «Проходите», «Садитесь», «Берите». Taklif har doim «что делать?» shaklida.`,`«Sen» — «ты» (doʻst, aka-uka), «siz» — «вы» (boshliq, mijoz, notanish). «Вы» shakli — oxirida «-те»: позвони — позвоните.`];
const compEn=[`English has no aspect: «Call me» is one command. Russian has two forms: once — «Позвоните», repetition or invitation — «Звоните».`,`«Please, come in» is an invitation: in Russian «Проходите», «Садитесь», «Берите». An invitation is always «что делать?».`,`«You» to a friend — «ты», to a boss or a client — «вы». The «вы» form ends in «-те»: позвони — позвоните.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Что́ де́лал? — чита́л (проце́сс, повто́р). Что́ сде́лал? — прочита́л (результа́т). Бу́ду чита́ть — проце́сс, прочита́ю — результа́т.";
const FORMULA_TR_UZ="Что́ де́лал? = nima qilgan? — чита́л (jarayon, takror). Что́ сде́лал? = nima qilib boʻlgan? — прочита́л (natija). Бу́ду чита́ть = oʻqiyman (jarayon), прочита́ю = oʻqib chiqaman (natija).";
const FORMULA_TR_EN="Что́ де́лал? = what was he doing? — чита́л (process, repetition). Что́ сде́лал? = what did he do (and finish)? — прочита́л (result). Бу́ду чита́ть = I will be reading (process), прочита́ю = I will read through (result).";
const HD2=[["Что делать? (повтор, приглашение)","Nima qilmoq? (takror, taklif)","What to do? (repetition, invitation)"],["Что сделать? (один раз)","Nima qilib boʻlmoq? (bir marta)","What to do and finish? (once)"]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: проходи́те, зайди́те, пришли́те, прими́те, оста́вьте, предупреди́те, закрыва́йте, торопи́тесь, волну́йтесь, внима́тельно, акку́ратно, сро́чно, обяза́тельно, бу́дьте добры́.","Urgʻu: проходи́те, зайди́те, пришли́те, прими́те, оста́вьте, предупреди́те, закрыва́йте, торопи́тесь, волну́йтесь, внима́тельно, акку́ратно, сро́чно, обяза́тельно, бу́дьте добры́.","Stress: проходи́те, зайди́те, пришли́те, прими́те, оста́вьте, предупреди́те, закрыва́йте, торопи́тесь, волну́йтесь, внима́тельно, акку́ратно, сро́чно, обяза́тельно, бу́дьте добры́.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Две формы команды: ты и вы","2. Buyruqning ikki shakli: ты va вы","2. Two forms of a command: ты and вы")}
${P("У каждого глагола две пары форм: «что делать?» (процесс, повтор) и «что сделать?» (результат, один раз). Другу и брату — «ты» (позвони); начальнику, клиенту, незнакомому и нескольким людям — «вы» (позвоните, в конце «-те»). Формы надо запомнить как готовые.","Har bir feʼlning ikki juft shakli bor: «что делать?» (jarayon, takror) va «что сделать?» (natija, bir marta). Doʻst va aka-ukaga — «ты» (позвони); boshliq, mijoz, notanish va bir necha kishiga — «вы» (позвоните, oxirida «-те»). Shakllarni tayyor holda yodlang.","Each verb has two pairs of forms: «что делать?» (process, repetition) and «что сделать?» (result, once). To a friend or a brother — «ты» (позвони); to a boss, a client, a stranger and to several people — «вы» (позвоните, ending «-те»). Learn the forms as ready ones.")}
${TBL(HD2,[["звони — звоните","позвони — позвоните"],["пиши — пишите","напиши — напишите"],["читай — читайте","прочитай — прочитайте"],["открывай — открывайте","открой — откройте"],["закрывай — закрывайте","закрой — закройте"],["бери — берите","возьми — возьмите"],["говори — говорите","скажи — скажите"],["помогай — помогайте","помоги — помогите"],["заходи — заходите","зайди — зайдите"],["присылай — присылайте","пришли — пришлите"],["принимай — принимайте","прими — примите"],["оставляй — оставляйте","оставь — оставьте"],["предупреждай — предупреждайте","предупреди — предупредите"]])}
${HD("h3","","3. Один раз — «что сделать?»","3. Bir marta — «что сделать?»","3. Once — «что сделать?»")}
${P("Одна просьба: сегодня, сейчас, завтра, в три часа. Человек делает действие один раз и получает результат: позвонил — и всё.","Bitta iltimos: сегодня, сейчас, завтра, в три часа. Odam harakatni bir marta qiladi va natija oladi: qoʻngʻiroq qildi — tamom.","One request: today, now, tomorrow, at three o'clock. The person does the action once and gets the result: he called — and that is all.")}
${TBL([["Сигнал","Signal","Signal"],["Пример","Misol","Example"]],[["сегодня, сейчас","Позвоните мне сегодня."],["завтра в три часа","Зайдите к директору завтра в три часа."],["в пять часов","Позвоните клиенту в пять часов."],["завтра в девять часов","Пришлите мне отчёт завтра в девять часов."]])}
${HD("h3","","4. Повтор и приглашение — «что делать?»","4. Takror va taklif — «что делать?»","4. Repetition and invitation — «что делать?»")}
${P("Действие повторяется («каждый день», «всегда», «когда хотите») или это приглашение: «Проходите», «Садитесь», «Берите чай», «Заходите в гости».","Harakat takrorlanadi («каждый день», «всегда», «когда хотите») yoki bu taklif: «Проходите», «Садитесь», «Берите чай», «Заходите в гости».","The action is repeated («каждый день», «всегда», «когда хотите») or it is an invitation: «Проходите», «Садитесь», «Берите чай», «Заходите в гости».")}
${TBL([["Сигнал","Signal","Signal"],["Пример","Misol","Example"]],[["каждый день, каждый вечер","Присылайте мне отчёт каждый вечер."],["всегда, когда хотите","Заходите в гости, когда хотите."],["всегда, утром и вечером","Принимайте лекарство утром и вечером."],["приглашение","Проходите, садитесь, берите чай."]])}
${HD("h3","","5. Не + что делать?, не + что сделать?","5. Не + что делать?, не + что сделать?","5. Не + что делать?, не + что сделать?")}
${P("Запрет — «не» + «что делать?»: «Не открывай окно!», «Не звоните мне вечером». Предупреждение («осторожно!») — обычно «не» + «что сделать?»: «Смотри, не потеряй ключ!», «Не забудьте документы», «Не опоздайте».","Taqiq — «не» + «что делать?»: «Не открывай окно!», «Не звоните мне вечером». Ogohlantirish («ehtiyot boʻling!») — odatda «не» + «что сделать?»: «Смотри, не потеряй ключ!», «Не забудьте документы», «Не опоздайте».","A ban — «не» + «что делать?»: «Не открывай окно!», «Не звоните мне вечером». A warning («careful!») — usually «не» + «что сделать?»: «Смотри, не потеряй ключ!», «Не забудьте документы», «Не опоздайте».")}
${TBL([["Что это?","Bu nima?","What is it?"],["Пример","Misol","Example"]],[[["Запрет: не + что делать?","Taqiq: не + что делать?","A ban: не + что делать?"],"Не открывай окно!"],[["Предупреждение: не + что сделать?","Ogohlantirish: не + что сделать?","A warning: не + что сделать?"],"Смотри, не потеряй ключ!"]])}
${HD("h3","","6. Вежливо: ты — вы","6. Odob bilan: ты — вы","6. Politely: ты — вы")}
${P("Директору и клиенту — «вы» и «пожалуйста»: «Позвоните мне, пожалуйста». Очень вежливо: «Будьте добры, позвоните мне». «Позвони!» без «пожалуйста» начальнику — невежливо. Гостю: «Проходите, садитесь, берите чай».","Direktor va mijozga — «вы» va «пожалуйста»: «Позвоните мне, пожалуйста». Juda odobli: «Будьте добры, позвоните мне». Boshliqqa «пожалуйста» aytmasdan «Позвони!» — odobsiz. Mehmonga: «Проходите, садитесь, берите чай».","To a director and a client — «вы» and «пожалуйста»: «Позвоните мне, пожалуйста». Very politely: «Будьте добры, позвоните мне». «Позвони!» to a boss without «пожалуйста» is impolite. To a guest: «Проходите, садитесь, берите чай».")}
${compare}
${HD("h3","","7. Ошибки, которых надо избегать","7. Qochish kerak boʻlgan xatolar","7. Mistakes to avoid")}
${P("✗ «Не позвоните мне вечером» (запрет: нужно «Не звоните»); ✗ «Звоните мне сегодня в пять часов» (один раз: нужно «Позвоните»); ✗ «Позвони мне, пожалуйста» директору (нужно «вы»: «Позвоните»); ✗ «Пришлите мне отчёт каждый вечер» (повтор: нужно «Присылайте»).","✗ «Не позвоните мне вечером» (taqiq: «Не звоните» kerak); ✗ «Звоните мне сегодня в пять часов» (bir marta: «Позвоните» kerak); ✗ «Позвони мне, пожалуйста» direktorga (kerak «вы»: «Позвоните»); ✗ «Пришлите мне отчёт каждый вечер» (takror: «Присылайте» kerak).","✗ «Не позвоните мне вечером» (a ban: you need «Не звоните»); ✗ «Звоните мне сегодня в пять часов» (once: you need «Позвоните»); ✗ «Позвони мне, пожалуйста» to a director (you need «вы»: «Позвоните»); ✗ «Пришлите мне отчёт каждый вечер» (repetition: you need «Присылайте»).")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю две формы команды: «Позвоните» (один раз) и «Звоните» (повтор, приглашение).","Men buyruqning ikki shaklini bilaman: «Позвоните» (bir marta) va «Звоните» (takror, taklif).","I know two forms of a command: «Позвоните» (once) and «Звоните» (repetition, invitation).")}</li>
<li>${NT("Я знаю: запрет — «не» + «что делать?», предупреждение — «не» + «что сделать?».","Men bilaman: taqiq — «не» + «что делать?», ogohlantirish — «не» + «что сделать?».","I know: a ban — «не» + «что делать?», a warning — «не» + «что сделать?».")}</li>
<li>${NT("Я говорю вежливо: другу — «ты», начальнику — «вы» и «пожалуйста».","Men odob bilan gapiraman: doʻstga — «ты», boshliqqa — «вы» va «пожалуйста».","I speak politely: to a friend — «ты», to a boss — «вы» and «пожалуйста».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ».","«Test»: dars testi va «TRKI formati».","«Test»: the lesson test and the «TRKI format».")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

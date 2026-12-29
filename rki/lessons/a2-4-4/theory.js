/* Теория урока A2-4.4 «Приставка делает результат» (модуль A2-4 «Делаю и сделал»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Понять, как приставка делает пару глаголов: читать — прочитать, мыть — помыть, готовить — приготовить. Сказать, что человек делал (процесс, повторение): «Мария долго готовила обед», и что он сделал (результат): «Мария приготовила обед за час». Выбрать форму по словам «долго», «каждый день», «за час», «уже». Сказать «завтра»: «Завтра я приготовлю ужин».`;
const goalUz=`Old qoʻshimcha (prefiks) feʼl juftligini qanday hosil qilishini tushunish: читать — прочитать, мыть — помыть, готовить — приготовить. Odam nima qilgani (jarayon, takrorlanish) haqida aytish: «Мария долго готовила обед», va nimani qilib boʻlgani (natija) haqida: «Мария приготовила обед за час». «Долго», «каждый день», «за час», «уже» soʻzlariga qarab shaklni tanlash. «Ertaga» haqida aytish: «Завтра я приготовлю ужин».`;
const goalEn=`To understand how a prefix makes a verb pair: читать — прочитать, мыть — помыть, готовить — приготовить. To say what a person was doing (a process, repetition): «Мария долго готовила обед», and what the person did and finished (a result): «Мария приготовила обед за час». To choose the form by the words «долго», «каждый день», «за час», «уже». To say «tomorrow»: «Завтра я приготовлю ужин».`;
const compUz=[`Oʻzbek tilida feʼlga old qoʻshimcha qoʻshilmaydi: natija yordamchi feʼl bilan aytiladi — «tayyorlab boʻldi», «yuvib boʻldi». «Bajarib boʻldi» — bu oʻzbekcha tarjima, ruscha shakl emas. Ruscha esa feʼlning boshiga old qoʻshimcha qoʻyiladi: готовил → при-готовил, мыл → по-мыл. Ehtiyot boʻling: «oʻqidim» ikki xil: «я читал» ham, «я прочитал» ham.`];
const compEn=[`English often adds a small word to show the result: «read through», «eat up», «finish writing». Russian puts a prefix at the start of the verb: про-читал, по-мыл, при-готовил.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Задайте вопрос","Savol bering","Ask a question"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Смотрите","Qarang","Look at"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Что делать? — процесс, повторение: читал, читаю, буду читать. Что сделать? — результат: прочитал, прочитаю.";
const FORMULA_TR_UZ="«Что делать?» = nima qilmoq? — jarayon, takrorlanish. «Что сделать?» = nima qilib chiqmoq? — natija.";
const FORMULA_TR_EN="«Что делать?» = what to do? — a process, repetition. «Что сделать?» = what to get done? — a result.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова' урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова' урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: звони́л — позвони́л, плати́л — заплати́л, гото́вил — пригото́вил, мыл — помы́л, учи́л — вы́учил. В форме «она» и «они» место то же: звони́ла, позвони́ла, звони́ли. Слова с одним слогом знака не имеют: мыл, за, час.","Urgʻu: звони́л — позвони́л, плати́л — заплати́л, гото́вил — пригото́вил, мыл — помы́л, учи́л — вы́учил. «Она́» va «они́» shaklida oʻrni xuddi shunday: звони́ла, позвони́ла, звони́ли. Bir boʻgʻinli soʻzlarda belgi yoʻq: мыл, за, час.","Stress: звони́л — позвони́л, плати́л — заплати́л, гото́вил — пригото́вил, мыл — помы́л, учи́л — вы́учил. In «она» and «они» the place is the same: звони́ла, позвони́ла, звони́ли. One-syllable words have no mark: мыл, за, час.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Что делал? Что сделал?","1. Что делал? Что сделал?","1. Что делал? Что сделал?")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("У русского глагола две формы-«партнёра». Первая показывает процесс: человек готовил долго или много раз. Вторая показывает результат: человек приготовил, и теперь всё готово.","Rus feʼlining ikkita «sherigi» bor. Birinchisi jarayonni koʻrsatadi: odam uzoq yoki koʻp marta tayyorlagan. Ikkinchisi natijani koʻrsatadi: odam tayyorlab boʻlgan va endi hammasi tayyor.","A Russian verb has two partner forms. The first shows a process: the person was cooking for a long time or many times. The second shows a result: the person cooked it, and now it is ready.")}
${HD("h3","","2. Приставка делает результат","2. Old qoʻshimcha natija beradi","2. A prefix makes the result")}
${P("Приставка — это начало слова: про-читать, по-мыть, при-готовить. Часто так: к глаголу «что делать?» ставят приставку — и это уже «что сделать?». Приставки бывают разные: учите пары вместе.","Old qoʻshimcha (приставка) — soʻzning boshidagi qism: про-читать, по-мыть, при-готовить. Koʻpincha shunday: «что делать?» feʼliga old qoʻshimcha qoʻshiladi — va bu «что сделать?» boʻladi. Old qoʻshimchalar har xil: juftliklarni birga yodlang.","A prefix is the beginning of a word: про-читать, по-мыть, при-готовить. Often it goes like this: a prefix is added to the verb «что делать?» — and it is already «что сделать?». The prefixes are different: learn the pairs together.")}
${TBL([["Приставка","Old qoʻshimcha","Prefix"],["Что делать? → Что сделать?","Что делать? → Что сделать?","Что делать? → Что сделать?"]],[["по-","смотреть → посмотреть · звонить → позвонить · мыть → помыть · строить → построить"],["про-","читать → прочитать"],["на-","писать → написать"],["с-","делать → сделать · фотографировать → сфотографировать"],["вы-","учить → выучить"],["за-","платить → заплатить"],["при-","готовить → приготовить"]])}
${P("Запоминайте парами. Правила «всегда так» нет: к другим глаголам другие приставки, а есть пары совсем без приставки. У некоторых глаголов приставок несколько: в уроке учим одну.","Juftliklarni birga yodlang. «Doim shunday» degan qoida yoʻq: boshqa feʼllarga boshqa old qoʻshimchalar qoʻshiladi, old qoʻshimchasiz juftliklar ham bor. Baʼzi feʼlda bir nechta old qoʻshimcha boʻladi: darsda bittasini oʻrganamiz.","Learn the pairs together. There is no rule «always like this»: other verbs take other prefixes, and some pairs have no prefix at all. Some verbs have several prefixes: in the lesson we learn one.")}
${HD("h3","","3. Какие слова помогают","3. Qaysi soʻzlar yordam beradi","3. Which words help")}
${P("В предложении есть слова-подсказки. Они показывают, какую форму взять.","Gapda maslahat soʻzlar bor. Ular qaysi shaklni olishni koʻrsatadi.","The sentence has hint words. They show which form to take.")}
${TBL([["Слова","Soʻzlar","Words"],["Пример","Misol","Example"]],[[["процесс, повторение: долго, каждый день, часто, час, два часа, весь день","jarayon, takrorlanish: долго, каждый день, часто, час, два часа, весь день","a process, repetition: долго, каждый день, часто, час, два часа, весь день"],"Мария долго готовила обед. Каждый день Нодира звонила маме. Алишер час мыл посуду."],[["результат: за час, за десять минут, уже + готово","natija: за час, за десять минут, уже + готово","a result: за час, за десять минут, уже + готово"],"Мария приготовила обед за час. Обед готов. Мария уже приготовила его."]])}
${P("«Час» без «за» — сколько времени шёл процесс: «мыл час». «За час» — за какое время результат готов: «помыл за час». Так же: за десять минут, за два года. С глаголами «платить» и «звонить» слов «за час» нет: «Кейт уже заплатила за билет», «Алишер уже позвонил маме».","«Час» — «за» soʻzsiz — jarayon qancha davom etgani: «мыл час». «За час» — natija qancha vaqtda paydo boʻlgani: «помыл за час». Xuddi shunday: за десять минут, за два года. «Платить» va «звонить» bilan «за час» deyilmaydi: «Кейт уже заплатила за билет», «Алишер уже позвонил маме».","«Час» without «за» — how long the process lasted: «мыл час». «За час» — in how much time the result appeared: «помыл за час». The same: за десять минут, за два года. With «платить» and «звонить» there is no «за час»: «Кейт уже заплатила за билет», «Алишер уже позвонил маме».")}
${HD("h3","","4. Прошедшее время: окончания те же","4. Oʻtgan zamon: qoʻshimchalar bir xil","4. The past tense: the endings are the same")}
${P("Окончания у «что делал?» и «что сделал?» одинаковые. Он — «-л», она — «-ла», они — «-ли»: так же, как «был, была, были».","«Что делал?» va «что сделал?» uchun oxirgi qismlar (-л, -ла, -ли) bir xil. Он — «-л», она — «-ла», они — «-ли»: «был, была, были» kabi.","The endings are the same for «что делал?» and «что сделал?». He — «-л», she — «-ла», they — «-ли»: just like «был, была, были».")}
${TBL([["","",""],["Что делал?","Что делал? (jarayon)","Что делал? (process)"],["Что сделал?","Что сделал? (natija)","Что сделал? (result)"]],[["он","готовил","приготовил"],["она","готовила","приготовила"],["они","готовили","приготовили"],["он","звонил","позвонил"],["она","звонила","позвонила"],["они","звонили","позвонили"]])}
${HD("h3","","5. И завтра: буду готовить — приготовлю","5. Ertaga ham: буду готовить — приготовлю","5. Tomorrow too: буду готовить — приготовлю")}
${P("Для процесса вы знаете «буду готовить». Для результата — формы как у настоящего времени, только от глагола «что сделать?». Настоящее вы знаете: читаю, читаешь, читает.","Jarayon uchun siz «буду готовить» ni bilasiz. Natija uchun — hozirgi zamon kabi shakllar, faqat «что сделать?» feʼlidan. Hozirgi zamonni bilasiz: читаю, читаешь, читает.","For a process you know «буду готовить». For a result — the forms are like the present, only from the verb «что сделать?». You know the present: читаю, читаешь, читает.")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Что сделать?","Что сделать?","Что сделать?"]],[["я читаю","я прочитаю"],["ты читаешь","ты прочитаешь"],["он, она читает","он, она прочитает"],["мы читаем","мы прочитаем"],["вы читаете","вы прочитаете"],["они читают","они прочитают"]])}
${P("Готовые формы «я» (запоминайте): прочитаю, напишу, сделаю, посмотрю, выучу, построю, приготовлю, заплачу, позвоню, помою, сфотографирую.","Tayyor «я» shakllari (yodlang): прочитаю, напишу, сделаю, посмотрю, выучу, построю, приготовлю, заплачу, позвоню, помою, сфотографирую.","Ready «я» forms (learn them): прочитаю, напишу, сделаю, посмотрю, выучу, построю, приготовлю, заплачу, позвоню, помою, сфотографирую.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Приставка пишется слитно: позвонил, заплатил, сфотографировал, приготовил, помыл, построил.","Old qoʻshimcha qoʻshib yoziladi: позвонил, заплатил, сфотографировал, приготовил, помыл, построил.","The prefix is written together with the verb: позвонил, заплатил, сфотографировал, приготовил, помыл, построил.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю пары глаголов: читать — прочитать, мыть — помыть, готовить — приготовить, платить — заплатить и другие пары урока.","Men feʼl juftliklarini bilaman: читать — прочитать, мыть — помыть, готовить — приготовить, платить — заплатить va darsning boshqa juftliklari.","I know the verb pairs: читать — прочитать, мыть — помыть, готовить — приготовить, платить — заплатить and the other pairs of the lesson.")}</li>
<li>${NT("Я говорю: «Мария приготовила обед за час», «Алишер помыл посуду за десять минут» — это результат.","Men aytaman: «Мария приготовила обед за час», «Алишер помыл посуду за десять минут» — bu natija.","I say: «Мария приготовила обед за час», «Алишер помыл посуду за десять минут» — this is a result.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова': «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

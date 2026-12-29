/* Теория урока A2-4.3 «Вчера, завтра, уже, ещё не» (модуль A2-4 «Делаю и сделал»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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
// в сетке слов перевод показан только у новых слов (остальные — повторение)
const NEWK=["брал —","пил —","бу'ду чита'ть","прочита'ю ·","прочита'ет ·","уже' +","ещё не +"];
const isNew=w=>NEWK.some(k=>w[0].indexOf(k)===0);
const grid=`<div class="wg">${WORDS.map(w=>`<div><b>${fmt(w[0])}</b>${ru||!isNew(w)?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${fmt(r[0])}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;

// единая формула модуля A2-4 («Делаю и сделал»), дословно
const FRM=`Что делать? — процесс, повторение: читал, читаю, буду читать. Что сделать? — результат: прочитал, прочитаю.`;
const FRM_UZ=`Что делать? — jarayon, takrorlanish: читал, читаю, буду читать. Что сделать? — natija: прочитал, прочитаю.`;
const FRM_EN=`Что делать? — process, repetition: читал, читаю, буду читать. Что сделать? — result: прочитал, прочитаю.`;
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Задайте","Savol bering","Ask (a question)"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Замените","Almashtiring","Replace"],["Смотрите","Qarang","Look at"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const goalRu="Сказать: «вчера я читал», «вчера я прочитал»; «завтра я буду читать», «завтра я прочитаю». Сказать «уже сделал» и «ещё не сделал». Написать итоговый тест и «Формат ТРКИ».";
const goalUz="Kecha nima qilganingiz va nimani qilib boʻlganingizni, ertaga nima qilishingiz va nimani qilib boʻlishingizni aytish. «Уже сделал» va «ещё не сделал»ni aytish. Yakuniy test va «TRKI formati»ni topshirish.";
const goalEn="To say what you did and what you finished yesterday, what you will be doing and what you will finish tomorrow. To say «уже сделал» and «ещё не сделал». To take the final test and the «TRKI format».";
const compUz=["Oʻzbek tilida ham natijani alohida aytish mumkin: «oʻqib chiqdi», «yozib boʻldi», «sotib oldi». Rus tilida bunday maʼno fe’lning oʻzida boʻladi: «прочитал», «написал», «купил».","Oʻzbekcha «hali oʻqib chiqmadim» — ruscha «ещё не прочитал»; «allaqachon oʻqib boʻldim» — «уже прочитал».","Eslatma: oʻzbekcha «oʻqiyman» ham «hozir oʻqiyapman», ham «ertaga oʻqiyman» boʻlishi mumkin; ruscha «буду читать» — jarayon, «прочитаю» — natija."];
const compEn=["English often uses one verb for both: «I read for two hours» and «I read the book». In Russian the verb changes: «читал два часа», but «прочитал книгу».","«I have already bought» is like «уже купил»; «I have not bought yet» is like «ещё не купил»."];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Новое: пары «брал — взял» и «пил — выпил» (в том числе «брала — взяла», «пила — выпила»); «буду читать» и «прочитаю»; «уже» и «ещё не» с «что сделал?». Повторите: пары «читал — прочитал», «писал — написал», «делал — сделал», «смотрел — посмотрел», «покупал — купил» и слово «готово». Остальное вы уже знаете (перевод — во вкладке «Слова»).","Yangi: «брал — взял» va «пил — выпил» juftliklari (shu jumladan «брала — взяла», «пила — выпила»); «буду читать» va «прочитаю»; natija bilan «уже» va «ещё не». Takrorlang: «читал — прочитал», «писал — написал», «делал — сделал», «смотрел — посмотрел», «покупал — купил» juftliklari va «готово» soʻzi. Qolganini siz bilasiz (tarjimasi — «Lugʻat» boʻlimida).","New: the pairs «брал — взял» and «пил — выпил» (including «брала — взяла», «пила — выпила»); «буду читать» and «прочитаю»; «уже» and «ещё не» with a result. Review: the pairs «читал — прочитал», «писал — написал», «делал — сделал», «смотрел — посмотрел», «покупал — купил» and the word «готово». You already know the rest (the translations are in the «Words» tab).")}
${grid}
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Что делать? Что сделать?","1. Что делать? Что сделать?","1. Что делать? Что сделать?")}
<div class="note"><b>${BT("Пра́вило","Qoida","The rule")}.</b> ${fmt(FRM)}${ru?"":`<br>${fmt(S.lang==="uz"?FRM_UZ:FRM_EN)}`}</div>
${P("У русского глагола две формы — пара. «Читал» отвечает на вопрос «Что делал?»: это процесс или повторение (два часа, весь вечер, каждый день). «Прочитал» отвечает на вопрос «Что сделал?»: это результат. Пары надо учить вместе: читал — прочитал.","Rus fe’lining ikki shakli bor — juftlik. «Читал» — «Что делал?» savoliga javob: bu jarayon yoki takrorlanish (ikki soat, butun kecha, har kuni). «Прочитал» — «Что сделал?» savoliga javob: bu natija (kitob oʻqib boʻlindi). Juftliklarni birga yodlang: читал — прочитал.","A Russian verb has two forms — a pair. «Читал» answers «Что делал?»: a process or repetition (two hours, all evening, every day). «Прочитал» answers «Что сделал?»: a result (the book is finished). Learn the pairs together: читал — прочитал.")}
${TBL([["Вопрос","Savol","Question"],["Что это значит","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[["Что делал(а)?",["jarayon, takrorlanish","a process, repetition"],"Нодира читала два часа. Ахмад каждый день покупал хлеб."],["Что сделал(а)?",["natija","a result"],"Нодира прочитала книгу. Ахмад купил хлеб."]])}
${HD("h3","","2. Вчера: пары","2. Kecha: juftliklar","2. Yesterday: the pairs")}
${P("Это готовые пары. Правила, как они образуются, будут позже: сейчас учим слова. Форма -л (он), -ла (она), -ли (они) — как в «был, была, были». «Делать фотографии» — снимать на телефон; «смотреть фотографии» — разглядывать их.","Bular tayyor juftliklar. Ular qanday hosil boʻlishi keyinroq: hozir soʻzlarni oʻrganamiz. -л (u, erkak), -ла (u, ayol), -ли (ular) shakllari — «был, была, были» kabi. «Делать фотографии» — suratga olmoq; «смотреть фотографии» — suratlarni koʻrmoq.","These are ready pairs. The rules of how they are formed come later: now we learn the words. The forms -л (he), -ла (she), -ли (they) are as in «был, была, были». «Делать фотографии» means to take photos; «смотреть фотографии» means to look at them.")}
${TBL([["Что делал(а)?","Что делал(а)?","Что делал(а)?"],["Что сделал(а)?","Что сделал(а)?","Что сделал(а)?"]],[["читал · читала","прочитал · прочитала"],["писал · писала","написал · написала"],["делал · делала","сделал · сделала"],["смотрел · смотрела","посмотрел · посмотрела"],["покупал · покупала","купил · купила"],["брал · брала","взял · взяла"],["пил · пила","выпил · выпила"]])}
${P("«Что делала?» — смотрите на слова «два часа», «весь вечер», «каждый день». «Что сделала?» — результат: после него есть хлеб, письмо, книга.","«Что делала?» — «два часа», «весь вечер», «каждый день» soʻzlariga qarang. «Что сделала?» — natija: undan keyin non, xat, kitob bor.","«Что делала?» — look at «два часа», «весь вечер», «каждый день». «Что сделала?» — a result: after it there is bread, a letter, a book.")}
${HD("h3","","3. Завтра: буду читать, прочитаю","3. Ertaga: буду читать, прочитаю","3. Tomorrow: буду читать, прочитаю")}
${P("Процесс завтра: «буду / будет + инфинитив» (буду читать, будет писать). Результат завтра: одно слово (прочитаю, напишет). После «буду» результат не ставим: нельзя «буду прочитать».","Ertaga jarayon: «буду / будет + infinitiv» (буду читать, будет писать). Ertaga natija: bitta soʻz (прочитаю, напишет). «Буду»dan keyin natija fe’li qoʻyilmaydi: «буду прочитать» deb boʻlmaydi. Diqqat: «oʻqib chiqaman» soʻzma-soʻz tarjima qilinmaydi — ruscha bitta soʻz: «прочитаю».","A process tomorrow: «буду / будет + infinitive» (буду читать, будет писать). A result tomorrow: one word (прочитаю, напишет). After «буду» we do not put a result verb: we cannot say «буду прочитать». Careful: do not translate «I will read it through» word by word — in Russian it is one word: «прочитаю».")}
${TBL([["Что делать?","Что делать?","Что делать?"],["Что сделать? (я)","Что сделать? (я)","Что сделать? (я)"],["Что сделать? (он, она)","Что сделать? (он, она)","Что сделать? (он, она)"]],[["буду читать · будет читать","прочитаю","прочитает"],["буду писать · будет писать","напишу","напишет"],["буду делать · будет делать","сделаю","сделает"],["буду покупать · будет покупать","куплю","купит"],["буду брать · будет брать","возьму","возьмёт"]])}
${P("Вопрос подсказывает ответ: «Что ты будешь делать завтра?» — «Буду читать». «Что сделает Нодира завтра?» — «Напишет письмо».","Savol javobni aytib turadi: «Что ты будешь делать завтра?» — «Буду читать». «Что сделает Нодира завтра?» — «Напишет письмо».","The question hints at the answer: «Что ты будешь делать завтра?» — «Буду читать». «Что сделает Нодира завтра?» — «Напишет письмо».")}
${HD("h3","","4. Уже и ещё не","4. Уже и ещё не","4. Уже и ещё не")}
${P("«Уже» + «что сделал?»: результат есть. «Ещё не» + «что сделал?»: результат — нет. Глагол в ответе такой же, как в вопросе: «Ты уже купил хлеб?» — «Да, уже купил» или «Нет, ещё не купил».","«Уже» + «что сделал?»: natija bor. «Ещё не» + «что сделал?»: natija hozircha yoʻq. Javobdagi fe’l savoldagidek: «Ты уже купил хлеб?» — «Да, уже купил» yoki «Нет, ещё не купил».","«Уже» + «что сделал?»: there is a result. «Ещё не» + «что сделал?»: there is no result yet. The verb in the answer is the same as in the question: «Ты уже купил хлеб?» — «Да, уже купил» or «Нет, ещё не купил».")}
${TBL([["Факт","Fakt","Fact"],["Слова","Soʻzlar","Words"],["Пример","Misol","Example"]],[["У Алишера есть хлеб.",["уже + natija","уже + a result"],"Алишер уже купил хлеб."],["У Алишера нет хлеба.",["ещё не + natija","ещё не + a result"],"Алишер ещё не купил хлеб."]])}
${NOTE(BT("Ещё одно значение","Yana bir maʼno","One more meaning"),NT("«Ещё не» бывает и с «что делал?»: «Я ещё не читал эту книгу» — я никогда её не читал. Это другое значение; в упражнениях урока «ещё не» всегда с «что сделал?».","«Ещё не» «что делал?» bilan ham keladi: «Я ещё не читал эту книгу» — men bu kitobni hech qachon oʻqimaganman. Bu boshqa maʼno; darsdagi mashqlarda «ещё не» doim natija bilan.","«Ещё не» can also go with «что делал?»: «Я ещё не читал эту книгу» — I have never read this book. This is another meaning; in the exercises of the lesson «ещё не» is always with a result."))}
${compare}
${HD("h2","part","Часть 3. Расскажите","3-qism. Gapirib bering","Part 3. Tell")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я могу сказать: «Вчера я читал два часа» и «Вчера я прочитал книгу».","Men ayta olaman: «Вчера я читал два часа» va «Вчера я прочитал книгу».","I can say: «Вчера я читал два часа» and «Вчера я прочитал книгу».")}</li>
<li>${NT("Я могу сказать: «Завтра я буду читать» и «Завтра я прочитаю книгу».","Men ayta olaman: «Завтра я буду читать» va «Завтра я прочитаю книгу».","I can say: «Завтра я буду читать» and «Завтра я прочитаю книгу».")}</li>
<li>${NT("Я могу сказать: «Я уже купил хлеб» и «Я ещё не купил хлеб».","Men ayta olaman: «Я уже купил хлеб» va «Я ещё не купил хлеб».","I can say: «Я уже купил хлеб» and «Я ещё не купил хлеб».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Слова: «${tabN("voc")}» → «Учить». «Тренажёр» → «Микс»: 20 заданий.`,`Soʻzlar: «${tabN("voc")}» → «Oʻrganish». «Trenajyor» → «Aralash»: 20 ta topshiriq.`,`Words: «${tabN("voc")}» → «Learn». «Trainer» → «Mix»: 20 tasks.`)}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT(`«Тест»: тест урока и «Формат ТРКИ» — сначала читайте текст, потом отвечайте, без подсказок.`,`«Test»: dars testi va «TRKI formati» — avval matnni oʻqing, keyin javob bering, maslahatsiz.`,`«Test»: the lesson test and the «TRKI format» — read the text first, then answer, without hints.`)}</li></ol>
`;
};

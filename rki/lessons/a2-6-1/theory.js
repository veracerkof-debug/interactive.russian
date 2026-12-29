/* Теория урока A2-6.1 «Кому? Подруге, брату» (модуль A2-6 «Кому?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, кому вы звоните, пишете, помогаете, даёте: «Я звоню подруге», «Я даю книгу брату». Образовать форму «кому?»: подруга → подруге, брат → брату. Отличить «кого?» от «кому?».`;
const goalUz=`Kimga qoʻngʻiroq qilishingiz, yozishingiz, yordam berishingiz va kimga nima berishingizni aytish: «Я звоню подруге», «Я даю книгу брату». «Кому?» shaklini yasash: подруга → подруге, брат → брату. «Кого?» bilan «кому?» ni farqlash.`;
const goalEn=`To say whom you call, write to, help, give to: «Я звоню подруге», «Я даю книгу брату». To make the form «кому?»: подруга → подруге, брат → брату. To tell «кого?» from «кому?».`;
const compUz=[`Oʻzbek tilida «dugonaga», «akaga» — -ga/-ka/-qa. Ruscha ham soʻz oxiri oʻzgaradi: «подруге», «брату». Alohida soʻz qoʻshilmaydi.`,`«Ga» ni «к» bilan almashtirmang: «к подруге» boshqa mavzu (keyinroq). Bu darsda faqat oxiri: «Я звоню подруге».`,`Oʻzbekcha «-ga» «maktabga» (в школу) ham boʻladi. Ruscha «кому?» faqat odamga (kimga?): «подруге», «брату». «Куда?» — «в школу».`,`«Qoʻngʻiroq qilmoq», «yordam bermoq» — «-ga» bilan; ruscha ham «кому?»: «звоню подруге», «помогаю маме».`];
const compEn=[`English says «to» («give a book to my brother») or uses the word order («give my brother a book»). Russian has no «to»: the ending does it — «Я даю книгу брату».`,`In English you «call mom» and «help mom» without «to». In Russian you must use «кому?»: «звоню маме», «помогаю маме» (not «маму»).`,`Do not use «к» yet: «к подруге» is another topic (later). In this lesson only the ending changes: «Я звоню подруге».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_UZ="«Кому́? Чему́?» = kimga? nimaga? — подру́ге = dugonaga, бра́ту = akaga, де́тям = bolalarga: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_EN="«Кому́? Чему́?» = to whom? to what? — подру́ге = to a friend (f.), бра́ту = to a brother, де́тям = to children: -е / -у / -ю / -ам / -ям.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("День учителя","Oʻqituvchilar kuni","Teacher's Day"),NT("1 октября — День учителя. Ученики дарят учителям цветы и открытки. Алишер дарит цветы учительнице, а открытку — учителю. Это «кому?»: учительнице, учителю.","1-oktabr — Oʻqituvchilar kuni. Oʻquvchilar oʻqituvchilarga gul va otkritka sovgʻa qiladi. Alisher oʻqituvchiga (ayol) gul, oʻqituvchiga (erkak) otkritka sovgʻa qiladi. Bu — «кому?»: учительнице, учителю.","On 1 October it is Teacher's Day. Pupils give flowers and cards to their teachers. Alisher gives flowers to his (female) teacher and a card to his (male) teacher. This is «кому?»: учительнице, учителю."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: подру́ге, бра́ту, ма́ме, па́пе, дру́гу, ба́бушке, де́душке, учи́телю, Алише́ру, Ахма́ду, Ноди́ре. Слово «сестра́» — «сестре́»: ударение на окончании. Смотри на глагол: помога́ет, звони́т, да́рит.","Urgʻu: подру́ге, бра́ту, ма́ме, па́пе, дру́гу, ба́бушке, де́душке, учи́телю, Алише́ру, Ахма́ду, Ноди́ре. «Сестра́» — «сестре́»: urgʻu oxirgi boʻgʻinda. Feʼlga ham qarang: помога́ет, звони́т, да́рит.","Stress: подру́ге, бра́ту, ма́ме, па́пе, дру́гу, ба́бушке, де́душке, учи́телю, Алише́ру, Ахма́ду, Ноди́ре. The word «сестра́» — «сестре́»: the stress is on the ending. Mind the verb too: помога́ет, звони́т, да́рит.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Кому? Подруге, брату","1. Кому? Подруге, брату","1. Кому? Подруге, брату")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: -е (подруге), -у (брату), -ю (учителю). Множественное число (детям, друзьям) пока — готовые слова. Это дательный падеж.","Bu darsda: -е (подруге), -у (брату), -ю (учителю). Koʻplik (детям, друзьям) hozircha — tayyor soʻzlar. Bu — dativ (kimga?).","In this lesson: -е (подруге), -у (брату), -ю (учителю). The plural (детям, друзьям) is for now ready words. This is the dative case (to whom?).")}
${P("После глаголов «звонить, писать, помогать, давать, дарить» слово меняется: оно отвечает на вопрос «кому?» (дательный падеж). «Чему?» — вопрос к вещам, он будет позже. Сейчас — только «кому?» (люди). Смотрите на окончание.","«Звонить, писать, помогать, давать, дарить» dan keyin soʻz oʻzgaradi: u «кому?» (kimga?) savoliga javob beradi (dativ). «Чему?» — narsalar uchun savol, u keyinroq. Hozir faqat «кому?» (odamlar). Oxiriga qarang.","After the verbs «звонить, писать, помогать, давать, дарить» the word changes: it answers the question «кому?» (to whom?) — the dative case. «Чему?» is a question for things, it comes later. Now only «кому?» (people). Look at the ending.")}
${TBL([["Кто?","Kim?","Who?"],["Кому?","Kimga?","To whom?"],["Окончание","Oxiri","The ending"]],[["подруга","подруге","-а → -е"],["сестра","сестре","-а → -е"],["мама","маме","-а → -е"],["Нодира","Нодире","-а → -е"],["папа, дедушка","папе, дедушке","-а → -е"],["брат","брату","+ -у"],["друг","другу","+ -у"],["Алишер","Алишеру","+ -у"],["учитель","учителю","-ь → -ю"],["Мария","Марии","-ия → -ии"]])}
${P("«Папа» и «дедушка» — мужчины, но слова на -а: -а → -е (папе, дедушке). «Мария» — готовая форма: Марии. Эти формы запомните как слова.","«Папа» va «дедушка» — erkaklar, lekin soʻz -а bilan tugaydi: -а → -е (папе, дедушке). «Мария» — tayyor shakl: Марии. Bu shakllarni soʻz kabi yodlang.","«Папа» and «дедушка» are men, but the words end in -а: -а → -е (папе, дедушке). «Мария» is a ready form: Марии. Learn these forms as words.")}
${P("Много людей — детям, друзьям: -ам / -ям. Это готовые слова: «Я дарю конфеты детям. Я звоню друзьям.»","Koʻp odam — детям, друзьям: -ам / -ям. Bu tayyor soʻzlar: «Я дарю конфеты детям. Я звоню друзьям.»","Many people — детям, друзьям: -ам / -ям. These are ready words: «Я дарю конфеты детям. Я звоню друзьям.»")}
${HD("h3","","2. Что делаем — кому?","2. Что делаем — кому?","2. Что делаем — кому?")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["Что? Кому?","Nima? Kimga?","What? To whom?"]],[["звонить","Я звоню подруге."],["писать","Алишер пишет сообщение другу."],["помогать","Нодира помогает маме."],["говорить","Я говорю учителю: «Здравствуйте!»"],["давать","Я даю книгу брату."],["дарить","Я дарю цветы учительнице."],["показывать","Ахмад показывает фотографии Нодире."],["отправлять","Я отправляю письмо бабушке."],["объяснять","Нодира объясняет правило Алишеру."],["покупать","Я покупаю подарок сестре."]])}
${P("Чаще всего слова два: «что?» (книгу, письмо) и «кому?» (брату, маме). «Я даю книгу брату» = «Я даю брату книгу». У «звонить» и «помогать» только «кому?».","Koʻpincha ikkita soʻz boʻladi: «что?» (kitobni, xatni) va «кому?» (akaga, onaga). «Я даю книгу брату» = «Я даю брату книгу». «Звонить» va «помогать» da faqat «кому?» bor.","Most often there are two words: «что?» (книгу, письмо) and «кому?» (брату, маме). «Я даю книгу брату» = «Я даю брату книгу». «Звонить» and «помогать» have only «кому?».")}
${HD("h3","","3. Кого? или кому?","3. Кого? или кому?","3. Кого? или кому?")}
${TBL([["Кого?","Kimni?","Whom?"],["Кому?","Kimga?","To whom?"]],[["Я вижу подругу.","Я звоню подруге."],["Я люблю маму.","Я помогаю маме."],["Я знаю брата.","Я даю книгу брату."],["Я вижу учителя.","Я говорю учителю."]])}
${P("У мужчин разница в одной букве: брата (кого?) — брату (кому?). У женщин: подругу — подруге, маму — маме. Вы уже знаете слова «мне, тебе, ему, ей, нам, вам, им»: «Я звоню подруге» = «Я звоню ей».","Erkaklarda farq bitta harf: брата (kimni?) — брату (kimga?). Ayollarda: подругу — подруге, маму — маме. Siz «мне, тебе, ему, ей, нам, вам, им» soʻzlarini bilasiz: «Я звоню подруге» = «Я звоню ей».","For men the difference is one letter: брата (whom?) — брату (to whom?). For women: подругу — подруге, маму — маме. You already know «мне, тебе, ему, ей, нам, вам, им»: «Я звоню подруге» = «Я звоню ей».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Подруге, бабушке, сестре — в конце «е». Брату, другу, Алишеру — в конце «у». Учителю — «ю».","Подруге, бабушке, сестре — oxirida «е». Брату, другу, Алишеру — oxirida «у». Учителю — «ю».","Подруге, бабушке, сестре — «е» at the end. Брату, другу, Алишеру — «у» at the end. Учителю — «ю».")}</li>
<li>${NT("После обращения — запятая: «Нодира, кому ты звонишь?» Имена пишут с большой буквы.","Murojaatdan keyin vergul qoʻyiladi: «Нодира, кому ты звонишь?» Ismlar bosh harf bilan yoziladi.","A comma after the person you speak to: «Нодира, кому ты звонишь?» Names start with a capital letter.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я звоню подруге», «Я даю книгу брату», «Нодира помогает маме».","Men aytaman: «Я звоню подруге», «Я даю книгу брату», «Нодира помогает маме».","I say: «Я звоню подруге», «Я даю книгу брату», «Нодира помогает маме».")}</li>
<li>${NT("Я знаю: -а → -е (подруге, маме), + -у (брату, другу), -ь → -ю (учителю).","Men bilaman: -а → -е (подруге, маме), + -у (брату, другу), -ь → -ю (учителю).","I know: -а → -е (подруге, маме), + -у (брату, другу), -ь → -ю (учителю).")}</li>
<li>${NT("Я отличаю: «кого?» (брата) и «кому?» (брату).","Men farqlayman: «кого?» (брата) va «кому?» (брату).","I tell apart: «кого?» (брата) and «кому?» (брату).")}</li>
<li>${NT("Я могу заменить «подруге» на «ей», «брату» на «ему».","Men «подруге» ni «ей» ga, «брату» ni «ему» ga almashtira olaman.","I can replace «подруге» with «ей», «брату» with «ему».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} ${mR%10===1&&mR%100!==11?"минуты":"минут"}): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

/* Теория урока A1-9.1 «У меня есть» (модуль A1-9 «Есть и нет»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами; русские инструкции — со словарём-переводом. */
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

const goalRu=`Сказать, что у вас что-то есть («У меня есть брат»), спросить («У тебя есть телефон?») и ответить («Да, есть»). Знать семь форм: у меня, у тебя, у него, у неё, у нас, у вас, у них. Сказать, у кого что есть («У Нодиры есть альбом»).`;
const goalUz=`Sizda nimadir borligini aytish («У меня есть брат»), soʻrash («У тебя есть телефон?») va javob berish («Да, есть»). Yettita shaklni bilish: у меня, у тебя, у него, у неё, у нас, у вас, у них. Kimda nima borligini aytish («У Нодиры есть альбом»).`;
const goalEn=`To say that you have something («У меня есть брат»), to ask («У тебя есть телефон?») and to answer («Да, есть»). To know seven forms: у меня, у тебя, у него, у неё, у нас, у вас, у них. To say who has what («У Нодиры есть альбом»).`;
const compUz=[`Oʻzbek tilida: «Menda kitob bor» — «menda» (men + -da) va «bor». Ruscha ham xuddi shunday quriladi: «у меня» (menda) + «есть» (bor) + narsa: «У меня есть книга».`,`Ruscha «есть» ikki xil soʻz: «У меня есть книга» (bor) va «Я ем» (yemoq: есть). Ular boshqa-boshqa soʻzlar.`,`Ruschada «men … egaman» deb aytilmaydi. Xato: «Я есть книга». Toʻgʻrisi: «У меня есть книга».`];
const compEn=[`In English you say «I have a book» with the verb «have». In Russian there is no such verb here: «У меня есть книга» is, word for word, «at me there is a book».`,`There are two different Russian words «есть»: «У меня есть книга» (there is) and «Я ем» (to eat: есть). They are different words.`,`Common mistake: «Я есть книга». Say: «У меня есть книга». Another mistake: «Меня есть книга»: «у» is needed.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
// русские слова инструкций с переводом: [ru, uz, en]
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Расставьте","Joylashtiring","Put in order"],["Ответьте","Javob bering","Answer"],["Расскажите","Gapirib bering","Tell"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["правильный","toʻgʻri","correct"],["ошибка","xato","a mistake"],["предложение","gap","a sentence"],["реплика","replika","a line (of a dialogue)"],["номер","raqam","a number"],["карточка","kartochka","a card"],["в паре","juftlikda","in pairs"],["устно","ogʻzaki","aloud (spoken)"],["каждое слово — один раз","har bir soʻz — bir marta","each word once"],["какой?","qanday?","what kind?"],["нужно","kerak","needed"],["можно","mumkin","it is possible"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="После «нет», «много», «мало», «сколько» и предлогов — родительный падеж: -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)";
const FORMULA_UZ="«нет», «много», «мало», «сколько» va predloglardan keyin — qaratqich kelishigi (родительный падеж): -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)";
const FORMULA_EN="After «нет», «много», «мало», «сколько» and prepositions — the genitive case (родительный падеж): -а/-я (стол → стола, брат → брата) · -ы/-и (книга → книги, неделя → недели) · -а/-я (окно → окна)";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Чай и хлеб","Choy va non","Tea and bread"),NT("В Узбекистане гостю сразу предлагают чай и хлеб. Говорят: «Marhamat!» — «Пожалуйста!», в ответ: «Rahmat!» — «Спасибо!».","Oʻzbekistonda mehmonga darrov choy va non taklif qilishadi. «Marhamat!» — ruscha «Пожалуйста!», javobi: «Rahmat!» — ruscha «Спасибо!».","In Uzbekistan a guest is at once offered tea and bread. People say «Marhamat!» — «Пожалуйста!», and answer «Rahmat!» — «Спасибо!»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: у меня́, у тебя́, у него́, у кого́. Слово «есть» — один слог, знака ударения нет. «У неё» — ударение на «ё».","Urgʻu: у меня́, у тебя́, у него́, у кого́. «Есть» — bir boʻgʻin, urgʻu belgisi yoʻq. «У неё» da urgʻu «ё» da.","The stress: у меня́, у тебя́, у него́, у кого́. «Есть» has one syllable, no stress mark. In «у неё» the stress is on «ё».")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
${P("В заданиях русская инструкция стоит первой, а перевод — ниже. Вот слова из инструкций этого урока.","Topshiriqlarda ruscha koʻrsatma birinchi, tarjimasi esa pastda turadi. Mana shu darsdagi koʻrsatmalarning soʻzlari.","In the tasks the Russian instruction comes first and the translation is below it. Here are the words of this lesson's instructions.")}
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. У меня есть …","1. У меня есть …","1. У меня есть …")}
${P("Чтобы сказать, что у вас что-то есть, берём «у» + форму слова «я, ты, он …» + «есть» + вещь. Вещь стоит в обычной форме: книга, брат, дом.","Sizda nimadir borligini aytish uchun: «у» + «я, ты, он …» soʻzining shakli + «есть» + narsa. Narsa odatiy shaklda turadi: книга, брат, дом.","To say that you have something, take «у» + the form of «я, ты, он …» + «есть» + the thing. The thing stays in its usual form: книга, брат, дом.")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT("У + меня / тебя / него / неё / нас / вас / них + есть + вещь","У + меня / тебя / него / неё / нас / вас / них + есть + narsa","У + меня / тебя / него / неё / нас / вас / них + есть + a thing")}</div>
${TBL([["Кто?","Kim?","Who?"],["Форма","Shakl","Form"],["Пример","Misol","Example"]],[[["я","men","I"],"у меня","У меня есть книга."],[["ты","sen","you"],"у тебя","У тебя есть ручка."],[["он","u (erkak)","he"],"у него","У него есть брат."],[["она","u (ayol)","she"],"у неё","У неё есть сестра."],[["мы","biz","we"],"у нас","У нас есть дом."],[["вы","siz; sizlar","you (вы)"],"у вас","У вас есть сад."],[["они","ular","they"],"у них","У них есть двор."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("«У меня» — буквально «возле меня»: по-узбекски «menda». «Есть» — «bor». После «у» слова «он, она, они» получают н-: у него, у неё, у них. Учите эти формы целиком.","«У меня» — soʻzma-soʻz «mening yonimda»: oʻzbekcha «menda». «Есть» — «bor». «У» dan keyin «он, она, они» soʻzlari н- oladi: у него, у неё, у них. Bu shakllarni butunlay yodlang.","«У меня» is, word for word, «by me»: in Uzbek «menda». «Есть» is «bor». After «у» the words «он, она, они» get н-: у него, у неё, у них. Learn these forms whole."))}
${HD("h3","","2. Вопрос и ответ","2. Savol va javob","2. Question and answer")}
${P("Вопрос — то же самое предложение, но голос поднимается на вещи: «У тебя есть телефон?» Короткий ответ: «Да, есть.» Если спрашиваем «кто?» — «У кого есть мяч?» — отвечаем именем: «У Алишера.»","Savol — xuddi shu gap, lekin ovoz narsada koʻtariladi: «У тебя есть телефон?» Qisqa javob: «Да, есть.» «Kim?» deb soʻrasak — «У кого есть мяч?» — ism bilan javob beramiz: «У Алишера.»","A question is the same sentence, but the voice goes up on the thing: «У тебя есть телефон?» A short answer: «Да, есть.» If we ask «who?» — «У кого есть мяч?» — we answer with a name: «У Алишера.»")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["— У тебя есть брат?","— Да, есть."],["— У вас есть чай?","— Да, есть. Вот чай."],["— У кого есть мяч?","— У Алишера."]])}
${HD("h3","","3. У Нодиры есть …","3. У Нодиры есть …","3. У Нодиры есть …")}
${P("Если вы говорите о человеке по имени, имя после «у» меняется: «Нодира» — «у Нодиры». Имя «Кейт» не меняется: «у Кейт». Пока учите такие формы как готовые: у Нодиры, у Алишера, у Ахмада, у Анны, у Марии, у Кейт.","Agar ism bilan gapirsak, «у» dan keyin ism oʻzgaradi: «Нодира» — «у Нодиры». «Кейт» ismi oʻzgarmaydi: «у Кейт». Hozircha bunday shakllarni tayyor shakl sifatida yodlang: у Нодиры, у Алишера, у Ахмада, у Анны, у Марии, у Кейт.","If you speak about a person by name, the name changes after «у»: «Нодира» — «у Нодиры». The name «Кейт» does not change: «у Кейт». For now learn such forms as ready ones: у Нодиры, у Алишера, у Ахмада, у Анны, у Марии, у Кейт.")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${NT(FORMULA_RU,FORMULA_UZ,FORMULA_EN)} ${NT("Это пригодится в следующих уроках. В этом уроке формы «у меня, у Нодиры …» — готовые, учите их целиком.","Bu keyingi darslarda kerak boʻladi. Bu darsda «у меня, у Нодиры …» shakllari tayyor — ularni butunlay yodlang.","This will be needed in the next lessons. In this lesson the forms «у меня, у Нодиры …» are ready ones: learn them whole.")}</div>
${HD("h3","","4. Есть и без «есть»","4. «Есть» bilan va «есть» siz","4. With and without «есть»")}
${P("Если важно сказать, что вещь вообще есть, «есть» нужно: «У меня есть дом». Если мы описываем вещь (новый, большой, красивый), «есть» можно не говорить: «У меня новый дом». «У меня есть новый дом» — тоже верно.","Narsa umuman borligini aytish muhim boʻlsa, «есть» kerak: «У меня есть дом». Narsani tasvirlasak (yangi, katta, chiroyli), «есть» shart emas: «У меня новый дом». «У меня есть новый дом» ham toʻgʻri.","If it matters that the thing exists, «есть» is needed: «У меня есть дом». If we describe the thing (new, big, beautiful), «есть» can be dropped: «У меня новый дом». «У меня есть новый дом» is also correct.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«У» в начале предложения — с большой буквы: «У меня есть брат». Имя — с большой буквы: Нодира.","Gap boshida «У» — bosh harf bilan: «У меня есть брат». Ism — bosh harf bilan: Нодира.","«У» at the start of a sentence has a capital letter: «У меня есть брат». A name has a capital letter: Нодира.")}</li>
<li>${NT("После «Да» — запятая: «Да, есть.» В вопросе — «?» в конце.","«Да» dan keyin — vergul: «Да, есть.» Savolda oxirida «?» yoziladi.","After «Да» — a comma: «Да, есть.» In a question — «?» at the end.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю семь форм: у меня, у тебя, у него, у неё, у нас, у вас, у них.","Men yettita shaklni bilaman: у меня, у тебя, у него, у неё, у нас, у вас, у них.","I know the seven forms: у меня, у тебя, у него, у неё, у нас, у вас, у них.")}</li>
<li>${NT("Я говорю: «У меня есть …» и спрашиваю: «У тебя есть …?»","Men «У меня есть …» deyman va «У тебя есть …?» deb soʻrayman.","I say «У меня есть …» and ask «У тебя есть …?»")}</li>
<li>${NT("Я говорю о людях: «У Нодиры есть брат», «У него есть мяч».","Men odamlar haqida gapiraman: «У Нодиры есть брат», «У него есть мяч».","I speak about people: «У Нодиры есть брат», «У него есть мяч».")}</li>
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

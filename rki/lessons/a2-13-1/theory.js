/* Теория урока A2-13.1 «Все падежи: таблица и вопросы» (модуль A2-13 «Всё вместе»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Выбрать правильный падеж: по вопросу (кому? кого? о ком?), по предлогу (в, из, к, с, о) и по глаголу (звонить кому? видеть кого? думать о ком?). Увидеть все шесть падежей в одной таблице.`;
const goalUz=`Toʻgʻri kelishikni tanlash: savol boʻyicha (кому? кого? о ком?), predlog boʻyicha (в, из, к, с, о) va fel boʻyicha (звонить кому? видеть кого? думать о ком?). Oltita kelishikni bitta jadvalda koʻrish.`;
const goalEn=`To choose the right case: by the question (кому? кого? о ком?), by the preposition (в, из, к, с, о) and by the verb (звонить кому? видеть кого? думать о ком?). To see all six cases in one table.`;
const compUz=[`Oʻzbek tilida ham oltita kelishik bor, rus tilida ham. Bosh (kim?) — именительный. Qaratqich (-ning) — родительный, lekin «нет брата», «у брата» ham родительный. Tushum (-ni) — винительный. Joʻnalish (-ga) — дательный (kimga? — брату). Oʻrin-payt (-da) — предложный (где? — в школе, о брате). Chiqish (-dan) — «из, с, от» + родительный. «Bilan» — творительный (с братом).`,`Ehtiyot boʻling: «maktabga» — «в школу» (qayerga? — «в» + винительный), «kimga?» — «брату» (дательный): ikkalasida ham «-ga», lekin ruscha shakllar boshqa.`];
const compEn=[`English changes only pronouns (I — me, he — him). Russian changes every noun: брат — брата — брату — братом. The ending, and often the preposition, show the role of the word.`,`Watch out: one English «to» is two Russian cases: «to school» is «в школу» (в + accusative) and «to my brother» is «брату» (dative).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — все падежи́ вме́сте. Одна́ кни́га, две кни́ги, пять книг.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — barcha kelishiklar birga. Одна́ кни́га, две кни́ги, пять книг = bitta kitob, ikkita kitob, beshta kitob.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — all cases together. Одна́ кни́га, две кни́ги, пять книг = one book, two books, five books.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: ве́рить, ра́доваться, боя́ться, меша́ть, разреша́ть, улыба́ться, обраща́ться, напро́тив. В слове шум один слог: знака ударения нет.","Urgʻu: ве́рить, ра́доваться, боя́ться, меша́ть, разреша́ть, улыба́ться, обраща́ться, напро́тив. «Шум» — bir boʻgʻinli soʻz: urgʻu belgisi yoʻq.","Stress: ве́рить, ра́доваться, боя́ться, меша́ть, разреша́ть, улыба́ться, обраща́ться, напро́тив. The word шум has one syllable: no stress mark.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Три урока модуля — итог A2: падежи, числа («одна книга, две книги, пять книг»), письмо.","Modulning uchta darsi — A2 yakuni: kelishiklar, sonlar («одна книга, две книги, пять книг»), xat.","The three lessons of the module sum up A2: cases, numbers («одна книга, две книги, пять книг»), a letter.")}
${HD("h3","","2. Шесть падежей и их вопросы","2. Oltita kelishik va ularning savollari","2. Six cases and their questions")}
${P("У каждого падежа свои вопросы. Вопрос — главный помощник: поставьте вопрос к слову и найдите падеж.","Har bir kelishikning oʻz savoli bor. Savol — asosiy yordamchi: soʻzga savol bering va kelishikni toping.","Every case has its own questions. The question is the main helper: ask the question to the word and find the case.")}
${TBL([["Падеж","Kelishik","Case"],["Вопрос","Savol","Question"],["Пример","Misol","Example"]],[["именительный","кто? что?","Это брат. Это окно."],["винительный","кого? что?","Я вижу брата. Я вижу окно."],["родительный","кого? чего?","Нет брата. Нет окна."],["дательный","кому? чему?","Я звоню брату."],["творительный","кем? чем?","Я иду с братом."],["предложный","о ком? о чём?","Я думаю о брате."]])}
${compare}
${HD("h3","","3. Таблица: брат, сестра, окно","3. Jadval: брат, сестра, окно","3. Table: брат, сестра, окно")}
${TBL([["Вопрос","Savol","Question"],["брат","aka yoki uka","brother"],["сестра","opa yoki singil","sister"],["окно","deraza","window"]],[["кто? что?","брат","сестра","окно"],["кого? что?","брата","сестру","окно"],["кого? чего?","брата","сестры","окна"],["кому? чему?","брату","сестре","окну"],["кем? чем?","братом","сестрой","окном"],["о ком? о чём?","о брате","о сестре","об окне"]])}
${HD("h3","","4. Таблица: друг, подруга, дети","4. Jadval: друг, подруга, дети","4. Table: друг, подруга, дети")}
${TBL([["Вопрос","Savol","Question"],["друг","doʻst","friend"],["подруга","dugona","friend (female)"],["дети","bolalar","children"]],[["кто? что?","друг","подруга","дети"],["кого? что?","друга","подругу","детей"],["кого? чего?","друга","подруги","детей"],["кому? чему?","другу","подруге","детям"],["кем? чем?","другом","подругой","детьми"],["о ком? о чём?","о друге","о подруге","о детях"]])}
${NOTE(BT("Живое и неживое","Jonli va jonsiz","Living and non-living"),NT("В винительном падеже (кого? что?) смотрите на слово. Живое (кто?): брат, друг, дети — форма как в родительном: вижу брата, друга, детей. Неживое (что?): окно, стол, письмо — форма как в именительном: вижу окно. Слова на -а: сестра, подруга, книга — всегда -у: сестру, подругу, книгу.","Винительный падеж (кого? что?) — soʻzga qarang. Jonli (кто?): брат, друг, дети — shakli qaratqichdagidek: вижу брата, друга, детей. Jonsiz (что?): окно, стол, письмо — shakli bosh kelishikdagidek: вижу окно. -а bilan tugagan soʻzlar: сестра, подруга, книга — doim -у: сестру, подругу, книгу.","In the accusative (кого? что?) look at the word. Living (кто?): брат, друг, дети — the form is like the genitive: вижу брата, друга, детей. Non-living (что?): окно, стол, письмо — like the nominative: вижу окно. Words in -а: сестра, подруга, книга — always -у: сестру, подругу, книгу."))}
${HD("h3","","5. Предлоги и падежи","5. Predloglar va kelishiklar","5. Prepositions and cases")}
${P("После предлога слово стоит в нужном падеже. Предлоги нужно знать парами с вопросом: куда? — в школу, где? — в школе, откуда? — из школы.","Predlogdan keyin soʻz muayyan kelishikda turadi. Predloglarni savol bilan birga bilish kerak: куда? — в школу, где? — в школе, откуда? — из школы.","After a preposition the word stands in a certain case. Learn the prepositions together with the question: куда? — в школу, где? — в школе, откуда? — из школы.")}
${TBL([["Предлог","Predlog","Preposition"],["Падеж и пример","Kelishik va misol","Case and example"]],[["в, на (куда?)","винительный: Я иду в школу. Я иду на работу."],["в, на (где?), о","предложный: Я в школе. Я на работе. Я думаю о брате."],["из, с (откуда?), от","родительный: Я иду из школы, с работы, от друга."],["у, до, без, для, напротив","родительный: У брата. До парка. Без сахара. Для сестры. Напротив школы."],["к, по","дательный: Я иду к врачу. Я гуляю по городу."],["с, над, под, перед, за","творительный: С братом. Над столом. Под окном. Перед домом. За школой."]])}
${NOTE(BT("Два «с»","Ikkita «с»","Two «с»"),NT("Есть два «с»: с работы (откуда? — родительный) и с братом (с кем? — творительный). Смотрите на вопрос: откуда? или с кем?","Ikkita «с» bor: с работы (qayerdan? — qaratqich) va с братом (kim bilan? — «bilan»). Savolga qarang: откуда? yoki с кем?","There are two «с»: с работы (откуда? — genitive) and с братом (с кем? — instrumental). Look at the question: откуда? or с кем?"))}
${HD("h3","","6. Как выбрать падеж","6. Kelishikni qanday tanlash","6. How to choose the case")}
${P("Три шага: 1) вопрос; 2) предлог; 3) глагол. Пример: «Я звоню … (брат)». Вопрос: кому? Глагол «звонить» — кому? Значит: брату.","Uch qadam: 1) savol; 2) predlog; 3) fel. Misol: «Я звоню … (брат)». Savol: кому? «Звонить» fe'li — кому? Demak: брату.","Three steps: 1) the question; 2) the preposition; 3) the verb. Example: «Я звоню … (брат)». The question: кому? The verb «звонить» goes with кому? So: брату.")}
${TBL([["Глагол и вопрос","Fe'l va savol","Verb and question"],["Пример","Misol","Example"]],[["видеть, любить, ждать — кого? что?","Я вижу брата. Я люблю сестру. Мы ждём друга."],["бояться — кого? чего?","Кошка боится собаки."],["звонить, писать, помогать, верить, мешать, разрешать, радоваться, улыбаться — кому? чему?","Я звоню брату. Я пишу другу. Шум мешает Алишеру. Нодира радуется письму."],["быть, работать, заниматься — кем? чем?","Он был врачом. Я занимаюсь спортом."],["думать, говорить, рассказывать — о ком? о чём?","Я думаю о брате. Мы говорим о маме."],["обращаться — к кому?","Я обращаюсь к врачу."]])}
${HD("h3","","7. Ошибки, которых надо избегать","7. Qochish kerak boʻlgan xatolar","7. Mistakes to avoid")}
${P("✗ «Я звоню брат» (нужно: брату — кому?); ✗ «Я пишу друга» (нужно: другу — кому?); ✗ «Мы говорим о брата» (нужно: о брате — о ком?); ✗ «Я иду с брату» (нужно: с братом — с кем?); ✗ «Я иду в школе» (нужно: в школу — куда?). Слово после предлога не стоит в именительном падеже.","✗ «Я звоню брат» (kerak: брату — кому?); ✗ «Я пишу друга» (kerak: другу — кому?); ✗ «Мы говорим о брата» (kerak: о брате — о ком?); ✗ «Я иду с брату» (kerak: с братом — с кем?); ✗ «Я иду в школе» (kerak: в школу — куда?). Predlogdan keyin soʻz bosh kelishikda turmaydi.","✗ «Я звоню брат» (you need: брату — кому?); ✗ «Я пишу друга» (you need: другу — кому?); ✗ «Мы говорим о брата» (you need: о брате — о ком?); ✗ «Я иду с брату» (you need: с братом — с кем?); ✗ «Я иду в школе» (you need: в школу — куда?). After a preposition the word is not in the nominative.")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю шесть вопросов: кто? кого? кому? кем? о ком? и что? чего? чему? чем? о чём?","Men oltita savolni bilaman: кто? кого? кому? кем? о ком? va что? чего? чему? чем? о чём?","I know the six questions: кто? кого? кому? кем? о ком? and что? чего? чему? чем? о чём?")}</li>
<li>${NT("Я выбираю падеж по вопросу, по предлогу и по глаголу: звоню брату, иду с братом, думаю о брате.","Men kelishikni savol, predlog va fel boʻyicha tanlayman: звоню брату, иду с братом, думаю о брате.","I choose the case by the question, the preposition and the verb: звоню брату, иду с братом, думаю о брате.")}</li>
<li>${NT("Я знаю: вижу брата (живое), вижу окно (неживое); в школу (куда?), в школе (где?), из школы (откуда?).","Men bilaman: вижу брата (jonli), вижу окно (jonsiz); в школу (куда?), в школе (где?), из школы (откуда?).","I know: вижу брата (living), вижу окно (non-living); в школу (куда?), в школе (где?), из школы (откуда?).")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

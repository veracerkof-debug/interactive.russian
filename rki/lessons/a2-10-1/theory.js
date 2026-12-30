/* Теория урока A2-10.1 «Какой? Какая? Какое? Какие?» (модуль A2-10 «Какой? Лучше?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// компактная таблица (пять столбцов на 390 px): меньше отступы и шрифт
const TBLC=(head,rows)=>{const st=' style="padding:7px 4px"';return `<div class="card tw" style="padding:6px 8px"><table style="font-size:14px">${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c).replace("<td",`<td${st}`)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Описывать вещи и людей: «новая куртка», «серый костюм», «добрая подруга». Менять окончание прилагательного по роду, числу и вопросу: «Я вижу новую куртку», «нет новой куртки», «звоню новому другу», «с новой подругой», «в новом магазине». Спросить: «Какой? Какая? Какое? Какие?», «Какого цвета?».`;
const goalUz=`Narsalar va odamlarni tasvirlash: «новая куртка», «серый костюм», «добрая подруга». Sifatning oxirini jins, son va savolga qarab oʻzgartirish: «Я вижу новую куртку», «нет новой куртки», «звоню новому другу», «с новой подругой», «в новом магазине». Soʻrash: «Какой? Какая? Какое? Какие?», «Какого цвета?».`;
const goalEn=`To describe things and people: «новая куртка», «серый костюм», «добрая подруга». To change the ending of the adjective by gender, number and the question: «Я вижу новую куртку», «нет новой куртки», «звоню новому другу», «с новой подругой», «в новом магазине». To ask: «Какой? Какая? Какое? Какие?», «Какого цвета?».`;
const compUz=[`Oʻzbek tilida sifat oʻzgarmaydi: «yangi uy», «yangi uyda», «yangi uyga» — faqat ot oʻzgaradi. Rus tilida sifat ham otga mos ravishda oʻzgaradi: «новый дом», «в новом доме», «к новому дому». Shuning uchun har gal ikkita soʻzning oxiriga qarang.`,`Oʻzbek tilida jins yoʻq. Rus tilida sifat otning jinsini koʻrsatadi: «новый магазин» (erkak), «новая куртка» (ayol), «новое кафе» (oʻrta), «новые брюки» (koʻplik).`];
const compEn=[`In English the adjective never changes: «a new house», «in a new house», «to a new house». In Russian the adjective changes together with the noun: «новый дом», «в новом доме», «к новому дому». So look at the ends of both words every time.`,`English has no gender in adjectives. A Russian adjective shows the gender of the noun: «новый магазин» (masculine), «новая куртка» (feminine), «новое кафе» (neuter), «новые брюки» (plural).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.";
const FORMULA_TR_UZ="Како́й? = qanday? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = solishtirish. Са́мый большо́й = eng katta.";
const FORMULA_TR_EN="Како́й? = what kind? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = comparison. Са́мый большо́й = the biggest.";
const HEADG=[["м. р.","erkak","masc."],["ж. р.","ayol","fem."],["ср. р.","oʻrta","neut."],["мн.","koʻplik","pl."]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Окончания -ого, -ег​о читаются [ва]: нового = [но́вава], синего = [си́нива]. Ударение в слове «большой» — на окончании: большо́й, больша́я, большо́е, больши́е. У слов «серый», «новый», «красивый» ударение на основе и не меняется: но́вого, но́вой, но́вому.","Oxiri -ого, -ег​о [ва] deb oʻqiladi: нового = [но́вава], синего = [си́нива]. «Большой» soʻzida urgʻu oxirida: большо́й, больша́я, большо́е, больши́е. «Серый», «новый», «красивый» soʻzlarida urgʻu asosda va oʻzgarmaydi: но́вого, но́вой, но́вому.","The endings -ого, -ег​о are read [va]: нового = [но́вава], синего = [си́нива]. In «большой» the stress is on the ending: большо́й, больша́я, большо́е, больши́е. In «серый», «новый», «красивый» the stress stays on the stem: но́вого, но́вой, но́вому.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Како́й? Кака́я? Како́е? Каки́е?","1. Како́й? Кака́я? Како́е? Каки́е?","1. Како́й? Кака́я? Како́е? Каки́е?")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("«Какой?» спрашивает о признаке. Прилагательное стоит перед существительным и берёт его род и число. Род видно по существительному: согласная — м. р. (магазин), -а/-я — ж. р. (куртка), -о/-е — ср. р. (платье, кафе); «брюки» — только мн.","«Какой?» belgi haqida soʻraydi (qanday?). Sifat otdan oldin turadi va otning jinsi va soni bilan mos keladi. Jinsni otdan bilasiz: undosh — erkak (магазин), -а/-я — ayol (куртка), -о/-е — oʻrta (платье, кафе); «брюки» — faqat koʻplik.","«Какой?» asks about a quality (what kind?). The adjective stands before the noun and takes its gender and number. The noun shows the gender: a consonant — masc. (магазин), -а/-я — fem. (куртка), -о/-е — neut. (платье, кафе); «брюки» is plural only.")}
${HD("h3","","2. Таблица окончаний: «новый»","2. Oxirlar jadvali: «новый»","2. The table of endings: «новый»")}
${P("Окончание прилагательного зависит от рода и от вопроса, который задаёт слово перед существительным (кому? с кем? где?). Вот полная таблица; эти вопросы вы знаете из модулей 1–8.","Sifatning oxiri jinsga va otdan oldingi soʻz beradigan savolga (kimga? kim bilan? qayerda?) bogʻliq. Mana toʻliq jadval; bu savollarni A1–A2-8 modullardan bilasiz.","The ending of the adjective depends on the gender and on the question set by the word before the noun (кому? с кем? где?). Here is the full table; you know these questions from modules 1–8.")}
${TBLC([["Вопрос","Savol","Question"],HEADG[0],HEADG[1],HEADG[2],HEADG[3]],[
["Кто? Что? (им.)","новый","новая","новое","новые"],
["Что? (вин.)","новый","новую","новое","новые"],
["Кого? (вин.)","нового","новую","новое","новых"],
["У кого?","нового","новой","нового","новых"],
["Кому?","новому","новой","новому","новым"],
["С кем?","новым","новой","новым","новыми"],
["О ком?","новом","новой","новом","новых"]])}
${P("Строки: «Что?» — вещи (вижу новый магазин); «Кого?» — люди и животные (вижу нового друга); «У кого?» — после «нет, у, из, для, около» (нет новой куртки). Что видно в таблице: у ж. р. после «новую» везде одно окончание -ой; у м. р. и ср. р. окончания одинаковые, кроме первых трёх строк; у мн. числа -ых, -ым, -ыми, -ых. Для людей (м. р. и мн.) на вопрос «кого?» окончание такое же, как в «нет друга»: «Я вижу нового друга», «новых друзей». Для вещей — как «что?»: «Я вижу новый магазин». Одушевлённых слов среднего рода почти нет, поэтому «Кого?» в ср. р. — как «Что?».","Qatorlar: «Что?» — narsalar (вижу новый магазин); «Кого?» — odamlar va hayvonlar (вижу нового друга); «У кого?» — «нет, у, из, для, около» dan keyin (нет новой куртки). Jadvalda: ayol jinsida «новую» dan keyin hamma joyda bitta oxir -ой; erkak va oʻrta jinsda oxirlar bir xil (dastlabki uch qatordan tashqari); koʻplikda -ых, -ым, -ыми, -ых. Odamlar uchun (erkak va koʻplik) «кого?» savolida oxir «нет друга» dagi kabi: «Я вижу нового друга», «новых друзей». Narsalar uchun «что?» kabi: «Я вижу новый магазин». Oʻrta jinsda jonli otlar deyarli yoʻq, shuning uchun oʻrta jinsda «Кого?» — «Что?» kabi.","Rows: «Что?» — things (вижу новый магазин); «Кого?» — people and animals (вижу нового друга); «У кого?» — after «нет, у, из, для, около» (нет новой куртки). In the table: for the feminine, after «новую» there is one ending -ой everywhere; masculine and neuter endings are the same, except the first three rows; plural has -ых, -ым, -ыми, -ых. For people (masculine and plural) the question «кого?» takes the same ending as in «нет друга»: «Я вижу нового друга», «новых друзей». For things it is like «что?»: «Я вижу новый магазин». Neuter nouns are almost never animate, so in the neuter «Кого?» is like «Что?».")}
${HD("h3","","3. Как выбрать форму","3. Shaklni qanday tanlash","3. How to choose the form")}
${P("Три шага: 1) какой род и число у существительного? 2) какой вопрос задаёт сигнал — предлог или глагол? 3) возьмите окончание из таблицы.","Uch qadam: 1) otning jinsi va soni qanday? 2) signal — old koʻmakchi yoki feʼl — qanday savol beradi? 3) oxirni jadvaldan oling.","Three steps: 1) what is the gender and number of the noun? 2) what question does the signal — the preposition or the verb — give? 3) take the ending from the table.")}
${TBL([["Сигнал","Signal","Signal"],["Пример","Misol","Example"]],[
["хочу купить, вижу; идём в","новую куртку, нового друга, в новый магазин"],
["нет, у, из, для, около","нет новой куртки, у нового друга, из нового магазина"],
["звоню, помогаю, к","звоню новому другу, к новому врачу"],
["с, перед, рядом с","с новой подругой, перед новым домом"],
["живём в, были в; о","в новом доме, о новой работе"]])}
${HD("h3","","4. «Синий» и «большой»","4. «Синий» va «большой»","4. «Синий» and «большой»")}
${P("Другие прилагательные меняются так же, меняются только гласные окончаний. «Синий» (мягкое): синий, синяя, синее, синие; синего, синей, синему, синим, синем; синюю, синих, синими. «Большой» (ударение на окончании): большой, большая, большое, большие; большого, большой, большому, большим, большом.","Boshqa sifatlar ham shunday oʻzgaradi, faqat oxirdagi unlilar farq qiladi. «Синий» (yumshoq): синий, синяя, синее, синие; синего, синей, синему, синим, синем; синюю, синих, синими. «Большой» (urgʻu oxirda): большой, большая, большое, большие; большого, большой, большому, большим, большом.","Other adjectives change in the same way, only the vowels of the endings differ. «Синий» (soft): синий, синяя, синее, синие; синего, синей, синему, синим, синем; синюю, синих, синими. «Большой» (stress on the ending): большой, большая, большое, большие; большого, большой, большому, большим, большом.")}
${HD("h3","","5. «Хороший» и «русский»","5. «Хороший» va «русский»","5. «Хороший» and «русский»")}
${P("Если перед окончанием стоит г, к, х, ж, ч, ш, щ, то вместо ы пишем и: хороший, хорошие; русский, русские. После ж, ч, ш, щ безударное окончание пишется с е: -его, -ей, -ему, -ем (хорошего, хорошей, хорошему, о хорошем), -ее (хорошее); -ая и -ую не меняются. После г, к, х остальные окончания обычные: русского, русской, русскому, о русском.","Agar oxirdan oldin г, к, х, ж, ч, ш, щ tursa, ы oʻrniga и yoziladi: хороший, хорошие; русский, русские. ж, ч, ш, щ dan keyin urgʻusiz oxir е bilan yoziladi: -ег​о, -ей, -ему, -ем (хорошего, хорошей, хорошему, о хорошем), -ее (хорошее); -ая va -ую oʻzgarmaydi. г, к, х dan keyin boshqa oxirlar odatdagidek: русского, русской, русскому, о русском. Yaʼni «новый» kabi, lekin ж, ч, ш, щ dan keyin -ого oʻrniga -ег​о, -ой oʻrniga -ей va hokazo.","If г, к, х, ж, ч, ш, щ stands before the ending, write и instead of ы: хороший, хорошие; русский, русские. After ж, ч, ш, щ an unstressed ending is written with е: -ег​о, -ей, -ему, -ем (хорошего, хорошей, хорошему, о хорошем), -ее (хорошее); -ая and -ую do not change. After г, к, х the other endings are usual: русского, русской, русскому, о русском. So it is like «новый», but after ж, ч, ш, щ we write -ег​о instead of -ого, -ей instead of -ой, and so on.")}
${TBLC([["Вопрос","Savol","Question"],HEADG[0],HEADG[1],HEADG[2],HEADG[3]],[
["Кто? Что?","хороший","хорошая","хорошее","хорошие"],
["Кого?","хорошего","хорошую","хорошее","хороших"],
["Кому?","хорошему","хорошей","хорошему","хорошим"],
["С кем?","хорошим","хорошей","хорошим","хорошими"],
["О ком?","хорошем","хорошей","хорошем","хороших"]])}
<div class="card"><p class="ru">${fmt("Я вижу хорошего врача. Я звоню хорошему врачу. Я говорю о русском друге и гуляю с русским другом.")}</p></div>
${HD("h3","","6. Какого цвета?","6. Какого цвета?","6. Какого цвета?")}
${P("«Какого цвета платье?» — «Платье голубое». «Какого цвета брюки?» — «Брюки серые». Цвет можно спросить и так: «Какой это цвет?».","«Какого цвета платье?» — «Платье голубое». «Какого цвета брюки?» — «Брюки серые». Rang haqida shunday ham soʻraladi: «Какой это цвет?».","«Какого цвета платье?» — «Платье голубое». «Какого цвета брюки?» — «Брюки серые». You can also ask: «Какой это цвет?».")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «новый магазин», «новая куртка», «новое кафе», «новые брюки».","Men aytaman: «новый магазин», «новая куртка», «новое кафе», «новые брюки».","I say: «новый магазин», «новая куртка», «новое кафе», «новые брюки».")}</li>
<li>${NT("Я меняю окончание по таблице: «нет новой куртки», «звоню новому другу», «с новым другом», «в новом магазине».","Men oxirni jadval boʻyicha oʻzgartiraman: «нет новой куртки», «звоню новому другу», «с новым другом», «в новом магазине».","I change the ending by the table: «нет новой куртки», «звоню новому другу», «с новым другом», «в новом магазине».")}</li>
<li>${NT("Я говорю «нового друга» (человек) и «новый магазин» (вещь).","Men «нового друга» (odam) va «новый магазин» (narsa) deyman.","I say «нового друга» (a person) and «новый магазин» (a thing).")}</li>
<li>${NT("Я спрашиваю: «Какого цвета платье?», «Можно примерить синюю куртку?».","Men soʻrayman: «Какого цвета платье?», «Можно примерить синюю куртку?».","I ask: «Какого цвета платье?», «Можно примерить синюю куртку?».")}</li>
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

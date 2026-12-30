/* Теория урока A2-10.3 «Самый; такой же, как» (модуль A2-10 «Какой? Лучше?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать «самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы». Сказать «такой же телефон, как у тебя». Выбрать «самый» или «такой же» по сигналу: в городе, на рынке, из всех — самый; как у … — такой же. Сказать «мой лучший друг».`;
const goalUz=`«Самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы» deb aytish. «Такой же телефон, как у тебя» deb aytish. «Самый» yoki «такой же» ni signal boʻyicha tanlash: в городе, на рынке, из всех — самый; как у … — такой же. «Мой лучший друг» deb aytish.`;
const goalEn=`To say «самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы». To say «такой же телефон, как у тебя». To choose «самый» or «такой же» by the signal: в городе, на рынке, из всех — самый; как у … — такой же. To say «мой лучший друг».`;
const compUz=[`Oʻzbek tilida «eng» soʻzi oʻzgarmaydi: eng katta doʻkon, eng katta qovun, eng katta soat. Rus tilida «самый» ham, sifat ham otga mos oʻzgaradi: самый большой магазин, самая большая дыня, самые большие часы.`,`Oʻzbek tilida «bir xil», «xuddi shunday» oʻzgarmaydi. Rus tilida «такой же» jinsga va songa qarab oʻzgaradi: такой же телефон, такая же сумка, такие же часы.`];
const compEn=[`English «the biggest» does not change: the biggest shop, the biggest melon, the biggest watches. In Russian both «самый» and the adjective change with the noun: самый большой магазин, самая большая дыня, самые большие часы.`,`English «the same … as» does not change. Russian «такой же» changes with gender and number: такой же телефон, такая же сумка, такие же часы.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Како́й? — но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше — сравне́ние. Са́мый большо́й — пе́рвый.";
const FORMULA_TR_UZ="Како́й? = qanday? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = solishtirish. Са́мый большо́й = eng katta.";
const FORMULA_TR_EN="Како́й? = what kind? но́вый, но́вая, но́вое, но́вые. Быстре́е, лу́чше = comparison. Са́мый большо́й = the biggest.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("На рынке","Bozorda","At the market"),NT("На рынке сначала говорят продавцу «Здравствуйте!». Потом покупатель спрашивает: «Какая дыня самая вкусная?» Продавец показывает дыню и отвечает.","Bozorda avval sotuvchiga «Здравствуйте!» deyiladi. Keyin xaridor soʻraydi: «Какая дыня самая вкусная?» Sotuvchi qovunni koʻrsatadi va javob beradi.","At the market you first say «Здравствуйте!» to the seller. Then the buyer asks: «Какая дыня самая вкусная?» The seller shows a melon and answers."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: са́мый, са́мая, са́мое, са́мые; тако́й же, така́я же, тако́е же, таки́е же; лу́чший; друго́й. Слово «же» читается слитно: «такой же» — как одно слово.","Urgʻu: са́мый, са́мая, са́мое, са́мые; тако́й же, така́я же, тако́е же, таки́е же; лу́чший; друго́й. «Же» soʻzi oldingi soʻz bilan qoʻshib oʻqiladi: «такой же» — bitta soʻz kabi.","Stress: са́мый, са́мая, са́мое, са́мые; тако́й же, така́я же, тако́е же, таки́е же; лу́чший; друго́й. The word «же» is read together with the word before it: «такой же» sounds like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула","1. Formula","1. The formula")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — третья часть формулы: «самый большой». Ещё в уроке: «такой же, как» и «лучший друг».","Bu darsda — formulaning uchinchi qismi: «самый большой». Yana darsda: «такой же, как» va «лучший друг».","This lesson is about the third part of the formula: «самый большой». Also in the lesson: «такой же, как» and «лучший друг».")}
${HD("h3","","2. Самый, самая, самое, самые","2. Самый, самая, самое, самые","2. Самый, самая, самое, самые")}
${P("«Самый» стоит перед прилагательным и согласуется с существительным: «самый» и прилагательное имеют одинаковые окончания.","«Самый» — «eng» soʻzi. U sifatdan oldin turadi va otga mos keladi: «самый» va sifat bir xil qoʻshimchalarga ega.","«Самый» is the word for «the most». It stands before the adjective and agrees with the noun: «самый» and the adjective have the same endings.")}
${TBL([["Какое слово?","Qaysi ot?","Which noun?"],["Форма","Shakl","Form"]],[[["он: магазин, дом, мост","он: магазин, дом, мост","он: магазин, дом, мост"],"самый большой магазин"],[["она: дыня, сумка, улица","она: дыня, сумка, улица","она: дыня, сумка, улица"],"самая большая дыня"],[["оно: окно, кафе, платье","оно: окно, кафе, платье","оно: окно, кафе, платье"],"самое большое окно"],[["они: часы, яблоки, цветы","они: часы, яблоки, цветы","они: часы, яблоки, цветы"],"самые большие часы"]])}
${P("Прилагательное то же, что в «какой? какая? какое? какие?»: новый, новая, новое, новые; красивый, красивая, красивое, красивые.","Sifat «какой? какая? какое? какие?» dagi kabi: новый, новая, новое, новые; красивый, красивая, красивое, красивые.","The adjective is the same as in «какой? какая? какое? какие?»: новый, новая, новое, новые; красивый, красивая, красивое, красивые.")}
${HD("h3","","3. Самый — из чего?","3. Самый — nimalar ichida?","3. The most — among what?")}
${P("«Самый» выбирает одно из многих: один магазин в городе, одну дыню на рынке. Поэтому рядом часто есть слова «в городе», «в магазине», «на рынке», «из всех».","«Самый» koʻpdan bittasini tanlaydi: shahardagi bitta doʻkon, bozordagi bitta qovun. Shuning uchun yonida koʻpincha «в городе», «в магазине», «на рынке», «из всех» boʻladi.","«Самый» picks one of many: one shop in the city, one melon at the market. That is why you often see «в городе», «в магазине», «на рынке», «из всех» nearby.")}
${TBL([["Сигнал","Signal","Signal"],["Пример","Misol","Example"]],[["в городе","Это самый большой магазин в городе."],["на рынке","Это самая свежая дыня на рынке."],["в магазине","Это самые дорогие часы в магазине."],["из всех","Это самое вкусное мороженое из всех."]])}
${HD("h3","","4. Я люблю самую вкусную дыню","4. Я люблю самую вкусную дыню","4. Я люблю самую вкусную дыню")}
${P("После глаголов «люблю, хочу, выбрала, купил» слово стоит в винительном падеже. У слов женского рода: «самая вкусная» → «самую вкусную» (дыня → дыню). У остальных слов форма та же.","«Люблю, хочу, выбрала, купил» kabi feʼllardan keyin soʻz vinitelniy (В. п.) da turadi. Ayol jinsidagi soʻzlarda: «самая вкусная» → «самую вкусную» (дыня → дыню). Boshqa soʻzlarda shakl oʻzgarmaydi.","After verbs like «люблю, хочу, выбрала, купил» the word is in the accusative. With feminine words: «самая вкусная» → «самую вкусную» (дыня → дыню). With the other words the form stays the same.")}
${TBL([["Кто или что?","Kim yoki nima?","Who or what?"],["Что? (вижу, люблю, купил)","Nimani? (koʻraman, yaxshi koʻraman, sotib oldim)","What? (I see, I like, I bought)"]],[["самая вкусная дыня","Я люблю самую вкусную дыню."],["самый лёгкий рюкзак","Алишер хочет самый лёгкий рюкзак."],["самое красивое платье","Нодира выбрала самое красивое платье."],["самые дорогие часы","Реза купил самые дорогие часы."]])}
${HD("h3","","5. Такой же, такая же, такое же, такие же","5. Такой же, такая же, такое же, такие же","5. Такой же, такая же, такое же, такие же")}
${P("«Такой же» тоже согласуется с существительным. Рядом всегда есть «как у …»: у кого такая же вещь.","«Такой же» — «bir xil, xuddi shunday». U ham otga mos keladi. Yonida doim «как у …» boʻladi — kim bilan solishtiramiz.","«Такой же» means «the same». It also agrees with the noun. Nearby there is always «как у …» — who we compare with.")}
${TBL([["Какое слово?","Qaysi ot?","Which noun?"],["Форма","Shakl","Form"]],[[["он: телефон, рюкзак","он: телефон, рюкзак","он: телефон, рюкзак"],"У меня такой же телефон, как у тебя."],[["она: сумка, куртка","она: сумка, куртка","она: сумка, куртка"],"У Нодиры такая же сумка, как у Анны."],[["оно: платье, окно","оно: платье, окно","оно: платье, окно"],"У Марии такое же платье, как у Кейт."],[["они: часы","они: часы","они: часы"],"У Кейт такие же часы, как у Резы."]])}
${P("«Как у меня, как у тебя, как у него, как у неё, как у нас, как у вас, как у них»; «как у Анны, как у Ахмада, как у Нодиры» — после «у» имя меняется, как в уроках про «у меня есть».","«Как у меня, как у тебя, как у него, как у неё, как у нас, как у вас, как у них»; «как у Анны, как у Ахмада, как у Нодиры» — «у» dan keyin ism «у меня есть» darslaridagi kabi oʻzgaradi.","«Как у меня, как у тебя, как у него, как у неё, как у нас, как у вас, как у них»; «как у Анны, как у Ахмада, как у Нодиры» — after «у» the name changes, as in the lessons about «у меня есть».")}
${P("Винительный: «Я хочу такую же сумку, как у тебя» (сумка → такую же). «Я хочу такой же телефон» — форма та же.","Vinitelniy: «Я хочу такую же сумку, как у тебя» (сумка → такую же). «Я хочу такой же телефон» — shakl oʻzgarmaydi.","The accusative: «Я хочу такую же сумку, как у тебя» (сумка → такую же). «Я хочу такой же телефон» — the form stays the same.")}
${HD("h3","","6. Самый или такой же?","6. Самый yoki такой же?","6. Самый or такой же?")}
${TBL([["Подсказка","Maslahat","Hint"],["Слово","Soʻz","Word"]],[["в городе, на рынке, в магазине, из всех","самый, самая, самое, самые"],["как у меня, как у тебя, как у Анны","такой же, такая же, такое же, такие же"]])}
${TBL([["Самый","Eng …","The most …"],["Такой же","Xuddi shunday","The same"]],[["Это самый большой рынок в городе.","У Анны такой же рюкзак, как у меня."],["Нодира выбрала самую красивую шапку.","У Кейт такая же шапка, как у Марии."]])}
${HD("h3","","7. Лучший друг; другой","7. Лучший друг; другой","7. Лучший друг; другой")}
${P("«Лучший друг», «лучшая подруга» — готовые слова: Ахмад — мой лучший друг; Нодира — моя лучшая подруга. «Другой» — не такой же: У меня другой телефон. «Другой, другая, другое, другие» — по роду и числу.","«Лучший друг», «лучшая подруга» — tayyor soʻzlar: Ахмад — мой лучший друг; Нодира — моя лучшая подруга. «Другой» — bir xil emas, boshqa: У меня другой телефон. «Другой, другая, другое, другие» — jins va songa qarab.","«Лучший друг», «лучшая подруга» are ready-made words: Ахмад — мой лучший друг; Нодира — моя лучшая подруга. «Другой» is not the same, different: У меня другой телефон. «Другой, другая, другое, другие» — by gender and number.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«Такой же» — два слова, пишутся отдельно: такой же, такая же, такое же, такие же. «Самый» — одно слово.","«Такой же» — ikki soʻz, alohida yoziladi: такой же, такая же, такое же, такие же. «Самый» — bitta soʻz.","«Такой же» is two words, written separately: такой же, такая же, такое же, такие же. «Самый» is one word.")}</li>
<li>${NT("«Выбрала самую красивую» — окончание -ую. «Это самая красивая» — окончание -ая.","«Выбрала самую красивую» — -ую qoʻshimchasi. «Это самая красивая» — -ая qoʻshimchasi.","«Выбрала самую красивую» — the ending -ую. «Это самая красивая» — the ending -ая.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы».","Men aytaman: «самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы».","I say: «самый большой магазин», «самая вкусная дыня», «самое красивое кафе», «самые дорогие часы».")}</li>
<li>${NT("Я говорю: «Нодира выбрала самую красивую шапку» — у слов женского рода после глагола «самую».","Men aytaman: «Нодира выбрала самую красивую шапку» — ayol jinsidagi soʻzlarda feʼldan keyin «самую».","I say: «Нодира выбрала самую красивую шапку» — with feminine words after a verb: «самую».")}</li>
<li>${NT("Я говорю: «У меня такой же телефон, как у тебя»; «У Нодиры такая же сумка, как у Анны».","Men aytaman: «У меня такой же телефон, как у тебя»; «У Нодиры такая же сумка, как у Анны».","I say: «У меня такой же телефон, как у тебя»; «У Нодиры такая же сумка, как у Анны».")}</li>
<li>${NT("Я выбираю по подсказке: в городе, на рынке, из всех — самый; как у … — такой же.","Men maslahat boʻyicha tanlayman: в городе, на рынке, из всех — самый; как у … — такой же.","I choose by the hint: в городе, на рынке, из всех — самый; как у … — такой же.")}</li>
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

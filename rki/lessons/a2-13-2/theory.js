/* Теория урока A2-13.2 «Числительные в предложении» (модуль A2-13 «Всё вместе»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Правильно сказать число и слово после него: «один день, два дня, пять дней». Сказать, сколько вам лет («Мне двадцать один год»), сколько что стоит («сто рублей»), когда («в два часа») и сколько («много книг»). Знать слова «первый, второй, третий». Повторить формулу модуля.`;
const goalUz=`Son va undan keyingi soʻzni toʻgʻri aytish: «один день, два дня, пять дней». Yoshni («Мне двадцать один год»), narxni («сто рублей»), vaqtni («в два часа») va miqdorni («много книг») aytish. «Первый, второй, третий» soʻzlarini bilish. Modul formulasini takrorlash.`;
const goalEn=`To say a number and the word after it correctly: «один день, два дня, пять дней». To say how old you are («Мне двадцать один год»), how much something costs («сто рублей»), when («в два часа») and how many («много книг»). To know the words «первый, второй, третий». To review the formula of the module.`;
const compUz=[`Oʻzbek tilida son bilan soʻz oʻzgarmaydi: «besh kitob», «yigirma bir kun», «ikki soat». Ruscha soʻz son bilan oʻzgaradi: 1 → книга, 2–4 → книги, 5+ → книг. Shuning uchun «ikki soat» — «два часа», «besh soat» — «пять часов».`,`Xatolar: ✗ «пять книга», ✗ «два брат», ✗ «Мне двадцать год», ✗ «в три часов». Toʻgʻrisi: «пять книг», «два брата», «Мне двадцать лет», «в три часа».`];
const compEn=[`In English the word after a number has one form for all numbers above one: “five books”, “twenty days”. In Russian it has three forms: 1 → книга, 2–4 → книги, 5+ → книг. So “two hours” is «два часа», “five hours” is «пять часов».`,`Mistakes: ✗ «пять книга», ✗ «два брат», ✗ «Мне двадцать год», ✗ «в три часов». Correct: «пять книг», «два брата», «Мне двадцать лет», «в три часа».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — все паде́жи вме́сте. Одна́ кни́га, две кни́ги, пять книг.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — barcha kelishiklar birga. Одна́ кни́га, две кни́ги, пять книг = bitta kitob, ikkita kitob, beshta kitob.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — all cases together. Одна́ кни́га, две кни́ги, пять книг = one book, two books, five books.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: килогра́мм, ли́тров, бу́тылка, шту́ка, апельси́н, помидо́р, бана́н, арбу́з, абрико́с, секу́нда, приме́рно. Слова год, час, день, дня, пять, сто, два — односложные: знака ударения нет.","Urgʻu: килогра́мм, ли́тров, бу́тылка, шту́ка, апельси́н, помидо́р, бана́н, арбу́з, абрико́с, секу́нда, приме́рно. «Год», «час», «день», «дня», «пять», «сто», «два» — bir boʻgʻinli soʻzlar: urgʻu belgisi yoʻq.","Stress: килогра́мм, ли́тров, бу́тылка, шту́ка, апельси́н, помидо́р, бана́н, арбу́з, абрико́с, секу́нда, приме́рно. The words год, час, день, дня, пять, сто, два have one syllable: no stress mark.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Это три урока модуля. Здесь — число и слово после него: слово меняется. Падежи вместе вы уже знаете.","Bu modulning uchta darsi. Bu yerda — sonlar: son bilan soʻz oʻzgaradi. Kelishiklarni siz allaqachon bilasiz.","These are the three lessons of the module. Here are numbers: after a number the word changes. You already know the cases together.")}
${HD("h3","","2. Один, два, пять: слово после числа","2. Bir, ikki, besh: sondan keyingi soʻz","2. One, two, five: the word after the number")}
${P("После числа слово меняется. Число 1 — слово как в словаре: «один день». После 2, 3, 4 — форма «дня» (родительный падеж, один предмет). После 5 и больше — форма «дней» (родительный падеж, много предметов). Слова пять, двадцать, сто не меняются. Меняются только один / одна / одно и два / две — по роду. Почему так? Так сложилось исторически: учите число вместе со словом.","Sondan keyin soʻz oʻzgaradi. 1 — soʻz lugʻatdagidek: «один день». 2, 3, 4 — «дня» shakli (birlikdagi qaratqich kelishigi). 5 va undan koʻp — «дней» shakli (koʻplikdagi qaratqich kelishigi). Sonlarning oʻzi (пять, двадцать, сто) oʻzgarmaydi. Faqat один / одна / одно va два / две jinsga qarab oʻzgaradi. Nega shunday? Tarixan shunday boʻlgan: sonni soʻz bilan birga yodlang.","After a number the word changes. 1 — the word as in the dictionary: «один день». 2, 3, 4 — the form «дня» (genitive singular). 5 and more — the form «дней» (genitive plural). The numbers themselves (пять, двадцать, сто) do not change. Only один / одна / одно and два / две change, by gender. Why? It is historical: learn the number together with the word.")}
${TBL([["Число","Son","Number"],["Слово","Soʻz","The word"],["Пример","Misol","Example"]],[["1",["слово как в словаре","lugʻatdagidek","as in the dictionary"],"один день, одна неделя, одно окно"],["2, 3, 4","дня, недели, окна","два дня, две недели, три окна"],["5 … 20, 100","дней, недель, окон","пять дней, пять недель, сто окон"]])}
${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5+","5+","5+"]],[["день","дня","дней"],["неделя","недели","недель"],["год","года","лет"],["час","часа","часов"],["книга","книги","книг"],["тетрадь","тетради","тетрадей"],["друг","друга","друзей"],["человек","человека","человек"],["рубль","рубля","рублей"]])}
${HD("h3","","3. Двадцать один, двадцать два, двадцать пять","3. Yigirma bir, yigirma ikki, yigirma besh","3. Twenty-one, twenty-two, twenty-five")}
${P("Если число большое, смотрят на последнюю цифру: 21 — как 1, 22, 23, 24 — как 2–4, 25 — как 5. 11–14 — всегда как 5+: «двенадцать дней».","Son katta boʻlsa, oxirgi raqamga qaraladi: 21 — 1 kabi, 22, 23, 24 — 2–4 kabi, 25 — 5 kabi. 11–14 sonlari doim 5+ kabi: «двенадцать дней».","If the number is big, look at the last digit: 21 is like 1, 22, 23, 24 are like 2–4, 25 is like 5. The numbers 11–14 are always like 5+: «двенадцать дней».")}
${TBL([["Число","Son","Number"],["Пример","Misol","Example"]],[["21, 31 …","двадцать один день, тридцать одна неделя"],["22, 23, 24 …","двадцать два дня, тридцать две недели"],["25 … 30, 11–14","двадцать пять дней, двенадцать недель"]])}
${HD("h3","","4. Сколько лет? Сколько стоит? Во сколько?","4. Necha yosh? Qancha turadi? Soat nechada?","4. How old? How much? At what time?")}
${P("Возраст: «Мне двадцать один год», «Ей двадцать два года», «Ему двадцать пять лет». Цена: «Сто рублей». Время: «в два часа», «в пять часов», «в час». Сколько часов: «Урок идёт два часа».","Yosh: «Мне двадцать один год», «Ей двадцать два года», «Ему двадцать пять лет». Narx: «Сто рублей». Vaqt: «в два часа», «в пять часов», «в час». Necha soat: «Урок идёт два часа».","Age: «Мне двадцать один год», «Ей двадцать два года», «Ему двадцать пять лет». Price: «Сто рублей». Time: «в два часа», «в пять часов», «в час». How many hours: «Урок идёт два часа».")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Сколько тебе лет?","Мне двадцать один год."],["Сколько это стоит?","Тридцать рублей."],["Во сколько урок?","В два часа. В пять часов."],["Сколько часов?","Два часа. Пять часов."]])}
${HD("h3","","5. Килограмм, литр, штука","5. Kilogramm, litr, dona","5. A kilogram, a litre, a piece")}
${P("Слова килограмм, литр, бутылка тоже меняются после числа, а что считаем — стоит после них: «килограмм помидоров, два килограмма помидоров, пять килограммов помидоров». Слово «воды» не меняется: «литр воды, два литра воды, пять литров воды».","Килограмм, литр, бутылка soʻzlari ham sondan keyin oʻzgaradi, nimani sanayotganimiz esa ulardan keyin turadi: «килограмм помидоров, два килограмма помидоров, пять килограммов помидоров». «Воды» soʻzi oʻzgarmaydi: «литр воды, два литра воды, пять литров воды».","The words килограмм, литр, бутылка also change after a number, and what we count stands after them: «килограмм помидоров, два килограмма помидоров, пять килограммов помидоров». The word «воды» does not change: «литр воды, два литра воды, пять литров воды».")}
${TBL([["1","1","1"],["2, 3, 4","2, 3, 4","2, 3, 4"],["5+","5+","5+"]],[["килограмм","килограмма","килограммов"],["литр","литра","литров"],["бутылка","бутылки","бутылок"],["штука","штуки","штук"],["банан","банана","бананов"]])}
${HD("h3","","6. Сколько? Много, мало, несколько","6. Necha? Koʻp, kam, bir necha","6. How many? Many, few, several")}
${P("После «сколько», «много», «мало», «несколько» слово стоит как после 5+: «Сколько книг? Много книг. Мало хлеба. Несколько дней».","«Сколько», «много», «мало», «несколько» dan keyin soʻz 5+ kabi turadi: «Сколько книг? Много книг. Мало хлеба. Несколько дней».","After «сколько», «много», «мало», «несколько» the word stands as after 5+: «Сколько книг? Много книг. Мало хлеба. Несколько дней».")}
${HD("h3","","7. Первый, второй, третий","7. Birinchi, ikkinchi, uchinchi","7. First, second, third")}
${P("Число отвечает на вопрос «сколько?»: два урока. Порядок отвечает на вопрос «какой?»: второй урок. Эти слова меняются, как «новый»: по роду.","Son «сколько?» savoliga javob beradi: «два урока». Tartib «какой?» savoliga javob beradi: «второй урок». Bu soʻzlar «новый» kabi jinsga qarab oʻzgaradi.","A number answers the question «сколько?»: «два урока». The order answers the question «какой?»: «второй урок». These words change like «новый», by gender.")}
${TBL([["Мужской","Erkak","Masculine"],["Женский","Ayol","Feminine"],["Средний","Oʻrta","Neuter"]],[["первый урок","первая неделя","первое окно"],["второй урок","вторая неделя","второе окно"],["третий урок","третья неделя","третье окно"]])}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «один день, два дня, пять дней», «двадцать один год», «двенадцать лет».","Men aytaman: «один день, два дня, пять дней», «двадцать один год», «двенадцать лет».","I say: «один день, два дня, пять дней», «двадцать один год», «двенадцать лет».")}</li>
<li>${NT("Я спрашиваю и отвечаю: «Сколько тебе лет?», «Сколько стоит?», «Во сколько урок? — В два часа».","Men soʻrayman va javob beraman: «Сколько тебе лет?», «Сколько стоит?», «Во сколько урок? — В два часа».","I ask and answer: «Сколько тебе лет?», «Сколько стоит?», «Во сколько урок? — В два часа».")}</li>
<li>${NT("Я знаю: «два килограмма помидоров», «много книг», «первый урок, вторая неделя, третье окно».","Men bilaman: «два килограмма помидоров», «много книг», «первый урок, вторая неделя, третье окно».","I know: «два килограмма помидоров», «много книг», «первый урок, вторая неделя, третье окно».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

/* Теория урока A2-11.5 «Который» (модуль A2-11 «Потому что, чтобы, если»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const TBLC=(head,rows)=>{const st=' style="padding:7px 2px"';return `<div class="card tw" style="padding:6px 8px"><table style="font-size:13px">${head?`<tr>${head.map(h=>`<th${st}>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(c=>cell(c).replace("<td",`<td${st}`)).join("")}</tr>`).join("")}</table></div>`};
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Делать из двух предложений одно со словом «который»: «Это друг, который живёт в Ташкенте», «Это книга, которую я читаю». Выбирать форму: который, которая, которое, которые — по слову перед запятой; которая или которую — по роли во второй части. Ставить запятую перед «который».`;
const goalUz=`Ikki gapni «который» soʻzi bilan bitta qilish: «Это друг, который живёт в Ташкенте», «Это книга, которую я читаю». Shaklni tanlash: который, которая, которое, которые — vergul oldidagi soʻzga qarab; которая yoki которую — ikkinchi qismdagi roliga qarab. «Который» dan oldin vergul qoʻyish.`;
const goalEn=`To join two sentences into one with the word «который»: «Это друг, который живёт в Ташкенте», «Это книга, которую я читаю». To choose the form: который, которая, которое, которые — by the word before the comma; которая or которую — by the role in the second part. To put a comma before «который».`;
const compUz=[`Oʻzbek tilida «который» yoʻq: bunday fikr sifatdosh bilan aytiladi va u otdan oldin turadi — «Toshkentda yashaydigan doʻst», «men oʻqiyotgan kitob». Rus tilida esa gap otdan keyin keladi, oldida vergul va «который» turadi: «друг, который живёт в Ташкенте», «книга, которую я читаю».`,`Oʻzbek tilida jins yoʻq. Rus tilida «который» otning jinsi va soniga mos oʻzgaradi: «друг, который», «подруга, которая», «письмо, которое», «друзья, которые».`];
const compEn=[`English uses «who», «that» or «which», and they never change: «a friend who lives», «a book that I read», «a letter which lies». In English you can even leave the word out («the book I read»). In Russian you cannot: you need the comma and the word «который», and it changes with the noun: «друг, который», «подруга, которая», «письмо, которое», «друзья, которые».`,`In English «a book that I am reading» and «a friend who lives» use different words (that, who). In Russian it is one word for people and things: «книга, которую я читаю», «друг, который живёт».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Почему́? — потому́ что. Заче́м? — что́бы. Когда́? Е́сли? — когда́, е́сли.";
const FORMULA_TR_UZ="Почему́? = nega? — потому́ что = chunki. Заче́м? = nima uchun? — что́бы = ... uchun. Когда́? Е́сли? = qachon? agar? — когда́, е́сли = qachon, agar.";
const FORMULA_TR_EN="Почему́? = why? — потому́ что = because. Заче́м? = what for? — что́бы = in order to. Когда́? Е́сли? = when? if? — когда́, е́сли = when, if.";
const HEADG=[["м. р.","erkak","masc."],["ж. р.","ayol","fem."],["ср. р.","oʻrta","neut."],["мн.","koʻplik","pl."]];
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение в слове «который» — на «о»: кото́рый, кото́рая, кото́рое, кото́рые, кото́рую. Перед «который» — запятая и маленькая пауза: «Это друг, // который живёт в Ташкенте».","«Который» soʻzida urgʻu «о» da: кото́рый, кото́рая, кото́рое, кото́рые, кото́рую. «Который» dan oldin vergul va kichik pauza: «Это друг, // который живёт в Ташкенте».","In the word «который» the stress is on «о»: кото́рый, кото́рая, кото́рое, кото́рые, кото́рую. Before «который» there is a comma and a short pause: «Это друг, // который живёт в Ташкенте».")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Два предложения — одно","1. Ikki gap — bitta","1. Two sentences — one")}
<div class="note"><b>${BT("Формула модуля","Modul formulasi","The formula of the module")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Слово «который» соединяет два предложения. Второе предложение рассказывает о слове перед запятой: «Это друг. Он живёт в Ташкенте.» → «Это друг, который живёт в Ташкенте.» Запятая всегда стоит перед «который».","«Который» soʻzi ikki gapni bogʻlaydi. Ikkinchi gap vergul oldidagi soʻz haqida aytadi: «Это друг. Он живёт в Ташкенте.» → «Это друг, который живёт в Ташкенте.» Vergul doim «который» dan oldin turadi.","The word «который» joins two sentences. The second part tells about the word before the comma: «Это друг. Он живёт в Ташкенте.» → «Это друг, который живёт в Ташкенте.» The comma always stands before «который».")}
${TBL([["Два предложения","Ikki gap","Two sentences"],["Одно предложение","Bitta gap","One sentence"]],[
["Это друг. Он живёт в Ташкенте.","Это друг, который живёт в Ташкенте."],
["Это подруга. Она работает в школе.","Это подруга, которая работает в школе."],
["Это письмо. Оно лежит на столе.","Это письмо, которое лежит на столе."],
["Это друзья. Они живут рядом.","Это друзья, которые живут рядом."]])}
${HD("h3","","2. Какая форма: который, которая, которое, которые","2. Qaysi shakl: который, которая, которое, которые","2. Which form: который, которая, которое, которые")}
${P("Род и число слова «который» — как у слова перед запятой: друг — который; подруга — которая; письмо — которое; друзья — которые. Но форма зависит ещё от роли слова во второй части: кто или что делает («друг живёт») — или что я делаю («я читаю книгу»). Меняется только женский род: которая → которую.","«Который» ning jinsi va soni vergul oldidagi soʻzniki kabi: друг — который; подруга — которая; письмо — которое; друзья — которые. Lekin shakl ikkinchi qismdagi roliga ham bogʻliq: kim yoki nima ish qiladi («друг живёт») — yoki men nima qilyapman («я читаю книгу»). Faqat ayol jinsi oʻzgaradi: которая → которую.","The gender and number of «который» are the same as in the word before the comma: друг — который; подруга — которая; письмо — которое; друзья — которые. But the form also depends on the role in the second part: who or what does it («друг живёт») — or what I do («я читаю книгу»). Only the feminine changes: которая → которую.")}
${TBLC([["Роль","Rol","Role"],HEADG[0],HEADG[1],HEADG[2],HEADG[3]],[
[["Делает сам","Oʻzi qiladi","It does it"],"который","которая","которое","которые"],
[["Что я делаю","Men qilaman","I do it"],"который","которую","которое","которые"]])}
${TBL([["Роль","Rol","Role"],["Пример","Misol","Example"]],[
[["Кто или что делает? (живёт, работает, лежит, стоит)","Kim yoki nima ish qiladi? (живёт, работает, лежит, стоит)","Who or what does it? (живёт, работает, лежит, стоит)"],"Это друг, который живёт в Ташкенте. Это сумка, которая лежит на диване. Это перчатки, которые лежат на столе."],
[["Что я делаю? (я читаю, мы смотрим, Нодира купила)","Men nima qilyapman? (я читаю, мы смотрим, Нодира купила)","What do I do? (я читаю, мы смотрим, Нодира купила)"],"Это книга, которую я читаю. Это фильм, который мы смотрим. Это сумка, которую Нодира купила."]])}
${HD("h3","","3. Как выбрать форму","3. Shaklni qanday tanlash","3. How to choose the form")}
${P("Три шага: 1) какой род и число у слова перед запятой? 2) что стоит после «который»: сразу глагол (живёт, лежит) — слово делает само; или «я, мы, имя» и потом глагол (я читаю, Нодира купила) — с ним что-то делают? 3) возьмите форму из таблицы. Для мужского рода, среднего рода и мн. числа форма одна и та же в обеих строках таблицы.","Uch qadam: 1) vergul oldidagi soʻzning jinsi va soni qanday? 2) «который» dan keyin nima turibdi: darhol feʼl (живёт, лежит) — soʻz oʻzi ish qiladi; yoki «я, мы, ism» va keyin feʼl (я читаю, Нодира купила) — u bilan nimadir qilinadi? 3) shaklni jadvaldan oling. Erkak, oʻrta jins va koʻplikda shakl ikkala rolda ham bir xil.","Three steps: 1) what is the gender and number of the word before the comma? 2) what stands after «который»: a verb at once (живёт, лежит) — the word does it itself; or «я, мы, a name» and then a verb (я читаю, Нодира купила) — something is done with it? 3) take the form from the table. For the masculine, the neuter and the plural the form is the same in both roles.")}
${TBL([["Что после «который»?","«Который» dan keyin nima?","What after «который»?"],["Пример","Misol","Example"]],[
[["сразу глагол","darhol feʼl","a verb at once"],"сумка, которая лежит; письмо, которое пришло; друзья, которые живут"],
[["я, мы, имя + глагол","я, мы, ism + feʼl","я, мы, a name + a verb"],"сумка, которую я купила; письмо, которое я пишу; фильмы, которые мы смотрим"]])}
${HD("h3","","4. Слово перед запятой — в любой форме","4. Vergul oldidagi soʻz — har qanday shaklda","4. The word before the comma — in any form")}
${P("Слово перед запятой может стоять в другой форме: «Я вижу женщину, которая работает здесь», «Мы знаем врача, который живёт в Самарканде», «Я живу в доме, который стоит около парка». Форма слова «который» не зависит от этой формы: она зависит только от рода и числа слова перед запятой и от роли во второй части. Другие формы слова «который» вы выучите позже.","Vergul oldidagi soʻz turli shaklda boʻlishi mumkin: «Я вижу женщину, которая работает здесь», «Мы знаем врача, который живёт в Самарканде», «Я живу в доме, который стоит около парка». «Который» shakli bu shaklga bogʻliq emas: u faqat vergul oldidagi soʻzning jinsi va soniga hamda ikkinchi qismdagi roliga bogʻliq. «Который» ning boshqa shakllarini keyin oʻrganasiz.","The word before the comma can stand in different forms: «Я вижу женщину, которая работает здесь», «Мы знаем врача, который живёт в Самарканде», «Я живу в доме, который стоит около парка». The form of «который» does not depend on this form: it depends only on the gender and number of the word before the comma and on the role in the second part. You will learn the other forms of «который» later.")}
${HD("h3","","5. Запятая","5. Vergul","5. The comma")}
${P("Перед «который» всегда ставим запятую: «Это книга, которую я читаю». Если вторая часть стоит в середине предложения, запятая нужна и после неё: «Книга, которая лежит на столе, твоя».","«Который» dan oldin doim vergul qoʻyamiz: «Это книга, которую я читаю». Agar ikkinchi qism gap oʻrtasida boʻlsa, undan keyin ham vergul kerak: «Книга, которая лежит на столе, твоя».","Before «который» we always put a comma: «Это книга, которую я читаю». If the second part stands in the middle of the sentence, a comma is needed after it too: «Книга, которая лежит на столе, твоя».")}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «друг, который живёт», «подруга, которая живёт», «письмо, которое лежит», «друзья, которые живут».","Men aytaman: «друг, который живёт», «подруга, которая живёт», «письмо, которое лежит», «друзья, которые живут».","I say: «друг, который живёт», «подруга, которая живёт», «письмо, которое лежит», «друзья, которые живут».")}</li>
<li>${NT("Я говорю: «книга, которую я читаю», но «дом, который я вижу», «письмо, которое я пишу», «фильмы, которые мы смотрим».","Men aytaman: «книга, которую я читаю», lekin «дом, который я вижу», «письмо, которое я пишу», «фильмы, которые мы смотрим».","I say: «книга, которую я читаю», but «дом, который я вижу», «письмо, которое я пишу», «фильмы, которые мы смотрим».")}</li>
<li>${NT("Я ставлю запятую перед «который».","Men «который» dan oldin vergul qoʻyaman.","I put a comma before «который».")}</li>
<li>${NT("Я могу сказать про друга, подругу или вещь: «Это …, который (которая, которое, которые) …».","Men doʻst, dugona yoki narsa haqida ayta olaman: «Это …, который (которая, которое, которые) …».","I can say about a friend or a thing: «Это …, который (которая, которое, которые) …».")}</li>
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

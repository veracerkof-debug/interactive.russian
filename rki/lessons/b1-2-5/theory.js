/* Теория урока B1-2.5 «Предлоги о, про, за, над, под; контроль» (итог модуля B1-2 «Предлоги и значения падежей»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал) или [ru,uz,en] (метаязык)
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${typeof h==="string"?fmt(h):BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Повторить таблицу модуля (где? когда? почему? глагол и падеж), выучить готовые сочетания с о/про, за, над, под и прочитать, написать, проверить тексты: письмо в гостиницу, заявление, объявление. Пройти контрольный тест модуля B1-2 (36 вопросов).`;
const goalUz=`Modul jadvalini takrorlash (qayerda? qachon? nega? feʼl va kelishik), о/про, за, над, под bilan tayyor birikmalarni oʻrganish va bogʻlanishli matnni oʻqish, yozish, tekshirish: mehmonxonaga xat, ariza, eʼlon. B1-2 modulining nazorat testini (36 ta savol) topshirish.`;
const goalEn=`To review the table of the module (where? when? why? verb and case), to learn the ready phrases with о/про, за, над, под, and to read, write and check a connected text: a letter to a hotel, an application, a notice. To take the control test of module B1-2 (36 questions).`;
const compUz=[`Oʻzbek tilida joy, vaqt va sabab qoʻshimchalar bilan aytiladi (-da, -ga, -dan, -dan keyin). Rus tilida predlog alohida, soʻzning oxiri esa predlogga qarab oʻzgaradi: «в школе — в школу — из школы».`,`Baʼzi birikmalar oʻzbekchaga oʻxshamaydi: «doklad ustida ishlash» = «работать над докладом»; «hazilga kulish» = «смеяться над шуткой»; «shanba uchun ovoz berish» = «голосовать за субботу»; «direktor rahbarligida» = «под руководством директора». «На докладом», «за шутку смеяться» — xato.`];
const compEn=[`In English the preposition does most of the work: “at school — to school — from school”. In Russian the preposition is a separate word, and the word after it changes: «в школе — в школу — из школы».`,`Some phrases differ from English: “work on a report” = «работать над докладом»; “laugh at a joke” = «смеяться над шуткой»; “vote for Saturday” = «голосовать за субботу»; “under the guidance of the director” = «под руководством директора». Not «на докладом», not «смеяться на шутку».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Где́? Куда́? Отку́да? — в, на, из, с, у, к, от. Когда́? — че́рез, за, до, по́сле. Почему́? — из-за́, благодаря́, для.";
const FORMULA_TR_UZ="Где́? Куда́? Отку́да? = qayerda? qayerga? qayerdan? — в, на, из, с, у, к, от. Когда́? = qachon? — че́рез, за, до, по́сле. Почему́? = nega? — из-за́, благодаря́, для.";
const FORMULA_TR_EN="Где́? Куда́? Отку́да? = where? where to? from where? — в, на, из, с, у, к, от. Когда́? = when? — че́рез, за, до, по́сле. Почему́? = why? — из-за́, благодаря́, для.";
const H3=[["Значение","Maʼno","Meaning"],["Пример","Misol","Example"]];
return `<style>.tw th,.tw td{padding:7px 5px;font-size:14px}</style><h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Таблица модуля","2-qism. Modul jadvali","Part 2. The table of the module")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Урок 2.1: где? куда? откуда?","2. 2.1-dars: qayerda? qayerga? qayerdan?","2. Lesson 2.1: where? where to? from where?")}
${TBL([["Где?","Qayerda?","Where?"],["Куда?","Qayerga?","Where to?"],["Откуда?","Qayerdan?","From where?"]],[["в школе","в школу","из школы"],["на работе","на работу","с работы"],["у врача","к врачу","от врача"],["в Ташкенте","в Ташкент","из Ташкента"]])}
${P("«На»: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание.","«На»: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание — shu soʻzlar bilan «на» ishlatiladi.","«На» goes with these words: работа, почта, вокзал, рынок, улица, площадь, урок, концерт, собрание.")}
${HD("h3","","3. Урок 2.2: когда?","3. 2.2-dars: qachon?","3. Lesson 2.2: when?")}
${TBL(H3,[[["день, час, месяц","kun, soat, oy","day, hour, month"],"в понедельник · в два часа · в январе"],[["срок","muddat","a period"],"на неделю"],[["время действия","bajarilish vaqti","the time of an action"],"за час"],[["будущее","kelajak","the future"],"через неделю"],[["раньше · позже","oldin · keyin","before · after"],"до обеда · после работы"],[["от … до","dan … gacha","from … to"],"с понедельника по пятницу"]])}
${HD("h3","","4. Урок 2.3: почему? зачем?","4. 2.3-dars: nega? nima uchun?","4. Lesson 2.3: why? what for?")}
${TBL(H3,[[["плохая причина","yomon sabab","a bad reason"],"из-за дождя"],[["хорошая причина","yaxshi sabab","a good reason"],"благодаря помощи"],[["для кого? для чего?","kim uchun? nima uchun?","for whom? for what?"],"для работы"],[["ради","yoʻlida","for the sake of"],"ради детей"],[["по","boʻyicha","on the ground of"],"по просьбе · по приглашению · по болезни"]])}
${HD("h3","","5. Урок 2.4: глагол и падеж","5. 2.4-dars: feʼl va kelishik","5. Lesson 2.4: verb and case")}
${TBL([["Глагол","Feʼl","Verb"],["Вопрос","Savol","Question"],["Пример","Misol","Example"]],[["интересоваться","чем?","интересуюсь музыкой"],["заниматься","чем?","занимаюсь спортом"],["думать","о ком? о чём?","думаю о друге"],["гордиться","кем? чем?","горжусь другом"],["зависеть","от чего?","зависит от погоды"],["бояться","чего?","боюсь экзамена"],["помогать","кому?","помогаю другу"],["нуждаться","в чём?","нуждаюсь в помощи"]])}
${HD("h2","part","Часть 3. Урок 2.5: о/про, за, над, под","3-qism. 2.5-dars: о/про, за, над, под","Part 3. Lesson 2.5: о/про, за, над, под")}
${TBL([["Слово","Soʻz","Word"],["Модель","Model","Model"]],[["о + предложный","думать о поездке · говорить о друге · писать об уроке"],["про + винительный","думать про поездку · говорить про друга"],["за + винительный","голосовать за субботу · спасибо за помощь · я за"],["над + творительный","смеяться над шуткой · работать над докладом"],["под + творительный","под названием «Сад» · жить под Самаркандом"],["под + родительный","под руководством директора"]])}
${P("«О» и «про» значат одно и то же: «думаю о поездке» = «думаю про поездку». После «о» — предложный падеж, после «про» — винительный. Перед гласной — «об».","«О» va «про» bir xil maʼnoni bildiradi: «думаю о поездке» = «думаю про поездку». «О»dan keyin — oʻrin-payt kelishigi, «про»dan keyin — tushum kelishigi. Unli harf oldida — «об».","«О» and «про» mean the same: «думаю о поездке» = «думаю про поездку». After «о» — the prepositional, after «про» — the accusative. Before a vowel — «об».")}
${compare}
${P("Ошибки, которых надо избегать: ✗ «Я думаю про тебе» (нужно: про тебя или о тебе); ✗ «работаю на докладом» (нужно: над докладом); ✗ «смеюсь на шутку» (нужно: над шуткой); ✗ «голосую на субботу» (нужно: за субботу).","Qochish kerak boʻlgan xatolar: ✗ «Я думаю про тебе» (kerak: про тебя yoki о тебе); ✗ «работаю на докладом» (kerak: над докладом); ✗ «смеюсь на шутку» (kerak: над шуткой); ✗ «голосую на субботу» (kerak: за субботу).","Mistakes to avoid: ✗ «Я думаю про тебе» (you need: про тебя or о тебе); ✗ «работаю на докладом» (you need: над докладом); ✗ «смеюсь на шутку» (you need: над шуткой); ✗ «голосую на субботу» (you need: за субботу).")}
${HD("h2","part","Часть 4. Образцы","4-qism. Namunalar","Part 4. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я различаю: «в школе — в школу — из школы», «на неделю — за неделю — через неделю», «из-за дождя — благодаря помощи».","Men farqlayman: «в школе — в школу — из школы», «на неделю — за неделю — через неделю», «из-за дождя — благодаря помощи».","I can tell apart: «в школе — в школу — из школы», «на неделю — за неделю — через неделю», «из-за дождя — благодаря помощи».")}</li>
<li>${NT("Я знаю: «интересуюсь музыкой», «думаю о друге / про друга», «голосую за субботу», «работаю над докладом», «под руководством директора».","Men bilaman: «интересуюсь музыкой», «думаю о друге / про друга», «голосую за субботу», «работаю над докладом», «под руководством директора».","I know: «интересуюсь музыкой», «думаю о друге / про друга», «голосую за субботу», «работаю над докладом», «под руководством директора».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока, «Контрольный тест модуля» (36 вопросов по урокам 2.1 … 2.4) и «Формат ТРКИ» — без подсказок.","«Test»: dars testi, «Контрольный тест модуля» (2.1 … 2.4 darslari boʻyicha 36 ta savol) va «TRKI formati» — maslahatsiz.","«Test»: the lesson test, the «Control test of the module» (36 questions on lessons 2.1 … 2.4) and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

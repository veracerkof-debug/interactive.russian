/* Теория урока A2-7.3 «Кем работать? Кем быть?» (модуль A2-7 «С кем? Чем?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, кем вы работаете, кем были раньше и кем хотите стать: «Я работаю врачом», «Он был водителем», «Я хочу стать гидом». Образовать форму «кем?»: врач → врачом, медсестра → медсестрой. Отличить «Я врач» (сейчас) от «Я был врачом» (раньше).`;
const goalUz=`Kim boʻlib ishlayotganingizni, ilgari kim ekaningizni va kim boʻlmoqchi ekaningizni aytish: «Я работаю врачом», «Он был водителем», «Я хочу стать гидом». «Кем?» shaklini yasash: врач → врачом, медсестра → медсестрой. «Я врач» (hozir) bilan «Я был врачом» (ilgari) ni farqlash.`;
const goalEn=`To say what you work as, what you were before and what you want to become: «Я работаю врачом», «Он был водителем», «Я хочу стать гидом». To make the form «кем?»: врач → врачом, медсестра → медсестрой. To tell «Я врач» (now) from «Я был врачом» (before).`;
const compUz=[`Oʻzbekchada «shifokor boʻlib ishlayman» deymiz — «boʻlib» bor. Ruscha «boʻlib» yoʻq: faqat soʻz oxiri oʻzgaradi — «Я работаю врачом».`,`Hozirgi zamonda oʻzbekchada «Men shifokorman» deymiz. Ruscha ham feʼl yoʻq: «Я врач». «U shifokor edi» = «Он был врачом», «U shifokor boʻladi» = «Он будет врачом».`,`«Boʻlmoq» ruschada ikkita: «быть» («Он был…», «Он будет…») va «стать» («Он стал инженером» — «U muhandis boʻldi»). «Я хочу быть врачом» va «Я хочу стать врачом» — ikkalasi ham toʻgʻri.`];
const compEn=[`English says «I work as a doctor». Russian has no «as»: the ending does the job — «Я работаю врачом».`,`Now there is no «is»: «He is a doctor» = «Он врач». After «was / will be» Russian uses the «кем?» form: «He was a doctor» = «Он был врачом», «He will be a doctor» = «Он будет врачом».`,`«To become a doctor» = «стать врачом»: «Он стал инженером» — «He became an engineer». «Я хочу быть врачом» and «Я хочу стать врачом» are both right.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_UZ="„С кем? Чем?“ = kim bilan? nima bilan? — с подру́гой = dugonasi bilan, с бра́том = aka bilan, ру́чкой = ruchka bilan, с друзья́ми = doʻstlar bilan: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_EN="„С кем? Чем?“ = with whom? with what? — с подру́гой = with a friend (f.), с бра́том = with a brother, ру́чкой = with a pen, с друзья́ми = with friends: -ой / -ом / -ем / -ами / -ями.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Работа и семья","Ish va oila","Work and family"),NT("Дедушка Абдулла раньше был садоводом. Нодира сейчас студентка, потом будет учительницей. Это «кем?».","Bobo Abdulla ilgari bogʻbon edi. Nodira hozir talaba, keyin oʻqituvchi boʻladi. Bu — «кем?».","Grandfather Abdulla was a gardener before. Nodira is a student now and will be a teacher later. This is «кем?»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение на окончании: врачо́м, продавцо́м, медсестро́й. Внутри слова: инжене́ром, студе́нтом, води́телем, по́варом, ги́дом, учи́телем, учи́тельницей, официа́нтом, садово́дом.","Urgʻu oxirida: врачо́м, продавцо́м, медсестро́й. Soʻz ichida: инжене́ром, студе́нтом, води́телем, по́варом, ги́дом, учи́телем, учи́тельницей, официа́нтом, садово́дом.","Stress on the ending: врачо́м, продавцо́м, медсестро́й. Inside the word: инжене́ром, студе́нтом, води́телем, по́варом, ги́дом, учи́телем, учи́тельницей, официа́нтом, садово́дом.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Кем? Врачом, учителем","1. Кем? Врачом, учителем","1. Кем? Врачом, учителем")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке: слово после «работать, быть, стать» отвечает на вопрос «кем?» (творительный падеж). Окончания те же, что в формуле: -ом / -ем (он), -ой / -ей (она).","Bu darsda: «работать, быть, стать» dan keyin soʻz «кем?» (kim boʻlib?) savoliga javob beradi (rus tilida bu «творительный падеж» deyiladi). Oxirlari formuladagi kabi: -ом / -ем (erkak), -ой / -ей (ayol).","In this lesson: the word after «работать, быть, стать» answers the question «кем?» (as whom?) — the instrumental case. The endings are the same as in the formula: -ом / -ем (he), -ой / -ей (she).")}
${TBL([["Кто?","Kim?","Who?"],["Кем?","Kim boʻlib?","As whom?"],["Окончание","Oxiri","The ending"]],[["врач","врачом","+ -ом"],["инженер","инженером","+ -ом"],["студент","студентом","+ -ом"],["повар","поваром","+ -ом"],["гид","гидом","+ -ом"],["продавец","продавцом","+ -ом"],["официант","официантом","+ -ом"],["садовод","садоводом","+ -ом"],["учитель","учителем","-ь → -ем"],["водитель","водителем","-ь → -ем"],["медсестра","медсестрой","-а → -ой"],["студентка","студенткой","-а → -ой"],["учительница","учительницей","-а → -ей"]])}
${P("Врач, инженер, водитель, повар, гид — слова для мужчины и для женщины: «Он работает врачом. Она работает врачом.» Продавец, официант, учитель, студент — слова для мужчины. Для женщины: учительница, студентка. «Медсестра» — слово для женщины. После «ц» без ударения пишем -ей: учительницей. Окончания запомните как слова: врачом, продавцом.","Врач, инженер, водитель, повар, гид — erkak ham, ayol ham: «Он работает врачом. Она работает врачом.» Продавец, официант, учитель, студент — erkak uchun soʻzlar. Ayol uchun: учительница, студентка. «Медсестра» — ayol uchun soʻz. Urgʻusiz «ц» dan keyin -ей yoziladi: учительницей. Oxirlarini soʻz kabi yodlang: врачом, продавцом.","Врач, инженер, водитель, повар, гид are words for a man and for a woman: «Он работает врачом. Она работает врачом.» Продавец, официант, учитель, студент are words for a man. For a woman: учительница, студентка. «Медсестра» is a word for a woman. After «ц» without stress we write -ей: учительницей. Learn the endings as words: врачом, продавцом.")}
${HD("h3","","2. Работать, быть, стать — кем?","2. Работать, быть, стать — кем?","2. Работать, быть, стать — кем?")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["Кем?","Kim boʻlib?","As whom?"]],[["работать","Я работаю врачом. Мама работает учительницей."],["быть (был, была)","Раньше он был водителем. Она была студенткой."],["быть (будет)","Потом он будет гидом. Нодира будет учительницей."],["хотеть быть","Я хочу быть инженером."],["стать","Я хочу стать гидом. Он стал инженером. Я стану врачом."]])}
${P("Слово «стать» значит «начать быть кем-то»: «Он стал инженером». «Я стану врачом» — готовая форма «потом».","«Стать» — «kim boʻlib qolmoq»: «Он стал инженером» — «U muhandis boʻldi». «Я стану врачом» — «keyin» uchun tayyor shakl.","«Стать» means «to begin to be someone»: «Он стал инженером». «Я стану врачом» is a ready form for «later».")}
${HD("h3","","3. «Я врач» или «Я был врачом»?","3. «Я врач» или «Я был врачом»?","3. «Я врач» или «Я был врачом»?")}
${TBL([["Когда?","Qachon?","When?"],["Как говорим?","Qanday aytamiz?","How do we say it?"]],[["сейчас","Он врач. Она учительница. Я студент. (кто?)"],["сейчас: работа","Он работает врачом. (кем?)"],["раньше","Он был врачом. Она была учительницей. (кем?)"],["потом","Он будет врачом. Она будет учительницей. (кем?)"],["хочу","Я хочу быть врачом. Я хочу стать врачом. (кем?)"]])}
${P("Сейчас слова «быть» нет: «Он врач». После «был, была, будет» слово стоит в форме «кем?»: «Он был врачом». (Форма «Он был врач» тоже бывает, но в этом уроке мы учим форму «врачом».)","Hozirgi zamonda «быть» soʻzi yoʻq: «Он врач». «Был, была, будет» dan keyin soʻz «кем?» shaklida turadi: «Он был врачом». («Он был врач» deb ham aytiladi, lekin bu darsda «врачом» shaklini oʻrganamiz.)","Now there is no «быть»: «Он врач». After «был, была, будет» the word is in the «кем?» form: «Он был врачом». (The form «Он был врач» also exists, but in this lesson we learn the form «врачом».)")}
${HD("h3","","4. Вопросы: кто? кем? кому?","4. Savollar: кто? кем? кому?","4. Questions: кто? кем? кому?")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Кто он?","Он врач."],["Кем он работает?","Он работает врачом."],["Кем он был?","Он был водителем."],["Кем ты хочешь быть?","Я хочу быть гидом."]])}
${P("«Кто?» — слово без нового окончания; «кем?» — слово с окончанием -ом, -ем, -ой, -ей. Не путайте «кем?» и «кому?» (прошлый модуль): звонить врачу — «кому?», работать врачом — «кем?»; гиду — гидом, учительнице — учительницей.","«Кто?» — yangi oxirsiz soʻz; «кем?» — -ом, -ем, -ой, -ей oxirli soʻz. «Кем?» bilan «кому?» ni (oldingi modul) aralashtirmang: звонить врачу — «кому?», работать врачом — «кем?»; гиду — гидом, учительнице — учительницей.","«Кто?» is a word without a new ending; «кем?» is a word with the ending -ом, -ем, -ой, -ей. Do not mix «кем?» and «кому?» (the previous module): звонить врачу — «кому?», работать врачом — «кем?»; гиду — гидом, учительнице — учительницей.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Врачом, поваром, гидом — в конце «-ом». Водителем, учителем — «-ем». Медсестрой — «-ой», учительницей — «-ей».","Врачом, поваром, гидом — oxirida «-ом». Водителем, учителем — «-ем». Медсестрой — «-ой», учительницей — «-ей».","Врачом, поваром, гидом — «-ом» at the end. Водителем, учителем — «-ем». Медсестрой — «-ой», учительницей — «-ей».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я работаю врачом», «Он был водителем», «Нодира будет учительницей».","Men aytaman: «Я работаю врачом», «Он был водителем», «Нодира будет учительницей».","I say: «Я работаю врачом», «Он был водителем», «Нодира будет учительницей».")}</li>
<li>${NT("Я знаю: + -ом (врачом, гидом), -ь → -ем (учителем), -а → -ой (медсестрой), -а → -ей (учительницей).","Men bilaman: + -ом (врачом, гидом), -ь → -ем (учителем), -а → -ой (медсестрой), -а → -ей (учительницей).","I know: + -ом (врачом, гидом), -ь → -ем (учителем), -а → -ой (медсестрой), -а → -ей (учительницей).")}</li>
<li>${NT("Я отличаю: «Я врач» (сейчас) и «Я был врачом» (раньше).","Men farqlayman: «Я врач» (hozir) va «Я был врачом» (ilgari).","I tell apart: «Я врач» (now) and «Я был врачом» (before).")}</li>
<li>${NT("Я отличаю: «кем?» (врачом) и «кому?» (врачу).","Men farqlayman: «кем?» (врачом) va «кому?» (врачу).","I tell apart: «кем?» (врачом) and «кому?» (врачу).")}</li>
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

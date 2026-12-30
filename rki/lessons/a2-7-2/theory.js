/* Теория урока A2-7.2 «Чем? Ручкой, ножом» (модуль A2-7 «С кем? Чем?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
// список слов урока: слова «повторите» остаются во вкладке «Словарь» (теория короче)
const newW=WORDS.filter(w=>w[4]===0);
const grid=`<div class="wg">${newW.map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать, чем вы пишете, режете, едете: «Я пишу ручкой», «Мы едем автобусом». Образовать форму «чем?»: ручка → ручкой, нож → ножом. Отличить «чем?» (ручкой) от «с чем?» (чай с сахаром).`;
const goalUz=`Nima bilan yozishingiz, kesishingiz, ketishingizni aytish: «Я пишу ручкой», «Мы едем автобусом». «Чем?» shaklini yasash: ручка → ручкой, нож → ножом. «Чем?» (ручкой) bilan «с чем?» (чай с сахаром) ni farqlash.`;
const goalEn=`To say what you write, cut, travel with: «Я пишу ручкой», «Мы едем автобусом». To make the form «чем?»: ручка → ручкой, нож → ножом. To tell «чем?» (ручкой) from «с чем?» (чай с сахаром).`;
const compUz=[`Oʻzbekcha «qalam bilan yozaman», «pichoq bilan kesaman». Ruscha «с» yoʻq: «Я пишу ручкой», «Я режу ножом». Faqat soʻz oxiri oʻzgaradi: -ой, -ом.`,`«Bilan» ikki xil: asbob (ruchka bilan) — «с» siz: ручкой; birga yoki qoʻshimcha (choy shakar bilan) — «с» bilan: чай с сахаром.`,`Oʻzbek tilida ikki yoʻl bor: «avtobus bilan» va «avtobusda». Ruscha ham ikki yoʻl: «на автобусе» va «автобусом». Bu darsda «автобусом» (predlogsiz) oʻrganiladi.`,`«Metro» oʻzgarmaydi: «на метро».`];
const compEn=[`English says «with a pen». Russian has no word for «with» here: only the ending does the job — «ручкой». Not «с ручкой».`,`English «with» has two jobs. A tool (with a pen) — no «с»: ручкой. Together or an addition (tea with sugar) — with «с»: чай с сахаром.`,`«By bus» is «автобусом»: «Я еду автобусом». «На автобусе» is also right; in this lesson — without «на».`,`The word «метро» does not change: «на метро».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="С кем? Чем? — с подругой, с братом, ручкой, с друзьями: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_UZ="„С кем? Чем?“ = kim bilan? nima bilan? — с подру́гой = dugonasi bilan, с бра́том = aka bilan, ру́чкой = ruchka bilan, с друзья́ми = doʻstlar bilan: -ой / -ом / -ем / -ами / -ями.";
const FORMULA_TR_EN="„С кем? Чем?“ = with whom? with what? — с подру́гой = with a friend (f.), с бра́том = with a brother, ру́чкой = with a pen, с друзья́ми = with friends: -ой / -ом / -ем / -ами / -ями.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: ручка — ру́чкой, ложка — ло́жкой, вилка — ви́лкой (на корне). Но: ножо́м, карандашо́м, ключо́м — ударение на окончании. Ещё: авто́бусом, по́ездом, самолётом, телефо́ном.","Urgʻu: ручка — ру́чкой, ложка — ло́жкой, вилка — ви́лкой (ildizda). Lekin: ножо́м, карандашо́м, ключо́м — urgʻu oxirida. Yana: авто́бусом, по́ездом, самолётом, телефо́ном.","Stress: ручка — ру́чкой, ложка — ло́жкой, вилка — ви́лкой (on the root). But: ножо́м, карандашо́м, ключо́м — the stress is on the ending. Also: авто́бусом, по́ездом, самолётом, телефо́ном.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Чем? Ручкой, ножом","1. Чем? Ручкой, ножом","1. Чем? Ручкой, ножом")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Творительный падеж отвечает на вопрос «чем?»: чем я пишу, режу, открываю, фотографирую, еду. Слово меняет окончание, а предлога нет. В этом уроке: -ой (ручкой), -ом (ножом). Окончания -ем, -ами, -ями из формулы — для других слов; сейчас они не нужны.","Instrumental («творительный») «чем?» (nima bilan?) savoliga javob beradi: nima bilan yozaman, kesaman, ochaman, suratga olaman, ketaman. Soʻz oxiri oʻzgaradi, predlog yoʻq. Bu darsda: -ой (ручкой), -ом (ножом). Formuladagi -ем, -ами, -ями — boshqa soʻzlar uchun; hozir kerak emas.","The instrumental case (творительный) answers the question «чем?» (with what?): what I write, cut, open, photograph, travel with. The word changes its ending, and there is no preposition. In this lesson: -ой (ручкой), -ом (ножом). The endings -ем, -ами, -ями from the formula are for other words; you do not need them now.")}
${TBL([["Что?","Nima?","What?"],["Чем?","Nima bilan?","With what?"],["Окончание","Oxiri","The ending"]],[["ручка","ручкой","-а → -ой"],["ложка","ложкой","-а → -ой"],["вилка","вилкой","-а → -ой"],["нож","ножом","+ -ом"],["карандаш","карандашом","+ -ом"],["ключ","ключом","+ -ом"],["телефон","телефоном","+ -ом"],["автобус","автобусом","+ -ом"],["поезд","поездом","+ -ом"],["самолёт","самолётом","+ -ом"]])}
${P("Слова «ножом, карандашом, ключом» запомните готовыми: ударение на окончании.","«Ножом, карандашом, ключом» soʻzlarini tayyor shaklda yodlang: urgʻu oxirida.","Learn «ножом, карандашом, ключом» as ready words: the stress is on the ending.")}
${HD("h3","","2. Что делаем — чем?","2. Что делаем — чем?","2. Что делаем — чем?")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["Что? Чем?","Nima? Nima bilan?","What? With what?"]],[["писать","Я пишу письмо ручкой."],["рисовать","Алишер рисует дом карандашом."],["есть суп","Мы едим суп ложкой."],["есть салат","Кейт ест салат вилкой."],["резать","Нодира режет торт ножом."],["открывать","Я открываю дверь ключом."],["фотографировать","Алишер фотографирует телефоном."]])}
${P("Обычно в предложении два слова: «что?» (письмо, торт) и «чем?» (ручкой, ножом). «Я режу торт ножом» = «Я режу ножом торт».","Koʻpincha ikkita soʻz boʻladi: «что?» (xat, tort) va «чем?» (ruchka bilan, pichoq bilan). «Я режу торт ножом» = «Я режу ножом торт».","Most often there are two words: «что?» (письмо, торт) and «чем?» (ручкой, ножом). «Я режу торт ножом» = «Я режу ножом торт».")}
${HD("h3","","3. Едем чем? Автобусом, поездом","3. Едем чем? Автобусом, поездом","3. Едем чем? Автобусом, поездом")}
${TBL([["Что делаем?","Nima qilamiz?","What do we do?"],["Куда? Чем?","Qayerga? Nima bilan?","Where to? With what?"]],[["ехать","Мы едем в город автобусом."],["ехать","Ахмад едет в Самарканд поездом."],["лететь","Кейт хочет лететь в Лондон самолётом."]])}
${P("Вы знаете «Я еду на автобусе». Так тоже говорят. В этом уроке мы отвечаем на вопрос «чем?» — без «на»: «Я еду автобусом». Слово «метро» не меняется: «на метро».","Siz «Я еду на автобусе» ni bilasiz. Bunday ham deyiladi. Bu darsda «чем?» savoliga «на» siz javob beramiz: «Я еду автобусом». «Метро» oʻzgarmaydi: «на метро».","You know «Я еду на автобусе». It is also said. In this lesson we answer the question «чем?» — without «на»: «Я еду автобусом». The word «метро» does not change: «на метро».")}
${HD("h3","","4. Чем? или с чем?","4. Чем? или с чем?","4. Чем? или с чем?")}
${TBL([["Чем? (без «с»)","Чем? («с» siz)","Чем? (no «с»)"],["С чем? (с «с»)","С чем? («с» bilan)","С чем? (with «с»)"]],[["Я пишу ручкой.","Чай с сахаром."],["Мы едим суп ложкой.","Кофе с молоком."],["Нодира режет торт ножом.","Чай с лимоном."]])}
${P("Инструмент, транспорт — без «с»: ручкой, ножом, автобусом. Вместе или добавка — с «с»: чай с сахаром, кофе с молоком.","Asbob, transport — «с» siz: ручкой, ножом, автобусом. Birga yoki qoʻshimcha — «с» bilan: чай с сахаром, кофе с молоком.","A tool, a vehicle — without «с»: ручкой, ножом, автобусом. Together or an addition — with «с»: чай с сахаром, кофе с молоком.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Ручкой, ложкой, вилкой — в конце «ой». Ножом, карандашом, ключом, автобусом — в конце «ом».","Ручкой, ложкой, вилкой — oxirida «ой». Ножом, карандашом, ключом, автобусом — oxirida «ом».","Ручкой, ложкой, вилкой — «ой» at the end. Ножом, карандашом, ключом, автобусом — «ом» at the end.")}</li>
<li>${NT("Перед словом «чем?» нет «с»: «Я пишу ручкой» (не «с ручкой»).","«Чем?» soʻzi oldida «с» yoʻq: «Я пишу ручкой» («с ручкой» emas).","There is no «с» before the «чем?» word: «Я пишу ручкой» (not «с ручкой»).")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я пишу ручкой», «Мы едим суп ложкой», «Нодира режет торт ножом».","Men aytaman: «Я пишу ручкой», «Мы едим суп ложкой», «Нодира режет торт ножом».","I say: «Я пишу ручкой», «Мы едим суп ложкой», «Нодира режет торт ножом».")}</li>
<li>${NT("Я знаю: -а → -ой (ручкой, ложкой), + -ом (ножом, ключом, автобусом).","Men bilaman: -а → -ой (ручкой, ложкой), + -ом (ножом, ключом, автобусом).","I know: -а → -ой (ручкой, ложкой), + -ом (ножом, ключом, автобусом).")}</li>
<li>${NT("Я отличаю: «чем?» (ручкой — без «с») и «с чем?» (чай с сахаром).","Men farqlayman: «чем?» (ручкой — «с» siz) va «с чем?» (чай с сахаром).","I tell apart: «чем?» (ручкой — no «с») and «с чем?» (чай с сахаром).")}</li>
<li>${NT("Я могу сказать: «Я еду автобусом», «Ахмад едет поездом».","Men ayta olaman: «Я еду автобусом», «Ахмад едет поездом».","I can say: «Я еду автобусом», «Ахмад едет поездом».")}</li>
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

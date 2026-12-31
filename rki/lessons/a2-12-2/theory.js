/* Теория урока A2-12.2 «Никто, ничего, нигде, никогда» (модуль A2-12 «Кто-то и никто»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать «никто, никого, ничего, нигде, никуда, никогда». Всегда ставить «не» перед глаголом: «Никто не пришёл», «Я ничего не знаю». Сказать «нет» и «не было»: «Дома никого нет».`;
const goalUz=`«Никто, никого, ничего, нигде, никуда, никогда» deb aytish. Feʼl oldida doim «не» qoʻyish: «Никто не пришёл», «Я ничего не знаю». «Нет» va «не было» deb aytish: «Дома никого нет».`;
const goalEn=`To say «никто, никого, ничего, нигде, никуда, никогда». Always to put «не» before the verb: «Никто не пришёл», «Я ничего не знаю». To say «нет» and «не было»: «Дома никого нет».`;
const compUz=[`Oʻzbek tilida ham ikkita inkor bor: «Hech kim kelmadi» = «Никто не пришёл»; «Men hech narsani bilmayman» = «Я ничего не знаю». Ammo oʻzbek tilida inkor feʼl ichida turadi: kel-ma-di. Rus tilida «не» — alohida soʻz va feʼl oldida turadi: «не пришёл».`,`«Hech kim» (никто) va «kimdir» (кто-то) — har xil soʻzlar: «-dir» — «kimdir bor», «hech» — «hech kim yoʻq». Ularni aralashtirmang.`,`«Ham» — «тоже»: «Men ham bormadim» = «Я тоже не пошёл». Bu «никуда не пошёл» emas.`,`«Nega» va «nima uchun» — ikkalasi «почему»: «Почему ты никуда не идёшь?» = «Nega hech qayerga bormayapsan?»`];
const compEn=[`In English one negative word is enough: «Nobody came», «I did not see anybody» (not … anybody = не … никого). In Russian you need two: the «ни-» word and «не» before the verb: «Никто не пришёл», «Я никого не видел». Never say «Никто пришёл».`,`«Ни-» is part of the word, and «не» is a separate word. They always stand together: «никто не», «ничего не», «нигде не».`,`Do not mix «не» and «нет»: with a verb — «не» («Никто не звонит»); without a verb — «нет» («Дома никого нет»).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́-то — не зна́ю кто. Никто́ не зна́ет — нет никого́. Мне на́до, мне хо́лодно.";
const FORMULA_TR_UZ="Кто́-то = kimdir. Никто́ не зна́ет = hech kim bilmaydi. Мне на́до, мне хо́лодно = menga kerak, menga sovuq.";
const FORMULA_TR_EN="Кто́-то = someone. Никто́ не зна́ет = nobody knows. Мне на́до, мне хо́лодно = I need to, I am cold.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: никто, ничего, никого, никому, нигде, никуда, никогда — на последнем слоге. «Ничего» читается [ничиво́]: «г» здесь — [в], а безударное «е» — [и]. «Ни с кем» — три слова, читаем слитно: [ни скем].","Urgʻu: никто, ничего, никого, никому, нигде, никуда, никогда — oxirgi boʻgʻinda. «Ничего» [ничиво́] deb oʻqiladi: bu yerda «г» — [в], urgʻusiz «е» esa — [и]. «Ни с кем» — uchta soʻz, qoʻshib oʻqiladi: [ни скем].","The stress: никто, ничего, никого, никому, нигде, никуда, никогда — on the last syllable. «Ничего» is read [ничиво́]: here «г» is [в] and the unstressed «е» is [и]. «Ни с кем» is three words, read together: [ни скем].")}</li>
<li>${NT("«Не» и глагол читаем вместе, как одно слово: [не звонил], [не знает]. Перед «не» пауза не нужна: «Никто не звонил».","«Не» va feʼlni bir soʻzdek birga oʻqiymiz: [не звонил], [не знает]. «Не» dan oldin pauza kerak emas: «Никто не звонил».","We read «не» and the verb together, like one word: [не звонил], [не знает]. No pause before «не»: «Никто не звонил».")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Кто? — никто","1. Кто? — никто","1. Кто? — никто")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("К каждому слову из вопроса («кто?», «что?», «где?») есть слово с «ни-»: «кто?» — «никто», «что?» — «ничего». Слово с «ни-» значит: нет человека («никто»), нет вещи («ничего»), нет места («нигде», «никуда»), нет времени («никогда»). Вот восемь слов.","Har bir soʻroq soʻzga «ни-» bilan boshlanadigan soʻz bor: «кто?» — «никто», «что?» — «ничего». «Ни-» soʻzi «hech kim», «hech narsa», «hech qayer», «hech qachon» degani. Mana sakkizta soʻz.","Every question word has a word with «ни-»: «кто?» — «никто», «что?» — «ничего». A «ни-» word means «no person», «no thing», «no place», «no time». Here are eight words.")}
${TBL([["Вопрос","Savol","Question"],["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[
["Кто?","никто","Никто не звонил."],
["Кого?","никого","Я никого не вижу."],
["Кому?","никому","Я никому не звоню."],
["С кем?","ни с кем","Я ни с кем не говорю."],
["Что?","ничего","Я ничего не знаю."],
["Где?","нигде","Мы нигде не были."],
["Куда?","никуда","Он никуда не идёт."],
["Когда?","никогда","Она никогда не опаздывает."]])}
${P("Есть и пары «все-слово — ни-слово»: все — никто, всё — ничего, всегда — никогда.","«Hamma»-soʻz va «ни-» soʻzi juftlari ham bor: все — никто, всё — ничего, всегда — никогда.","There are also pairs «all-word — ни-word»: все — никто, всё — ничего, всегда — никогда.")}
${NOTE(BT("Не путайте","Adashtirmang","Do not mix up"),NT("Слово зависит от вопроса: «Я никого не вижу» (кого?), «Я ничего не вижу» (что?), «Я никому не звоню» (кому?). «Ни с кем» — три слова: «ни», «с», «кем».","Soʻz savolga bogʻliq: «Я никого не вижу» (kimni?), «Я ничего не вижу» (nimani?), «Я никому не звоню» (kimga?). «Ни с кем» — uchta soʻz: «ни», «с», «кем».","The word depends on the question: «Я никого не вижу» (whom?), «Я ничего не вижу» (what?), «Я никому не звоню» (to whom?). «Ни с кем» is three words: «ни», «с», «кем».")) }
${HD("h3","","2. Не — всегда","2. Не — har doim","2. Не — always")}
${P("В русском предложении два слова с «не / ни»: слово с «ни-» и «не» перед глаголом. Порядок: слово с «ни-», потом «не», потом глагол. «Не» нельзя забыть.","Rus gapida ikkita inkor bor: «ни-» soʻzi va feʼl oldida «не». Tartib: «ни-» soʻzi, keyin «не», keyin feʼl. «Не» ni unutib boʻlmaydi.","A Russian sentence has two negatives: the «ни-» word and «не» before the verb. The order: the «ни-» word, then «не», then the verb. You cannot forget «не».")}
${TBL([["Неверно","Notoʻgʻri","Wrong"],["Верно","Toʻgʻri","Right"]],[
["Никто знает.","Никто не знает."],
["Я ничего вижу.","Я ничего не вижу."],
["Мы нигде были.","Мы нигде не были."],
["Он никогда звонит.","Он никогда не звонит."]])}
<div class="card"><p class="ru">${fmt("ни-слово + не + глагол: Никто не пришёл. Я никого не видел. Нодира ничего не слышит.")}</p></div>
${HD("h3","","3. Нет и не было","3. Нет va не было","3. Нет and не было")}
${P("Если глагола нет, а есть «нет» — «не» не нужно: «нет» уже значит «не». Сейчас — «нет», вчера — «не было». После «нет» слово стоит в родительном падеже, как раньше: «нет ключа».","Agar feʼl boʻlmasa va «нет» boʻlsa — «не» kerak emas: «нет» oʻzi inkor. Hozir — «нет», kecha — «не было». «Нет» dan keyin qaratqich kelishigi turadi, avvalgidek: «нет ключа».","If there is no verb but there is «нет», you do not need «не»: «нет» is already a negative. Now — «нет», yesterday — «не было». After «нет» comes the genitive, as before: «нет ключа».")}
${TBL([["Сейчас","Hozir","Now"],["Вчера","Kecha","Yesterday"]],[
["Дома никого нет.","Вчера дома никого не было."],
["В сумке ничего нет.","Вчера в сумке ничего не было."],
["Нигде нет ключа.","Вчера нигде не было ключа."]])}
${NOTE(BT("Не путайте","Adashtirmang","Do not mix up"),NT("С глаголом — «не»: «Никто не звонит». Без глагола — «нет»: «Никого нет». «Никто не пришёл» — всегда мужской род, как «он»: не «Никто не пришла́».","Feʼl bilan — «не»: «Никто не звонит». Feʼlsiz — «нет»: «Никого нет». «Никто не пришёл» — doim erkak jinsida, «он» kabi: «Никто не пришла́» emas.","With a verb — «не»: «Никто не звонит». Without a verb — «нет»: «Никого нет». «Никто не пришёл» is always masculine, like «он»: not «Никто не пришла́».")) }
${HD("h3","","4. Короткий ответ","4. Qisqa javob","4. A short answer")}
${P("Если вы отвечаете одним словом, глагола нет, поэтому «не» не нужно: «Кто звонил? — Никто.» «Что ты купил? — Ничего.» Но «Кто ещё дома?» — «Никого» (это «никого нет»).","Agar bitta soʻz bilan javob bersangiz, feʼl yoʻq, shuning uchun «не» kerak emas: «Кто звонил? — Никто.» «Что ты купил? — Ничего.» Lekin «Кто ещё дома?» — «Никого» («никого нет» degani).","If you answer with one word, there is no verb, so you do not need «не»: «Кто звонил? — Никто.» «Что ты купил? — Ничего.» But «Кто ещё дома?» — «Никого» (it means «никого нет»).")}
${TBL([["Вопрос","Savol","Question"],["Короткий ответ","Qisqa javob","Short answer"],["Предложение","Gap","Sentence"]],[
["Куда ты идёшь?","Никуда.","Я никуда не иду."],
["Где вы были?","Нигде.","Мы нигде не были."],
["Когда он звонит?","Никогда.","Он никогда не звонит."]])}
${HD("h3","","5. Пишем правильно","5. Toʻgʻri yozamiz","5. Spelling")}
${TBL([["Верно","Toʻgʻri","Right"],["Неверно","Notoʻgʻri","Wrong"]],[
["никто, ничего, никого, нигде","ни кто, ни чего, ни кого, ни где"],
["ни с кем","нискем, ни скем"],
["не звонил","незвонил"]])}
${compare}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю восемь слов: никто, никого, никому, ни с кем, ничего, нигде, никуда, никогда.","Men sakkizta soʻzni bilaman: никто, никого, никому, ни с кем, ничего, нигде, никуда, никогда.","I know eight words: никто, никого, никому, ни с кем, ничего, нигде, никуда, никогда.")}</li>
<li>${NT("Я ставлю «не» перед глаголом: «Я ничего не знаю».","Men feʼl oldiga «не» qoʻyaman: «Я ничего не знаю».","I put «не» before the verb: «Я ничего не знаю».")}</li>
<li>${NT("Я говорю «нет» и «не было» без «не»: «Дома никого нет», «Вчера дома никого не было».","Men «нет» va «не было» ni «не»siz aytaman: «Дома никого нет», «Вчера дома никого не было».","I say «нет» and «не было» without an extra «не»: «Дома никого нет», «Вчера дома никого не было».")}</li>
<li>${NT("Я отвечаю одним словом: «Кто звонил? — Никто».","Men bitta soʻz bilan javob beraman: «Кто звонил? — Никто».","I answer with one word: «Кто звонил? — Никто».")}</li>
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

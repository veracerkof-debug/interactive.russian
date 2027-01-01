/* Теория урока B1-1.3 «Множественное число: друзья, дети, люди, имена» (модуль B1-1 «Падежи: система»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const TBL=(head,rows)=>`<div class="card tw tt"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
// слова «повторите» остаются во вкладке «Словарь» (теория короче)
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w).replace(/\s*\(.*\)\s*$/,""))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Знать особые формы множественного числа: друзья, дети, люди, имена, братья, сёстры, соседи, родители, города, глаза, уши — во всех падежах. Выбирать форму по вопросу, предлогу и глаголу.`;
const goalUz=`Koʻplikdagi maxsus shakllarni barcha kelishiklarda bilish: друзья, дети, люди, имена, братья, сёстры, соседи, родители, города, глаза, уши. Shaklni savol, predlog va fe'l boʻyicha tanlash.`;
const goalEn=`To know the special plural forms in all the cases: друзья, дети, люди, имена, братья, сёстры, соседи, родители, города, глаза, уши. To choose the form by the question, the preposition and the verb.`;
const compUz=[`Oʻzbek tilida koʻplik doim bitta: -lar (doʻst — doʻstlar, odam — odamlar), kelishik undan keyin: doʻstlarga. Rus tilida koʻplik va kelishik — bitta oxirlik: друзьям = doʻstlarga.`,`Ehtiyot boʻling: «odamlar» = люди (человек — «человеки» emas!), «bolalar» = дети (ребёнок — «ребёнки» emas), «doʻstlar» = друзья (друг — «другы» emas).`];
const compEn=[`English also has irregular plurals: child — children, person — people. In Russian one ending shows both the plural and the case: друзьям = to friends.`,`Watch out: «children» = дети (not «ребёнки»), «people» = люди (not «человеки»), «friends» = друзья (not «другы»).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Кто́? Кого́? Кому́? Кем? О ком? — шесть падеже́й. Мой, э́тот, весь, все меняются, как существи́тельное. Двадцать, пятьдеся́т, сто то́же склоня́ются.";
const FORMULA_TR_UZ="Кто́? Кого́? Кому́? Кем? О ком? = kim? kimni? kimga? kim bilan? kim haqida? — oltita kelishik. Мой, э́тот, весь, все = ot kabi oʻzgaradi. Двадцать, пятьдеся́т, сто = ular ham oʻzgaradi.";
const FORMULA_TR_EN="Кто́? Кого́? Кому́? Кем? О ком? = who? whom? to whom? with whom? about whom? — six cases. Мой, э́тот, весь, все = change like a noun. Двадцать, пятьдеся́т, сто = also change.";
const Q6=["кто? что?","кого? что?","кого? чего?","кому? чему?","кем? чем?","о ком? о чём?"];
const R6=(a)=>Q6.map((q,i)=>[q,...a.map(x=>x[i])]);
return `<style>.tt table{font-size:13.5px}.tt th,.tt td{padding:7px 3px}.tt th{font-size:10px;letter-spacing:0;overflow-wrap:anywhere}</style><h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: друзья́, де́ти, лю́ди, бра́тья, сосе́ди, роди́тели, имена́, города́, глаза́, у́ши. В родительном падеже: друзе́й, дете́й, люде́й, бра́тьев, сосе́дей, роди́телей, городо́в, уше́й.","Urgʻu: друзья́, де́ти, лю́ди, бра́тья, сосе́ди, роди́тели, имена́, города́, глаза́, у́ши. Qaratqichda: друзе́й, дете́й, люде́й, бра́тьев, сосе́дей, роди́телей, городо́в, уше́й.","Stress: друзья́, де́ти, лю́ди, бра́тья, сосе́ди, роди́тели, имена́, города́, глаза́, у́ши. In the genitive: друзе́й, дете́й, люде́й, бра́тьев, сосе́дей, роди́телей, городо́в, уше́й.")}</li>

</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Формула модуля","1. Modul formulasi","1. The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${HD("h3","","2. Почему эти слова особые","2. Nega bu soʻzlar maxsus","2. Why these words are special")}
${P("Многие слова меняются по правилу: студент — студенты — студентам. Но самые частые слова — особые: друг — друзья (не «другы»), ребёнок — дети, человек — люди, имя — имена. Правила учить не нужно: учите таблицу, как готовые слова.","Koʻp soʻzlar qoida boʻyicha oʻzgaradi: студент — студенты — студентам. Lekin eng koʻp ishlatiladigan soʻzlar — maxsus: друг — друзья («другы» emas), ребёнок — дети, человек — люди, имя — имена. Qoida oʻrganish shart emas: jadvalni tayyor soʻz sifatida yodlang.","Many words change by a rule: студент — студенты — студентам. But the most frequent words are special: друг — друзья (not «другы»), ребёнок — дети, человек — люди, имя — имена. You do not need a rule: learn the table as ready words.")}
${compare}
${HD("h3","","3. Таблица 1: друзья, дети, люди","3. 1-jadval: друзья, дети, люди","3. Table 1: друзья, дети, люди")}
${TBL([["Вопрос","Savol","Question"],["друзья","doʻstlar","friends"],["дети","bolalar","children"],["люди","odamlar","people"]],R6([["друзья","друзей","друзей","друзьям","друзьями","о друзьях"],["дети","детей","детей","детям","детьми","о детях"],["люди","людей","людей","людям","людьми","о людях"]]))}
${HD("h3","","4. Таблица 2: братья, сёстры, соседи","4. 2-jadval: братья, сёстры, соседи","4. Table 2: братья, сёстры, соседи")}
${TBL([["Вопрос","Savol","Question"],["братья","aka-ukalar","brothers"],["сёстры","opa-singillar","sisters"],["соседи","qoʻshnilar","neighbours"]],R6([["братья","братьев","братьев","братьям","братьями","о братьях"],["сёстры","сестёр","сестёр","сёстрам","сёстрами","о сёстрах"],["соседи","соседей","соседей","соседям","соседями","о соседях"]]))}
${HD("h3","","5. Таблица 3: имена, города, глаза","5. 3-jadval: имена, города, глаза","5. Table 3: имена, города, глаза")}
${TBL([["Вопрос","Savol","Question"],["имена","ismlar","names"],["города","shaharlar","cities"],["глаза","koʻzlar","eyes"]],R6([["имена","имена","имён","именам","именами","об именах"],["города","города","городов","городам","городами","о городах"],["глаза","глаза","глаз","глазам","глазами","о глазах"]]))}
${HD("h3","","6. Ещё слова: родители, сотрудники, знакомые, родственники, гости, уши","6. Yana soʻzlar: родители, сотрудники, знакомые, родственники, гости, уши","6. More words: родители, сотрудники, знакомые, родственники, гости, уши")}
<div class="card ru-chain"><p class="ru">${fmt("родители — родителей — родителям — родителями — о родителях")}</p><p class="ru">${fmt("сотрудники — сотрудников — сотрудникам — сотрудниками — о сотрудниках")}</p><p class="ru">${fmt("знакомые — знакомых — знакомым — знакомыми — о знакомых")}</p><p class="ru">${fmt("родственники — родственников — родственникам — родственниками — о родственниках")}</p><p class="ru">${fmt("гости — гостей — гостям — гостями — о гостях")}</p><p class="ru">${fmt("уши — ушей — ушам — ушами — об ушах")}</p></div>
${NOTE(BT("Живое и неживое","Jonli va jonsiz","Living and non-living"),NT("В винительном падеже (кого? что?) смотрите на слово. Живое (кто?): друзья, дети, люди, братья, сёстры, соседи, родители — форма как в родительном: вижу друзей, детей, людей. Неживое (что?): города, имена, глаза, уши — форма как в именительном: вижу города, знаю имена.","Винительный падеж (кого? что?) — soʻzga qarang. Jonli (кто?): друзья, дети, люди, братья, сёстры, соседи, родители — shakli qaratqichdagidek: вижу друзей, детей, людей. Jonsiz (что?): города, имена, глаза, уши — shakli bosh kelishikdagidek: вижу города, знаю имена.","In the accusative (кого? что?) look at the word. Living (кто?): друзья, дети, люди, братья, сёстры, соседи, родители — the form is like the genitive: вижу друзей, детей, людей. Non-living (что?): города, имена, глаза, уши — like the nominative: вижу города, знаю имена."))}
${HD("h3","","7. Как выбрать падеж","7. Kelishikni qanday tanlash","7. How to choose the case")}
${P("Три шага: 1) вопрос; 2) предлог; 3) глагол. Пример: «Я звоню … (друзья)» — звонить кому? — друзьям.","Uch qadam: 1) savol; 2) predlog; 3) fe'l. Misol: «Я звоню … (друзья)» — звонить кому? — друзьям.","Three steps: 1) the question; 2) the preposition; 3) the verb. Example: «Я звоню … (друзья)» — звонить кому? — друзьям.")}
${TBL([["Глагол или предлог","Fe'l yoki predlog","Verb or preposition"],["Форма","Shakl","Form"]],[["звонить, писать, помогать, верить, к, по — кому?","друзьям, родителям, к родственникам, по городам"],["видеть, любить, ждать, навещать — кого?","друзей, детей, родственников"],["нет, много, от, для, без — кого? чего?","нет братьев, много людей, для детей"],["с, прощаться с — с кем? о, заботиться о — о ком?","с друзьями, с детьми; о друзьях, о детях"]])}
${HD("h3","","8. Ошибки, которых надо избегать","8. Qochish kerak boʻlgan xatolar","8. Mistakes to avoid")}
${P("✗ «другы», «ребёнки», «человеки» (нужно: друзья, дети, люди); ✗ «У меня нет братья» (нужно: братьев); ✗ «Я звоню друзей» (нужно: друзьям — кому?); ✗ «Мы говорим о детей» (нужно: о детях — о ком?); ✗ «Он идёт с дети» (нужно: с детьми — с кем?); ✗ «У меня нет дети», «Я вижу дети» (нужно: детей). После нет, много, от, для, без — родительный: друзей, детей, людей, городов.","✗ «другы», «ребёнки», «человеки» (kerak: друзья, дети, люди); ✗ «У меня нет братья» (kerak: братьев); ✗ «Я звоню друзей» (kerak: друзьям — кому?); ✗ «Мы говорим о детей» (kerak: о детях — о ком?); ✗ «Он идёт с дети» (kerak: с детьми — с кем?); ✗ «У меня нет дети», «Я вижу дети» (kerak: детей). нет, много, от, для, без dan keyin — родительный: друзей, детей, людей, городов.","✗ «другы», «ребёнки», «человеки» (you need: друзья, дети, люди); ✗ «У меня нет братья» (you need: братьев); ✗ «Я звоню друзей» (you need: друзьям — кому?); ✗ «Мы говорим о детей» (you need: о детях — о ком?); ✗ «Он идёт с дети» (you need: с детьми — с кем?); ✗ «У меня нет дети», «Я вижу дети» (you need: детей). After нет, много, от, для, без — the genitive: друзей, детей, людей, городов.")}
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я знаю особые слова: друг — друзья, ребёнок — дети, человек — люди, имя — имена, брат — братья, сестра — сёстры.","Men maxsus soʻzlarni bilaman: друг — друзья, ребёнок — дети, человек — люди, имя — имена, брат — братья, сестра — сёстры.","I know the special words: друг — друзья, ребёнок — дети, человек — люди, имя — имена, брат — братья, сестра — сёстры.")}</li>
<li>${NT("Я могу сказать по таблице: кому? — друзьям, с кем? — с детьми, о ком? — о людях, нет кого? — нет братьев, нет сестёр.","Men jadval boʻyicha ayta olaman: кому? — друзьям, с кем? — с детьми, о ком? — о людях, нет кого? — нет братьев, нет сестёр.","I can say it from the table: кому? — друзьям, с кем? — с детьми, о ком? — о людях, нет кого? — нет братьев, нет сестёр.")}</li>
<li>${NT("Я помню: вижу друзей (живое), вижу города (неживое); после «о» перед гласной — «об»: об именах.","Men eslayman: вижу друзей (jonli), вижу города (jonsiz); «о» unlidan oldin «об» boʻladi: об именах.","I remember: вижу друзей (living), вижу города (non-living); «о» becomes «об» before a vowel: об именах.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Хотите печатать? Добавьте русскую клавиатуру в настройках телефона.","Trenajyor va testda kerakli harflar ekranda bor. Yozmoqchimisiz? Telefon sozlamalarida rus klaviaturasini qoʻshing.","In the trainer and the test the needed letters are on the screen. Want to type? Add the Russian keyboard in your phone settings.")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

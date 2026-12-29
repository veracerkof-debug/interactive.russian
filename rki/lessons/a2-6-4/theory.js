/* Теория урока A2-6.4 «К кому? К врачу, к другу; по» (модуль A2-6 «Кому?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, к кому вы идёте или едете: «Я иду к врачу», «Мы едем к бабушке». Выбрать «в» или «к»: в школу, но к учителю. Сказать «ко мне, к тебе, к нему, к ней, к нам, к вам, к ним» и позвать: «Приходи ко мне!». Сказать четыре готовых сочетания с «по»: по телефону, по почте, по работе, по субботам.`;
const goalUz=`Kimning oldiga borayotganingizni aytish: «Я иду к врачу», «Мы едем к бабушке». «В» yoki «к» ni tanlash: в школу, lekin к учителю. «Ко мне, к тебе, к нему, к ней, к нам, к вам, к ним» deyish va taklif qilish: «Приходи ко мне!». «По» bilan toʻrtta tayyor birikmani aytish: по телефону, по почте, по работе, по субботам.`;
const goalEn=`To say whom you are going to see: «Я иду к врачу», «Мы едем к бабушке». To choose «в» or «к»: в школу, but к учителю. To say «ко мне, к тебе, к нему, к ней, к нам, к вам, к ним» and to invite: «Приходи ко мне!». To say four ready phrases with «по»: по телефону, по почте, по работе, по субботам.`;
const compUz=[`Oʻzbek tilida joyga ham, odamga ham «-ga» deymiz: «maktabga boraman», «vrachga boraman». Ruscha ikkiga boʻlinadi: joy — «в, на» (в школу, на почту), odam — «к» (к врачу, к другу). Odam oldiga borsangiz, «к» ni unutmang.`,`«Menikiga kel» — ruscha «Приходи ко мне». «Senikiga» — «к тебе», «ularnikiga» — «к ним». Ruscha «ко мне» — «mening oldimga, menikiga» degani.`,`«Telefonda gaplashaman» — ruscha «Я говорю по телефону» («на телефоне» emas). «Pochta orqali» — «по почте». «Ish yuzasidan» — «по работе». «Shanba kunlari» — «по субботам».`];
const compEn=[`English uses «to» for places and for people: «to school», «to the doctor». Russian separates them: a place is «в, на» (в школу, на почту), a person is «к» (к врачу, к другу). When you go to a person, do not forget «к».`,`«Ко мне» means «to my place», not just «to me». «К тебе» — to your place, «к ним» — to their place. «Приходи ко мне!» = «Come to my place!».`,`«По телефону» = on the phone, by phone; «по почте» = by post; «по работе» = about work, on business; «по субботам» = on Saturdays (every Saturday).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const CMD=[["Читайте","Oʻqing","Read"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying","Insert"],["Напишите","Yozing","Write"],["Соедините","Bogʻlang","Match"],["Найдите","Toping","Find"],["Исправьте","Tuzating","Correct"],["Закончите","Tugating","Finish"],["Замените","Almashtiring","Replace"],["Составьте","Tuzing","Make (a sentence)"],["Ответьте","Javob bering","Answer"],["Спросите","Soʻrang","Ask"],["Расскажите","Gapirib bering","Tell"],["Поменяйтесь ролями","Rollarni almashtiring","Swap roles"],["Смотрите","Qarang","Look at"],["Повторите вслух","Ovoz chiqarib takrorlang","Repeat aloud"],["Устно","Ogʻzaki","Orally"]];
const cmdT=`<div class="wg">${CMD.map(c=>`<div><b>${fmt(c[0])}</b>${ru?"":`<i>${esc(nat(c[1],c[2],""))}</i>`}</div>`).join("")}</div>`;
const FORMULA_RU="Кому? Чему? — подруге, брату, детям: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_UZ="Kimga? Nimaga? — dugonaga, akaga, bolalarga: -е / -у / -ю / -ам / -ям.";
const FORMULA_TR_EN="To whom? To what? — to a girlfriend, to a brother, to children: -е / -у / -ю / -ам / -ям.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В гости","Mehmonga","Visiting"),NT("Идёте в гости? У порога снимают обувь. Хозяйка говорит: «Marhamat!» — это по-узбекски «пожалуйста, проходите, угощайтесь». Сразу будет чай.","Mehmonga borasizmi? Ostonada poyabzal yechiladi. Mezbon: «Marhamat!» deydi — bu «iltimos, kiring, tortinmang» degani. Darrov choy qoʻyiladi.","Going to visit? At the door people take off their shoes. The host says: «Marhamat!» — in Uzbek it means «please come in, help yourself». Tea comes at once."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение. Люди: к врачу́, к дру́гу, к подру́ге, к учи́телю, к ба́бушке, к де́душке, к нача́льнику, к сосе́ду. Слова: приходи́, приходи́те, по телефо́ну, по по́чте, по рабо́те, по су́бботам. Слова с одним слогом знака не имеют: к, ко, по, мне, вам, ней, ним, нам.","Urgʻu. Odamlar: к врачу́, к дру́гу, к подру́ге, к учи́телю, к ба́бушке, к де́душке, к нача́льнику, к сосе́ду. Soʻzlar: приходи́, приходи́те, по телефо́ну, по по́чте, по рабо́те, по су́бботам. Bir boʻgʻinli soʻzlarda belgi yoʻq: к, ко, по, мне, вам, ней, ним, нам.","Stress. People: к врачу́, к дру́гу, к подру́ге, к учи́телю, к ба́бушке, к де́душке, к нача́льнику, к сосе́ду. Words: приходи́, приходи́те, по телефо́ну, по по́чте, по рабо́те, по су́бботам. One-syllable words have no mark: к, ко, по, мне, вам, ней, ним, нам.")}</li>
</ul>
${HD("h3","","Команды по-русски","Ruscha buyruqlar","Commands in Russian")}
<p>${NT("Инструкции к заданиям — это команды на «вы»: Читайте! Напишите! Выберите! Вы уже знаете эти формы.","Topshiriqlar sizga «вы» da murojaat qiladi: Читайте! Напишите! Выберите! Bu shakllarni bilasiz.","The tasks speak to you with «вы»: Читайте! Напишите! Выберите! You know these forms.")}</p>
${cmdT}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. К кому? К врачу, к другу","1. К кому? К врачу, к другу","1. К кому? К врачу, к другу")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("Когда мы идём или едем к человеку, говорим «к + кому?». Слово после «к» — в форме «кому?»: врач → к врачу, друг → к другу. Эта форма та же, что в предложениях «Я звоню подруге», «Я помогаю маме». Вопрос: «К кому ты идёшь?»","Odam oldiga borsak, «к + кому?» deymiz. «К» dan keyingi soʻz «кому?» shaklida: врач → к врачу, друг → к другу. Bu shakl «Я звоню подруге», «Я помогаю маме» dagi shaklning oʻzi. Savol: «К кому ты идёшь?»","When we go to a person, we say «к + кому?». The word after «к» is in the «кому?» form: врач → к врачу, друг → к другу. It is the same form as in «Я звоню подруге», «Я помогаю маме». The question: «К кому ты идёшь?»")}
${TBL([["Кто?","Kim?","Кто?"],["К кому?","Kimning oldiga?","К кому?"]],[["врач","к врачу"],["друг","к другу"],["подруга","к подруге"],["учитель","к учителю"],["бабушка","к бабушке"],["дедушка","к дедушке"],["начальник","к начальнику"],["сосед","к соседу"],["Нодира","к Нодире"],["Алишер","к Алишеру"]])}
${HD("h3","","2. В или к? У или к?","2. В или к? У или к?","2. В или к? У или к?")}
${P("Место — «в» или «на» (в школу, на почту). Человек — «к» и «кому?» (к учителю). Иногда рядом и то и другое: в поликлинику — к врачу.","Joy — «в» yoki «на» (в школу, на почту). Odam — «к» va «кому?» (к учителю). Baʼzan ikkisi yonma-yon: в поликлинику — к врачу.","A place is «в» or «на» (в школу, на почту). A person is «к» and «кому?» (к учителю). Sometimes both are together: в поликлинику — к врачу.")}
${TBL([["Куда? (место)","Qayerga? (joy)","Куда? (место)"],["К кому? (человек)","Kimning oldiga? (odam)","К кому? (человек)"]],[["в школу","к учителю"],["в поликлинику","к врачу"],["в офис","к начальнику"]])}
${P("Где человек сейчас — «у» и родительный: у врача. Куда он идёт — «к» и «кому?»: к врачу. Эти предлоги не путайте.","Odam hozir qayerda — «у» va qaratqich kelishigi: у врача. Qayerga ketyapti — «к» va «кому?»: к врачу. Bu predloglarni aralashtirmang.","Where the person is now — «у» and the genitive: у врача. Where he is going — «к» and «кому?»: к врачу. Do not mix these prepositions.")}
${TBL([["Где? У кого?","Qayerda? Kimda?","Где? У кого?"],["Куда? К кому?","Qayerga? Kimning oldiga?","Куда? К кому?"]],[["у врача","к врачу"],["у друга","к другу"],["у бабушки","к бабушке"],["у меня","ко мне"],["у тебя","к тебе"]])}
${HD("h3","","3. Ко мне, к тебе, к вам","3. Ко мне, к тебе, к вам","3. Ко мне, к тебе, к вам")}
${P("После «к» местоимения тоже меняются. Вы знаете формы «мне, тебе, ему, ей, нам, вам, им». После «к» перед «он, она, они» есть «н»: к нему, к ней, к ним (как в «у него, у неё, у них»). Особая форма — «ко мне».","«К» dan keyin olmoshlar ham oʻzgaradi. «Мне, тебе, ему, ей, нам, вам, им» shakllarini bilasiz. «Он, она, они» oldida «н» qoʻshiladi: к нему, к ней, к ним («у него, у неё, у них» kabi). Alohida shakl — «ко мне».","After «к» the pronouns change too. You know «мне, тебе, ему, ей, нам, вам, им». Before «он, она, они» an «н» appears: к нему, к ней, к ним (as in «у него, у неё, у них»). A special form is «ко мне».")}
${TBL([["Кто?","Kim?","Кто?"],["К кому?","Kimning oldiga?","К кому?"],["Пример","Misol","Example"]],[["я","ко мне","Приходи ко мне!"],["ты","к тебе","Я иду к тебе."],["он","к нему","Алишер идёт к нему."],["она","к ней","Ахмад едет к ней."],["мы","к нам","Приходите к нам!"],["вы","к вам","Можно к вам?"],["они","к ним","Мы идём к ним."]])}
${P("Звать в гости — «Приходи ко мне!» (другу) и «Приходите ко мне!» (вы).","Mehmonga chaqirish — «Приходи ко мне!» (doʻstga) va «Приходите ко мне!» («вы» ga).","To invite someone: «Приходи ко мне!» (to a friend) and «Приходите ко мне!» («вы»).")}
${HD("h3","","4. По телефону, по почте, по субботам","4. По телефону, по почте, по субботам","4. По телефону, по почте, по субботам")}
${P("«По» — ещё один предлог с формой «кому?». Пока учите четыре готовых сочетания как слова.","«По» — «кому?» shakli bilan keladigan yana bir predlog. Hozircha toʻrtta tayyor birikmani soʻz kabi yodlang.","«По» is one more preposition with the «кому?» form. For now learn four ready phrases as words.")}
${TBL([["Сочетание","Birikma","Phrase"],["Значит","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[["по телефону",["telefon orqali, telefonda","by phone, on the phone"],"Я говорю по телефону."],["по почте",["pochta orqali","by post"],"Мария отправляет письмо по почте."],["по работе",["ish yuzasidan","about work"],"Ержан идёт к начальнику по работе."],["по субботам",["shanba kunlari","on Saturdays"],"По субботам я у бабушки."]])}
${P("«В субботу» — один раз, в эту субботу. «По субботам» — каждую субботу. Так же: «по воскресеньям».","«В субботу» — bir marta, shu shanba kuni. «По субботам» — har shanba kuni. Shunday: «по воскресеньям».","«В субботу» — once, this Saturday. «По субботам» — every Saturday. In the same way: «по воскресеньям».")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«К» и «ко» — отдельные слова: «к врачу», «ко мне». После них — пробел.","«К» va «ко» — alohida soʻzlar: «к врачу», «ко мне». Ulardan keyin — boʻsh joy.","«К» and «ко» are separate words: «к врачу», «ко мне». A space follows them.")}</li>
<li>${NT("Не говорите «Я иду в врачу», «Приходи к мне», «Я иду к ему». Правильно: «Я иду к врачу», «Приходи ко мне», «Я иду к нему».","«Я иду в врачу», «Приходи к мне», «Я иду к ему» demang. Toʻgʻrisi: «Я иду к врачу», «Приходи ко мне», «Я иду к нему».","Do not say «Я иду в врачу», «Приходи к мне», «Я иду к ему». Correct: «Я иду к врачу», «Приходи ко мне», «Я иду к нему».")}</li>
<li>${NT("Говорить — по телефону (не «на телефоне»). Письмо — по почте.","Gaplashish — по телефону («на телефоне» emas). Xat — по почте.","Speaking — по телефону (not «на телефоне»). A letter — по почте.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю, к кому иду: «К врачу», «К другу», «К бабушке».","Men kimning oldiga ketyotganimni aytaman: «К врачу», «К другу», «К бабушке».","I say whom I am going to see: «К врачу», «К другу», «К бабушке».")}</li>
<li>${NT("Я выбираю: место — «в, на» (в школу), человек — «к» (к учителю).","Men tanlayman: joy — «в, на» (в школу), odam — «к» (к учителю).","I choose: a place — «в, на» (в школу), a person — «к» (к учителю).")}</li>
<li>${NT("Я говорю: «Приходи ко мне!», «Я иду к тебе», «Мы идём к ним».","Men aytaman: «Приходи ко мне!», «Я иду к тебе», «Мы идём к ним».","I say: «Приходи ко мне!», «Я иду к тебе», «Мы идём к ним».")}</li>
<li>${NT("Я знаю четыре сочетания: по телефону, по почте, по работе, по субботам.","Men toʻrtta birikmani bilaman: по телефону, по почте, по работе, по субботам.","I know four phrases: по телефону, по почте, по работе, по субботам.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the needed letters are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

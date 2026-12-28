/* Теория урока A1-7.2 «Дни недели»: функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л1: родной язык + русские команды. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,isCore,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models,DAYS=L.days;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));   // длинный текст — только родной язык (русская строка — лишь в заголовках и командах)
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c),MT=NT;
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
// таблица: head — [ru,uz,en] столбцов; rows — [ячейка, …], ячейка — строка (русский материал), [uz,en] (метаязык) или [ru,uz,en]
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):esc(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":esc(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nW=WORDS.length,nC=WORDS.filter(isCore).length;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(isCore).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const gridX=`<div class="wg">${WORDS.filter(w=>!isCore(w)).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const sit=SIT.map((x,i)=>`<div class="card"><h3 style="margin-top:0">${fmt(nat(SITT[i][0],SITT[i][1],x.t))}</h3>${x.l.map(r=>`<p><span class="ru">${fmt(r[0])}</span>${trF(r[1],r[2])}</p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Назвать дни недели, сказать, какой сегодня день (сегодня, завтра, вчера) и когда что бывает: «в понедельник», «во вторник», «в среду», «каждую пятницу». Понять, какой день рабочий, а какой выходной. Рассказать о своей неделе.`;
const goalUz=`Hafta kunlarini aytish, bugun qaysi kun ekanini aytish (сегодня, завтра, вчера) va qachon nima boʻlishini aytish: «в понедельник», «во вторник», «в среду», «каждую пятницу». Qaysi kun ish kuni, qaysi kun dam olish kuni ekanini tushunish. Oʻz haftangiz haqida gapirib berish.`;
const goalEn=`To name the days of the week, to say what day it is (сегодня, завтра, вчера) and when things happen: «в понедельник», «во вторник», «в среду», «каждую пятницу». To understand which day is a working day and which is a day off. To tell about your week.`;
const compUz=[`Oʻzbek tilida «dushanba kuni» deymiz, ruscha «день» soʻzi kerak emas: «в понедельник» («в понедельник день» emas).`,`Inglizcha «on Monday» — ruscha «в понедельник»: «on» yoʻq, «в» bor. «Every Monday» — «каждый понедельник».`,`Xato: «Я иду в парк в суббота» (kun shakli oʻzgarmagan). Toʻgʻrisi: «в субботу». Yana xato: «в вторник» — toʻgʻrisi «во вторник». Ruscha kun nomlari kichik harf bilan yoziladi: «в понедельник», inglizcha esa Monday.`];
const compEn=[`In English you say «on Monday». In Russian there is no «on»: «в понедельник». «Every Monday» is «каждый понедельник».`,`In Uzbek you say «dushanba kuni» (the word «kun» = day). In Russian the word «день» is not needed: «в понедельник» (not «в понедельник день»).`,`A common mistake: «Я иду в парк в суббота» (the day is not changed). Correct: «в субботу». Another mistake: «в вторник» — correct is «во вторник». In Russian the days of the week have a small letter: «в понедельник» (in English: Monday with a capital).`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const cmdRow=c=>`<tr><td class="ru"><b>${fmt(c[0])}</b></td><td>${ru?"":esc(nat(c[1],c[2]))}</td></tr>`;
const cmdsOld=`<div class="card tw"><table>${[["Читайте","Oʻqing","Read"],["Ответьте","Javob bering","Answer"],["Соедините","Bogʻlang","Match, connect"],["Повторите","Takrorlang","Repeat"],["Выберите","Tanlang","Choose"],["Вставьте","Qoʻying, yozing","Insert, fill in"],["Напишите","Yozing","Write"],["Скажите","Ayting","Say"],["Найдите","Toping","Find"],["Составьте","Tuzing","Make, compose"],["Закончите","Tugating","Finish, complete"]].map(cmdRow).join("")}</table></div>`;
const dayName=(i)=>DAYS[i][0];
const daysTbl=TBL([["№","№","№"],["День","Kun","Day"],["Узбекский","Oʻzbekcha","Uzbek"],["Английский","Inglizcha","English"]],DAYS.map((d,i)=>[String(i+1),d[0],[d[1],d[1]],[d[2],d[2]]]));
const whenTbl=TBL([["День","Kun","Day"],["Когда?","Qachon?","When?"],["Как меняется","Qanday oʻzgaradi","How it changes"]],[
 ["понедельник","в понедельник",["oʻzgarmaydi","does not change"]],
 ["вторник","во вторник",["«в» → «во»","«в» → «во»"]],
 ["среда","в среду","-а → -у"],
 ["четверг","в четверг",["oʻzgarmaydi","does not change"]],
 ["пятница","в пятницу","-а → -у"],
 ["суббота","в субботу","-а → -у"],
 ["воскресенье","в воскресенье",["oʻzgarmaydi (-е)","does not change (-е)"]]]);
const everyTbl=TBL([["Род","Jins","Gender"],["Каждый … ","Каждый …","Каждый …"],["Примеры","Misollar","Examples"]],[
 [["erkak jinsi","masculine"],"каждый","каждый понедельник, каждый вторник, каждый четверг, каждый день"],
 [["ayol jinsi (-а, -я)","feminine (-а, -я)"],"каждую","каждую среду, каждую пятницу, каждую субботу, каждую неделю"],
 [["oʻrta jins (-е)","neuter (-е)"],"каждое","каждое воскресенье"]]);
const ladder=TBL([["Вчера","Kecha","Yesterday"],["Сегодня","Bugun","Today"],["Завтра","Ertaga","Tomorrow"]],[
 ["вторник","среда","четверг"],["суббота","воскресенье","понедельник"]]);
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Сначала выучите ${nC} основных слов, потом остальные (вкладка «${tabN("voc")}»).`,`Avval ${nC} ta asosiy soʻzni, keyin qolganlarini oʻrganing («${tabN("voc")}» boʻlimi).`,`First learn the ${nC} core words, then the rest (the «${tabN("voc")}» tab).`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("Герои и города","Qahramonlar va shaharlar","The people and the cities")+"?",MT("Нодира (21) и её брат Алишер (12) живут в Самарканде. Ахмад (22) тоже живёт в Самарканде, а его друг Ержан (30) — в Ташкенте: он программист, любит футбол и играет на домбре — это казахский музыкальный инструмент. Кейт (24) и Мария (23) живут в Ташкенте.","Nodira (21) va uning ukasi Alisher (12) Samarqandda yashaydi. Ahmad (22) ham Samarqandda yashaydi, uning doʻsti Yerjan (30) esa Toshkentda: u dasturchi, futbolni yaxshi koʻradi va dombirada chaladi — bu qozoq musiqa asbobi. Keyt (24) va Mariya (23) Toshkentda yashaydi.","Nodira (21) and her brother Alisher (12) live in Samarkand. Ahmad (22) also lives in Samarkand, and his friend Yerzhan (30) lives in Tashkent: he is a programmer, likes football and plays the dombra — a Kazakh musical instrument. Kate (24) and Maria (23) live in Tashkent."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${P("Это слова про время: дни недели и несколько слов к ним. Сначала учите основные слова.","Bu vaqt haqidagi soʻzlar: hafta kunlari va ularga bir necha soʻz. Avval asosiy soʻzlarni oʻrganing.","These are words about time: the days of the week and a few words that go with them. Learn the core words first.")}
${P("Основные слова:","Asosiy soʻzlar:","Core words:")}${grid}
${P("Остальные слова — читаем и понимаем:","Qolgan soʻzlar — oʻqiymiz va tushunamiz:","The other words — we read and understand:")}${gridX}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: понеде́льник, вто́рник, среда́, четве́рг, пя́тница, суббо́та, воскресе́нье. Учите слово вместе с ударением.","Urgʻu: понеде́льник, вто́рник, среда́, четве́рг, пя́тница, суббо́та, воскресе́нье. Soʻzni urgʻu bilan birga yodlang.","Stress: понеде́льник, вто́рник, среда́, четве́рг, пя́тница, суббо́та, воскресе́нье. Learn the word together with the stress.")}</li>
<li>${NT("В слове «среда» ударение на последнем слоге, а в слове «в среду» — на первом: среда́ — в сре́ду. Это надо запомнить.","«Среда» soʻzida urgʻu oxirgi boʻgʻinda, «в среду» da esa birinchi boʻgʻinda: среда́ — в сре́ду. Buni yodlab oling.","In «среда» the stress is on the last syllable, but in «в среду» it is on the first: среда́ — в сре́ду. You have to remember this.")}</li>
<li>${NT("В конце слова «четверг» буква «г» звучит как «к» (как в слове «друг»): [четве́рк]. Слово «воскресенье» читаем по слогам: воск-ре-се́-нье. Буква «ь» в конце делает звук мягким: «-нье».","«Четверг» soʻzining oxirida «г» harfi «к» kabi eshitiladi («друг» soʻzidagidek): [четве́рк]. «Воскресенье» soʻzini boʻgʻinlab oʻqing: воск-ре-се́-нье. Oxiridagi «ь» tovushni yumshoq qiladi: «-нье».","At the end of «четверг» the letter «г» sounds like «к» (as in «друг»): [четве́рк]. Read «воскресенье» by syllables: воск-ре-се́-нье. The letter «ь» at the end makes the sound soft: «-нье».")}</li>
</ul>
${HD("h3","","Команды урока","Dars buyruqlari","Commands of the lesson")}
${P("В заданиях рядом с вашим языком стоит короткая русская команда. Сегодня новых команд нет — вы знаете эти:","Topshiriqlarda ona tilingiz yonida qisqa ruscha buyruq turadi. Bugun yangi buyruq yoʻq — siz bularni bilasiz:","In the tasks, a short Russian command stands next to your language. There are no new commands today — you know these:")}${cmdsOld}
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Запоминаем","2-qism. Yodlaymiz","Part 2. Remembering")}
${HD("h3","","1. Неделя и дни недели","1. Hafta va hafta kunlari","1. The week and its days")}
${P("В неделе семь дней. Неделя начинается с понедельника. Названия дней пишем с маленькой буквы.","Haftada yetti kun bor. Hafta dushanbadan boshlanadi. Kunlar nomi kichik harf bilan yoziladi.","A week has seven days. The week begins with Monday. The names of the days are written with a small letter.")}
${daysTbl}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Слова «понедельник», «вторник», «среда» и другие — не имена людей и не названия стран, поэтому они с маленькой буквы. Как «январь» и «весна»: слова про время — маленькими. Учите дни по порядку, как стихотворение.","«Понедельник», «вторник», «среда» va boshqalar — kishi ismi ham, mamlakat nomi ham emas, shuning uchun kichik harf bilan yoziladi. Vaqt haqidagi soʻzlar kichik harf bilan yoziladi. Kunlarni sheʼr kabi tartib bilan yodlang.","The words «понедельник», «вторник», «среда» and the others are not people's names or countries, so they have a small letter. Words about time are written with a small letter. Learn the days in order, like a poem."))}
${HD("h3","","2. Сегодня, завтра, вчера","2. Сегодня, завтра, вчера","2. Сегодня, завтра, вчера")}
${P("Чтобы спросить про день, говорим: «Какой сегодня день?» Отвечаем коротко: «Сегодня среда.» Так же про завтра и вчера.","Kunni soʻrash uchun shunday deymiz: «Какой сегодня день?» Qisqa javob beramiz: «Сегодня среда.» Ertaga va kecha haqida ham shunday.","To ask about the day we say: «Какой сегодня день?» We answer shortly: «Сегодня среда.» The same for tomorrow and yesterday.")}
${TBL([["Вопрос","Savol","Question"],["Ответ","Javob","Answer"]],[["Какой сегодня день?","Сегодня среда."],["Какой завтра день?","Завтра четверг."],["Какой вчера день?","Вчера вторник."]])}
${ladder}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("В этих предложениях нет глагола: «Сегодня среда». Слово «вчера» пока только слово, как «сегодня» и «завтра»: «Вчера вторник». Рассказывать о вчерашнем дне мы научимся позже. После воскресенья снова идёт понедельник.","Bu gaplarda feʼl yoʻq: «Сегодня среда». «Вчера» hozircha faqat soʻz, «сегодня» va «завтра» kabi: «Вчера вторник». Kechagi kun haqida gapirishni keyinroq oʻrganamiz. Yakshanbadan keyin yana dushanba keladi.","These sentences have no verb: «Сегодня среда». The word «вчера» is just a word for now, like «сегодня» and «завтра»: «Вчера вторник». We will learn to tell about yesterday later. After Sunday comes Monday again."))}
${HD("h3","","3. Когда? В понедельник, во вторник, в среду","3. Когда? В понедельник, во вторник, в среду","3. Когда? В понедельник, во вторник, в среду")}
${P("На вопрос «Когда?» говорим «в» и день. Слово «в» то же, что в «в школу, в парк»: после него ставим форму «куда? что?», как в модуле 5: -а → -у.","«Когда?» savoliga «в» va kun bilan javob beramiz. «в» — «в школу, в парк» dagi soʻz: undan keyin 5-moduldagi shakl keladi: -а → -у.","To the question «Когда?» we say «в» and the day. The word «в» is the same as in «в школу, в парк»: after it we put the «что?» form, like in module 5: -а → -у.")}
${whenTbl}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Слова на «-а» меняются, как в «Я вижу школу»: среда → в среду. Остальные дни не меняются, как «Я вижу парк». Перед словом «вторник» вместо «в» говорим «во»: два согласных подряд («в» и «вт») трудно сказать. Так сложилось в языке; учите «во вторник» целиком.","«-а» bilan tugaydigan soʻzlar «Я вижу школу» dagidek oʻzgaradi: среда → в среду. Qolgan kunlar «Я вижу парк» dagidek oʻzgarmaydi. «Вторник» dan oldin «в» oʻrniga «во» deymiz: ketma-ket ikki undosh («в» va «вт») ni aytish qiyin. Tilda shunday boʻlib qolgan; «во вторник» ni birga yodlang.","Words in «-а» change, as in «Я вижу школу»: среда → в среду. The other days do not change, like «Я вижу парк». Before «вторник» we say «во» instead of «в»: two consonants in a row («в» and «вт») are hard to say. The language has developed this way; learn «во вторник» as a whole."))}
${TBL([["Модель","Model","Model"],["Пример","Misol","Example"]],[[["qayerda? (joy)","where? (a place)"],"в школе, в парке"],[["qayerga? (joy)","where to? (a place)"],"в школу, в парк"],[["qachon? (kun)","when? (a day)"],"в среду, в субботу, во вторник"]])}
${HD("h3","","4. Каждый понедельник, каждую среду","4. Каждый понедельник, каждую среду","4. Каждый понедельник, каждую среду")}
${P("Если что-то бывает каждую неделю, говорим «каждый» и день. Слово «каждый» меняется по роду — как «мой, моя, моё». Слово «в» не нужно.","Biror narsa har hafta takrorlansa, «каждый» va kun deymiz. «Каждый» soʻzi jinsga qarab oʻzgaradi — «мой, моя, моё» kabi. «в» kerak emas.","If something happens every week, we say «каждый» and the day. The word «каждый» changes by gender — like «мой, моя, моё». The word «в» is not needed.")}
${everyTbl}
${TBL([["Один раз","Bir marta","One time"],["Каждую неделю","Har hafta","Every week"]],[["В субботу я иду в парк.","Каждую субботу я хожу в парк."],["В среду я иду в бассейн.","Каждую среду я хожу в бассейн."],["В воскресенье Ержан играет в футбол.","Каждое воскресенье Ержан играет в футбол."]])}
${NOTE(BT("Почему так","Nima uchun shunday","Why")+"?",MT("Для «каждый» нужен род: «понедельник» — «каждый», «среда» — «каждую» (-а → -у), «воскресенье» — «каждое». Когда что-то бывает каждую неделю, как в модуле «Куда?», лучше глагол «ходить»: «Каждую субботу я хожу в парк». Один раз — «идти»: «В субботу я иду в парк».","«Каждый» uchun soʻzning jinsi kerak: «понедельник» — «каждый», «среда» — «каждую» (-а → -у), «воскресенье» — «каждое». Biror narsa har hafta takrorlansa, «Куда?» modulidagidek, «ходить» feʼli yaxshi: «Каждую субботу я хожу в парк». Bir marta — «идти»: «В субботу я иду в парк».","«Каждый» needs the gender: «понедельник» — «каждый», «среда» — «каждую» (-а → -у), «воскресенье» — «каждое». When something happens every week, as in the module «Куда?», use the verb «ходить»: «Каждую субботу я хожу в парк». One time — «идти»: «В субботу я иду в парк»."))}
${HD("h3","","5. Рабочий день и выходной","5. Рабочий день и выходной","5. Рабочий день и выходной")}
${P("Дни, когда люди работают или учатся, — рабочие дни. Дни, когда они отдыхают, — выходные. Говорим: «Понедельник — рабочий день», «Воскресенье — выходной».","Odamlar ishlaydigan yoki oʻqiydigan kunlar — ish kunlari. Dam oladigan kunlar — dam olish kunlari. Shunday deymiz: «Понедельник — рабочий день», «Воскресенье — выходной».","The days when people work or study are working days. The days when they rest are days off. We say: «Понедельник — рабочий день», «Воскресенье — выходной».")}
${TBL([["Слово","Soʻz","Word"],["Пример","Misol","Example"]],[["рабочий день","Понедельник — рабочий день. Пятница — рабочий день."],["выходной","Воскресенье — выходной. Суббота — выходной."],["расписание","Это расписание: понедельник — лекция, вторник — библиотека."]])}
${NOTE(BT("Не у всех одинаково","Hamma uchun bir xil emas","It is not the same for everybody")+"?",MT("У разных людей выходные разные: у Нодиры выходной — воскресенье, у Кейт — суббота. Есть и праздничные выходные: Навруз — праздник весны, и в Узбекистане в эти дни тоже выходной.","Turli odamlarda dam olish kunlari turlicha: Nodirada yakshanba, Keytda shanba. Bayram dam olish kunlari ham bor: Navroʻz — bahor bayrami, Oʻzbekistonda bu kunlari ham dam olinadi.","Different people have different days off: Nodira has Sunday, Kate has Saturday. There are also holiday days off: Navruz is the spring festival, and in Uzbekistan those days are days off too."))}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Дни недели — с маленькой буквы: «в понедельник», «Сегодня среда». С большой буквы только первое слово предложения: «Среда — рабочий день».","Hafta kunlari kichik harf bilan yoziladi: «в понедельник», «Сегодня среда». Faqat gapning birinchi soʻzi bosh harf bilan: «Среда — рабочий день».","The days of the week have a small letter: «в понедельник», «Сегодня среда». A capital letter only for the first word of a sentence: «Среда — рабочий день».")}</li>
<li>${NT("Перед «вторник» пишем «во»: «во вторник». Перед другими днями — «в»: «в среду», «в пятницу».","«Вторник» dan oldin «во» yozamiz: «во вторник». Boshqa kunlar oldidan — «в»: «в среду», «в пятницу».","Before «вторник» we write «во»: «во вторник». Before the other days — «в»: «в среду», «в пятницу».")}</li>
<li>${NT("«Суббота» пишем с двумя «б»: суббота. «Воскресенье» — с «ь» и «е» в конце: воскресенье.","«Суббота» ikkita «б» bilan yoziladi: суббота. «Воскресенье» — oxirida «ь» va «е» bilan: воскресенье.","«Суббота» is written with two «б»: суббота. «Воскресенье» ends with «ь» and «е»: воскресенье.")}</li>
<li>${NT("После вопроса — знак «?»: «Какой сегодня день?» «Когда лекция?»","Savoldan keyin «?» belgisi: «Какой сегодня день?» «Когда лекция?»","After a question — the sign «?»: «Какой сегодня день?» «Когда лекция?»")}</li>
</ul>
${compare}
${HD("h2","part","Часть 3. Ситуации","3-qism. Vaziyatlar","Part 3. Situations")}${sit}
${HD("h2","part","Часть 4. Расскажи о неделе","4-qism. Haftangiz haqida gapiring","Part 4. Tell about your week")}
${HD("h3","","Образцы","Namunalar","Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h3","","Как готовиться","Qanday tayyorlanish kerak","How to prepare")}
<ol>
<li>${NT("Скажите, где вы живёте: «Я живу в Самарканде» или «Я живу в Ташкенте».","Qayerda yashashingizni ayting: «Я живу в Самарканде» yoki «Я живу в Ташкенте».","Say where you live: «Я живу в Самарканде» or «Я живу в Ташкенте».")}</li>
<li>${NT("Скажите, куда вы ходите каждую неделю: «Каждый понедельник я хожу в школу», «Каждую среду я хожу в бассейн».","Har hafta qayerga qatnashingizni ayting: «Каждый понедельник я хожу в школу», «Каждую среду я хожу в бассейн».","Say where you go every week: «Каждый понедельник я хожу в школу», «Каждую среду я хожу в бассейн».")}</li>
<li>${NT("Скажите, куда вы идёте в субботу: «В субботу я иду в парк».","Shanba kuni qayerga borishingizni ayting: «В субботу я иду в парк».","Say where you go on Saturday: «В субботу я иду в парк».")}</li>
<li>${NT("Скажите, какой день у вас выходной: «Воскресенье — выходной».","Qaysi kun dam olish kuningiz ekanini ayting: «Воскресенье — выходной».","Say which day is your day off: «Воскресенье — выходной».")}</li>
</ol>
${HD("h2","part","Часть 5. Проверьте себя","5-qism. Oʻzingizni tekshiring","Part 5. Check yourself")}
<ul>
<li>${NT("Я знаю семь дней недели по порядку: понедельник, вторник, среда, четверг, пятница, суббота, воскресенье.","Men hafta kunlarini tartib bilan bilaman: понедельник, вторник, среда, четверг, пятница, суббота, воскресенье.","I know the seven days of the week in order: понедельник, вторник, среда, четверг, пятница, суббота, воскресенье.")}</li>
<li>${NT("Я могу спросить «Какой сегодня день?» и ответить «Сегодня среда.»","Men «Какой сегодня день?» deb soʻray olaman va «Сегодня среда.» deb javob bera olaman.","I can ask «Какой сегодня день?» and answer «Сегодня среда.»")}</li>
<li>${NT("Я говорю «в понедельник», «во вторник», «в среду», «в субботу».","Men «в понедельник», «во вторник», «в среду», «в субботу» deyman.","I say «в понедельник», «во вторник», «в среду», «в субботу».")}</li>
<li>${NT("Я говорю «каждый понедельник», «каждую среду», «каждое воскресенье».","Men «каждый понедельник», «каждую среду», «каждое воскресенье» deyman.","I say «каждый понедельник», «каждую среду», «каждое воскресенье».")}</li>
<li>${NT("Я пишу дни недели с маленькой буквы.","Men hafta kunlarini kichik harf bilan yozaman.","I write the days of the week with a small letter.")}</li>
<li>${NT("Я понимаю слова «рабочий день», «выходной», «расписание».","Men «рабочий день», «выходной», «расписание» soʻzlarini tushunaman.","I understand the words «рабочий день», «выходной», «расписание».")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Выучите слова: «${tabN("voc")}» → «Учить» (10 минут в день). Сначала ${nC} основных.`,`Soʻzlarni oʻrganing: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa). Avval ${nC} ta asosiy soʻz.`,`Learn the words: «${tabN("voc")}» → «Learn» (10 minutes a day). First the ${nC} core ones.`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} минут): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский». Можно отвечать и устно.","Trenajyor va testda kerakli harflar ekranda bor. Daftarga mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский». Ogʻzaki ham javob berishingiz mumkin.","In the trainer and the test the letters you need are on the screen. For the notebook exercises you do not need a keyboard. If you want to type, add the Russian keyboard: Settings → Language and input → Add keyboard → «Russian». You can also answer aloud.")}</div>
<p>${NT(`Сейчас в уроке: ${pl(nW,"слово","слова","слов")} (основных — ${nC}), ${pl(ALL.length,"упражнение","упражнения","упражнений")} (обязательных — ${nR}), ${pl(TESTN,"вопрос","вопроса","вопросов")} в тесте.`,`Darsda: ${nW} ta soʻz (asosiy — ${nC}), ${ALL.length} ta mashq (majburiy — ${nR}), testda ${TESTN} ta savol.`,`In the lesson: ${nW} words (core — ${nC}), ${ALL.length} exercises (required — ${nR}), ${TESTN} questions in the test.`)}</p>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

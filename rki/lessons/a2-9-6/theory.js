/* Теория урока A2-9.6 «Пришёл — ушёл, вошёл — вышел» (модуль A2-9 «Идти и ехать»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
LESSON.theory=function(E){
const {S,L,esc,fmt,nat,tl,trF,pl,WORDS,ALL,TESTN,tabN}=E;
const DLG=L.dlg,SIT=L.sit,TEXT=L.text,DLGT=L.dlgT,SITT=L.sitT,MODELS=L.models;
const ru=S.lang==="ru";
const NT=(a,b,c)=>ru?fmt(a):fmt(nat(b,c));
const P=(a,b,c)=>`<p>${NT(a,b,c)}</p>`;
const BT=(a,b,c)=>NT(a,b,c);
const HD=(tag,cls,a,b,c)=>`<${tag}${cls?` class="${cls}"`:""}>${NT(a,b,c)}</${tag}>`;
const cell=c=>typeof c==="string"?`<td class="ru">${fmt(c)}</td>`:c.length===3?`<td>${ru?fmt(c[0]):fmt(nat(c[1],c[2],""))}</td>`:`<td>${ru?"":fmt(nat(c[0],c[1],""))}</td>`;
const TBL=(head,rows)=>`<div class="card tw"><table>${head?`<tr>${head.map(h=>`<th>${BT(h[0],h[1],h[2])}</th>`).join("")}</tr>`:""}${rows.map(r=>`<tr>${r.map(cell).join("")}</tr>`).join("")}</table></div>`;
const NOTE=(title,body)=>`<div class="note"><b>${/[?!]$/.test(title)?title:title+"."}</b> ${body}</div>`;
const nR=ALL.filter(e=>e.req).length,mR=ALL.filter(e=>e.req).reduce((a,e)=>a+(e.min||0),0);
const reqNums=ALL.filter(e=>e.req).map(e=>e.n).join(", ");
const grid=`<div class="wg">${WORDS.filter(w=>w[4]===0).map(w=>`<div><b>${fmt(w[0])}</b>${ru?"":`<i>${esc(tl(w))}</i>`}</div>`).join("")}</div>`;
const dlg=DLG.map((d,i)=>`<h3>${fmt(nat(DLGT[i][0],DLGT[i][1],d.t))}</h3><div class="card dlg">${d.l.map(r=>`<p><span class="who">${r[0]}</span><span><span class="ru">${fmt(r[1])}</span>${trF(r[2],r[3])}</span></p>`).join("")}</div>`).join("");
const textB=`<div class="card"><h3 style="margin-top:0">${fmt(nat(L.textT[0],L.textT[1],TEXT.t))}</h3>${TEXT.s.map((s,i)=>`<p><span class="ru">${fmt(s)}</span>${trF(TEXT.u[i],TEXT.e[i])}</p>`).join("")}</div>`;
const goalRu=`Сказать, кто пришёл, ушёл, вошёл, вышел: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда». Знать приставки при-, у-, в-, вы- и пары приходить — уходить, входить — выходить, приезжать — уезжать. Различать: пришёл (пешком) и приехал (на транспорте).`;
const goalUz=`Kim keldi, ketdi, kirdi, chiqdi — shuni aytish: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда». При-, у-, в-, вы- qoʻshimchalarini va juftlarni bilish: приходить — уходить, входить — выходить, приезжать — уезжать. Farqlash: пришёл (piyoda) va приехал (transportda).`;
const goalEn=`To say who came, left, went in, went out: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда». To know the prefixes при-, у-, в-, вы- and the pairs приходить — уходить, входить — выходить, приезжать — уезжать. To tell пришёл (on foot) from приехал (by transport).`;
const compUz=[`Oʻzbek tilida «keldi» — bitta soʻz: piyoda ham, transportda ham. Rus tilida usul boʻyicha ikkiga boʻlinadi: пришёл (piyoda), приехал (poyezd, avtobus, mashinada). «Ketdi» ham shunday: ушёл (piyoda), уехал (transportda).`,`«Kirdi» — вошёл, «chiqdi» — вышел. Rus tilida bu feʼllar предлог bilan keladi: вошёл в комнату (в + qayerga?), вышел из комнаты (из + qayerdan?).`,`Rus tilida jins bor: он пришёл, она пришла, они пришли. Oʻzbek tilida u yoʻq.`];
const compEn=[`English says «came» and «left» for any method of travel. Russian splits them by method: пришёл (on foot) and приехал (by train, bus, car). The same with «left»: ушёл (on foot) and уехал (by transport).`,`«Went in» is вошёл and «went out» is вышел. These verbs go with a preposition: вошёл в комнату (в + where to?), вышел из комнаты (из + where from?).`,`The past tense changes by gender and number: он пришёл, она пришла, они пришли.`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="Иду́, е́ду — сейчас, в одну сторону. Хожу́, е́зжу — всегда, туда́ и обра́тно. Пошёл, пое́хал — отпра́вился.";
const FORMULA_TR_UZ="Иду́, е́ду = hozir, bir tomonga. Хожу́, е́зжу = doim, borib-kelaman. Пошёл, пое́хал = yoʻlga chiqdi.";
const FORMULA_TR_EN="Иду́, е́ду = now, one direction. Хожу́, е́зжу = regularly, there and back. Пошёл, пое́хал = set off.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: пришёл, пришла́, пришли́; ушёл, ушла́, ушли́; вошёл, вошла́, вошли́; вы́шел, вы́шла, вы́шли; прие́хал, уе́хал. Слово «ё» всегда под ударением. В словах «вы́шел, вы́шла, вы́шли» ударение — на приставке вы-.","Urgʻu: пришёл, пришла́, пришли́; ушёл, ушла́, ушли́; вошёл, вошла́, вошли́; вы́шел, вы́шла, вы́шли; прие́хал, уе́хал. «Ё» doim urgʻuli. вы́шел, вы́шла, вы́шли soʻzlarida urgʻu вы- qoʻshimchasida.","Stress: пришёл, пришла́, пришли́; ушёл, ушла́, ушли́; вошёл, вошла́, вошли́; вы́шел, вы́шла, вы́шли; прие́хал, уе́хал. The letter «ё» is always stressed. In вы́шел, вы́шла, вы́шли the stress is on the prefix вы-.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","Формула модуля","Modul formulasi","The formula of the module")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — третья часть формулы: «Пошёл, поехал — отправился», но когда человек уже здесь, говорят «пришёл, приехал», а когда ушёл или уехал — «ушёл, уехал». Приставки при-, у-, в-, вы- показывают направление.","Bu darsda — formulaning uchinchi qismi bilan bogʻliq: odam allaqachon shu yerda boʻlsa «пришёл, приехал», ketgan boʻlsa «ушёл, уехал» deymiz. При-, у-, в-, вы- qoʻshimchalari yoʻnalishni koʻrsatadi.","This lesson goes with the third part of the formula: when a person is already here we say «пришёл, приехал», when a person has left — «ушёл, уехал». The prefixes при-, у-, в-, вы- show the direction.")}
${HD("h3","","1. Четыре приставки","1. Toʻrtta qoʻshimcha","1. Four prefixes")}
${TBL([["Приставка","Qoʻshimcha","Prefix"],["Значение","Maʼnosi","Meaning"],["Пример","Misol","Example"]],[["при-",["keldi (yetib keldi)","came (arrived)"],"пришёл, приехал"],["у-",["ketdi","left, went away"],"ушёл, уехал"],["в-",["kirdi (ichkariga)","went in"],"вошёл в комнату"],["вы-",["chiqdi (tashqariga)","went out"],"вышел из комнаты"]])}
${P("При- и у- — пара: «здесь» — «не здесь». В- и вы- — тоже пара: «в комнату» — «из комнаты».","При- va у- — juft: «здесь» — «не здесь». В- va вы- ham juft: «в комнату» (xonaga) — «из комнаты» (xonadan).","При- and у- are a pair: «здесь» (here) — «не здесь» (not here). В- and вы- are a pair too: «в комнату» (into the room) — «из комнаты» (out of the room).")}
${HD("h3","","2. Шесть пар в прошедшем времени","2. Oʻtgan zamondagi oltita juft","2. Six pairs in the past tense")}
${P("Выучите глаголы готовыми парами. Каждый глагол — «что делать? / что сделать?». Здесь нужны формы прошедшего времени.","Feʼllarni tayyor juftlar sifatida yodlang. Har bir feʼl — «что делать? / что сделать?». Bu yerda oʻtgan zamon shakllari kerak.","Learn the verbs as ready pairs. Each verb has «что делать? / что сделать?». Here we need the past tense.")}
${TBL([["Инфинитивы","Infinitivlar","Infinitives"],["Он","U (erkak)","He"],["Она","U (ayol)","She"],["Они","Ular","They"]],[["приходи́ть / прийти́","пришёл","пришла́","пришли́"],["уходи́ть / уйти́","ушёл","ушла́","ушли́"],["входи́ть / войти́","вошёл","вошла́","вошли́"],["выходи́ть / вы́йти","вы́шел","вы́шла","вы́шли"],["приезжа́ть / прие́хать","прие́хал","прие́хала","прие́хали"],["уезжа́ть / уе́хать","уе́хал","уе́хала","уе́хали"]])}
${P("Окончание зависит от того, кто это сделал: он — без окончания (-л), она — -ла, они (и мы, вы) — -ли.","Oxiri kim qilganiga bogʻliq: он — -л, она — -ла, они (va мы, вы) — -ли.","The ending depends on who did it: он — -л, она — -ла, они (and мы, вы) — -ли.")}
${HD("h3","","3. Пришёл или приехал?","3. Пришёл yoki приехал?","3. Пришёл or приехал?")}
${P("Первое слово показывает способ: пешком — пришёл, ушёл; на транспорте (поезд, автобус, такси) — приехал, уехал.","Birinchi soʻz usulni koʻrsatadi: piyoda — пришёл, ушёл; transportda (poyezd, avtobus, taksi) — приехал, уехал.","The word shows the method: on foot — пришёл, ушёл; by transport (train, bus, taxi) — приехал, уехал.")}
${TBL([["Здесь?","Shu yerdami?","Here?"],["Пешком","Piyoda","On foot"],["На транспорте","Transportda","By transport"]],[[["здесь","here"],"Алишер пришёл домой пешком.","Ахмад приехал на поезде."],[["не здесь","not here"],"Нодира ушла в университет пешком.","Ахмад уехал на автобусе."]])}
${NOTE(BT("Важно","Muhim","Important"),NT("Если не сказано, как, можно выбрать любой глагол по смыслу: «Ахмад приехал» — значит, он здесь, и мы знаем, что он ехал.","Qanday ekani aytilmagan boʻlsa, maʼnoga qarab tanlanadi: «Ахмад приехал» — u shu yerda va u transportda kelgan.","If the method is not said, choose by meaning: «Ахмад приехал» means he is here and he came by transport."))}
${NOTE(BT("Поезд и автобус","Poyezd va avtobus","Train and bus"),NT("Сам поезд, сам автобус «приходят»: По́езд пришёл. Автобус пришёл. А человек на поезде, на автобусе — «приехал»: Ахма́д приехал на по́езде.","Poyezdning oʻzi, avtobusning oʻzi «пришёл» deydi: По́езд пришёл. Автобус пришёл. Poyezdda, avtobusda kelgan odam esa «приехал»: Ахма́д приехал на по́езде.","A train or a bus itself «comes» (пришёл): По́езд пришёл. Автобус пришёл. A person on a train or a bus «arrives» (приехал): Ахма́д приехал на по́езде."))}
${HD("h3","","4. Вошёл или вышел?","4. Вошёл yoki вышел?","4. Вошёл or вышел?")}
${P("В- — «в комнату»: после глагола — «в + что?»; вы- — «из комнаты»: после глагола — «из + чего?».","В- — «в комнату» (xonaga): feʼldan keyin «в + что?»; вы- — «из комнаты» (xonadan): feʼldan keyin «из + чего?».","В- is «в комнату» (into the room): the verb goes with «в + what?»; вы- is «из комнаты» (out of the room): the verb goes with «из + of what?».")}
${TBL([["Приставка","Qoʻshimcha","Prefix"],["Предлог","Predlog","Preposition"],["Пример","Misol","Example"]],[["в-","в + что?","Алишер вошёл в комнату."],["вы-","из + чего?","Пассажиры вышли из поезда."]])}
${HD("h3","","5. Каждый день или наконец?","5. Ка'ждый день yoki наконе'ц?","5. Каждый день or наконец?")}
${P("Когда действие повторяется («каждый день, всегда, часто»), говорят «приходил, уходил, приезжал, уезжал». Когда есть результат («наконец, вдруг»), говорят «пришёл, ушёл, приехал, уехал». Это тот же выбор, что в A2-4.","Harakat takrorlansa («каждый день, всегда, часто»): «приходил, уходил, приезжал, уезжал». Natija boʻlsa («наконец, вдруг»): «пришёл, ушёл, приехал, уехал». Bu A2-4 dagi tanlov bilan bir xil.","When an action repeats («каждый день, всегда, часто»), we say «приходил, уходил, приезжал, уезжал». When there is a result («наконец, вдруг»), we say «пришёл, ушёл, приехал, уехал». It is the same choice as in A2-4.")}
${TBL([["Повторение","Takrorlanish","Repeating"],["Результат","Natija","Result"]],[["Каждый день Алишер приходил домой в три часа.","Наконец Алишер пришёл домой."],["Ахмад всегда уезжал на поезде.","Наконец Ахмад уехал."]])}
${HD("h3","","6. Готовые фразы","6. Tayyor iboralar","6. Ready phrases")}
${TBL([["Фраза","Ibora","Phrase"],["Значение","Maʼnosi","Meaning"]],[["Можно войти?",["kirsam boʻladimi?","may I come in?"]],["Войдите!",["kiring!","come in!"]],["Выходите!",["chiqing!","get out!"]]])}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("Приставки пишутся слитно с глаголом: пришёл, ушёл, вошёл, вышел, приехал, уехал. В словах «пришёл, ушёл, вошёл» пишется «ё», а в «пришла, ушла, вошла, пришли» — «а, и».","Qoʻshimchalar feʼl bilan birga yoziladi: пришёл, ушёл, вошёл, вышел, приехал, уехал. «Пришёл, ушёл, вошёл» da «ё», «пришла, ушла, вошла, пришли» da «а, и» yoziladi.","Prefixes are written together with the verb: пришёл, ушёл, вошёл, вышел, приехал, уехал. We write «ё» in «пришёл, ушёл, вошёл» and «а, и» in «пришла, ушла, вошла, пришли».")}</li>
<li>${NT("Не смешивайте: «вошёл из комнаты» — ошибка, нужно «вышел из комнаты».","Aralashtirmang: «вошёл из комнаты» — xato, «вышел из комнаты» deyish kerak.","Do not mix them up: «вошёл из комнаты» is a mistake; say «вышел из комнаты».")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда», «Мы вошли в автобус».","Men aytaman: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда», «Мы вошли в автобус».","I say: «Я пришёл домой», «Он уехал в Ташкент», «Пассажиры вышли из поезда», «Мы вошли в автобус».")}</li>
<li>${NT("Я знаю: при- — здесь, у- — не здесь, в- — в комнату, вы- — из комнаты.","Men bilaman: при- — здесь, у- — не здесь, в- — в комнату (xonaga), вы- — из комнаты (xonadan).","I know: при- — here, у- — not here, в- — в комнату (into the room), вы- — из комнаты (out of the room).")}</li>
<li>${NT("Я различаю: пешком — пришёл, на транспорте — приехал.","Men farqlayman: piyoda — пришёл, transportda — приехал.","I tell them apart: on foot — пришёл, by transport — приехал.")}</li>
<li>${NT("Я выбираю: «каждый день» — приходил, «наконец» — пришёл.","Men tanlayman: «каждый день» — приходил, «наконец» — пришёл.","I choose: «каждый день» — приходил, «наконец» — пришёл.")}</li>
</ul>
${HD("h3","","Что делать дальше","Keyin nima qilish kerak","What to do next")}
<ol>
<li>${NT(`Повторите слова: «${tabN("voc")}» → «Учить» (10 минут в день).`,`Soʻzlarni takrorlang: «${tabN("voc")}» → «Oʻrganish» (kuniga 10 daqiqa).`,`Review the words: «${tabN("voc")}» → «Learn» (10 minutes a day).`)}</li>
<li>${NT("«Тренажёр» → «Микс»: 20 заданий; потом режимы по темам.","«Trenajyor» → «Aralash»: 20 ta topshiriq; keyin mavzu rejimlari.","«Trainer» → «Mix»: 20 tasks; then the modes by topic.")}</li>
<li>${NT(`«Упражнения»: обязательные — ${nR} (около ${mR} ${mR%10===1&&mR%100!==11?"минуты":"минут"}): ${reqNums}. Ключи — под каждым.`,`«Mashqlar»: majburiy — ${nR} ta (≈ ${mR} daqiqa): ${reqNums}. Kalitlar — har birining ostida.`,`«Exercises»: required — ${nR} (about ${mR} minutes): ${reqNums}. The keys are under each one.`)}</li>
<li>${NT("«Тест»: тест урока и «Формат ТРКИ» — без подсказок.","«Test»: dars testi va «TRKI formati» — maslahatsiz.","«Test»: the lesson test and the «TRKI format», without hints.")}</li></ol>
<div class="note"><b>${BT("Русская клавиатура","Rus klaviaturasi","Russian keyboard")}.</b> ${NT("В тренажёре и тесте нужные буквы есть на экране. Для упражнений в тетрадь клавиатура не нужна. Если хотите печатать, добавьте русскую клавиатуру: Настройки → Язык и ввод → Добавить клавиатуру → «Русский».","Trenajyor va testda kerakli harflar ekranda bor. Daftardagi mashqlar uchun klaviatura kerak emas. Yozmoqchi boʻlsangiz, rus klaviaturasini qoʻshing: Sozlamalar → Til va kiritish → Klaviatura qoʻshish → «Русский».","In the trainer and the test the letters you need are on the screen. For notebook exercises you do not need a keyboard. If you want to type, add a Russian keyboard: Settings → Language & input → Add keyboard → «Русский».")}</div>
<p><button class="btn" data-go="voc">${BT("К словарю","Lugʻatga","To the words")}</button></p>`;
};

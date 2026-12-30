/* Теория урока A2-8.1 «В саду, в лесу: -у / -ю» (модуль A2-8 «Где и как?»): функция (E) => HTML; вызывается при каждой отрисовке вкладки «Теория». Ступень Л2: теория — на родном языке (uz / en) с русскими примерами. */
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
const goalRu=`Сказать, где вы и где что находится: «Дедушка в саду», «Мы в лесу», «Куртка в шкафу», «Мяч на полу», «Ахмад в аэропорту». Знать слова, у которых «где?» оканчивается на -у: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год. Знать, когда' -у (в саду), а когда' -е (в доме, на столе).`;
const goalUz=`Oʻzingiz yoki narsa qayerdaligini aytish: «Дедушка в саду», «Мы в лесу», «Куртка в шкафу», «Мяч на полу», «Ахмад в аэропорту». «Где?» -у bilan tugaydigan soʻzlarni bilish: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год. qachon -у (в саду), qachon -е (в доме, на столе) ekanini bilish.`;
const goalEn=`To say where you are and where things are: «Дедушка в саду», «Мы в лесу», «Куртка в шкафу», «Мяч на полу», «Ахмад в аэропорту». To know the words whose «где?» form ends in -у: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год. To know when it is -у (в саду) and when -е (в доме, на столе).`;
const compUz=[`Oʻzbek tilida «qayerda?» hamma soʻzda bir xil: bogʻda, oʻrmonda, shkafda, uyda, stolda — doim -da. Rus tilida ikki xil: в саду, в лесу, в шкафу — urgʻuli -у; в доме, на столе — -е. Qaysi soʻz qaysi shaklni olishini yodlash kerak.`,`Oʻzbekcha «bogʻ» — mevali daraxtlar va gullar boʻlgan joy; ruscha «сад» ham shunday: «в саду». «Park» boshqa soʻz: «в парке» (-е).`,`Rus tilida «в» yoki «на» soʻzdan oldin turadi va oxiri oʻzgaradi: «в саду». Oʻzbek tilida -da soʻzdan keyin: «bogʻda». «В» yoki «на» ni soʻz bilan birga yodlang: «на мосту», «в лесу».`];
const compEn=[`English says «in the garden», «in the forest», «in the house»: the noun does not change. Russian changes the ending, and there are two endings: -у (в саду, в лесу, в шкафу) and -е (в доме, на столе, в городе). Learn the words of the list as pairs.`,`English says «on the bridge», «on the floor», «at the airport». Russian uses «на» with мост, пол, берег and «в» with аэропорт, сад, лес. Learn «в» or «на» together with the word.`,`In the words of the list the stress is always on the ending -у: саду́, лесу́, мосту́. Do not say «в са́ду».`];
const compare=ru?"":NOTE(BT("Если сравнить с вашим языком","Ona tilingiz bilan solishtirsak","Compared with your language"),`<ul style="margin:6px 0 0 18px;padding:0">${(S.lang==="uz"?compUz:compEn).map(t=>`<li>${fmt(t)}</li>`).join("")}</ul>`);
const FORMULA_RU="О ком? О чём? Где? — о маме, в доме, на столе, в саду, в городах: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_UZ="„О ком? О чём? Где?“ = kim haqida? nima haqida? qayerda? — о ма́ме = ona haqida, в до́ме = uyda, на столе́ = stolda, в саду́ = bogʻda, в города́х = shaharlarda: -е / -и / -у / -ах / -ях.";
const FORMULA_TR_EN="„О ком? О чём? Где?“ = about whom? about what? where? — о ма́ме = about mom, в до́ме = in the house, на столе́ = on the table, в саду́ = in the garden, в города́х = in the cities: -е / -и / -у / -ах / -ях.";
return `<h1>${esc(nat(L.title.uz,L.title.en,L.title.ru))}</h1>
<div class="goal"><b>${BT("Цель урока","Darsning maqsadi","Aim of the lesson")}.</b> ${NT(goalRu,goalUz,goalEn)} ${NT(`Слова урока: вкладка «${tabN("voc")}».`,`Dars soʻzlari: «${tabN("voc")}» boʻlimi.`,`The words of the lesson: the «${tabN("voc")}» tab.`)}</div>
${HD("h2","part","Часть 1. Читаем","1-qism. Oʻqiymiz","Part 1. Reading")}${HD("h3","","Диалоги","Dialoglar","Dialogues")}${dlg}
${NOTE(BT("В узбекской семье","Oʻzbek oilasida","In an Uzbek family"),NT("Старших в семье уважают; во дворе или в саду часто пьют чай. Поэтому в уроке «дедушка в саду», «бабушка во дворе», «вечером чай в саду».","Oilada kattalar hurmat qilinadi; hovlida yoki bogʻda koʻpincha choy ichiladi. Shuning uchun darsda «дедушка в саду», «бабушка во дворе», «вечером чай в саду» koʻp uchraydi.","Elders are respected in the family; people often drink tea in the yard or in the garden. That is why the lesson has «дедушка в саду», «бабушка во дворе», «вечером чай в саду»."))}
${HD("h3","","Слова урока","Dars soʻzlari","Words of the lesson")}
${grid}
${HD("h3","","Как читать","Qanday oʻqiladi","How to read")}
<ul>
<li>${NT("Ударение: саду́, лесу́, шкафу́, мосту́, полу́, углу́, берегу́, аэропорту́, году́, порту́, краю́. Слово «в» или «на» читается вместе со следующим словом: «в саду́» — как одно слово.","Urgʻu: саду́, лесу́, шкафу́, мосту́, полу́, углу́, берегу́, аэропорту́, году́, порту́, краю́. «В» yoki «на» keyingi soʻz bilan birga oʻqiladi: «в саду́» — bitta soʻz kabi.","Stress: саду́, лесу́, шкафу́, мосту́, полу́, углу́, берегу́, аэропорту́, году́, порту́, краю́. The word «в» or «на» is read together with the next word: «в саду́» sounds like one word.")}</li>
</ul>
${HD("h3","","Текст","Matn","Text")}${textB}
${HD("h2","part","Часть 2. Правила","2-qism. Qoidalar","Part 2. The rules")}
${HD("h3","","1. Где? В саду, в лесу","1. Где? В саду, в лесу","1. Где? В саду, в лесу")}
<div class="note"><b>${BT("Правило","Qoida","The rule")}.</b> ${fmt(FORMULA_RU)}${ru?"":trF(FORMULA_TR_UZ,FORMULA_TR_EN)}</div>
${P("В этом уроке — только «где?». Обычно оно оканчивается на -е: в доме, на столе. Но у нескольких слов «где?» оканчивается на -у (иногда на -ю), и ударение всегда падает на это окончание: в саду́, в лесу́. Это закрытый список: выучите слова готовыми.","Bu darsda — faqat «где?». Odatda u -е bilan tugaydi: в доме, на столе. Lekin bir necha soʻzda «где?» -у (baʼzan -ю) bilan tugaydi va urgʻu doim shu oxirgi unliga tushadi: в саду́, в лесу́. Bu yopiq roʻyxat: soʻzlarni tayyor holda yodlang.","In this lesson there is only «где?». It usually ends in -е: в доме, на столе. But in a few words «где?» ends in -у (sometimes -ю), and the stress always falls on this ending: в саду́, в лесу́. This is a closed list: learn the words as they are.")}
${TBL([["Что?","Nima?","What?"],["Где?","Qayerda?","Where?"],["Окончание","Oxiri","The ending"]],[["сад","в саду","-у"],["лес","в лесу","-у"],["шкаф","в шкафу","-у"],["угол","в углу","-у"],["аэропорт","в аэропорту","-у"],["год","в году","-у"],["порт","в порту","-у"],["мост","на мосту","-у"],["пол","на полу","-у"],["берег","на берегу","-у"],["край","на краю","-ю"]])}
${P("«Край» оканчивается на -й, поэтому после него — -ю: на краю. Остальные слова — на -у.","«Край» -й bilan tugaydi, shuning uchun uning oxiri -ю: на краю. Qolgan soʻzlarda -у.","«Край» ends in -й, so its ending is -ю: на краю. The other words have -у.")}
${NOTE(BT("Почему так","Nima uchun shunday","Why"),NT("Исторически сложилось: эти слова так говорили давно, и форма осталась. Правила нет — это список. Поэтому «в лесе», «в шкафе», «на береге» — ошибки.","Tarixan shunday boʻlgan: bu soʻzlar qadimdan shunday aytilgan va shakl saqlanib qolgan. Qoida yoʻq — bu roʻyxat. Shuning uchun «в лесе», «в шкафе», «на береге» — xato.","It is historical: people said these words this way long ago, and the form stayed. There is no rule — it is a list. So «в лесе», «в шкафе», «на береге» are mistakes."))}
${HD("h3","","2. В или на?","2. В или на?","2. В или на?")}
${P("Как в A1: «в» или «на» учим вместе со словом.","A1 dagidek: «в» yoki «на» ni soʻz bilan birga yodlaymiz.","As in A1: we learn «в» or «на» together with the word.")}
${TBL([["В","В","В"],["На","На","На"]],[["в саду, в лесу, в шкафу","на мосту, на полу"],["в углу, в аэропорту","на берегу, на краю"],["в порту, в году",""]])}
${HD("h3","","3. -у или -е?","3. -у или -е?","3. -у или -е?")}
${P("Если сло'ва нет в списке, «где?» оканчивается на -е. (У слов на -ия — -и: о Мари'и.)","Soʻz roʻyxatda boʻlmasa, «где?» -е bilan tugaydi. (-ия bilan tugaydigan soʻzlarda -и: о Мари'и.)","If the word is not in the list, «где?» ends in -е. (Words in -ия take -и: о Мари'и.)")}
${TBL([["Что?","Nima?","What?"],["Где?","Qayerda?","Where?"]],[["дом","в доме"],["стол","на столе"],["город","в городе"],["школа","в школе"],["Ташкент","в Ташкенте"],["двор","во дворе"],["дача","на даче"],["комната","в комнате"]])}
${HD("h3","","4. В лесу, но о лесе","4. В лесу, но о лесе","4. В лесу, но о лесе")}
${P("Окончание -у — только для «где?». У этих слов после «о» (о чём?) -е: о лесе, о саде.","-у — faqat «где?» uchun. Bu soʻzlarda «о» (о чём?) dan keyin -е: о лесе, о саде.","The ending -у is only for «где?». After «о» (о чём?) these words take -е: о лесе, о саде.")}
${TBL([["Где?","Qayerda?","Where?"],["О чём?","Nima haqida?","About what?"]],[["в лесу","о лесе"],["в саду","о саде"],["на мосту","о мосте"]])}
${HD("h3","","5. В этом году","5. В этом году","5. В этом году")}
${P("«Год» тоже в списке: в году, в этом году. А «месяц» и «неделя» — на -е: в этом месяце, на этой неделе.","«Год» ham roʻyxatda: в году, в этом году. «Месяц» va «неделя» esa -е bilan: в этом месяце, на этой неделе.","«Год» is also in the list: в году, в этом году. But «месяц» and «неделя» take -е: в этом месяце, на этой неделе.")}
${compare}
${HD("h3","","Пишем правильно","Toʻgʻri yozamiz","Writing correctly")}
<ul>
<li>${NT("«В» и «на» пишутся отдельно: «в саду», «на мосту». Ударение — на последней гласной: саду́, мосту́, аэропорту́.","«В» va «на» alohida yoziladi: «в саду», «на мосту». Urgʻu — oxirgi unlida: саду́, мосту́, аэропорту́.","«В» and «на» are written separately: «в саду», «на мосту». The stress is on the last vowel: саду́, мосту́, аэропорту́.")}</li>
<li>${NT("Не пишите «в лесе», «в шкафе», «на береге». В речи иногда слы'шно «на мосте», «в аэропорте», но в этом уроке мы учим: на мосту\u0301, в аэропорту\u0301. Не пишите «в дому», «на столу», «в городу»: у этих слов -е.","«в лесе», «в шкафе», «на береге» deb yozmang. Ogʻzaki nutqda baʼzan «на мосте», «в аэропорте» ham eshitiladi, lekin bu darsda biz oʻrganamiz: на мосту\u0301, в аэропорту\u0301. «в дому», «на столу», «в городу» deb ham yozmang: bu soʻzlarda -е.","Do not write «в лесе», «в шкафе», «на береге». In speech you sometimes hear «на мосте», «в аэропорте», but in this lesson we learn: на мосту\u0301, в аэропорту\u0301. Do not write «в дому», «на столу», «в городу» either: these words take -е.")}</li>
</ul>
${HD("h2","part","Часть 3. Образцы","3-qism. Namunalar","Part 3. Models")}
${MODELS.map(m=>`<div class="card"><p class="ru">${fmt(m.ru)}</p>${trF(m.uz,m.en)}</div>`).join("")}
${HD("h2","part","Часть 4. Проверьте себя","4-qism. Oʻzingizni tekshiring","Part 4. Check yourself")}
<ul>
<li>${NT("Я говорю: «Дедушка в саду», «Мяч на полу», «Реза на мосту», «Ахмад в аэропорту».","Men aytaman: «Дедушка в саду», «Мяч на полу», «Реза на мосту», «Ахмад в аэропорту».","I say: «Дедушка в саду», «Мяч на полу», «Реза на мосту», «Ахмад в аэропорту».")}</li>
<li>${NT("Я знаю список: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год, порт, край — «где?» на -у (-ю), ударение на окончании.","Men roʻyxatni bilaman: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год, порт, край — «где?» -у (-ю) bilan, urgʻu oxirida.","I know the list: сад, лес, шкаф, мост, пол, угол, берег, аэропорт, год, порт, край — «где?» ends in -у (-ю), the stress is on the ending.")}</li>
<li>${NT("Я различаю -у и -е: в саду — в доме, на мосту — на столе.","Men -у va -е ni farqlayman: в саду — в доме, на мосту — на столе.","I tell -у and -е apart: в саду — в доме, на мосту — на столе.")}</li>
<li>${NT("Я не говорю «о лесу»: у этого слова после «о» -е — «о лесе».","Men «о лесу» demayman: bu soʻzda «о» dan keyin -е — «о лесе».","I do not say «о лесу»: after «о» this word takes -е — «о лесе».")}</li>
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

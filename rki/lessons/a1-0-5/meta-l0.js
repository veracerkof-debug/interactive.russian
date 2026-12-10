LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-0.5 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ku-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Буквы":["Harflar","Letters"],
 "Пары гласных":["Unli juftlari","Pairs of vowels"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Ударение":["Urgʻu","Stress"],
 "Читаем слова":["Soʻzlarni oʻqiymiz","Reading words"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Письмо":["Yozuv","Writing"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
LESSON.textT=["Oʻqiymiz: «Кто там?»","Reading: «Кто там?»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 11:{key:{uz:"Namunalar yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, Й ustidagi yoy, Ё ustidagi nuqtalar.",en:"The models are in a copybook. Compare your line with the model: the shape, the height, the arc over Й, the dots over Ё."},ku:{uz:"",en:""}},
 21:{key:{uz:"Namuna: та — тя, то — тё, ту — тю, тэ — те; ма — мя, мо — мё, му — мю, мэ — ме. Shubha boʻlsa, nazariyadagi boʻgʻinlar jadvaliga qarang.",en:"Model: та — тя, то — тё, ту — тю, тэ — те; ма — мя, мо — мё, му — мю, мэ — ме. If in doubt, look at the table of syllables in the theory."}},
 22:{key:{uz:"Urgʻuli boʻgʻinlar: э-то (э'), мо-я (я'), э-хо (э'), по-эт (эт), ю-мор (ю'), му-зей (зей), трам-вай (вай), ёл-ка (ёл), по-лёт (лёт), ме-ню (ню'), мя-со (мя'), я-бло-ко (я'). я, мой, чай soʻzlarida — bitta boʻgʻin.",en:"Stressed syllables: э-то (э'), мо-я (я'), э-хо (э'), по-эт (эт), ю-мор (ю'), му-зей (зей), трам-вай (вай), ёл-ка (ёл), по-лёт (лёт), ме-ню (ню'), мя-со (мя'), я-бло-ко (я'). The words я, мой, чай have one syllable."}},
 18:{key:{uz:"1) музей — muzey; 2) трамвай — tramvay; 3) ёлка — archa; 4) меню — menyu; 5) мясо — goʻsht; 6) яблоко — olma.",en:"1) музей — museum; 2) трамвай — tram; 3) ёлка — fir tree; 4) меню — menu; 5) мясо — meat; 6) яблоко — apple."}},
 23:{key:{uz:"Nomlar: Э — e; Ю — yu; Я — ya; Й — i qisqa; Ё — yo.",en:"Names: Э — e; Ю — yu; Я — ya; Й — short i; Ё — yo."}},
 26:{key:{uz:"Namuna: 1) МУЗЕЙ; 2) ТРАМВАЙ; 3) ЁЛКА; 4) ЧАЙ, МЯСО, ЯБЛОКО; 5) Это я.; 6) Там моя мама. Dars soʻzlaridan istalgan toʻplam mos keladi.",en:"Model: 1) МУЗЕЙ; 2) ТРАМВАЙ; 3) ЁЛКА; 4) ЧАЙ, МЯСО, ЯБЛОКО; 5) Это я.; 6) Там моя мама. Any set of words of the lesson will do."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения» (о словах из заданий и обязательных упражнениях)
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10. Tushunarsiz soʻz — nazariyada, «Topshiriqlardagi soʻzlar».`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10. An unknown word in a task — see the theory, «Words from the tasks».`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10. Непонятное слово в задании — в теории, «Слова из заданий».`))}</p>`;

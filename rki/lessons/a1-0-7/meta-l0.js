// Метаязык урока A1-0.7 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ключи-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Твёрдые и мягкие":["Qattiq va yumshoq","Hard and soft"],
 "Мягкий знак":["Yumshoq belgi","The soft sign"],
 "Пары слов":["Soʻz juftliklari","Pairs of words"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Письмо":["Yozuv","Writing"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
// переводы слов-вариантов ответа (Да/Нет) рядом с вариантом
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"]};
LESSON.textT=["Oʻqiymiz: «Там…»","Reading: «Там…»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 11:{key:{uz:"1) пись-мо; 2) маль-чик; 3) у-чи-тель; 4) сло-варь; 5) во-семь; 6) у-голь; 7) день (1 boʻgʻin); 8) мать (1 boʻgʻin).",en:"1) пись-мо; 2) маль-чик; 3) у-чи-тель; 4) сло-варь; 5) во-семь; 6) у-голь; 7) день (1 syllable); 8) мать (1 syllable)."}},
 12:{key:{uz:"1) письмо'; 2) ма'льчик; 3) учи'тель; 4) слова'рь; 5) во'семь; 6) у'голь; 7) день (belgi yoʻq); 8) соль (belgi yoʻq).",en:"1) письмо'; 2) ма'льчик; 3) учи'тель; 4) слова'рь; 5) во'семь; 6) у'голь; 7) день (no mark); 8) соль (no mark)."}},
 13:{key:{uz:"1) словарь — lugʻat; 2) уголь — koʻmir; 3) угол — burchak; 4) соль — tuz; 5) лук — piyoz; 6) письмо — xat.",en:"1) словарь — dictionary; 2) уголь — coal; 3) угол — corner; 4) соль — salt; 5) лук — onion; 6) письмо — letter."}},
 15:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 20:{key:{uz:"Namuna: та — тя, то — тё, ту — тю, тэ — те; на — ня, но — нё, ну — ню, нэ — не; ла — ля, ло — лё, лу — лю, лэ — ле; да — дя, до — дё, ду — дю, дэ — де; ра — ря, ро — рё, ру — рю, рэ — ре. Shubha boʻlsa, nazariyadagi jadvalga qarang.",en:"Model: та — тя, то — тё, ту — тю, тэ — те; на — ня, но — нё, ну — ню, нэ — не; ла — ля, ло — лё, лу — лю, лэ — ле; да — дя, до — дё, ду — дю, дэ — де; ра — ря, ро — рё, ру — рю, рэ — ре. If in doubt, look at the table in the theory."}},
 21:{key:{uz:"Namuna: вес — весь, угол — уголь; день, мать, соль, пять; семь, восемь, дочь; письмо, мальчик, учитель, словарь. Oʻqilishi — soʻzlar jadvalida (lotincha).",en:"Model: вес — весь, угол — уголь; день, мать, соль, пять; семь, восемь, дочь; письмо, мальчик, учитель, словарь. The reading is in the word table (in Latin script)."}},
 22:{key:{uz:"Sherik juftlikdan boʻgʻinni tanlaydi; siz uni yozasiz. Juftliklar: ла/ля, ну/ню, ду/дю, ро/рё, тэ/те, ра/ря.",en:"The partner chooses a syllable from the pair; you write it. The pairs: ла/ля, ну/ню, ду/дю, ро/рё, тэ/те, ра/ря."},ku:{uz:"Juftlikdagi mashq: avtomatik tekshiruv yoʻq.",en:"A pair exercise: there is no automatic check."}}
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

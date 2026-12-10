LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-0.1 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ku-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
// LL — ступень «языка инструкций»: 0 = только родной; LL>=1 → перед родным текстом ставится русская строка (см. MT в index.html).
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Буквы":["Harflar","Letters"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Похожие слова":["Oʻxshash soʻzlar","Similar words"],
 "Пропущенная буква":["Tushib qolgan harf","The missing letter"],
 "Письмо":["Yozuv","Writing"],
 "Вывески и меню":["Peshtaxtalar va menyu","Signs and menus"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshtaxtalarim va iboralarim","My own signs and phrases"]
};
LESSON.textT=["Oʻqiymiz: «Там…»","Reading: «Там…»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 1:{key:{uz:"1) А, К; 2) Е, М; 3) Т, О; 4) К, А, Е; 5) М, О, Т; 6) dars harfi yoʻq.",en:"1) А, К; 2) Е, М; 3) Т, О; 4) К, А, Е; 5) М, О, Т; 6) no letters of the lesson."}},
 6:{key:{uz:"1) ма-ма; 2) те-ма; 3) а-том; 4) ка-ток; 5) ко-ме-та; 6) ка-ка-о; 7) ке-та; 8) кот (1 boʻgʻin).",en:"1) ма-ма; 2) те-ма; 3) а-том; 4) ка-ток; 5) ко-ме-та; 6) ка-ка-о; 7) ке-та; 8) кот (1 syllable)."}},
 14:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 15:{key:{uz:"1) ма'ма; 2) те'ма; 3) а'том; 4) като'к; 5) коме'та; 6) кака'о; 7) кета'; 8) кот (belgi yoʻq).",en:"1) ма'ма; 2) те'ма; 3) а'том; 4) като'к; 5) коме'та; 6) кака'о; 7) кета'; 8) кот (no mark)."},ku:{uz:"Urgʻuni «Lugʻat» boʻlimi yoki soʻzlar jadvalidan tekshiring. Bir boʻgʻinli soʻzda belgi yoʻq.",en:"Check the stress in the «Words» tab or in the word table. A one-syllable word has no mark."}},
 24:{key:{uz:"Namuna: ма, мо, ме, ка, ко, ке, та, то, те; ам, ом, ак, ок, ат, от; мак, кот, там, кто; ма-ма, ка-ток, ко-ме-та. Shubha boʻlsa, nazariyadagi boʻgʻinlar jadvaliga qarang.",en:"Model: ма, мо, ме, ка, ко, ке, та, то, те; ам, ом, ак, ок, ат, от; мак, кот, там, кто; ма-ма, ка-ток, ко-ме-та. If in doubt, look at the table of syllables in the theory."}},
 25:{key:{uz:"Urgʻuli boʻgʻinlar: ма-ма (ма'), те-ма (те'), а-том (а'), ка-ток (то'к), ко-ме-та (ме'), ка-ка-о (ка'), ке-та (та'). кот, кто, как, так, там, мак, ток, том soʻzlarida — bitta boʻgʻin.",en:"Stressed syllables: ма-ма (ма'), те-ма (те'), а-том (а'), ка-ток (то'к), ко-ме-та (ме'), ка-ка-о (ка'), ке-та (та'). The words кот, кто, как, так, там, мак, ток, том have one syllable."}},
 26:{key:{uz:"Nomlar: А — a; Е — ye; К — ka; М — em; О — o (uz: oʻ); Т — te (qattiq).",en:"Names: А — a; Е — ye; К — ka; М — em; О — o (uz: oʻ); Т — te (hard)."}},
 30:{key:{uz:"Namuna: 1) КАТОК; 2) КОМЕТА; 3) АТОМ; 4) КАКАО, КЕТА; 5) Там мама.; 6) Там кот. Dars soʻzlaridan istalgan toʻplam mos keladi.",en:"Model: 1) КАТОК; 2) КОМЕТА; 3) АТОМ; 4) КАКАО, КЕТА; 5) Там мама.; 6) Там кот. Any set of words of the lesson will do."}}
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

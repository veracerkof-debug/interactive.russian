LESSON.vocab=LESSON.vocab||{};
// Метаязык урока A1-0.4 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// LL — ступень «языка инструкций»: 0 = только родной.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Буквы":["Harflar","Letters"],
 "Твёрдые и мягкие":["Qattiq va yumshoq","Hard and soft"],
 "Слоги":["Boʻgʻinlar","Syllables"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Заглавные и строчные":["Bosh va kichik harflar","Capital and small letters"],
 "Похожие слова":["Oʻxshash soʻzlar","Similar words"],
 "Похожие буквы":["Oʻxshash harflar","Similar letters"],
 "Пропущенная буква":["Tushib qolgan harf","The missing letter"],
 "Письмо":["Yozuv","Writing"],
 "Вывески и меню":["Peshlavhalar va menyu","Signs and menus"],
 "Правильное написание":["Toʻgʻri yozilishi","Correct spelling"],
 "Читаем предложения":["Gaplarni oʻqiymiz","Reading sentences"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
LESSON.textT=["Oʻqiymiz: «Как там?»","Reading: «Как там?»"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// варианты ответов-слов: перевод показывается только на родном языке
LESSON.optN={"твёрдая":["qattiq","hard"],"мягкая":["yumshoq","soft"],"звонкая":["ovozli","voiced"],"глухая":["ovozsiz","voiceless"]};
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 14:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 15:{key:{uz:"1) шко'ла; 2) ру'чка; 3) зима'; 4) жара'; 5) огуре'ц; 6) ша'пка; 7) час (belgi yoʻq); 8) ча'шка.",en:"1) шко'ла; 2) ру'чка; 3) зима'; 4) жара'; 5) огуре'ц; 6) ша'пка; 7) час (no mark); 8) ча'шка."},ku:{uz:"Urgʻuni «Lugʻat» boʻlimi yoki soʻzlar jadvalidan tekshiring. Bir boʻgʻinli soʻzda belgi yoʻq.",en:"Check the stress in the «Words» tab or in the word table. A one-syllable word has no mark."}},
 22:{key:{uz:"Namuna: жа жу; за зо зу; фа фу; ца цу; ча чу; ша шу; ща щу; час, жук, плащ, борщ, фрукт; шко-ла, ча-шка, зи-ма, жа-ра, о-гу-рец; зоопарк, фото, плащ, шапка. Shubha boʻlsa, nazariyadagi boʻgʻinlar jadvaliga qarang.",en:"Model: жа жу; за зо зу; фа фу; ца цу; ча чу; ша шу; ща щу; час, жук, плащ, борщ, фрукт; шко-ла, ча-шка, зи-ма, жа-ра, о-гу-рец; зоопарк, фото, плащ, шапка. If in doubt, look at the table of syllables in the theory."}},
 23:{key:{uz:"Namuna: ша — ща, шу — щу; ча — ца, чу — цу; жа — за, жу — зу; чашка — шапка; жара — зима. Ш — qattiq, qisqa; Щ — yumshoq, uzun. Ч — yumshoq; Ц — qattiq.",en:"Model: ша — ща, шу — щу; ча — ца, чу — цу; жа — за, жу — зу; чашка — шапка; жара — зима. Ш is hard and short; Щ is soft and long. Ч is soft; Ц is hard."}},
 27:{key:{uz:"Namuna: 1) ШКОЛА; 2) ЗООПАРК; 3) ФОТО; 4) БОРЩ, ОГУРЕЦ; 5) Там жара.; 6) Там Фома. Dars soʻzlaridan istalgan toʻplam mos keladi.",en:"Model: 1) ШКОЛА; 2) ЗООПАРК; 3) ФОТО; 4) БОРЩ, ОГУРЕЦ; 5) Там жара.; 6) Там Фома. Any set of words of the lesson will do."},ku:{uz:"",en:""}},
 24:{key:{uz:"Nomlar: Ж — zhe; З — ze; Ф — ef; Ц — tse; Ч — che; Ш — sha; Щ — shcha.",en:"Names: Ж — zhe; З — ze; Ф — ef; Ц — tse; Ч — che; Ш — sha; Щ — shcha."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10.`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10.`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10.`))}</p>`;

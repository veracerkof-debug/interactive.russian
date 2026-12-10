// Метаязык урока A1-0.10 (ступень Л0, решение 63): весь метаязык — на родном языке (uz/en); русский на экране — только изучаемый материал.
// Русские поля (task, ключи-источники, TH.*.ru и т. д.) остаются в данных как первоисточник; на экране при LL=0 их нет.
LESSON.LL=0;
// названия групп упражнений (ключ — русское g из данных)
LESSON.gn={
 "Алфавит и буквы":["Alifbo va harflar","The alphabet and letters"],
 "Читаем слова":["Soʻzlarni oʻqiymiz","Reading words"],
 "Оглушение и знаки":["Jarangsizlanish va belgilar","Devoicing and signs"],
 "Слова и перевод":["Soʻzlar va tarjima","Words and translation"],
 "Интонация":["Intonatsiya","Intonation"],
 "Устно и в паре":["Ogʻzaki va juftlikda","Spoken and in pairs"],
 "Свои вывески и фразы":["Oʻz peshlavhalarim va iboralarim","My own signs and phrases"]
};
// переводы слов-вариантов ответа рядом с вариантом
LESSON.optTr={"Да":["ha","yes"],"Нет":["yoʻq","no"],"Звонкая":["jarangli","voiced"],"Глухая":["jarangsiz","voiceless"],"Твёрдая":["qattiq","hard"],"Мягкая":["yumshoq","soft"],"Гласная":["unli","vowel"],"Согласная":["undosh","consonant"],"Знак":["belgi","sign"]};
LESSON.textT=["Oʻqiymiz: sinfda","Reading: in the class"];
LESSON.text2T=["Oʻqiymiz: kafeda","Reading: in the café"];
LESSON.sample=["Namuna javob:","Sample answer:"];
// замены ключей и пояснений, где русский метаязык смешан с материалом (ключ — n упражнения; поле: {uz,en})
LESSON.ovr={
 13:{key:{uz:"1) цветок — gul; 2) дерево — daraxt; 3) обед — tushlik; 4) щи — shchi (karam shoʻrva); 5) завтрак — nonushta; 6) ужин — kechki ovqat.",en:"1) цветок — flower; 2) дерево — tree; 3) обед — lunch; 4) щи — shchi (cabbage soup); 5) завтрак — breakfast; 6) ужин — dinner."}},
 16:{key:{uz:"Harflarning namunalari yozuv daftarida (propisda). Oʻz qatoringizni namuna bilan solishtiring: shakl, balandlik, harflar orasidagi masofa.",en:"The models of the letters are in a copybook. Compare your line with the model: the shape, the height, the space between the letters."},ku:{uz:"",en:""}},
 21:{key:{uz:"Namuna: молоко [малако], письмо [пис′мо], машина [машына], жираф [жыраф], друг [друк], подъезд [падйэст], обед [аб′ет], хорошо [харашо], цветок [цвито'к], вопрос [вапрос], дерево [дерива], ответ [атвет]. Lotincha oʻqilishi — soʻzlar jadvalida.",en:"Model: молоко [малако], письмо [пис′мо], машина [машына], жираф [жыраф], друг [друк], подъезд [падйэст], обед [аб′ет], хорошо [харашо], цветок [цвито'к], вопрос [вапрос], дерево [дерива], ответ [атвет]. The reading in Latin script is in the word table."}},
 22:{key:{uz:"Namuna: nazariyadagi uchta ohang rasmiga qarang. ИК-1: Там ма'ма. ИК-3: Там ма'ма? ИК-2: Кто там?",en:"Model: see the three melody pictures in the theory. ИК-1: Там ма'ма. ИК-3: Там ма'ма? ИК-2: Кто там?"}},
 24:{key:{uz:"Sherik juftlikdan bitta gapni tanlaydi; siz uni belgi bilan yozasiz. Solishtiring: nuqta — ИК-1, «?» — ИК-3.",en:"The partner chooses one sentence of a pair; you write it with its mark. Check: a full stop — ИК-1, «?» — ИК-3."},ku:{uz:"Juftlikdagi mashq: avtomatik tekshiruv yoʻq.",en:"A pair exercise: there is no automatic check."}}
};

/* ---------- настройки урока для движка ---------- */
// инструкции к заданиям [uz, en, ru]
(function(){
const INS={choice:["Toʻgʻri javobni tanlang.","Choose the correct answer."],order:["Qismlarni toʻgʻri tartibga qoʻying.","Put the parts in the right order."],type:["Javobni klaviaturada yozing.","Type the answer on the keyboard."],many:["Bir nechta javob boʻlishi mumkin.","More than one answer is possible."],tr:["Tarjimani tanlang.","Choose the translation."]};
const INSR={choice:"Выберите правильный ответ.",order:"Расставьте части в правильном порядке.",type:"Впишите ответ на клавиатуре.",many:"Возможно несколько ответов.",tr:"Выберите перевод."};
 LESSON.ins={};Object.keys(INS).forEach(k=>{LESSON.ins[k]=[INS[k][0],INS[k][1],INSR[k]]});
})();
// вводный абзац вкладки «Упражнения»
LESSON.exIntro=(E,c)=>`<p class="tr" style="display:block">${E.esc(E.nat(`${E.ALL.length} ta mashq. Majburiy — ${c.nR} ta (≈ ${c.mR} daqiqa), qolganlari — ixtiyoriy. Daftarga yozma bajaring. Har birining tagida kalit bor. Yulduzchalar — murakkablik (★ — eng oson). Raqam boʻyicha berilganmi? Yozing: 1–2, 10. Tushunarsiz soʻz — nazariyada, «Topshiriqlardagi soʻzlar».`,`${E.ALL.length} exercises. Required — ${c.nR} (≈ ${c.mR} minutes), the others are optional. Do them in writing. A key is under each one. Stars show difficulty (★ is the easiest). Given by number? Type: 1–2, 10. An unknown word in a task — see the theory, «Words from the tasks».`,`${E.ALL.length} упражнений. Обязательных — ${c.nR} (≈ ${c.mR} минут), остальные — по желанию. Выполняйте письменно. Ключ — под каждым. Звёзды — сложность (★ — самое лёгкое). Задали по номеру? Впишите: 1–2, 10. Непонятное слово в задании — в теории, «Слова из заданий».`))}</p>`;

// ---------- режим «Углублённо» (решение владельца 18.11.2026) ----------
// Третий режим рядом с «Проще»; режимы взаимоисключающие (S.easy / S.adv). Материал главы — в src/chapters/<id>/adv.js:
// CHAPTERS_ADV.<id>={theory:{<id урока>:html}, classic:[{n:201+,l,st:4–5,task,body,key}], bank:[как в bank.js], tests:[как в tests.js]}.
// Режим подменяет данные главы на месте (c.classic, c.bank, c.tests), поэтому все экраны, статистика и счётчики работают без правок:
//  · упражнения в тетрадь — готовые ★4–5 + новые из adv.js (номера n ≥ 201, постоянные); если у упражнений главы есть поле lv
//    (три уровня, решение 66) — по нему: «Проще» lv 1, обычный lv 2, «Углублённо» lv 3 + adv.js; упражнение без lv — во всех режимах;
//  · тренажёр — банк adv.js (если пуст — обычный); тесты — слоты adv.js (если пусты — обычные), результаты хранятся отдельно (ключ с «~a»);
//  · теория — основной текст + блок «Углублённо» (adv.theory) + «Тонкости» раскрыты.
// Главы без adv.js в этом режиме не меняются (плашка «готовится»).
const advHas=id=>KZ_LAZY?kzHas(id,'adv'):!!CHAPTERS_ADV[id];
// подмена данных одной главы (в сборке с постепенной загрузкой — когда пришли и «Углублённо», и упражнения главы)
function advOne(id){
 const c=CHAPTERS[id],A=CHAPTERS_ADV[id];if(!c)return;
 if(KZ_LAZY&&c.nclassic&&!c._cl)return;
 const lv=((c._b?c._b.classic:c.classic)||[]).some(e=>e.lv);   // три уровня упражнений (решение 66): поле lv у упражнений главы
 if(!A&&!lv)return;
 if(!c._b)c._b={classic:c.classic,bank:c.bank,tests:c.tests};
 const b=c._b,on=k=>e=>!e.lv||e.lv.includes(k);
 if(S.adv&&A){
  c.classic=[...(b.classic||[]).filter(lv?on(3):e=>e.st>=4),...(A.classic||[])];
  c.bank=(A.bank&&A.bank.length)?A.bank:b.bank;
  c.tests=(A.tests&&A.tests.length)?A.tests:b.tests;
  c.advTests=!!(A.tests&&A.tests.length);
 }else{c.classic=lv?(b.classic||[]).filter(on(S.adv?3:S.easy?1:2)):b.classic;c.bank=b.bank;c.tests=b.tests;c.advTests=false}
}
function advApply(){for(const id in CHAPTERS)advOne(id)}
function advToggle(){
 S.adv=!S.adv;if(S.adv)S.easy=false;save();
 if(S.adv&&KZ_LAZY)for(const id in KZ_META.ch)if(KZ_META.ch[id].adv)kzNeed(id,'adv',typeof route!=='undefined'&&route.id===id);
 advApply();
}
function advTheory(ch,l){
 if(!S.adv)return '';
 const A=CHAPTERS_ADV[ch.id];
 if(!A)return advHas(ch.id)?`<div class="bins advbox"><div class="h">Углублённо</div><p>Углублённый материал загружается…</p></div>`:'';
 return A.theory&&A.theory[l.id]?`<div class="bins advbox"><div class="h">Углублённо</div>${A.theory[l.id]}</div>`:'';
}
advApply();

// ---------- слова в тексте открываются долгим нажатием ----------
// Термины (.bterm) и слова словаря в примерах (.ex .wl) выглядят как обычный текст: ни подчёркивания, ни цвета.
// Нажать и подержать (≈ 0,45 с) — открывается карточка; на компьютере то же самое делает правая кнопка мыши; с клавиатуры — Enter на выбранном слове.
// Обычное короткое нажатие ничего не делает (его пропускает обработчик в screens.js). Ссылки «в уроке…», «в главе…» остаются обычными ссылками.
const LP_MS=450,LP_SEL='.bterm,.ex .wl';
let LP=null,LP_T=0;
function lpHint(){return S.lp?'':`<div class="lphint" role="note"><span>Слово в тексте: нажмите и подержите — откроется определение.</span><button data-lphide aria-label="Скрыть подсказку">Понятно</button></div>`}
function lpDone(){if(S.lp)return;S.lp=1;save();document.querySelectorAll('.lphint').forEach(x=>x.remove())}
function lpFire(el){
 lpDone();
 try{if(navigator.vibrate)navigator.vibrate(12)}catch(e){}
 el.click();                                  // click без «настоящего» нажатия (detail 0) обработчик принимает
 LP_T=Date.now();
}
document.addEventListener('pointerdown',e=>{
 if(e.pointerType==='mouse'&&e.button!==0)return;
 const el=e.target.closest&&e.target.closest(LP_SEL);if(!el)return;
 clearTimeout(LP&&LP.t);
 LP={el,x:e.clientX,y:e.clientY,t:setTimeout(()=>{const l=LP;if(l){LP=null;lpFire(l.el)}},LP_MS)};
});
document.addEventListener('pointermove',e=>{if(LP&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>10){clearTimeout(LP.t);LP=null}});
['pointerup','pointercancel','pointerleave'].forEach(t=>document.addEventListener(t,()=>{if(LP){clearTimeout(LP.t);LP=null}}));
window.addEventListener('scroll',()=>{if(LP){clearTimeout(LP.t);LP=null}},{passive:true});
// правая кнопка мыши (и системное «долгое нажатие» на телефоне): вместо меню браузера — карточка слова
document.addEventListener('contextmenu',e=>{
 const el=e.target.closest&&e.target.closest(LP_SEL);if(!el)return;
 e.preventDefault();if(LP){clearTimeout(LP.t);LP=null}
 if(Date.now()-LP_T>1500)lpFire(el);          // на телефоне долгое нажатие уже сработало по таймеру
});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lphide]');if(!b)return;lpDone();
});
// палец отпущен над только что открывшейся шторкой: этот «хвостовой» click не должен её закрыть
document.addEventListener('click',e=>{if(e.detail>0&&Date.now()-LP_T<700){e.stopImmediatePropagation();e.preventDefault()}},true);

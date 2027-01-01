// Окно согласия с документами (положение об обработке данных и пользовательское соглашение).
// Слово владельца 20.12.2026: окно со ссылками на документы, галочка «согласен» — и всё.
// KabAgree.need() — нужно ли показать окно на этом устройстве; KabAgree.ask(kind) — показать и дождаться согласия (Promise).
// kind: 'student' или 'teacher' (разная формулировка галочки). Версия текста — VER: при новой версии окно появится снова.
(function(){
const VER='v1-2026-12-20',K='kab_agree';
const base=new URL('../dokumenty/',(document.currentScript&&document.currentScript.src)||location.href).href;
const got=()=>{try{return localStorage.getItem(K)}catch(e){return null}};
function ask(kind){return new Promise(res=>{
  const box=document.createElement('div');box.className='kagree';
  box.innerHTML=`<style>.kagree{position:fixed;inset:0;z-index:9999;background:rgb(0 0 0/.44);display:flex;align-items:flex-end;justify-content:center}
  .kagree .in{background:light-dark(#FFFFFF,#111112);color:light-dark(#18181A,#F1F0ED);border-radius:20px 20px 0 0;max-width:520px;width:100%;margin:0;padding:24px 20px calc(20px + env(safe-area-inset-bottom));font:400 16px/1.45 var(--font,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif)}
  .kagree h2{margin:0 0 8px;font-size:25px;line-height:1.15;font-weight:700;letter-spacing:-.015em}.kagree p{margin:0}.kagree a{color:inherit;font-weight:600;text-underline-offset:3px}.kagree ul{display:block;list-style:none;padding:0;margin:8px 0}.kagree li{display:flex;align-items:center;min-height:44px;padding:0}
  .kagree label{display:flex;gap:12px;align-items:flex-start;margin:12px 0 20px;color:inherit}.kagree input{width:24px;height:24px;min-height:0;flex:none;margin:0;accent-color:light-dark(#18181A,#F1F0ED)}
  .kagree button{font:600 16px/1.2 var(--font,system-ui,sans-serif);min-height:52px;width:100%;margin:0;border-radius:12px;border:0;background:light-dark(#8F683C,#BC9361);color:light-dark(#FFFFFF,#1A0E00);cursor:pointer}
  .kagree button:disabled{opacity:.45;cursor:default}@media(min-width:600px){.kagree{align-items:center}.kagree .in{border-radius:20px}}</style>
  <div class="in" role="dialog" aria-modal="true" aria-labelledby="kagt"><h2 id="kagt">Перед началом</h2>
  <p>Прочитайте документы:</p><ul><li><a href="${base}polozhenie.html" target="_blank" rel="noopener">Положение об обработке данных</a></li><li><a href="${base}soglashenie.html" target="_blank" rel="noopener">Пользовательское соглашение</a></li></ul>
  <label><input type="checkbox" id="kagc"><span>${kind==='teacher'?'Я ознакомлен(а) с документами и согласен(на).':'Я родитель ученика или ученик с согласия родителя, ознакомлен(а) и согласен(на).'}</span></label>
  <button id="kagb" disabled>Продолжить</button></div>`;
  document.body.appendChild(box);
  const c=box.querySelector('#kagc'),b=box.querySelector('#kagb');
  c.onchange=()=>{b.disabled=!c.checked};
  b.onclick=()=>{if(!c.checked)return;try{localStorage.setItem(K,VER)}catch(e){}box.remove();res(VER)};
  c.focus();
})}
window.KabAgree={VER,need:()=>got()!==VER,ask,docs:base};
})();

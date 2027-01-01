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
  box.innerHTML=`<style>.kagree{position:fixed;inset:0;z-index:9999;background:rgba(20,20,19,.55);display:flex;align-items:flex-end;justify-content:center;padding:12px}
  .kagree .in{background:light-dark(#FFFFFF,#111111);color:light-dark(#18181A,#F2F1EE);border:0;border-radius:24px;box-shadow:0 -8px 30px rgba(0,0,0,.15);max-width:520px;width:100%;padding:18px 18px calc(18px + env(safe-area-inset-bottom));font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color-scheme:light dark}
  .kagree h2{margin:0 0 8px;font-size:24px;font-weight:800;letter-spacing:-.02em}.kagree a{color:inherit;font-weight:600;text-underline-offset:3px}.kagree ul{padding-left:20px;margin:8px 0}
  .kagree label{display:flex;gap:10px;align-items:flex-start;margin:14px 0}.kagree input{width:22px;height:22px;flex:none;margin-top:2px}
  .kagree button{font:inherit;font-weight:600;min-height:48px;width:100%;border-radius:16px;border:0;background:light-dark(#18181A,#F2F1EE);color:light-dark(#FFFFFF,#111111);cursor:pointer}
  .kagree button:disabled{opacity:.45;cursor:default}@media(min-width:600px){.kagree{align-items:center}}</style>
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

// Рабочее место на входах: сцена посчитана заранее (tools/scene), здесь только показ.
// KabScene.html({v}) — строка разметки: v = 'a' стол учителя целиком, 'b' то, что на столе, крупно, 's' парта ученика.
// При открытии загорается лампа; нажатие гасит и включает её; пальцем или мышью сцену можно немного повернуть.
// Сначала грузятся две картинки (лампа горит и погашена), кадры поворота — потом, когда страница свободна. Нет картинок — вход работает как обычно.
(function(){
const DIR=new URL('scene/',document.currentScript.src).href,STEP=3,TOP=5;   // ±5 кадров по 3°
const NAME={a:'Рабочий стол учителя: лампа, раскрытый журнал, глобус и стул',b:'Рабочее место: пишущая машинка, лампа, будильник и тетради',s:'Школьная парта: тетрадь, лампа и портфель'};
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
class Desk extends HTMLElement{
  connectedCallback(){this.v=this.getAttribute('v')||'a';this.at=0;this.draw();
    this.re=()=>{const d=dark();if(d!==this.d)this.draw()};this.mq=matchMedia('(prefers-color-scheme:dark)');this.mq.addEventListener('change',this.re);this.mo=new MutationObserver(this.re);this.mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    let p=null;this.onpointerdown=e=>{p={x:e.clientX,a:this.at,m:0};clearInterval(this.tm);this.setPointerCapture(e.pointerId)};
    this.onpointermove=e=>{if(!p)return;const d=e.clientX-p.x;if(!p.m&&Math.abs(d)<8)return;p.m=1;this.show(p.a-Math.round(d/this.clientWidth*14))};
    this.onpointerup=this.onpointercancel=e=>{if(!p)return;const m=p.m;p=null;if(m)this.tm=setInterval(()=>this.at?this.show(this.at-Math.sign(this.at)):clearInterval(this.tm),45);else if(e.type==='pointerup')this.classList.toggle('lit')}}
  disconnectedCallback(){this.mq.removeEventListener('change',this.re);this.mo.disconnect();clearInterval(this.tm)}
  img(n){const i=new Image();i.alt='';i.draggable=false;i.src=DIR+this.v+'-'+n+'.webp';return i}
  draw(){const d=this.d=dark(),t=d?'dark':'light',off=this.img(t+'-off'),on=this.img(t);this.fr={0:on};this.at=0;on.className='on';
    Promise.all([off.decode(),on.decode()]).then(()=>{if(this.d!==d||!this.isConnected)return;this.replaceChildren(off,on);this.classList.add('in');setTimeout(()=>this.classList.add('lit'),250);
      (window.requestIdleCallback||(f=>setTimeout(f,900)))(()=>{if(this.d!==d||!this.isConnected||navigator.connection&&navigator.connection.saveData)return;
        for(let k=1;k<=TOP;k++)for(const s of[1,-1]){const i=this.img(t+(s>0?'-p':'-m')+k*STEP);i.className='tu';i.decode().then(()=>{if(this.d===d&&this.isConnected){this.append(i);this.fr[s*k]=i}}).catch(()=>{})}})
    }).catch(()=>{const s=this.closest('.scene');s&&s.remove()})}
  show(k){k=Math.max(-TOP,Math.min(TOP,k));while(k&&!this.fr[k])k-=Math.sign(k);if(k===this.at)return;if(k)this.classList.add('lit');for(const i in this.fr)if(+i)this.fr[i].classList.toggle('now',+i===k);this.at=k}
}
if(!customElements.get('kab-desk'))customElements.define('kab-desk',Desk);
window.KabScene={html(o){const v=o&&o.v||'a';return `<div class="scene" role="img" aria-label="${NAME[v]}"><kab-desk v="${v}"></kab-desk></div>`}};
})();

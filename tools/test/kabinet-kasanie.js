// Правило входа в предметы стола: камера едет туда, где коснулись, раскрывается то, что под пальцем, и ложится туда же.
// Касания сеткой по каждому предмету стола учителя и ученика, на телефоне и широком экране, и у самого сгиба журнала.
// Запуск: node tools/test/kabinet-kasanie.js
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,'../../kabinet',f),'utf8');let fail=0,n=0;
let wide=false,DSK=null;global.window=global;global.matchMedia=q=>({matches:/960/.test(q)&&wide});
global.document={documentElement:{dataset:{}},addEventListener(){},querySelector:()=>null,getElementById:()=>null};
(0,eval)(R('stol/geo.js'));(0,eval)(R('stol.js'));const K=KabDesk;
const bad=(...a)=>{if(fail++<12)console.log('ОШИБКА:',...a)};
const T0=14;   // страницы разворота чуть выгнуты у сгиба: допуск в единицах макета
const inside=(q,p)=>{let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);d=c/Math.hypot(b[0]-a[0],b[1]-a[1]);if(Math.abs(d)<T0)continue;if(s&&Math.sign(c)!==s)return false;s=Math.sign(c)}return true};
const at=(q,x,y)=>{const a=q[0].map((v,i)=>v+(q[1][i]-v)*x),b=q[3].map((v,i)=>v+(q[2][i]-v)*x);return a.map((v,i)=>v+(b[i]-v)*y)};
// касание предмета: ключ поверхности (data-s) или рамка из T.box
function tap(v,k){const T=K.T(v),b=k[0]==='@'?T.box[k.slice(1)]:null,desk={dataset:{v},querySelector:s=>{const m=/data-s="(\w+)"/.exec(s);return m&&on.has(m[1])?{}:null}},el={dataset:{},offsetLeft:b?b[0]:0,offsetTop:b?b[1]:0,offsetWidth:b?b[2]:0,offsetHeight:b?b[3]:0,closest:s=>s==='[data-s]'?b?null:{dataset:{s:k}}:null};
  K.touch({target:{closest:s=>s==='.dsk'?desk:el}});return desk}
let on=new Set();
// что открывается с каких предметов: вещь стола → откуда
const U={jou:['ja','jb'],les:['@clock','go'],stack:['stack','slip','book0','book3','book5'],tb:['@tb'],plan:['@plan'],zad:['@zad']},S={jou:['ja','jb','solo0'],stack:['stack','solo0','solo1'],tb:['@tb']};
for(const[v,M]of[['p',U],['w',U],['sp',S],['sw',S]]){wide=/w/.test(v);const T=K.T(v);on=new Set([...Object.keys(T.s),...Object.keys(T.q)]);
  for(const k in M)for(const from of M[k]){const e=tap(v,from),q=K.aim(e,k),cover=K.LIFT[k];
    const own=from[0]==='@'&&cover?K.quad(T,cover.c):K.quad(T,from);
    for(let x=.02;x<1;x+=.12)for(let y=.02;y<1;y+=.16){n++;const p=at(own,x,y);if(!inside(q,p))bad(v,k,'касание',from,'попало мимо раскрытого места')}
    if(k==='jou'&&/^j/.test(from)){n++;if(K.side()!==(!wide&&from==='ja'?'l':'r'))bad(v,'раскрыта не та страница',from,K.side());
      if(!wide){const o=at(K.quad(T,from==='ja'?'jb':'ja'),.5,.5);n++;if(inside(q,o))bad(v,from,'захватывает соседнюю страницу')}}}
  // без касания (ссылка, меню «ещё») у каждой вещи есть место
  K.touch({target:{closest:()=>null}});for(const k in M){n++;const q=K.aim(tap.e=({dataset:{v},querySelector:()=>({})}),k);if(q.length!==4||q.flat().some(x=>!isFinite(x)))bad(v,k,'нет места по умолчанию')}}
// касание внутри раскрытой вещи место возврата не меняет
wide=false;on=new Set(['ja','jb']);tap('p','ja');document.querySelector=()=>({});K.touch({target:{closest:()=>null}});n++;if(K.side()!=='l')bad('место возврата потерялось');
// разметка: у страниц журнала и дневника есть своя кнопка на всю страницу, раскрытая страница берёт сторону из касания
const t=R('uchitel/index.html'),s=R('uchenik/index.html');for(const[m,r,f]of[['кнопки страниц журнала',/\$\{sf\('ja','jp'\)\}>\$\{pgt\([\s\S]{1,200}\$\{sf\('jb','jp'\)\}>\$\{pgt\(/,t],['сторона журнала',/class="bk \$\{KD\.side\(\)\}"/,t],['кнопка правой страницы дневника',/\$\{k\('jb','jp'\)\}><button class="pgt"/,s],['сторона дневника',/class="bk \$\{KD\.side\(\)\}"/,s]]){n++;if(!r.test(f))bad('нет:',m)}
console.log(fail?'ошибок: '+fail:'ok: касаний и проверок '+n);process.exit(fail?1:0);

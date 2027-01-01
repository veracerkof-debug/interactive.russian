/* «Natija» — service worker: кабинет работает без сети.
 * Оболочка (страница, скрипты, ядро, иконки) кладётся в кэш при установке; дальше — «сначала сеть, без сети или при долгом ответе — кэш»:
 * страница и её файлы всегда одной версии, старое не смешивается с новым.
 * Кэш версионный: при смене VERSION старый кэш удаляется. Данные пользователя здесь не хранятся (они в localStorage страницы)
 * и никуда не уходят: запросы только к собственным файлам. Менять VERSION при каждом изменении файлов оболочки. */
const VERSION='natija-shell-v7';
const SHELL=['./','index.html','app.js','i18n.js','uchebnik.js','manifest.webmanifest',
  'core/natija-core.js','core/crm.js','core/schedule.js','core/attendance.js','core/access.js','core/notify.js',
  'config.js','stats/stats.css','stats/stats.js','stats/roster.js','stats/demo.js','stats/ui.js','kab.css','graf.css','graf.js','kalendar.js','povtor.js','fonts/golos-cyr.woff2','fonts/golos-lat.woff2','zadanie/','zadanie/index.html','zadanie/zadanie.js','zadanie/zadanie.css','zadanie/zstore.js','uchitel/sb.js','uchitel/agree.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
const fresh=u=>new Request(u,{cache:'reload'}); // мимо кэша браузера: в оболочку не должны попасть файлы прошлой версии
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL.map(fresh))).then(()=>self.skipWaiting()))});
// после обновления открытые страницы стола перечитываются один раз (прежний кэш отдал им старый вид); страницу задания не трогаем: там может идти тест
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>{const old=ks.filter(k=>k!==VERSION&&k.indexOf('natija-shell-')===0);return Promise.all(old.map(k=>caches.delete(k))).then(()=>self.clients.claim()).then(()=>old.length?self.clients.matchAll({type:'window'}):[]).then(ws=>{ws.forEach(w=>{if(/\/uchitel\/|\/uchenik\//.test(new URL(w.url).pathname))w.navigate(w.url).catch(()=>{})})})}))});
const key=u=>u.origin+u.pathname; // номер версии и метки в адресе в кэше не различаем
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return; // чужие адреса не трогаем
  e.respondWith(caches.open(VERSION).then(async c=>{
    const net=fetch(r).then(x=>{if(x&&x.ok&&x.type==='basic')c.put(key(u),x.clone()).catch(()=>{});return x}).catch(()=>null);
    const hit=await c.match(key(u));
    const x=await(hit?Promise.race([net,new Promise(f=>setTimeout(f,6000,null))]):net);
    if(x&&(x.ok||!hit))return x;
    if(hit)return hit;
    if(r.mode==='navigate'){const idx=await c.match('index.html');if(idx)return idx}
    return new Response('Нет сети и файла нет в кэше.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}))});

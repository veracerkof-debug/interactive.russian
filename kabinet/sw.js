/* «Natija» — service worker: кабинет работает без сети.
 * Оболочка (страница, скрипты, ядро, иконки) кладётся в кэш при установке; дальше — «сначала кэш, фоном обновляем».
 * Кэш версионный: при смене VERSION старый кэш удаляется. Данные пользователя здесь не хранятся (они в localStorage страницы)
 * и никуда не уходят: запросы только к собственным файлам. Менять VERSION при каждом изменении файлов оболочки. */
const VERSION='natija-shell-v5';
const SHELL=['./','index.html','app.js','i18n.js','uchebnik.js','manifest.webmanifest',
  'core/natija-core.js','core/crm.js','core/schedule.js','core/attendance.js','core/access.js','core/notify.js',
  'config.js','stats/stats.css','stats/stats.js','stats/roster.js','stats/demo.js','stats/ui.js','zadanie/','zadanie/index.html','zadanie/zadanie.js','zadanie/zadanie.css','zadanie/zstore.js','uchitel/sb.js','uchitel/agree.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k.indexOf('natija-shell-')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return; // чужие адреса не трогаем
  e.respondWith(caches.open(VERSION).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(x=>{if(x&&x.ok&&x.type==='basic')c.put(r,x.clone());return x}).catch(()=>null);
    if(hit){net.catch(()=>{});return hit}                      // из кэша сразу, свежую версию подтянем фоном
    const x=await net;if(x)return x;
    if(r.mode==='navigate'){const idx=await c.match('index.html');if(idx)return idx}
    return new Response('Нет сети и файла нет в кэше.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}))});

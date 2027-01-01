// Метки версий для кабинета при выкладке: в страницах готового сайта к своим css и js дописывается ?v=<отпечаток содержимого>.
// Зачем: GitHub Pages разрешает браузеру держать файл 10 минут; без метки новая страница могла открыться со старыми стилями.
// Запуск (pages.yml, после копирования kabinet в _site): node tools/kabinet_versiya.js _site/kabinet
const fs=require('fs'),path=require('path'),{createHash}=require('crypto');
const root=path.resolve(process.argv[2]||'');
if(!process.argv[2]||!fs.existsSync(path.join(root,'uchitel/index.html')))throw new Error('укажите папку готового сайта, например _site/kabinet');
if(root===path.resolve(__dirname,'../kabinet'))throw new Error('это исходники, метки ставятся только в готовом сайте');
let n=0;
for(const p of ['index.html','uchitel/index.html','uchenik/index.html','zadanie/index.html','tg/index.html']){
  const f=path.join(root,p),s=fs.readFileSync(f,'utf8');
  fs.writeFileSync(f,s.replace(/(<(?:script src|link rel="stylesheet" href)=")([^":?]+\.(?:js|css))"/g,(m,a,u)=>{
    const t=path.join(path.dirname(f),u);if(!fs.existsSync(t))throw new Error(p+': нет файла '+u);
    n++;return a+u+'?v='+createHash('sha256').update(fs.readFileSync(t)).digest('hex').slice(0,8)+'"'}));
}
console.log('кабинет: меток версий',n);

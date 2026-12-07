// Проверка таблиц gsync: число подтем = числу разделов (h4) урока, каждая подтема существует у упражнений этого урока.
const fs=require('fs'),vm=require('vm');let bad=0;
for(const d of fs.readdirSync('src/chapters').filter(x=>fs.existsSync('src/chapters/'+x+'/index.js')&&/gsync/.test(fs.readFileSync('src/chapters/'+x+'/index.js','utf8')))){
 const box={console,queueMicrotask(){},setTimeout(){return 0},CHAPTERS:{},CHAPTERS_ADV:{},LABS:{},localStorage:{getItem(){return null},setItem(){}},document:{querySelector(){return null},addEventListener(){}},window:{}};vm.createContext(box);
 for(const f of ['lessons.js','bank.js','classic.js','tests.js','adv.js','index.js']){const p='src/chapters/'+d+'/'+f;if(fs.existsSync(p))vm.runInContext(fs.readFileSync(p,'utf8'),box)}
 const ch=Object.values(vm.runInContext("CHAPTERS",box))[0];
 ch.lessons.forEach((l,i)=>{const hs=[...String(l.h).matchAll(/<h4>([^<]+)<\/h4>/g)].length,m=ch.gsync[i+1]||[],gs=new Set(ch.classic.filter(e=>e.l===i+1).map(e=>e.g));
  if(hs!==m.length){bad++;console.log(d,i+1,'разделов',hs,'подтем',m.length)}
  m.forEach(g=>{if(!gs.has(g)){bad++;console.log(d,i+1,'нет подтемы',g)}})});
}
console.log(bad?'gsync: ошибок '+bad:'gsync: всё согласовано');process.exit(bad?1:0);

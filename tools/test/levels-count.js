// usage: node count.js <repo> <chapter>  — counts exercises per lesson per level
const fs=require('fs'),vm=require('vm');
const [repo,id]=process.argv.slice(2);
const ctx={CHAPTERS_ADV:{},CHAPTERS:{},console};vm.createContext(ctx);
for(const f of ['lessons.js','bank.js','classic.js','adv.js']){const p=`${repo}/src/chapters/${id}/${f}`;if(!fs.existsSync(p))continue;
 let src=fs.readFileSync(p,'utf8').replace(/^const /gm,'var ');try{vm.runInContext(src,ctx,{filename:f});}catch(e){console.error(f,e.message);}}
const pick=re=>Object.keys(ctx).filter(k=>re.test(k)).flatMap(k=>Array.isArray(ctx[k])?ctx[k]:[]);
const C=pick(/^[A-Z0-9]+_CLASSIC$/).filter(x=>x&&x.n);
const A=pick(/_ADV_CLASSIC$/).filter(x=>x&&x.n);
const L=[...new Set(C.map(x=>x.l))].sort((a,b)=>a-b);
const has=(x,v)=>!x.lv||x.lv.includes(v);
let tot=[0,0,0];const rows=L.map(l=>{const c=C.filter(x=>x.l===l);const a=A.filter(x=>x.l===l);
 const r=[c.filter(x=>has(x,1)).length,c.filter(x=>has(x,2)).length,c.filter(x=>has(x,3)).length+a.length];r.forEach((v,i)=>tot[i]+=v);return `урок ${l}: ${r.join('/')}`;});
console.log(`${id}: записей ${C.length} (+adv ${A.length}); по урокам проще/обычный/углублённо:`);console.log(rows.join('; '));console.log('итого',tot.join('/'));

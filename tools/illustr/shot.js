// node shot.js <outdir> <width> <svg...> : скриншоты светлой и тёмной темы
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
(async()=>{const [out,w,...files]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch();
for(const scheme of ['light','dark']){const ctx=await b.newContext({colorScheme:scheme,viewport:{width:+w,height:+Math.round(w*0.66)}});const p=await ctx.newPage();
for(const f of files){const abs=path.resolve(f);const html=`<body style="margin:0;background:${scheme=='dark'?'#17140F':'#F6F3EC'}"><img src="file://${abs}" style="width:${w}px;display:block">`;
fs.writeFileSync('/tmp/_shot.html',html);await p.goto('file:///tmp/_shot.html');await p.waitForTimeout(150);
await p.screenshot({path:path.join(out,path.basename(path.dirname(abs))+'-'+path.basename(f,'.svg')+'-'+scheme+'-'+w+'.png'),fullPage:true});}
await ctx.close();}
await b.close();})();

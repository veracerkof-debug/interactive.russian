const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const l of ['a1-1-4','a1-1-5','a1-2-1','a1-2-2']){
 const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('file:///home/user/interactive.russian/rki/lessons/'+l+'/index.html');await p.waitForTimeout(1500);
 const t=await p.evaluate(()=>document.body.innerText.length);
 // run trainer builders repeatedly via RKI if exposed
 const r=await p.evaluate(()=>{try{const out={};out.keys=Object.keys(window.RKI||{}).slice(0,20);return out}catch(e){return String(e)}});
 console.log(l,'len',t,'errs',errs.slice(0,3),JSON.stringify(r));await p.close()}
await b.close()})();

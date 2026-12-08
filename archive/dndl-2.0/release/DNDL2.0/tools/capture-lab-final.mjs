import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
const base="F:/项目/设计规范/DNDL2-R5/shots/";
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
async function ready(){await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700)}
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/lab/index.html?d="+Date.now(),800);await ready();await p.mouse("mouseMoved",1435,8);await p.wait(250);await p.shot(base+"r5-lab-final.png");
await p.evaluate("scrollTo(0,640)");await p.wait(500);await p.shot(base+"r5-lab-table-final.png");
console.log("DESK",JSON.stringify(await p.evaluate("(function(){return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,rows:document.querySelectorAll('.run-row').length,kicker:document.querySelector('.lab-kicker')?document.querySelector('.lab-kicker').textContent:null}})()")));
await p.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/lab/index.html?m="+Date.now(),800);await ready();await p.shot(base+"r5-lab-mobile-final.png");
console.log("MOBILE",JSON.stringify(await p.evaluate("(function(){var t=document.querySelector('.d-top');var r=t.getBoundingClientRect();return {errs:(window.__errs||[]).slice(),sw:document.documentElement.scrollWidth,iw:innerWidth,top:{h:r.height,w:r.width},sync:getComputedStyle(document.querySelector('.lab-sync')).display,crumb:getComputedStyle(document.querySelector('.d-crumb')).display}})()")));
await p.evaluate("scrollTo(0,980)");await p.wait(500);await p.shot(base+"r5-lab-mobile-table.png");
process.exit(0);
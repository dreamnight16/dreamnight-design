import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/system/index.html?t="+Date.now(),1200);
await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700);
console.log(await p.evaluate("(function(){var st=document.querySelector('.sys-head .d-stats');return {stats:st.textContent.replace(/\s+/g,' ').trim(),h1:document.querySelector('.sys-head h1').scrollWidth,errs:(window.__errs||[]).slice()}})()"));
await p.shot("F:/项目/设计规范/DNDL2-R5/shots/r5-info-top.png");
process.exit(0);
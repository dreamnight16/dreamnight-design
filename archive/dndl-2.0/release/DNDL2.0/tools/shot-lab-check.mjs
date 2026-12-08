import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
await p.goto("http://127.0.0.1:4187/DNDL2-R5/site/apps/lab/index.html?t="+Date.now(),1200);
await p.evaluate("document.fonts.ready.then(function(){return true})");await p.wait(700);
await p.shot("F:/项目/设计规范/DNDL2-R5/shots/r5-lab-check.png");
console.log(await p.evaluate("(function(){var s=document.querySelector('.lab-side');return {x:s.getBoundingClientRect().x,scroll:document.documentElement.scrollLeft,text:s.firstElementChild.textContent}})()"));
process.exit(0);
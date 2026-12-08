import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
import fs from "node:fs/promises";
const p=await connectPage("DNDL2-R5");
await p.send("Network.enable");await p.send("Network.setCacheDisabled",{cacheDisabled:true});
const out={};
for (const [k,u] of [["motion","https://m3.material.io/styles/motion/overview/how-it-works"],["specs","https://m3.material.io/styles/motion/overview/specs"],["color","https://m3.material.io/styles/color/system/how-the-system-works"]]) {
  await p.goto(u,2500); await p.wait(1800);
  out[k]=await p.evaluate("document.body.innerText");
}
await fs.writeFile("F:/项目/设计规范/DNDL2-R5/research/m3-live.txt",Object.entries(out).map(function(e){return "===== "+e[0]+" =====\n"+e[1]}).join("\n\n"),"utf8");
for (const k of Object.keys(out)) { console.log("=== "+k+" ==="); console.log(out[k].slice(0,5000)); }
process.exit(0);
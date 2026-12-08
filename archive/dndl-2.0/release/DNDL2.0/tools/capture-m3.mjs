import fs from "node:fs/promises";
import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
await p.send("Network.enable"); await p.send("Network.setCacheDisabled",{cacheDisabled:true});
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:960,deviceScaleFactor:1,mobile:false});
const pages=[
 ["m3-expressive-blog","https://m3.material.io/blog/building-with-m3-expressive"],
 ["m3-shape-morph","https://m3.material.io/styles/shape/shape-morph"],
 ["m3-motion","https://m3.material.io/styles/motion/overview/how-it-works"],
 ["m3-motion-theming","https://m3.material.io/blog/m3-expressive-motion-theming"],
 ["m3-loading","https://m3.material.io/components/loading-indicator/overview"]
];
const out={};
for(const item of pages){
 const id=item[0],url=item[1];
 try{ await p.goto(url,7000); await p.wait(1500);
  const expr="(function(){const m=document.querySelector('main')||document.body;const t=m.innerText.replace(/\\n{3,}/g,'\\n\\n');return {title:document.title,url:location.href,h1:(document.querySelector('h1')||{}).innerText||'',len:t.length,text:t.slice(0,12000)}})()";
  const info=await p.evaluate(expr); out[id]=info; await p.shot("F:/项目/设计规范/DNDL2-R5/research/shots/"+id+".png"); console.log(id,info.len,info.title);
 }catch(e){out[id]={error:String(e)};console.log("ERR",id,String(e).slice(0,160));}
}
await fs.writeFile("F:/项目/设计规范/DNDL2-R5/research/m3-expressive.json",JSON.stringify(out,null,2));
process.exit(0);
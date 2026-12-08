import fs from "node:fs/promises";
import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const p=await connectPage("DNDL2-R5");
await p.send("Network.enable"); await p.send("Network.setCacheDisabled",{cacheDisabled:true});
await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:960,deviceScaleFactor:1,mobile:false});
const pages=[
 ["eras","https://design.google/library/material-design-eras"],
 ["expressive","https://design.google/library/expressive-material-design-google-research"],
 ["m3-tokens","https://m3.material.io/foundations/design-tokens/overview"],
 ["m3-shape","https://m3.material.io/styles/shape/shape-scale-tokens"],
 ["m3-expressive","https://m3.material.io/blog/material-3-expressive"],
 ["shrine","https://m2.material.io/design/material-studies/shrine.html"],
 ["rally","https://m2.material.io/design/material-studies/rally.html"],
 ["crane","https://m2.material.io/design/material-studies/crane.html"],
 ["reply","https://m2.material.io/design/material-studies/reply.html"]
];
const out={};
for(const item of pages){
  const id=item[0], url=item[1];
  try{
    await p.goto(url,6500); await p.wait(1200);
    const expr="(function(){const m=document.querySelector('main')||document.body;const t=m.innerText.replace(/\\n{3,}/g,'\\n\\n');return {title:document.title,url:location.href,h1:(document.querySelector('h1')||{}).innerText||'',len:t.length,text:t.slice(0,9000)}})()";
    const info=await p.evaluate(expr); out[id]=info;
    await p.mouse("mouseMoved",1400,12);
    await p.shot("F:/项目/设计规范/DNDL2-R5/research/shots/"+id+".png");
    console.log(id, info.title, info.len);
  }catch(e){ out[id]={error:String(e)}; console.log("ERR",id,String(e).slice(0,200)); }
}
await fs.writeFile("F:/项目/设计规范/DNDL2-R5/research/official-pages.json",JSON.stringify(out,null,2));
process.exit(0);
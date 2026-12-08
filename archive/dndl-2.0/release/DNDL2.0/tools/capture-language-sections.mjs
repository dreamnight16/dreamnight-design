import { connectPage } from "../../DNDL2-R2/tools/cdp.mjs";
const OUT = "F:/项目/设计规范/DNDL2.0/shots";
const URL = "http://127.0.0.1:4187/DNDL2.0/site/language/?v=" + Date.now();
(async()=>{
  const p = await connectPage("DNDL2");
  await p.send("Emulation.setDeviceMetricsOverride",{width:1440,height:900,deviceScaleFactor:1,mobile:false});
  await p.send("Network.enable"); await p.send("Network.setCacheDisabled",{cacheDisabled:true});
  await p.send("Page.addScriptToEvaluateOnNewDocument",{source:"window.__errs=[];addEventListener(\"error\",e=>window.__errs.push(String(e.message)));addEventListener(\"unhandledrejection\",e=>window.__errs.push(String(e.reason)));"});
  await p.goto(URL,900);
  await p.evaluate("document.fonts.ready.then(()=>true)"); await p.wait(500);
  console.log("BASE", await p.evaluate("JSON.stringify({errs:window.__errs||[],sw:document.documentElement.scrollWidth,iw:innerWidth,h:document.documentElement.scrollHeight,theme:document.body.dataset.theme||null,title:(document.querySelector(\".lg-title\")||{}).textContent||\"\"})"));
  const secs = ["chain","foundations","tokens","motion","components","expression","adopt"];
  for (const id of secs){
    await p.evaluate("(()=>{const el=document.getElementById("+JSON.stringify(id)+");if(!el)return false;scrollTo({top:el.getBoundingClientRect().top+scrollY-56,behavior:\"instant\"});return true;})()");
    await p.wait(650);
    await p.shot(OUT+"/r5-language-"+id+".png");
    console.log(id, await p.evaluate("JSON.stringify({y:Math.round(scrollY),errs:(window.__errs||[]).length})"));
  }
  await p.evaluate("scrollTo({top:0,behavior:\"instant\"})"); await p.wait(300);
  await p.evaluate("document.querySelector(\"#themeBtn\")?.click()"); await p.wait(1000);
  console.log("LIGHT", await p.evaluate("JSON.stringify({theme:document.body.dataset.theme,bg:getComputedStyle(document.body).backgroundColor,ink:getComputedStyle(document.body).color,errs:window.__errs||[],sw:document.documentElement.scrollWidth,iw:innerWidth})"));
  await p.evaluate("scrollTo({top:0,behavior:\"instant\"})"); await p.wait(400);
  await p.shot(OUT+"/r5-language-light-hero.png");
  await p.evaluate("(()=>{const el=document.getElementById(\"motion\");scrollTo({top:el.getBoundingClientRect().top+scrollY-56,behavior:\"instant\"})})()"); await p.wait(700); await p.shot(OUT+"/r5-language-light-motion.png");
  await p.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await p.goto("http://127.0.0.1:4187/DNDL2.0/site/language/?v="+Date.now(),900); await p.wait(900);
  console.log("MOBILE", await p.evaluate("JSON.stringify({errs:window.__errs||[],sw:document.documentElement.scrollWidth,iw:innerWidth,titleW:document.querySelector(\".lg-title\").getBoundingClientRect().width,titleSW:document.querySelector(\".lg-title\").scrollWidth})"));
  await p.shot(OUT+"/r5-language-mobile-hero.png");
  await p.evaluate("(()=>{const el=document.getElementById(\"motion\");scrollTo({top:el.getBoundingClientRect().top+scrollY-46,behavior:\"instant\"})})()"); await p.wait(700); await p.shot(OUT+"/r5-language-mobile-motion.png");
  console.log("MOBILE-MOTION", await p.evaluate("JSON.stringify({errs:window.__errs||[],sw:document.documentElement.scrollWidth,iw:innerWidth})"));
  process.exit(0);
})().catch(e=>{console.error("FATAL",e);process.exit(1)});
(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var svg=$("#ink"), img=$("#capture"), frame=$("#frame"), notesEl=$("#notes");
  var state={tool:"select",zoom:100,pad:48,rad:22,bg:"#F4EEDC",shadow:true,marks:[],undo:[],redo:[]};
  var BG={cream:"#F4EEDC",blue:"#4238FF",coral:"#FF5B7C",ink:"#12101F"};
  var drawing=null;
  var versions=[
    {label:"V1 / CLEAN",marks:[]},
    {label:"V2 / BOX",marks:[{id:"a1",type:"rect",x1:120,y1:470,x2:1390,y2:552}]},
    {label:"V3 / ROW + ARROW",marks:[{id:"a2",type:"rect",x1:120,y1:470,x2:1390,y2:552},{id:"a3",type:"arrow",x1:1010,y1:830,x2:760,y2:560}]},
    {label:"V4 / CURRENT",marks:[
      {id:"m1",type:"rect",x1:120,y1:470,x2:1390,y2:552},
      {id:"m2",type:"arrow",x1:1010,y1:830,x2:760,y2:560},
      {id:"m3",type:"num",x1:610,y1:510,text:"Row opens in place; the deck stays fixed."}
    ]}
  ];
  var currentVersion=3;
  function clone(a){return JSON.parse(JSON.stringify(a))}
  function pushUndo(){state.undo.push(clone(state.marks));state.redo=[];}
  function arrowHead(x1,y1,x2,y2){
    var ang=Math.atan2(y2-y1,x2-x1),s=20;
    var p1=[x2,y2],p2=[x2-s*Math.cos(ang-.45),y2-s*Math.sin(ang-.45)],p3=[x2-s*Math.cos(ang+.45),y2-s*Math.sin(ang+.45)];
    return "<polygon points=\""+[p1,p2,p3].map(function(p){return p[0].toFixed(1)+","+p[1].toFixed(1)}).join(" ")+"\" fill=\"#4238FF\" stroke=\"#12101F\" stroke-width=\"3\"/>";
  }
  function render(){
    var out="";
    state.marks.forEach(function(m){
      if(m.type==="rect"){
        var x=Math.min(m.x1,m.x2),y=Math.min(m.y1,m.y2),w=Math.abs(m.x2-m.x1),h=Math.abs(m.y2-m.y1);
        out+="<rect x=\""+x+"\" y=\""+y+"\" width=\""+w+"\" height=\""+h+"\" rx=\"10\" fill=\"none\" stroke=\"#4238FF\" stroke-width=\"5\"/><rect x=\""+x+"\" y=\""+y+"\" width=\""+w+"\" height=\""+h+"\" rx=\"10\" fill=\"#4238FF\" opacity=\".08\"/>";
      } else if(m.type==="arrow"){
        out+="<line x1=\""+m.x1+"\" y1=\""+m.y1+"\" x2=\""+m.x2+"\" y2=\""+m.y2+"\" stroke=\"#4238FF\" stroke-width=\"5\" stroke-linecap=\"round\"/>"+arrowHead(m.x1,m.y1,m.x2,m.y2);
      }
    });
    svg.innerHTML=out;
    var n=0,dom="";
    state.marks.forEach(function(m){
      if(m.type==="num"){n++;dom+="<span class=\"shot-note-badge\" style=\"left:"+(m.x1/1440*100)+"%;top:"+(m.y1/900*100)+"%\">"+n+"</span>";}
      if(m.type==="redact"){var x=Math.min(m.x1,m.x2),y=Math.min(m.y1,m.y2),w=Math.abs(m.x2-m.x1),h=Math.abs(m.y2-m.y1);dom+="<span class=\"shot-redact\" style=\"left:"+((x+w/2)/1440*100)+"%;top:"+((y+h/2)/900*100)+"%;width:"+(w/1440*100)+"%;height:"+(h/900*100)+"%\"></span>";}
    });
    notesEl.innerHTML=dom;
    $("#inkCount").textContent=state.marks.length+" MARKS";
    $("#noteCount").textContent=String(n).padStart(2,"0");
    var list=state.marks.filter(function(m){return m.type==="num"});
    $("#noteList").innerHTML=list.length?list.map(function(m,i){return "<div class=\"shot-note-item\"><i>"+(i+1)+"</i><span>"+DNDL.esc(m.text||"Note")+"</span></div>"}).join(""):"<div class=\"shot-note-item empty-note\">NO NOTES / 用 NOTE 工具点一下画布。</div>";
  }
  function pt(e){
    var r=img.getBoundingClientRect();
    return {x:Math.max(0,Math.min(1440,(e.clientX-r.left)/r.width*1440)),y:Math.max(0,Math.min(900,(e.clientY-r.top)/r.height*900))};
  }
  function preview(a){
    var old=$("#inkPreview");if(old)old.remove();
    var n=document.createElementNS("http://www.w3.org/2000/svg","g");n.id="inkPreview";
    if(a.type==="rect"||a.type==="redact"){
      var x=Math.min(a.x1,a.x2),y=Math.min(a.y1,a.y2),w=Math.abs(a.x2-a.x1),h=Math.abs(a.y2-a.y1);
      n.innerHTML="<rect x=\""+x+"\" y=\""+y+"\" width=\""+w+"\" height=\""+h+"\" rx=\"10\" fill=\"none\" stroke=\"#4238FF\" stroke-width=\"4\" stroke-dasharray=\"8 6\"/>";
    } else if(a.type==="arrow"){
      n.innerHTML="<line x1=\""+a.x1+"\" y1=\""+a.y1+"\" x2=\""+a.x2+"\" y2=\""+a.y2+"\" stroke=\"#4238FF\" stroke-width=\"4\" stroke-dasharray=\"8 6\"/>";
    }
    svg.appendChild(n);
  }
  function setTool(t){
    state.tool=t;
    $$(".shot-tool[data-tool]").forEach(function(b){var on=b.getAttribute("data-tool")===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on?"true":"false")});
    $("#toolLabel").textContent=t.toUpperCase();
    $(".shot-work").classList.toggle("drawing",t!=="select");
  }
  function bind(){
    $$(".shot-tool[data-tool]").forEach(function(b){b.addEventListener("click",function(){setTool(b.getAttribute("data-tool"))})});
    frame.addEventListener("pointerdown",function(e){
      if(state.tool==="select")return;
      if(e.target.closest(".shot-note-badge"))return;
      e.preventDefault();frame.setPointerCapture(e.pointerId);
      var p=pt(e);drawing={type:state.tool,x1:p.x,y1:p.y,x2:p.x,y2:p.y};
      preview(drawing);
    });
    frame.addEventListener("pointermove",function(e){if(!drawing)return;var p=pt(e);drawing.x2=p.x;drawing.y2=p.y;preview(drawing)});
    frame.addEventListener("pointerup",function(e){
      if(!drawing)return;var p=pt(e);drawing.x2=p.x;drawing.y2=p.y;
      var a=drawing;drawing=null;var prev=$("#inkPreview");if(prev)prev.remove();
      if(Math.abs(a.x2-a.x1)<10&&Math.abs(a.y2-a.y1)<10){return}
      pushUndo();a.id="m"+Date.now();
      if(a.type==="num"){a.text=prompt("NOTE / 标注文字","这里发生了什么？")||"Note";}
      state.marks.push(a);render();
    });
    frame.addEventListener("pointercancel",function(){drawing=null;var p=$("#inkPreview");if(p)p.remove()});
    addEventListener("keydown",function(e){
      if(e.key==="Escape"){drawing=null;var p=$("#inkPreview");if(p)p.remove();setTool("select")}
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="z"&&!e.shiftKey){e.preventDefault();undo()}
      if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==="y"||(e.shiftKey&&e.key.toLowerCase()==="z"))){e.preventDefault();redo()}
    });
    $("#undoBtn").addEventListener("click",undo);$("#redoBtn").addEventListener("click",redo);
    function undo(){if(!state.undo.length)return DNDL.toast("UNDO / 没有可撤销的操作");state.redo.push(clone(state.marks));state.marks=state.undo.pop();render()}
    function redo(){if(!state.redo.length)return DNDL.toast("REDO / 没有可重做的操作");state.undo.push(clone(state.marks));state.marks=state.redo.pop();render()}
    window.__shotUndo=undo;window.__shotRedo=redo;
    $("#pad").addEventListener("input",function(e){state.pad=+e.target.value;$("#padVal").textContent=state.pad;frame.style.setProperty("--pad",state.pad+"px")});
    $("#rad").addEventListener("input",function(e){state.rad=+e.target.value;$("#radVal").textContent=state.rad;frame.style.setProperty("--rad",state.rad+"px")});
    $("#shadow").addEventListener("click",function(){state.shadow=!state.shadow;this.classList.toggle("on",state.shadow);frame.style.setProperty("--shadow",state.shadow?"14px 14px 0 color-mix(in srgb,var(--sys-primary) 92%,transparent)":"none")});
    $$("#bgSwatches button").forEach(function(b){b.addEventListener("click",function(){state.bg=BG[b.getAttribute("data-bg")];$$("#bgSwatches button").forEach(function(x){x.classList.toggle("on",x===b)});frame.style.setProperty("--frame-bg",state.bg)})});
    $("#zoomIn").addEventListener("click",function(){state.zoom=Math.min(140,state.zoom+15);zoom()});
    $("#zoomOut").addEventListener("click",function(){state.zoom=Math.max(55,state.zoom-15);zoom()});
    function zoom(){frame.style.width="min("+state.zoom+"%,1010px)";$("#zoomLabel").textContent="ZOOM / "+state.zoom+"%"};
    $("#exportBtn").addEventListener("click",exportPNG);
    $("#copyReport").addEventListener("click",function(){
      var t="# Bugshot report / "+$("#fileName").value+"\n\n"+state.marks.map(function(m,i){return (i+1)+". "+m.type.toUpperCase()+" — "+(m.text||"mark")}).join("\n");
      DNDL.copy(t);
    });
    $("#fileName").addEventListener("change",function(){DNDL.toast("FILE / "+this.value)});
  }
  function drawRound(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
  async function exportPNG(){
    var name=$("#fileName").value.replace(/\.[^.]+$/,"")||"bugshot";
    var fmt=$("#format").value;
    var im=new Image();im.src=img.src;
    await new Promise(function(res,rej){im.onload=res;im.onerror=rej});
    var scale=2,pad=Math.round(state.pad*scale),W=im.naturalWidth*scale+pad*2,H=im.naturalHeight*scale+pad*2;
    var c=document.createElement("canvas");c.width=W;c.height=H;var g=c.getContext("2d");
    g.fillStyle=state.bg;g.fillRect(0,0,W,H);
    if(state.shadow){g.fillStyle="#4238FF";drawRound(g,pad+10*scale,pad+10*scale,im.naturalWidth*scale,im.naturalHeight*scale,state.rad*scale*.5);g.fill();}
    g.save();drawRound(g,pad,pad,im.naturalWidth*scale,im.naturalHeight*scale,state.rad*scale*.5);g.clip();g.drawImage(im,pad,pad,im.naturalWidth*scale,im.naturalHeight*scale);g.restore();
    var k=scale;
    state.marks.forEach(function(m){
      if(m.type==="rect"){g.strokeStyle="#4238FF";g.lineWidth=5*k;drawRound(g,pad+m.x1*k,pad+m.y1*k,Math.abs(m.x2-m.x1)*k,Math.abs(m.y2-m.y1)*k,10*k);g.stroke();g.fillStyle="rgba(66,56,255,.1)";g.fill()}
      if(m.type==="redact"){g.fillStyle="#12101F";g.fillRect(pad+Math.min(m.x1,m.x2)*k,pad+Math.min(m.y1,m.y2)*k,Math.abs(m.x2-m.x1)*k,Math.abs(m.y2-m.y1)*k)}
      if(m.type==="arrow"){g.strokeStyle="#4238FF";g.lineWidth=5*k;g.beginPath();g.moveTo(pad+m.x1*k,pad+m.y1*k);g.lineTo(pad+m.x2*k,pad+m.y2*k);g.stroke();
        var ang=Math.atan2(m.y2-m.y1,m.x2-m.x1),s=20;g.fillStyle="#4238FF";g.beginPath();g.moveTo(pad+m.x2*k,pad+m.y2*k);g.lineTo(pad+(m.x2-s*Math.cos(ang-.45))*k,pad+(m.y2-s*Math.sin(ang-.45))*k);g.lineTo(pad+(m.x2-s*Math.cos(ang+.45))*k,pad+(m.y2-s*Math.sin(ang+.45))*k);g.closePath();g.fill()}
    });
    var n=0;state.marks.forEach(function(m){if(m.type!=="num")return;n++;var cx=pad+m.x1*k,cy=pad+m.y1*k;g.fillStyle="#4238FF";g.strokeStyle="#12101F";g.lineWidth=2*k;g.beginPath();g.arc(cx,cy,13*k,0,Math.PI*2);g.fill();g.stroke();g.fillStyle="#F4EEDC";g.font="900 "+14*k+"px sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(String(n),cx,cy)});
    var mime=fmt.indexOf("JPG")>=0?"image/jpeg":"image/png";
    c.toBlob(function(blob){DNDL.download(name+(mime==="image/jpeg"?".jpg":".png"),blob);DNDL.toast("EXPORT / "+name+" · "+(blob.size/1048576).toFixed(1)+" MB");saveVersion()},mime,.92);
  }
  function saveVersion(){versions.push({label:"V"+(versions.length+1)+" / "+state.marks.length+" MARKS",marks:clone(state.marks)});currentVersion=versions.length-1;renderHistory()}
  function renderHistory(){
    $("#history").innerHTML=versions.map(function(v,i){return "<button class=\"hist-item"+(i===currentVersion?" on":"")+"\" data-v=\""+i+"\" aria-label=\"恢复 "+v.label+"\"><img src=\""+img.getAttribute("src")+"\" alt=\"\"><span>"+v.label+"</span></button>"}).join("");
    $$("#history .hist-item").forEach(function(b){b.addEventListener("click",function(){var v=versions[+b.getAttribute("data-v")];if(!v)return;pushUndo();state.marks=clone(v.marks);currentVersion=+b.getAttribute("data-v");render();renderHistory();DNDL.toast("HISTORY / "+v.label)})});
  }
  function init(){
    state.marks=clone(versions[3].marks);
    frame.style.setProperty("--pad",state.pad+"px");frame.style.setProperty("--rad",state.rad+"px");
    render();renderHistory();bind();setTool("select");DNDL.init();
    img.addEventListener("load",function(){svg.setAttribute("viewBox","0 0 1440 900")});
  }
  init();
})();
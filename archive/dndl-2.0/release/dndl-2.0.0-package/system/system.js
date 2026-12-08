(function(){
  "use strict";
  var SHAPES = [
    ["0px","CUT","直角 / 工具与结构"],["4px","BLOCK","块 / 卡片与面板"],["10px","CHIP","标签 / 小控件"],["18px","PLATE","板 / 内容容器"],
    ["28px","BAND","带 / 列表与播放器"],["40px","ARCH","拱 / 封面与入口"],["999px","PILL","胶囊 / 动作"],["44px 14px 44px 14px","PETAL","花瓣 / 柔软对象"],["18px 999px 18px 999px","LEAF","叶 / 标记与状态"],["999px 999px 18px 18px","ARCH-2","拱顶 / 舞台"]
  ];
  var ROLES = [
    ["PRIMARY","#4238FF","动作 / 当前"],["POP","#FF5B7C","情绪 / 强调"],["MINT","#55E3B8","成功 / 完成"],["ACID","#E4FF4F","测试 / 警示"],
    ["SAKURA","#FFB8D2","萌二 / 内容"],["LILAC","#C4B2FF","计算 / 辅助"],["INK","#12101F","文字 / 结构"],["SURFACE","#FFF8E7","面 / 阅读"]
  ];
  var TOKENS = [
    ["REFERENCE","--ref-blue: #4238FF","原料。只允许 token 层引用，组件不直接拿它。"],
    ["SYSTEM","--sys-primary: var(--ref-blue)","角色。动作、当前、焦点共享它；换主题时仍保持语义。"],
    ["COMPONENT","--comp-btn-bg: var(--sys-primary)","决策。按钮容器色跟随角色，但状态覆盖它。"],
    ["STATE","--comp-btn-bg-hover: color-mix(...)","状态。hover / pressed / disabled 各有自己的 token，不靠 opacity 一把梭。"]
  ];
  function $(s,r){return (r||document).querySelector(s)}function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function shapeHTML(s,i){return '<button class="shape-tile" type="button" data-copy="border-radius: '+s[0]+'" style="border-radius:'+s[0]+'"><span>0'+(i+1)+' / '+s[1]+'</span><b>'+s[0]+'</b></button>'}
  function roleHTML(r,i){var light=(r[0]==="SURFACE"||r[0]==="ACID"||r[0]==="SAKURA"||r[0]==="LILAC"||r[0]==="MINT");return '<button class="role'+(i===0?" on":"")+'" type="button" data-role="'+i+'" style="background:'+r[1]+';color:'+(light?"#12101F":"#F6EEDB")+'"><span>'+r[0]+'</span><b>'+r[1]+'</b></button>'}
  function render(){
    $("#shapeGrid").innerHTML=SHAPES.map(shapeHTML).join("");
    $("#roleGrid").innerHTML=ROLES.map(roleHTML).join("");
    $("#tokTable").innerHTML=TOKENS.map(function(t){return '<div class="tok-row"><span>'+t[0]+'</span><b>'+t[1]+'</b><i>'+t[2]+'</i></div>'}).join("");
    setColor(0);
  }
  function setColor(i){
    var r=ROLES[i];
    $$("#roleGrid .role").forEach(function(b,n){b.classList.toggle("on",n===i)});
    $("#roleBar").style.background=r[1];
    $("#colorCard").style.borderColor="#12101F";
    $("#colorName").textContent=r[0]+" / "+r[2];
    $("#colorHex").textContent=r[1];
    document.documentElement.style.setProperty("--sys-primary",r[1]);
    $("#liveWord").textContent=i===4?"萌":"余白";
  }
  function toast(msg){DNDL.toast(msg)}
  function motion(kind){
    var el=$("#motionRunner");el.classList.remove("run-press","run-enter","run-spring");void el.offsetWidth;
    el.classList.add("run-"+kind);
    $("#motionRead").textContent=kind==="press"?"FAST SPATIAL / 350ms · 位置反馈":kind==="enter"?"DEFAULT SPATIAL / 500ms · 内容进入":"SLOW SPATIAL / 650ms · 大对象回弹";
  }
  function space(e){
    var box=$("#spaceStage").getBoundingClientRect();
    var x=(e.clientX-box.left-box.width/2)/box.width*60, y=(e.clientY-box.top-box.height/2)/box.height*44;
    $("#spaceStage").style.setProperty("--sx",x.toFixed(2)+"px");
    $("#spaceStage").style.setProperty("--sy",y.toFixed(2)+"px");
    $("#spaceRead").textContent="X "+(x>=0?"+":"")+x.toFixed(1)+" / Y "+(y>=0?"+":"")+y.toFixed(1)+" · THREE LAYERS, ONE CAMERA";
  }
  function init(){
    render();
    var saved="dark";try{saved=localStorage.getItem("dndl-system-theme")||"dark"}catch(e){}
    document.body.setAttribute("data-theme",saved);$("#themeBtn").textContent=saved==="dark"?"LIGHT / DARK":"DARK / LIGHT";
    $("#themeBtn").addEventListener("click",function(){var next=document.body.getAttribute("data-theme")==="dark"?"light":"dark";document.body.setAttribute("data-theme",next);$("#themeBtn").textContent=next==="dark"?"LIGHT / DARK":"DARK / LIGHT";try{localStorage.setItem("dndl-system-theme",next)}catch(e){}toast("THEME / "+next.toUpperCase())});
    document.addEventListener("click",function(e){
      var copy=e.target.closest("[data-copy]");if(copy){DNDL.copy(copy.getAttribute("data-copy"));$("#shapeReadout").textContent=copy.getAttribute("data-copy").toUpperCase();return}
      var role=e.target.closest("[data-role]");if(role){setColor(Number(role.getAttribute("data-role")));toast("ROLE / "+ROLES[Number(role.getAttribute("data-role"))][0]);return}
      var mat=e.target.closest("[data-mat]");if(mat){$$(".mat-card").forEach(function(x){x.classList.toggle("on",x===mat)});$("#matReadout").textContent="MATERIAL / "+mat.getAttribute("data-mat").toUpperCase()+" · "+mat.querySelector("i").textContent.toUpperCase();toast("MATERIAL / "+mat.getAttribute("data-mat").toUpperCase());return}
      var mob=e.target.closest("[data-motion]");if(mob){motion(mob.getAttribute("data-motion"));return}
      var den=e.target.closest("[data-density]");if(den){$$("#composeTabs button").forEach(function(x){x.classList.toggle("on",x===den)});$("#composeDemo").setAttribute("data-density",den.getAttribute("data-density"));toast("COMPOSITION / "+den.getAttribute("data-density").toUpperCase())}
    });
    $("#demoBtn").addEventListener("click",function(){toast("CONFIRM / 真实点击，不是截图")});
    $("#demoSoft").addEventListener("click",function(){toast("NEXT ACTION / 原位展开")});
    $("#demoInput").addEventListener("input",function(e){$("#liveWord").textContent=(e.target.value||"余白").slice(0,2)});
    $("#demoSwitch").addEventListener("click",function(){var on=this.classList.toggle("on");this.setAttribute("aria-pressed",on?"true":"false");toast("STATE / "+(on?"ON":"OFF"))});
    $$("#demoSeg button").forEach(function(b){b.addEventListener("click",function(){$$("#demoSeg button").forEach(function(x){x.classList.toggle("on",x===b)});toast("SEGMENT / "+b.textContent)})});
    $$(".d-chipbox .d-chip").forEach(function(b){b.addEventListener("click",function(){b.classList.toggle("on");toast("FILTER / "+b.textContent.trim())})});
    $("#weightRange").addEventListener("input",function(e){var w=e.target.value;$("#weightVal").textContent=w;$("#typePreview").style.fontWeight=w;$("#typePreview").style.fontFamily=w>=800?"var(--type-jp)":"var(--type-ui)"});
    window.__spaceBound = true;
    $("#spaceStage").addEventListener("pointermove", function(e){ try { space(e) } catch (err) { window.__spaceErr = String(err) } });
    $("#spaceStage").addEventListener("mousemove", function(e){ try { space(e) } catch (err) { window.__spaceErr = String(err) } });
    $("#spaceStage").addEventListener("pointerleave",function(){this.style.setProperty("--sx","0px");this.style.setProperty("--sy","0px");$("#spaceRead").textContent="MOVE POINTER / 移动指针"})
    DNDL.init();
  }
  init();
})();
(function(){
  "use strict";
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var state={q:"",status:"all",open:null,metric:"loss"};
  var RUNS=[];
  var names=["field-latent","warm-start","baseline","wide-kernel","long-context","low-lr","dropout-0.1","mixup","ema-only","randaug","cosine-restart","frozen-backbone","augment-strong","small-batch","grad-clip","no-wd","layerwise-lr","final-probe"];
  var tags=["latent","baseline","warm","sweep","ablation","probe","repro","long"];
  var states=["done","done","done","done","done","failed","running","done","done","done","done","done","failed","done","running","done","done","done"];
  for(var i=0;i<18;i++){
    var failed=states[i]==="failed", running=states[i]==="running";
    RUNS.push({id:(24-i<10?"00":"0")+(24-i),name:names[i],tag:tags[i%tags.length],loss:(failed?0.612:running?0.241:0.184+(i%7)*0.012+(i%3)*0.004).toFixed(3),acc:(failed?61.2:running?89.6:92.4-(i%9)*1.1).toFixed(1),step:running?"09.2K":failed?"06.4K":(12.8-i*.28).toFixed(1)+"K",state:states[i],lr:"0.000"+(18+i),batch:[128,256,512][i%3],seed:7000+i,sched:["cosine","linear","one-cycle"][i%3],note:i===0?"当前主线。学习率在 60% 步数后进入余弦尾部；验证损失仍在缓慢下降。":failed?"在 6.4K 步处梯度爆炸；日志保留用于对照，不进入均值。":running?"仍在运行。曲线来自最近一次 200 步的滑动平均，不是最终结果。":"同条件复跑，用于确认真实增益不是随机种子造成的。"});
  }
  function trace(base,delta,phase,noise,rise){
    var a=[];for(var i=0;i<40;i++){var x=i/39;var v=rise?base+delta*Math.pow(x,.7):base-delta*Math.pow(x,.55);v+=Math.sin(x*10+phase)*noise+(i===39?0:Math.sin(i*2.7+phase)*noise*.4);a.push(v);}return a;
  }
  var SERIES={
    loss:[trace(.86,.66,0,.018,false),trace(.92,.58,1.4,.022,false),trace(.78,.54,2.1,.017,false)],
    acc:[trace(.31,.60,0,.012,true),trace(.28,.55,1.2,.014,true),trace(.34,.56,2.4,.011,true)],
    lr:[trace(.00048,.00044,0,0,false),trace(.0004,.00034,1.1,0,false),trace(.0003,.00028,2.2,0,false)]
  };
  function chart(){
    var s=$$("#metricSeg button").filter(function(b){return b.classList.contains("on")})[0];
    var metric=state.metric;
    var data=SERIES[metric];
    var W=760,H=260,L=44,R=18,T=18,B=28;
    var xs=function(i){return L+i/(data[0].length-1)*(W-L-R)};
    var vals=data.reduce(function(a,b){return a.concat(b)},[]);
    var lo=Math.min.apply(null,vals),hi=Math.max.apply(null,vals);
    if(metric==="lr"){lo=0;}else if(metric==="acc"){lo=.2;hi=1;}else{lo=0;hi=1;}
    var ys=function(v){return T+(1-(v-lo)/(hi-lo))*(H-T-B)};
    var grid="";
    for(var g=0;g<=4;g++){var yy=T+g/4*(H-T-B);grid+="<line x1=\""+L+"\" y1=\""+yy+"\" x2=\""+(W-R)+"\" y2=\""+yy+"\" stroke=\"rgba(18,16,31,.12)\" stroke-width=\"1\"/><text x=\""+(L-8)+"\" y=\""+(yy+3)+"\" text-anchor=\"end\" font-family=\"monospace\" font-size=\"8\" fill=\"#6B6577\">"+(metric==="lr"?(lo+(hi-lo)*(1-g/4)).toFixed(4):(lo+(hi-lo)*(1-g/4)).toFixed(2))+"</text>";}
    for(var gx=0;gx<=4;gx++){var xx=L+gx/4*(W-L-R);grid+="<line x1=\""+xx+"\" y1=\""+T+"\" x2=\""+xx+"\" y2=\""+(H-B)+"\" stroke=\"rgba(18,16,31,.06)\" stroke-width=\"1\"/><text x=\""+xx+"\" y=\""+(H-8)+"\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"8\" fill=\"#6B5777\">"+(gx*4)+"K</text>";}
    $("#grid").innerHTML=grid;
    var colors=["#4238FF","#FF5B7C","#55E3B8"];
    $("#lines").innerHTML=data.map(function(series,si){
      var d=series.map(function(v,i){return (i?"L":"M")+xs(i).toFixed(1)+" "+ys(v).toFixed(1)}).join(" ");
      var last=series[series.length-1];
      return "<path d=\""+d+"\" fill=\"none\" stroke=\""+colors[si]+"\" stroke-width=\""+(si===0?3:1.6)+"\" stroke-linecap=\"round\" opacity=\""+(si===0?1:.75)+"\"/><circle cx=\""+xs(series.length-1)+"\" cy=\""+ys(last)+"\" r=\""+(si===0?4:2.5)+"\" fill=\""+colors[si]+"\"/>";
    }).join("");
    $("#axis").innerHTML="<line x1=\""+L+"\" y1=\""+(H-B)+"\" x2=\""+(W-R)+"\" y2=\""+(H-B)+"\" stroke=\"#12101F\" stroke-width=\"1.2\"/>";
  }
  function filtered(){
    return RUNS.filter(function(r){
      if(state.status!=="all"&&r.state!==state.status)return false;
      var q=state.q.trim().toLowerCase();if(!q)return true;
      return (r.id+" "+r.name+" "+r.tag+" "+r.state).toLowerCase().indexOf(q)>=0;
    });
  }
  function rowHTML(r){
    var open=state.open===r.id;
    var color=r.state==="failed"?"var(--sys-danger)":r.state==="running"?"var(--sys-warning)":"var(--sys-success)";
    var label=r.state==="failed"?"FAIL":r.state==="running"?"RUN":"DONE";
    return "<div class=\"run-row"+(open?" is-open":"")+"\" data-id=\""+r.id+"\">"+"<button class=\"run-main\" aria-expanded=\""+open+"\">"+"<span class=\"run-no\">"+r.id+"</span>"+"<span class=\"run-name\"><b>"+DNDL.esc(r.name)+"</b><span>"+r.tag.toUpperCase()+" / "+r.batch+" / LR "+r.lr+"</span></span>"+"<span class=\"run-v\">"+r.loss+"</span>"+"<span class=\"run-v\">"+r.acc+"</span>"+"<span class=\"run-v\">"+r.step+"</span>"+"<span class=\"run-state state-"+label.toLowerCase()+"\" style=\"--state:"+color+"\"><i></i>"+label+"</span>"+"<span class=\"run-plus\">"+(open?"−":"+")+"</span>"+"</button>"+"<div class=\"run-detail\"><div><div class=\"run-detail-inner\"><div><h4>NOTE / 记录</h4><p>"+DNDL.esc(r.note)+"</p></div><div><h4>CONDITION</h4><div class=\"rd-metrics\"><div><span>SEED</span><b>"+r.seed+"</b></div><div><span>BATCH</span><b>"+r.batch+"</b></div><div><span>SCHED</span><b>"+r.sched+"</b></div><div><span>LR</span><b>"+r.lr+"</b></div></div></div><div><h4>RESULT</h4><div class=\"rd-metrics\"><div><span>VAL LOSS</span><b>"+r.loss+"</b></div><div><span>ACC</span><b>"+r.acc+"%</b></div><div><span>STEP</span><b>"+r.step+"</b></div><div><span>STATE</span><b>"+label+"</b></div></div></div></div></div></div></div>";
  }
  function render(){
    var arr=filtered();
    $("#runs").innerHTML=arr.length?arr.map(rowHTML).join(""):"<div class=\"run-foot\"><span>NO RUN MATCHES / 清空筛选后会恢复。</span><span></span><span></span></div>";
    $$(".run-main").forEach(function(b){b.addEventListener("click",function(){var id=b.parentElement.getAttribute("data-id");state.open=state.open===id?null:id;render()});b.addEventListener("keydown",function(e){if(e.key==="Escape"){state.open=null;render()}})});
    $$(".run-row").forEach(function(row){row.addEventListener("click",function(e){if(e.target.closest(".run-main"))return;state.open=state.open===row.getAttribute("data-id")?null:row.getAttribute("data-id");render()})});
    $(".run-foot span:first-child")&&($(".run-foot span:first-child").textContent=arr.length+" / 18 RUNS");
    var openRow=$(".run-row.is-open");if(openRow&&window.DNDL&&DNDL.motion){var det=openRow.querySelector(".run-detail");if(det)DNDL.motion.enter(det);}
  }
  function cmd(){
    var lr=$("#lr").value.trim(),batch=$("#batch").value,seed=$("#seed").value.trim(),sched=$("#sched").value;
    $("#cmd").textContent="run --lr "+lr+" --batch "+batch+" --seed "+seed+" --sched "+sched;
  }
  function bind(){
    $$("#metricSeg button").forEach(function(b){b.addEventListener("click",function(){state.metric=b.getAttribute("data-metric");$$("#metricSeg button").forEach(function(x){x.classList.toggle("on",x===b)});chart()})});
    function setQ(v){state.q=v;$("#runSearch").value=v;$("#tableSearch").value=v;render()}
    $("#runSearch").addEventListener("input",function(e){state.q=e.target.value;$("#tableSearch").value=e.target.value;render()});
    $("#tableSearch").addEventListener("input",function(e){state.q=e.target.value;$("#runSearch").value=e.target.value;render()});
    $$("#statusSeg button").forEach(function(b){b.addEventListener("click",function(){state.status=b.getAttribute("data-status");$$("#statusSeg button").forEach(function(x){x.classList.toggle("on",x===b)});render()})});
    ["lr","batch","seed","sched"].forEach(function(id){$("#"+id).addEventListener("input",cmd);$("#"+id).addEventListener("change",cmd)});
    $("#copyCmd").addEventListener("click",function(){DNDL.copy($("#cmd").textContent)});
    addEventListener("keydown",function(e){if(e.key==="Escape"&&state.open){state.open=null;render()}});
  }
  function init(){render();chart();cmd();bind();DNDL.init();}
  init();
})();
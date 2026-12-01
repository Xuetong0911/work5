/* ============ 传播学知识圣诞树 · 交互逻辑 ============ */
(function(){
"use strict";

/* ---------- 六个传播学理论数据 ---------- */
const THEORIES = {
  "5w":{
    index:"01 / 06",year:"1948",name:"拉斯韦尔 5W 模式",en:"Lasswell's 5W Model",color:"#7fe3d4",
    desc:"哈罗德·拉斯韦尔提出，用五个问题描述一切传播行为：谁、说什么、通过什么渠道、对谁、取得什么效果。这五个环节构成了传播学研究的基本框架。",
    points:["控制分析：谁在传播","内容分析：传播什么","媒介分析：通过何种渠道","受众分析：传给谁","效果分析：产生何种影响"],
    example:"一条新闻：记者（谁）发布政策解读（说什么），通过微信公众号（渠道）传给市民（对谁），提升了政策知晓度（效果）。"
  },
  shannon:{
    index:"02 / 06",year:"1949",name:"香农—韦弗模式",en:"Shannon–Weaver Model",color:"#9fd8ff",
    desc:"香农与韦弗提出的技术性传播模型，把传播描述为：信源 → 编码 → 信道 → 解码 → 信宿，并首次引入“噪音”概念——信息在传输中可能被干扰而失真。",
    points:["信源：产生信息","编码：把信息转成信号","信道：传输信号，可能混入噪音","解码：把信号还原为信息","信宿：接收信息的对象"],
    example:"打电话时，你说的话（信源）被转成电信号（编码），网络中出现杂音（噪音），对方听到并理解（解码与接收）。"
  },
  agenda:{
    index:"03 / 06",year:"1972",name:"议程设置理论",en:"Agenda-Setting Theory",color:"#c9b6ff",
    desc:"麦库姆斯和肖提出：大众媒介不能决定人们“怎么想”，但能决定人们“想什么”。媒介通过选择性报道抬高某些议题的显著性，从而影响公众关注的优先顺序。",
    points:["媒介议程 → 公众议程","报道频率与显著度决定议题权重","影响的是“想什么”，不是“怎么想”"],
    example:"媒体连续报道“空气污染”，公众就会把环保列入最关心的社会问题之一——问题本身没变，但关注顺序变了。"
  },
  spiral:{
    index:"04 / 06",year:"1974",name:"沉默的螺旋",en:"Spiral of Silence",color:"#ffc9d6",
    desc:"伊丽莎白·诺依曼提出：人们表达观点前会观察周围环境，若觉得自己的观点属于少数，会因害怕孤立而沉默；多数观点因此显得更强，形成“一方越来越响、另一方越来越沉默”的螺旋。",
    points:["人有“害怕孤立”的心理","对“意见气候”的感知影响表达","少数意见沉默 → 多数意见更强势"],
    example:"网络上某种观点一边倒时，持不同看法的人往往选择不发言，于是看起来支持者“越来越多”。"
  },
  uses:{
    index:"05 / 06",year:"1974",name:"使用与满足",en:"Uses and Gratifications",color:"#ffe1a8",
    desc:"卡茨等人把研究视角从“媒介对人们做了什么”转向“人们用媒介做什么”。受众是主动的，基于特定需求选择媒介，以获得认知、情感、个人整合、社会整合或压力缓解等满足。",
    points:["受众是主动的，不是被动靶子","需求驱动媒介选择","满足类型：认知 / 情感 / 逃避 / 社交"],
    example:"为了放松刷短视频（情绪释放），为了学习看公开课（认知需求）——同样是“看”，动机完全不同。"
  },
  gate:{
    index:"06 / 06",year:"1947",name:"把关人理论",en:"Gatekeeping",color:"#b8e0c2",
    desc:"库尔特·卢因提出“把关人”概念，怀特将其引入新闻传播：信息在流通中要经过层层筛选，编辑、平台算法等“把关人”决定哪些信息能进入公众视野，哪些被过滤掉。",
    points:["信息流通存在“关卡”","把关人决定信息的去留","从编辑把关到算法把关"],
    example:"编辑决定哪条新闻上头条；推荐算法决定你今天刷到哪些内容——它们都是新时代的把关人。"
  }
};

/* ---------- 雪花 ---------- */
(function makeSnow(){
  const box=document.getElementById("snow");
  const chars=["✦","✧","·","❄"];
  for(let i=0;i<46;i++){
    const s=document.createElement("span");
    s.className="flake";s.textContent=chars[i%chars.length];
    s.style.left=(Math.random()*100)+"%";
    s.style.fontSize=(8+Math.random()*11)+"px";
    s.style.animationDuration=(9+Math.random()*13)+"s";
    s.style.animationDelay=(-Math.random()*18)+"s";
    s.style.opacity=(.25+Math.random()*.45);
    box.appendChild(s);
  }
})();

/* ---------- 知识树：点选 → 高亮 → 虚线说明卡 ---------- */
const ornaments=[...document.querySelectorAll(".ornament")];
const infoEmpty=document.getElementById("infoEmpty");
const infoBody=document.getElementById("infoBody");
const linkPath=document.getElementById("linkPath");
const infoCard=document.getElementById("infoCard");
const explorer=document.getElementById("explorer");
let current=null;

function drawLink(ornEl){
  if(window.innerWidth<=900) return;
  requestAnimationFrame(()=>{
    const stage=explorer.getBoundingClientRect();
    const ball=ornEl.querySelector(".ball").getBoundingClientRect();
    const card=infoCard.getBoundingClientRect();
    const x1=ball.left+ball.width/2-stage.left;
    const y1=ball.top+ball.height/2-stage.top;
    const x2=card.left-stage.left+6;
    const y2=card.top+card.height*0.32-stage.top;
    const mx=(x1+x2)/2;
    linkPath.setAttribute("d",`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`);
    linkPath.style.opacity="1";
  });
}

function selectTheory(id){
  const t=THEORIES[id];
  if(!t) return;
  current=id;
  ornaments.forEach(o=>o.classList.toggle("active",o.dataset.id===id));
  document.getElementById("infoIndex").textContent=t.index;
  document.getElementById("infoYear").textContent=t.year;
  document.getElementById("infoDot").style.background=t.color;
  document.getElementById("infoName").textContent=t.name;
  document.getElementById("infoEn").textContent=t.en;
  document.getElementById("infoDesc").textContent=t.desc;
  document.getElementById("infoPoints").innerHTML=t.points.map(p=>`<li>${p}</li>`).join("");
  document.getElementById("infoExample").textContent=t.example;
  infoEmpty.hidden=true; infoBody.hidden=false;
  infoCard.animate(
    [{opacity:.55,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],
    {duration:380,easing:"ease-out"}
  );
  drawLink(ornaments.find(o=>o.dataset.id===id));
}

ornaments.forEach(o=>{
  o.addEventListener("click",()=>selectTheory(o.dataset.id));
  o.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();selectTheory(o.dataset.id);} });
});
window.addEventListener("resize",()=>{
  if(current) drawLink(ornaments.find(o=>o.dataset.id===current));
  else linkPath.style.opacity="0";
});

/* ---------- 5W 流程动画 ---------- */
const nodes=[...document.querySelectorAll(".flow-node")];
const arrows=[...document.querySelectorAll(".flow-arrow")];
const playBtn=document.getElementById("playFlow");
const resetBtn=document.getElementById("resetFlow");
const flowStatus=document.getElementById("flowStatus");
const flowCaption=document.getElementById("flowCaption");
const captions=[
  "① 谁（传播者）：信息的发出者，决定“说什么”和“怎么说”。",
  "② 说什么（信息）：被编码的内容，是传播的核心材料。",
  "③ 渠道（媒介）：信息通过的通道——语言、纸张、屏幕或算法。",
  "④ 对谁（受众）：信息的接收者，会依据自身经验解码。",
  "⑤ 效果（反馈）：传播产生的影响，也是下一轮传播的起点。"
];
let flowTimer=null;
function clearFlow(){ clearTimeout(flowTimer); nodes.forEach(n=>n.classList.remove("lit")); arrows.forEach(a=>a.classList.remove("lit")); }
function playFlow(){
  clearFlow(); playBtn.disabled=true; let i=0;
  function step(){
    if(i>=nodes.length){
      flowStatus.textContent="✓ 传播完成";flowCaption.textContent="传播不是单向“发射”，而是一条从传播者出发、经媒介抵达受众并产生效果的路径。";
      playBtn.disabled=false;return;
    }
    nodes[i].classList.add("lit");
    if(i>0) arrows[i-1].classList.add("lit");
    flowStatus.textContent=`正在传播 · ${i+1}/5`;
    flowCaption.textContent=captions[i];
    i++;
    flowTimer=setTimeout(step,1050);
  }
  step();
}
playBtn.addEventListener("click",playFlow);
resetBtn.addEventListener("click",()=>{clearFlow();flowStatus.textContent="准备就绪";flowCaption.textContent="传播不是单向的“发射”，而是一条从传播者出发、经媒介抵达受众并产生效果的路径。";});

/* ---------- 议程设置模拟器 ---------- */
const mediaSlider=document.getElementById("mediaSlider");
function updateLab(){
  const v=+mediaSlider.value;
  const publicV=Math.round(v*0.78+6);
  document.getElementById("mediaVal").textContent=v;
  document.getElementById("mediaNum").textContent=v;
  document.getElementById("publicNum").textContent=publicV;
  document.getElementById("mediaBar").style.width=v+"%";
  document.getElementById("publicBar").style.width=publicV+"%";
  const note=publicV>=70?"高强度报道下，该议题迅速跃升为公众最关注的话题之一——这就是“议程设置”。":
    publicV>=35?"报道越多、越显著，该议题在公众心中的位置就越靠前。":
    "报道强度较低时，议题很难进入公众视野——被“忽略”也是一种把关。";
  document.getElementById("labNote").textContent=note;
}
mediaSlider.addEventListener("input",updateLab);
updateLab();

/* ---------- 视频：Canvas 实时绘制 + MediaRecorder 录制 WebM ---------- */
const video=document.getElementById("explainVideo");
const poster=document.getElementById("videoPoster");
const genBtn=document.getElementById("genVideo");
const dlLink=document.getElementById("downloadVideo");
const videoStatus=document.getElementById("videoStatus");
const fallbackCanvas=document.getElementById("fallbackCanvas");

function drawFrame(ctx,w,h,t){
  const g=ctx.createLinearGradient(0,0,0,h);
  g.addColorStop(0,"#061a24");g.addColorStop(1,"#0d3b44");
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  // 雪花
  for(let i=0;i<70;i++){
    const x=(i*97.3+Math.sin(i)*40)%w;
    const y=((i*53.7+t*38*(1+(i%3)*.25))%(h+20))-10;
    ctx.fillStyle=`rgba(234,246,255,${.2+(i%5)*.09})`;
    ctx.fillRect(x,y,2,2);
  }
  // 树（三层三角）
  ctx.save();ctx.translate(w*.5,h*.60);
  const layers=[[0,60,110],[55,140,175],[120,220,240]];
  layers.forEach((L,k)=>{
    ctx.beginPath();ctx.moveTo(0,-L[2]);ctx.lineTo(-L[1],L[0]);ctx.lineTo(L[1],L[0]);ctx.closePath();
    const lg=ctx.createLinearGradient(0,-L[2],0,L[0]);
    lg.addColorStop(0,"#2dd4bf");lg.addColorStop(1,k===2?"#083a38":"#0f5f59");
    ctx.fillStyle=lg;ctx.fill();
    ctx.strokeStyle="rgba(127,227,212,.75)";ctx.lineWidth=2;ctx.stroke();
  });
  // 挂饰
  [[0,-190],[ -70,-100],[70,-100],[-105,40],[0,40],[105,40]].forEach((p,i)=>{
    ctx.beginPath();ctx.arc(p[0],p[1],9,0,Math.PI*2);
    ctx.fillStyle=["#7fe3d4","#9fd8ff","#c9b6ff","#ffc9d6","#ffe1a8","#b8e0c2"][i];ctx.fill();
  });
  // 星星
  ctx.beginPath();const R=18;
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?R*.45:R;const x=Math.cos(a)*r,y=Math.sin(a)*r-250; i?ctx.lineTo(x,y):ctx.moveTo(x,y);}
  ctx.closePath();ctx.fillStyle="#eaf6ff";ctx.shadowColor="#2dd4bf";ctx.shadowBlur=22;ctx.fill();ctx.shadowBlur=0;
  ctx.restore();
  // 字幕
  const subs=[
    {at:0,text:"传播学 · 5W 模式"},
    {at:1.6,text:"谁 → 说什么 → 渠道 → 对谁 → 效果"},
    {at:3.4,text:"信息在传播中会被编码、解码"},
    {at:5.0,text:"也可能混入噪音，发生失真"},
    {at:6.6,text:"用传播学，看懂每一次信息的旅程"}
  ];
  let cur=subs[0];
  subs.forEach(s=>{if(t>=s.at)cur=s;});
  ctx.textAlign="center";
  ctx.fillStyle="rgba(234,246,255,.92)";
  ctx.font=`bold ${Math.round(h*.062)}px "PingFang SC","Microsoft YaHei",sans-serif`;
  ctx.shadowColor="rgba(45,212,191,.9)";ctx.shadowBlur=18;
  ctx.fillText(cur.text,w/2,h*.13);
  ctx.shadowBlur=0;
  ctx.fillStyle="rgba(159,184,200,.75)";ctx.font=`${Math.round(h*.026)}px sans-serif`;
  ctx.fillText("Communication Tree · Vibe Coding",w/2,h-h*.06);
}

async function generateVideo(){
  genBtn.disabled=true;videoStatus.textContent="正在绘制并录制视频…";
  try{
    if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream) throw new Error("unsupported");
    const canvas=document.createElement("canvas");canvas.width=960;canvas.height=540;
    const ctx=canvas.getContext("2d");
    const stream=canvas.captureStream(30);
    const mime=MediaRecorder.isTypeSupported("video/webm;codecs=vp9")?"video/webm;codecs=vp9":"video/webm";
    const rec=new MediaRecorder(stream,{mimeType:mime});
    const chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const done=new Promise(r=>{rec.onstop=r;});
    rec.start();
    const start=performance.now();
    const DURATION=8;
    await new Promise(resolve=>{
      function frame(now){
        const t=(now-start)/1000;
        drawFrame(ctx,canvas.width,canvas.height,t);
        if(t<DURATION) requestAnimationFrame(frame); else resolve();
      }
      requestAnimationFrame(frame);
    });
    rec.stop();await done;
    const blob=new Blob(chunks,{type:"video/webm"});
    const url=URL.createObjectURL(blob);
    video.src=url;video.hidden=false;poster.hidden=true;fallbackCanvas.hidden=true;
    dlLink.href=url;dlLink.hidden=false;
    videoStatus.textContent=`✓ 视频已生成（${(blob.size/1024).toFixed(0)} KB）· 可播放或下载`;
    video.play().catch(()=>{});
  }catch(err){
    // 降级：直接显示动态 Canvas 演示
    const c=fallbackCanvas;c.width=960;c.height=540;c.hidden=false;poster.hidden=true;
    const ctx=c.getContext("2d");const start=performance.now();
    (function loop(now){drawFrame(ctx,c.width,c.height,((now-start)/1000)%8);requestAnimationFrame(loop);})(start);
    videoStatus.textContent="当前浏览器不支持视频录制，已切换为动态 Canvas 演示。";
  }finally{genBtn.disabled=false;}
}
genBtn.addEventListener("click",generateVideo);
poster.addEventListener("click",generateVideo);

/* ---------- 知识测验 ---------- */
const QUIZ=[
  {q:"拉斯韦尔 5W 模式中的“渠道”对应哪一环节？",opts:["传播者","媒介","受众","效果"],a:1,why:"渠道（In which channel）指信息传递所经由的媒介。"},
  {q:"首次把“噪音”概念引入传播模型的是？",opts:["拉斯韦尔","香农—韦弗","议程设置","把关人"],a:1,why:"香农—韦弗模型首次引入噪音，说明信息在传输中可能失真。"},
  {q:"“媒介决定人们想什么，而不是怎么想”指的是？",opts:["使用与满足","沉默的螺旋","议程设置","把关人"],a:2,why:"这是议程设置理论的核心表述。"},
  {q:"把研究视角从“媒介对人们做了什么”转向“人们用媒介做什么”的是？",opts:["使用与满足","5W 模式","香农—韦弗","沉默的螺旋"],a:0,why:"使用与满足强调受众的主动性，关注需求与满足。"}
];
let qi=0,score=0,answered=false;
const quizBody=document.getElementById("quizBody");
const quizBar=document.getElementById("quizBar");
const quizResult=document.getElementById("quizResult");
function renderQ(){
  answered=false;
  quizBar.style.width=(qi/QUIZ.length*100)+"%";
  const item=QUIZ[qi];
  quizBody.innerHTML=`<div class="q-count">QUESTION ${qi+1} / ${QUIZ.length}</div>
    <h3 class="q-title">${item.q}</h3>
    <div class="q-options">${item.opts.map((o,i)=>`<button class="q-opt" data-i="${i}">${"ABCD"[i]}. ${o}</button>`).join("")}</div>
    <div class="q-feedback" id="qFeedback"></div>`;
  quizBody.querySelectorAll(".q-opt").forEach(btn=>{
    btn.addEventListener("click",()=>{
      if(answered)return;answered=true;
      const pick=+btn.dataset.i,ok=pick===item.a;
      if(ok)score++;
      quizBody.querySelectorAll(".q-opt").forEach((b,i)=>{
        b.disabled=true;
        if(i===item.a)b.classList.add("right");
        else if(i===pick)b.classList.add("wrong");
      });
      document.getElementById("qFeedback").textContent=(ok?"✓ 答对了！":"✗ 正确答案："+"ABCD"[item.a]+"。")+item.why;
      setTimeout(()=>{
        qi++;
        if(qi<QUIZ.length) renderQ(); else showResult();
      },1700);
    });
  });
}
function showResult(){
  quizBar.style.width="100%";quizBody.hidden=true;quizResult.hidden=false;
  document.getElementById("resultTitle").textContent=score===QUIZ.length?"满分！银星被点亮了 ✦":`答对 ${score} / ${QUIZ.length} 题`;
  document.getElementById("resultText").textContent=score===QUIZ.length?"六个理论、一条传播路径，你已经能看懂 information 的旅程了。":"再回到树上点一点装饰球，然后试试看！";
}
document.getElementById("retryQuiz").addEventListener("click",()=>{
  qi=0;score=0;quizBody.hidden=false;quizResult.hidden=true;renderQ();
});
renderQ();

})();

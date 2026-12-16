(() => {
  const cn=document.documentElement.lang==="zh";
  const pipe=window.webkit?.messageHandlers?.nativeControls;
  const by=id=>document.getElementById(id);
  // Keep the original SVG until the sprite loads. Unlike a canvas, an image
  // can be decoded again after WebKit discards its backing store.
  for (const id of ["play","looks","reset"]) {
    const button=by(id), clip=document.createElement("span"), image=new Image();
    clip.className="controlArt";
    clip.setAttribute("aria-hidden","true");
    image.onload=()=>button.classList.add("artReady");
    image.onerror=()=>button.classList.remove("artReady");
    clip.append(image);
    button.prepend(clip);
    image.src=window.bundleArt?"toyimage://art/cabinet.webp":"./art/cabinet.webp";
  }
  const trigger=document.createElement("button");
  trigger.id="sleepClock";
  trigger.type="button";
  const title=cn?"睡眠定时":"Sleep timer";
  trigger.setAttribute("aria-label",title);
  trigger.innerHTML='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffdd86" stroke-width="2.3" stroke-linecap="round"><circle cx="12" cy="14" r="8"/><path d="M10 2h4m-2 0v3m6 2 2-2m-8 5v4l3 1"/></svg><span></span>';
  trigger.onclick=()=>window.openSleep?.();
  document.body.append(trigger);
  const style=document.createElement("style");
  style.textContent=`
  #sleepClock{display:none;position:fixed;top:var(--start);left:var(--left);height:44px;align-items:center;gap:7px;padding:0 14px;background:linear-gradient(#434969,#313650);border-radius:24px;color:#fff3d6;box-shadow:inset 0 1px 2px #ffffff50,0 4px 10px #15102c66;z-index:5;font-size:17px}
  body[data-mode="3"]:not(.zen) #sleepClock{display:flex}
  #box[data-page=sleep] #sheet{display:grid;gap:16px;text-align:center}
  #sleepPick,#sleepQuick{display:flex;justify-content:space-between;align-items:center;gap:6px}
  #sleepPick{padding:12px;background:var(--well);border-radius:24px}
  #sleepPick button,#sleepQuick button,#sleepCancel{background:var(--buff);color:var(--tip);min-height:44px;min-width:44px;border-radius:18px;font-size:17px;box-shadow:inset 0 1px 2px #ffffff40}
  #sleepPick button{font-size:26px}
  #sleepPick strong{font-size:34px;color:#ffdf92}
  #sleepQuick button{flex:1}
  #sleepQuick button[aria-pressed=true]{background:#ffda79;color:#563124}
  #sleepRange{width:100%;accent-color:#ffce56;height:32px;touch-action:pan-y}
  #sleepNote{font-size:15px;line-height:1.4;color:#e5dcf9}
  #sleepStart{margin:0}
  `;
  document.head.append(style);
  let end=0, interval, last=30;
  function update(){
    const left=Math.max(0,Math.ceil((end-Date.now())/1000));
    if(end&&!left){window.sleepState(0,true);return}
    const time=[Math.floor(left/3600),Math.floor(left/60)%60,left%60].map(x=>String(x).padStart(2,"0")).join(":");
    trigger.lastChild.textContent=left?time:title;
    if(by("sleepNote")){
      by("sleepNote").textContent=left?(cn?"剩余 ":"Remaining ")+time:
        (cn?"到时关闭音乐和自然声":"Music and nature sounds will stop together.");
      by("sleepCancel").hidden=!left;
    }
  }
  window.sleepState=(deadline,stop)=>{
    const previous=end;
    end=deadline;
    if(stop && previous){
      window.stopSleepMusic?.();
      if(!pipe)window.clearGardenMix?.();
    }
    if(previous===end&&!stop)return;
    clearInterval(interval);
    if(end)interval=setInterval(update,1000);
    update();
  };
  function set(minutes){
    if(pipe)pipe.postMessage({sleepMinutes:minutes,cn:+cn});
    else window.sleepState(minutes?Date.now()+minutes*60000:0,false);
  }
  window.sleepSheet=panel=>{
    by("heading").textContent=title;
    panel.sheet.innerHTML=`
      <div id="sleepPick"><button aria-label="-1">−</button><div><strong></strong> ${cn?"分钟":"min"}</div><button aria-label="+1">+</button></div>
      <input id="sleepRange" aria-label="${title}" type="range" min="10" max="320" step="1">
      <div id="sleepQuick">${[10,30,60,120,320].map(x=>"<button>"+x+"</button>").join("")}</div>
      <div id="sleepNote"></div>
      <button class="primary" id="sleepStart">${end?(cn?"重新计时":"Restart"):(cn?"开始计时":"Start timer")}</button>
      <button id="sleepCancel">${cn?"取消定时":"Cancel timer"}</button>`;
    const range=by("sleepRange"), pick=by("sleepPick"), quick=[...by("sleepQuick").children];
    function select(value){
      range.value=value;
      pick.querySelector("strong").textContent=range.value;
      quick.forEach(b=>b.setAttribute("aria-pressed",String(b.textContent===range.value)));
    }
    range.oninput=()=>select(range.value);
    pick.firstChild.onclick=()=>select(+range.value-1);
    pick.lastChild.onclick=()=>select(+range.value+1);
    quick.forEach(b=>b.onclick=()=>select(b.textContent));
    by("sleepStart").onclick=()=>{last=+range.value;set(last);panel.dialog.close()};
    by("sleepCancel").onclick=()=>{set(0);panel.dialog.close()};
    select(last);update();
  };
  update();
  if(pipe)set(-1);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden){update();if(pipe)set(-1)}},true);
})();

(() => {
  const cn=document.documentElement.lang==="zh";
  const label=cn?"旋律音量":"Melody volume", key="toy.melodyVolume";
  const tools=document.createElement("div");
  tools.id="gardenTools";
  tools.innerHTML=`
    <button id="melodyButton" type="button" aria-label="${label}" aria-expanded="false" aria-controls="melodyPanel">
      <svg width="25" height="25" viewBox="0 0 24 24" fill="#ffdd86" aria-hidden="true">
        <path d="M8 5 20 2v14a3.8 3 0 1 1-2.4-2.8V7L10.4 9v9a3.8 3 0 1 1-2.4-2.8Z"/>
        <path class="slash" d="M3 3 21 21" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    </button>
    <div id="melodyPanel" hidden>
      <label for="melodyRange">${label}</label><output for="melodyRange"></output>
      <input id="melodyRange" type="range" min="0" max="100" step="1">
    </div>`;
  tools.prepend(document.getElementById("sleepClock"));
  document.body.append(tools);
  const style=document.createElement("style");
  style.textContent=`
    #gardenTools{display:none;position:fixed;top:var(--start);left:var(--left);gap:8px;z-index:5}
    body[data-mode="3"]:not(.zen) #gardenTools{display:flex}
    #gardenTools #sleepClock{position:static}
    #melodyButton,#melodyPanel{background:linear-gradient(#434969,#313650);color:#fff3d6;box-shadow:inset 0 1px 2px #ffffff50,0 4px 10px #15102c66}
    #melodyButton{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;padding:0}
    #melodyButton[aria-expanded=true]{outline:2px solid #ffdd86}
    #melodyButton:not(.muted) .slash{display:none}
    #melodyPanel:not([hidden]){position:absolute;top:54px;left:0;width:min(250px,85vw);box-sizing:border-box;display:grid;grid-template-columns:1fr auto;padding:13px 17px 4px;border-radius:22px;font-size:17px}
    #melodyPanel output{color:#ffdd86}
    #melodyRange{grid-column:1/-1;accent-color:#ffce56;width:100%;height:44px;margin:0;touch-action:none}
  `;
  document.head.append(style);
  const button=tools.querySelector("#melodyButton"), panel=tools.querySelector("#melodyPanel");
  const range=panel.querySelector("input"), value=panel.querySelector("output");
  range.value=100;
  try { range.value=localStorage.getItem(key)??100 } catch {}
  function apply(){
    window.melodyLevel=range.valueAsNumber/100;
    value.textContent=range.value+"%";
    range.setAttribute("aria-valuetext",value.textContent);
    button.classList.toggle("muted",range.value==="0");
    window.dispatchEvent(new Event("melodychange"));
  }
  apply();
  range.oninput=()=>{apply();try{localStorage.setItem(key,range.value)}catch{}};
  function show(open){
    panel.hidden=!open;
    button.setAttribute("aria-expanded",String(open));
  }
  button.onclick=()=>show(panel.hidden);
  document.addEventListener("pointerdown",e=>{
    if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))show(false);
  },true);
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){show(false);button.focus()}});
  new MutationObserver(()=>show(false)).observe(document.body,{attributes:true,attributeFilter:["data-mode"]});
})();

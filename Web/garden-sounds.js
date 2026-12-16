(() => {
  const cn=document.documentElement.lang==="zh";
  const names=cn?["小雨","大雨","河流","雷声","白噪音"]:["Drizzle","Rain","River","Thunder","Noise"];
  const pipe=window.webkit?.messageHandlers?.nativeControls;
  const layer=document.createElement("aside");
  layer.id="gardenWeather";
  layer.setAttribute("aria-label",cn?"花园自然声":"Garden sounds");
  layer.innerHTML='<canvas></canvas><output></output>';
  const canvas=layer.querySelector("canvas"),ctx=canvas.getContext("2d");
  const css=document.createElement("style");
  css.textContent=`
  #gardenWeather{position:fixed;inset:0;z-index:3;pointer-events:none;display:none}
  body[data-mode="3"]:not(.zen) #gardenWeather{display:block}
  #gardenWeather canvas{position:absolute;inset:0;width:100%;height:100%}
  #gardenWeather button{position:absolute;left:0;top:0;pointer-events:auto;display:grid;place-items:center;background:none;border:0;width:44px;height:44px;padding:0;touch-action:manipulation;visibility:hidden}
  #gardenWeather button span{width:var(--size);aspect-ratio:1;background:url("${window.bundleArt?"toyimage://art/weather.png":"art/weather.png"}") var(--pos) 50%/500% auto no-repeat;filter:drop-shadow(0 3px 3px #10112775);transition:transform .3s,filter .3s}
  #gardenWeather button{color:#eee6fb;text-shadow:0 2px 4px #0c1229;letter-spacing:.02em}
  #gardenWeather button[aria-pressed=true] span{filter:drop-shadow(0 0 7px var(--halo));transform:translateY(-4px) scale(1.09)}
  #gardenWeather button:active span{transform:scale(.9)}
  @media(prefers-reduced-motion:no-preference){#gardenWeather button[aria-pressed=true] span{animation:weatherBob 3s ease-in-out infinite alternate}}
  @keyframes weatherBob{to{transform:translateY(-8px) scale(1.09) rotate(4deg)}}
  #gardenWeather button[aria-pressed=true]{color:#ffe597}
  #gardenWeather output{position:absolute;top:var(--start);left:40%;color:white}
  `;
  document.head.append(css);
  document.body.append(layer);
  const buttons=names.map((name,i)=>{
    const b=document.createElement("button");
    b.type="button";
    if(i!==2)b.innerHTML='<span aria-hidden="true"></span>';
    else b.style.borderRadius="50%";
    b.setAttribute("aria-label",name);
    b.style.setProperty("--pos",i*25+"%");
    b.style.setProperty("--halo",["#ffc586aa","#76d8ffbb","#68ffd2bb","#bf94ffcc","#ffd662bb"][i]);
    b.setAttribute("aria-pressed","false");
    b.onclick=()=>toggle(i);
    layer.append(b);return b;
  });
  let active=[], frame=0,inside=false;
  const players=new Map();
  function place(){
    canvas.width=innerWidth;canvas.height=innerHeight;
  }
  // Points in the rotating garden's local coordinate system, including the duck pond.
  const pins=[[-.52,-.41,.52],[.32,.56,.75],[.433,-.305,.035],[.85,.08,.48],[-.59,.58,.85]];
  let point;
  window.positionWeather=(table,camera,extent)=>{
    if(document.body.dataset.mode!=="3")return;
    const r=document.getElementById("anchor").getBoundingClientRect();
    point ||= table.position.clone();
    const positions=pins.map(pin=>{
      point.set(...pin).applyMatrix4(table.matrixWorld).project(camera);
      return {x:r.left+r.width*(1+point.x*1.38)/2,
              y:r.top+r.width*(1-1.38+(1-point.y)*extent/2)/2};
    });
    // Keep the higher charm above its neighbour when their projections cross.
    const order=[2,0,3,1,4];
    const gap=Math.min(49,r.width*.155);
    order.forEach((i,k)=>{
      const p=positions[i];
      for(let j=0;j<k;j++){
        const q=positions[order[j]],dx=p.x-q.x;
        if(Math.hypot(dx,p.y-q.y)<gap) p.y=q.y-Math.sqrt(gap*gap-dx*dx);
      }
    });
    buttons.forEach((b,i)=>{
      const {x,y}=positions[i];
      if(i===2){
        b.style.width=Math.max(52,r.width*.29)+"px";
        b.style.height=Math.max(44,r.width*.16)+"px";
      }
      b.style.transform="translate3d("+x+"px,"+y+"px,0) translate(-50%,-50%)";
      b.style.setProperty("--size",Math.min(50,r.width*(i===2?.127:.151))+"px");
      b.style.zIndex=String(Math.round(y));
      b.style.visibility="visible";
    });
  };
  function balance(){
    const gain=.32/Math.sqrt(Math.max(1,active.length));
    players.forEach(p=>p.volume=gain);
  }
  async function toggle(i){
    if(!inside)return;
    if(pipe){pipe.postMessage({gardenSound:i});return}
    const files=["rain.mp3","rain_yard.m4a","river.wav","thunder.m4a","white.wav"];
    const p=players.get(i)||new Audio("Sounds/"+files[i]);
    players.set(i,p);p.loop=true;balance();
    if(active.includes(i)){p.pause();show(active.filter(v=>v!==i));return}
    try{await p.play();if(inside)show([...active,i]);else p.pause()}catch{show(active,true)}
  }
  function show(ids,failed=false){
    active=inside?ids:[];
    buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(active.includes(i))));
    layer.querySelector("output").textContent=failed?(cn?"请重试":"Retry"):"";
    balance();cancelAnimationFrame(frame);draw(performance.now());
  }
  window.showGardenMix=show;
  window.clearGardenMix=()=>{players.forEach(p=>p.pause());show([])};
  function draw(ms){
    const w=canvas.width,h=canvas.height,t=ms/1000;
    ctx.clearRect(0,0,w,h);
    if(!inside||!active.length)return;
    const garden=document.getElementById("anchor").getBoundingClientRect();
    for(const id of active){
      const box=buttons[id].getBoundingClientRect(),bx=box.x+box.width/2,by=box.y+box.height/2;
      ctx.save();
      if(id<2){
        for(let i=0;i<(id?58:22);i++){
          const v=(i*.618+t*(id?.86:.53))%1;
          const x=bx+Math.sin(i*47)*(14+v*22)-v*9,y=by+15+v*garden.height*.29;
          ctx.globalAlpha=Math.sin(v*Math.PI)*.72;
          ctx.beginPath();ctx.ellipse(x,y,id?1.9:1.4,id?5:3,.18,0,Math.PI*2);
          ctx.fillStyle=id?"#83cfff":"#baefff";ctx.fill();
          ctx.fillStyle="white";ctx.fillRect(x-.7,y-2,1,1.6);
        }
      }else if(id===2){
        const x=bx,y=by;
        for(let j=0;j<3;j++){
          const v=(t*.48+j/3)%1;
          ctx.globalAlpha=Math.sin(v*Math.PI)*.85;
          ctx.beginPath();ctx.ellipse(x,y,4+v*garden.width*.115,2+v*garden.width*.04,-.12,0,Math.PI*2);
          ctx.strokeStyle="#aefffa";ctx.lineWidth=1.8;ctx.stroke();
        }
      }else if(id===3){
        const glow=ctx.createRadialGradient(bx,by,0,bx,by,88);
        glow.addColorStop(0,"#ffde84");glow.addColorStop(1,"transparent");
        ctx.globalAlpha=.15+.42*Math.pow(Math.sin(t*.83),8);
        ctx.fillStyle=glow;ctx.fillRect(bx-88,by-88,176,176);
      }else{
        ctx.shadowColor="#ffd575";ctx.shadowBlur=6;ctx.fillStyle="#fff4b6";
        for(let i=0;i<25;i++){
          const v=(i*.61+t*.08)%1;
          ctx.globalAlpha=Math.sin(v*Math.PI);
          ctx.beginPath();ctx.arc(bx+Math.sin(i*3.4+t*.5)*(30+v*54),by+36+v*garden.height*.53,1+i%3*.5,0,Math.PI*2);ctx.fill();
        }
      }
      ctx.restore();
    }
    if(!matchMedia("(prefers-reduced-motion: reduce)").matches)frame=requestAnimationFrame(draw);
  }
  function sync(){
    const next=document.body.dataset.mode==="3";
    if(inside===next)return;
    inside=next;
    if(next)requestAnimationFrame(place);
    else{players.forEach(p=>p.pause());pipe?.postMessage({gardenSound:-1});show([])}
  }
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:["data-mode"]});
  new ResizeObserver(place).observe(document.getElementById("anchor"));
  window.addEventListener("resize",place);
  sync();
})();

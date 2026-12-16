import{$ as ks,A as M1,B as T1,C as ys,D as Xi,E as Pe,F as pe,G as S1,H as ke,I as no,J as We,K as ie,L as C1,M as H,N as be,O as ye,P as Ri,Q as Ue,R as ao,S as A1,T as ws,U as Qa,V as Oa,W as Ui,X as Gi,Y as q1,Z as ue,_ as $e,a as _0,aa as Qo,b as P,ba as P1,c as Bi,ca as Ge,d as m1,da as jt,e as so,ea as j1,f as v1,fa as I1,g as Za,ga as oe,h as x1,i as b1,j as g1,k as Ws,l as nt,m as wo,n as y1,o as Ya,p as w1,q as _a,r as gs,s as De,t as Ne,u as io,v as B,w as k1,x as le,y as Pt,z as z1}from"./engine.js?v=bde000d98a80";function Zi(t){return t<36?t/6|0:t-30}function Hs(t){return t.toys.reduce((e,o)=>e+o.wins,0)+(t.jelly?.wins||0)+(t.lawn?.wins||0)+(t.wind?.wins||0)}var Yi=[0,1,2,4,5,3];function L1(t){let{mode:e,song:o}=t;if(t.firstLap){let l=Yi.indexOf(e);return[...Yi.slice(l+1),...Yi.slice(0,l)].filter(Boolean)}let s=[1,2,4,5,3],i=o.length>=5?[0,1,2,4,5]:o.length>=2?[0,1,2,4]:[0,1,2],n=i.indexOf(e),a=i.length,r=n<0?[0,1]:[i[(n+1)%a],i[(n+a-1)%a]];return[...new Set([...r,...s])].filter(l=>l&&l!==e)}function _i(t,e=!1){let o=Hs(t)%48,s=Math.min(3,Math.floor(t.song.length/12)),i=new Set([t.garden,Math.floor(o/12)]);if((o%12>=9||!e)&&i.add(Math.floor((o+3)%48/12)),t.song.length===48)for(let n=1;n<=3;n++)i.add((t.garden+n)%4);else e||(i.add(s),s<3&&i.add(s+1));return[...i].filter(n=>n>0&&n<4)}function F1(t,e,o=!1){let s=Hs(t)%48,i=new Set([e]);for(let n=0;n<(o?2:3);n++)i.add((s+n)%48);return[...i].filter(n=>n>=0&&n<48)}var Ms=[{name:"Sunny",n:8,angle:79,ring:.65,w:.273,l:.354,face:.445,shade:"#e58b12",mid:"#ffbd1b",light:"#ffdf46",tip:"#fff09a",cream:"#fff6db",tone:"#ffbd19"},{name:"Rosie",n:5,angle:81,ring:.586,w:.408,l:.423,face:.393,shade:"#cd3760",mid:"#ff78a1",light:"#ffabc1",tip:"#ffdee7",cream:"#fff2ce",tone:"#fa82a5"},{name:"Bubbles",n:7,angle:103,ring:.658,w:.318,l:.347,face:.456,shade:"#1969c6",mid:"#449efb",light:"#80d3ff",tip:"#cefeff",cream:"#fff8e1",tone:"#55aafa"},{name:"Clementine",n:10,angle:97,ring:.674,w:.225,l:.332,face:.502,shade:"#d53913",mid:"#ff7219",light:"#ffa93a",tip:"#ffe696",cream:"#fff1bf",tone:"#ff8838"},{name:"Lulu",n:6,angle:81,ring:.605,w:.36,l:.4,face:.42,shade:"#6832b0",mid:"#a374f6",light:"#c4a3ff",tip:"#ffe1ff",cream:"#fff4ee",tone:"#ac84f8"},{name:"Clover",n:4,angle:59,ring:.563,w:.473,l:.443,face:.385,shade:"#239743",mid:"#65cf68",light:"#9ae97c",tip:"#daffa8",cream:"#fff4bd",tone:"#71d269"}],V=Math.PI*2,ro=(t,e)=>t.angle*Math.PI/180-V*e/t.n,S=(t,e=0,o=1)=>Math.min(o,Math.max(e,t));var Q0=3.8;function D1(t,e,o,s=!1,i=8192){let{width:n,height:a,r,p:l}=t,c=r.width*1.38,f=1+Math.abs(o)/2.76,d=e*e*(s?1:1.535),h=Math.min(Math.sqrt(d/(n*a)),e/c*1.122,4090/Math.max(n,a),(i-2)/(c*Q0*f)),p=Math.round(n*h),m=Math.round(a*h),x=c*l.z*h,u=(r.left+r.width*(.5+l.x))*h,g=m-(r.top+r.width*(.5+l.y))*h;return{w:p,h:m,left:Math.round(u-.5*x),bottom:Math.round(g-(.5+Math.max(0,o)/2.76)*x),size:Math.round(x),length:Math.round(x*f)}}var V1=!!globalThis.matchMedia?.("(pointer: coarse)").matches||(globalThis.navigator?.maxTouchPoints||0)>0&&Math.min(globalThis.innerWidth,globalThis.innerHeight)<760,et=(globalThis.navigator?.deviceMemory||8)<4||V1&&(globalThis.navigator?.hardwareConcurrency||8)<=2,_=V1||(globalThis.navigator?.deviceMemory||8)<5;var It=(t,e=.66,o=8)=>_?Math.min(t,Math.max(o,Math.round(t*e))):t;var Ea=P.prize,B1=new Map;function Na(t,e,o=!1){if(!e.length)return;let s=t.getContext("2d"),i=t.width/2.76;s.save(),s.setTransform(i,0,0,i,i*1.38,o?t.height-i*1.38:i*1.38);for(let n of e){if(n.r<=.001)continue;let a=B1.get(n.id);if(a||(a=new Image,a.src=Ea[n.id],B1.set(n.id,a)),!a.complete||!a.naturalWidth)continue;let r=n.r*1.107;s.save(),s.translate(n.x,-n.y),s.rotate(-n.turn),s.scale((1-.286*(1-Math.cos(n.twist)))/Math.sqrt(n.stretch),n.stretch),s.drawImage(a,-r,-r,2*r,2*r),s.restore()}s.restore()}function gt(t,e,o=.231){let s=Math.max(.028,e),i=Math.min(o,s*.56),n=s-i,a=Math.abs(t)-n;return a<=0?t:Math.sign(t)*(n+a/Math.sqrt(1+(a/i)**2))}function at(t,e,o=1.38,s=1.38){t.set(Math.min(1.37,e?.side??1.37),Math.min(o-.013,e?.sky??o),Math.min(s-.013,e?.floor??s),o-s)}var rt=`
uniform vec4 boundaries;
float edgeLight(vec2 ndc){
  if(boundaries.x<.001)return 1.;
  vec2 p=vec2(ndc.x*1.38,ndc.y*(1.38+.5*abs(boundaries.w))+.5*boundaries.w);
  vec2 uv=abs(p)/vec2(boundaries.x,p.y>0.?boundaries.y:boundaries.z);
  vec2 f=1.-smoothstep(vec2(.732),vec2(.995),uv);
  return f.x*f.y;
}
`;function lo(t,e,o=0,s=.152){if(!e)return;let i=1.38+Math.max(0,-o),n=1.38+Math.max(0,o),a=Math.min(1.36,e.side),r=Math.min(n-.02,e.floor),l=Math.min(i-.02,e.sky);t.save(),t.setTransform(t.canvas.width/2.76,0,0,-t.canvas.width/2.76,t.canvas.width/2,t.canvas.height*i/(i+n)),t.globalCompositeOperation="destination-in";for(let c of[t.createLinearGradient(-a,0,a,0),t.createLinearGradient(0,-r,0,l)])c.addColorStop(0,"transparent"),c.addColorStop(s*.48,"#0009"),c.addColorStop(s,"black"),c.addColorStop(1-s,"black"),c.addColorStop(1-s*.48,"#0009"),c.addColorStop(1,"transparent"),t.fillStyle=c,t.fillRect(-1.4,-n-.02,2.8,i+n+.04);t.restore()}function Wa(t,e,o){if(!e)return;let s=t.getTransform(),{a:i,b:n,c:a,d:r,e:l,f:c}=s,f=t.canvas.width/2,d=f/1.38,h=l-f,p=c-f,m=0,x=0,u=0,g=0;if(o)for(let y=0;y<o.length;y+=2){let v=o[y],k=o[y+1],M=h+i*v+a*k,C=p+n*v+r*k;m=Math.max(m,-M),x=Math.max(x,M),u=Math.max(u,-C),g=Math.max(g,C)}else{let y=Math.hypot(i,a),v=Math.hypot(n,r);m=y-h,x=h+y,u=v-p,g=p+v}let b=(y,v)=>y>1?gt(y/d,Math.min(v,1.354)-.018,.139)*d/y:1,w=b(Math.max(m,x),e.side),z=Math.min(b(u,e.sky),b(g,e.floor));(w<1||z<1)&&t.setTransform(i*w,n*z,a*w,r*z,f+h*w,f+p*z)}var{sin:He,cos:ht,exp:R1,hypot:Ha}=Math,Be="#ffffff00",Ja="#301810",X1=["#ff627e","#fdf6d6","#68b4fe","#9766df","#6bd5a2","#ff7d4c","#fffbe6"],Ka=["#ffaebf","#ffd5a7","#fff8b7","#c2f8a4","#95f4ef","#99bfff","#dcacfb","#ffb6ee"];function Rt(t,e,o,s,...i){let n=t.createRadialGradient(e,o,0,0,0,s);return i.forEach((a,r)=>n.addColorStop(r/(i.length-1),a)),n}function Ve(t,e,o,s,i,n,a=0){t.fillStyle=n,t.beginPath(),t.ellipse(e,o,s,i,a,0,V),t.fill()}function me(t,e,o,s,i,n,...a){t.save(),t.translate(e,o),t.rotate(n),t.scale(s,i),Ve(t,0,0,1,1,Rt(t,0,0,1,...a)),t.restore()}function O0(t,e){let o=new Path2D,s=[.155,.29,.018,.126,.095,.36][t];for(let i=0;i<=128;i++){let n=V*i/128,a=ht(n),r=He(n),l=r>0&&(t===1||t===5)?(t===5?.28:.165)*R1(-19*a*a):0,c=a*(1+s*(t===4?r-.34*r*r:r));i%4===0&&e.push(c,r-l),i===0?o.moveTo(c,r):o.lineTo(c,r-l)}return o.closePath(),o}function E0(t,e,o,s,i,n,a){let r=He(n*Math.PI),l=He(n*11.84)*r;if(e===1){let c=He(o*7.23+1.4)*.47;for(let[f,[d,h,p]]of[[.135,.429,.136],[-.105,.624,.084],[-.246,.39,.054]].entries()){let m=S((n-f*.092)*1.24),x=He(9.42*m)*(1-m),u=d+.051*ht(f*2)*x,g=h+.145*x,b=p*(1+.176*x+.12*He(2.73*o+4.5*f));t.save(),t.rotate(c),t.translate(u,g),t.rotate(a-c),t.scale(b,b*(1-.157*r)),me(t,-.36-.43*r,0,1.39,1.35,0,"#48321086","#361c1953","#431b0900"),Ve(t,0,0,1,1,Rt(t,-.52,0,1,"#fffff8db","#fffea585","#fffef253","#fffce52f","#6e441942")),Ve(t,.39,.03,.229,.193,"#ffffffea"),Ve(t,.237,.465,.102,.102,"#ffffffdb"),me(t,-.68,0,.267,.566,0,"#fffdf8da","#fefdfa00"),t.restore()}}else if(e===2)for(let c=0;c<4;c++){let f=c+o*5,d=.52*He(f*15.7+7),h=.69*ht(f*15+.7)+.093*l,p=.041+He(f*642)*.017;me(t,d,h,p,p,0,"#46200509","#46200526","#fffbe2a3"),Ve(t,d-p*.24,h+p*.27,p*.34,p*.34,"#ffffffae")}else if(e===3)for(let c=0;c<25;c++){let f=o*37+c,d=c*2.4+o,h=.82*Math.sqrt((c+1)/25),p=h*ht(d),m=h*He(d),x=f*2.53+i*.75*ht(d)+1.14*l,u=f%6?.078:.042;t.save(),t.translate(p,m),t.rotate(x);let g=a-x,b=ht(g),w=He(g);Ve(t,-.021*b,-.02*w,.039,u*1.06,"#57200870"),Ve(t,0,0,.036,u,X1[f%X1.length]),Ve(t,.012*b,.014*w,.013,u*.656,"#fffeee69"),t.restore()}else if(e===4&&r>.01)t.save(),t.globalAlpha=.59*r,me(t,n*2.52-1.26,0,.293,2,-.49,"#fffdfa","#fffefa73",Be),t.restore();else if(e===5)for(let c=0;c<4;c++){let f=c*14.26+o,d=.49*ht(f),h=.13+.56*He(f),p=.162+.04*He(c+s*3)+.093*r*R1(-((6.28*(n-.18*c-.138))**2));t.fillStyle="#fffce6",t.beginPath(),t.moveTo(d-p,h);for(let m=1;m<=4;m++){let x=Math.PI+m*V/4;t.quadraticCurveTo(d,h,d+p*ht(x),h+p*He(x))}t.fill()}}function N0(t,e,o){let[s,i]=e.hands,n=Math.max(1,Ha(s[0]+i[0],s[1]+i[1])/.64),a=(s[0]+i[0])/n,r=(s[1]+i[1])/n,l=Ha(a,r),c=Ha(s[0]-i[0],s[1]-i[1]),f=c>l?Math.atan2(s[1]-i[1],s[0]-i[0]):Math.atan2(r,a),d=e.radius*(1+.095*e.press+.041*e.pulse+.19*e.extra);t.save(),t.translate(e.headX+.43*a,e.headY+.43*r+.028-.022*e.press),t.rotate(f),t.scale(d+.32*Math.max(l,c),d*(1-.15*l)),t.rotate(-f),Wa(t,e.room),me(t,.08,-.11,1.52,1.52,0,"#45210ba6","#45210b88","#55270666","#55270616","#55270600"),me(t,.015,-.025,1.155,1.155,0,"#462003bb","#462003ac","#45210b92","#45210b00"),Ve(t,0,0,1,1,Rt(t,-.36,.4,1.074,"#fffffa","#fffef4","#fffdf3","#fffdf1",o.cream,o.cream,"#ffe5c6","#eaa876")),Ve(t,0,0,1,1,Rt(t,0,0,1,Be,Be,Be,Be,Be,Be,"#ffb76e0c","#d8865532")),e.roomTone>0&&(t.save(),t.globalAlpha=e.roomTone,Ve(t,0,0,1,1,Rt(t,-.126,.182,1.167,"#ffeda43f","#ffe08563","#ffbd645e","#ed7738a1","#a6456b8c")),t.restore()),me(t,-.584,.588,.286,.072,.742,"#ffffffda","#fffdfa9a",Be),me(t,-.781,.332,.082,.054,1.13,"#fffffff0","#fffdfa89",Be),me(t,.582,-.638,.269,.071,.71,"#fffcef88",Be),e.press>.04&&(t.save(),t.globalAlpha=S(e.press),me(t,.35*s[2],.35*s[3],.71,.71,0,"#962b0726","#9b3d070f","#9b3d0700"),t.restore()),t.translate(.147*a/d+e.lookX,e.lookY+.147*r/d-.05),t.rotate(e.nod);for(let u of[-1,1]){let g=S(u<0?e.left:e.right),b=u*.38,w=.05-g*.02,z=.115-.093*g;t.save(),t.globalAlpha=S(.87+.13*e.smile),me(t,u*.544,-.144,.272,.155,0,"#ff785bc9","#ff8265ac","#ff816447","#ff836000"),t.restore(),u===1&&(Ve(t,.513,-.133,.019,.039,"#fff9cca4",-.289),Ve(t,.585,-.145,.019,.028,"#fff9cca4",-.671)),me(t,b+.003,w-.011,.133,z*1.42,0,"#6837176b","#68371759","#68371700"),e.adoring>.48?(t.save(),t.translate(b,w),t.scale(.115,.112),t.beginPath(),t.moveTo(0,-1),t.bezierCurveTo(-.4,-.57,-1.15,-.25,-1,.52),t.bezierCurveTo(-.92,.991,-.33,1.098,0,.601),t.bezierCurveTo(.33,1.098,.92,.991,1,.52),t.bezierCurveTo(1.15,-.25,.4,-.57,0,-1),t.fillStyle=Rt(t,-.42,.549,1,"#ffb5bf","#f65070","#be1641"),t.fill(),Ve(t,-.46,.498,.18,.148,"#fff7ffcc",.48),t.restore()):g>.69?(t.strokeStyle=Ja,t.lineWidth=.05,t.lineCap="round",t.beginPath(),t.moveTo(b-.086,w-.025),t.quadraticCurveTo(b,w+.055,b+.086,w-.025),t.stroke()):(t.save(),t.translate(b,w),t.scale(.084,z),Ve(t,0,0,1,1,Rt(t,-.3,.52,1,"#724a37","#422317","#1f100b","#3b2014")),Ve(t,-.28,.39,.232,.188,"#fffefa"),Ve(t,.35,-.42,.11,.08,"#fffdfa86"),t.restore())}let h=S(e.surprise),p=S(e.open)*(1-h),m=(.117+.019*e.smile)*(1-.997*h);t.translate(0,-.012*h),t.scale(1,1-.44*h),t.lineCap="round",t.strokeStyle=Ja,t.lineWidth=.052+.086*h**2;let x=-.161-p*.135+.109*h;t.beginPath(),t.moveTo(-m,-.05),t.bezierCurveTo(-m*.63,x,m*.63,x,m,-.027-.023*h),t.stroke(),p>.04&&(t.quadraticCurveTo(0,-.231+.202*p+.177*h,-m,-.039),t.fillStyle=Ja,t.fill(),p>.52&&(t.clip(),Ve(t,0,-.274,.133,.087,"#fc686c"))),t.restore()}var Qi=class{constructor(e){this.canvas=e,this.c=e.getContext("2d");let o=document.createElement("canvas");o.width=o.height=128;let s=o.getContext("2d"),i=s.createImageData(128,128),n=781235;for(let a=0;a<i.data.length;a+=4){n=Math.imul(n,1664525)+1013904223|0;let r=n>0?255:0;i.data[a]=i.data[a+1]=i.data[a+2]=r,i.data[a+3]=Math.abs(n)>>28}s.putImageData(i,0,0),this.grain=this.c.createPattern(o,"repeat"),this.switch(0)}switch(e){this.id=e,this.f=Ms[e],this.outline=[],this.path=O0(e,this.outline)}size(e){this.canvas.width=this.canvas.height=e}petal(e,o){let{c:s,f:i,path:n}=this,a=o.petals[e],r=o.finish,l=S(a.pop.x),c=a.kick.x,f=a.hold.x,d=ro(i,e)+a.turn-Math.PI/2,h=1+.043*f+.025*o.pulse+.019*c-.031*l,p=2.195-d-o.spin,m=ht(p),x=He(p);s.save(),s.rotate(d),s.scale(a.grow,a.grow),s.translate(a.flex.x*.5+a.hitX*.022*f,i.ring+.51*a.pull.x+.036*a.wave+.024*c+.012*o.pulse+a.hitY*.022*f),s.transform(i.w*h,0,a.flex.x*.49,i.l*h+.48*a.pull.x,0,0),Wa(s,o.room,this.outline);let u=(Math.floor(e/i.n*8)+this.id)%8,g=r===4?Ka[u]:i.mid,b=r===4?Ka[(u+1)%8]:i.light;if(s.fillStyle=Rt(s,m*.44,x*.44,1.23,b,b,g,g,r===4?g:i.shade),s.fill(n),s.clip(n),r===5&&(s.fillStyle="#ffb34d12",s.fill(n)),r===4&&(s.fillStyle="#fff9f641",s.fill(n)),s.globalAlpha=1-l,me(s,m*.37,x*.37,.69,.69,0,r===2?"#ffffffba":"#ffffff58","#ffffff1e",Be),r===2&&(s.save(),s.lineJoin="round",s.strokeStyle="#fffed46c",s.lineWidth=.28,s.stroke(n),s.strokeStyle="#fffef9a6",s.lineWidth=.11,s.stroke(n),s.restore(),me(s,-m*.52,-x*.52,.68,.5,p,"#fffce8ac",Be)),f>.01&&(s.globalAlpha=S(f)*(1-l),me(s,a.hitX,a.hitY,.53,.53,0,"#47160543","#69240000")),l>0){s.globalAlpha=l;let z=.798+.06*l;s.save(),s.translate(0,.052),s.scale(z,z);let y=r===4?Ka[(u+7)%8]:i.shade;s.fillStyle=Rt(s,-m*.55,-x*.55,1.06,b,g,y,y,g,r===4?"#fff8f4":i.tip),s.fill(n),s.fillStyle=r===5?"#7c290935":"#73300918",s.fill(n),me(s,-m*.68,-x*.68,.285,.091,p+Math.PI/2,"#ffffffab","#fffef559",Be),s.restore()}s.globalAlpha=1,o.roomTone>0&&(s.save(),s.globalAlpha=(1-.847*l)*o.roomTone,s.fillStyle=Rt(s,0,-.29,1.11,"#200d310d","#20174426","#21195b51","#24498c6a"),s.fill(n),s.globalAlpha=o.roomTone*S(.944*l+.463*f),me(s,.1,-.1,1.25,1.193,0,"#fffbe6f8","#fff2bfa1",i.tip+"62",i.tip+"01"),s.restore()),l<.818&&(s.save(),s.globalAlpha=1-l,me(s,-m*.731,-x*.728,.49,.146,p+Math.PI/2,"#fff7b361","#fff3cc1d",Be),me(s,m*.53,x*.53,.173,.113,p+.49,"#fffde7cf","#fffdde39",Be),me(s,m*.616,x*.626,.672,.452,p,"#fffdf977","#fffad343",Be),s.restore()),me(s,m*.81,x*.81,.274,.079,p+Math.PI/2,"#ffffffbd","#fffeea66",Be),me(s,.812*ht(p+.37),.812*He(p+.37),.077,.039,p+.37+Math.PI/2,"#ffffff91",Be),(r===4||r===5||r===1)&&(s.strokeStyle="#783b6723",s.lineWidth=.37,s.stroke(n),s.strokeStyle="#fffef77d",s.lineWidth=.182,s.stroke(n),me(s,-m*.716,-x*.716,.517,.098,p+Math.PI/2,"#fffcec92",Be)),E0(s,r,e,o.time,l,a.ring,p);let w=s.createLinearGradient(0,-1,0,.17);w.addColorStop(0,"#7330099a"),w.addColorStop(1,"#73300900"),s.fillStyle=w,s.fill(n),s.restore()}draw(e){this.id!==e.id&&this.switch(e.id);let{canvas:o,c:s,f:i}=this,n=o.width/2.76;s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,o.width,o.height),s.save(),s.setTransform(n,0,0,-n,o.width/2,o.height/2),s.scale(e.scale*(1+e.wide)*ht(e.tiltY),e.scale*(1-e.wide)*ht(e.tiltX-.24)),s.rotate(e.spin);for(let r=0;r<i.n;r++){let l=ro(i,r)+e.petals[r].turn,c=i.ring*e.petals[r].grow,f=c*ht(l),d=c*He(l),h=1-.71*e.fold;s.save(),s.globalAlpha=S(1-e.lift*2.5)*S(1-1.1*e.fold),e.roomTone>0&&(s.save(),s.globalAlpha*=e.roomTone*S(.16+.83*e.petals[r].pop.x),me(s,f,d,i.l*h+.263,i.w*h+.223,l,i.mid+"cb",i.mid+"a9",i.mid+"38",i.mid+"00"),s.restore()),me(s,f+.105,d-.195,i.l*h+.265,i.w*h+.24,l,"#61391956","#61391923","#6139190c","#61391900"),me(s,f+.04,d-.096,i.l*h+.066,i.w*h+.054,l,"#632f1277","#632f1272","#632f1248","#632f1200"),s.restore()}if(e.fold>.001){s.save(),s.globalAlpha=S(e.fold*1.1)/(1+e.lift*4);let r=e.radius;me(s,.065,-.151,r+.255,r+.255,0,"#61391987","#61391935","#61391906","#61391900"),me(s,.027,-.052,r+.082,r+.082,0,"#632f1298","#632f1284","#632f1253","#632f1200"),s.restore()}lo(s,e.room),s.translate(e.tiltY*.26,.24*e.lift-.23*e.tiltX),Ve(s,0,0,e.radius,e.radius,i.shade);for(let r=0;r<i.n;r++)this.petal(r,e);N0(s,e,i),e.hands.some(r=>Math.abs(r[0])+Math.abs(r[1])>.065)&&lo(s,e.room,0,.026),s.globalCompositeOperation="source-atop";let a=Math.max(120,n);s.scale(1/a,1/a),s.fillStyle=this.grain,s.fillRect(-a*1.23,-a*1.23,a*2.46,a*2.46),s.restore()}};var $a;function Oo(t,e=.004){if(!$a){let s=document.createElement("canvas");s.width=s.height=144;let i=s.getContext("2d"),n=i.createImageData(144,144),a=n.data,r=23109;for(let l=0;l<a.length;l+=4){r=Math.imul(r,1664525)+1013904223>>>0;let c=r&32768?20:255;a[l]=c,a[l+1]=c,a[l+2]=c,a[l+3]=(r>>>24)**2*.00104}i.putImageData(n,0,0),$a=s}let o=t.createPattern($a,"repeat");return o.setTransform(new DOMMatrix().scale(e)),o}var Js=["#ff991e","#f95468","#6354db","#27cfeb","#0bb8ae","#e71d57"],U1=`
uniform vec2 style;
uniform vec3 pairA,pairB;
vec3 pearls(vec2 uv,vec3 base,vec3 sugar,float layer,float opacity){
  vec2 p=uv;
  float col=floor(p.x);
  float seed=noise(vec2(col,layer));
  p.y+=seed*.61+.5*mod(col,2.);
  vec2 cell=floor(p);
  float roll=noise(cell+layer);
  float r=.176+.222*roll;
  vec2 mid=fract(p)-.5;
  mid+=vec2(.077*(noise(cell+4.)-.5),.133*(noise(cell+5.)-.5));
  vec2 q=mid/r;
  float d=length(q);
  float edge=fade(.887,1.096,d)*opacity;
  float shadow=fade(.343,1.562,length(q+vec2(-.18,.23)));
  base*=1.-opacity*.214*shadow;
  float up=sqrt(max(.0,1.-d*d));
  float fill=clamp(.488+.53*dot(vec3(q,up),vec3(-.524,.686,.523)),.0,1.);
  vec3 t=mix(sugar,vec3(1.,.927,.802),.438*roll+.176);
  vec3 ball=mix(t*vec3(.713,.52,.513),t,fill);
  ball+=vec3(.208,.193,.141)*exp(-sq((q.y+.67)*4.6));
  ball+=vec3(.561,.572,.535)*fade(.014,.256,length(q-vec2(-.31,.398)));
  ball+=.176*vec3(.743,.833,1.)*soft(.618,.973,d);
  return mix(base,ball,edge);
}

vec3 confection(vec3 color,vec3 n,vec3 ray,float fill,float h){
  vec2 amount=mix(vec2(float(style.x==2.),float(style.x==3.)),vec2(float(style.y==2.),float(style.y==3.)),fill);
  if(amount.x+amount.y<.001)return color;
  float a=clamp(n.z,.0,1.);
  float cheek=soft(.275,.606,length((ref.xz-vec2(.0,.551))*vec2(.9,2.02)));
  float wave=.017*sin(ref.x*7.41+.618*clock)+.026*cos(ref.y*4.113-.77*clock);
  float shoulder=ref.z+.04*ray.y+flow.z*.42*sin(8.*ref.x+clock*1.8)+flow.y*.519*ref.x;
  vec3 cream=vec3(1.,.951,.854);
  vec3 sugar=mix(pairA,pairB,fill);
  vec3 glaze=vec3(.084,.102,.129)*range(n,vec3(-.43,.69,.65),9.);
  if(amount.x>.001){
    vec3 soda=mix(color,sugar*.746+color*.326,.742*fade(.13,.586,h));
    soda=mix(soda,cream,.735*soft(.55,1.21,h+wave));
    vec2 v=ref.xz+vec2(.23*ref.y,.067*ref.y);
    vec2 drift=vec2(.038*sin(2.*clock+ref.y*4.),.049*sin(clock*1.146+ref.x*2.13));
    vec2 far=(v+ray.xy*.192+drift*.311)*vec2(8.7,8.4);
    soda=pearls(far,soda,tint,5.1,.55*fade(.146,.448,h)*cheek);
    vec2 near=(v+ray.xy*.068+drift*.391)*vec2(5.4,5.8)+vec2(.37,.146);
    soda=pearls(near,soda,sugar,2.3,.973*fade(.314,.441,h)*cheek);
    vec2 mist=(v+ray.xy*.043)*vec2(5.38,5.61)+vec2(.19,-.202*clock-flow.x*1.32);
    soda+=.968*foam(mist,.174)*cheek*soft(.379,.526,h)*fade(.763,1.,h);
    color=mix(color,soda+glaze,amount.x);
  }
  if(amount.y>.001){
    float y=shoulder+wave+.041*sin(3.04*ref.x-2.2*ref.y+1.94*flow.x);
    float lower=fade(.319,.363,y);
    float upper=soft(.732,.794,y);
    float milk=soft(.183,.217,y)*fade(.301,.334,y)+soft(.736,.766,y)*fade(.839,.876,y);
    vec3 fruit=sugar*vec3(.773,.726,.841)+color*.216;
    vec3 layer=mix(color,fruit,clamp(lower*.952+upper*.924,.0,1.));
    layer=mix(layer,cream*vec3(.984,.913,.919)+.107*color,clamp(milk,0.,1.));
    layer*=.782+.189*a+.116*max(.0,dot(n,key));
    layer+=vec3(.146,.134,.118)*(exp(-sq((y-.322)*74.))+exp(-sq((y-.762)*66.)));
    layer+=.092*juice*(1.-a);
    color=mix(color,layer+glaze,amount.y);
  }
  return color;
}
`;var Ks=[["#fd8422","#fff6bc","#cf004f"],["#ff6331","#fff1ad","#ff4177"],["#00f1e7","#c5eafa","#6943f0"],["#1ae7ff","#ffc440","#ff399e"],["#06d9be","#fff598","#23bf5d"],["#f81e44","#fff5d7","#ff7482"]],G1=`
uniform vec3 swirlA,swirlB,swirlC;
uniform vec3 moreA,moreB,moreC;
uniform vec4 recipe;
uniform vec4 spoon;
mat2 spin(float t){return mat2(cos(t),-sin(t),sin(t),cos(t));}
vec2 stir(vec2 p, vec2 core, float dist, float amount) {
  vec2 q=p-core;
  return core+spin(amount*exp(-dot(q,q)*dist))*q;
}

float stripe(float x,float width){return exp(-sq(x*width));}
// Wind a sheet of color through the mould. The offset, pitch and
// handedness of the pour give each fruit a different silhouette.
vec4 colorIn(vec2 uv,float style,vec3 A,vec3 B,vec3 C){
  vec2 a=uv-vec2(.003,.302);
  a.y*=1.377;
  float radius2=dot(a,a);
  float r=length(vec2(ref.x,(ref.z-.546)*1.438));
  float lobe=0.;
  float f=0.;
  if(style<.5){
    a+=vec2(.204,.015);
    a=spin(4.861*exp(-radius2*1.492)+1.6351)*a;
    lobe=a.y*.69+.146*sin(4.773*a.x-.923)+.028*cos(7.361*a.x-.691);
    f=lobe+.169*a.x;
  }else if(style<1.5){
    a+=vec2(.209,-.016);
    a=spin(-5.446*exp(-radius2*1.428)+2.144)*a;
    lobe=a.y*.69+.146*sin(4.773*a.x-.923)+.028*cos(7.361*a.x-.691);
    f=lobe+.169*a.x;
  }else if(style<2.5){
    a=spin(5.57156*exp(-radius2*1.561)+3.94237)*(a+vec2(.109,-.157));
    lobe=.824*a.y+.142*sin(5.229*a.x+.751)-.082;
    f=lobe+.171*a.x-.114;
  }else if(style<3.5){
    // The two wide arcs wrap over the shoulder and under the chin.
    vec2 b=(uv-vec2(.024,.274))*vec2(1.,1.442);
    b=spin(-4.077*exp(-dot(b,b)*1.71)+.719)*(b+vec2(.192,.199));
    f=.824*b.y+.174*cos(5.252*b.x+.719)+.197*b.x-.058;
    lobe=f;
    a=b;
  }else if(style<4.5){
    a=spin(-4.53906*exp(-radius2*1.923)-1.94942)*(a+vec2(-.177,.125));
    lobe=a.y*.78+.223*sin(4.547*a.x-.867)-.106;
    f=lobe+.15*a.x;
  }else{
    a=spin(-4.7472*exp(-radius2*1.765)+2.86378)*(a+vec2(.076,.097));
    lobe=a.y*.772+.168*sin(4.315*a.x)-.154;
    f=lobe+.15*a.x;
  }
  // Two fine seams where the milk folds into the syrup.
  float q=5.641*lobe+.974;
  float thin=sin(q);
  float vein=stripe(thin-.315,9.39);
  float seed=stripe(thin-.112,19.1);
  float milk=soft(.235,.848,thin);
  float g=cos(q);
  float sharp=soft(.054,.823,g);
  float layer=(.617*milk+.48*vein+.164*seed)*(.861+.134*sharp);
  float area=soft(.249,.597,r);
  layer*=style>4.5?1.:1.187;
  vec3 dye=mix(C,tint,soft(-.387,.063,f));
  dye=mix(dye,A,soft(.056,.461,f));
  if(abs(style-3.)<.1){
    // Keep yellow out of the cyan. Refraction bends two thin
    // filaments of syrup through a larger pink and violet fold.
    float s=f+.021*sin(16.031*f+1.179*a.y+.336);
    dye=mix(vec3(.991,.454,.138),vec3(1.,.234,.539),soft(-.746,-.481,s));
    dye=mix(dye,vec3(1.,.824,.358),soft(-.547,-.309,s));
    dye=mix(dye,vec3(1.,.213,.594),soft(-.317,-.143,s));
    dye=mix(dye,vec3(.673,.345,.98),soft(-.132,.084,s));
    dye=mix(dye,vec3(.101,.845,.996),soft(.05,.271,s));
    dye=mix(dye,vec3(.442,.999,.887),soft(.345,.485,s));
    dye=mix(dye,vec3(.445,.389,.956),soft(.471,.74,s));
    B=vec3(1.,.957,.831);
    float flowLine=sin(f*5.133+.539);
    float broad=.135*stripe(flowLine-.29,4.186)+.216*soft(.248,.837,flowLine);
    layer=.311*stripe(f+.286,41.)+.148*stripe(f-.365,49.)+.311*stripe(f+.196,25.)+broad*.416;
  }
  if(style>4.5){
    // Extra cream in the strawberry pour.
    dye=mix(C,tint,soft(-.522,.014,f));
    dye=mix(dye,A,soft(.009,.476,f));
    float u=sin(q*.827-.147);
    float white=soft(.177,.832,u);
    float th=stripe(u-.133,5.853);
    dye=mix(dye,B,(.719*white+.312*th)*area);
    layer*=.417;
  }
  dye=mix(dye,B,layer*area);
  return vec4(dye,milk);
}
// A light pocket has an occluded lower lip and a small reflection.
// Only star sugar also catches gold flecks in the nearer layer.
vec3 sugarLens(vec2 uv, float layer,float star) {
  vec2 cell=floor(uv);
  float hash=noise(cell+layer);
  vec2 w=(fract(uv)-.5)+vec2(hash-.5,noise(cell+7.)-.5)*.522;
  float size=.019+.061*noise(cell+3.);
  float dist=length(w);
  float d=dist/size;
  float spot=stripe(length(w/size+vec2(.283,-.46)),2.661);
  float ring=stripe(d-.792,4.552);
  float litT=step(.633,hash)*(.674*spot+.195*ring+.132*stripe(d,.776));
  float shadow=step(.633,hash)*stripe(length(w/size+vec2(.118,.41)),.891);
  if(star<.001)return vec3(litT,shadow,0.);
  float roll=.56*(noise(cell+1.09)-.5);
  vec2 c=abs(spin(roll)*w*vec2(1.17,1.))*(.741+.723*noise(cell+.715));
  float crossBeam=pow(c.x,.671)+pow(c.y,.671);
  float shimmer=.744+.256*sin(6.28*hash+1.567*clock+10.6*w.x+2.339*spoon.x);
  float flare=step(.685,hash)*star*(fade(.249,.296,crossBeam)*shimmer+.276*stripe(dist,6.764));
  return vec3(litT,shadow,flare);
}
vec3 sugarGlass(vec3 shade, float area,vec2 uv,vec2 deep,float blend,float h){
  vec3 sparkle=sugarLens(uv*4.599,4.,blend);
  sparkle+=sugarLens(deep*8.152,14.,0.)*.78;
  float span=area*soft(.07,.261,h);
  shade*=1.-sparkle.y*.211*span;
  shade+=vec3(.886,.957,.991)*.881*sparkle.x*span;
  shade=mix(shade,vec3(1.,.971,.731),clamp(sparkle.z*span,0.,1.));
  return shade;
}
vec2 currentUV;
float starMix;


void pour(float fill,vec3 ray,float depth){
  float amount=mix(recipe.x,recipe.y,fill);
  if(amount<.001)return;
  // Follow a short refracted ray just inside the skin. Both the
  // squeeze and the residual motion of the spoon bend the strand.
  vec2 m=vec2(ref.x*1.14,ref.z+.326*ref.y);
  vec2 shift=ray.xy*min(depth,1.445);
  m+=shift*vec2(.192,.122);
  m=stir(m,vec2(.044,.34),1.477,spoon.x);
  m=stir(m,spoon.zw,6.144,spoon.y);

  vec4 hue;
  if(recipe.x<.5||fill>.998)hue=colorIn(m,recipe.w,moreA,moreB,moreC);
  else if(recipe.y<.5||fill<.002)hue=colorIn(m,recipe.z,swirlA,swirlB,swirlC);
  else hue=mix(colorIn(m,recipe.z,swirlA,swirlB,swirlC),colorIn(m,recipe.w,moreA,moreB,moreC),fill);
  // A quiet pool of the original dye behind the eyes.
  float r=length(vec2(ref.x,(ref.z-.546)*1.385));
  float edge=mix(.237,.993,soft(.246,.582,r));

  vec3 dye=mix(tint,hue.rgb,edge);
  currentUV=m;
  starMix=mix(fade(.0,.5,abs(recipe.z-3.)),fade(.0,.5,abs(recipe.w-3.)),fill);
  float edgeLight=length(shift.xy);
  vec3 icy=mix(hue.rgb,mix(swirlA,moreA,fill),.17);
  float lobe=.35*soft(.07,.33,edgeLight);
  vec3 nectar=mix(dye,icy,lobe);
  vec3 translucent=nectar*(vec3(.526,.347,.584)+.064*hue.w);
  dark=mix(dark,translucent,amount*edge);
  lit=mix(lit,vec3(.226,.279,.354)+nectar*.73,amount*edge);
  tint=mix(tint,dye,amount);
  juice=mix(juice,.941*nectar+.097*vec3(1.),amount*edge);
}
`;var{sin:W0,cos:Oi}=Math,Z1=8;function Te(t,e,o){return o=S((o-t)/(e-t)),o*o*(3-2*o)}function Y1(t,e){let o=Te(.796,.99,Oi(t)),s=Z1*(t-.395*W0(t));return(1-o*.34)*(.881*Oi(s)-.147*Oi(2*s)+.028*Oi(3*s))}function $s(t,e,o){let s=(.081+.001*o)*Te(.32,.697,e);return e+s*Y1(t,o)}var{sin:Ei,cos:Ni,max:er,min:H0}=Math,ko=["#fffff9","#fff9dc","#ffdea2","#d2935e"],Je=["#fff8aa","#ffcc23","#fd9114","#bf5721"],Wi=["#ffac98","#ff4661","#e90836","#9d0b36"],ti=["#eeff85","#8bd739","#4ca526","#216326"],Hi=["#adffff","#35c6ff","#1097f4","#3259a9"],ei=["#865349","#422522","#251011","#260d09"];function tr(t,e){for(let o=0;o<e.length;o++)t.addColorStop(o/(e.length-1),e[o]);return t}var Y=(t,e,o,s,i,...n)=>tr(t.createLinearGradient(e,o,s,i),n),je=(t,e,o,s,...i)=>tr(t.createRadialGradient(e,o,0,e,o,s),i);function U(t,e,o,s,i,n,a=0){t.fillStyle=n,t.beginPath(),t.ellipse(e,o,er(0,s),er(0,i),a,0,V),t.fill()}function R(t,e,o,s,i,n,a=0){t.save(),t.translate(e,o),t.rotate(a),t.scale(s,i);let r=je(t,0,0,1,n,n.slice(0,7)+"00");U(t,0,0,1,1,r),t.restore()}function X(t,e,o,s=0){s?(t.lineCap=t.lineJoin="round",t.lineWidth=s,t.strokeStyle=o,e?t.stroke(e):t.stroke()):(t.fillStyle=o,e?t.fill(e):t.fill())}function J(t,e,o,...s){t.beginPath(),t.moveTo(s[0],s[1]),s.length===4?t.lineTo(s[2],s[3]):s.length===6?t.quadraticCurveTo(...s.slice(2)):t.bezierCurveTo(...s.slice(2)),X(t,null,e,o)}function Q(t,e,o,s,i,n,a=0,r=.67){if(s<=0||i<=0)return;t.save(),t.translate(e,o),t.rotate(a),t.scale(s,i);let l=-.378*Ni(a)+.438*Ei(a),c=.438*Ni(a)+.378*Ei(a),f=tr(t.createRadialGradient(l,c,.079,0,0,1.112),n);U(t,0,0,1,1,f),r>.01&&(t.globalAlpha*=S(r),t.rotate(-a),R(t,-.404,.586,.531,.27,"#fffae7a4",.427),U(t,-.464,.564,.217,.09,"#ffffedcb",.529),U(t,-.145,.731,.056,.042,"#fffdddce",.169),R(t,.82,.015,.078,.35,"#fffcca73",-.174)),t.restore()}function yt(t,e,o,s,i=[0,0,0,0],n="cream",a=0,r=0,l=0){t.save(),t.translate(e+a,o+r),t.rotate(l),t.scale(s,s);let c=n==="jelly",f=n==="bar",d=S(i[2]),h=S(i[3]);for(let u of[-1,1]){let g=S(i[u===1?1:0]),b=1-g,w=u*(f?.177:.166+.012*d),z=f?.035:.02+.013*d;s>.136&&(f&&R(t,u*.244,-.061,.183,.112,"#ff695369"),R(t,u*.245,-.047,.109,.061,c?"#ffeff397":"#fd5c4dc2"),u===1&&(U(t,.237,-.038,.008,.018,"#fff7d8bb",-.31),U(t,.267,-.043,.009,.013,"#fff7d8bb",-.71))),g>.674?J(t,"#341713",.024,w-.047,z-.013,w,z+.044,w+.047,z-.013):(R(t,w,z-.015,.056,.071,"#75200e8d"),Q(t,w,z,.039,.027+.032*b,ei,0,0),b>.22&&(U(t,w-.0128,z+.022*b,.011,.0123,"#fff"),U(t,w+.014,z-.017*b,.0053,.0052,"#fffbe6bb")))}if(f){let u=.061+.012*d,g=S((h-.025)/.485),b=g*g*(3-2*g),w=-.031+.015*b,z=-.019+.003*b,y=-.072-.014*d-.031*b-.018*h,v=-.048+.056*b,k=new Path2D;k.moveTo(-u,w),k.bezierCurveTo(-u*.969,y*1.21,u*.846,y*1.21,u,z),b>.06&&(k.bezierCurveTo(u,v,-u,v,-u,w),X(t,k,"#331319"),h>.515&&(t.save(),t.clip(k),t.globalAlpha*=S((h-.515)*3.61),U(t,-.009,-.126,.069,.038,"#ff796c"),t.restore())),X(t,k,"#321419",.024-.012*b),t.restore();return}let p=.051+.025*d,m=.056+.069*h,x=new Path2D;x.moveTo(-p,-.036),x.bezierCurveTo(-p*.68,-.032-m,p*.68,-.032-m,p,-.026),h>.106?(x.quadraticCurveTo(0,-.129+.113*h,-p,-.031),X(t,x,"#311417"),X(t,x,"#311417",.017),t.clip(x),U(t,0,-.143,.066,.048,"#ff7365")):X(t,x,"#33140d",.021),t.restore()}function oi(t,e,o,s,i=7,n="#fffdeb",a=0){for(let r=0;r<i;r++){let l=r/i*V+a,c=e+s*.591*Ni(l),f=o+s*.591*Ei(l);if(s>.051){let d=[E(n,"#ffffff",.774),n,E(n,"#edac8d",.189),E(n,"#ab5946",.581)];Q(t,c,f,s*.448,s*.31,d,l,.28)}else U(t,c,f,s*.46,s*.267,n,l)}Q(t,e,o,s*.38,s*.354,Je,0,.33)}function Ji(t,e,o,s,i,n=0){t.save(),t.translate(e,o),t.rotate(-n),t.scale(s,s);for(let a of[-1,1]){let r=a*(.844+i*.192);t.save(),t.translate(.654*a,.512),t.rotate(-r),U(t,0,.67,.428,.894,Y(t,-.37,0,.37,1,"#66b3dfbb","#ddf9ffdc","#9cdfefd9")),U(t,0,.681,.367,.844,Y(t,-.37,0,.37,1,"#9ad0edcd","#f3feffe7","#fff")),U(t,-.157,.743,.066,.462,"#fffdfdae"),t.restore(),J(t,"#613421",.046,a*.253,.637,a*.291,1.192,a*.653,1.225),Q(t,a*.649,1.207,.097,.1,ei)}for(let a of[-1,1])Q(t,a*.475,-.784,.12,.214,ei,a*.473);Q(t,0,-.352,.723,.57,ei),Q(t,0,-.269,.763,.492,Je),Q(t,0,-.152,.818,.493,ei),Q(t,0,.128,.846,.743,Je,-.032,.648),yt(t,0,.064,2.144),t.restore()}function Ts(t,e,o,s,i=0){let n=new Path2D;for(let a=0;a<=10;a++){let r=a*V/10+i,l=s*(a%2?.54:1),c=e+l*Ei(r),f=o+l*Ni(r);a?n.lineTo(c,f):n.moveTo(c,f)}return n.closePath(),n}var E=(t,e,o)=>{let s=i=>{let n=parseInt(t.slice(i,i+2),16),a=parseInt(e.slice(i,i+2),16);return er(0,H0(255,Math.round(n+(a-n)*o))).toString(16).padStart(2,"0")};return"#"+s(1)+s(3)+s(5)};var{cos:Eo,sin:No,abs:J0}=Math,$i=(t,e,o)=>X(t,new Path2D(e),o),_1,or;function Q1(t){let e=document.createElement("canvas"),o=288;e.width=e.height=o;let s=e.getContext("2d");return s.setTransform(o,0,0,o,o*.5,o*.5),t(s),e}function O1(t,e,o){or?.id!==e&&(or={id:e,art:Q1(s=>sf(s,e))}),t.save(),t.rotate(-o),t.drawImage(or.art,-.5,-.5,1,1),t.restore()}function E1(t,e,o,s){_1??(_1=Q1(K0)),t.save(),t.transform(1+.66*e,0,o*.35,.89*s,0,.007),t.drawImage(_1,-.5,-.5,1,1),t.restore()}function K0(t){let e=[["M-.32 .05C-.28 .19 .028 .337 .245 .191C.363 .112 .467 -.078 .231 -.147Q-.118 -.221 -.308 -.081Z",-.156,.206],["M-.285 -.094C-.136 -.078 .189 -.034 .219 .191C.302 .221 .43 .018 .221 -.122C.046 -.23 -.224 -.184 -.285 -.094Z",-.13,.117],["M-.378 -.017C-.396 .037 -.317 .063 -.184 .072C.014 .082 .157 .155 .168 .223C.33 .19 .344 -.041 .019 -.111Q-.318 -.159 -.378 -.017Z",-.158,.08],["M-.306 .123C-.276 .232 -.159 .248 .008 .301Q.199 .337 .203 .218C.247 .071 .056 .012 -.118 .011Q-.345 .01 -.306 .123Z",-.181,.189],["M-.207 .178Q-.2 .271 -.047 .288Q.034 .292 .046 .359Q.174 .345 .15 .252C.108 .171 -.111 .128 -.207 .178Z",-.109,.245]];for(let[s,i,n]of e)$i(t,s,je(t,i,n,.485,"#fffffc","#fffbf1","#ffeadd","#e6c0b0","#b57260"));function o(s,i,n,a,r,l,c,f){for(let[d,h,p,m,x]of[[-.012,.086,"#e5b4a278","#ae674c93","#aa624f7f"],[0,.085,"#ffefe2","#eccabb","#e8bfae"],[.013,.069,"#fffcf5","#ffe9dd","#f2d8ca"],[.024,.047,"#fffef6","#fff7ed","#ebcebc"]])J(t,Y(t,s,i,c,f,p,m,x),h,s,i+d,n,a+d,r,l+d,c,f+d)}o(-.159,-.143,.112,-.127,.448,.126,.112,.201),o(-.327,-.055,0,-.104,.373,.17,.021,.249),o(-.348,.037,-.161,-.009,.111,.092,.018,.231),o(-.238,.116,-.141,.091,-.065,.182,-.036,.219),J(t,Y(t,-.276,.037,.3,.124,"#fffdf2","#fff4ed","#f3d8cc","#fffbeb"),.021,-.302,.045,-.04,.021,.241,.122,.164,.241),R(t,.037,.205,.157,.193,"#87311782"),R(t,.041,.149,.236,.109,"#7b302890",.203)}function Wo(t,e,o,s,i,n,a=!1){let r=Math.hypot(s,i);t.save(),t.translate(e,o),t.rotate(Math.atan2(i,s)),t.scale(r,s<0?-n:n),$i(t,"M0 0Q.37 1.46 1 .08Q.659 -.667 0 0Z",Y(t,.06,.42,.781,-.369,a?"#347e15":"#164603","#3c840c",a?"#8cc73f":"#57a922","#18550c")),J(t,"#dbff9cab",.017,.03,.027,.413,.172,.984,.083);for(let l=0;l<4;l++){let c=.17+l*.147,f=No(c*Math.PI);J(t,"#dbff9d61",.01,c,.128,c+.13,.198+.376*f),J(t,"#eaffb439",.008,c,.116,c+.24,.01-.18*f)}t.restore()}function en(t,e,o,s){for(let i=0;i<o;i++){let n=i*2.4,a=s*Math.sqrt(i/o),r=Eo(n)*a,l=No(n)*a;U(t,r,l,.002+.0024*Eo(n*3.147),.0032,e)}}function $0(t){J(t,Y(t,-.122,.351,.138,.18,"#80c523","#609919","#164507"),.021,0,.09,.061,.334,.174,.345),J(t,"#faff7797",.004,-.004,.111,.059,.326,.174,.35),Wo(t,.027,.197,-.324,.111,.203,!0),$i(t,"M0 .121C-.098 .202 -.222 .063 -.148 -.077C-.106 -.189 .097 -.184 .153 -.053C.206 .088 .102 .196 0 .121Z",je(t,-.058,.106,.31,"#ff4b55","#fd2233","#f30821","#ac0017","#ff5145")),R(t,.065,-.031,.158,.14,"#fe303a7f"),R(t,.011,.127,.045,.022,"#7c0303d2"),en(t,"#ffdab74f",97,.142),J(t,"#ffffffec",.014,-.11,.051,-.101,.069,-.087,.076),U(t,-.122,.034,.005,.005,"#fffce2"),U(t,.14,.045,.004,.023,"#ffd7d488",.265)}function Ki(t,e,o,s,i){t.save(),t.translate(e,o),t.rotate(i),t.scale(s,s),U(t,0,0,1,.978,je(t,-.42,.47,1.681,"#a0b2ff","#607ce6","#434cb4","#2a2964","#8b7173")),U(t,.786,.24,.018,.156,"#ffeef673",.216),en(t,"#fbf8ff2f",133,.916),t.translate(-.167,.493),t.scale(.282,.212),R(t,0,0,1.717,1.555,"#090822d6"),t.beginPath();for(let n=0;n<12;n++){let a=n*V/12,r=n%2?.527:1;t.lineTo(r*No(a),r*Eo(a))}t.closePath(),X(t,null,"#23214e"),X(t,null,"#b3bdff59",.118),t.restore()}function ef(t,e){Wo(t,-.039,.143,e?-.294:.304,.023,.168),Wo(t,.019,.154,e?-.194:.19,.108,.104,!0),Ki(t,e?-.224:.213,-.063,.092,.38),t.translate(e?.049:-.046,-.008),t.rotate(e?.3:-.14),t.scale(.915,1),U(t,e?-.033:.03,.012,.219,.219,je(t,-.162,.127,.39,...e?["#ffe872","#ffad12","#a74c0c"]:["#f6d04c","#a0800d","#4f3513"])),U(t,0,0,.208,.207,e?"#ffd230":"#9ba314"),U(t,0,0,.196,.196,e?"#fff7ce":"#fbffbb"),U(t,0,0,.186,.186,je(t,-.079,.089,.31,...e?["#ffb329","#ff9400","#bd4816"]:["#ebff61","#bade18","#72aa15"])),en(t,"#fff1c779",370,.186);let o=e?9:22;for(let s=0;s<o;s++){let i=s*V/o+.008*No(4*s),n=Eo(i),a=No(i);if(J(t,e?"#ffeab5c9":"#eaf33577",e?.006:.004,0,0,.186*n,.186*a),!e){let r=.093+.013*Eo(18.32*s);U(t,r*n,r*a,.011,.005,"#302207",i)}}U(t,0,0,e?.017:.058,e?.022:.073,e?"#fff7be":"#feffbe"),U(t,-.05,.118,.026,.006,"#ffffffb1",.227)}function tf(t){t.rotate(.232);let e=[];for(let s=0;s<10;s++){let i=s*V/10,n=s%2?.142:.321;e.push([No(i)*n,Eo(i)*n])}let o=new Path2D;o.moveTo((e[0][0]+e[9][0])*.5,(e[0][1]+e[9][1])*.5);for(let s=0;s<10;s++){let[i,n]=e[s],[a,r]=e[(s+1)%10];o.quadraticCurveTo(i,n,.5*(i+a),.5*(n+r))}X(t,o,Y(t,0,.202,0,-.29,"#fff266","#ffb32f","#c86c1a"),.031),X(t,o,je(t,-.04,.09,.381,"#ffed44","#ffd91c","#ffbb02","#f18511")),X(t,o,Y(t,-.129,.132,.058,-.241,"#fff89e","#ffc438","#fdb422"),.01),J(t,"#fffde1ed",.008,-.079,.112,-.014,.249,.012,.199),J(t,"#fffae0d7",.01,-.212,.066,-.184,.077,-.138,.086),U(t,.199,.038,.009,.004,"#ffffed",.7),en(t,"#ffffce71",38,.169)}function of(t){$i(t,"M0 -.174C-.122 -.176 -.209 .047 -.147 .138C-.107 .218 .116 .214 .15 .144C.204 .032 .094 -.173 0 -.174Z",je(t,-.079,.119,.328,"#ff6e73","#f51329","#c60023","#cc1b35"));for(let e=0;e<38;e++){let o=Math.floor(e/7),s=(e%7-3)*.045+o%2*.012,i=o*.049-.119;J0(s)>.08+.26*(i+.119)||(U(t,s,i,.008,.013,"#a41713"),U(t,s-.002,i,.004,.009,"#fff0a1",s*1.141))}Wo(t,0,.151,-.229,.112,.106);for(let e=0;e<5;e++){let o=e*V/5;Wo(t,0,.151,.159*Eo(o),.088*No(o),.059,e%2)}U(t,-.095,.046,.02,.007,"#fffaf1db",.592)}function sf(t,e){e||$0(t),(e===1||e===4)&&ef(t,e===1),e===2&&(Wo(t,-.008,.189,-.29,.044,.178,!0),Wo(t,0,.2,.199,.113,.128),Ki(t,-.119,-.043,.138,.35),Ki(t,.132,-.04,.137,-.718),Ki(t,.005,.17,.141,.041)),e===3&&tf(t),e===5&&of(t)}var{abs:sp,sin:ip,cos:np,hypot:ap,exp:rp}=Math;var{sin:mp,cos:vp,abs:xp,min:bp,max:gp,sqrt:yp,tanh:wp,exp:kp,sign:zp,PI:Mp}=Math;var{sin:Xp,PI:Rp,abs:Up}=Math;var{abs:k6,cos:z6,sin:M6,exp:T6,max:S6,min:C6,hypot:A6,tanh:q6}=Math,sr=11,co=.687;var{sin:Re,cos:fo,PI:Ss,max:H1,min:K1,abs:tn,sqrt:$1}=Math,Cs=[["#ffb290","#ff4657","#fd2146","#a80540","#ff8a31"],["#fff3b3","#ffd24a","#ffa721","#d2570e","#fff391"],["#b9ffff","#69e9ff","#25bcfc","#1d5eb8","#83ffff"],["#ffe4fe","#dfa3fd","#ab64ed","#6b2aaf","#ffc0f3"],["#ffff9a","#b8f455","#7ece1f","#288537","#ffef38"],["#fff2db","#ffbaca","#ff7cb2","#bd276d","#ffe79d"]],si=(t,e,o)=>t+(e-t)*o,ir=(t,e)=>{let o=e*(sr-1),s=K1(sr-2,o|0);return si(t.x[s],t.x[s+1],o-s)};function af(t,e){let o=e.topZ*.933+e.topY*.36,s=e.head.x,i=S(1-s*2,.63,1.27),n=e.headTilt.x;if(R(t,e.topX+.044,o-.037,.512,.197,"#9b1d1370"),t.save(),t.translate(e.topX,o),t.rotate(-e.tilt),E1(t,s,n,i),t.restore(),e.pullingFruit>.023){let l=e.topX,c=e.fruitScreenX-l;J(t,"#ffe0b0",.089*e.pullingFruit,l,o+.122,l+.12*c,o+.216,l+c,e.fruitScreenZ),J(t,"#ffffed",.064*e.pullingFruit,l-.016,o+.126,l+.12*c-.014,o+.221,l+c,e.fruitScreenZ)}let a=e.reduced?1:S((e.time-e.reveal)*9.493)*(e.pending?S((e.pending-e.time)*10.633):1),r=S(.36*e.cherryZ+.259*e.bounce-.128*e.height.x,-.183,.176);t.save(),t.translate(e.fruitScreenX,e.fruitScreenZ-.037),t.scale(a*(1-r*.413),a*(1+r)),t.rotate(-e.fruit.turn),O1(t,e.id,e.tip.x+n+e.tilt),t.restore()}var nr=[];function rf(t){if(nr[t])return nr[t];let[e,o,s]=Ks[t],i=Cs[t][2],n=(t===3?[s,"#ff9653","#ffd25d","#ff4cad","#aa61fb","#32dbff","#6355ed"]:[s,s,i,e,o,e,s]).map(u=>u.slice(1).match(/../g).map(g=>parseInt(g,16))),a=i.slice(1).match(/../g).map(u=>parseInt(u,16)),r=196,l=document.createElement("canvas");l.width=l.height=r;let c=l.getContext("2d"),f=c.createImageData(r,r),d=f.data,h=[4.86,-5.45,5.57,-4.08,-4.54,-4.75][t],p=[1.63,2.14,3.94,.719,-1.95,2.86][t],m=[.204,.209,.109,.192,-.177,.076][t],x=[.015,-.016,-.157,.199,.125,.097][t];for(let u=0,g=0;u<r;u++){let b=((u+.5)/r-.5)*3.26;for(let w=0;w<r;w++,g+=4){let z=((w+.5)/r-.5)*3.26,y=z*z+b*b;if(y>2.46)continue;let v=p+h*Math.exp(-1.54*y),k=fo(v)*(z+m)+Re(v)*(b+x),M=fo(v)*(b+x)-Re(v)*(z+m),C=t===3?.824*M+.174*fo(5.252*k+.719)+.197*k-.058:.737*M+.151*Re(4.77*k-.92)+.175*k,T=S(t===3?3.782+C*4.328:2.76+C*3.77,0,5.999),A=T|0,q=T-A,D=q*q*(3-2*q),G=S((y-.043)*3.98),$=Math.exp(-((Re(5.7*C+.812)-.28)**2)*64)*.217;for(let W=0;W<3;W++){let ne=si(n[A][W],n[A+1][W],D);d[g+W]=si(a[W],si(ne,255,$),G)}d[g+3]=211}}return c.putImageData(f,0,0),nr[t]=l,l}function lf(t,e,o){let s=e.furl||0,i=e.milk||0;if(t.save(),t.transform(e.W*.91,0,e.topX+.46*e.rot.x,.742*e.H,e.topX*.424,.234*e.H),t.rotate(.579*s+.177*i),t.translate(.063*i,.047*Re(s)),t.drawImage(rf(o),-1.63,-1.63,3.26,3.26),o===3)for(let n=0;n<8;n++){let a=.37+n*2.41,r=.64+.117*Re(8.71*n),l=r*fo(a),c=r*Re(a);t.globalAlpha=e.reduced?.76:.72+.24*Re(e.time*1.55+n),R(t,l,c,.071,.083,"#ffffbaac"),X(t,Ts(t,l,c,.028),"#fffac9")}t.restore()}function J1(t,e,o,s,i){if(i===1){lf(t,e,s);return}let n=Js[s];if(i===2){t.save(),t.globalAlpha=.67;let a=e.reduced?0:e.time;for(let r=0;r<28;r++){let l=(r%14-6.5)*.204+.04*Re(r*3.178+a*.62),c=.076+r%2*.052+.17*(r>=14)+.03*Re(15.74*r),[f,d]=o(c,l),h=(.052+.016*Re(11.31*r))*(r>=14?.727:1);U(t,f,d,h,h*.924,je(t,f-h*.33,d+h*.42,1.27*h,"#ffffdb",n,"#932266")),U(t,f-.31*h,d+.383*h,.179*h,.16*h,"#fffef9")}for(let r=0;r<19;r++){let l=.28+.681*((11.741*r+a*.093)%1),[c,f]=o(l,1.366*Re(r*1.287)+.083*fo(a*.73+r));if(l>.342&&l<.681&&tn(c)<.51)continue;let d=.019+.008*Re(11.67*r);U(t,c,f,d,d*1.074,"#fffbe8da")}t.restore()}if(i===3)for(let[a,r]of[[.266,-1],[.759,1]]){let l=(c,f,d)=>{let h=new Path2D;for(let p=0;p<34;p++){let m=p<17?p:33-p,x=(m-8)*.199,u=a+(p<17?c:f)*r+.034*fo(5*x+c+e.rot.x),g=o(S(u),x);p?h.lineTo(...g):h.moveTo(...g)}h.closePath(),X(t,h,d)};l(.031,.41,n+"bd"),l(-.043,.036,"#fffae6e9"),l(.038,.054,"#ffe0c385")}}function cf(t,e,o){let s=Cs[e.id],i=Cs[e.next],n=S(e.melt.x),[a,r,l]=s,c=o(1,0)[1],f=e.topZ*.933,d=new Path2D;for(let v=0;v<=42;v++){let k=o(.033,2.11*(v/42-.5));v===0?d.moveTo(...k):d.lineTo(...k)}let h=Ss/2,p=v=>{let[k]=o(.16,v*h),M=o(.033,v*1.053)[1];return[k+.013*v,M+.013]};d.bezierCurveTo(...p(1),...o(.087,h),...o(.201,h));for(let v=5;v<=14;v++)d.lineTo(...o(v*.05,h));d.bezierCurveTo(...o(.9,h),...o(.953,Ss-1.15),...o(.979,Ss-1.023));for(let v=1;v<=42;v++)d.lineTo(...o(.979,Ss+2.046*(v/42-.5)));d.bezierCurveTo(...o(.953,Ss+1.15),...o(.9,-h),...o(.7,-h));for(let v=13;v>=4;v--)d.lineTo(...o(v*.05,-h));d.bezierCurveTo(...o(.087,-h),...p(-1),...o(.033,-1.055)),d.closePath(),t.save(),X(t,d,Y(t,-.33,f+.237,.014,-.349,a,r,l,l,l,r)),t.clip(d);let m=(v,k)=>X(t,v,k);if(e.style&&J1(t,e,o,e.id,e.style),n>.002){let v=new Path2D;v.moveTo(-1.67,-.95);for(let k=-29;k<=29;k++){let M=k/24,C=(n*1.56-.363)*e.H-.131*$1(H1(0,1-M*M))+.082*Re(M*7+e.time*4.8)*e.ring.x+e.roll.x*M;v.lineTo(M*e.W+e.topX*n,C)}v.lineTo(1.65,-.95),v.closePath(),X(t,v,"#ffffdc57",.079),X(t,v,Y(t,0,-.341,0,f*n,i[4],i[2],i[2],i[1])),e.nextStyle&&(t.save(),t.clip(v),J1(t,e,o,e.next,e.nextStyle),t.restore())}e.roomTone>.001&&(t.save(),t.globalAlpha=e.roomTone,X(t,d,Y(t,0,f*1.09,0,-.362,"#7cc1ff47","#32267642","#16145846","#f7f5ab68")),n>.002&&R(t,0,(n*1.54-.376)*e.H-.079,1.25,.131,"#fffce669"),t.restore());for(let v=-2;v<=2;v++){let M=v*1.081,C=S(M+e.rot.x*.57,-2.14,2.14);if(tn(C)>2.114)continue;let T=H1(-1.597,C-1.081*.5),A=K1(1.597,C+1.081*.5),q=new Path2D;q.moveTo(...o(0,T));for(let ae=1;ae<=14;ae++)q.lineTo(...o(ae/14,T));let D=o(1,C);q.quadraticCurveTo(D[0],D[1]+.16,...o(1,A));for(let ae=13;ae>=0;ae--)q.lineTo(...o(ae/14,A));let G=o(0,C);q.lineTo(G[0],G[1]-.27),q.closePath();let[$,W]=o(.473,T),[ne,ge]=o(.473,A);m(q,Y(t,$,W,ne,ge,"#52122735","#73151311","#fff0c718","#ffffe012","#fff4ef04","#86152633"));let we=new Path2D;we.moveTo(...o(.232,T));for(let ae=3;ae<=10;ae++)we.lineTo(...o(ae/11,T));X(t,we,"#a326300f",.025)}let x=new Path2D;for(let v=0;v<=82;v++){let k=o(.972,v/82*V);v?x.lineTo(...k):x.moveTo(...k)}x.closePath();let u=n>.829?i:s;!e.style&&n<.68&&m(x,Y(t,e.topX-.239,c+.464,e.topX+.137,c-.047,u[0]+"e3",u[1]+"bb",u[2]+"15")),R(t,e.topX-.358,f+.062,.475,.249,"#fff7ea49"),X(t,x,"#fff5d411",.038),U(t,e.topX-.419,f+.029,.217,.041,"#fffcd9d6",.388),R(t,e.topX-.24,f+.019,.49,.16,"#fff8d364"),X(t,d,"#8b473017",.019),X(t,d,Y(t,-.63,.836,.653,-.156,"#fffee388","#fffee807","#49132624"),.117),m(d,Y(t,-.864,.639,.757,.314,"#fffbc782","#fffeec29","#fffefe01","#feeeeb09","#672f6220")),t.globalAlpha=.255,m(d,Oo(t,.0042)),t.globalAlpha=1;for(let[v,k]of[[-.551,1],[-1.103,.617],[.563,.458],[1.277,.484]]){let M=v+e.rot.x*.8,[C,T]=o(.863,M),[A,q]=o(.523,M-.009),[D,G]=o(.693,M),$=Math.atan2(A-C,T-q),W=Math.min(.161,Math.hypot(A-C,q-T)*.31);t.globalAlpha=k,R(t,C,T,.203,.172,"#fff6e3b2",$),U(t,C,T,.044,.026,"#ffffffc5",$+.337),U(t,C+.061,T-.018,.013,.023,"#ffffffdf",$+.753),R(t,D,G,.076,W*1.8,"#fff5ee93",$),R(t,D,G,.032,W*1.29,"#ffffffd1",$),U(t,D+.041,G+.05,.006,W*.498,"#fffff967",$)}t.globalAlpha=1;let[g,b]=o(.224,0);R(t,g,b,.901,.271,"#ffe2ba37");let w=new Path2D;for(let v=0;v<=36;v++){let k=o(.092,(v/36-.5)*2.84);v?w.lineTo(...k):w.moveTo(...k)}X(t,w,"#7117320a",.088),X(t,w,"#6d163212",.047),X(t,w,"#fff3dd17",.016);for(let v=0;v<24;v++){let[k,M]=o(.171+.671*(37*v%43)/43,Re(v*5.373)*1.446),C=.009+.005*fo(v*11.732);U(t,k,M,C,1.171*C,"#fff6cf80")}let[z,y]=o(.512,0);t.save(),t.translate(z,y+.058),t.scale(S(1+(e.W-1)*.806,.814,1.267),S(e.H,.525,1.251)),yt(t,0,0,1.417,e.mood,"jelly",e.gazeX.x,e.gazeY.x,-e.roll.x*.536),t.restore();for(let v of e.dimple){let k=S(v.energy.x),M=v.originX/e.S,C=(v.originY+co-.933*e.jumping)/e.S;t.globalAlpha=k,R(t,M,C,.248,.186,"#65011796"),R(t,M+.026,C-.112,.173,.046,"#ffecb879"),t.globalAlpha=1}t.restore()}function el(t,e){let o=e.S,s=e.width/o-.318,i=(a,r)=>{let l=.936-.192*a**1.72-.14*Math.exp(-28*a)-.196*Math.exp(-16*(1-a)),c=r-e.rot.x*(.118+.941*a),f=S((tn(fo(r))-.03)/.47),d=si(l+.034,$s(c,l,a),f*f*(3-2*f))*(1+(e.W-1)*(.68+.55*Re(Ss*a)+.095*a)+ir(e.tide,a)*.843),h=ir(e.x,a)+d*Re(r),p=tn(h)-s,m=p<0?h:Math.sign(h)*(s+p/$1(1+p*p*9.89)),x=.933*e.topZ*a+.36*(ir(e.y,a)-d*fo(r))-.124*a*e.tilt*Re(r);return[m,x]},n=e.S*e.W;if(!e.hopping){R(t,.087,-.761,n*1.26,n*.524,"#85301c5c");let a=S(1-2.4*e.jumping);R(t,.043,-.751,n*1.121,n*.418,"#4c0e14ac"),t.save(),t.globalAlpha=a;let r=Cs[e.melt.x>.096?e.next:e.id][1];R(t,.018,-.88,n*1.052,n*.27,r+"42"),t.translate(0,-co),t.scale(o,o);let l=new Path2D;for(let c=0;c<=42;c++){let[f,d]=i(.033,2.21*(c/42-.5));c?l.lineTo(f,d+.018):l.moveTo(f,d+.018)}if(X(t,l,r+"29",.154),X(t,l,"#6619272b",.117),X(t,l,"#56111d43",.091),X(t,l,"#35161e72",.064),t.restore(),e.roomTone>.001){t.save(),t.globalAlpha=e.roomTone;let c=Cs[e.melt.x>.15?e.next:e.id][1];R(t,0,-.769,1.24*n,.43,c+"bd"),t.restore()}lo(t,e.room,-.55)}t.save(),t.translate(0,-co+.933*e.jumping),t.scale(o,o),cf(t,e,i),af(t,e);for(let a of e.beads){let r=(e.time-a.start)/a.dur;if(r<=0||r>=1)continue;let l=a.size*S(r*9)*S((1-r)*3.318),c=r*(1.75-.75*r),[f,d,h]=e.droplet(a.x+a.dx*c,a.y+a.dy*c,a.z+4*r*(1-r)*a.rise-a.drop*r*r);h<.029||Q(t,f,d*.36+h*.933,l,l*(1+.38*(r-.5)**2),a.silky?ko:Cs[a.id])}t.restore();for(let a of e.fizz.items){if(a.popped||a.r<.001)continue;t.save(),t.translate(a.x,a.y),t.scale(a.r*(1+a.wob),a.r*(1-a.wob));let r=t.createRadialGradient(-.19,.29,.053,0,0,1);r.addColorStop(0,"#fffbfad5"),r.addColorStop(.49,"#e9fbfe45"),r.addColorStop(.72,"#dbcbff8f"),r.addColorStop(.86,"#ffadb185"),r.addColorStop(.95,"#8dcbefbe"),r.addColorStop(1,"#ffe8c6"),U(t,0,0,1,1,r),U(t,-.407,.459,.322,.154,"#ffffff",.69),U(t,.391,.537,.117,.097,"#fffdfa"),U(t,.369,-.654,.342,.086,"#ffeaacdc",.532),t.restore()}}var sl=.87,il=.988,nl=.847,al=.404,ii=.231,ff=.244,Ho=.058,Ut=[[.012,-.089],[-.793,-.098],[.802,-.04],[-.56,.512],[.084,.421],[.529,.424],[-.19,.891],[-.627,-.675],[.068,-.611],[.698,-.584],[.413,-.948]],rl=Ut.length,K6=(1<<rl)-1;function Jo(t=sl,e=il,o=nl,s=al,i=.036){let n=[];for(let r=0;r<4;r++){let l=r<2?o:s,c=r===1||r===2?l-t:t-l,f=r<2?e-l:l-e,d=Math.ceil(l*Math.PI*.5/i),h=r*Math.PI*.5;for(let p=0;p<=d;p++){let m=h+Math.PI*.5*p/d;n.push([c+Math.cos(m)*l,f+Math.sin(m)*l])}}let a=[];for(let r=0;r<n.length;r++){let l=n[r],c=n[(r+1)%n.length],f=Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/i);for(let d=0;d<f;d++){let h=d/f;a.push([l[0]+(c[0]-l[0])*h,l[1]+(c[1]-l[1])*h])}}return a}function ni(t,e,o=sl,s=il,i=nl,n=al){let a=e>0?i:n,r=t-S(t,a-o,o-a),l=e-S(e,a-s,s-a),c=Math.hypot(r,l);return[a-c,r/(c||1),l/(c||1)]}function Ze(t,e,o=0){let[s,i,n]=ni(t,e),a=Math.max(0,ii*Math.PI*.5-s),r=a/ii,l=Math.sin(r),c=Math.cos(r),f=a-(ii-o)*l,d=t-i*f,h=e-n*f,p=ff-ii+(ii-o)*c+.129*(1-.897*d*d-.733*h*h);return[d,h,p,i*l+.231*d*c,n*l+.189*h*c,c]}function hf(t,e,o,s){let i=[],[n,a]=t[t.length-1],r=n*e+a*o-s;for(let[l,c]of t){let f=l*e+c*o-s;if(r>0!=f>0){let d=r/(r-f);i.push([n+d*(l-n),a+d*(c-a)])}f<=0&&i.push([l,c]),n=l,a=c,r=f}return i}function tl(t,e){let[o,s]=Ut[t],[i,n]=Ut[e];return i*i+n*n-o*o-s*s+.078*(+(t===0)-+(e===0))}function df(t,e){let o=Jo(),[s,i]=Ut[t];for(let a=0;a<Ut.length;a++)if(a!==t){let[r,l]=Ut[a];o=hf(o,r-s,l-i,tl(t,a)*.5)}let n=[];for(let a=0;a<o.length;a++){let r=o[a],l=o[(a+1)%o.length],c=Math.hypot(r[0]-l[0],r[1]-l[1]);if(c<1e-4)continue;let f=Math.ceil(c/.0244),d=ni((r[0]+l[0])*.5,(r[1]+l[1])*.5)[0]>6e-4;if(e&&d){for(let p=0;p<rl;p++)if(p!==t){let[m,x]=Ut[p],u=(r[0]+l[0])*(m-s)+(r[1]+l[1])*(x-i);if(Math.abs(u-tl(t,p))<1e-7){e.push({j:p,len:c});break}}}let h=(r[0]+l[0])*5.41+(r[1]+l[1])*9.41;for(let p=0;p<f;p++){let m=p/f,x=r[0]+(l[0]-r[0])*m,u=r[1]+(l[1]-r[1])*m,g=(x-.009)/.469,b=(u+.058)/.337,w=Math.hypot(g,b);if(w>.42&&w<1.58){let z=Math.atan2(b,g),y=1+.027*Math.sin(3*z+.44)+.022*Math.sin(5*z-.78),v=1-Math.abs(w-1)/.58,k=.721*v*v*(3-2*v)*(y/w-1);x+=g*.469*k,u+=b*.337*k}if(d&&p>0){let z=Math.min(.82,Math.sin(m*Math.PI))*(.728+.272*S((w-1.22)/.74))*Math.min(1,c*4.99,ni(x,u)[0]*11),y=.031*Math.sin(17*x+12.12*u-h)+.018*Math.cos(31*x-54*u)+.011*Math.sin(96*x+139*u),v=.032*Math.cos(15.12*x-19.14*u+h)+.017*Math.sin(63*x+42*u)+.011*Math.cos(138*x-117*u),k=(l[1]-r[1])/c,M=(r[0]-l[0])/c,C=(y*k+v*M)*z;x+=k*C,u+=M*C}n.push([x,u])}}return n}var ll=Ut.map(()=>[]),dt=Ut.map((t,e)=>df(e,ll[e])),$6=ll.map(t=>t.reduce((e,o)=>e+o.len,0));var ol=dt.map(t=>t.reduce((e,[o,s],i)=>{let[n,a]=t[(i+1)%t.length];return e+o*a-s*n},0)),eu=ol.map(t=>t/Math.max(...ol)),zo=dt.map((t,e)=>{let o=[0,0],s=t.length;for(let n of t)o[0]+=n[0],o[1]+=n[1];let i=o.map((n,a)=>.59*n/s+.41*Ut[e][a]);return e===4&&(i[0]-=.043),i});function As(t,e,o){let s=!1;for(let i=0,n=o.length-1;i<o.length;n=i++){let[a,r]=o[i],[l,c]=o[n];r>e!=c>e&&t<(l-a)*(e-r)/(c-r)+a&&(s=!s)}return s}var pf=[["#c45512","#ffb72d","crunch","#ed9a32","#fff7df"],["#c71847","#ff757e","fruit","#d71a36","#ff565a"],["#db2354","#ff97a3","fruit","#f93864","#e32963"],[null,null,"chip","#502031","#33141e"],["#ee9214","#ffdb2e","crunch","#ffd244","#f69f23"],[null,null,"cookie","#392022","#5c3326"],["#6739ba","#c191ff","flake","#fffdf1","#ffd9f6"],["#4abb96","#8effc1","chip","#351313","#4a160f"],["#ef4450","#ffb528","fruit","#eb2745","#fb6b41"],["#582016","#b46431","chip","#401619","#622218"],["#e58519","#ffe770","flake","#fffce8","#fdea96"],["#880d49","#fa6597","fruit","#811b4a","#bd1454"],["#552213","#a54219","crunch","#b8590a","#ffd67a"],["#4636cb","#78d7ff","fruit","#372c8a","#554ab9"],[null,null,"crunch","#366611","#a4c12a","#e6326a"],["#542589","#bb509d","fruit","#421945","#8b3697"],["#b81636","#f77673","crunch","#699516","#bdd63e"],["#bd5e19","#ffce6b","cookie","#a35427","#7d3a16"],[null,null,"sugar","#fb4176","#ffb620","#63bdfd","#6dcc6e","#915ada"],["#553acd","#f4c5fd","star","#ffbf20","#fffcb3"]],{PI:on,cos:uf,sin:cl}=Math;function mf(t){return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}var vf=["M-1 .212 C-.547 .926 -.193 .113 .494 .58 S.956 .459 1 .231 L1 .684 C.611 .911 .494 .519 .161 .531 C-.217 .545 -.471 1.052 -1 .34 Z","M-.908 .981 C-1 .466 -.811 .214 -.539 .306 C-.161 .433 .415 1.01 .926 .311 C.595 .959 .093 .771 -.281 .647 C-.721 .502 -.831 .39 -.908 .981 Z","M-1 .32 C-.577 .268 -.586 .766 -.054 .699 C.223 .66 .163 .383 -.117 .407 C.206 .236 .577 .557 .173 .772 C-.133 .954 -.584 .743 -.732 .582 Q-.813 .461 -1 .592 Z","M-.895 .226 C-.619 .739 .011 .023 .582 .454 Q.811 .669 .977 .344 C.856 .881 .562 .64 .211 .598 C-.41 .462 -.672 .812 -.895 .226 Z","M-1 .212 C-.569 .091 -.48 .494 -.559 .572 C-.661 .669 -.72 .476 -.616 .393 C-.748 .582 -.342 .737 -.081 .704 C.429 .628 .268 .217 .955 .338 C.531 .418 .494 .839 -.17 .872 C-.646 .896 -.876 .462 -1 .464 Z","M-1 .312 C-.672 .702 -.096 .751 .322 .408 Q.575 .206 1 .562 L1 .949 C.351 .33 .392 .884 -.238 .846 Q-.707 .892 -1 .312 Z"],xf=[[2,3],[1,2],[-1,5],[],[5,1],[],[3,4],[3,2],[1,5],[2,-1],[1,0],[1,3],[5,2],[2,4],[],[3,1],[-1,5],[4,-1],[],[5,-1]];function bf(t,e,o,s){for(let i=0;i<2;i++){let n=xf[e][i];if(n<0)continue;t.save(),t.scale((e%2?1:-1)*(i?-1:1),i?-1:1),t.translate(0,i?.063:-.027),t.rotate(.072*cl(e*3.941+i));let a=new Path2D(vf[n]),r=t.createLinearGradient(-.7,.91,.836,.23);for(let[l,c]of[[0,o],[.19,s],[.45,o],[.79,s],[1,o]])r.addColorStop(l,c);t.fillStyle=r,t.strokeStyle=r;for(let[l,c]of[[.117,.048],[.073,.083],[.033,.128]])t.lineWidth=l,t.globalAlpha=c,t.stroke(a);t.globalAlpha=i?.733:.827,t.fill(a),t.transform(.993,.034,0,.893,.036,.063),t.globalAlpha=.36,t.fillStyle=s,t.fill(a),t.translate(.019,.016),t.lineWidth=.008,t.globalAlpha=.366,t.strokeStyle=o,t.stroke(a),t.restore()}}function gf(t,e,o){let s=new Path2D;if(e==="sugar")s.roundRect(-1,-.334,2,.668,.334);else if(e==="chip")s.moveTo(-.817,-.58),s.quadraticCurveTo(.062,-.739,.694,-.612),s.quadraticCurveTo(1.1,-.316,.787,.053),s.lineTo(.246,.717),s.quadraticCurveTo(.055,.962,-.222,.72),s.lineTo(-.837,-.152),s.quadraticCurveTo(-1.046,-.394,-.817,-.58),s.closePath();else if(e==="fruit")s.ellipse(0,0,1,.49+o()*.36,0,0,2*on);else{let i=e==="cookie"?11:e==="chip"?5:e==="star"?10:7,n=e==="flake"?.24:e==="star"?1:.83;for(let a=0;a<i;a++){let r=a*2*on/i,l=e==="star"?a%2?.503:1:.546+o()*.61;s.lineTo(uf(r)*l,cl(r)*l*n)}s.closePath()}return s}function sn(t,e){let[o,s,i,...n]=pf[e],a=mf(273541+e*4713);t.save(),o&&bf(t,e,o,s);let r={crunch:181,chip:146,cookie:206,flake:128,fruit:118,sugar:136,star:47}[i],l={crunch:.056,chip:.068,cookie:.069,flake:.061,fruit:.047,sugar:.053,star:.077}[i];t.lineJoin="round";for(let c=0;c<r;c++){let f=a()*1.784-.892,d=a()*2-1,h=(f/.647)**2+((d+.005)/.298)**2;if(h<.94)continue;let p=i==="sugar"||i==="star",m=a(),x=l*(p?.393+.613*m:.086+.963*m**2.38),u=(p?.818+a()*.182:.391+.603*Math.sqrt(a()))*Math.min(1,(h-.94)*1.563),g=n[Math.floor(a()*n.length)],b=gf(t,i,a);t.save(),t.translate(f,d),t.scale(x,x),t.rotate(on*a()*2),t.globalAlpha=u*.18,t.strokeStyle=g,t.lineWidth=.44,t.stroke(b),t.fillStyle=g,t.globalAlpha=u,t.fill(b),x>.018&&(t.clip(b),t.lineWidth=.167,t.globalAlpha=u*.22,t.strokeStyle="#592117",t.stroke(b),i==="chip"&&(t.globalAlpha=u*.33,t.fillStyle="#ffbe94",t.fillRect(-.581,-.167,1.467,.138)),t.globalAlpha=u*.286,t.fillStyle="#fff5dc",t.beginPath(),t.ellipse(-.21,.21,i==="sugar"?.581:.346,.093,-.094,0,2*on),t.fill()),t.restore()}t.restore()}var ai=[["#3b150e","#7c321c","#c26e38","#fbbc67","#db832d","#fff2c9","#ffeed0"],["#9b1538","#ec365e","#ff939f","#fff4d9","#ef9196","#fff0d8","#b31d45"],["#21532f","#45ab48","#aeed77","#fff1bc","#df2d66","#ff9bb1","#5a812e"],["#201019","#421927","#884043","#ebb57d","#139a88","#affadb","#ffbb68"],["#c07116","#ffc729","#fff68d","#fff8cf","#ec9637","#fff5c8","#e47314"],["#a87956","#ffe3bd","#fffbf3","#663323","#a46745","#ffefd4","#4d2416"],["#4c2a96","#9456d8","#c897ff","#ffdf9d","#aa669c","#ffedfc","#fff2bd"],["#08675c","#22b999","#95f6d9","#693321","#602422","#df9965","#452113"],["#aa3707","#fa7816","#ffc73f","#ffbfc2","#f35e31","#ffe19a","#e84427"],["#371715","#814526","#c88f5d","#f3ce8c","#713c30","#ffe1ae","#5c2717"],["#8b6f53","#e7cc99","#fff7e6","#fffdf7","#f88521","#fff0b1","#c68f51"],["#480c3d","#941461","#d85a9f","#ffa3ae","#b762ac","#f8bdf2","#cf479e"],["#7e3716","#c47725","#ffac45","#612615","#873d22","#ffcf72","#ffe199"],["#1d5f9f","#379cdd","#84e9ff","#fff8e6","#7071da","#d5f8ff","#ffe09c"],["#be456d","#f58aae","#ffd8cd","#ffd798","#679729","#dcfa97","#a90e47"],["#201431","#46276d","#724ea4","#ee98c3","#aa5f6a","#fff2de","#eaa4ff"],["#527922","#97c938","#dcf571","#58241d","#c23d47","#ffb5ba","#f7df8a"],["#461313","#862a18","#e15321","#ffad43","#cd511f","#fffcda","#fa9f28"],["#98694c","#fcd2aa","#fff5d6","#fc5094","#d78ad8","#ffefef","#ffb921"],["#24205a","#4a3991","#8780f4","#ffd975","#403699","#b4a2ff","#ffffad"]],nn=[[1,2,1],[3,2,1],[1,4,.93],[5,5,1.15],[6,1,.938],[4,6,.9],[2,5,1.02],[4,3,1],[8,4,1.14],[7,3,.953],[2,6,.81],[10,7,1.1],[5,2,1],[9,5,1.03],[6,6,.914],[3,3,1.02],[8,1,.909],[10,2,1.21],[4,7,.911],[11,6,1.103]],fl=[[-.426,.571,1.11,-.68],[-.316,.524,.52,.251],[-.196,.674,.73,.99],[-.523,.401,.56,.287],[.077,.821,.75,.827],[.416,.56,1.05,.61],[.535,.438,.613,-.4],[.262,.462,.423,1.126],[-.499,-.425,.87,.43],[-.638,-.473,.48,-.411],[.472,-.596,1.124,-.239],[.357,-.666,.477,.77],[.413,-.734,.322,.583],[-.384,.748,.42,.786],[-.082,.658,.395,.72]],yf=[[],[0,1,2,3,4,5,6,7],fl.map((t,e)=>e),[8,9,10,11,12],[0,1,2,3,5,6,7,13,14],[0,1,3,4,10,11,12],[0,2,5,6,9,10,12,13],[0,1,3,5,6,8,9,11,13,14]],ri=yf.map(t=>t.map(e=>fl[e]));var{abs:wf,sin:Gt,cos:Zt}=Math,ar;function kf(t){ar||(ar=Array.from(document.querySelectorAll(".logo svg path"),e=>new Path2D(e.getAttribute("d")))),t.save(),t.translate(0,-1.081),t.rotate(-Math.PI/2),t.scale(606e-6,-606e-6),t.translate(-242,-116);for(let[e,o]of[[4,"#ffe2acda"],[-4,"#903e1cd1"]]){t.translate(0,e),t.fillStyle=o;for(let s of ar)t.fill(s,"evenodd")}t.restore()}var zf=dt.map(t=>t.map(([e,o])=>Ze(e,o))),Mf=Jo().map(([t,e])=>Ze(t,e,.052)),Tf=ri.map(t=>t.map(([e,o,s,i])=>[...Ze(e,o).slice(0,2),s,i,dt.findIndex(n=>As(e,o,n))]));function lr(t,e=new Path2D){for(let[o,[s,i]]of t.entries())o?e.lineTo(s,i):e.moveTo(s,i);return e.closePath(),e}var Yt=lr(Mf),ci=lr(Jo().map(([t,e])=>Ze(t,e))),li=zf.map(t=>lr(t)),hl=-1,dl;function Sf(t){if(!t)return ci;if(hl===t)return dl;let e=new Path2D;for(let o=0;o<li.length;o++)t&1<<o||e.addPath(li[o]);return hl=t,dl=e,e}function Cf(t,e,o,s){let[i,n,a,r,,,l]=o;t.save(),t.clip(e),X(t,e,je(t,-.32,.496,1.5,a,E(n,a,.527),E(n,a,.056),E(i,n,.49))),R(t,-.352,.283,.924,.805,a+"83");let[c,f]=nn[s];if(c===11&&(X(t,e,Y(t,-.648,-.244,.547,.726,"#50e2ffd8","#9f8ffb94","#ef4abacf")),R(t,-.315,-.124,.713,1.08,"#ae75ffb7",.639),R(t,.002,-.281,.493,.661,"#3adfff99",-.16),R(t,.416,.341,.604,.672,"#fc43d772")),c===4||c===6||c===9){let m=c===9?-1:1,x=new Path2D;x.moveTo(-1.05,m*1.05);for(let u=-50;u<=50;u++){let g=u/50,b=c===4?.073*Gt(g*13)+.049*Zt(g*25)+.157*Math.exp(-((g+.253)**2)*98):.118*Gt(g*4.57)-.101*g;x.lineTo(g,m*(.519+b))}x.lineTo(1.05,m*1.05),x.closePath(),X(t,x,"#4211048a",.031),X(t,x,Y(t,0,m*.271,0,m*.898,E(r,i,.34),r,E(r,"#ffffed",.281))),X(t,x,"#fff8d782",.019)}let d=[[],[.445,.592,.744],[-.537,-.706],[.509,.677],[],[.507,.634,-.574],[.328],[],[.502,.653],[-.363],[.464,.632,.713],[.489,.66]][c],h=[0,.282,.281,-.297,0,-.172,-.31,0,.184,.05,.212,-.29][c];for(let[m,x]of d.entries()){let u=c===10?.24:c===11?-.137:.071;for(let[g,b]of[[-.018,"#56180773"],[0,r],[.014,"#fff7de87"]]){let w=x+g;J(t,b,g===.014?.008:.032+.006*(m%2),-.815,w-h+u,-.211,w-.216*h-u*.73,.197,w+.251*h-u*.416,.817,w+h+u)}}if(c===7){t.save(),t.beginPath(),t.rect(-1,.274,2,.758),t.clip();for(let m=-7;m<=7;m++)for(let x of[-1,1])J(t,r,.017,m*.154,.261,m*.154+x*.71,.94);t.restore()}let p=Y(t,-.583,.542,.268,-.582,"#fff7de5e","#402b3e07",i+"53");for(let m=1;m<=17;m++)t.globalAlpha=.101,X(t,ci,p,.42*(m/18)**1.57);if(t.globalAlpha=1,R(t,-.47,.18,.414,.969,"#fff5e557",-.215),R(t,-.603,.164,.097,.556,"#fff8ed96",-.045),R(t,-.579,.398,.031,.266,"#fffae5a5",-.212),R(t,-.621,-.208,.09,.227,"#fff1d174",.086),R(t,-.482,.537,.037,.107,"#fff9d978",-.44),R(t,.603,.097,.347,.914,i+"9a"),R(t,.685,.257,.077,.465,"#f4c7ac71",.128),R(t,.573,-.113,.031,.205,"#ffdeb031",-.097),R(t,-.022,-.793,.711,.222,i+"49"),t.globalAlpha=.249,X(t,ci,Oo(t,.0038)),t.globalAlpha=1,c===11)for(let m=1;m<=534;m++){let x=.732*Gt(55.871*m),u=.869*Zt(8.76*m),g=(m%17===0?.0056:.0028)*(1+.31*Zt(m*6.3));U(t,x,u,g,g,m%3?"#fffdf286":"#fffef1de")}for(let[m,x,u,g,b]of Tf[f])if(b!==-1){let w=s===18&&b%2?"#24bacc":l;R(t,m+.009,x-.016,u*.087,.047,"#351509ad",g),U(t,m,x,.041*u,.024*u,Y(t,m,x+.03,m,x-.031,E(w,"#ffffff",.54),w,E(w,i,.43)),g)}t.restore()}var rr;function Af(t){if(rr?.id===t)return rr;let e=r=>{let l=document.createElement("canvas"),c=512;l.width=l.height=c;let f=l.getContext("2d");return f.setTransform(c*.5,0,0,c*.5,c*.5,c*.5),r(f),l},o=ai[t],[,,,,s,i]=o,n=e(r=>Cf(r,ci,o,t)),a=e(r=>{r.save(),r.clip(Yt),X(r,Yt,je(r,-.271,.354,1.377,"#fffefa",E(i,"#fff3d6",.15),i,s)),sn(r,t);let l=Y(r,-.55,.38,.574,-.695,"#fffff437","#63808113",s+"92");for(let c=1;c<=16;c++)r.globalAlpha=.144,X(r,Yt,l,.411*(c/17)**1.19);r.globalAlpha=1,R(r,-.523,.347,.133,.384,"#fffef0c7",-.267),R(r,-.594,-.086,.046,.286,"#fffdf4ae",-.038),R(r,-.486,.413,.038,.157,"#fffdf9ba",-.318),R(r,.534,-.241,.211,.702,s+"43",.042),R(r,-.014,-.77,.739,.198,s+"70"),r.globalAlpha=.327,X(r,Yt,Oo(r,.0043)),r.globalAlpha=1;for(let c=1;c<706;c++){let f=.711*Gt(134.718*c),d=.821*Zt(1311.214*c),h=c%8?.0029:.0053;U(r,f,d,h,.892*h,c%5?"#9a532129":"#9a53216b")}r.restore()});return rr={id:t,bar:n,milk:a}}function pl(t,e,o){t.save(),t.clip(e),t.drawImage(o,-1,-1,2,2),t.restore()}function ul(t,e){let o=e.pose,s=o.turn+o.flip,i=o.scale,[n,a,,,r,l]=ai[e.id],c=e.roomTone||0,{bar:f,milk:d}=Af(e.id),h=c>.42?"#171330c4":"#541d169e",p=Math.min(1.315,e.room?.side??1.315),m=p/i;t.save(),t.translate(o.x,o.y),t.rotate(o.roll),t.scale(i,i);let x=Math.max(.104,wf(Zt(s)));for(let v of[-.236,.173,.457])R(t,.066,v-.014,Math.min(.985*x+.049,m-.139),.611,h);R(t,.042,-.871,.261,.417,h),t.scale(x,Zt(o.pitch)),t.translate(0,.207);let u=new Path2D;u.roundRect(-.144,-1.363,.288,.666,.144),X(t,u,Y(t,-.148,0,.148,0,"#aa683b","#edbb86","#f9ce9a","#ce8556")),t.save(),t.clip(u);for(let v=0;v<57;v++){let k=-.14+v*.005;J(t,v%4?"#8f402314":"#ffffff52",.0028,k,-1.386,k+.01,-1.156,k-.019,-.737)}X(t,u,Y(t,0,-1.167,0,-.722,"#66381600","#66381618","#603116ab")),kf(t),X(t,u,Y(t,0,-1.194,0,-.659,"#632c1712","#5a210c25","#291608ae")),t.restore();let g=.18*Gt(s)/x;if(t.translate(g,.014),e.mask){let v=E(r,l,.319);t.save(),t.translate(-.024*Gt(s)/x,-.028),X(t,Yt,Y(t,-.593,0,.631,0,E(l,v,.377),v,r)),t.clip(Yt),R(t,-.156*Gt(s)/x,-.803,.266,.081,"#652c129e"),t.restore(),t.drawImage(d,-1,-1,2,2),c>0&&(t.save(),t.clip(Yt),t.globalAlpha=c,X(t,Yt,Y(t,-.584,.483,.56,-.512,"#fff3c725","#ffdead24","#ffad6532")),R(t,-.512,.298,.178,.572,"#fff6e461",-.243),t.restore())}let b=Sf(e.mask);if(t.translate(.04*Gt(s)/x,.031),e.mask){t.save(),t.translate(-.04*Gt(s)/x,-.031),t.clip(Yt),X(t,b,"#45141a0d",.108),X(t,b,"#4616091c",.057);for(let[v,k,M]of[[.022,-.021,.214],[.013,-.009,.25],[.008,.003,.384],[-.008,.013,.321]])t.save(),t.translate(v,k),t.globalAlpha=M,X(t,b,"#411914"),t.restore();t.restore()}t.save(),t.translate(.009,-.016),X(t,b,E(a,n,.539)),t.restore(),e.mask?pl(t,b,f):t.drawImage(f,-1,-1,2,2);let w=e.dimple;if(w?.depth>.01){let{x:v,y:k,depth:M}=w;t.save(),t.clip(Yt),t.globalAlpha=S(M),R(t,v,k,.212,.161,"#5f2e2a77"),R(t,v+.031,k-.092,.129,.061,"#ffedb6cc"),t.restore()}c>0&&(t.save(),t.clip(b),t.globalAlpha=c,X(t,ci,Y(t,-.574,.577,.7,-.497,"#9cbeff3d","#5c30620b","#ffae5e15")),R(t,-.59,.082,.186,.797,"#e1f6ff62",-.173),R(t,.564,-.566,.47,.511,"#ffca9434",.708),t.restore()),R(t,0,-.04,.612,.302,"#ffc98a44");let z=S(w?.depth||0),y=z?z*Math.exp(-7*(w.x**2+w.y**2)):0;t.save(),t.translate(-.016+.061*y*w.x,.003+.064*y*w.y),t.scale(1-.046*y,.903-.08*y),yt(t,0,0,1.411,e.mood,"bar",e.lx.x,e.ly.x,.064*y*w.x),t.restore();for(let[v,k]of e.flights.entries())if(k){let[M,C]=Ze(...zo[v]);t.save();let T=Zt(o.roll),A=Gt(o.roll),q=Zt(o.pitch),D=(M+k.x+g)*x,G=(C+k.y+.258)*q,$=D*T-G*A,W=gt($,m-.456*k.scale,.184)-$,ne=S(D*A+G*T,-1.298/i+.466*k.scale,1.298/i-.466*k.scale)-(D*A+G*T);t.translate(M+k.x+(W*T+ne*A)/x,C+k.y+(ne*T-W*A)/q),t.rotate(k.rz),t.scale(k.scale*Zt(k.ry),k.scale*Zt(k.rx)),t.translate(-M,-C),X(t,li[v],a),X(t,li[v],n,.023),pl(t,li[v],f),t.restore()}t.restore()}var Ye=8,Lt=.913,rn=.589,wt=.932,_e=Lt*2/Ye,cr=-.382,qs=.905,Ps=-.479,lt=t=>_e*t-Lt,ho=t=>(t+.5)*_e-Lt,Ko=[["#ffd767","#ffae38","#ff7341","#ff4469","#df2860"],["#9ef2f1","#61d6ef","#528cff","#8568ff","#bd62eb"],["#ffe194","#b4e772","#57d971","#1bc796","#169eaa"],["#ffacc9","#ff7fa2","#fc669a","#cf5ab9","#9255d9"],["#ff995e","#ffc492","#fff0c2","#ff9f97","#ec486d"],["#89e9d5","#32cdda","#ffeac5","#287ada","#174fac"],["#f0405b","#ff7666","#fff1b0","#9fd343","#07a276"],["#ec6199","#ff9a48","#ffdb78","#ff8761","#e74c7a"],["#e598ed","#ab71e5","#7161c4","#5243b4","#433188"],["#ffc138","#ffe594","#fff3bd","#f6a730","#ef6028"],["#ffc6c2","#f75b87","#ffebb6","#ad542f","#6f3028"],["#ff9aa6","#ffd77c","#f2ffdf","#73e7fb","#7090fa"],["#bb8deb","#7966d1","#4945b9","#303885","#1a235f"],["#a2efd7","#74daba","#fdf2cf","#a25b33","#662e24"],["#fff195","#ffa82d","#fc5520","#ec2049","#982046"],["#f880ac","#ffc0cb","#fff0da","#e98ec3","#c03e7c"],["#ed3966","#f9ad2c","#7edf60","#42c9f7","#9564f9"],["#ffe39d","#82e9b8","#00cab9","#0a98b4","#3765ab"],["#e38fea","#9e69fb","#404db1","#15b8cb","#68ffba"],["#ffa3bc","#ffe081","#aff0ca","#81e5f7","#be97fa"]],$o=[[8,0,.771],[9,3,.778],[6,1,.723],[8,2,.825],[4,1,.717],[10,0,.862],[11,0,.759],[12,3,.696],[13,4,.794],[5,1,.69],[1,2,.726],[7,0,.809],[14,5,.65],[10,3,.853],[13,4,.854],[5,6,.665],[9,4,.789],[12,0,.783],[6,5,.715],[15,4,.577]];function ml(t,e,o,s=Ps,i=qs,n=cr){return[Math.cos(s)*t-Math.sin(s)*e,Math.cos(i)*(Math.sin(s)*t+Math.cos(s)*e)+Math.sin(i)*o+n]}var vl=t=>S((Math.abs(t)-Lt+.163)/.163),qf=t=>.163*(1-Math.sqrt(Math.max(0,1-vl(t)**2))),an=(t,e)=>Math.sign(t)*Math.abs(t)**e;function es(t,e,o=0){let s=Math.cos(e),i=Math.sin(e),n=vl(t),a=qf(t),r=o===1?.423:o===2?.968:o===3?.58:.642,l=(rn-a)*an(s,i>0?r:.291),c=wt*.5+(wt*.5-a)*an(i,i>0?r:.247),f=an(s,2-(i>0?r:.291))/(rn-a),d=an(i,2-(i>0?r:.247))/(wt*.5-a),h=Math.hypot(f,d);f/=h,d/=h;let p=(t+Lt)*Math.PI*2/_e,m=Math.min(1,Math.max(0,10*(Lt-Math.abs(t))));if(o===3||o===4){let w=(o===3?.022:.037)*(1+Math.cos(p))*m*Math.min(1,c*9)*m;l-=f*w,c-=d*w}let x=Math.sqrt(Math.max(0,1-n*n)),u=Math.sign(t)*n-(o===3?.612:o===4?.967:0)*Math.sin(p)*m*Math.min(1,c*9);return[t,l,c,u,x*f,x*d]}var Pf=[3,12,24,36,8,16,20,28,32,40,44,49,53,57,62,67,73,79,85,90],jf=[4,12,24,36,10,18,22,30,34,42,46,51,55,59,64,70,76,82,88,90];var xl=t=>t.map((e,o)=>o).sort((e,o)=>t[e]-t[o]),Ru=xl(Pf),Uu=xl(jf);var tt=(t,e,o)=>{let s=S((o-t)/(e-t));return s*s*(3-2*s)},fi=(t,e=1)=>Math.sin(Math.PI*S(t/e));var{sin:kt,cos:To,abs:cn,sqrt:ln}=Math,_t=49,hr=329,ts=152,bl=[.756,.563,.392,.207],If=[0,.012,.05,.193,.135,.055,.121,.035,.174,.117,.03,.055,.084,.067,.184,.166],Lf=[0,.19,1.7,.74,.716,.412,.82,1.041,0,1.14,.53,.318,.45,.263,.268,.43],fr=t=>t-Math.floor(t),Ff=Ko.map(t=>t.map(e=>e.slice(1).match(/../g).map(o=>parseInt(o,16)))),wl=To(Ps),Df=kt(Ps),Vf=To(qs),Bf=kt(qs),fn=-.446,kl=1.114,dr=1.321,Mo=new Map,hi=new Map;function Xf(){let t=[];for(let e=0;e<=240;e++){let[,o,s,,i,n]=es(ho(2),.779+e*.0126,3);t.push({y:o,z:s,v:Vf/wl*o+Bf*s,light:.876+.152*n-.053*i})}return Array.from({length:ts},(e,o)=>{let s=fn+(kl-fn)*(o+.5)/ts,i=t[0];for(let n of t)cn(n.v-s)<cn(i.v-s)&&(i=n);return i})}var gl;function yl(t,e,o,s,i,n,a,r){let l=$o[o][0],c=Ff[o],f=If[l],d=(s+.913)*.547,h=n*1.02+.013;switch(l){case 4:h=.83*d+.226*n-.045;break;case 5:h=1-ln((s*.871)**2+(.943*n-.183)**2);break;case 6:h=.107+1.134*d-.271*n;break;case 7:h=d+.485*n-.24;break;case 8:h=d;break;case 9:h=d+.604*n-.274;break;case 10:h=.086+.822*n+.107*kt(4.77*s-1.74*i)+.094*s;break;case 11:h=1.62*n-.17*i*i;break;case 12:h=ln(((s-.18)*.874)**2+(n-.213)**2)-.042;break;case 13:h=d*.848+.369*n+.088*kt(6.92*s+3*i-3*n)-.126;break;case 14:h=1-.883*ln((s-.44)**2+(i*.834)**2+(n-.34)**2);break;case 15:h=.472+.38*kt(2.2*s-2.71*i)+.106*To(4.91*i+4.01*n);break}let p=h+Lf[l]*(.017*kt(7*i-3.6*s)+.012*To(9.1*s+4*i)+.036*kt(3*s-2*i+4*n))+r*.023,m=p>.659?0:p>.477?1:p>.2995?2:3,x=tt(bl[m]-f,bl[m]+f,p),u=0,g=0;if((l===7||l===10)&&(u=.94*(1-tt(.009,.018,cn(p-.516+.048*kt(6*s+.82*i))))),l===15&&(u=.222+.161*kt(13*h+3*n)),l===11&&h>.673){let b=4.379*s+.5,w=4.578*i+.33+.378*(Math.floor(b)&1),z=kt(Math.floor(b)*4.081+Math.floor(w)*8.361),y=fr(w)-.5,v=fr(b)-.5+z*(.05+.35*y),k=fr((n-.904)*5.12+.562+.069*z)-.5;g=(1-tt(.074,.128,ln((v*1.19)**2+(y*.79)**2+(k*.936)**2)))*tt(-.479,-.297,z)}for(let b=0;b<3;b++){let w=c[m+1][b],z=c[m][b],y=w+(z-w)*x;u&&(y+=(255-b*8-y)*u),g&&(y+=([82,18,27][b]-y)*g),t[e+b]=y*a+r*19}t[e+3]=255}function*Rf(t){gl??(gl=Xf());let e=typeof document>"u"?new OffscreenCanvas(1,1):document.createElement("canvas");e.width=_t*(Ye+1),e.height=ts+_t;let o=e.getContext("2d"),s=o.createImageData(e.width,e.height),i=s.data,n=657,a=()=>((n=Math.imul(n,1664525)+1013904223>>>0)>>>24)/256-.5;for(let r=0;r<ts;r++){r%4===0&&(yield);let{y:l,z:c,light:f}=gl[r];for(let d=0;d<hr;d++){let h=dr*((d+.5)*2/hr-1)+Df/wl*l,p=(h+.913)*Math.PI*2/_e,m=f+.123*kt(p)-.063*To(p)-.056*To(2*p)-.112*tt(.79,.94,cn(h));yl(i,4*(r*e.width+d),t,h,l,c,m,a())}}for(let r=0;r<=Ye;r++)for(let l=0;l<_t;l++)for(let c=0;c<_t;c++){c===0&&l%16===0&&(yield);let f=(c+.5)*1.32/_t-.66,d=(l+.5)*1.08/_t-.06,h=.863+.14*d+.107*f;yl(i,4*((l+ts)*e.width+r*_t+c),t,lt(r),f,d,h,a())}return o.putImageData(s,0,0),e}function pr(t,e){Mo.size===2&&!Mo.has(t)&&Mo.delete(Mo.keys().next().value),Mo.set(t,{id:t,skin(o,s,i,n){o.transform(To(s),To(i)*kt(s),0,1,0,0),o.drawImage(e,0,0,hr,ts,-dr,fn,2*dr,kl-fn-(1-n)*.692)},end(o,s){o.drawImage(e,_t*s,ts,_t,_t,-.66,-.06,1.32,1.08)}})}function*hn(t){if(Mo.has(t))return;hi.has(t)||hi.set(t,Rf(t));let e=hi.get(t);for(;hi.get(t)===e;){let o=e.next();if(o.done){hi.delete(t),pr(t,o.value);return}yield}}function zl(t){if(!Mo.has(t)){let e=hn(t);for(;!e.next().done;);}return Mo.get(t)}var di=.348;var{sin:Uf,cos:Gf,PI:Zf,hypot:Yf,max:pi,atan2:_f}=Math;function Ml(t,e,o,s,i=0,n=null,a=!1){let r=ho(e)+s*_e*.5,l=S((o-.012)/(di-.012)),c=a?tt(0,1,l):l*l*(1.297-.297*l),f=1-i,d=tt(.092,.296,o)*f,h=tt(.09,di,o)*f,p=s*r>.91,m=a?0:fi(o-di,.086)*f,x=a?0:fi(o-di-.046,.123)*f,u=a?0:fi(o-di-.168,.092)*f;t.axis=r,t.pivot=r+s*(.012*tt(.026,.103,o)*f-.095*d),t.thickness=1-.327*h-.106*m+.028*x-.014*u,t.length=1-.217*h+.047*m-.015*x,t.depth=1-.066*h+.044*m-.013*x;let g=Zf*.5;if(n){let z=_e*n.thickness,y=(n.pivot-t.pivot)*s-z*n.cosine,v=z*n.sine-n.heel;g=_f(pi(.001,y),pi(0,v))}t.angle=pi(0,(g*c+.046*fi(o-.014,.201))*f-.061*x-.012*u),t.sine=Uf(t.angle),t.cosine=Gf(t.angle);let b=t.sine*t.thickness,w=t.cosine*t.length;return t.heel=p?.163*(b+w-Yf(b,w)):0,t.sag=n?pi(0,.35*(t.cosine-n.cosine)+.543*n.sag)*h*(1+.267*m-.148*x):0,t.landing=h,t.base=t.pivot+s*(wt*t.length*t.sine-_e*t.thickness*t.cosine)*.5,t.span=(_e*t.thickness*t.cosine+wt*t.length*t.sine)*.5,t}function ur(t,e,o,s,i){let n=(e-t.axis)*t.thickness,a=s*t.length;return[t.pivot+n*t.cosine+i*a*t.sine,o*t.depth,a*t.cosine-i*n*t.sine-t.heel-t.sag*pi(0,(s-.37)/.562)**2]}var{sin:So,cos:ui,PI:Qf}=Math,Tl=Array.from({length:Ye},(t,e)=>Array.from({length:11},(o,s)=>Array.from({length:54},(i,n)=>es(lt(e)+s/10*_e,n*Qf/27,3)))),Of;function Ef(t){return Of??(Of=Oo(t,.0046))}function dn(t){let e=new Path2D;for(let[o,[s,i]]of t.entries())o?e.lineTo(s,i):e.moveTo(s,i);return e.closePath(),e}function Nf(t){t.sort((s,i)=>s[0]-i[0]||s[1]-i[1]);let e=[],o=(s,i,n)=>(i[0]-s[0])*(n[1]-s[1])-(i[1]-s[1])*(n[0]-s[0]);for(let s=0;s<2;s++){let i=e.length;for(let n of t){for(;e.length>i+1&&o(e.at(-2),e.at(-1),n)<=0;)e.pop();e.push(n)}e.pop(),t.reverse()}return dn(e)}function Sl(t,e){let o=e.pose,s=o.turn,i=o.tilt,n=e.roomTone||0,a=Math.min(1.34,e.room?.side??1.34),r=(y,v,k)=>{let M=ml(y,v,k,s,i,0);return M[0]=(gt(o.slide+M[0]*o.scale,a-.009,.107)-o.slide)/o.scale,M},l=Ef(t),c=zl(e.id),f=(y,v)=>{let k=S((Ye-y-.5)/Ye*4,0,3.996),M=Ko[v];return E(M[k|0],M[(k|0)+1],k%1)},d=(y,v)=>{let k=f(y,e.id),M=v.color===1?k:E(f(y,e.previous),k,v.color);return E(M,"#67659a",n*.316)};t.save(),t.translate(o.slide,o.deck),t.scale(o.scale,o.scale);let h=n>.5?"#0a081cb0":"#5b321e8c";function p(y,v,k,M,C){t.globalAlpha=C;let T=Math.hypot(k*ui(s*1.5),M*So(s*1.5)),A=(a-Math.abs(o.slide+y*o.scale))/o.scale,q=S((A-.009)/T);q>.014&&R(t,y,v,k*q,M*q,h,s*1.5)}let m=[],x=[],u=[];for(let[y,v]of e.slices.entries()){(v.broken&&(!e.pending||v.landing>.021)?v.direction>0?x:m:u).push(y);let[M,C]=r(v.base+.019,-.026,0),T=v.sine**4;p(M,C,.223+v.span,.611,.462);let[A,q]=r(v.pivot+v.direction*(v.span*T-.105*v.cosine),0,0);p(A,q+.005,.165+T*.284,.581*v.depth,.932);let[D,G]=r(v.pivot-.105*v.direction*v.cosine,-.458*v.depth,0);p(D,G,.205,.106,.514)}t.globalAlpha=1;let g=new Path2D,b=u.at(-1),w=0;for(;w<x.length&&e.slices[x[w]].angle<.524;)w++;let z=x.splice(0,w);for(let y of[...m,...u,...x.reverse(),...z]){let v=e.slices[y],k=v.broken&&!u.includes(y),M=v.rise,C=d(y,v),T=v.direction,A=k||y===b,q=([K,re,qe])=>{let de=k?ur(v,K,re,qe,T):[K,re,qe];if(e.indent?.j===y){let Me=e.indent,it=re*Me.slide-.608+1.394*Me.reach,bt=tt(-.177,.14,it),oo=Math.exp(-it*it*38),Yo=Me.depth*tt(.023,.838,qe);de[0]+=Me.dir*(.057*bt+.008*oo)*Yo,de[2]-=Yo*(.028*bt+.044*oo+.031)}return r(de[0],de[1],de[2]*M)},D=Tl[y].map((K,re)=>re===10&&A||re===0&&k?K.map(q):re===0||re===10?Array.from({length:34},(qe,de)=>de<6?null:q(K[de])):{6:q(K[6]),33:q(K[33])});if(!A){g.addPath(dn([...D[0].slice(6,34),...D.map(K=>K[33]),...D[10].slice(6,34).reverse(),...D.map(K=>K[6]).reverse()]));continue}let G=E("#3e1d19",C,.641),$=E(C,"#fff9cc",.551-.212*n),W=v.landing,[ne,ge]=q([ho(y),0,.452]),we=k?v.cosine*So(-s)*So(i)-T*v.sine*ui(i):1,ae=we>0?10:0,st=10-ae,Ae=g;if(k){let K=y===0||y===Ye-1?Tl[y][y?7:3].map(q):[];Ae=Nf([...D[st],...K,...D[ae]])}else g.addPath(dn([...D[0].slice(6,34),...D.map(K=>K[33]),...D[10].slice(6,34).reverse(),...D.map(K=>K[6]).reverse()]));if(t.save(),t.clip(Ae),X(t,Ae,Y(t,ne,ge+.438,ne,ge-.561,$,C,G)),M>.448&&(!k||v.angle<1.25)){if(t.save(),k){let K=r(ho(y),0,.55),[re,qe]=q([ho(y),0,.55]);t.translate(re-K[0],qe-K[1]),t.globalAlpha*=1-tt(.271,1.24,v.angle)}if(c.skin(t,s,i,M),t.restore(),!k&&$o[e.id][0]===11)for(let K=e.from;K<e.to;K++)for(let re=-1;re<=1;re++){if((K+re*3+4)%5===0)continue;let qe=ho(K)+.008*So(K*45.92+re*4),de=re*.196+.043*ui(re*41+K*5.9),[Me,it]=r(qe,de,(.916-.28*de*de)*e.slices[K].rise);U(t,Me,it,.013,.023,"#742326cf",s+.229*So(47*y+K))}}X(t,Ae,l),n&&(t.globalAlpha*=n,X(t,Ae,"#33347d40")),t.restore();let Ee=dn(D[ae]),qt=E(C,$,.19+.291*W);if(X(t,Ee,je(t,ne-.083,ge+.224,.827,qt,E(C,G,.191),G)),M>.27){let K=y+ +(we>0),re=lt(K),qe=(bs,_o)=>{let Ns=k?ur(v,re,bs,_o,T):[re,bs,_o];return r(Ns[0],Ns[1],Ns[2]*M)},[de,Me]=qe(0,0),[it,bt]=qe(1,0),[oo,Yo]=qe(0,.9);t.save(),t.clip(Ee),t.transform(it-de,bt-Me,(oo-de)/.9,(Yo-Me)/.9,de,Me),c.end(t,K),n&&(t.globalAlpha*=n,t.fillStyle="#33347d40",t.fillRect(-1,-1,2,3)),t.restore()}if(!k&&y===b){let[K,re]=r(lt(y+1),0,.457*M),qe=y===Ye-1,de=$o[e.id][1];if(t.save(),t.clip(Ee),t.translate(K,re),t.transform(-So(s)/.651,(ui(i)*ui(s)-.331*So(i)*M)/.651,0,So(i)*M,0,0),y%2&&de&&!qe)if(de===2){let Me=new Path2D("M0 .106C-.133 .357-.4.064 0-.194C.4.064.133.357 0 .106Z");X(t,Me,"#fff5c7")}else if(de===3)U(t,0,0,.221,.211,"#fffbdf"),U(t,0,0,.162,.155,Ko[e.id][0]);else if(de===5){let Me=new Path2D("M.07 .2 C-.201.27-.33-.103-.073-.191Q.14-.25.211-.07Q-.036-.055.07.2Z");X(t,Me,"#fff5c7")}else X(t,Ts(t,0,0,.232),"#fff5c7");else qe||(U(t,0,0,.273,.271,"#86361265"),U(t,0,0,.266,.261,je(t,-.053,.047,.316,"#fffceb","#fff4d7","#daa873"))),yt(t,0,-.009,qe?.885:.701,e.mood,"cream",e.lx.x,e.ly.x);t.restore()}let[ft,yo]=q([lt(y+ +(we>0)),-.063,.661]);X(t,Ee,je(t,ft,yo,.712,"#fffce000","#421a0a0c","#291b1136")),X(t,Ee,l)}t.restore()}var{sin:Xm,cos:Rm,PI:Um,round:Gm,exp:Zm,min:Ym,max:Wf,hypot:_m,atan2:Qm}=Math;var Hf=t=>(t=S(t),4*t*(1-t));var mr=(t,e,o)=>t+o*(e-t),mi=["#fff4ad","#ffab16","#fffcec","#ffc23d","#ff9451","#fffde4","#ffd736","#fff7b4"];function pn(t,e,o){let s=Hf(e);return o.x=mr(t.x0,.558,e)+.367*s,o.y=mr(t.y0,-.374,e)+.033*s,o.z=mr(t.z0,.037,e)+(.448-.419*Wf(0,t.z0-1.041))*s,o}var{abs:e7,max:t7,min:o7,round:s7}=Math;var po=[["#ff335a","#ff8514","#ffcc07","#76d532","#25bcff","#a669fa"],["#ff4871","#ff8b53","#ffd747","#44dbac","#50b5ff","#e46efa"],["#f63722","#fd7c0c","#ffc01a","#8dc138","#20b58b","#1799ee"],["#ff63af","#ffaf6b","#ffe966","#4ae4d0","#52afff","#aa73ff"]];var js=["#ffc824","#ff7198","#47b7ff","#ff8441","#ad84fc","#70d652","#ff375c","#ffae22","#42d5ff","#b36bfd","#a3e73e","#ff7fb6","#fff1bb","#ff5589","#ffde24","#ff5059","#d092fd","#66e1a1","#6269ff","#31c9dc","#5dde5f","#ffd647","#ff7b3a","#ff406f"],un=[[-.449,-.539,.015,.031,.166],[.318,.064,.004,-.23,.163],[.439,-.251,.54,0,.132],[.589,.326,.037,0,.195],[.732,-.121,0,.581,.124],[-.369,.704,0,.31,.184],[.019,-.539,0,0,.122],[-.724,-.225,0,.03,.112],[.277,-.769,0,.422,.158],[.075,.779,0,-.181,.133],[-.379,-.229,.026,.389,.14],[.231,.474,0,.079,.213]];var{sin:ce,cos:Se,PI:Is,sqrt:Jf,max:Ft,min:br,atan2:Kf,exp:$f,hypot:Al}=Math,vn=["#fff9d7","#ffb1b4","#f5688a","#9a354c"],xn=["#f3ceff","#c997fb","#8356da","#512688"],bn=["#bffff9","#62dfbf","#25afac","#00727e"],os=["#fff8a3","#ffa821","#e1750a","#9a4709"],vr=["#a7490a","#ffda6c","#ffefbd","#ffa41b","#ffd961","#b25617"],e2=["#ff4c66","#ff8a1d","#ffbf0d","#ffdd29","#8bd739","#2dd890","#28ccda","#3aaafa","#8081fd","#b872fa","#ff6db1","#ff415d"],xr=new Map,vi=V,t2=t=>{if(!xr.has(t)){let e=new Image;e.src=Ea[t],xr.set(t,e)}return xr.get(t)};function o2(t,e,o,s,i,n=0){let a=t2(e);!a.complete||!a.naturalWidth||i<=0||(t.save(),t.translate(o,s),t.rotate(n),t.scale(1,-1),t.drawImage(a,-i,-i,i*2,i*2),t.restore())}function Qt(t,e,o,s,i,n,a,r=0){t.beginPath(),t.ellipse(e,o,s,i,r,0,vi),X(t,null,a,n)}function mn(t,e,o,s,i,n,a){t.beginPath(),t.roundRect(e,o,s,i,n),X(t,null,a)}function ql(t,e,o,s,i){Q(t,e,o,s,s,Je),i>0&&(t.save(),t.globalAlpha=i,t.globalCompositeOperation="lighter",R(t,e,o,s*5,s*5,"#ff922db4"),R(t,e,o,s*2.717,s*2.717,"#ffc853a8"),t.restore(),U(t,e,o,s*.817*i,s*.851*i,"#fff7bd"))}function Cl(t,e,o,s){let i=o?e.shake.x:e.tree.x;t.save(),t.rotate(-i);let n=S(e.reel.squeeze);t.scale(1+.014*n,1-.192*n),J(t,"#aa501e",.058,0,0,.02,.151,.015,.335),J(t,"#ef9955",.014,-.014,.002,-.006,.32);let a=e.loadTurn,r=[];for(let l=0;l<6;l++){let c=a+vi*l/6;r.push({x:.129*ce(c),y:.434-.069*Se(c),z:.139*Se(c)})}r.push({x:0,y:.569,z:-.002});for(let l of r.sort((c,f)=>c.z-f.z))Q(t,l.x,l.y,.174,.172,s,-.27,.117),l.z>.042&&(o?Q(t,l.x,l.y-.067,.043,.042,[Je,Wi,vn,xn][e.id]):oi(t,l.x,l.y-.018,.046,5));t.restore()}function s2(t,e,o){let s=e.loadTurn+.282,i=e.zScale,n=e.reel.plunge;t.save(),t.scale(1+n*.263,i*(1-n*.627+.141*e.launchHeight)),Q(t,0,.036,.34,.166,os,0,.11),mn(t,-.331,.021,.662,.383,.064,Y(t,-.331,0,.331,0,"#ed9351","#ffdfa1","#fff4c0","#eea258","#cb6735")),U(t,0,.039,.332,.146,Y(t,-.332,0,.332,0,"#ed9351","#fff3c4","#ffdc9a","#c7682b")),Qt(t,0,.045,.318,.149,.026,"#d5843f");for(let a=0;a<4;a++){let r=s+a*Is*.5,l=Se(r),c=ce(r)*.325;if(l<.021)continue;let f=.177-.149*l;if(t.save(),t.translate(c,f),t.scale(l,.949),a===0){Q(t,0,0,.165,.161,os,0,.3),U(t,0,0,.141,.138,Y(t,-.06,.116,.06,-.113,...[bn,vn,Hi,xn][e.id])),Qt(t,0,0,.15,.143,.014,"#ffe180");for(let p=-2;p<=2;p++){let m=Jf(.015876-(p*.044)**2);J(t,"#2d201c48",.005,p*.044,-m,p*.044,m)}Q(t,.083,-.024,.02,.021,Je)}let d=a?.062:.046,h=a?.011:.047;ql(t,0,h,d,e.roomTone),Qt(t,0,h,d,d,.009,"#fff7b1"),J(t,"#96521b",.009,0,h-d,0,h+d),J(t,"#96521b",.009,-d,h,d,h),t.restore()}if(t.translate(0,.393+Ft(0,e.roof.x)*.121),t.rotate(-e.roof.x*.374),R(t,0,-.101,.493,.265,"#74421978"),e.id===0){let a=Array.from({length:12},(l,c)=>vi*c/12+s+.194*e.reel.depth).sort((l,c)=>Se(l)-Se(c));for(let l of a){let c=.219*ce(l),f=.121-.123*Se(l);Q(t,c,f,.122,.239,Je,.989*ce(l),.269)}let r=e.bud;t.save(),t.translate(0,.357+r.hop),t.scale(r.width,r.height/(1-.438*n)),t.rotate(-r.sway),Q(t,0,0,.18,.139,ko,0,.267),yt(t,.113*ce(r.yaw.x),-.016-.047*r.dip,.349,[r.left,r.right,1,r.openness],"cream"),t.translate(0,.119),t.rotate(-r.wave);for(let l of[-1,1])Q(t,.079*l,.04,.103,.044,ti,(.463+r.tip)*l,.48);t.restore()}else{let a=[Je,vn,bn,xn][e.id];if(Q(t,0,.108,.421,.306,a,0,.573),Qt(t,0,.006,.411,.175,.031,e.id===1?"#fff5e1":"#ffc442"),e.id===1){for(let x=0;x<17;x++){let u=s+x*vi/17;Q(t,.414*ce(u),-.176*Se(u),.071,.057,ko)}let r=e.stage,l=r.squish-.226*n;for(let x=0;x<5;x++)Q(t,0,.326+x*.041*(1+l),(.216-x*.034)*(1-.369*l),.077*(1+l),ko);let c=t.getTransform(),f=t.canvas.width/2.76,d=Ft(.022,1.401-(e.room?.sky??1.38))*f,h=.223*Al(c.b,c.d)*(1+.41*Math.abs(l)),p=(c.f+c.b*r.sway-d-h)/Ft(1,-c.d),m=gt(.588+.21*l+.933*r.jump,p,.117);t.save(),t.translate(r.sway,m),t.rotate(-r.roll),t.scale(1-.212*l,1+.41*l),J(t,"#347524",.015,0,0,.007,.136,.092,.186),Q(t,0,0,.106,.107,Wi),Q(t,-.067,.127,.118,.04,ti,-.538),t.restore()}else if(e.id===2){let r=e.stage.fan;t.save(),t.translate(.057*ce(s),.094);for(let l=0;l<4;l++){t.save(),t.rotate(l*Is/2-r),J(t,"#b6682d",.047,0,0,.039,.39),mn(t,-.034,.174,.144,.299,.019,"#f6b31e");for(let c=0;c<4;c++)mn(t,-.025,.186+c*.069,.124,.059,.008,"#fff5cf");t.restore()}Q(t,0,0,.089,.087,Je),t.restore()}else{Q(t,0,.408,.131,.062,os);let r=s+e.stage.azimuth,l=.367*Se(e.stage.pitch),c=Se(r)*l,f=.366+.323*ce(e.stage.pitch)+.486*l*ce(r);J(t,"#f6bf21",.132,-c*.48,.366-(f-.366)*.48,c,f),J(t,"#7d54c5",.107,-c*.43,.366-(f-.366)*.43,c,f),Q(t,c,f,.106,.109,os),Q(t,c,f+.011,.087,.084,Hi);for(let d=0;d<9;d++){let h=d*2.32+s;U(t,.36*ce(h),.103+.17*Se(h),.017,.017,"#fff3b7")}}}t.restore()}function i2(t,e){for(let o of e.drops.list){if(!o.placed)continue;let s=o.sx,i=o.sy,n=o.scale*e.scale,a=o.color;if(o.since>-.12){t.save(),t.globalAlpha=S(1-o.since*2.37)*S(1+o.since*8),t.globalCompositeOperation="lighter";let f=Math.min(1.353,e.room?.side??1.353)-Math.abs(s)-.018;if(R(t,s,i-.026,gt(.258,f,.073),.174,a+"91"),o.since>0){let d=.046+1.234*o.since;t.beginPath(),t.ellipse(s,i-.022,gt(d,f,.122),d*.46,0,0,V),X(t,null,a+"7e",.023)}t.restore()}if(n<.01)continue;let r=E(a,"#fffed2",.6),l=E(a,"#481300",.332);t.save(),t.translate(s,i),t.rotate(o.spin),t.scale(n*(1+o.compress*.47),n*(1-o.compress*.433));let c=Y(t,-.022,.072,.056,-.042,r,a,l);J(t,c,.047,.016,-.057,.016,.094),J(t,c,.052,.016,.091,.037,.062,.09,.074,.096,.019),J(t,"#fff8cda1",.012,.015,.099,.057,.071),Q(t,-.022,-.062,.078,.056,[r,a,l],.451),t.restore()}}function n2(t,e){let o=e.chimes;if(o.open<.013)return;let s=S(e.reel.ay,-.466,-.215),i=n=>s+.376*n*n;for(let n of[-1,1])for(let[a,r,l]of[[.127,.117,"#cf6c13"],[.115,.081,"#ffda67"],[.27,.055,"#f4a332"]])J(t,l,r*o.open,n*.079,i(.079)-a*o.open,n*.421,i(.286)-a*o.open,n*.736,i(.736)-a*o.open);for(let n of o.keys){let a=i(n.x);J(t,"#fabc42",.089*n.size,n.x*.91,a,n.x,n.y+.03),J(t,"#fff59a",.019*n.size,n.x*.91-.012,a,n.x-.012,n.y+.03)}for(let n of o.keys){t.save(),t.translate(n.x,n.y),t.rotate(n.turn),t.scale(n.size,n.len*1.885),R(t,.021,-.092,.193,.32,"#75371167");let a=E(n.tint,"#221b54",e.roomTone*.146),r=E(a,"#fff9d2",.38+.27*n.light),l=E(a,"#742200",.39),c=(f,d,h)=>{t.beginPath(),t.roundRect(f-.116,d-.233,.232,.466,.058),t.fillStyle=h,t.fill()};c(0,-.036,l),c(0,0,Y(t,-.092,.224,.048,-.269,r,a,E(a,"#ffffb5",.28*n.light),l)),J(t,"#fff9d58a",.009,-.081,.15,-.078,.197,-.024,.195),Q(t,0,.112,.03,.026,Je),n.light>.129&&(t.globalAlpha=S(1.6*n.light),yt(t,0,-.076,.316,[1,1,.35,0])),t.restore()}}function a2(t,e){let o=e.reel,{ax:s,ay:i,centerX:n,centerY:a}=o,r=Kf(n-s,i-a),l=S(e.size,.73,1.039)*o.scale,c=1-.136*o.depth,f=n-.249*ce(r)*l,d=a+.249*Se(r)*l,h=f-s,p=d-i,m=Al(h,p),x=z=>{let y=(o.cord.bend(z)+ce(Is*z)*.111*o.slip)/Ft(.01,m);return[s+h*z-p*y,i+p*z+h*y-.021*ce(Is*z)]},u=po[e.id][o.note];Q(t,s,i,.107*e.scale,.094*e.scale,os),Q(t,s,i,.071*e.scale,.061*e.scale,Je),U(t,s,i,.042*e.scale,.035*e.scale,"#882611");let g=Ft(2,Math.round(m*29));for(let z=0;z<g;z++)J(t,z%3===1?"#ff6b58":z%3===0?"#ffcc5f":"#fff5dc",.033*c,...x(z/g),...x((z+1)/g));let b=m<.135?0:br(12,Math.floor(12*o.depth+.275)),w=br(.048,m/(b+1)*.489);for(let z=0;z<b;z++){let y=E(e2[(z+e.id*3)%12],u,o.signal(z));Q(t,...x(1-(z+1)/(b+1)),w,w,["#fffee6",y,y,E(y,"#7c2600",.62)])}if(t.save(),t.translate(n,a),t.rotate(r),t.scale(l*c,l*(.94+.168*o.depth)),Qt(t,.036,-.067,.167,.149,.11,"#52130015"),Qt(t,.03,-.058,.167,.149,.156,"#622b0013"),Qt(t,0,-.017,.16,.16,.105,"#ae0e34"),Qt(t,0,0,.16,.16,.102,Y(t,-.127,.174,.083,-.179,"#ffb4a4","#ff3654","#ff2b51","#e0023c")),Qt(t,-.008,.011,.16,.16,.017,"#ffd1b834"),t.beginPath(),t.arc(0,.006,.174,1.796,2.43),X(t,null,"#ffebd7df",.017),o.shine)for(let z of[o.shine,o.shine+Is])t.beginPath(),t.arc(0,0,.16,z-.166,z+.166),X(t,null,"#ffe58c",.055);if(Q(t,0,.206,.059,.071,Je,-.183),Q(t,0,.198,.027,.027,Wi),o.jewel.x>.018){t.rotate(-r+.073),t.scale(.694*o.jewel.x,.694*o.jewel.x);let z=E(u,"#fff4ca",.63),y=E(u,"#43091c",.382),v=Y(t,-.022,.072,.056,-.042,z,u,y);J(t,v,.047,.016,-.057,.016,.094),J(t,v,.052,.016,.091,.037,.062,.09,.074,.096,.019),Q(t,-.022,-.062,.078,.056,[z,u,y],.451)}t.restore()}var gn=class{constructor(){this.targets=[],this.centers=[]}pick(e,o){for(let s=this.targets.length-1;s>=0;s--){let i=this.targets[s];if(((e-i.x)/i.rx)**2+((o-i.y)/i.ry)**2<=1)return{...i,u:e-i.x,v:o-i.y}}return{part:"body"}}project(e){return this.centers[e]||[0,.16]}draw(e,o){this.targets=[],this.centers=[];let s=o.loadTurn,i=o.scale,n=o.tableShift,a=o.reel,r=o.roomTone,l=o.reduced?0:o.time,c=n+i*(.874*(o.lift-.169-.411+.49*o.zScale)),f=(u,g)=>[u*Se(s)-g*ce(s),.486*(u*ce(s)+g*Se(s))],d=(u,g,b,w,z,y)=>{let v=a.x+i*g,k=c+i*b;this.targets.push({part:u,x:v,y:k,rx:w*i,ry:z*i,j:y}),Number.isInteger(y)&&(this.centers[y]=[v,k])};e.save(),e.translate(a.x,c),e.scale(i,i),R(e,.071,-.449,1.271,.654,"#37170659"),R(e,.023,-.419,1.061,.56,"#361406b3"),lo(e,o.room,.823);let h=(u,g,b,...w)=>{let z=Y(e,-g,0,g,0,...w);mn(e,-g,u-b,g*2,b+.071,.046,z),U(e,0,u-b,g,.477*g,z)};h(-.318,.946,.051,...vr),h(-.222,.967,.063,...vr),h(-.103,.953,.112,"#e3994b","#ffeabc","#fffbd7","#fde7b1","#de8947");for(let u=0;u<12;u++){let g=s+u*vi/12;if(Se(g)<.092)continue;let b=.955*ce(g),w=-.226-.452*Se(g),z=u<o.count,y=z?Ft(0,o.tones[u].x):0,v=.046*Se(g)*(1+.35*y);Q(e,b,w,v+.007,.061,os,0,.5);let k=js[Zi(o.notes[u])]||"#ffb51a";Q(e,b,w,v,.048,z?["#fff",k,k,"#994213"]:ko),z&&d("souvenir",b,w,.083,.081,u)}h(-.071,.973,.034,...vr),h(.026,.986,.072,"#429336","#6fb030","#9cde4a","#77bd37","#43942f");let p=[ti,bn,["#fffba7","#ffdd53","#eca143","#b26621"],["#bce7ff","#82caff","#6b92eb","#504094"]][o.id];Q(e,0,0,.996,.505,p,0,0),e.save(),e.scale(1,.486),e.rotate(s);for(let u=0;u<18;u++){let g=u*2.396,b=.878*ce(g),w=.878*Se(g);U(e,b,w,.088,.084,p[2]+"67"),u%2===0&&oi(e,b,w,.047,5)}for(let u=0;u<7;u++)Q(e,-.167-.139*ce(u*Is*.153),-.1-u*.111,.101,.064,ko,.22*ce(u),.22);U(e,.433,-.305,.365,.273,"#558a2b"),Q(e,.433,-.305,.34,.251,Hi,.051,.225),o.waveAge<.901&&(e.save(),e.globalAlpha=1-o.waveAge,Qt(e,.433+o.duckX.x,-.305+o.duckY.x,.073+.25*o.waveAge,.062+.19*o.waveAge,.016,"#f8ffff"),e.restore()),e.restore(),d("pool",...f(.433,-.305),.293,.131);let m=[],x=(u,g,b,w,z,y,v)=>{let[k,M]=f(g,b);m.push({kind:u,x:k,y:M,z:w,r:z,j:y,draw:v})};x("home",-.154,.204,0,.398,null,()=>s2(e,o,l)),x("tree",-.721,.287,0,.284,null,()=>Cl(e,o,0,[vn,bn,Je,xn][o.id])),x("duck",.433+o.duckX.x,-.305+o.duckY.x,.05+.204*Ft(0,o.quack.x),.113,null,()=>{e.save(),e.rotate(o.wiggle.x),Q(e,0,0,.092,.061,Je),Q(e,-.028,.071,.069,.068,Je),U(e,-.049,.084,.0095,.012,"#371e19"),Q(e,-.085,.054,.041,.021,os),e.restore()});for(let u=0;u<o.count;u++){let g=o.tones[u].x,b=o.time-o.born-.408,w=o.newNote===u&&!o.reduced?b<0?0:1-$f(-6.6*b)*Se(14.5*b):1,[z,y]=un[u];if(w<.01)continue;let v=u===8?z+.109*ce(.694*l):z,k=[.138,.112,.529,0,.277,.242,.199,.094,.092,.431,.168,.951][u],M=[.146,.118,.09,.285,.118,.264,.123,.117,.119,.212,.141,.253][u],C=k+Ft(0,g)*.117,T=w*(1+Ft(0,g)*.24);x("souvenir",v,y,C,M,u,()=>{if(e.scale(T,T),u===2){Ji(e,0,.036*ce(l*4.12),.079,ce(l*36),.167*ce(l*5.1));return}if(u===3){e.scale(.887,.881),Cl(e,o,1,ti);return}if((u===9||u===6)&&J(e,"#894318",.024,0,-C,0,0),u===11)for(let q of[-.129,0,.129])J(e,"#97511d",.006,0,-C,q,0);let A=u===9?o.wheel-.764*o.reel.crank:u===11?.13*ce(l*2.397):.05*ce(l*3+u);o2(e,12*o.id+u,0,0,M,A),u===6&&r>0&&ql(e,0,.001,.038,r)})}m.sort((u,g)=>g.y-u.y);for(let u of m)R(e,u.x+.031,u.y-.012,.091+u.r,.061+u.r*.32,"#29110066");for(let u of m){let g=u.kind==="home"?.317:u.kind==="tree"||u.j===3?.311:0;d(u.kind,u.x,u.y+u.z+g,Ft(u.r,.097),g>0?g+.165:Ft(.097,u.r),u.j),e.save(),e.translate(u.x,u.y+u.z),u.draw(),e.restore()}if(r>0){e.save(),e.globalCompositeOperation="source-atop",e.globalAlpha=.536*r,e.fillStyle="#24235b",e.fillRect(-1.5,-1.49,3,3),e.restore();let[u,g]=f(-.154,.204);e.save(),e.globalAlpha=r,e.globalCompositeOperation="lighter",R(e,u,g+.037,.347,.292,"#ffa93ba6");for(let b=0;b<23;b++){let w=.5+.5*ce(b*4.233+l*2.61),z=.956*ce(2.143*b+l*.156),y=.431+.701*Se(b*7.075+l*.41);R(e,z,y,.077,.076,"#ffca4654"),U(e,z,y,.011*w,.011*w,"#fff889")}e.restore()}o.stage.id&&r2(e,o,f),e.restore(),n2(e,o),i2(e,o),a2(e,o)}};function r2(t,e,o){let s=e.stage;if(s.id===2)for(let[f,d]of s.petals.entries()){if(d.w<.001)continue;let[h,p]=o(d.x,d.y);Q(t,h,p+.874*d.z,d.w,d.w*(.252+.183*Se(d.pitch)),["#ffffec",mi[f],"#e87c2c"],d.roll)}let i=s.star;if(s.id!==3||i.t<0||i.t>1.38)return;let n={};t.save(),t.globalCompositeOperation="lighter";for(let f=16;f>0;f--){let d=i.t-.018*f;if(d<=0||d>=1)continue;pn(i,d,n);let[h,p]=o(n.x,n.y),m=.087-.0034*f;t.globalAlpha=(1-f/17)*br(1,d*10,(1-d)*11),R(t,h,p+.874*n.z,m,m,"#ffbb5496")}if(i.t>1){let f=(i.t-1)/.38;t.globalAlpha=1-f;for(let d=0;d<7;d++){let[h,p]=o(.558+.208*Se(d*.89)*f,-.374+.182*ce(d*.89)*f);U(t,h,p+.052+f*(1-f)*(.74+.24*ce(d*2)),.019,.022,"#9fecff")}}if(t.restore(),i.w<.001)return;let[a,r]=o(i.x,i.y);t.save(),t.translate(a,r+.874*i.z),t.rotate(i.roll);let l=i.w;R(t,0,0,l*1.39,l*1.39,"#ffe57fa6");let c=Ts(t,0,0,l*.924);X(t,c,Y(t,-l*.52,l*.92,l*.36,-l,"#fffab6","#ffdb14","#ff8b1b")),t.lineJoin="round",X(t,c,"#ffe47b",l*.127);for(let f of[-1,1])U(t,f*.215*l,0,l*.072,l*.132,"#4d2b1c");t.restore()}var kn=.918,Co=.126,yn=.99,ss=.412,Pl=.97,se=36,Ls=se*se,Ao=Math.cos(kn),is=Math.sin(kn);function ze(t,e,o){return o=S((o-t)/(e-t)),o*o*(3-2*o)}var zn=-.696;function qo(t,e){let o=Math.abs(t)-(yn-ss),s=Math.abs(e)-(yn-ss);return Math.sqrt(Math.max(0,o)**2+Math.max(0,s)**2)+Math.min(0,Math.max(o,s))-ss}var l2=new Float32Array(Ls),c2=new Float32Array(Ls),f2=new Uint8Array(Ls),h2=[];for(let t=0;t<Ls;t++){let e=l2[t]=(t%se+.5)*2/se-1,o=c2[t]=((t/se|0)+.5)*2/se-1;qo(e,o)<-.021&&(f2[t]=1,h2.push(t))}var ns=(t,e)=>S(Math.floor(se/2*(t+1)),0,se-1)+se*S(Math.floor(se/2*(e+1)),0,se-1);function Po(t){let e=t|0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function jl(){let t=new Uint8Array(Ls*4);for(let e=0;e<Ls;e++)t[e*4+2]=t[e*4+3]=128;return t}var jo=[[-.585,.396,1.074,.242,.249],[-.765,.22,.632,1.91,.227],[-.343,.617,.577,.86,.257],[-.22,-.257,.892,.49,.275],[.467,.187,.647,.385,.267],[.567,-.569,1,2.26,.296],[.724,-.372,.54,.261,.25],[-.642,-.531,.568,2.66,.242]],wn=[["#076345","#29b86b","#bcf45c","#62b44a","#bcf977"],["#095646","#1eb06c","#a9ed80","#5cb992","#abf7b4"],["#1c3e85","#238fd1","#83e9ff","#56aee8","#b3efff"],["#a72c29","#f66d49","#ffd377","#ffa277","#ffe99e"],["#482389","#915cd3","#eab9ff","#ad85e1","#f3ceff"],["#135535","#3cab31","#e8fa51","#6fc543","#bff27b"]],Io=wn.concat([["#157247","#9ac03a","#ffe86c"],["#156846","#69ca3a","#fbfd6a"],["#143697","#486dea","#8efffb"],["#b0340d","#fb9237","#ffef82"],["#793a9c","#c57be5","#fff6ff"],["#1d6453","#36ba88","#e5f66f"],["#9b1543","#fb3756","#ffac81"],["#0a5a48","#42bf60","#c8ff97"],["#af4807","#fa9824","#fff27b"],["#0a6957","#26c791","#d0faaf"],["#9a2067","#ee618f","#ffe1c0"],["#b35416","#f9b62d","#ffe576"],["#8a3519","#fd7952","#fff89c"],["#2a5894","#238fd2","#a1ffda"],["#156383","#299fcc","#ecfffc"],["#524795","#aa97ed","#f1f5ff"],["#341580","#6450ca","#e59dff"],["#3442a3","#1684bc","#81f7d7"]].map((t,e)=>t.concat(wn[e%6].slice(3)))),Mn=t=>t.phase==="grow"?t.next+6*(t.nextStyle||0):t.patch??t.id,Fs=[["#ffca35","#c2580d"],["#ff8aa4","#bc334c"],["#74c7ff","#335caa"],["#ff6355","#ae2235"],["#bb9bf8","#6b3eb4"],["#8febaf","#229464"]];function Tn(t){return t.phase!=="grow"||t.id===t.next?0:t.reduced?+(t.time-t.started>.434):ze(.24,.721,t.time-t.started)}var d2=["#fffbe9","#ffb9cd","#fff5bf","#ffc993","#ffd8f5","#ffef99"];function Lo(t,e){let o=t;return t%=6,o>=6&&e%3!==2?o===13?e%2?"#ff7f85":"#ffef8c":o>=18?e%2?"#fff5ac":"#e7ffff":o>=12?e%2?"#fff4c8":"#ffccdf":e%2?"#ffef99":"#ffbaca":t===0?"#fffdf1":e===3||e===7||e===1||e===4?"#fffdf4":d2[t===5?[1,2,3,4][e%4]:t]}var{cos:G7,sin:Il,hypot:Z7,sqrt:Y7}=Math,p2=16.8;function Sn(t,e){let o=e-t.start;if(o<=0||o>=t.duration)return null;let s=Math.min(o,t.fall),i=s/t.fall,n=Math.max(0,(o-t.fall)/(t.duration-t.fall)),a=i*(1.226-.226*i),r=Il(Math.PI*n)*Math.max(0,1-n),l=.031*Il(i*Math.PI)*t.twist,c=t.x+t.sx*a+l,f=t.y+t.sy*a-l,d=t.height+t.speedZ*s-.5*p2*s*s+.031*r,h=t.size*ze(0,.037,o)*(1-.222*i)*(1-ze(0,1,n)),p=1-.397*Math.exp(-(((o-t.fall)/.024)**2));return{x:c,y:f,z:d,size:h,compress:p,spin:i+.129*n}}function*Ll(t){let e=Po(1357),[,,,o,s]=t,i=typeof document>"u"?new OffscreenCanvas(462,462):document.createElement("canvas");i.width=i.height=462;let n=i.getContext("2d");n.fillStyle=Y(n,0,0,93,462,s,o,o),n.fillRect(0,0,462,462);for(let a=0;a<16891;a++){a%768===0&&(yield);let r=e(),l=e()*462,c=e()*462;n.fillStyle=r>.5?"#fdffca63":"#00432220",n.fillRect(l,c,1+e()*2,2+e()*3)}return i}var{sin:Ot,cos:Ds,exp:u2,max:m2,PI:v2}=Math;function Cn(t,e=yn,o=ss){let s=t/V*4+.5,i=Math.floor(s),n=s-i,a=.325,r=e-o,l,c;if(n<a)l=r*(n/a),c=-e;else if(n<1-a){let d=(n-a)*.5*v2/(1-2*a);l=r+o*Ot(d),c=-r-o*Ds(d)}else l=e,c=-r*(1-n)/a;let f=(i+3)%4;return f===0?[l,c]:f===1?[-c,l]:f===2?[-l,-c]:[c,-l]}function An(){let e=Po(71425),o=[],s=[],i=[],n=[],a=[];function r(f,d,h){let p=e()*V,m=e(),x=(.237+.641*e())*(h?.91:1),u=x*Ds(p),g=x*Ot(p),b=e(),w=e(),z=.37*Ot(f*8.36-d*4.889)+.312*Ds(f*6.5+d*6.02)+.149*Ot(f*18.83+d*11.18),y=(.224+z*.052)*(.928+.164*e())*(h?.45+.274*m:1),v=(1.071+.397*e())/76*(h?.936:1),k=0;for(let[A,q,D]of jo){let G=(f-A-.023)**2+(d-q+.026)**2;G<.125&&(k=m2(k,u2(-G*83/(D*D))))}i.push(k);let M=7.32*f+3.71*d,C=Ot(3.14*f-5.7*d)+.4*Ot(8.3*d-1.3*f),T=.507*Ot(5.12*d+1.79*f)-.268*Ds(7.83*f)+.213*Ot(18*f-7*d);n.push(Ot(7.04*d+3.82*f+1.46*C)*.271,Ds(M+1.378*C)*.234,T,z),o.push(f,d,b,w),s.push(u,g,y,v),a.push(0)}for(let f=0;f<76;f++)for(let d=0;d<76;d++){let h=(d+.259+.487*e()+.426*((f&1)-.5))/76*2-1,p=(f+.21+.58*e())/76*2-1;qo(h,p)>-.046-.88/76||r(h,p,!1)}let l=Math.ceil(4.81*76);for(let f=0;f<l;f++){let d=.932-(.054+1.227*e())/76,[h,p]=Cn(V*(f+e()*.693)/l,d,d-.572);r(h,p,!0)}let c=[[-.471,.121,.84],[-.563,.038,.62],[-.21,.657,.974],[.471,-.295,.94],[.589,-.241,.673],[-.352,-.571,.85],[.083,.162,.69],[.754,.502,.785],[-.214,.459,.52],[.196,-.536,.681],[.459,.687,.678]];for(let[f,d,h]of c){let p=e()*V,m=.17+.026*e(),x=h*(1.131+.19*e()),u=e();for(let g=0;g<4;g++){let b=p+V*(g+.246*e())/4,w=Ds(b),z=Ot(b),y=f+.018*w,v=d+.018*z,k=m*(.924+e()*.085);i.push(0),n.push(0,0,u*.541+.073,0),o.push(y,v,.43+u*.515,.517+.465*e()),s.push(w,z,k,.014*x),a.push(x)}}return{roots:o,info:s,shade:i,touch:n,fan:a}}var Vs=[[-.331,.124,.047],[.24,-.62,.036],[.394,.626,.028],[-.207,.018,.018],[-.742,-.151,.026],[.337,-.544,.019],[.789,.057,.043],[.112,.411,.036],[.07,.316,.016],[-.78,.557,.015],[-.231,-.632,.027]];function qn(t,e,o,s){return Vs.map(([i,n])=>{let a=1/0,r=0;for(let l=0;l<s.length;l++){if(s[l]>0)continue;let f=(t[4*l]-i)**2+(t[4*l+1]-n)**2+.013*o[l]-.084*e[4*l+2];f<a&&(a=f,r=l)}return r})}var{sin:gr,cos:yr,exp:Fl,max:Dl,round:x2}=Math;function wr(t,e){let o=document.createElement("canvas");return o.width=t,o.height=e,o}function b2(t,e){let o=wr(92,148),s=o.getContext("2d"),[i,n,a]=t,r=E(i,n,.358+.174*e),l=E(i,n,.867+.126*e),c=E(l,a,.144+.803*e),f=E(c,"#ffffd9",.211*e);R(s,39,117,37,16,"#172b2852");for(let[d,h,p,m,x]of[[53,9,19,4,0],[23,8,16,-6,.5],[40,1,13,1,1],[16,27,9,-4,.7],[60,22,10,2,.86],[34,16,9,-2,.94],[44,26,9,3,.52]]){let u=E(c,f,x);s.beginPath(),s.moveTo(d-p,117),s.bezierCurveTo(d-p,72,d+m-p*.53,h-1,d+m,h),s.bezierCurveTo(d+m+p*.57,h+1,d+p,72,d+p,117),s.quadraticCurveTo(d,131,d-p,117),s.fillStyle=Y(s,d+m,h,d,121,u,E(l,c,.46*x),l,r,i),s.fill()}return o}function g2(){let t=wr(66,66),e=t.getContext("2d");return U(e,33,33,32,32,je(e,33,33,32,"#a9efef42","#ccfcff6b","#ffffff90","#baffffd3")),U(e,19,17,9,5,"#ffffffde",-.8),U(e,12,27,2.6,3.3,"#ffffffdc"),R(e,42,49,16,12,"#ffffffde"),t}function y2(){let{roots:t,info:e,shade:o,touch:s,fan:i}=An(),n=new Map(qn(t,e,o,i).map((r,l)=>[r,Vs[l][2]])),a=new Map;for(let r=0;r<i.length;r++){let l=t[4*r],c=t[4*r+1],f=t[4*r+2],d=t[4*r+3],h=ze(-.237,-.03,qo(l,c)),p=.266+.422*S(.539-.383*l+.299*c)+.192*(f-.5)+.284*s[4*r+2],m=e[4*r],x=e[4*r+1],u=n.get(r)??0,g=.969*(1-.733*h),b=(.127*m+.219*gr(6.2*c+2.8*l)+.036+s[4*r])*g+.126*h*l,w=(.127*x+.179*yr(4.6*l-4.3*c)+.056+s[4*r+1])*g+.126*h*c,z=e[4*r+2]*(.953-.321*h),y=4*ns(l,c),v=u>0?2:1-(se*l*.5-Math.floor(se*l*.5)-.5)**2-(se*c*.5-Math.floor(se*c*.5)-.5)**2;a.get(y)?.score>=v||a.set(y,{x:l,y:c,k:y,score:v,r:f,a:d,h:z,w:.049+.008*d,dx:b,dy:w,ux:m,uy:x,size:u,bud:i[r],light:p-.329*o[r],order:c-.121*z+.024*d-.091*i[r]})}return[...a.values()].sort((r,l)=>l.order-r.order)}var Pn=class{constructor(){this.seeds=y2(),this.colors=new Map,this.bead=g2(),this.mask=wr(se,se),this.ink=this.mask.getContext("2d"),this.field=this.ink.createImageData(se,se)}base(e,o,s){if(this.revision!==o.revision||this.texture!==o.data||this.id!==s){let[i,n]=Io[s],a=E(i,n,.368),r=parseInt(a.slice(1,3),16),l=parseInt(a.slice(3,5),16),c=parseInt(a.slice(5),16),f=this.field.data;for(let d=0;d<se;d++)for(let h=0;h<se;h++){let p=(d*se+h)*4,m=((se-1-d)*se+h)*4;f[p]=r,f[p+1]=l,f[p+2]=c,f[p+3]=255*(1-ze(.26,.89,o.data[m]/255))}this.ink.putImageData(this.field,0,0),this.revision=o.revision,this.texture=o.data,this.id=s}e.drawImage(this.mask,-1,-1,2,2)}*bake(e){let o=this.colors.get(e);for(o||(this.colors.size>=3&&this.colors.delete(this.colors.keys().next().value),this.colors.set(e,o=[]));o.length<12;)o.push(b2(Io[e],o.length/11)),yield}draw(e,o,s,i){if(this.colors.get(s)?.length!==12){let T=this.bake(s);for(;!T.next().done;);}let n=this.colors.get(s),a=yr(o.turn.x),r=gr(o.turn.x),l=o.sx*a,c=-o.sy*r,f=o.sx*r*Ao,d=o.sy*a*Ao,h=o.sz*is,p=Co+o.z*is,m=p+.037*h,{a:x,b:u,c:g,d:b,e:w,f:z}=e.getTransform(),y=o.finger.z,v=o.finger.x,k=o.finger.y,M=o.bee.x,C=o.bee.y;for(let T of this.seeds){let{k:A,x:q,y:D,bud:G,size:$}=T,W=1-ze(.061+.087*T.a,.81+.14*T.r,o.data[A]/255);if(W<.06)continue;let ne=o.data[A+1]/255,ge=(o.data[A+2]-128)/127,we=(o.data[A+3]-128)/127,ae=q-v,st=D-k,Ae=y?Fl(-15.1*(ae**2+st**2))*y:0,Ee=Fl(-19*((q-M)**2+(D-C)**2)),qt=gr(2.75*D+4.31*q-i*1.42),ft=(G?.034:T.dx)+qt*.119+ge*.66+2.278*Ae*ae+o.gust*.51,yo=(G?-.023:T.dy)+.117*yr(5.32*D+1.73*q-i*1.74)+we*.66+2.278*Ae*st,K=T.h*W,re=T.w*(1+.185*ne)*ze(.048,.529,W)*o.sx,qe=K*S(1-.592*ne-.172*(ft*ft+yo*yo),.154,1)+.044-.021*Ee*W,de=q*l+D*c,Me=m+q*f+D*d,it=K*ft*1.15+.094*G*T.ux*W,bt=K*yo*1.15+.094*G*T.uy*W,oo=it*l+bt*c,Yo=it*f+bt*d+(qe-.037)*h,bs=Dl(.009,Yo),_o=Math.sqrt(oo*oo+bs*bs),Ns=Dl(.78*re,_o*.5+re*.174),Z0=T.light+.067*qt-.308*Ee-.186*ne-.189*Ae,Y0=n[x2(S(Z0+.014)*11)],Fi=bs/_o,Di=-oo/_o;if(e.setTransform(x*Fi+g*Di,u*Fi+b*Di,x*Di-g*Fi,u*Di-b*Fi,x*de+g*Me+w,u*de+b*Me+z),e.drawImage(Y0,-re*(38/28),-_o,re*(92/28),Ns*(148/64)),$>.001&&W>.46){e.setTransform(x,u,g,b,w,z);let Vi=$*ze(.46,.927,W);e.drawImage(this.bead,de+oo-Vi,Me+Yo-Vi*.731,2*Vi,2*Vi)}}e.setTransform(x,u,g,b,w,z)}};function Vl(t,{c:e,ellipse:o,spot:s,sun:i,line:n,pad:a,flower:r,heart:l,star:c,glint:f,after:d}){let h=(T,A,q=.74,D=.55)=>a(new Path2D(T),A,q,D);function p(T,A,q,D=!1){e.save(),e.lineJoin=e.lineCap="round",e.lineWidth=q,e.strokeStyle=A,D&&e.setLineDash([.018,.032]),e.stroke(new Path2D(T)),e.restore()}function m(T,A,q=0,D=1){e.save(),e.translate(T,A),e.rotate(q),e.scale(D,D)}function x(T,A,q=1,D=.71){s(T,A,.056*q,.106*q,D,"#fff8e8"),s(T+.111*q,A-.067*q,.028*q,.033*q,D,"#fffcf0")}function u(T,A,q=0){a(o(T,A,.033,.072,q),i(T-.011,A-.017,.082,"#593443","#34112a","#220a1d"),.34,0),s(T-.008,A-.018,.009,.017,q,"#fff5d4")}function g(T,A,q,D){m(T,A,D,q),h("M0 0 Q-.012-.441.963-.048 Q.471.454 0 0",n(0,-.231,0,.224,"#ecff7a","#7cd33a","#25a24b","#107253"),.46,0),p("M.039 0Q.401-.019.783-.002","#efff915e",.041),e.restore()}let b=(T,A,q)=>i(T,A,q,"#ffb299","#ff655d","#f62146","#b80f39"),w=(T,A,q)=>i(T,A,q,"#ffd9ce","#ff86a7","#f34b82","#c5215b"),z=(T,A,q)=>i(T,A,q,"#fffba1","#ffdc35","#ffad09","#f5680e"),y=(T,A,q)=>i(T,A,q,"#ffffff","#fffef1","#ffe7cd","#e99781"),v=(T,A,q)=>i(T,A,q,"#fff","#fcfeff","#e3efff","#92badf"),k=(T,A,q)=>i(T,A,q,"#9df8fb","#2fd1f8","#1f8bf5","#564ace"),M=(T,A,q)=>i(T,A,q,"#ebffe0","#8dfbcd","#22d499","#188478");function C(T){let A=["#ff5079","#9f69ff","#18c7e6","#ffbe01","#fffed1"];for(let[q,[D,G,$]]of[[-.311,.03,-.83],[-.17,.091,.68],[.248,-.138,.27],[.05,.053,1.06],[.302,.082,-.75],[.14,-.059,-.54],[-.022,-.13,.55]].entries())a(o(D,T+G,.022,.06,$),A[q%5],.218,0)}if(t===0){m(0,.035,-.25),h("M0-.413C.581-.659.767-.047.331.439 Q.011.84-.319.463C-.763-.056-.552-.654 0-.413Z",b(-.204,-.231,.913),1,.84);for(let[T,A]of[4,5,4,3,2].entries())for(let q=0;q<A;q++){let D=(q-(A-1)*.5)*(.197-T*.011),G=-.185+T*.158-.384*D*D;D<-.13&&T===0||(s(D,G+.01,.033,.062,D*.94,"#b6042c80"),a(o(D,G,.023,.041,D*.94),"#ffdf77",.18,0))}x(-.304,-.216,1.11,.62);for(let[T,A]of[[.411,-2.76],[.342,-1.61],[.472,-.316],[.453,2.811],[.461,.414],[.323,1.54]])g(0,-.454,T,A);e.restore(),d.push(()=>{r(-.569,.409,.14,5),r(.566,-.503,.114,5)})}else if(t===1){m(-.006,-.018,.232),h("M-.76-.271 Q-.793-.388-.679-.37 L.675-.37 Q.794-.37.753-.227 C.588.831-.578.818-.76-.271Z",n(-.711,0,.656,.402,"#9cf043","#15c768","#09905b","#176945"),1,.86),h("M-.727-.308 Q-.736-.371-.66-.366 L.668-.366 Q.737-.37.713-.289 C.561.693-.565.708-.727-.308Z","#fff9ad",.37,.21),h("M-.68-.301 Q-.696-.371-.628-.369 L.626-.369 Q.692-.373.662-.285 C.481.59-.51.598-.68-.301Z",b(-.308,-.154,.915),.633,.85);for(let[T,A,q]of[[-.441,-.202,-.4],[-.242,-.015,-.35],[0,.113,0],[.242,-.015,.39],[.441,-.202,.49],[-.111,-.182,-.16],[.111,-.182,.136]])u(T,A,q);p("M-.598-.282 L-.199-.282","#ffecd982",.037),e.restore(),f(-.568,.416,.16),f(.46,-.569,.166)}else if(t===2){m(-.049,.067,.113),g(.142,-.465,.547,-.361),g(.168,-.452,.292,-1.151),a(o(0,0,.596),z(-.186,-.313,.994),.96,1),a(o(0,0,.531),y(-.172,-.26,1.08),.56,0);for(let T=0;T<9;T++){let A=T*V/9;m(0,0,A),h("M.087-.012Q.049-.03.068-.066L.299-.27Q.362-.327.399-.251Q.47-.141.466-.065Q.468-.01.417-.012Z",n(.026,0,.475,0,"#fff885",T%2?"#ffc117":"#ffaf14","#ff9216"),.477,.42),p("M.166-.061L.392-.104 M.153-.087L.343-.212","#fff4a572",.018,!0),e.restore()}e.restore(),f(-.643,-.421,.154),f(.56,.475,.193)}else if(t===3){m(.005,.006,.189);let T=new Path2D("M-.376-.066L.376-.066L.061.688Q.013.793-.057.688Z");a(T,n(-.35,0,.364,0,"#dd731e","#ffc974","#f79936","#ae4816"),.845,1),e.save(),e.clip(T);for(let A=-4;A<5;A++)for(let q of[-1,1]){let D=A*.157;p("M-.4 "+D+"l.8 "+q*.806,"#a33c2355",.041),p("M-.4 "+(D-.017)+"l.8 "+q*.806,"#ffe49a",.022)}e.restore(),a(o(.074,-.413,.357,.321),w(-.054,-.562,.469),.931,.952),h("M-.447-.071 C-.44-.489.194-.613.31-.245C.508-.215.494.102.338.077 C.197.023.311.272.148.225 C.054.196.118.026-.057.098Q-.195.181-.243.066C-.337.157-.546.123-.447-.071Z",M(-.211,-.212,.681),.943,.85),x(-.17,-.537,.774),C(-.156),e.restore(),f(.55,.294,.169),f(-.63,-.148,.19)}else if(t===4){let T=new Path2D("M-.508-.04L.5-.04L.385.497 Q.364.648-.001.653Q-.369.648-.393.53Z");a(T,w(-.167,.161,.698),.962,.88),e.save(),e.clip(T);for(let A=-3;A<=3;A++)a(o(A*.139,.314,.059,.356,.081*A),n(A*.139-.061,0,A*.139+.061,0,"#e9406a","#ec476e","#ff9bae","#fb4e70"),.415,0);e.restore(),h("M-.479.079 C-.703.04-.612-.253-.421-.273 Q-.432-.464-.197-.487 Q-.197-.676.018-.639C.088-.57.315-.583.307-.413 Q.495-.414.457-.245 C.707-.16.591.204.368.105 Q.147.225 0 .102 Q-.169.251-.297.1Q-.414.166-.479.079Z",y(-.156,-.273,.693),1,.79),p("M-.41-.268 Q-.224-.149.309-.298M-.111-.43 Q.037-.383.272-.408","#e48a6263",.035),a(o(0,-.549,.179),b(-.052,-.603,.243),.696,.47),x(-.065,-.624,.485),g(.08,-.646,.292,-.255),C(-.086),l(-.006,.368,.185),f(-.591,-.48,.161),f(.62,.397,.151)}else if(t===5){m(-.071,-.15,-.678),p("M-.08-.163 L.663-.163","#7a371c",.123),p("M-.08-.176 L.657-.176","#e0953e",.073);for(let T=0;T<4;T++)a(o(.528+.087*T,-.162,.069,.181-(T-1.5)**2*.018),z(.53,-.26,.363),.467,0);e.restore(),h("M-.391-.328C-.3-.161-.728-.025-.502.446Q-.436.67.008.663Q.474.664.535.393C.72-.082.309-.173.408-.328Z",n(-.606,.3,.557,.412,"#9f3930","#ff9954","#fa5d30","#ad2821"),.986,.88),a(o(0,.262,.337,.289),y(-.109,.204,.563),.626,.728),r(.003,.253,.246,6),h("M-.447-.429 Q0-.503.442-.429 C.619-.395.516-.193.431-.197Q-.004-.137-.423-.197C-.534-.203-.608-.398-.447-.429Z",z(-.169,-.355,.728),.74,.879),h("M-.461-.362Q0-.433.425-.33Q.581-.215.408-.188C.259-.196.407.091.271.079C.173.071.249-.209.126-.186Q.043-.072-.021-.171C-.213-.278-.139-.06-.247-.081C-.367-.107-.204-.259-.389-.23Q-.555-.229-.461-.362Z",z(-.274,-.323,.883),.472,.14),p("M-.39-.307 Q-.113-.346.087-.306","#fff6ae",.035),f(-.555,-.556,.177)}else if(t===6)m(0,.021,.073),a(c(0,0,.891,11),z(-.243,-.324,.852),.885,.73),a(o(0,0,.465),z(-.139,-.175,.66),1,.96),x(-.2,-.234,1.346),e.restore(),f(.564,.565,.13),f(-.54,-.582,.146);else if(t===7){m(-.082,-.074,-.32),h("M0-.647L.507-.217L0 .526L-.521-.217Z",y(0,-.081,.73),.984,1);let T=["0-.599",".469-.222","0 .481","-.483-.222"],A=[z(.145,-.408,.357),b(.119,-.114,.523),k(-.192,-.134,.556),w(-.234,-.467,.424)];for(let q=0;q<4;q++)h("M0-.22L"+T[q]+"L"+T[(q+1)%4]+"Z",A[q],.52,.68);p("M0-.579V.464M-.45-.222H.45","#fff6d8",.026),a(o(0,-.222,.061),y(-.015,-.238,.094),.429,0),e.restore(),d.push(()=>{p("M.083.398 C.287.938.575.138.756.561","#934376",.035),p("M.087.393 C.283.927.578.132.76.556","#fff5c6",.021);for(let[q,D,G,$]of[[.219,.55,-.36,0],[.513,.422,-.311,1],[.719,.484,-.4,2]])m(q,D,G,.116),h("M0 0Q-1.1-1.4-1 .82Q-.73 1 0 0Q.94 1.3 1 .48Q1.28-.917.76-.87Z",A[$],.258,0),e.restore();f(.567,-.412,.19),f(-.521,.428,.139)})}else if(t===8){m(0,-.181,.035),p("M-.207.253 L-.143.723 H.13L.203.253","#824658",.054),p("M-.208.251 L-.151.723 H.121L.195.253","#ffde96",.027),h("M-.186.644Q0 .618.188.644L.146.873 Q0 .936-.152.873Z",z(-.06,.685,.295),.679,.467),p("M-.131.714L.142.708M-.12.8L.122.8","#ffeda2",.028,!0),h("M-.16.526C-.27.347-.559.23-.586-.08C-.624-.706.562-.775.579-.109C.585.158.296.338.151.526Z",w(-.296,-.253,.935),.98,.95);for(let A of[-1,1])e.save(),e.scale(A,1),h("M0-.551C.391-.491.49.037.094.482L-.006.486Z",y(.151,-.236,.742),.533,.53),e.restore();h("M0-.545C.254-.539.214.201.029.5Q.006.526-.03.507C-.231.141-.252-.493 0-.545Z",b(-.089,-.243,.78),.58,.75),x(-.391,-.286,.812),a(o(0,.513,.191,.061),w(-.066,.498,.246),.48,0),e.restore(),f(-.51,.421,.17),f(.576,.214,.134)}else if(t===9){for(let[T,A]of[[-.406,.388],[-.143,.53],[.127,.398],[.383,.498]])m(T,A,.361,.118),h("M0-1.28Q-1.38.124-.52.83C.499 1.742 1.276.094 0-1.28Z",k(-.215,-.129,1.432),.436,0),s(-.25,.15,.093,.243,.24,"#e0ffff"),e.restore();h("M-.506.186C-.91.157-.814-.436-.417-.396 C-.281-.824.261-.876.404-.442C.804-.477.927.096.516.169 C.409.261.223.241.19.203Q-.02.364-.21.21Q-.445.299-.506.186Z",v(-.211,-.369,.915),.991,.927),p("M-.378-.243C-.358-.415-.187-.59-.049-.57","#fff",.064),f(-.65,-.535,.119),f(.58,-.622,.126)}else if(t===10)m(.007,.026,-.459),a(o(0,0,.838,.225),n(-.76,-.21,.841,.186,"#f64689","#ffefa1","#f7826c"),.687,.753),a(o(0,0,.532),k(-.163,-.214,.79),1,.971),e.save(),e.clip(o(0,0,.526)),p("M-.557-.304Q-.018-.178.548-.31 M-.294.335 Q0 .422.422.314","#6c4aee6b",.084),p("M-.582-.408Q.037-.283.534-.446 M-.561-.207 Q0-.046.538-.247","#9cfdff7b",.044),e.restore(),h("M-.811-.031Q-.764.124-.011.109Q.686.117.81-.021C1.057.3-.878.363-.811-.031Z",n(0,.082,.013,.241,"#fff6af","#ffcd4e","#ff7638"),.69,.45),x(-.167,-.314,.911),e.restore(),f(.548,.428,.194),f(-.647,-.426,.173),f(-.399,-.654,.091);else{m(.026,.026,-.4);for(let[T,A]of["#726aff","#20cdec","#ffec77","#ff903b","#fa4776"].entries()){let q=.27-T*.118;h("M.246 "+q+"q-.586-.102-1.01.01 q.41-.212 1.015-.146Z",A,.436,0),p("M.241 "+(q-.094)+"q-.399-.061-.679.009","#fff9df82",.012,!0)}m(.25,-.059,.586),a(c(0,0,.606,5),z(-.098,-.09,.527),.963,.85),x(-.138,-.126,.752),e.restore(),e.restore(),f(-.449,.579,.17),f(-.534,-.451,.146),f(-.347,-.624,.1),f(.561,.364,.126)}}var Bl=[[-.208,.146,.322,-.149],[0,.342,.239,0],[-.246,.082,.314,-.042],[.006,.085,.379,.023],[-.005,.251,.327,.024],[0,-.121,.179,0]];function Xl(t,e){let{c:o,ellipse:s,spot:i,sun:n,line:a,pad:r,heart:l,star:c,glint:f,after:d}=e,h=(v,k,M=.67,C=.5)=>r(new Path2D(v),k,M,C),p=(v,k,M)=>{o.save(),o.lineCap=o.lineJoin="round",o.strokeStyle=k,o.lineWidth=M,o.stroke(new Path2D(v)),o.restore()};function m(v,k=0,M=0,C=0){o.save(),o.translate(k,M),o.rotate(C),o.scale(v,1)}let x=(v,k,M)=>n(v,k,M,"#ffffff","#ddffff","#aaf2ff","#73c1ed"),u=(v,k,M)=>n(v,k,M,"#ffffff","#fffef1","#ffe9c9","#e3ad93"),g=(v,k,M)=>n(v,k,M,"#fff598","#ffe332","#ffba0a","#f38b12"),b=(v,k,M)=>n(v,k,M,"#ffc6b2","#ff7e88","#ff4376","#c72559"),w=(v,k,M)=>n(v,k,M,"#643849","#522739","#3e1d2e","#321329"),z=(v,k,M=.036)=>{r(s(v,k,M),w(v-M*.35,k-M*.35,M*1.39),.319,0),i(v-M*.297,k-M*.276,M*.217,M*.202,0,"#fff2de")},y=(v,k="#ffffeaab")=>{o.save(),o.setLineDash([.018,.024]),p(v,k,.012),o.restore()};if(t===0){m(1,-.017,.039,-.149);for(let M=0;M<2;++M){m(1,M?.39:.109,M?-.348:-.43,M?1.02:.313);let q=s(0,0,.162,.304);r(q,x(-.058,-.127,.427),.637,0),p("M0 .251 Q-.068-.03 .0-.23 M-.027 .116 Q.086-.017.121-.086","#fcfff0",.021),y("M.017.263 C-.199.187-.162-.221-.009-.265 C.143-.284.195.143.017.263"),o.restore()}h("M.39-.072 Q.572-.054.712.036Q.631.149.382.17Z","#482132",.462,0);for(let M of[-1,1])r(s(.131+M*.213,.394,.091,.142,M*-.52),w(.074,.359,.344),.51,0);let v=s(.135,.061,.462,.391,-.04);r(v,g(.007,-.133,.607),.961,.83),o.save(),o.clip(v);let k=w(.077,-.155,.649);for(let M of[.098,.411])m(1,M,0),h("M-.137-.422 Q.149 .038-.131 .536 L.013 .56 Q.351-.021.021-.476Z",k,.378,0),y("M-.001-.266 Q.157.054-.02.396","#ffdc976e"),o.restore();o.restore();for(let M of[-1,1])m(M,-.206,-.198),p("M.089.073Q.058-.134.204-.237","#4e2732",.032),z(.204,-.237,.056),o.restore();r(s(-.216,.071,.431,.4),g(-.327,-.137,.616),1.04,.984),i(-.394,-.173,.084,.032,-.532,"#fff8c1"),i(-.275,-.214,.024,.019,-.192,"#fff8c1"),o.restore(),f(-.671,-.367,.131),f(.557,.548,.162)}else if(t===1){for(let C of[-1,1])m(C),r(s(.387,.372,.136,.279,.858),a(.236,.573,.615,.218,"#24804c","#68ba31","#beef4f"),.528,.53),p("M.232.507Q.352.367.534.278","#edff979f",.018),o.restore();h("M-.651.019 Q0-.025.655.017 C.683.354-.661.352-.651.019Z",a(0,.01,0,.256,"#ab5443","#ffb174","#ffdb94"),.59,.721),h("M-.232.055 Q0-.037.237.069 C.247.268.592.697 .006.688 C-.585.68-.256.259-.232.055Z",u(-.062,.359,.453),.95,.96),h("M-.671.032C-.724-.294-.414-.716.032-.703 C.472-.69.737-.277.671.044 C.623.266.404.128-.036.143 C-.433.154-.624.277-.671.032Z",n(-.193,-.455,.913,"#ffad7e","#ff6546","#f63940","#bc143b"),1.12,.964),[[-.44,-.184,.109,.139,.439],[-.132,-.524,.127,.081,-.33],[.038,-.183,.15,.139,0],[.311,-.438,.094,.068,.441],[.512,-.146,.079,.114,-.32],[-.226,.029,.051,.048,.15],[.281,.017,.051,.042,0]].forEach(([C,T,A,q,D])=>r(s(C,T,A,q,D),u(C-.041,T-.041,A*1.51),.318,0)),y("M-.592.113 Q-.118.054.57.099","#fff7b2"),f(-.583,-.525,.125),f(.676,.515,.12)}else if(t===2){let v="M-.748.131 C-.757-.528.024-.552.239-.114 Q.342.122.489.059 Q.268-.096.341-.349 Q.497-.315.574-.19 Q.676-.346.824-.342 C.859-.141.781-.019.643.054 C.518.558-.045.722-.481.534 Q-.74.426-.748.131Z",k=n(-.349,-.296,.944,"#a9f7fb","#39d7e8","#167cda","#4557be");h(v,k,1.067,.917),o.save(),o.clip(new Path2D(v)),h("M-.81.268 Q-.48.389-.183.341 Q.418.291.662.019 Q.332.773-.449.594 Q-.772.551-.81.268Z",a(-.089,.279,.044,.564,"#fffede","#fffff6","#aee7fb"),.423,0);for(let M=0;M<5;M++)m(1,M*.135-.531,0),p("M.064.339 Q.065.585.143.599","#7ecdee8a",.011),o.restore();y("M-.669.357 Q-.107.526.462.229","#66b3d98c"),o.restore(),h("M.089.132 C.23.216.272.361.177.412 Q.041.448-.02.279Z",k,.646,.7);for(let[M,C,T]of[[-.282,-.632,.096],[-.094,-.536,.066],[-.447,-.52,.061]])m(1,M,C,(M+.294)*3.92),h("M0 .132Q-"+T+".034 -"+T+"-.024 A"+T+" "+T+" 0 0 1 "+T+"-.024Q"+T+" .046 0 .132Z",x(-.036,-.035,.162),.349,0),o.restore();i(-.468,-.237,.11,.039,-.371,"#cdfdff"),i(-.312,-.266,.027,.019,0,"#efffff"),f(.589,.47,.144),f(.072,-.568,.102)}else if(t===3){let v=n(-.209,-.294,.946,"#ffe58c","#ffb646","#ff8e16","#e55712"),k=n(-.176,-.532,.842,"#ff9939","#ef5719","#ca4018","#9c3026"),M="M-.614-.073 C-.646-.314-.662-.678-.536-.691 Q-.461-.697-.268-.435 Q.002-.523.262-.447 C.45-.694.536-.746.602-.597Q.676-.441.598-.092 C.797.413.342.607-.038.594 C-.583.604-.812.309-.614-.073Z";h(M,v,1.039,.927);for(let C of[-1,1]){m(C),h("M.345-.37Q.456-.552.531-.556 Q.573-.457.526-.205Z",a(.477,-.56,.41,-.271,"#ff957a","#ff6965","#ffbbbb"),.402,.21),o.save(),o.clip(new Path2D(M));for(let[T,A,q,D]of[[.61,.049,.296,.103],[.588,.226,-.029,.126],[.164,-.446,.186,.139]])r(s(T,A,D,D*.347,q+(A<0?1.58:0)),k,.211,0);o.restore(),o.restore()}r(s(0,-.352,.061,.14),k,.221,0),h("M-.514.252 C-.445.112-.207.216-.12.006 Q0-.223.133.013 C.237.216.421.122.508.232 Q.533.495.066.528 Q-.45.538-.514.252Z",u(-.099,.221,.523),.639,.877);for(let C of[-1,1]){m(C),d.push(()=>{m(C),p("M.412.256 Q.639.276.764.357 M.438.163Q.613.122.748.139","#763928",.021),o.restore()});let T=s(.314,.496,.194,.157,-.129);r(T,u(.258,.44,.256),.794,.689);for(let A=0;A<2;A++){let q=.259+.111*A;p("M"+q+" .533v.069","#cd9878a3",.018)}o.restore()}l(-.746,-.32,.087),l(.663,.589,.088)}else if(t===4){for(let v of[-1,1]){let k=v===1?.374:-.146;m(1,.26*v,-.29,k),r(s(0,0,.186,.493),u(-.059,-.077,.589),.822,.83),r(s(0,.012,.1,.35),a(0,-.373,0,.344,"#ff99a3","#ffbcc4","#ffd3cf"),.392,.468),o.restore()}r(s(0,.208,.595,.446),u(-.143,-.004,.773),1.091,.826),r(c(.356,-.246,.183,5),g(.338,-.285,.237),.618,.671),i(.311,-.321,.026,.014,-.41,"#fff7db");for(let v of[-1,1]){m(v);let k=s(.275,.546,.148,.113,-.174);r(k,u(.194,.517,.223),.762,.493),o.restore()}f(-.656,-.372,.146),f(.68,.311,.076),f(-.71,-.094,.073)}else{let v="M.065-.111 C.139-.311.628-.902.822-.458 C.921-.23.707.124.391.176Q.136.231.065-.111Z",k="M.044.055Q.249-.057.594.118 C.774.262.581.732.319.662 Q.047.579.044.055Z";for(let M of[-1,1]){m(M),h(k,a(.124,-.016,.397,.729,"#5746b8","#9751d4","#ba61e8","#624ace"),.98,.938),r(s(.366,.362,.169,.237,-.732),x(.329,.312,.293),.527,.882),l(.377,.376,.112),h(v,n(.529,-.169,.541,"#ffac83","#ff7784","#ee3977","#ba204f"),1,.857),h("M.158-.05 Q.479-.573.659-.462 C.821-.379.598-.041.423.037 Q.279.139.158-.05Z",g(.485,-.278,.362),.436,.839),r(s(.48,-.218,.107,.174,.68),b(.443,-.259,.238),.529,.63);for(let[C,T,A]of[[.742,-.373,.029],[.72,-.248,.019],[.598,.312,.027],[.695,-.153,.014]])i(C,T,A,A,0,"#fffddd");p("M.061-.219Q.026-.465.163-.573","#633045",.023),z(.166,-.582,.048),o.restore()}r(s(0,.235,.136,.298),w(-.074,.138,.432),.837,.669);for(let[M,C]of[[.366,.121],[.239,.141],[.126,.15]])r(s(0,M,C,.068),g(-.054,M-.024,.206),.338,0);r(s(0,-.119,.237,.232),g(-.063,-.197,.333),.94,.791)}}var{sin:Fo,cos:kr,PI:Sr,atan2:w2,hypot:zr,round:k2,min:z2,max:Mr}=Math,as=(t,e,o)=>t+o*(e-t),M2=(t,e)=>(t%e+e)%e,Rl=.541,Tr=.19,xi=1.482;function Ul(t,e){let o=Mr(1,Math.floor(e/192)),s=e/o|0,i=s+1,n=new Uint8Array(s*s);for(let v=0;v<s;v++)for(let k=0;k<s;k++){let M=e-1-v*o-(o>>1),C=k*o+(o>>1);n[k+v*s]=t[(M*e+C)*4+3]>=234?1:0}let a=new Map,r=(v,k)=>{let M=a.get(v);M?M.push(k):a.set(v,[k])};for(let v=0;v<s;v++)for(let k=0;k<s;k++){let M=k+v*s,C=k+v*i;n[M]&&((v===0||!n[M-s])&&r(C,C+1),(k===s-1||!n[M+1])&&r(C+1,C+1+i),(v===s-1||!n[M+s])&&r(C+1+i,C+i),(k===0||!n[M-1])&&r(C+i,C))}let l=[],c=0;for(;a.size;){let v=a.keys().next().value,k=[],M=v,C=0;do{let T=M%i,A=M/i|0;k.push([T*2/s-1,A*2/s-1]);let q=a.get(M);if(!q)break;let D=q.pop();q.length||a.delete(M),C+=T*(D/i|0)-D%i*A,M=D}while(M!==v);C>c&&(l=k,c=C)}if(l.length<6)return null;let f=(v,k)=>v.map((M,C)=>{let T=0,A=0;for(let q=-k;q<=k;q++){let D=M2(C+q,v.length);T+=v[D][0],A+=v[D][1]}return[T/(2*k+1),A/(2*k+1)]}),d=f(f(l,2),2),h=0,p=100;for(let v=0;v<d.length;v++){let[k,M]=d[v],C=zr(k-kr(Rl)*.784,M-Fo(Rl)*.784);C<p&&(h=v,p=C)}let m=[...d.slice(h),...d.slice(0,h+1)],x=[0],u=0;for(let v=1;v<m.length;v++)u+=zr(m[v][0]-m[v-1][0],m[v][1]-m[v-1][1]),x.push(u);let g=S(k2(u/.074),16,161),b=u/g,w=1,z=[];for(let v=0;v<g;v++){let k=v*b;for(;x[w]<k;)w++;let M=(k-x[w-1])/Mr(1e-6,x[w]-x[w-1]),C=m[w-1],T=m[w];z.push([as(C[0],T[0],M),as(C[1],T[1],M)])}return{points:z.map(([v,k],M)=>{let[C,T]=z[(M+g-1)%g],[A,q]=z[(M+1)%g],D=w2(q-T,A-C);return{x:v-Fo(D)*.012,y:k+kr(D)*.012,a:D}}),interval:b,count:g}}var T2=t=>t-.031*Fo(V*t);function jn(t){let e=t.time-t.filled;if(t.reduced||t.phase==="mow")return null;let o=t.phase==="grow"?1-ze(0,.19,t.time-t.started):1;if(o<.001)return null;let s=S((e-Tr)/(xi-Tr)),i=T2(s),n=ze(.095,.26,e)*(1-ze(xi-.053,xi+.089,e))*o,a=Fo(Sr*S((e-xi+.057)/.256))**2*o;return{progress:i,show:n,knot:o,flare:a,t:e}}function In(t,e){let o=e.progress*t.count,s=Math.floor(o),i=o-s,n=t.points[s%t.count],a=t.points[(s+1)%t.count];return{x:as(n.x,a.x,i),y:as(n.y,a.y,i)}}function Ln(t,e,o){let s=t.points[o],i=(e.progress-o/t.count)*(xi-Tr);if(i<-.004)return null;let n=ze(-.004,.053,i)*e.knot,a=Fo(Sr*S(i/.153)),r=1-ze(.019,.317,i);return{x:s.x,y:s.y,a:s.a,length:t.interval*(.346+.066*a)*n,width:(.0147+.0058*a)*n,height:.085+.039*a,glint:r}}function Fn(t,e,o){let s=t.bee,i=e.show,n=t.time,a=[s.x+.016,s.y-.047,s.z-.034],r=[o.x,o.y,.106+.049*e.flare],l=zr(r[0]-a[0],r[1]-a[1],r[2]-a[2]),c=z2(.147,l*.23)*i;return f=>{let d=S(f+(1-i)*(1-f)),h=Fo(Sr*d);return[as(a[0],r[0],d)+h*c*.167*kr(n*13.1+d*6.3),as(a[1],r[1],d)+h*c*.138*Fo(n*11.3+d*5.1),Mr(.096,as(a[2],r[2],d)-h*c*(.713+.146*Fo(n*17.1-.371*d)))]}}function S2(t){let e=typeof document>"u"?new OffscreenCanvas(512,512):document.createElement("canvas");e.width=e.height=512;let o=e.getContext("2d",{willReadFrequently:!0});o.translate(256,256),o.scale(256,256);let s=(u,g)=>{o.fillStyle=g,o.fill(u)};function i(u,g,b,w=b,z=0){let y=new Path2D;return y.ellipse(u,g,b,w,z,0,V),y}function n(u,g,b,w,z,y){s(i(u,g,b,w,z),y)}function a(u,g){return g.forEach((b,w)=>u.addColorStop(w/(g.length-1),b)),u}let r=(u,g,b,...w)=>a(o.createRadialGradient(u,g,0,u,g,b),w),l=(u,g,b,w,...z)=>a(o.createLinearGradient(u,g,b,w),z);function c(u,g,b=1,w=.75){o.save(),o.shadowColor="#401a315e",o.shadowOffsetX=2.1*b,o.shadowOffsetY=5.7*b,o.shadowBlur=7.8*b,s(u,g),o.shadowColor="#48132678",o.shadowOffsetY=2.44*b,o.shadowBlur=3.5*b,o.shadowOffsetX=.82*b,s(u,g),o.shadowColor="transparent",o.shadowBlur=o.shadowOffsetX=o.shadowOffsetY=0,o.clip(u),o.lineJoin=o.lineCap="round",o.strokeStyle="#51111e21",o.lineWidth=.089*b,o.stroke(u),o.strokeStyle="#550b132a",o.lineWidth=.038*b,o.stroke(u),o.strokeStyle="#fff6cb52",o.lineWidth=.016*b,o.stroke(u),w>.01&&(o.save(),o.scale(.945,.945),o.setLineDash([.022,.029]),o.lineWidth=.011*b,o.strokeStyle="rgba(255,252,222,"+w*.76+")",o.stroke(u),o.restore()),o.restore()}function f(u,g,b,w=7){o.save(),o.translate(u,g),o.scale(b,b);for(let y=0;y<w;y++){let v=V*y/w-1.48;o.save(),o.rotate(v);let k=i(.548,0,.469,.268),M=r(.61-.18*Math.cos(v+.73),.057*Math.sin(v+.73),.483,"#ffffff","#fffef4","#fff7db","#edc6a0");c(k,M,.789*Math.sqrt(b),0),o.translate(.548,0),o.scale(.904,.81),o.lineCap="round",o.lineWidth=.021,o.setLineDash([.042,.061]),o.strokeStyle="#f2c19398",o.stroke(i(0,0,.469,.268)),o.restore()}let z=i(0,0,.372);c(z,r(-.111,-.148,.511,"#fff581","#ffe334","#ffbc09","#ef7905"),1.09*Math.sqrt(b),.612),n(-.122,-.153,.077,.045,-.636,"#fff9b2"),n(.011,-.217,.038,.021,-.056,"#fff9b2"),o.restore()}function d(u,g,b,w=4){let z=new Path2D,y=[];for(let k=0;k<w*2;k++){let M=V*k/(w*2),C=k%2?(w===4?.264:.54)*b:b;y.push([u+Math.sin(M)*C,g-Math.cos(M)*C])}let v=(k,M,C)=>[k[0]+(M[0]-k[0])*C,k[1]+(M[1]-k[1])*C];return z.moveTo(...v(y[0],y.at(-1),.253)),y.forEach((k,M)=>{let C=y[(M+1)%y.length];z.quadraticCurveTo(...k,...v(k,C,M%2?.162:.253)),z.lineTo(...v(C,k,M%2?.253:.162))}),z.closePath(),z}function h(u,g,b){c(d(u,g,b),"#fffcce",.216,0)}function p(u,g,b){o.save(),o.translate(u,g),o.scale(b,b);let w=new Path2D("M0-.47 C-.439-1.04-1.153-.669-.839-.066 Q-.612.386 0 .808 Q.541.451.839-.066 C1.18-.709.404-1.038 0-.47Z");c(w,l(-.31,-.717,.182,.815,"#ff9aa8","#ff536c","#fb2755","#c31844"),1.127*Math.sqrt(b),.926),o.clip(w),n(.41,-.355,.451,.466,0,r(.423,-.375,.43,"#ffd5c896","#ffbeac00")),n(-.447,-.274,.471,.482,0,r(-.44,-.296,.45,"#ffdfce99","#ffbeac00")),n(-.489,-.454,.115,.188,.805,"#fff1e1"),n(-.262,-.527,.042,.054,.294,"#fff2da"),o.restore()}let m=[];if(t>=12)Vl(t-12,{c:o,ellipse:i,spot:n,sun:r,line:l,pad:c,flower:f,heart:p,star:d,glint:h,after:m});else if(t>=6)Xl(t-6,{c:o,ellipse:i,spot:n,sun:r,line:l,pad:c,heart:p,star:d,glint:h,after:m});else if(t===0)f(0,.028,.634),f(-.672,-.59,.134,5),f(.603,.613,.161,6);else if(t===1)p(0,.048,.761),p(-.657,.567,.131),p(.648,-.627,.108);else if(t===2)c(d(0,.042,.859,5),r(-.188,-.218,.961,"#fff476","#ffe028","#ffca04","#f68300"),1.03,1),h(-.116,-.11,.269),h(-.66,-.582,.157),h(.691,.514,.17),n(.574,-.488,.049,.049,0,"#fff9db");else if(t===3){c(new Path2D("M-.365.243 Q.064-.303.071-.735 Q.341-.154.352.276 L.24.28 Q.267-.069.104-.475 Q.037-.116-.263.274Z"),l(0,-.745,0,.228,"#406322","#7eab38","#547c23"),.519,0);for(let u of[-1,1])o.save(),o.translate(.09+.343*u,-.514),o.rotate(.408*u),c(i(0,0,.302,.146),l(-.06,-.167,.05,.157,"#b9e74a","#62ba33","#247134"),.579,0),o.fillStyle="#fffe965f",o.beginPath(),o.ellipse(0,0,.248,.011,0,0,V),o.fill(),o.restore(),o.save(),o.translate(.318*u,.046*u+.238),c(i(0,0,.344),r(-.121,-.113,.49,"#ff796a","#ff3047","#f31548","#b41c40"),.96,.739),n(-.13,-.124,.061,.099,.827,"#ffeade"),n(.019,-.167,.023,.025,0,"#fff3da"),o.restore()}else if(t===4){o.save(),o.translate(-.049,0),o.rotate(-.328);let u=new Path2D("M.122-.643C-.782-.835-.984.464-.198.653C.237.757.621.49.674.102C.175.396-.271-.143.122-.643Z");c(u,r(-.29,-.224,.956,"#fff48a","#ffe42f","#ffcf09","#f1980d"),1.026,1),n(-.476,.226,.107,.114,0,"#f6ae176e"),n(-.263,.469,.057,.057,0,"#efa1087c"),h(.394,-.343,.306),h(.665,-.073,.156),h(.488,-.612,.117),o.restore()}else{o.save(),o.translate(0,.259),o.lineCap="round",["#fa315a","#ff8621","#ffde02","#54ce51","#36b2ff","#9665e8"].forEach((g,b)=>{let w=.712-b*.101,z=new Path2D;z.arc(0,0,w+.064,Math.PI,V),z.arc(0,0,w-.056,V,Math.PI,!0),z.closePath(),c(z,g,.416,0);let y=new Path2D;y.arc(0,0,w+.031,Math.PI,V),o.strokeStyle="#fff6e369",o.lineWidth=.019,o.stroke(y)}),o.restore();for(let g of[-1,1]){o.save(),o.translate(g*.556,.256);let b=new Path2D("M-.183.142C-.406.122-.394-.136-.194-.139C-.122-.366.151-.318.176-.158C.403-.174.433.14.183.142Z");c(b,l(0,-.25,.048,.142,"#ffffff","#fffff9","#eeecff","#b8c8fa"),.749,.791),o.restore()}h(-.578,-.561,.164),h(.259,.622,.179)}let x=Ul(o.getImageData(0,0,512,512).data,512);for(let u of m)u();return{canvas:e,seam:x}}function Cr(t,e){let{canvas:o,seam:s}=e||S2(t);return{image:o,userData:{seam:s},dispose(){this.texture?.dispose()}}}var bi=new Set,Et=new Map,Bn,Dn,rs=null,Vn=null,Pr,Ar=!!(globalThis.Worker&&globalThis.OffscreenCanvas);function qr(){clearTimeout(Pr),rs?.terminate(),Vn&&URL.revokeObjectURL(Vn),rs=Vn=null,bi.clear()}function Gl(t,e){if(!Et.has(t)){if(Et.size>=3){let o=Et.keys().next().value;Et.get(o).dispose(),Et.delete(o)}Et.set(t,e)}}function C2({data:t}){let{kind:e,id:o,image:s,seam:i}=t;if(bi.delete(e+o),s)if(e==="patch")if(Et.has(o))s.close?.();else{let n=document.createElement("canvas");n.width=s.width,n.height=s.height;let a=n.getContext("bitmaprenderer");a?a.transferFromImageBitmap(s):(n.getContext("2d").drawImage(s,0,0),s.close?.()),Gl(o,Cr(o,{canvas:n,seam:i}))}else Bn?Bn(o,s):s.close?.();bi.size||(Pr=setTimeout(qr,2e4))}function Zl(t,e){if(!(!Ar||bi.has(t+e))){clearTimeout(Pr);try{if(!rs){let o="./ink.js?v=49f40c903c07",s=o.startsWith("./")?o:Vn=URL.createObjectURL(new Blob([o],{type:"text/javascript"}));rs=new Worker(s),rs.onmessage=C2,rs.onerror=()=>{Ar=!1,qr()}}bi.add(t+e),rs.postMessage({kind:t,id:e})}catch{qr(),Ar=!1}}}function Bs(t){if(!Bn){Dn=t;return}Et.has(t)||Zl("patch",t)}function Yl(t,e){Bn=e,Bs(t.lawn.id+6*(t.lawn.style??+!!t.lawn.pals)),Dn!=null&&(Bs(Dn),Dn=null);for(let o of[0,1,2,6,3,4,5])Zl("charm",o)}function Xn(t){let e=Et.get(t);return e?Et.delete(t):e=Cr(t),Gl(t,e),e}var Nt=192,Rn;function jr(){if(Rn)return Rn;let t=document.createElement("canvas");t.width=Nt*4,t.height=Nt*2;let e=t.getContext("2d");function o(n,a,r,l,c,f=0){e.beginPath(),e.ellipse(n,a,r,l,f,0,V),e.fillStyle=c,e.fill()}let s="#381829";function i(n,a,r,l,c,f,d=.086){e.lineWidth=d,e.lineCap="round",e.strokeStyle=s,e.beginPath(),e.moveTo(n,a),e.quadraticCurveTo(r,l,c,f),e.stroke()}for(let n=0;n<8;n++){let a=n===3||n===4,r=n===2||n===6,l=n===5||n===7;e.save(),e.translate(Nt*(n%4+.5),Nt*((n>>2)+.5)),e.scale(Nt/2,Nt/2);for(let c of[-1,1]){let f=.436*c;e.save(),e.translate(.655*c,.137),e.scale(1,.778);let d=e.createRadialGradient(0,0,.046,0,0,.272);if(d.addColorStop(0,"#fc686cce"),d.addColorStop(.53,"#f759638f"),d.addColorStop(1,"#ed565700"),o(0,0,.277,.277,d),e.restore(),o(.628*c,.149,.015,.048,"#ffdec7c4",.443),o(.679*c,.132,.015,.048,"#ffdec7c4",.443),l)i(f-.126,-.078,f,.087,f+.126,-.078,.074);else if(r||a&&c===(n===3?1:-1))i(f-.116,-.038,f,-.266,f+.116,-.038);else{let h=n===1?.112:.174,p=e.createLinearGradient(0,-.23,0,.067);p.addColorStop(0,"#64363c"),p.addColorStop(.68,"#240e16"),p.addColorStop(1,"#602937"),o(f,-.089,.111,h,p),o(f-.036,-.089-.429*h,.037,h*.242,"#fffde2"),n!==1&&o(f+.036,-.041,.022,.022,"#fbd6bc")}}n===6?(o(0,.111,.155,.143,s),o(0,.182,.104,.057,"#f37b78")):n===7?o(0,.131,.062,.063,s):i(-.126,.046,0,n===5?.2:.309,.126,.046,.079),e.restore()}return Rn=t,Rn}function Un(t){if(!t.pals)return null;let[e,o,s,i]=Bl[t.id],n=t.reduced,a=t.phase!=="mow",r=t.time-t.filled,l=(t.time+1.296*t.id)%3.566,c=t.id===4,f=0;n?f=c?5:0:a?r<.108?f=c?7:1:r<.531?f=6:r<.686?f=2:r<1.381?f=0:r<1.721?f=t.id%2?3:4:f=2:t.time-t.lastPet<.389?f=2:c?f=l<.435?7:5:l>.637&&l<.837&&(f=l>.697&&l<.782?5:1);let d=n?0:S((t.progress-.234)*2.69),h=a&&!n?Math.sin(Math.PI*S(r/.59)):0,p=e+.045*d*t.bee.x,m=o-.034*d*t.bee.y-.026*h,x=s*(1+h*.11);return{x:p,y:m,scale:x,angle:i+.052*t.bee.bank*d,frame:f}}function _l(t,e){if(!e)return;let{x:o,y:s,scale:i,angle:n,frame:a}=e;t.save(),t.translate(o,s),t.rotate(n),t.drawImage(jr(),a%4*Nt,(a>>2)*Nt,Nt,Nt,-i,-i,2*i,2*i),t.restore()}var{sin:Ir,cos:Ql,PI:A2}=Math,Xs=new Path2D,Do=new Path2D;Xs.roundRect(-.972,-.972,1.944,1.944,.414);Do.roundRect(-1.063,-1.064,2.126,2.128,.458);var Nl=new Path2D;Nl.roundRect(-.947,-.944,1.894,2.46,[.359,.359,.449,.449]);var uo=new Path2D;uo.moveTo(-.994,.613);uo.quadraticCurveTo(-1.018,.006,-.966,-.294);uo.bezierCurveTo(-.928,-.492,-.793,-.541,-.616,-.546);uo.quadraticCurveTo(0,-.573,.616,-.546);uo.bezierCurveTo(.793,-.541,.928,-.492,.966,-.294);uo.quadraticCurveTo(1.018,.006,.994,.613);uo.closePath();function q2(t){let e=Tn(t);return e?Fs[t.id].map((o,s)=>E(o,Fs[t.next][s],e)):Fs[t.id]}var Ol=jo.map(([t,e,o,s])=>({x:t,y:e,size:o,a:s,k:ns(t,e)}));function El(t,e){if(t.tint===e)return t.art;let o=t.art??(t.art=document.createElement("canvas"));o.width=o.height=128;let s=o.getContext("2d");return s.setTransform(56,0,0,56,64,64),oi(s,0,0,1,6,e,t.a),t.tint=e,o}var Rs=class{constructor(){this.types=[],this.patch=-1,this.shoots=new Pn}*bloom(e){for(let[o,s]of Ol.entries())El(s,Lo(e,o)),yield}*weave(e){var s;let o=(s=this.types)[e]??(s[e]={job:Ll(wn[e])});for(;!o.tile;){let i=o.job.next();i.done?(o.tile=i.value,o.job=null):yield}}grass(e){if(!this.types[e]?.tile){let o=this.weave(e);for(;!o.next().done;);}return this.types[e]}field(e,o,s,i){let n=Mn(o),{tile:a}=this.grass(o.id);this.patch!==o.patch&&(this.patch=o.patch,this.drawing=Xn(o.patch));let r=o.next+6*(o.nextStyle||0);this.warming!==r&&Number.isInteger(r)&&(this.warming=r,Bs(r));let l=this.drawing.image,c=o.reduced?0:o.time,f=Co+is*(o.z+.056*o.sz),d=e.getTransform();e.save(),e.translate(0,f),e.scale(1,Ao),e.rotate(o.turn.x),e.scale(o.sx,o.sy);let h=E(s,"#fffefa",.658);if(e.save(),e.translate(0,-.125),X(e,Do,Y(e,0,.24,0,-1.092,s,i,i,s)),e.translate(0,.034),X(e,Do,s),X(e,Do,Y(e,0,.13,0,-1.055,s,s,h),.026),e.translate(0,.049),X(e,Do,Y(e,-.62,.715,0,-1.18,E(s,i,.507),s,h,s)),X(e,Do,Y(e,0,.966,0,-1.09,"#fff9ae61","#fff6e614","#ffffff22","#fffcea9e"),.047),X(e,Do,Y(e,-1.06,0,1.04,0,"#fffafb8f","#ffee9e09","#ffd27600","#fff2850c","#fff7e990"),.035),X(e,Do,"#fffaf05c",.009),e.restore(),e.save(),e.clip(Xs),e.scale(1,-1),e.drawImage(a,-1,-1,2,2),e.drawImage(l,-1,-1,2,2),_l(e,Un(o)),this.shoots.base(e,o,n),X(e,Xs,"#32111812",.231),X(e,Xs,"#2a101622",.118),X(e,Xs,"#43131527",.056),e.restore(),X(e,Xs,Y(e,.21,.987,-.14,-1,"#ffffff1a","#ffffff00","#005a1526"),.036),e.clip(Nl),e.setTransform(d),this.shoots.draw(e,o,n,c),e.restore(),o.roomTone>.001){e.save(),e.globalAlpha=o.roomTone,e.globalCompositeOperation="source-atop";let p=Y(e,0,-.711,0,.976,"#ff8a3642","#20286262","#0d225d76","#18256166");e.fillStyle=p,e.fillRect(-1.32,-1.26,2.64,2.62),R(e,0,-.74,.705,.251,"#ffcc7277"),e.restore()}for(let[p,m]of Ol.entries()){let x=1-o.data[m.k*4]/255;if(x<.017)continue;let u=.026*Ir(2.86*c+m.a)+o.gust*.064,[g,b]=o.screen(m.x,m.y,.278*x+.018),w=.125*m.size*x;R(e,g+u+.019,b-.054,1.31*w,w,"#341a1886");let z=El(m,Lo(n,p)),y=w*(64/56);e.save(),e.translate(g+u,b),e.rotate(4*u),e.drawImage(z,-y,-y,2*y,2*y),e.restore()}}sew(e,o){let s=this.drawing.userData.seam,i=jn(o);if(!s||!i)return;for(let c=0;c<s.count;c++){let f=Ln(s,i,c);if(!f)break;let{x:d,y:h,a:p,length:m,width:x,height:u,glint:g}=f,[b,w]=o.screen(d,h,u),z=Math.atan2(Ir(p)*Ao,Ql(p))+o.turn.x,y=m*Math.hypot(Ql(p),Ir(p)*Ao)*o.sx;U(e,b,w-.005,y,x,"#a85219",z),U(e,b,w,y,x*.883,E("#f79e18","#ffef59",g),z),U(e,b,w+.004,y*.736,x*.413,"#fff4ac",z)}let n=In(s,i);if(i.show>.021){let c=Fn(o,i,n);e.beginPath();for(let f=0;f<=21;f++){let d=o.screen(...c(f/21));f===0?e.moveTo(...d):e.lineTo(...d)}X(e,null,"#ca6612",.021*i.show),X(e,null,"#ffef62",.014*i.show)}let[a,r]=o.screen(n.x,n.y,.117+.018*i.show+.015*i.flare),l=.036*i.show+.037*i.flare;if(Q(e,a,r,l,l,["#fffedf","#fffb83","#ffc11a","#d75302"]),i.flare>.002){e.save(),e.translate(a,r+.026),e.rotate(.72*i.flare-.324),e.scale(i.flare,i.flare),R(e,0,0,.145,.166,"#ffdf399c"),e.beginPath(),e.moveTo(0,.14);for(let c=0;c<4;++c)e.quadraticCurveTo(0,0,.14,0),e.rotate(-A2/2);X(e,null,"#ffffda"),e.restore()}}draw(e,o){let s=o.time,[i,n]=q2(o),a=Co+is*zn,r=1/(1+4.1*o.lift);e.save(),e.translate(.043,a-.287),e.scale(o.sx,o.sy),e.globalAlpha=r,R(e,.03,-.018,1.237,.478,"#7d442944");for(let h of[-.428,0,.428])R(e,h,-.043,.629,.236,"#732f1243");e.restore(),lo(e,o.room);let l=Co+is*o.z-Ao*o.sy*.987;e.save(),e.translate(0,l+.018),e.scale(o.sx,.788*o.sz),X(e,uo,Y(e,0,-.064,0,-.562,"#9f5e36","#f3d5b0","#fff7de","#fff2d1","#ffd6a6","#f5bb78")),e.save(),e.clip(uo),R(e,-.473,-.284,.701,.239,"#fffeee97"),R(e,.943,-.376,.217,.375,"#b7410e61"),R(e,-.975,-.219,.146,.383,"#98400b80");for(let h of[-1,1])U(e,.859*h,-.296,.031,.093,"#fffeefa7",-h*.29),U(e,.918*h,-.276,.015,.048,"#ffffff73",-h*.29);e.restore(),e.scale(1,1.043),yt(e,0,-.332+.034*o.mood[3],1.298,o.mood,"cream",o.lookX.x,o.lookY.x,o.rock.x*.42),e.restore(),this.field(e,o,i,n);for(let h of o.clippings){let p=Sn(h,s);if(!p)continue;let[m,x]=o.screen(...o.drifts(p.x,p.y,p.z)),u=.036*p.size,g=h.fluff?Lo(o.patch,h.blossom):Io[o.patch][h.shade>.44?2:1];U(e,m,x,u*(h.fluff?.712:.506),u*p.compress,g,h.angle+h.spin*p.spin),U(e,m-u*.167,x+u*.271,u*.176,u*.143,"#fff9eaad")}if(o.roomTone>.001){o.lights.cold&&o.lights.step(o,0);let h=o.lights.data;for(let p=0;p<h.length;p+=4){let[m,x]=o.screen(h[p],h[p+1],h[p+2]),[u,g]=o.screen(h[p],h[p+1],.214);e.save(),e.globalAlpha=o.roomTone*h[p+3],R(e,u,g,.188,.15,"#fcff675f"),R(e,m,x,.113,.113,"#fff033c0"),U(e,m,x,.015,.015,"#fffdda"),e.restore()}}this.sew(e,o);let c=o.bee,[f,d]=o.screen(c.x,c.y,c.z);R(e,f+.038,d-.162,.197,.08,"#4837023c"),Ji(e,f,d,.132*o.sx,c.flap,c.bank+.274*c.yaw)}};var Gn=class{constructor(e){this.base=e,this.garden=new gn}printed({mode:e,id:o,tile:s,image:i,seam:n}){if(e===4&&pr(o,s),e===2){let a=this.field??(this.field=new Rs);a.types[o%6]={tile:s},a.patch=o,a.drawing={image:i,userData:{seam:n}}}}*warm(e){let o=e.b;this.field??(this.field=new Rs),yield,yield*this.field.weave(o.lawn.id);let s=o.lawn.id+6*(o.lawn.style??+!!o.lawn.pals);yield*this.field.shoots.bake(s),yield*this.field.bloom(s),e.hasSand&&(yield*hn(o.sand.id))}prepare(e,o){let s=window.requestIdleCallback?.bind(window)??(n=>setTimeout(n,20)),i=n=>{let a=n?.timeRemaining?.()??9;if(document.hidden||a<3||!o(a)){setTimeout(()=>s(i),document.hidden?950:60);return}let r=performance.now()+Math.min(a*.55,4);do if(e.next().done)return;while(performance.now()<r);s(i)};s(i)}prime(e,o){this.free=o,this.prepare(this.warm(e),o)}pick(e,o){return this.garden.pick(e,o)}project(e){return this.garden.project(e)}draw(e,o){let{canvas:s,c:i}=this.base,n=s.width,a=n/2.76;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,s.height),i.save();try{i.setTransform(a,0,0,-a,n/2,o===1?s.height-n/2:n/2),o===1?el(i,e):o===2?(this.field??(this.field=new Rs)).draw(i,e):o===4?(Sl(i,e),this.free&&e.id!==e.next&&this.next!==e.next&&(this.next=e.next,this.prepare(hn(e.next),this.free))):o===5?ul(i,e):this.garden.draw(i,e)}finally{i.restore()}}};var Zn=class{constructor(e,o,s){this.game=o,this.canvas=e,this.wake=s,this.views=[],this.preparing=[],this.px=208,this.lite=!1}controls(){this.game.jelly.grabPoint=(e,o)=>this.views[1]?.grabPoint?.(this.game.jelly,e,o),this.game.box.pick=(e,o)=>this.views[3]?.pick?.(e,o),this.game.box.origin=e=>this.views[3]?.project?.(e)}fallback(){if(this.lite)return;this.lite=!0;let e=this.canvas.cloneNode(!1);e.removeAttribute("style"),this.inspected=!1,this.canvas.replaceWith(e),this.canvas=e,this.extra=0,e.style.height="",e.style.top="",this.base=new Qi(e),this.base.size(this.px);let o=new Gn(this.base);this.views=[this.base,o,o,o,o,o],this.game.mode===0&&this.base.switch(this.game.b.index),this.resize(this.px)}resize(e){if(this.inspected){this.px=e;return}let o=this.lite?Math.min(1190,e):e,s=this.game.mode===3?.823:this.game.mode===1?-.55:0;if(o===this.px&&this.extra===s)return;this.px=o,this.extra=s;let i=Math.round(o*(1+Math.abs(s)/2.76));this.canvas.style.left=this.canvas.style.width=this.canvas.style.transform="",this.canvas.style.height=138+50*Math.abs(s)+"%",this.canvas.style.top=-19+50*Math.min(0,s)+"%",s?this.lite?(this.base.size(o),this.canvas.height=i):this.base.renderer.setSize(o,i,!1):this.base.size(o)}anticipate(){}readyWhenIdle(e){this.views[1].prime(this.game,e)}select(){this.game.mode===0&&this.base.switch(this.game.b.index)}frame(e){if(!e){this.inspected&&(this.inspected=!1,this.extra=null,this.resize(this.px),this.lite||this.base.renderer.setViewport(0,0,this.canvas.width,this.canvas.height));return}let o=this.game.mode===3?.823:this.game.mode===1?-.55:0,s=this.canvas,i=s.style,{p:n,r:a,width:r,height:l}=e;if(this.lite){let c=Math.min(1280,Math.round(this.px*1.45)),f=Math.round(c*(1+Math.abs(o)/2.76));(s.width!==c||s.height!==f)&&(this.base.size(c),o&&(s.height=f)),i.width=138*n.z+"%",i.height=(138+50*Math.abs(o))*n.z+"%",i.left=50+100*n.x-69*n.z+"%",i.top=50+100*n.y+(-69+50*Math.min(0,o))*n.z+"%"}else{let c=this.base.renderer,f=D1(e,this.px,o,et,this.viewportLimit);(s.width!==f.w||s.height!==f.h)&&c.setSize(f.w,f.h,!1),i.width=r+"px",i.height=l+"px",i.left=-a.left+"px",i.top=-a.top+"px",c.setViewport(f.left,f.bottom,f.size,f.length)}this.inspected=!0}draw(e=null,o=null){let s=o?1:this.game.mode,i=o??this.game.active;(e||this.inspected)&&this.frame(e);let n=this.views[s];try{n.draw(i,s);let a=this.game.flights.list;!o&&a.length&&(this.lite?Na(this.canvas,a,s===1):this.showCharms(a,s===1,i.room))}catch(a){if(this.lite)throw a;console.warn("Using the portable renderer.",a),this.fallback(),this.views[s].draw(i,s)}}};function Wl(t){return t?.style===2||t?.style===3?t.style:+!!(t?.swirl||t?.pals)}var gi=new Map,Lr=new Set;function P2({a:t,index:e,count:o,data:s,sphere:i}){let n=o===void 0?new We:new jt;o!==void 0&&(n.instanceCount=o),n.userData=s,i&&(n.boundingSphere=new M1(new B().fromArray(i),i[3])),e&&n.setIndex(new ke(e,1));for(let[a,r,l,c,f]of t){let d=f?Ue:ke;n.setAttribute(a,new d(r,l,c))}return n}function Hl(t,e){Lr.has(t)||gi.set(t,e)}function O(t,e){if(Lr.add(t),!gi.has(t))return e();let o=gi.get(t);return gi.delete(t),P2(o)}function Jl(t){return Lr.has(t)||gi.has(t)}var{max:Us,min:Dr,abs:p8,sin:u8,cos:m8,sqrt:v8}=Math,mo=B,j2=new mo(1,1,1),I2=new io,Fr=new Map;function L2(t,e,o){let s=It(t,.657,7);e&&(s=Dr(s,e<=.013?5:e<.033?6:e<.057?8:e<.094?10:e<.15?12:16));let i=Us(e?4:6,s*2/3|0),n=(o?-1:1)*(256*s+i);if(!Fr.has(n)){let a=o?new $e(1,s,Math.ceil(i*.59),0,Math.PI*2,0,Math.PI*.59).rotateX(Math.PI*.5):new $e(1,s,i);Fr.set(n,a)}return Fr.get(n)}function Ce(t){return Array.isArray(t)?t:t.isVector3?[t.x,t.y,t.z]:t.replace("#","").match(/../g).map(e=>parseInt(e,16)/255)}var F2=t=>t?.isQuaternion?t:t?.isEuler?new io().setFromEuler(t):t?new io().setFromEuler(new Xi(...t)):I2,zt=class{constructor(e=16,o=0){this.detail=e,this.pieces=[],this.units=_?o:0}add(e,o,s,i,n=null,a={}){let r=new mo(...o),l=typeof s=="number"?new mo(s,s,s):s?new mo(...s):j2,c=F2(n),f=new ys().compose(r,c,l),d=new k1().getNormalMatrix(f),h={at:r,g:e,matrix:f,normals:d,scale:l,q:c,paint:typeof i=="function"?i:Ce(i),...a};return this.pieces.push(h),this}ball(e,o,s,i=null,n={}){let a=this.units*(typeof o=="number"?o:Us(...o));return this.add(L2(n.detail||this.detail,a,n.ground),e,o,s,i,{casts:!0,...n})}tube(e,o,s,i={}){let n=e.map(f=>new mo(...f)),a;n.length===2?a=new Gi(...n):n.length===3?a=new q1(...n):n.length===4?a=new Ui(...n):a=new Oa(n);let r=this.units&&o*this.units<.029,l=n.length===2?1:It(i.steps||15,r?.49:.74,4),c=new Qo(a,l,o,It(i.sides||8,r?.578:.75,5),!1);return this.add(c,[0,0,0],null,s,null,i),i.caps!==!1&&(this.ball(e[0],o,s,null,{...i,detail:8,casts:!1}),this.ball(e.at(-1),o,s,null,{...i,detail:8,casts:!1})),this}build(e=!0){let o=0,s=0;for(let u of this.pieces)o+=u.g.attributes.position.count,s+=u.g.index?.count||u.g.attributes.position.count;let i=new Float32Array(o*3),n=new Float32Array(o*3),a=new Float32Array(o*3),r=new Float32Array(o*3),l=o>65535?new Uint32Array(s):new Uint16Array(s),c=new mo,f=new mo,d=new mo,h=new mo,p=0,m=0;for(let u of this.pieces){let{g,matrix:b,normals:w,paint:z}=u,y=g.attributes.position,v=g.attributes.normal,k=p,M=e?this.pieces.filter(C=>C!==u&&C.casts&&C.at.distanceTo(u.at)<(C.scale.length()+u.scale.length())*1.3):[];for(let C=0;C<y.count;C++,p++){d.fromBufferAttribute(y,C),c.copy(d).applyMatrix4(b),f.fromBufferAttribute(v,C).applyMatrix3(w).normalize(),c.toArray(i,p*3),f.toArray(n,p*3);let T=0;for(let q=0;q<M.length;++q){let D=M[q];h.subVectors(D.at,c);let G=h.length(),$=h.dot(f)/Us(G,1e-4);if($<-.55)continue;let W=D.scale,ne=(W.x+W.y+W.z)/3,ge=Dr(1,ne/Us(1e-5,G));T+=.44*Us(0,.42+$)*ge*ge*ge}let A=typeof z=="function"?z(d,C,c):z;a.set(A,p*3),r[p*3]=u.gloss??.41,r[p*3+1]=(u.ao??1)*Us(.37,1-.77*Dr(1,T)),r[p*3+2]=u.emissive||0}if(g.index)for(let C=0;C<g.index.count;C++)l[m++]=g.index.array[C]+k;else for(let C=0;C<y.count;C++)l[m++]=C+k}let x=new We;x.setIndex(new ke(l,1));for(let[u,g]of Object.entries({position:i,normal:n,pigment:a,coat:r}))x.setAttribute(u,new ke(g,3));return x}},Z=class extends zt{constructor(e){super(e,1)}},Vo=`
attribute vec3 pigment,coat;
varying vec3 vNormal,vPigment,vFinish,vLocal,vModel;
#ifdef IN_FLIGHT
attribute vec4 hinge;
varying vec3 vFlight;
mat2 swing(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,s,-s,c);
}
#endif
void main(){
  vLocal=position;vFinish=coat;
  vec3 n=normal;vPigment=pigment;
  vec4 pos=vec4(position,1.);
  #ifdef IN_FLIGHT
    // The face, the moving parts and their highlights share a single draw.
    // Hinge vectors are packed in four signed bytes, in model coordinates.
    float fire=step(2.,instanceColor.z);
    vFlight=vec3(instanceColor.xy,fire);
    float amount=instanceColor.z-3.*fire;
    if(hinge.w!=0.){
      float angle=amount*sign(hinge.w);
      float kind=abs(hinge.w);
      vec3 pivot=hinge.xyz/120.;
      vec3 p=pos.xyz-pivot;
      if(kind<1.5){
        mat2 r=swing(angle);p.xz=r*p.xz;n.xz=r*n.xz;
      }else if(kind<2.5){
        mat2 r=swing(angle);p.xy=r*p.xy;n.xy=r*n.xy;
      }else if(kind<3.5){
        mat2 r=swing(angle);p.yz=r*p.yz;n.yz=r*n.yz;
      }else{
        float w=1.+angle;
        p*=vec3(inversesqrt(w),1.,w);
        n*=vec3(sqrt(w),1.,1./w);
      }
      pos.xyz=p+pivot;
    }
  #endif
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;
    mat3 m=mat3(instanceMatrix);
    vec3 size=max(vec3(.0000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    n=m*(n/size);
  #endif
  #if defined(USE_INSTANCING_COLOR) && !defined(IN_FLIGHT)
    vPigment*=instanceColor;
  #endif
  vNormal=normalize(normalMatrix*n);
  vModel=pos.xyz;
  gl_Position=projectionMatrix*modelViewMatrix*pos;
}
`,D2=`
varying vec3 vNormal,vPigment,vFinish,vLocal,vModel;
#ifdef IN_FLIGHT
varying vec3 vFlight;
#endif
#ifdef IN_MEADOW
uniform float night;
#endif
const vec3 key=vec3(-.587,.722,.365);
float bright(vec3 n,vec3 h,float l){return pow(clamp(dot(n,normalize(h)),0.,1.),l);}
float hash(vec2 p){
  vec3 k=fract(vec3(p.xyx)*.1031);
  k+=dot(k,k.yzx+33.33);
  return fract((k.x+k.y)*k.z);
}
void main(){
  vec3 n=normalize(vNormal);
  vec3 base=vPigment;
  float gloss=vFinish.x,ao=vFinish.y,unlit=vFinish.z;
  float rim=pow(1.-clamp(n.z,0.,1.),2.8);
#ifdef CHARM
  // Warm light reflected up from the paper, a long softbox at the left
  // shoulder and a small clear reflection inside it. Keep the fruit's
  // painted colour underneath the glints as the miniature turns.
  float d=dot(n,key),diff=smoothstep(-.71,.923,d);
  vec3 shade=base*vec3(.769,.566,.57)+vec3(.016,.004,.018);
  vec3 lit=base*vec3(1.008,1.015,1.022)+vec3(.051,.044,.036);
  vec3 c=mix(shade,lit,.052+.948*diff);
  float bounce=bright(n,vec3(.04,-.885,.46),6.);
  c+=bounce*vec3(.189,.113,.075)*(.207+.793*base)+
    rim*vec3(.274,.158,.104)*(.3+.7*base);
  c*=mix(vec3(.32,.214,.204),vec3(1.),ao);
  vec3 hv=normalize(vec3(-.412,.51,.768));
  vec3 tangent=normalize(vec3(.716,.68,-.068));
  float panel=bright(n,hv,17.);
  float distanceToStrip=dot(n,tangent);
  float streak=bright(n,vec3(-.556,.59,.592),22.)*exp2(-420.*distanceToStrip*distanceToStrip);
  float small=bright(n,vec3(-.308,.496,.8),259.);
  float side=bright(n,vec3(.824,.478,.282),18.);
  float lip=bright(n,vec3(.298,-.896,.323),22.);
  float wash=.289*panel+.723*streak+.706*small+.566*side+.233*lip+.381*rim;
  float polish=gloss*(.22+.78*ao);
  c=mix(c,vec3(1.,.992,.968),clamp(polish*wash,.0,.989));
  c+=vec3(.054,.041,.031)*bright(n,hv,5.);
#else
  float d=dot(n,key),diff=smoothstep(-.782,.807,d);
  vec3 low=base*vec3(.879,.714,.67);
  low*=.843+.171*clamp(n.y+.65,.0,1.);
  vec3 lit=min(vec3(1.),base*vec3(1.029,1.067,1.083)+vec3(.069,.061,.045));
  vec3 c=mix(low,lit,diff);
  c+=vec3(.047,.027,.012)*bright(n,vec3(.32,-.64,.73),7.);
  float kiss=bright(n,vec3(-.44,.563,.699),16.);
  float shine=bright(n,vec3(-.422,.621,.662),119.);
  float fill=bright(n,vec3(.632,.373,.614),48.);
  float kick=bright(n,vec3(.858,.403,.259),11.);
  c+=.068*vec3(1.,.924,.818)*kiss;
  c=mix(c,vec3(1.,1.,.979),clamp(gloss*(.76*shine+.24*kiss+.39*fill+.28*kick+.319*rim),.0,.985));
  c*=vec3(.18+.82*ao,.048+.952*ao,ao);
#endif
  c=mix(c,base,unlit);
#ifdef IN_FLIGHT
  // One softbox travels across the enamel at the top of the bounce.
  // Each instance owns its own phase, including simultaneous taps.
  float sweep=vLocal.x-.438*vLocal.z+1.62-3.24*vFlight.x;
  float beam=1.-smoothstep(.025,.28,abs(sweep));
  float flash=beam*vFlight.y;
  c+=vec3(.32,.244,.129)*flash*(.293+.377*gloss+.251*n.y);
  c+=vFlight.y*vec3(.191,.124,.054)*rim;
  c=mix(c,vec3(1.,.997,.933),.287*flash*bright(n,vec3(.16,.413,.797),4.));
  float fire=(1.-smoothstep(.316,.598,abs(vLocal.z+.063)))*
    (1.-smoothstep(.342,.61,abs(vLocal.x)))*vFlight.z;
  c+=fire*vec3(.095,.089,.032)*(.56+vFlight.y);
#endif
#ifdef IN_MEADOW
  vec3 dusk=c*vec3(.82,.803,.928)+vec3(.177,.181,.295)*kick;
  dusk+=vec3(.096,.072,.044)*max(0.,n.y)+.077*shine;
  c=mix(c,dusk,night);
#endif
#ifdef CHARM
  c+=.039*(hash(vLocal.xy*563.+vLocal.z*109.)-.5);
#else
  c+=.022*(hash(vLocal.xy*1021.+vLocal.z*148.)-.5);
#endif
  gl_FragColor=vec4(c,1.);
}
`;function vo(t={}){return new H({vertexShader:Vo,fragmentShader:D2,...t})}function fe(t,e,o=vo(),s=0){let i=s?new ao(e,o,s):new ie(e,o);return i.frustumCulled=!1,t.add(i),s&&i.instanceMatrix.setUsage(De),i}var yi=new B;function Mt(t,e,o,s,i,n){let a=2*Math.PI*i/4,r=Math.max(n-2*i,0),l=Math.PI/4;yi.copy(e),yi[s]=0,yi.normalize();let c=.5*a/(a+r),f=1-yi.angleTo(t)/l;return Math.sign(yi[o])===1?f*c:r/(a+r)+c+c*(1-f)}var Yn=class t extends C1{constructor(e=1,o=1,s=1,i=2,n=.1){let a=i*2+1;if(n=Math.min(e/2,o/2,s/2,n),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:o,depth:s,segments:i,radius:n},a===1)return;let r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;let l=new B,c=new B,f=new B(e,o,s).divideScalar(2).subScalar(n),d=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=d.length/6,x=new B,u=.5/a;for(let g=0,b=0;g<d.length;g+=3,b+=2)switch(l.fromArray(d,g),c.copy(l),c.x-=Math.sign(c.x)*u,c.y-=Math.sign(c.y)*u,c.z-=Math.sign(c.z)*u,c.normalize(),d[g+0]=f.x*Math.sign(l.x)+c.x*n,d[g+1]=f.y*Math.sign(l.y)+c.y*n,d[g+2]=f.z*Math.sign(l.z)+c.z*n,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),p[b+0]=Mt(x,c,"z","y",n,s),p[b+1]=1-Mt(x,c,"y","z",n,o);break;case 1:x.set(-1,0,0),p[b+0]=1-Mt(x,c,"z","y",n,s),p[b+1]=1-Mt(x,c,"y","z",n,o);break;case 2:x.set(0,1,0),p[b+0]=1-Mt(x,c,"x","z",n,e),p[b+1]=Mt(x,c,"z","x",n,s);break;case 3:x.set(0,-1,0),p[b+0]=1-Mt(x,c,"x","z",n,e),p[b+1]=1-Mt(x,c,"z","x",n,s);break;case 4:x.set(0,0,1),p[b+0]=1-Mt(x,c,"x","y",n,e),p[b+1]=1-Mt(x,c,"y","x",n,o);break;case 5:x.set(0,0,-1),p[b+0]=Mt(x,c,"x","y",n,e),p[b+1]=1-Mt(x,c,"y","x",n,o);break}}static fromJSON(e){return new t(e.width,e.height,e.depth,e.segments,e.radius)}};var{sqrt:V2,sin:Xo,cos:Bo,pow:_n}=Math,ki=1.202,On=1.016;function Ke(t,e,o,s){let i=t*e,n=new Float32Array(i*3),a=new Float32Array(i*2),r=new Uint16Array((e-1)*t*6),l=0;for(let f=0;f<e;f++)for(let d=0;d<t;d++){let h=f*t+d,p=d/t,m=f/(e-1),x=o(p*V,m,d,f);if(n.set(x,h*3),a.set([p,m],h*2),f<e-1){let u=d+1<t?h+1:h+1-t;r[l++]=h,r[l++]=u,r[l++]=h+t,r[l++]=h+t,r[l++]=u,r[l++]=u+t}}let c=new We;return c.setIndex(new ke(r,1)),c.setAttribute("position",new ke(n,3)),c.setAttribute("base",new ke(n.slice(),3)),c.setAttribute("uv",new ke(a,2)),c.setAttribute("normal",new ke(new Float32Array(i*3),3)),c.userData={cols:t,rows:e},s&&s(c),zi(c),c}function zi(t){let{cols:e,rows:o}=t.userData,s=t.attributes.position.array,i=t.attributes.normal.array,n=e*3;for(let a=0;a<o;a++){let r=a>0?-n:0,l=a<o-1?n:0;for(let c=0;c<e;c++){let f=a*n+c*3,d=c>0?f-3:f+n-3,h=c+1<e?f+3:f+3-n,p=f+r,m=f+l,x=s[h]-s[d],u=s[h+1]-s[d+1],g=s[h+2]-s[d+2],b=s[m]-s[p],w=s[m+1]-s[p+1],z=s[m+2]-s[p+2],y=u*z-g*w,v=g*b-x*z,k=x*w-u*b,M=1/V2(y*y+v*v+k*k+1e-23);i[f]=y*M,i[f+1]=v*M,i[f+2]=k*M}}t.attributes.normal.needsUpdate=t.attributes.position.needsUpdate=!0}function wi(t,e,o,s,i,n){for(let a=0;a<n;a++){let r=a/n,l=1-r;t.push(e.map((c,f)=>l*l*l*c+3*r*l*l*o[f]+3*r*r*l*s[f]+r*r*r*i[f]))}}function En(t=!0,e=!1){let o=[];return wi(o,[.001,.018],[.29,.018],[.55,.018],[.789,.018],e?3:10),wi(o,[.789,.018],[.896,.018],[.949,.11],[.933,.238],e?6:15),wi(o,[.933,.238],[.907,.446],[.822,.716],[.757,.833],e?7:t?40:28),wi(o,[.757,.833],[.692,.95],[.649,1.005],[.53,1.01],e?6:15),wi(o,[.53,1.01],[.27,1.02],[.17,1.016],[.001,1.016],e?4:16),o.push([.001,1.016]),Ke(e?72:t?160:110,o.length,(s,i,n,a)=>{let[r,l]=o[a],c=$s(s,r,l);return[c*Xo(s),-c*Bo(s),l]},s=>{s.userData.profile=o})}var Vr=new B(.016,-.049,.402),Qn=.183;function Nn(t=!1){return Ke(t?22:_?48:72,t?14:_?29:41,(e,o)=>{let s=(o-.5)*3.1404,i=Bo(s)*Qn*(1+.087*Xo(s)+.054*Bo(e*2)),n=Xo(s)*Qn*.951;return[i*Xo(e),-i*Bo(e),n-Math.exp(-i*i*573)*.058*Te(.2,.65,o)]})}function Wn(t=!1){let e=t?70:_?115:171,o=p=>{let m=V*(.451+1.918*p),x=.306*_n(1-p,.773);return new B(x*Bo(m)-.014*p*p,x*Xo(m),.026+.264*p+.048*_n(p,7)-.026*(1-Te(.035,.27,p)))},s=[],i=[],n=[],a=[],r=new B(0,0,1);for(let p=0;p<e;p++){let m=p/(e-1),x=o(m),u=o(Math.min(1,m+.001)).sub(o(Math.max(0,m-.001))).normalize(),g=r.clone().addScaledVector(u,-r.dot(u)).normalize();i.push(g),n.push(u.clone().cross(g).normalize()),r=g,s.push(x),a.push(.152*(1-.192*m)*(.008+.992*Te(0,.066,m))*(1-.995*Te(.902,1,m)))}let l=Ke(t?24:_?42:60,e,(p,m,x,u)=>{let g=6*p+m*55+.31*Xo(7.31*m),b=a[u]*(1+.187*Bo(g)-.047*Bo(2*g)),w=s[u].clone().addScaledVector(i[u],b*Bo(p)).addScaledVector(n[u],b*Xo(p));return[w.x,w.y,w.z*.966]});if(t)return l;let c=new Float32Array(l.attributes.position.count),f=new B,d=new B,h=new B;for(let p=0;p<c.length;p++){f.fromBufferAttribute(l.attributes.position,p),d.fromBufferAttribute(l.attributes.normal,p);let m=0;for(let x=0;x<e;x+=3){h.copy(s[x]),h.z*=.966,h.sub(f);let u=h.length(),g=h.dot(d)/Math.max(u,1e-4);g>-.4&&(m+=Math.max(0,g+.4)*(.074*210/e)*_n(S(a[x]/u),2.6))}c[p]=Math.min(.84,m)}return l.setAttribute("ao",new ke(c,1)),l}function Mi(t=!1){let e=new Ui(new B(0,0,.094),new B(.013,-.004,.218),new B(.077,.01,.327),new B(.188,.044,.356)),o=new Qo(e,t?12:_?25:39,.0129,t?7:10,!1),s=o.attributes.position,i=new B,n=new B;for(let a=0;a<s.count;a++){let r=o.attributes.uv.getX(a),l=(1.27-.48*r+.19*Te(.73,.965,r))*(1-.966*Te(.965,1,r));e.getPointAt(r,n),i.fromBufferAttribute(s,a).sub(n).multiplyScalar(l).add(n),s.setXYZ(a,i.x,i.y,i.z)}return o.computeVertexNormals(),o.setAttribute("base",o.attributes.position.clone()),o}function Hn(t=!1){let e=t?13:34,o=t?6:16,s=new ue(1,1,o,e),i=s.attributes.position;for(let n=0;n<=e;n++){let a=n/e,r=_n(Math.max(1e-4,Xo(a*Math.PI)),.77);for(let l=0;l<=o;l++){let c=l/o*2-1,f=.102*r*c,d=.019-.316*a+f*.37,h=.001+.058*a+f*.437,p=.225+.107*a+.068*r+f*.651-.036*r*(1-Te(0,.89,Math.abs(c)));i.setXYZ(n*(o+1)+l,d,h,p)}}return s.computeVertexNormals(),s.setAttribute("base",i.clone()),s}var{sin:Jn,cos:Kn,PI:Br}=Math;function Ie(t,e=52,o=null){return Ke(It(e,.644,12),t.length,(s,i,n,a)=>{let[r,l]=t[a];return o?o(r,l,s,i,a):[r*Jn(s),-r*Kn(s),l]})}function B2(t,e,o,s=5){o=Math.min(e*.498,o,t*.971),_&&(s=Math.max(2,Math.round(s*.667)));let i=e/2,n=t-o,a=i-o,r=[[1e-5,-i]];for(let l=0;l<=s;l++){let c=(l/s-1)*Br/2;r.push([n+o*Kn(c),-a+o*Jn(c)])}for(let l=0;l<=s;l++){let c=l/s*Br/2;r.push([n+o*Kn(c),a+o*Jn(c)])}return r.push([1e-5,i]),r}function N(t,e,o,s,i,n,a=null,r={},l=40){let c=Ie(B2(o,s,i,s>.105?6:o<.065&&_?2:4),_&&o<.15?Math.min(l,Math.max(16,Math.ceil(80*o+11))):l);return t.add(c,e,null,n,a,r)}function he(t,e,o,s,i,n=null,a={},r=52){return t.add(new ks(o,s,It(a.sides||10,.6,5),It(r,o<.074?.513:.649,10)),e,null,i,n,a)}function ve(t,e,o,s,i,n=null,a={}){return t.add(new Yn(...o,_?1:2,s),e,null,i,n,a)}function ls(t,e,o,s,i=6,n=0,a={}){let[r,l,c]=e;for(let f=0;f<i;f++){let d=n+V*f/i;t.ball([r+o*.525*Kn(d),l+o*.525*Jn(d),c+o*.16],[o*.507,o*.307,o*.196],s,[0,-.26,d,"ZXY"],{detail:10,...a})}t.ball([r,l,c+o*.29],[o*.387,o*.387,o*.308],"#ffbb03",null,{detail:12,...a})}function Le(t,e,o){let s=Ce(t),i=Ce(e);return s.map((n,a)=>n+(i[a]-n)*o)}function $l(t,e,o,s,i,n,a=0){for(let r of[-1,1]){let l=e+r*i;t.ball([l,o,s],[n,n*.91,n*1.263],"#291309",[a,0,0],{detail:14,gloss:.88}),t.ball([l-n*.236,o-n*.718,s+n*.606],n*.275,"#fffdf6",null,{detail:8,emissive:1})}}function ec(t,e,o,s,i){t.tube([[e-i,o,s],[e-i*.588,o-.004,s-i*.916],[e+i*.588,o-.004,s-i*.916],[e+i,o,s]],i*.198,"#311610",{gloss:.21,steps:12})}var Fe=[Br/2,0,0];var{sin:ct,cos:Xe,PI:Gr,max:$n}=Math,Xr="#fff7dc",Vt="#fffdf0",Wt="#432019",Rr="#7ace3c",ea="#448d26",X2="#ffb41e",oc="#ff3b57",Ro={gloss:.73},xo={gloss:.5},Dt={gloss:1.34},R2={emissive:1},cs={gloss:.57,detail:12},pt={...R2,detail:9,casts:!1},ut=[-1,1],U2=[[oc,"#ff8a25","#ffcd12","#77d532","#45c9ff","#b880f8"],["#ff558c","#ffafd3","#ffc941","#62dfb2","#80caff","#b86afa"],["#ff5046","#ff9424","#ffce12","#ade349","#16b79d","#4f9cec"],["#ff7ec8","#ffa871","#ffe43e","#55e0db","#509afa","#996bf7"]];function G2(t){return U2[t/12|0]}var Ur=(t,e)=>o=>Le(t,e,S(.53+.43*o.z));function Tt(t,e,o,s,i=.24,n=0){let a={detail:18,gloss:.65,emissive:.08,casts:!1};for(let r of ut){let l=e+r*i,c=i*.335,f=o+.044*i;t.ball([l,f,s],[c,c*.83,c*1.31],"#2b1315",[0,0,r*n],a),t.ball([l-c*.286,f-c*.724,s+c*.479],c*.296,Vt,null,pt),t.ball([l+c*.319,f-c*.745,s-c*.42],c*.126,"#c87d63",null,pt),t.ball([e+r*i*1.438,o+i*.269,s-i*.47],[i*.509,i*.143,i*.25],Ur("#ff7554","#ffae88"),[.091,0,r*(.435+n)],{detail:16,gloss:.152,casts:!1,emissive:.31})}t.tube([[e-i*.48,o-i*.009,s-i*.246],[e-i*.31,o-i*.076,s-i*.682],[e+i*.321,o-i*.076,s-i*.682],[e+i*.48,o-i*.009,s-i*.246]],i*.119,"#331715",{gloss:.132,steps:12,casts:!1})}function Qe(t,e,o,s){let i=t.pieces.length;s();for(let n=i;n<t.pieces.length;n++)t.pieces[n].pivot=[...e,o]}var xe=(t,e)=>{let o=Ce(t),s=Ce(e);return(i,n,a)=>{let r=S(.448+i.z*.39-.094*i.x+.091*a.z);return[o[0]+(s[0]-o[0])*r,o[1]+(s[1]-o[1])*r,o[2]+(s[2]-o[2])*r]}};function Z2(t,e,o,s,i,n){for(let a of ut)t.ball([e+a*i*.418,o,s+i*.069],[i*.531,i*.374,i*.883],n,[0,a*.756,-.06*a],Ro);t.ball([e-i*.56,o-i*.291,s+i*.456],[i*.169,i*.042,i*.078],Vt,[0,-.641,0],pt)}function ta(t,e,o,s,i,n){t.ball([e,o,s],[n*.478,n*.18,n],Vt,[.33,i,.15],pt)}function tc(t,e,o,s,i,n=0){t.tube([[e,o,s-.06*i],[e+.048*i,o,s+.168*i],[e-.078*i,o,s+.261*i]],.044*i,ea,{steps:9});for(let a of ut)t.ball([e+a*.207*i,o,s+(.202+.039*a)*i],[.277*i,.117*i,.104*i],a<0?ea:Rr,[a*.25,-a*(.454+.129*n),a*.221],xo)}function Y2(t,e,o){let s=[7,5,9,6][e],i=["#ff810d","#ff3274","#02af8c","#7735cd"][e],n=["#ffed53","#ffabd0","#6cf8e5","#edafff"][e],a=xe(i,n);for(let r=0;r<s;r++){let l=V*r/s+.265;Qe(t,[0,0,0],r%2?-1:1,()=>{t.ball([.587*ct(l),r%2?.014:-.02,.587*Xe(l)],[2.07/s,.282,.465],a,[.033,l,0,"YXZ"],{gloss:.964})})}t.ball([0,-.146,0],[.52,.379,.512],xe("#ffb96c","#fffde7"),null,{gloss:.499,detail:34}),Tt(t,0,-.529,.044,.205)}function _2(t,e,o){let s=[o[0],o[0],o[1],o[5]][e],i=[Xr,"#ffdaeb","#fff0a3","#fbe7ff"][e],n=[.801,.62,.79,.877][e];t.ball([0,0,-.282],[.577,.526,.627],xe("#ffbf66","#fffde7"),null,{gloss:.462,detail:33}),Tt(t,0,-.514,-.311,.226),Qe(t,[0,0,.032],4,()=>{t.ball([0,0,.071],[.933,.911,.223],xe("#ffae5c",i),null,Ro);let a=Ie([[.004,.027],[.733,-.028],[.898,-.04],[.972,.017],[.995,.114],...Array.from({length:20},(r,l)=>{let c=l/19*Gr*.5;return[$n(.001,.995*Xe(c)),.172+ct(c)*n]})],58);t.add(a,[0,0,0],null,r=>Le(["#d20c40","#d92069","#f55b1a","#7e3fea"][e],s,S((r.z+.21)*1.54)),null,{gloss:.954});for(let r=0;r<2;r++){let l=.298+r*.593,c=.978*Xe(l),f=9-r*3;for(let d=0;d<f;d++){let h=d/f*V+.51*r-.157;t.ball([c*ct(h),-c*Xe(h),.17+ct(l)*n],[.142,.048,.139],i,[-l,0,h,"ZXY"],{detail:16,gloss:.59,casts:!1})}}t.ball([0,0,.171+n],[.197,.19,.039],i,null,cs)})}function Q2(t,e,o){let s=[o[2],"#ffabc1",o[1],"#7eeedf"][e],i=["#ff8c0b","#e62552","#ff4d20","#5d63dc"][e],n=xe(i,s),a=xe(e===3?"#cf87f5":"#62d4f7",e===1?"#ffe9fb":"#e8ffff");t.ball([0,.131,-.17],[.537,.49,.646],n,null,Ro),t.ball([0,.082,-.375],[.509,.474,.174],Wt),t.ball([0,.115,-.689],[.33,.32,.124],Wt),t.ball([0,-.164,.14],[.607,.526,.558],n,null,{detail:38,gloss:.81}),Tt(t,0,-.692,.164,.226);for(let r of ut)t.tube([[r*.15,-.209,.638],[r*.203,-.212,.896],[r*.34,-.173,.894]],.034,Wt,{steps:11}),t.ball([r*.34,-.173,.894],.082,Wt,null,Ro),Qe(t,[r*.315,.144,.024],r*2,()=>{t.ball([r*.718,.126,.191],[.302,.136,.54],a,[.113,r*.808,r*.15],{gloss:.976}),t.ball([r*.68,.138,-.208],[.369,.135,.19],a,[.08,r*.41,r*.219],{gloss:.866}),t.ball([r*.874,.013,.393],[.057,.022,.126],Vt,[-.1,r*.778,0],pt),t.ball([r*.976,.035,.31],.032,Vt,null,pt)}),t.ball([r*.351,-.334,-.375],[.139,.131,.165],Wt,[0,r*.592,0],xo),t.ball([r*.219,.008,-.714],.113,Wt,null,xo)}function O2(t,e,o){if(e===1){for(let s of ut){let i=-.298+.137*s;t.tube([[.073,0,.821],[.136*s,0,.393],[s*.459,0,i+.263]],.034,"#4a9417"),t.ball([s*.43,0,i],.5,xe("#c31426","#ff5c65"),null,{gloss:1.111,detail:34}),Tt(t,s*.43,-.493,i+.012,.172),ta(t,s*.43-.21,-.379,i+.21,-.515,.083)}Qe(t,[.073,0,.786],-1,()=>{t.ball([-.177,0,.716],[.378,.136,.143],xe(ea,Rr),[.396,.43,0],xo)});return}if(e===2){for(let s of ut)t.ball([s*.185,0,-.062],[.677,.722,.753],Ur("#ff4157","#ffbe64"),[0,s*.34,0],Ro);Qe(t,[0,0,.549],1,()=>tc(t,0,0,.549,1.216,0)),Tt(t,0,-.723,0,.213);return}if(e===3){for(let[s,i,n]of[[.342,.108,-.271],[-.101,.021,.369],[-.429,-.161,-.298]]){if(t.ball([s,i,n],.533,xe("#383cac","#aea7ff"),null,{gloss:1.126,detail:30}),i<0){Tt(t,s,i-.521,n-.013,.179);continue}for(let a=0;a<6;a++){let r=V*a/6;t.ball([s+.106*ct(r),i-.425-.053*Xe(r),n+.268-.077*Xe(r)],[.071,.076,.062],"#4e3da7",null,{detail:10})}}Qe(t,[-.21,-.011,.593],1,()=>{t.ball([-.574,.017,.671],[.345,.113,.142],xe(ea,Rr),[.296,.353,.017],xo)});return}t.ball([0,0,-.117],[.845,.824,.756],Ur("#fe7425","#ffbc23"),null,{detail:30,gloss:.721}),Qe(t,[-.061,0,.593],1,()=>tc(t,-.061,0,.593,1.324,1));for(let s=0;s<5;s++){let i=.42+.104*ct(s*11),n=.019+.13*Xe(s*8.225);t.ball([i,-.817*Math.sqrt(1-i*i/.714-(n+.117)**2/.572),n],.029,"#ff9422",null,{detail:9})}Tt(t,0,-.824,-.042,.251)}function E2(t,e,o){let s=[o[4],o[5],o[2],o[5]][e],i=[o[5],o[0],o[0],o[4]][e],n=xe(["#2663d8","#8437e3","#fa6a12","#7b3be1"][e],s),a=xe(["#9d36d8","#f4287c","#d20d30","#3062cd"][e],i);for(let r of ut){let l=e===3?o[3]:Xr;Qe(t,[r*.103,.008,.043],r*2,()=>{t.ball([r*.53,.019,.217],[.474,.215,.647],n,[.032,.736*r,.029*r],{gloss:.91}),t.ball([r*.458,.019,-.344],[.368,.235,.457],a,[-.103,-.674*r,.03],{gloss:.91}),t.ball([r*.701,-.172,.399],[.139,.057,.209],l,[0,.714*r,.14*r],cs),t.ball([r*.761,-.157,.084],[.063,.051,.064],l,null,cs),t.ball([r*.456,-.179,.449],[.049,.038,.06],l,null,cs),t.ball([r*.538,-.191,-.425],[.144,.063,.149],o[e===1?2:1],null,{gloss:.812,casts:!1}),t.ball([r*.571,-.182,-.219],.044,Xr,null,pt)}),t.tube([[r*.087,-.226,.342],[.122*r,-.166,.729],[r*.298,-.187,.694]],.026,Wt),t.ball([r*.298,-.187,.694],.061,Wt,null,cs)}t.ball([0,-.203,-.163],[.181,.173,.466],xe(Wt,"#804333"),null,Ro),t.ball([0,-.313,.188],[.353,.311,.332],xe("#ffb127","#fff8a9"),null,Ro),Tt(t,0,-.624,.207,.133)}function N2(t,e,o){for(let s=0;s<6;s++){let i=.932-s*.131,n=t.units&&t.units<.24,a=new ks(i,.093,n?6:It(13,.713,9),n?19:It(50,.531,24),Gr);t.add(a,[0,-.019*s,-.332],null,o[s],Fe,{gloss:.896})}for(let s of ut){let i=s*.723;Qe(t,[i,-.14,-.33],4*s,()=>{let n=xe(e%2?"#ffb9d8":"#99dafe","#ffffff");t.ball([i,-.158,-.367],[.449,.19,.215],n,null,{gloss:.49});for(let a=-1;a<=1;a++)t.ball([i+a*.206,-.156,-.319+(a?0:.108)],[.226,.173,.241],n,null,{gloss:.594,casts:!1});!e||e===2?Tt(t,i,-.354,-.277,.135):Z2(t,i,-.36,-.319,.157,o[0])})}}function sc(t,e,o,s,i,n,a){let r=Ie([[.001,-.106],[.774,-.101],[.942,-.081],[1,-.023],[.968,.036],[.874,.072],[.697,.108],[.406,.136],[.001,.149]],52,(l,c,f)=>[l*(.827*ct(f)**3+.173*ct(f)),l*((-13*Xe(f)-5*Xe(2*f)+2*Xe(3*f)-Xe(4*f))/16+.142),c]);t.add(r,[e,o,s],[i,i*.924,i*1.84],"#ffb91c",Fe,Dt),t.add(r,[e,o-.138*i,s],[i*.884,i*.813,i*1.884],l=>Le(n,a,S(.442+.495*l.y)),Fe,{gloss:1.14}),t.ball([e-.425*i,o-.356*i,s+.397*i],[.143*i,.052*i,.09*i],Vt,[0,-.49,0],pt)}function W2(t,e,o){let s=["#ff7024","#fb3772","#00c5a8","#8753f0"][e],i=["#ffa740","#ff82ae","#46e5bf","#d199ff"][e],n=["#ff3c44","#ed2e6c","#18aa94","#ac4df5"][e],a="#ffb91c";he(t,[0,0,.782],.221,.052,a,Fe,Dt,32),t.ball([0,0,.661],[.233,.233,.123],a,null,Dt);let r=Ie([[.018,.341],[.525,.312],[.674,.27],[.753,.288],[.784,.334],[.772,.398],[.716,.466],[.578,.546],[.373,.604],[.186,.646],[.016,.643]],60,(c,f,d)=>[c*ct(d),-c*Xe(d),f-.042*Xe(d*8)*c*c]);t.add(r,[0,0,0],null,c=>Le(s,i,S((c.z-.304)*3.46)),null,{gloss:1.026}),he(t,[0,0,.267],.604,.043,a,null,Dt);let l=Ie([[.002,-.595],[.393,-.58],[.533,-.525],[.584,-.446],[.619,-.295],[.634,-.183],[.636,-.068],[.623,.079],[.571,.246],[.487,.339],[.006,.383]],48);t.add(l,[0,0,0],null,c=>Le("#ff9920","#fffce0",S(1.12-Math.abs(c.z-.039)*1.341-.383*c.y-.22)),null,{gloss:.733,emissive:.433});for(let c of ut){let f=[[c*.489,-.168,-.566],[c*.73,-.198,-.193],[c*.534,-.199,.297]];t.tube(f,.039,a,{steps:10,...Dt}),t.ball([c*.573,-.163,-.491],.079,a,null,cs),t.ball([c*.569,-.315,.416],.05,Vt,null,pt)}N(t,[0,0,-.649],.673,.235,.117,s,null,{gloss:.819}),he(t,[0,0,-.544],.577,.049,a,null,Dt),N(t,[0,0,-.79],.511,.095,.044,a,null,Dt),Qe(t,[0,-.581,-.113],4,()=>sc(t,0,-.581,-.113,.369,n,i)),t.ball([-.291,-.628,.462],[.066,.036,.033],Vt,[.51,-.24,-.27],pt),t.ball([-.394,-.581,.437],[.029,.023,.019],Vt,null,pt),ta(t,-.39,-.458,.106,-.33,.089)}function H2(t,e,o){let s=["#f1122a","#d92659","#ff6818","#2255bb"][e],i="#39141d",n=xe("#25101b","#652d21");t.ball([0,.135,-.144],[.812,.465,.786],n);for(let a of ut){for(let l=-1;l<=1;l++)t.ball([a*(.716+.121*Xe(Gr*.5*l)),.062,-.12-.408*l],[.177,.104,.092],n,[0,a*l*.47,0],{detail:14,gloss:.64});Qe(t,[a*.12,.015,.361],a,()=>{let l=a*.392;t.ball([l,.032,-.188],[.445,.585,.722],xe(s,[oc,o[0],o[2],o[4]][e]),null,{gloss:1.064,detail:34});for(let[c,f,d]of[[.124,.172,.112],[-.102,-.123,.134],[.143,-.356,.084]]){let h=-.585*Math.sqrt(1-(c/.445)**2-(f/.722)**2),p=new B(a*c/.445**2,h/.585**2,f/.722**2).normalize(),m=new io().setFromUnitVectors(new B(0,-1,0),p);t.ball([l+c*a,.034+h,f-.188],[d,.031,d],i,new Xi().setFromQuaternion(m).toArray(),{detail:16,gloss:.772,casts:!1})}});let r=[a*.327,-.336,.668];Qe(t,r,-a,()=>{t.tube([r,[a*.396,-.395,.942],[a*.631,-.385,.939]],.032,Wt),t.ball([a*.625,-.389,.939],.093,n,null,{detail:15,gloss:.98})})}t.ball([0,-.228,.374],[.575,.507,.489],n,null,{detail:34,gloss:.921}),t.ball([0,-.534,.393],[.487,.26,.359],xe("#ffb66b","#fff9c9"),null,xo),Tt(t,0,-.803,.432,.199)}function J2(t,e,o){let s=xe("#ff9e42","#fff6a3"),i=xe("#ffb76a","#fffcdc"),n=["#f44319","#da1b5a","#009499","#6342c9"][e],a=["#ffb42c","#ff8ab2","#52e5c7","#d58afc"][e],r=["#bf6326","#bd536c","#068278","#6946ab"][e],l=Ie([[.004,-.707],[.568,-.704],[.772,-.68],[.897,-.602],[.934,-.51],[.894,-.394],[.776,-.334],[.556,-.308],[.004,-.301]],48,(f,d,h)=>{let p=f*ct(h);return[p+.02,-.449*f*Xe(h),d+.181*$n(0,p)**3]});t.add(l,[0,0,0],null,f=>Le("#ffac3f","#fff1a6",S(2.7*(f.z+.69))),null,xo);let c=[.302,.055,.054];Qe(t,c,1,()=>{t.ball(c,[.677,.559,.677],xe(n,a),null,{detail:42,gloss:1.08});let f=[];for(let d=0;d<=42;d++){let h=d/42,p=V*h*1.393+.108,m=.042+.469*h;f.push([c[0]+ct(p)*m,c[1]-.558*Math.sqrt(1-(m/.677)**2),c[2]+Xe(p)*m])}t.tube(f,.097,n,{steps:74,sides:12,gloss:.52}),t.tube(f.map(([d,h,p])=>[d,h-.052,p]),.084,i,{steps:77,sides:16,gloss:.787}),ta(t,-.039,-.286,.437,-.737,.091)});for(let f of ut){let d=[-.538+.174*f,-.211,.188];Qe(t,d,-f,()=>{let h=-.538+.242*f,p=.61+f*.044;t.tube([d,[-.518+.186*f,-.19,.512],[h,-.191,p]],.047,r,{steps:12,sides:12}),t.ball([h,-.191,p],.118,xe(n,a),null,{detail:18,gloss:1.162}),t.ball([h-.049,-.28,p+.051],.031,Vt,null,pt)})}t.ball([-.499,-.234,-.091],[.517,.494,.526],s,null,{detail:38,gloss:.813}),t.ball([-.511,-.536,-.129],[.443,.24,.423],xe("#ffc792","#fffde8"),null,{detail:31,gloss:.421,casts:!1}),Tt(t,-.517,-.775,-.075,.19)}function K2(t,e,o){let s=[5,6,5,7][e],n=Ie([[.02,.04],[.32,.119],[.67,.237],[.945,.377],[1,.473],[.945,.584],[.82,.677],[.631,.782],[.445,.863],[.293,.927],[.184,.967],[.089,.982],[.002,.984]],32,(a,r,l)=>{let c=ct(l),f=-Xe(l),d=.436-1.118*r,h=a*c*.36*5/s,p=a*f*.121;return[.52*r*r-.162*r+h*Xe(d)-p*ct(d),.096+.241*a-.367*r+h*ct(d)+p*Xe(d)+.212*c*c*a,r]});for(let a=0;a<s;a++){let r=a*V/s-.124,l=o[a%6],c=Ce(l);Qe(t,[0,0,0],3,()=>{t.add(n,[0,0,0],null,f=>c.map((d,h)=>d*(.757+.315*f.z)+[.137,.116,.054][h]*S(f.x*2+.22)),[0,r,0],{gloss:.894})})}N(t,[0,-.122,0],.324,.26,.122,"#e8820c",Fe,Dt),he(t,[0,-.205,0],.244,.066,"#ffca25",Fe,Dt),t.ball([0,-.217,0],[.224,.137,.224],xe("#ff9743","#ffffba"),null,{gloss:1.18}),t.ball([-.082,-.329,.091],[.048,.013,.035],Vt,null,pt)}function $2(t,e,o){let s=[o[0],o[5],o[4],o[3]][e];ve(t,[0,0,0],[1.867,.369,1.271],.164,xe("#ffbc64","#ffefc4"),null,xo),ve(t,[0,-.038,.047],[1.861,.349,1.235],.156,xe("#ffde9c","#fff9e1"),null,xo);for(let i of ut)t.tube([[i*.79,-.202,-.452],[i*.414,-.214,-.184],[i*.166,-.221,.032]],.035,"#f9af5e",{steps:8,gloss:.386}),t.tube([[i*.813,-.196,.487],[i*.573,-.243,.221],[i*.223,-.228,-.054],[0,-.236,-.148]],.059,s,{steps:12,sides:12,gloss:.81}),t.ball([i*.809,-.192,.485],.079,"#ffb238",null,Dt);Qe(t,[0,-.243,0],4,()=>{sc(t,0,-.312,-.051,.422,["#ed0c45","#7334c7","#ff293a","#00a48b"][e],[o[0],"#ff88e9",o[1],o[3]][e])})}function e3(t,e,o){let s=[0,-.038,-.691];for(let[i,n,a,r,l]of[[-.47,.074,.135,.416,o[4]],[.483,.066,.164,.424,o[2]],[0,-.263,.428,.507,o[0]]])Qe(t,s,i===0?-1:i<0?1:-1,()=>{let c=[i-.094*i,n,a-r*1.101];t.tube([s,[i*.48-.082,n,-.522],c],.023,"#df8734",{steps:11});let f=Ce(l);t.ball([i,n,a],[r,r,r*1.117],d=>f.map((h,p)=>h*(.927+.183*d.z)+[.061,.057,.112][p]*S(.51+.47*d.z)),[0,i*.47,0],{gloss:1.092,detail:30}),t.ball(c,[.142*r,.135*r,.151*r],l,null,cs),i===0?Tt(t,i,n-r+.004,a+.039,.161):ta(t,i-.43*r,n-.749*r,a+.474*r,-.615,.165*r)});for(let i of ut)t.ball([i*.116,s[1],-.671],[.144,.079,.099],o[0],[0,-i*.23,0],Ro),t.tube([s,[i*.117,-.021,-.785],[i*.105,.061,-.922]],.046,o[0],{steps:9});t.ball([0,-.104,-.689],.105,X2,null,Dt)}var t3=[Y2,_2,Q2,O2,E2,N2,W2,H2,J2,K2,$2,e3];function oa(t,e=!1){let o=new zt(26,e?t%12===5?.203:.096:.293);t3[t%12](o,t/12|0,G2(t));let s=o.build(!0);t%12===7&&s.rotateZ(-.19),s.computeBoundingBox();let{min:i,max:n}=s.boundingBox,a=2/$n(n.x-i.x,n.z-i.z,.001),r=s.boundingBox.getCenter(new B);if(s.translate(-r.x,-r.y,-r.z),s.scale(a,a,a),e)return s.computeBoundingSphere(),s;let l=new Int8Array(s.attributes.position.count*4),c=0;for(let f of o.pieces){let d=f.g.attributes.position.count;if(f.pivot){let[h,p,m,x]=f.pivot,u=new B(h,p,m);t%12===7&&u.applyAxisAngle(new B(0,0,1),-.19),u.sub(r).multiplyScalar(a*120);let g=[u.x,u.y,u.z].map(b=>$n(-127,Math.min(127,Math.round(b))));for(let b=c+d;c<b;c++)l[4*c]=g[0],l[4*c+1]=g[1],l[4*c+2]=g[2],l[4*c+3]=x}else c+=d}return s.setAttribute("hinge",new ke(l,4)),s.computeBoundingSphere(),s}var ic=new H({uniforms:{boundaries:{value:new le}},transparent:!0,depthWrite:!1,vertexShader:`
  varying vec2 vSpot,ndc;
  varying vec3 vTone;
  void main(){
    vSpot=uv*2.-1.;
    vTone=instanceColor;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    ndc=gl_Position.xy;
  }`,fragmentShader:rt+`
  varying vec2 vSpot,ndc;varying vec3 vTone;
  void main(){
    float s=dot(vSpot,vSpot);
    float edge=1.-smoothstep(.041,.87,s);
    float weight=.316*edge*edge;
    if(vTone.b>.4)weight=.372*edge;
    vec2 fade=1.-smoothstep(vec2(.81),vec2(.992),abs(ndc));
    gl_FragColor=vec4(vTone,weight*fade.x*fade.y*edgeLight(ndc));
  }`}),nc=new pe,ac=new pe().setRGB(.359,.145,.041),o3=new pe().setRGB(1,.854,.507),Ht=new Pe,Ti=class{constructor(){this.camera=new Ge(-1.38,1.38,1.38,-1.38,.001,20),this.camera.position.z=6,this.scene=new ye,this.material=vo({defines:{IN_FLIGHT:1,CHARM:1}}),this.models=new Map,this.back=fe(this.scene,new ue(1,1),ic,10)}prime(e,o){this.back.setColorAt(0,ac),this.model(o),e.compile(this.scene,this.camera)}model(e){let o=this.models.get(e);return o?this.models.delete(e):(o=fe(this.scene,O("prize"+e,()=>oa(e)),this.material,10),o.setColorAt(0,nc),o.count=0),this.models.set(e,o),o}draw(e,o,s=!1,i){if(!o.length)return;for(let p of this.models.values())p.count=0;let n=this.back;n.count=0;let a=0;for(let p of o){let m=p.r;if(m<81e-5)continue;let x=this.model(p.id);Ht.position.set(p.x,p.y,p.hero?1.6:++a*.133),Ht.rotation.set(-1.396+p.pitch,-.098+p.twist,.092+p.turn,"ZYX"),Ht.scale.set(m/Math.sqrt(p.stretch),m,m*p.stretch),Ht.updateMatrix(),x.setColorAt(x.count,nc.setRGB(p.shine??0,p.glow??0,(p.flex||0)+(p.variant===6?3:0))),x.setMatrixAt(x.count++,Ht.matrix);let u=p.variant===6;Ht.position.set(p.x+m*.036,p.y-m*(u?-.02:.213),-1),Ht.scale.set(m*(u?5.46:3.36),m*(u?5.88:3.37),1),Ht.rotation.set(0,0,0),Ht.updateMatrix(),n.setColorAt(n.count,u?o3:ac),n.setMatrixAt(n.count++,Ht.matrix)}if(!n.count)return;n.instanceMatrix.needsUpdate=n.instanceColor.needsUpdate=!0;for(let[p,m]of this.models)m.visible=m.count>0,m.visible?m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0:this.models.size>5&&(this.models.delete(p),this.scene.remove(m),m.dispose(),m.geometry.dispose());let{height:r,width:l}=e.domElement,c=2.76*r/l,f=s?c-1.38:1.38,d=f-c;(d!==this.camera.bottom||f!==this.camera.top)&&(this.camera.top=f,this.camera.bottom=d,this.camera.updateProjectionMatrix()),at(ic.uniforms.boundaries.value,i,f,-d);let h=e.autoClear;e.autoClear=!1;try{e.clearDepth(),e.render(this.scene,this.camera)}finally{e.autoClear=h}}};function rc(){let t=new Uint8Array(1048576),e=927631;for(let o=0;o<t.length;o++)e=Math.imul(e,1664525)+1013904223|0,t[o]=e>>>24;return t}function sa(t=rc()){let e=new Ri(t,512,512);return e.wrapS=e.wrapT=g1,e.magFilter=nt,e.minFilter=wo,e.generateMipmaps=e.needsUpdate=!0,e}var lc=`
vec3 spectrum(float phase){
  vec3 c=cos(6.28318*(vec3(0.,.67,.34)+phase));
  return vec3(.872,.796,.816)+c*vec3(.219,.227,.21);
}
float twinkle(vec2 p) {
  vec2 v=abs(p);
  return 1.-smoothstep(.86,1.04,sqrt(v.x)+sqrt(v.y));
}
// The bulbs point outwards around the ring. Express the same sky in
// each bulb's coordinates so every small cast shadow faces the floor.
vec2 localLight(){
  vec2 outwards=vec2(cos(kind.z),sin(kind.z));
  vec2 sun=vec2(-.588,.809);
  return vec2(dot(sun,vec2(outwards.y,-outwards.x)),dot(sun,outwards));
}
vec3 liquidDrop(vec3 film,vec2 d,vec2 sun,float bounce,float opacity){
  float r=length(d),sunSide=dot(d,sun);
  float shade=length(d+sun*(.36+.43*bounce));
  float caustic=length((d+.71*sun)*vec2(1.,.965));
  float spark=length((d-.414*sun)*vec2(1.05,.94));
  float surface=disk(r-1.,.076);
  vec3 c=film*(1.-.328*disk(shade-.941,.44+.25*bounce));
  c+=vec3(.266,.238,.105)*exp(-sq((shade-.68)*4.9))*smoothstep(.18,.93,-sunSide);
  vec3 tint=mix(film,tip,.279)*(.839+.13*r-.259*sunSide);
  tint=mix(tint,vec3(.981,.998,1.),.293*smoothstep(.13,.753,sunSide));
  tint+=vec3(.224,.201,.162)*exp(-sq((r-.791)*6.9))*(.71-.57*sunSide);
  tint+=vec3(.45,.423,.361)*exp(-sq(caustic*3.07));
  tint*=1.-.253*smoothstep(.827,1.,r);
  tint+=vec3(.89,.954,.997)*disk(spark-.188,.098)+.36*exp(-sq(3.18*spark));
  tint+=.994*disk(length(d-.34*sun-.441*vec2(sun.y,-sun.x))-.093,.087);
  tint+=vec3(.419,.429,.486)*exp(-sq((r-.894)*13.))*smoothstep(.047,.882,sunSide);
  return mix(film,mix(c,tint,surface),opacity);
}
vec3 finishCoat(vec3 c,vec3 q,vec3 n,float spec,float shine,float ao){
  float tint=details.x;

  vec2 uv=q.xy;
  float sky=1.-smoothstep(.03,.96,n.z);
  float seed=details.z;
  float resin=0.;
  float clock=details.y;
  // Local time since this particular pocket snapped. A fast wipe
  // leaves separate trailing waves on the caps it has crossed.
  float swell=sin(3.14159265*play.z);
  float kick=sin(11.84*play.z)*swell;
  float shell=smoothstep(.57,.975,length(uv));
  float fill=pow(max(0.,dot(n,normalize(vec3(.48,-.761,.438)))),8.);
  // A softbox follows the curved shoulder of the pocket and turns
  // inside out on the opposite wall as soon as the membrane snaps.
  float strip=exp(-sq((n.z-.403)*8.94))*(.26+.74*fill);
  float rimSky=exp(-sq((n.z-.304)*8.27))*max(0.,n.x*.62+n.y*.78);
  float bowl=max(0.,vBowl);
  if(tint==0.){
    // Soft satin, with a deep roll of color and a pale bottom edge.
    c*=1.-vec3(.051,.092,.102)*shell*(1.-sky);
    c=mix(c,tip,strip*.403);
    c+=vec3(.151,.165,.177)*rimSky;
    c+=vec3(.069,.041,.022)*pow(spec,18.);
    c=mix(c,tip,.229*fill*(.491+bowl));
    c=mix(c,vec3(1.,.999,.968),.252*shine+.161*pow(spec,156.)+.168*sky);
    return c;
  }
  if(tint==1.){
    c=mix(c,light,.118+.157*smoothstep(.32,.978,uv.y));
    c=mix(c,vec3(.883,.986,1.),.127*sky+.357*rimSky);
    c*=1.-.136*shell*exp(-sq((n.z-.64)*6.12));
    c=mix(c,tip,.532*fill+.221*strip);
    c+=vec3(.079,.104,.128)*pow(spec,41.);
    vec2 sun=localLight();
    float angle=sin(seed*7.23+1.4)*.47;
    mat2 tipTurn=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
    float visible=smoothstep(.13,.42,q.z);
    for(int i=0;i<3;i++){
      float j=float(i);
      vec2 center=i==0?vec2(.135,.429):i==1?vec2(-.105,.624):vec2(-.246,.39);
      float r=i==0?.136:i==1?.084:.054;
      float beat=clamp((play.z-j*.092)*1.24,0.,1.);
      float hop=sin(9.42*beat)*(1.-beat);
      float tap=sin(3.14*beat);
      center+=vec2(.051*cos(j*2.),.145)*hop;
      center=tipTurn*center;
      r*=1.+.176*hop+.12*sin(2.73*seed+4.5*j);
      vec2 d=(uv-center)/r;
      d.y*=1.-.188*tap;
      c=liquidDrop(c,d,sun,tap,visible);
    }
    resin=.685;
  } else if(tint==2.){
    // Milk glass at the tips, candy depth and bright caustics below.
    float rim=smoothstep(.7,.99,length(uv));
    float ref=pow(max(0.,dot(n,normalize(vec3(.51,-.617,.562)))),5.);
    c=mix(c,mid,.28);
    c=mix(c,light*.97+vec3(.069),ref*.92);
    c=mix(c,tip*.91,rim*.41);
    c+=vec3(.125,.101,.08)*pow(ref,1.4);
    c*=1.-.162*exp(-sq((length(uv)-.78)*8.));
    float refraction=length(uv-vec2(0.,.09))-.813*play.z;
    c=mix(c,tip,.397*swell*exp(-sq(refraction*9.76)));
    for(int i=0;i<4;i++){
      float id=float(i)+seed*5.;
      vec2 center=vec2(.52*sin(id*15.7+7.),.69*cos(id*15.+.7));
      center.y+=.058*sin(clock*.92+id*2.)+(.093+.023*cos(id))*kick;
      center.x+=.041*sin(id*9.4)*swell;
      float r=.041+sin(id*642.)*.017;
      vec2 d=(uv-center)/r;
      c*=1.-.09*disk(length(d)-1.,.12);
      c+=.42*disk(length(d-vec2(-.26,.34))-.317,.21);
      c+=.2*smoothstep(-.37,.68,-d.y)*exp(-sq((length(d)-.8)*6.));
    }
    resin=1.;
  } else if(tint==3.){
    c=mix(c,spectrum(.234*seed+.08*kind.x+.13*uv.y),.20*smoothstep(.18,.91,uv.y));
    c*=1.-.113*shell*(1.-sky);
    c=mix(c,tip,.265*fill+.154*strip);
    c+=vec3(.118,.144,.182)*rimSky;
    // The caster, lacquer and colored core share one capsule coordinate.
    // Compress a few into sugar pearls. A quick flick lofts the sprinkles.
    vec2 pos=uv*2.94;
    vec2 grid=floor(pos);
    vec3 hx=fract((grid.xyx+seed)*vec3(.1031,.1030,.0973));
    hx+=dot(hx,hx.yzx+33.33);
    float hash=fract((hx.x+hx.y)*hx.z);
    float pearl=smoothstep(.72,.828,fract(hash*4.11));
    float bounce=sin((11.+4.*hash)*play.z)*swell;
    float candyRadius=.106+.019*pearl;
    float candyLength=mix(.112+.047*fract(hash*19.31),0.,pearl);
    float pad=candyRadius+candyLength+.025;
    vec2 offset=clamp(vec2(.274+.437*hash,.25+.481*fract(hash*7.)+.139*bounce),pad,1.-pad);
    float a=hash*11.+.21*play.x+bounce*1.24;
    mat2 roll=mat2(cos(a),sin(a),-sin(a),cos(a));
    vec2 sun=roll*localLight();
    vec2 d=roll*(fract(pos)-offset);
    vec2 shadow=d+.063*(.94+.915*swell)*sun;
    d.y-=clamp(d.y,-candyLength,candyLength);
    shadow.y-=clamp(shadow.y,-candyLength,candyLength);
    float visibility=smoothstep(.188,.493,q.z)*smoothstep(.379,.719,ao);
    c*=1.-.355*disk(length(shadow)-candyRadius,.084+.029*swell)*visibility;
    vec3 candy=clamp(spectrum(hash*6.1)*1.792-vec3(.864,.847,.839),vec3(.132),vec3(1.));
    if(hash>.754)candy=vec3(1.,.982,.912);
    vec2 bevel=d/candyRadius;
    float rolloff=length(bevel);
    float opposite=clamp(dot(bevel,sun),-1.,1.);
    float pearlTop=sqrt(max(.0,1.-dot(bevel,bevel)));
    float lightness=clamp(.525+.295*opposite+.382*pearlTop,0.,1.);
    vec3 lacquer=mix(candy*vec3(.509,.346,.321),candy,lightness);
    lacquer+=vec3(.376,.387,.433)*pow(max(.0,.462*opposite+.887*pearlTop),14.);
    lacquer+=vec3(.16,.139,.112)*smoothstep(.53,1.,rolloff)*max(.0,-opposite);
    c=mix(c,lacquer,disk(rolloff-1.,.176)*visibility);
    resin=.49;
  } else if(tint==4.){
    float h=seed/kind.w+.113*n.x-.097*n.y+kind.x*.151-.09+.033*sin(.86*clock+seed*.42);
    h+=.107*sin(6.28*play.z)*swell+.034*play.x;
    // Pearlescence has a warm core, a second diffraction band near
    // the rolled edge, and the soft white reflection over both.
    float film=1.-clamp(n.z,.0,1.);
    float curl=smoothstep(.38,.832,film);
    vec3 opal=spectrum(h+.096*film);
    c=mix(c,opal,.827);
    c=mix(c,spectrum(h-.192),.543*curl);
    c*=.974+.087*n.z;
    c*=1.-vec3(.141,.16,.167)*exp(-sq((length(uv)-.806)*6.24));
    float lip=exp(-sq((film-.563)*10.04));
    c=mix(c,spectrum(h+.187),lip*.479);
    c+=vec3(.112,.11,.104)*pow(spec,9.);
    c+=vec3(.154,.137,.119)*pow(spec,81.);
    c+=vec3(.093,.121,.136)*exp(-sq((n.z-.48)*8.1))*max(.0,n.x*.72+n.y*.78);
    c=mix(c,vec3(.986,.979,1.),.37*strip+.266*fill);
    c+=vec3(.134,.128,.095)*pow(fill,3.);
    float sheen=texture2D(noiseMap,uv*.2743+seed).x;
    c+=vec3(.236,.219,.207)*smoothstep(.77,.971,sheen)*(.81+.19*sin(16.*uv.y+clock*2.1+seed));
    c*=1.-.14*bowl;
    float stripe=uv.x+.53*uv.y+1.31-2.65*play.z;
    c=mix(c,vec3(1.,.992,.953),swell*.699*exp(-sq(stripe*5.27)));
    c*=.84+.14*n.z;
    c=mix(c,vec3(.968,.972,1.),.421*sky);
    resin=.807;
  } else {
    vec3 baseColor=mix(shade*vec3(.81,.62,.86),vec3(.31,.117,.45),.22);
    if(kind.x==0. || kind.x==3.)baseColor=vec3(.993,.336,.058);
    float h=seed*.105+.22*n.x-.097*n.y+kind.x*.151-.13;
    float glow=.51+.35*n.y+.22*n.z;
    c=mix(baseColor,c,glow);
    c=mix(c,light,.12+.24*sky);
    c=mix(c,spectrum(h+.1),.165*(1.-n.z));
    if(kind.x==0.)c=mix(c,vec3(1.,.543,.104),.21);
    c=mix(c,spectrum(h),sky*.395);
    // Pigment suspended in a clear shell. The inclusions slide by a
    // few pixels behind its surface when the lens changes curvature.
    float lake=exp(-sq((length(uv)-.764)*7.494));
    c*=1.-lake*vec3(.102,.151,.186);
    c*=1.-.148*bowl;
    c=mix(c,vec3(1.,.948,.795),.179*strip+.193*rimSky);
    c=mix(c,tip,.34*fill);
    c+=vec3(.145,.101,.069)*pow(fill,3.);
    vec2 drift=.035*((1.-q.z)*n.xy-.59*uv)+vec2(.042*kick,.058*swell);
    vec2 deep=uv-1.45*drift;
    vec3 lightFoil=texture2D(noiseMap,deep*.112+seed).rgb;
    float lights=lightFoil.b*12.+deep.y*9.+clock*1.312+seed*.147;
    float mica=smoothstep(.773,.983,lightFoil.r)*smoothstep(.433,.986,sin(lights));
    c+=mix(vec3(.853,.736,.372),vec3(.861,.986,1.),lightFoil.g)*mica;
    float glitter=texture2D(noiseMap,uv*.224+seed).x;
    c+=vec3(.356,.354,.334)*smoothstep(.77,.96,glitter)*(.66+.34*sin(19.*uv.y+clock*2.21+seed+uv.x*13.));
    for(int i=0;i<4;i++){
      float j=float(i);
      float phi=j*14.26+seed;
      vec2 m=uv-drift*(.47+.28*j)-vec2(.48*cos(phi),.13+.549*sin(phi));
      float lightness=.51+.49*sin(j*2.33+details.y*3.1+seed*.936);
      float flash=swell*exp(-sq(6.28*(play.z-.18*j-.138)));
      lightness+=.72*flash;
      float turn=.237*kick+.064*sin(seed+j+clock*1.126);
      m=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*m;
      c+=vec3(.28,.229,.148)*lightness*exp(-dot(m,m)*51.);
      float star=.094+.143*lightness;
      float rays=twinkle(m/(star*vec2(.865,1.117)));
      c+=vec3(1.,.991,.773)*rays*.971;
    }
    resin=.808;
  }
  c=mix(c,vec3(1.),resin*(.67*pow(spec,206.)+.36*pow(spec,29.)+shine*.47+.31*sky));
  return c*mix(.84,1.,ao);
}`;var cc=`
uniform vec4 form;  // width, length, distance from center, face radius
uniform vec4 physics; // inversion, contact depth, radial kick, breath
uniform vec4 hand; // grab x,y, starting point x,y
uniform vec4 second; // second fingertip grab
uniform vec4 motion; // face displacement x/y, size, wiggle angle
uniform vec4 kind;  // index, 0 for petal 1 for face, petal angle, petal count
uniform vec2 press, pluck;
uniform vec3 room;
uniform vec4 play; // wave amplitude, local light, ripple time, outward offset
uniform vec4 mood;
varying vec3 vNormal, vQ, vLocal, vPos;
varying float vBowl;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float lens(vec2 p, vec2 d) {vec2 delta=p-d;return exp(-dot(delta,delta)*3.2);}

// The grab applies positive axial strain. The far side stays attached to
// the hub while the pulled side lengthens, even with opposing fingers.
vec2 tension(vec2 p, vec4 grab) {
  float amount=length(grab.xy);
  vec2 dir=grab.xy/max(.001,amount);
  vec2 normal=vec2(-dir.y,dir.x);
  float along=dot(p,dir);
  float across=dot(p,normal);
  float from=dot(grab.zw,normal);
  float grip=1.-.19*(across-from)*(across-from);
  return grab.xy*(.476+.42*along)*grip-normal*across*amount*(.053+.041*along);
}
vec3 surface(vec3 q) {
  float r = length(q.xy);
  float z=q.z;
  vec2 p=q.xy;
  float bloom=physics.w, depth=physics.y;
  if(kind.y>0.5){
    float up=max(z,0.);
    float len=length(hand.xy)+length(second.xy);
    float grab=exp(-6.9*dot(p-hand.zw,p-hand.zw));
    vec2 a=p*form.w*(1.0 + .055*z*z + .092*depth + .072*bloom + .21*mood.x);
    a=rot(motion.w)*a;
    vec2 pull=tension(p,hand)+tension(p,second);
    a+=pull*(.91+.115*up)+motion.xy;
    float h=.346+z*(.255+.026*bloom+.021*z*z);
    float strain=smoothstep(.0,.39,len);
    h+=.058*strain*up-depth*((.134-.109*strain)*grab+.024)*up;
    h+=.042*len+.091*mood.x*up;
    h+=.006*mood.x*up*sin(5.*p.x)*sin(5.*p.y);
    return vec3(a,h);
  }
  // Round, puffy sidewalls with a gently narrowed heel towards the hub.
  float flip=physics.x, spring=physics.z;
  float taper=0.155;
  float pillow=.125;
  float waist=p.y;
  float cut=0.;
  if(kind.x==1. || kind.x==5.) {
    float k=kind.x==5.? .28:.165;
    cut=k*exp(-p.x*p.x*19.)*smoothstep(.36,1.,p.y);
    taper=kind.x==5.?.36:.29;
    pillow=.105;
  }
  if(kind.x==2.) {taper=.018;pillow=.065;}
  if(kind.x==3.) {taper=.126;pillow=.09;}
  if(kind.x==4.) {taper=.095;pillow=-.035;waist-=.34*p.y*p.y;}
  vec2 xy=p*vec2(form.x,form.y);
  xy.x*=1.+taper*waist;
  xy.y-=cut*form.y;
  xy*=1.+pillow*z*z;
  float wave=play.x;
  xy*=1.+.054*depth+.031*bloom+.038*spring+.042*wave;
  xy.y+=play.w+.042*wave*(.68+.51*p.y);
  xy.x+=.019*wave*p.y;
  float handle=.52+.5*p.y;
  xy.x*=1.-.49*pluck.y;
  xy+=pluck*handle;
  xy+=.016*wave*p*abs(z);
  xy.y+=form.z+.024*spring+.012*bloom;
  // A thin shell inverts, leaving a softly rolled lip. Its underside is
  // flattened clear of the bowl.
  float top=max(z,0.);
  float center=(kind.x==3.)?.187:.219;
  float h=.177+z*(z>0.?center:.167);
  float radius=length(p-vec2(0.,.09));
  float bowl=1.-smoothstep(.0,.89,radius);
  float dip=exp(-dot(p-press,p-press)*6.5);
  h+=.026*bloom+.03*spring+.046*wave*(1.+.78*p.y);
  // Pressure starts the roll under the finger. As the cap lets go, its
  // rim pulls the wave back to its own centre. Skip on resting petals.
  if(play.z<1.){
    vec2 origin=mix(press,vec2(0.,.09),smoothstep(.035,.90,play.z));
    float delta=length(p-origin)-play.z*1.36;
    float crest=exp(-delta*delta*43.);
    float drive=4.*play.z*(1.-play.z);
    h+=.032*drive*crest*top;
    xy+=.013*(p-origin)*drive*crest*top;
  }
  h-=.297*flip*bowl*top;
  h-=depth*(.106*dip+.022)*top*(1.-.65*flip);
  h+=.012*flip*exp(-pow(abs(radius-.78)*9.,2.))*top;
  // slightly lifted outer tip
  h+=.012*p.y+pluck.y*.48*handle;
  xy+=depth*.022*press*top;
  return vec3(rot(kind.z-1.570796327)*xy,h);
}
void main(){
  vec3 q=normalize(position);
  vec3 p=surface(q);
  vec3 t=normalize(cross(q,abs(q.y)<.78?vec3(0,1,0):vec3(0,0,1)));
  vec3 b=cross(q,t);
  vec3 da=surface(normalize(q+t*.002))-surface(normalize(q-t*.002));
  vec3 db=surface(normalize(q+b*.002))-surface(normalize(q-b*.002));
  vec3 n=normalize(cross(da,db));
  vNormal=normalMatrix*n;
  vPos=(modelViewMatrix*vec4(p,1.)).xyz;
  // A stretched petal can fold toward the light near a small screen's
  // edge. The derivative keeps the normal on the newly curved surface.
  vec2 wall=vec2(room.x,vPos.y>0.?room.y:room.z);
  vec2 over=max(vec2(0.),abs(vPos.xy)-wall+.169);
  vec2 bend=inversesqrt(vec2(1.)+35.014*over*over);
  vPos.xy-=sign(vPos.xy)*over*(1.-bend);
  vNormal.xy/=max(vec2(.18),bend*bend*bend);
  vQ=q;
  vLocal=p;
  vBowl=(1.-smoothstep(.15,.87,length(q.xy-vec2(0.,.1))))*physics.x;
  gl_Position=projectionMatrix*vec4(vPos,1.);
}
`,fc=`
varying vec3 vNormal, vQ, vLocal, vPos;
varying float vBowl;
uniform vec4 form,kind,physics,motion,hand,second;
uniform vec3 shade, mid, light, tip, cream;
uniform vec4 play, mood;
uniform vec4 expression; // blink left + right, smile, open
uniform vec2 look,press;
uniform float night;
uniform vec3 details; // finish, clock, seed
uniform sampler2D noiseMap;
uniform vec2 adjacent;
float sq(float x){return x*x;}
float disk(float d,float b){return 1.-smoothstep(-b,b,d);}
float oval(vec2 p, vec2 r, float blur) {
  return disk((length(p/r)-1.)*min(r.x,r.y),blur);
}
float arc(vec2 p,float radius, float extent){
  p.x=abs(p.x);
  vec2 end=vec2(extent,-sqrt(radius*radius-extent*extent));
  return (p.x*abs(end.y)>-p.y*end.x) ? length(p-end) : abs(length(p)-radius);
}
${lc}
vec3 face(vec3 color,vec2 p) {
  
  p.y+=.11;
  p-=look;
  float sx=p.x<0.?-1.:1.;
  float a=max(.002,length(fwidth(p))*.46);
  // Printed peach blush with a feathered edge
  vec2 u=vec2(abs(p.x),p.y);
  float grin=expression.z;
  float blink=sx<0.?expression.x:expression.y;
  vec2 cheek=(u-vec2(.535+.007*sx,-.132+.021*blink+.009*grin))/
      vec2(.162+.021*grin,.096+.017*blink);
  float flush=.42*exp(-dot(cheek,cheek)*.72)+.58*(1.-smoothstep(.39,1.14,length(cheek)));
  color=mix(color,vec3(1.,.393,.285),(.5+.138*grin)*flush);
  // A pair of cream seed marks repeats the two strokes on the last p.
  vec2 mark=u-vec2(.54,-.121+.021*blink+.009*grin);
  float first=oval(mark-vec2(-.027+.29*mark.y,.008),vec2(.019,.038),a+.003);
  float next=oval(mark-vec2(.039+.74*mark.y,-.007),vec2(.02,.025),a+.003);
  color=mix(color,vec3(1.,.973,.831),(.556+.178*grin)*max(first,next)*step(0.,sx));
  vec3 ink=vec3(.188,.095,.063);
  vec2 eye=u-vec2(.374,.06+.004*sx);
  vec2 lid=eye;
  eye.y+=blink*4.74*eye.x*eye.x-.003*blink;
  float sparkle=mood.y, love=mood.w;
  vec2 eyeR=vec2(.083+.023*blink,.112-.088*blink)*(1.+.16*sparkle+.225*mood.z);

  
  // Polished inset beads and their tiny beveled sockets.
  float d=length(eye/eyeR);
  vec2 glint=vec2(sx*eye.x,eye.y);
  color*=1.-mix(.274,.135,blink)*oval(glint+vec2(-.004,.012),eyeR*1.069,.029);
  color+=.071*oval(glint-vec2(.005,-.017),eyeR*1.12,.015);
  vec3 bead=mix(vec3(.092,.045,.029),vec3(.275,.145,.087),smoothstep(-.08,.11,eye.y));
  bead+=vec3(.13,.085,.045)*smoothstep(.64,.95,d)*(1.-smoothstep(-.085,.02,eye.y));
  vec2 pupilN=glint/eyeR;
  float edge=1.-smoothstep(.846,1.,d);
  float glow=exp(-sq((length(pupilN*vec2(1.,1.26)+vec2(-.072,.234))-.64)*5.08));
  bead+=vec3(.152,.074,.021)*glow*smoothstep(.33,.87,-pupilN.y)*edge;
  bead+=vec3(.174,.127,.111)*pow(max(0.,1.-length(pupilN-vec2(.118,.651))*.87),2.31);
  glint-=vec2(look.x*.091+motion.w*.028,look.y*.087)*(1.-blink);
  bead+=(1.-blink)*(.095*exp(-pow(length(glint-vec2(-.02,.052))*20.,2.))+
     vec3(.93,.92,.91)*oval(glint-vec2(-.025,.047),vec2(.021,.024),.004+a)+
     .485*oval(glint-vec2(.029,-.049),vec2(.011),.005+a));
  bead+=.61*sparkle*(1.-blink)*twinkle((glint-vec2(-.025,.048))/.076);
  vec2 b=vec2(sx*eye.x,eye.y)*6.5;
  float heart=length(vec2(b.x*.87,b.y+.28-.67*sqrt(abs(b.x))))-.65;
  float pupil=mix((length(eye/eyeR)-1.)*min(eyeR.x,eyeR.y),heart*.148,love);
  // A blink closes into a single rounded brushstroke.
  float shut=arc(vec2(lid.x,-lid.y-.102),.121,.086)-.022;
  pupil=mix(pupil,shut,smoothstep(.574,1.,blink)*(1.-love));
  bead=mix(bead,ink,smoothstep(.5,1.,blink));
  vec3 ruby=mix(vec3(.886,.115,.197),vec3(1.,.41,.53),smoothstep(-.09,.12,glint.y));
  ruby+=.6*oval(glint-vec2(-.053,.041),vec2(.022,.017),a);
  color=mix(color,mix(bead,ruby,love),disk(pupil,a));
  color+=.16*sparkle*oval(u-vec2(.574,-.103),vec2(.031,.018),a+.007);
  vec2 m=p-vec2(0.,-.025);
  float smile=expression.z;
  float open=expression.w;
  float roundness=mood.z;
  m.y-=m.x*(.091+.033*smile)*(1.-open)*(1.-roundness);
  float w=.126+.019*smile;
  float rr=w+.011;
  // The smile draws in at both corners before it rounds into an O.
  float span=w*(1.-smoothstep(.0,1.,roundness));
  vec2 curve=m-vec2(0.,mix(.041,rr-.038,roundness));
  float mouth=arc(curve,rr,span)-mix(.025,.071,roundness*roundness);
  vec2 mouthUV=(m-vec2(0.,-.027-open*.054))/vec2(1.,.64+open*.51);
  float bowl=length(mouthUV)-.139;
  float cap=m.y-.018+.38*m.x*m.x;
  float happy=max(bowl,cap)+sq(max(.0,.04-abs(bowl-cap)))*6.25;
  mouth=mix(mouth,happy,smoothstep(.01,.69,open)*(1.-roundness));
  color*=1.-.22*disk(mouth,.016);
  color+=.054*disk(mouth-.011,.011);
  vec3 tongue=mix(ink,vec3(.982,.395,.369),smoothstep(.6,.9,open)*oval(m-vec2(.009,-.255),vec2(.128,.091),a));
  color=mix(color,tongue,disk(mouth,a));
  return color;
}
void main(){
  vec3 local=vLocal;
  vec3 q=normalize(vQ);
  float hub=kind.y;
  vec3 n=normalize(vNormal);
  vec3 l=normalize(vec3(-.62,.85,.83));
  vec3 r=normalize(vec3(.92,.24,.24));
  // Fine powder in object space breaks up both light and reflected softboxes.
  vec2 tex=q.xy+vec2(.17,-.15)*q.z+details.z*.21;
  vec3 powder=texture2D(noiseMap,tex*(.64+hub*.43)).rgb-.5;
  vec3 dust=texture2D(noiseMap,tex*vec2(.135,.169)).rgb-.5;
  n=normalize(n+.04*powder+.008*dust);
  float diffuse=dot(n,l), back=dot(n,r);
  float up=n.z;
  float value=.59*diffuse+.16*up+.055*back+.31;
  vec3 c=mix(shade,mid,smoothstep(-.23,.49,value));
  c=mix(c,light,smoothstep(.42,1.,value));
  float dist=length(local.xy);
  float ao=1.;
  if(hub<.5) {
    // Occlusion beneath the face and in the seams between petals.
    vec2 cover=local.xy-motion.xy;
    vec2 drag=hand.xy+second.xy;
    cover-=.455*drag;
    cover-=drag*dot(drag,cover)*.81;
    float contact=length(cover)-form.w*(1.+.054*physics.w+.225*mood.x);
    float penumbra=length(cover-vec2(.057,-.069))-form.w;
    float under=exp(-max(0.,contact)*20.);
    float under2=exp(-max(0.,penumbra)*9.);
    float halfSector=3.14159265/kind.w;
    vec2 dir=vec2(cos(kind.z),sin(kind.z));
    vec2 rel=vec2(dot(local.xy,dir),dot(local.xy,vec2(-dir.y,dir.x)));
    float seam=rel.x*sin(halfSector)-abs(rel.y)*cos(halfSector);
    float near=exp(-max(0.,seam)*28.)*(1.-smoothstep(form.z+.015,form.z+.216,dist));
    float roll=mix(adjacent.x,adjacent.y,step(0.,rel.y));
    ao=1.-.258*under-.122*under2-.222*near*(1.-roll*.5)-.105*vBowl;
    c=mix(c,mid,vBowl*.22);
    c*=1.-vec3(.008,.147,.177)*vBowl;
    c=mix(c,tip,.055*smoothstep(.7,1.,dist));
    // A warm band of transmitted light just behind the rolled edge.
    float band=exp(-sq((n.z-.38)*5.66))*smoothstep(.36,.89,dist);
    float key=max(0.,.71*n.x-.64*n.y+.22*n.z);
    float wax=smoothstep(.17,.88,key)*band;
    c=mix(c,mid*vec3(.993,.815,.7),.221*smoothstep(.57,.91,key));
    c=mix(c,tip,.453*wax);
    c=mix(c,tip, .205*vBowl*smoothstep(.19,.91,q.z)*(.58+.42*key));
    float root=smoothstep(.351,.879,q.y+.125);
    c=mix(c,shade,.077*(1.-root)*smoothstep(.5,1.,ao));
  } else {
    float edge=1.-smoothstep(.093,.827,n.z);
    float front=.77*diffuse+.219*up;
    vec3 custard=mix(vec3(1.,.943,.833),cream,.55);
    vec3 honey=mix(vec3(.856,.541,.337),mid*.824,.236);
    vec3 milk=mix(custard*vec3(.972,.796,.708),custard,smoothstep(-.726,.736,front));
    c=mix(milk,vec3(1.,.99,.947),.794*smoothstep(.124,1.019,front));
    c=mix(c,honey,.61*edge);
    float fill=max(0.,dot(n,normalize(vec3(.49,-.78,.367))));
    c+=vec3(.132,.129,.108)*pow(fill,5.)*exp(-sq((n.z-.412)*6.81));
    c+=vec3(.11,.128,.141)*pow(max(0.,dot(n,normalize(vec3(.54,.83,.296)))),7.);
    // Soft window with one small pane below. Broad in front, narrow on the roll.
    vec2 pane=vec2(n.x*.699+n.y*.715,-.715*n.x+.699*n.y);
    float key=1.-smoothstep(.48,1.30,length((pane-vec2(.012,.779-.51*pane.x*pane.x))/vec2(.24,.055)));
    float lamp=1.-smoothstep(.46,1.18,length((pane-vec2(-.26,.705))/vec2(.068,.054)));
    c=mix(c,vec3(1.,1.,.994),min(1.,.927*key+.751*lamp));
    c+=vec3(.051,.064,.071)*exp(-sq((n.z-.328)*10.1));
    c+=(.064*powder.r+.033*dust.b)*(edge+.46)*vec3(.615,.82,1.);
    c+=vec3(.018,.021,.033)*pow(1.-clamp(n.z,0.,1.),3.7);
    ao=1.-.192*(1.-smoothstep(.248,.459,local.z));
  }
  // Wide bounced light and smaller glossy highlights in the resin.
  float fres=pow(1.-clamp(n.z,0.,1.),3.);
  vec3 h=normalize(l+vec3(0.,0.,1.));
  float spec=max(0.,dot(n,h));
  float sidelight=max(0.,dot(n,normalize(vec3(-.78,.46,.418))));
  float rim=max(0.,dot(n,normalize(vec3(.72,.68,.32))));
  float gl=pow(spec,16.)*.142+pow(spec,108.)*.286+pow(sidelight,48.)*.471+pow(rim,18.)*.265;
  float kicker=pow(max(0.,dot(n,normalize(vec3(.681,.68,.278)))),88.);
  gl+=.265*kicker;
  gl+=.055*pow(max(0.,dot(n,normalize(vec3(.47,-.77,.31)))),16.);
  gl+=.035*max(0.,back)+.104*fres;
  c=mix(c,vec3(1.,.994,.925),gl*(1.-.55*hub));
  c+=vec3(.037,.023,.003)*pow(max(0.,dot(n,normalize(vec3(-.47,.14,.86)))),9.);
  c+=vec3(.069,.029,.009)*pow(max(0.,dot(n,normalize(vec3(.28,-.76,.35)))),7.);
  c+=vec3(.026,.021,.015)*pow(spec,7.);
  c*=mix(vec3(1.),vec3(1.22,.53,.28),1.-ao);
  c*=ao;
  // Curved studio strip and small secondary softbox.
  vec3 axis=normalize(vec3(-.502,.565,.636));
  vec3 a1=normalize(cross(axis,vec3(0.,0.,1.)));
  vec3 a2=cross(a1,axis);
  vec2 uv=vec2(dot(n,a1),dot(n,a2));
  float box=(1.-smoothstep(.32,1.31,length(uv/vec2(.248,.089))))*smoothstep(.72,.94,dot(n,axis));
  float fleck=pow(max(0.,dot(n,normalize(vec3(-.678,.268,.688)))),396.);
  float windowlight=(1.-smoothstep(.42,1.19,length((uv-vec2(.002,.163))/vec2(.164,.03))))*
    smoothstep(.72,.94,dot(n,axis));
  c=mix(c,vec3(1.,1.,.97),(.753*box+.587*fleck+.304*windowlight)*(1.-.69*hub)*smoothstep(.60,1.,ao));
  vec3 micro=texture2D(noiseMap,tex*vec2(.349,.401)).rgb-.5;
  if(hub<.5) {
    c=finishCoat(c,q,n,spec,box,ao);
    if(play.z<1.){
      vec2 origin=mix(press,vec2(0.,.09),smoothstep(.035,.90,play.z));
      vec2 d=q.xy-origin;
      float delta=length(d)-play.z*1.36;
      float crest=exp(-delta*delta*112.)*4.*play.z*(1.-play.z);
      float window=.52+.48*smoothstep(-.33,.41,dot(d,localLight()));
      c=mix(c,vec3(1.,.993,.922),(.24+.214*window)*crest*max(q.z,0.));
    }
    float glaze=exp(-sq((q.y-play.y*2.9+1.41-.35*q.x)*4.));
    c=mix(c,vec3(1.,.987,.886),(.25*glaze+.069)*play.y*max(0.,q.z));
  }
  vec3 film=texture2D(noiseMap,vLocal.xy*1.05).rgb-.5;
  c+=(.041*powder.r+.016*dust.b+.031*micro.r+.038*film.g)*(1.-hub*.19);
  c=mix(c,c*.85,smoothstep(.425,.50,micro.b)*.52);
  
  if(night>.0001) {
    // A small amber source inside the round center, moonlight from
    // above and a colored echo from the floor. Shine stays specular.
    float moon=pow(max(.0,dot(n,normalize(vec3(-.524,.763,.274)))),5.);
    float edge=1.-smoothstep(.103,.539,n.z);
    vec3 sky=vec3(.417,.654,1.)*(.762*moon+.387*edge+.415*pow(rim,5.));
    vec3 evening;
    if(hub>.5){
      float lantern=1.-smoothstep(.47,1.19,length(q.xy));
      float breath=.033*sin(2.14*details.y)+.128*physics.y+.133*mood.x;
      vec3 warm=mix(vec3(.978,.697,.489),vec3(1.,.961,.814),lantern);
      evening=c*warm*(.937+breath)+sky*.253;
      evening+=vec3(.089,.068,.038)*lantern;
      evening=mix(evening,mid,.062*edge);
      evening+=vec3(.046,.072,.115)*pow(spec,41.)+.138*box;
    }else{
      // Each real press kindles one petal. Tint comes from the resin,
      // concentrating in the deep dimple and shining through the rim.
      float reach=1.-smoothstep(.226,1.032,dist);
      float roll=smoothstep(.157,.828,n.z);
      float spark=pow(spec,111.)+.51*box+.21*kicker;
      float popped=clamp(physics.x,0.,1.);
      float touch=clamp(.836*physics.y+.86*play.y+.478*play.x+.517*max(.0,physics.z),.0,1.);
      float hot=exp(-dot(q.xy-press,q.xy-press)*2.1);
      float glass=step(1.95,details.x)*(1.-step(2.5,details.x))+step(3.73,details.x);
      float core=exp(-dot(q.xy,q.xy)*2.114);
      vec3 dye=mix(c,mid*max(.063,ao),.126);
      // A soft band just inside the wall of the well concentrates
      // the light. The outer lip remains a deeper shade of the resin.
      float well=length(q.xy-vec2(0.,.079));
      float ringGlow=exp(-sq((well-.54)*9.1))*(.29+.71*smoothstep(-.33,.59,dot(q.xy,vec2(.52,-.84))));
      float led=exp(-sq(length(q.xy-vec2(.127,-.084))*2.589));
      float bounce=.5*(clamp(adjacent.x,0.,1.)+clamp(adjacent.y,0.,1.));
      vec3 glow=mix(mid,tip,.48);
      float lamp=reach*(.57+.43*roll);
      float on=clamp(.867*popped+.253*touch,0.,1.);
      // A velvet falloff at the outside and a thin reflected crescent.
      evening=dye*vec3(.614,.656,.822)+vec3(.017,.021,.063)*(.235+.765*roll);
      evening+=dye*vec3(.362,.223,.093)*lamp+sky*.481;
      evening+=vec3(.203,.119,.071)*lamp*(.856+.144*ao);
      evening+=glow*(.118*core*glass+.228*touch*hot+.197*on+.062*bounce);
      evening+=mid*vec3(.145,.082,.071)*roll;
      evening+=vec3(1.,.603,.371)*.16*pow(max(0.,dot(n,normalize(vec3(.36,-.75,.522)))),5.);
      evening+=vec3(1.,.823,.516)*(.156*core+.117*clamp(vBowl,.0,1.))*on;
      evening+=vec3(1.,.92,.86)*(.386*led+.289*ringGlow)*on;
      float value=dot(evening,vec3(.32,.57,.11));
      evening=mix(vec3(value),evening,1.127-.086*on);
      evening*=.727+.278*ao;
      // Roll bright regions back before adding the crisp window reflection.
      vec3 high=max(evening-.674,vec3(0.));
      evening=evening-high+high/(1.+high*1.947);
      evening=mix(evening,vec3(.984,.976,1.),clamp(.482*spark,.0,.86));
      float glint=smoothstep(.887,1.036,min(c.r,min(c.g,c.b)));
      evening=mix(evening,c*vec3(1.,.994,.97),glint*(.518+.351*step(4.8,details.x)));
    }
    c=mix(c,evening,night);
  }
  if(hub>.5 && q.z>0.) {
    float pressShade=.155*(1.-.95*mood.x)*physics.y*exp(-5.8*dot(q.xy-hand.zw,q.xy-hand.zw))*(1.-smoothstep(.01,.34,length(hand.xy)));
    c*=1.-pressShade*vec3(.58,1.,1.3);
    c=face(c,q.xy);
  }
  gl_FragColor=vec4(c,1.);
}
`,hc=`
varying vec2 v, ndc;
void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);ndc=gl_Position.xy;}
`,dc=rt+`
varying vec2 v, ndc;
uniform vec4 form;
uniform vec4 petals[10];
uniform float night;
uniform vec3 glow;
uniform float bulb[10];
uniform vec4 info; // count, lift, opacity, kind
void main(){
  float a=0., b=0., c=0.;
  float spill=0.;
  float lift=info.y;
  for(int i=0;i<10;i++) {
    if(float(i)>=info.x) break;
    vec4 p=petals[i];
    vec2 d=v-p.xy;
    mat2 turn=mat2(p.z,-p.w,p.w,p.z);
    vec2 wh=vec2(form.y,form.x);
    float spot=length(turn*(d-vec2(.016,-.023))/wh);
    a=max(a,1.-smoothstep(.745,1.042+lift,spot));
    if(night>.001)spill=max(spill,bulb[i]*(1.-smoothstep(.57,1.772,spot)));
    float blur=length(turn*(d-vec2(.052,-.066)-lift*vec2(.4,-.59))/(wh+lift*.39));
    b=max(b,1.-smoothstep(.695,1.306,blur));
    float soft=length(turn*(d-vec2(.112,-.14))/(wh+.025+lift*.4));
    c=max(c,1.-smoothstep(.43,1.77,soft));
  }
  float base=1.-info.z;
  if(base>.0){
    // As the petals fold under the head, the head itself casts a
    // round pool of light and shade. Fade it with the actual lift.
    float r=form.w*(1.+.27*lift);
    float contact=length(v-vec2(.016,-.023))/r;
    float near=length(v-vec2(.052,-.066)-lift*vec2(.4,-.59))/(r+lift*.39);
    float far=length(v-vec2(.099,-.131))/(r+.025+lift*.4);
    a=mix(a,1.-smoothstep(.737,1.14+lift,contact),base);
    b=mix(b,1.-smoothstep(.697,1.35,near),base);
    c=mix(c,1.-smoothstep(.42,1.79,far),base);
  }
  float A=(.458*a+.233*b+.146*c)/(1.+lift*4.);
  A*=(1.-smoothstep(.822,1.,length(ndc)))*edgeLight(ndc);
  vec3 ink=mix(vec3(.443,.287,.164),vec3(.318,.184,.087),a);
  if(night>.0){
    vec3 reflected=mix(vec3(.082,.092,.188),glow,.177+.468*spill);
    ink=mix(ink,mix(reflected,vec3(.028,.031,.086),smoothstep(.049,.86,b)),night);
    ink=mix(ink,glow,.346*spill*night);
    A=mix(A,min(.972,.456*a+.32*b+.279*c+.398*spill)*edgeLight(ndc)*(1.-smoothstep(.762,.981,length(ndc)))/(1.+3.*lift),night);
  }
  gl_FragColor=vec4(ink,A);
}
`;var{Vector4:St,Vector2:ia}=oe,pc=t=>new B(...t.substring(1).match(/../g).map(e=>parseInt(e,16)/255)),uc=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}])),na=2.76,mc=-.24;function s3(t){if(!t)return new $e(1,_?62:96,_?42:64).rotateX(Math.PI/2);let e=new We;return e.setAttribute("position",new ke(t[0],3)),e.setIndex(new ke(t[1],1)),e}var aa=class{constructor(e,o){this.canvas=e,this.renderer=new I1({canvas:e,alpha:!0,antialias:!0,powerPreference:"default"}),this.renderer.outputColorSpace=gs,this.scene=new ye,this.camera=new Ge(-na/2,na/2,na/2,-na/2,.01,20),this.camera.position.z=5,this.table=new be,this.table.rotation.x=mc,this.table.position.y=-.063,this.scene.add(this.table),this.toy=new be,this.table.add(this.toy),this.map=sa(o?.grain),this.floorVars={night:0,bulb:new Float32Array(10),glow:new B,boundaries:new le(1.37,1.37,1.37,0),form:new St,petals:Array.from({length:10},()=>new St),info:new St},this.shadow=new ie(new ue(3.5,3.5),new H({vertexShader:hc,fragmentShader:dc,uniforms:uc(this.floorVars),transparent:!0,depthWrite:!1})),this.table.add(this.shadow),this.geometry=s3(o?.ball),this.parts=Array.from({length:11},(s,i)=>{let n={night:0,room:new B(1.357,1.357,1.357),play:new St(0,0,1,0),mood:new St(0,0,0,0),form:new St,physics:new St,hand:new St,second:new St,motion:new St,kind:new St,pluck:new ia,press:new ia,shade:null,mid:null,light:null,tip:null,cream:null,expression:new St,look:new ia,details:new B,noiseMap:this.map,adjacent:new ia},a=new H({uniforms:uc(n),vertexShader:cc,fragmentShader:fc}),r=new ie(this.geometry,a);return r.frustumCulled=!1,this.toy.add(r),{mesh:r,vars:n}}),this.base=new ie(new $e(1,_?32:48,_?20:32),new S1({color:12221728})),this.base.position.z=.126,this.toy.add(this.base),this.switch(0)}switch(e){let o=Ms[e];this.id=e,this.f=o,this.base.scale.set(o.face*1.036,o.face*1.036,.11),this.base.material.color.set(o.shade).multiplyScalar(.76).convertLinearToSRGB();let s={};for(let r of["mid","light","shade","tip","cream"])s[r]=pc(o[r]);let{form:i,info:n,petals:a}=this.floorVars;this.floorVars.glow.copy(s.mid),i.set(o.w,o.l,o.ring,o.face),n.set(o.n,0,1,e);for(let[r,{mesh:l,vars:c}]of this.parts.entries()){l.visible=r<o.n||r===10;let f=ro(o,r);r<10&&a[r].set(Math.cos(f)*o.ring,Math.sin(f)*o.ring,Math.cos(f),Math.sin(f)),c.form.copy(i),c.kind.set(e,r===10?1:0,f,o.n);for(let[d,h]of Object.entries(s))l.material.uniforms[d].value=h;c.physics.set(0,0,0,0),c.motion.set(0,0,1,0),c.hand.set(0,0,0,0),c.second.set(0,0,0,0),c.press.set(0,0),c.adjacent.set(0,0),c.look.set(0,0),c.expression.set(0,0,0,0)}}friend(){let o=this.parts[10].mesh.material.clone(),s=Ms[0],i=o.uniforms;i.noiseMap.value=this.map;for(let r of["shade","mid","light","tip","cream"])i[r].value=pc(s[r]);i.form.value.set(s.w,s.l,s.ring,s.face),i.kind.value.set(0,1,0,s.n),i.room.value.setScalar(3);for(let r of["hand","second","physics","mood","motion","expression"])i[r].value.set(0,0,0,0);i.look.value.set(0,0),i.details.value.set(0,0,10);let n=Object.fromEntries(Object.entries(i).map(([r,l])=>[r,l.value]));return{mesh:new ie(this.geometry,o),vars:n}}size(e){(this.canvas.width!==e||this.canvas.height!==e)&&this.renderer.setSize(e,e,!1)}draw(e){if(e){this.id!==e.id&&this.switch(e.id);let o=this.f.n,s=e.radius*(1.036-.244*e.fold);this.base.scale.set(s,s,.11);let i=e.carry||0;this.table.rotation.set(mc+e.tiltX,e.tiltY+.216*i,e.spin-.223*i),this.toy.scale.set(e.scale*(1+e.wide),e.scale*(1-e.wide),e.scale),this.shadow.scale.setScalar(e.scale),this.toy.position.z=e.lift,at(this.floorVars.boundaries,e.room),this.floorVars.info.y=e.lift;let n=1-e.fold*.71;this.floorVars.info.z=1-Math.min(1,Math.max(0,e.fold*1.12)),this.floorVars.form.set(this.f.w*n,this.f.l*n,this.f.ring*n,e.radius),this.shadow.material.uniforms.night.value=e.roomTone||0;for(let a=0;a<=10;a++){if(a>=o&&a!==10)continue;let r=this.parts[a].vars;if(this.parts[a].mesh.material.uniforms.night.value=e.roomTone||0,e.room&&r.room.set(Math.min(e.room.side,1.349),Math.min(e.room.sky,1.349),Math.min(e.room.floor,1.349)),r.form.w=e.radius,a!==10){let l=e.petals[a];this.parts[a].mesh.scale.set(l.grow,l.grow,.27+.73*l.grow),this.parts[a].mesh.rotation.z=l.turn,r.play.set(l.wave,l.shine,l.ring,l.shift),r.physics.set(l.pop.x,l.hold.x,l.kick.x,e.pulse),this.floorVars.bulb[a]=Math.min(1,Math.max(0,l.pop.x+.61*l.hold.x+.286*l.shine)),r.press.set(l.hitX,l.hitY),r.pluck.set(l.flex.x,l.pull.x);let c=ro(this.f,a)+l.turn,f=Math.cos(c),d=Math.sin(c),h=(this.f.ring+l.pull.x*.38+l.wave*.031)*l.grow;this.floorVars.petals[a].set(f*h+d*l.flex.x*.34,d*h-f*l.flex.x*.34,f,d),r.adjacent.set(e.petals[(a+1)%o].pop.x,e.petals[(a+o-1)%o].pop.x)}else r.physics.set(0,e.press,0,e.pulse),r.expression.set(e.left,e.right,e.smile,e.open),r.look.set(e.lookX,e.lookY);r.mood.set(e.extra,e.gloss,e.surprise,e.adoring),r.details.set(e.finish,e.reduced?0:e.time,a),r.motion.set(e.headX,e.headY,1,e.nod),r.hand.set(...e.hands[0]),r.second.set(...e.hands[1])}}this.renderer.render(this.scene,this.camera)}};var vc=`
vec4 fetchExit(vec2 uv){
  vec4 pair=texture2D(exitData,uv);
  vec2 xy=pair.zw*2.-1.;
  return vec4(xy,-sqrt(max(.0001,1.-dot(xy,xy))),
    dot(pair.xy,vec2(5.,5./255.))-7.5);
}
vec3 throughJelly(vec3 n,vec3 ray,vec3 baseColor,vec2 uv,float initialDepth,float h) {
  // Track a refracted ray to the live rear surface of the wobbling mould.
  // The bookend plane is perpendicular to the optical axis (orthographic).
  vec2 screen=ray.xy/2.76;
  float slope=1./max(.5,-ray.z);
  float farT=initialDepth*slope;
  float nearT=0.;
  vec4 hit=fetchExit(uv);
  float t=farT*.69;
  for(int i=0;i<4;++i){
    vec4 next=fetchExit(uv+screen*t);
    float delta=eye.z+ray.z*t-next.w;
    if(next.w < -6. || delta<0.)farT=t;
    else {
      nearT=t;
      hit=next;
      farT=max(farT,t+delta*slope*.88);
    }
    t=mix(nearT,farT,.58);
  }
  vec3 rear=normalize(hit.xyz);
  float facing=max(0.,dot(ray,rear));
  float reflective=fade(.58,.81,facing);
  vec3 outside=refract(ray,-rear,1.34);
  vec3 reflectDir=reflect(ray,rear);
  vec3 dir=mix(outside,reflectDir,reflective);
  float power=clamp(t*.53,.0,1.);
  float floorHit=soft(.47,.89,-rear.y);
  float bright=soft(-.77,.79,dir.x+.62*dir.y+.4*dir.z);
  float edge=.65*pow(1.-clamp(n.z,.0,1.),.82);
  float diffuse=dot(n,normalize(vec3(-.83,.445,.354)));
  float light=dot(n,key);
  // Long paths approach the saturated dye, short ones carry the studio light.
  vec3 transmitted=mix(lit,juice,.43+.24*dir.x);
  transmitted=mix(transmitted,dark,power*.72);
  vec3 absorp=exp(-t*(vec3(1.)-tint)*1.6);
  transmitted=mix(transmitted,absorp,.54);
  float innerGlow=.65*soft(-.12,.86,dir.x)+.56*soft(-.49,.97,dir.y)+.34*edge;
  float glimmer=exp(-sq((dir.x-.594)*5.3))*soft(-.19,.8,dir.y);
  vec3 depthColor=mix(dark*.71,transmitted,clamp(.69+.49*light-.45*reflective+.1*bright,.06,1.));
  depthColor+=tint*(.28*innerGlow+.16*glimmer);
  depthColor+=juice*glimmer*.21;
  depthColor=mix(depthColor,mix(dark,tint,.31+.52*diffuse),.37*floorHit);
  // Spill from the luminous table under the soft body.
  float caustic=range(n,vec3(.518,-.223,.84),7.)+.65*range(n,vec3(.03,-.52,.91),9.);
  vec3 c=mix(baseColor*.873,depthColor,.626);
  c*=.76+.31*soft(-.65,.53,diffuse);
  c=mix(c,lit,.37*edge);
  c+=.184*caustic*juice;
  c+=.12*tint*range(n,vec3(-.58,-.26,.66),5.);
  c+=.22*juice*pow(1.-power,2.)*soft(.043,.35,h);
  c+=vec3(.095,.026,.018)*soft(-.32,.73,light);
  c+=.078*vec3(.81,.43,.28)*exp(-sq((h-.127)*13.));
  return c;
}
`;var fs=`
attribute vec3 base;
#ifdef WHIPPED
 attribute float ao;
#endif
varying float occ;
varying vec3 nrm,p,eye,ref;
varying vec2 st;
void main(){
  ref=base;p=position;
  nrm=normalMatrix*normal;
  eye=(modelViewMatrix*vec4(p,1.)).xyz;
  st=uv;
  occ=0.;
#ifdef WHIPPED
  occ=ao;
#endif
  gl_Position=projectionMatrix*vec4(eye,1.);
}
`,mt=`
varying vec3 nrm,p,eye,ref;
varying vec2 st;
varying float occ;
uniform float clock,flavor;
uniform sampler2D powder;
uniform vec4 lantern;
#ifdef GEL
uniform vec3 pigmentDark,pigmentTint,pigmentLit,pigmentJuice;
uniform vec3 nextTint,nextLit,nextDark,nextJuice;
vec3 dark,tint,lit,juice;
#else
uniform vec3 dark,tint,lit,juice;
#endif
uniform vec4 mood;
uniform vec2 look;
const vec3 key=vec3(-.626,.711,.319);
const vec3 left=vec3(-.865,.212,.452);
const vec3 right=vec3(.905,.344,.245);
float sq(float x){return x*x;}
float soft(float a,float b,float x){return smoothstep(a,b,x);}
float fade(float a,float b,float x){return 1.-smoothstep(a,b,x);}
float circle(vec2 p,vec2 r,float b){
  return fade(1.-b,1.+b,length(p/r));
}
float range(vec3 n,vec3 h,float w){
  return pow(max(dot(n,normalize(h)),.0),w);
}
float noise(vec2 u){
 vec3 q=fract(vec3(u.xyx)*vec3(.1031,.1030,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float panel(vec3 n,vec3 normal,vec2 size,float roll,float radius,float blur){
  vec3 a=normalize(normal);
  vec3 u=normalize(cross(a,vec3(.0,.001,1.)));
  vec3 v=cross(u,a);
  vec2 uv=vec2(dot(n,u),dot(n,v));
  uv=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*uv;
  vec2 q=abs(uv)-size+radius;
  float d=length(max(q,.0))+min(max(q.x,q.y),.0)-radius;
  return step(.5,dot(n,a))*fade(-blur,blur,d);
}
vec3 midnight(vec3 color,vec3 n){
  float moon=range(n,vec3(-.469,.792,.386),5.);
  float bounce=range(n,vec3(.38,-.741,.49),4.);
  float edge=pow(1.-clamp(n.z,.0,1.),2.);
  vec3 blue=vec3(.392,.511,.937);
  vec3 dusk=color*vec3(.819,.809,.946);
  dusk+=blue*(.282*moon+.123*edge);
  dusk+=tint*(.36*bounce+.059*lantern.y);
  return mix(color,dusk,lantern.x);
}
vec3 polish(vec3 c,vec3 n,float gloss){
  float rim=pow(1.-clamp(n.z,.0,1.),3.);
  float wide=range(n,vec3(-.43,.69,.65),12.);
  float main=panel(n,vec3(-.49,.602,.61),vec2(.187,.074),.094,.069,.016);
  float dotLight=range(n,vec3(-.641,.405,.679),837.);
  float side=panel(n,vec3(-.886,.278,.402),vec2(.28,.059),1.436,.047,.02);
  float fill=panel(n,vec3(.828,.437,.362),vec2(.226,.041),-.912,.032,.021);
  float sun=range(n,vec3(.34,.914,.245),64.);
  float sheen=main*.74+side*.37+fill*.72+dotLight+.58*sun+.28*wide;
  sheen+=.35*rim+.19*range(n,vec3(.48,-.61,.56),14.);
  return mix(c,vec3(1.,.999,.963),clamp(sheen*gloss,.0,.986));
}
`,xc=`
varying vec3 nrm,eye;
void main(){
  float depth=clamp((eye.z+7.5)*.2,.0,1.);
  vec2 code=vec2(depth,fract(depth*255.));
  code.x-=code.y/255.;
  gl_FragColor=vec4(code,.5+.5*normalize(nrm).xy);
}
`,hs=`
float arc(vec2 p,float radius,float x){
  vec2 end=vec2(x,-sqrt(radius*radius-x*x));
  p.x=abs(p.x);
  if(p.x*abs(end.y)>-p.y*end.x)return length(p-end);
  return abs(length(p)-radius);
}
vec3 paintFace(vec3 color,vec2 q,float aa){
  q-=look;
  float sx=q.x<0.?-1.:1.;

  vec2 m=vec2(abs(q.x),q.y);
  float smile=mood.z, gape=mood.w;
  #ifdef CONFECTION
    vec2 cheek=m-vec2(.319,-.066+.006*smile);
  #else
    vec2 cheek=m-vec2(.349,-.066+.006*smile);
  #endif
  float blush=circle(cheek,vec2(.094,.055),.57);
  color=mix(color,vec3(1.,.708,.612),blush*(.56+smile*.28));
  float strokes=circle(cheek-vec2(-.018+.29*cheek.y,.009),vec2(.012,.023),.32)+
                circle(cheek-vec2(.024+.74*cheek.y,0.),vec2(.013,.016),.29);
  color=mix(color,vec3(1.,.963,.882),strokes*(.72+.174*smile)*step(0.,sx));
  float closed=sx<0.?mood.x:mood.y;
  vec2 ep=m-vec2(.239,.044);
  float lid=arc(vec2(ep.x,-ep.y-.062),.075,.052)-.0142;
  ep.y+=closed*(ep.x*ep.x*6.09-.007);
  vec2 radii=vec2(.052+.014*closed,.073-.059*closed);
  vec2 el=vec2(ep.x*sx,ep.y);
  float ed=length(el/radii);
  color*=1.-.34*circle(el+vec2(.001,.005),radii*1.12,.22);
  color+=vec3(.096,.142,.107)*circle(el-vec2(.002,-.009),radii*1.08,.125);
  vec3 choc=mix(vec3(.091,.025,.04),vec3(.235,.076,.065),smoothstep(-.049,.092,el.y));
  choc+=.105*soft(.68,1.,ed)+.15*range(normalize(vec3(el/radii,.84)),vec3(-.5,.68,.6),4.);
  choc+=(1.-closed)*(.98*circle(el-vec2(-.015,.028),vec2(.0135,.015),.197)+.36*circle(el-vec2(.021,-.031),vec2(.0065),.3));
  float shape=mix((ed-1.)*min(radii.x,radii.y),lid,soft(.562,1.,closed));
  choc=mix(choc,vec3(.151,.073,.057),soft(.51,1.,closed));
  color=mix(color,choc,fade(-aa,aa,shape));
  vec2 mouth=q+vec2(.0,.008-q.x*.093*(1.-gape));
  float wid=.077+.018*smile, rad=wid+.011;
  float d=arc(mouth-vec2(0.,.018),rad,wid)-.016;
  vec2 uv=mouth+vec2(.0,.034+gape*.012);
  float bottom=length(uv*vec2(.926,1.23-.33*gape))-.089;
  float top=mouth.y-.019+mouth.x*mouth.x*.44;
  float happy=max(bottom,top)+sq(max(.0,.029-abs(top-bottom)))*8.62;
  d=mix(d,happy,soft(.01,.52,gape));
  color*=1.-.25*fade(-aa,.014,d);
  vec3 lip=vec3(.159,.043,.049);
  lip=mix(lip,vec3(1.,.452,.446),soft(.5,.79,gape)*circle(uv+vec2(.008,.097),vec2(.095,.049),.09));
  color=mix(color,lip,fade(-aa,aa,d));
  return color;
}
`,bc=`#define GEL
`+mt+hs+`
uniform sampler2D exitData;
uniform vec2 viewport,originPx;
uniform vec2 crown;
uniform vec3 flow;
${vc}
${G1}
float foam(vec2 uv,float radius){
  vec2 cell=floor(uv);
  float hash=noise(cell);
  vec2 m=(fract(uv)-.5)+vec2(hash-.5,noise(cell+6.)-.5)*.62;
  float d=length(m)/radius;
  float size=.78+.24*sin(hash*37.);
  float spec=exp(-sq(length(m/radius+vec2(.32,-.4))*3.4));
  return step(.722,hash)*(.48*spec+.16*exp(-sq((d-size)*5.))+.24*fade(.38,.98,d));
}
${U1}
void main(){
  vec3 n=normalize(nrm);
  // The newly mixed layer sloshes through the whole volume. A narrow
  // meniscus against the skin stays visible as the mould folds over.
  float level=clamp(1.196*flow.x-.086,-.09,1.11);
  float crest=sin(clamp(flow.x*3.141593,.0,3.141593));
  vec2 surf=ref.xy;
  float hiss=clock*2.27+surf.y*2.72;
  float slosh=flow.y*surf.x+flow.z*sin(10.*surf.x-.62*hiss)*1.67;
  float curl=.041*sin(4.7*surf.x+.62*hiss)+.028*cos(5.2*surf.y+surf.x*2.57-.55*hiss)+.018*sin(hiss*.43);
  float liquid=level-ref.z+(curl+slosh)*crest;
  float syrup=soft(-.031,.027,liquid);
  float surfDepth=soft(-.145,.164,liquid+.042);
  float foamLine=exp(-sq((liquid+.013)*92.))*crest;
  float glowLine=exp(-sq((liquid-.027)*17.))*crest;
  float fill=.33*surfDepth+.67*syrup;
  dark=mix(pigmentDark,nextDark,fill);
  tint=mix(pigmentTint,nextTint,fill);
  lit=mix(pigmentLit,nextLit,fill);
  juice=mix(pigmentJuice,nextJuice,fill);
  vec4 packedExit=texture2D(exitData,(gl_FragCoord.xy-originPx)/viewport);
  float thickness=clamp(eye.z+7.5-dot(packedExit.xy,vec2(5.,5./255.)),.0,2.55);
  vec2 rear=packedExit.zw*2.-1.;
  vec3 ray=refract(vec3(.0,.0,-1.),n,.737);
  pour(fill,ray,thickness);
  float a=clamp(n.z,0.,1.);
  float h=clamp(ref.z,0.,1.);
  float shine=dot(n,key);
  float width=length(ref.xy);
  float rim=pow(1.-a,2.);
  vec3 color=mix(dark,tint,soft(-.59,.75,shine+.33*h));
  float inner=pow(1.-clamp(thickness*.531,0.,1.),.8);
  color=mix(color,lit,clamp(.48*h+.31*shine+.13*soft(.2,.75,ref.x),.0,.82));
  float rearLens=dot(ray.xy,rear);
  float refrLight=soft(-.46,.65,.64*rear.y-.58*rear.x-.23*rearLens);
  vec3 transmission=mix(tint,juice,refrLight*.85);
  float bridge=exp(-sq((h-.239)*5.4));
  float bright=max(.0,dot(n,normalize(vec3(.42,-.54,.7))));
  color=mix(color,transmission,.21+.22*bridge+.10*bright);
  float fire=range(n,vec3(.49,-.45,.791),5.)+.51*range(n,vec3(-.16,-.73,.59),7.);
  color+=vec3(.181,.113,.046)*fire;
  color=mix(color,lit,.146*inner);
  color=mix(color,juice,.39*inner*inner);
  if(flavor>-1.)color=throughJelly(n,ray,color,(gl_FragCoord.xy-originPx)/viewport,thickness,h);
  color=confection(color,n,ray,fill,h);
  // Refracted horizon and the occluded underside of the mould.
  vec3 glaze=mix(max(pigmentLit,nextLit),vec3(1.),.226);
  color=mix(color,glaze,.26*glowLine+.35*foamLine);
  color*=1.-.169*crest*exp(-sq((liquid+.038)*51.));
  color+=max(pigmentTint,nextTint)*.088*glowLine;
  float heel=soft(.016,.106,h);
  color*=mix(vec3(.68,.271,.357),vec3(1.),heel);
  float arc=exp(-sq((h-.119-.033*rearLens)*22.));
  color+=vec3(.132,.079,.033)*arc*soft(.12,.99,a);
  color=mix(color,dark,.26*exp(-sq((h-.213)*24.))*soft(.0,.47,a));
  float shadow=fade(.23,.631,length(ref.xy-crown-vec2(.081,-.083)))*soft(.75,.99,h);
  float contact=fade(.292,.464,length(ref.xy-crown))*soft(.946,1.,h);
  color=mix(color,dark,clamp(.53*shadow+.69*contact,.0,1.));
  // Bubbles are trapped at slightly different depths beneath the skin.
  vec2 uv=ref.xz+vec2(ref.y*.33,-.12*ref.y);
  float bubbles=.49*foam(uv*4.+ray.xy*.49,.051)+.27*foam(uv*11.+ray.yx*.46,.082);
  vec2 bath=(uv+vec2(.0,-.068*clock-.26*flow.x))*6.5+ray.xy*.19;
  bubbles+=.79*foam(bath,.096)*glowLine;
  bubbles*=.09+.91*smoothstep(.31,.66,length((ref.xz-vec2(.0,.54))*vec2(1.,1.28)));
  float froth=mix(recipe.x,recipe.y,fill);
  if(froth>.001){
    // Preserve the creases of the mould beneath the milk. Compress the
    // brightest diffuse colors before the sharp studio reflections.
    vec3 pos=max(vec3(.0),color-.758);
    vec3 glazeBase=color-pos+pos/(1.+2.927*pos);
    float fleck=foam(uv*5.7+ray.xy*.32,.077);
    float prism=soft(.245,.61,length((ref.xz-vec2(0.,.529))*vec2(1.,1.51)));
    float focus=exp(-sq((a-.789)*7.942))*soft(.19,.477,h);
    float refractionBand=exp(-sq((h-.169-.039*rearLens)*19.792))*soft(.211,.975,a);
    float cut=exp(-sq((a-.556+.038*rearLens)*11.212));
    float sun=exp(-sq((h-.106-.033*rearLens)*48.));
    float side=exp(-sq((a-.839)*26.129))*soft(.31,.826,h);
    float shoulder=range(n,vec3(.742,.516,.611),8.);
    vec3 crystal=glazeBase*(.821+.132*a)+.039*tint;
    crystal*=1.-.191*cut-.122*sun;
    crystal+=.136*lit*focus+.136*juice*refractionBand+.064*lit*side;
    crystal+=.081*vec3(.623,.722,.985)*shoulder;
    vec2 depthLayer=uv+ray.xy*.273*thickness;
    crystal=sugarGlass(crystal,prism,currentUV,depthLayer,starMix,h);
    // The fill still has a visible surface when both layers are the
    // same pinned flavor. A light band rides just above the meniscus.
    float wet=soft(.01,.094,flow.x)*fade(.937,1.,flow.x);
    float cap=exp(-sq((liquid-.008)*46.));
    crystal=mix(crystal,crystal*vec3(.917,.936,1.),wet*(1.-fill));
    crystal+=wet*(.09*fill*juice+.148*cap*vec3(1.,.925,.646));
    color=mix(color,crystal,froth);
    bubbles+=froth*fleck*.28*prism;
  }
  if(lantern.x>.0001){
    // The mould becomes a lantern. Light follows the optical path
    // through the moving shell and the meniscus, even mid-squeeze.
    float moon=range(n,vec3(-.512,.713,.292),4.);
    float refraction=soft(-.378,.84,.61*rear.x+.44*rear.y-.83*rearLens);
    float bottom=exp(-sq((h-.15+.044*rearLens)*6.29));
    float bands=exp(-sq((h-.102+rear.x*.039)*36.));
    float fillet=exp(-sq((a-.351)*4.386));
    float gleam=(.41+.59*pow(refraction,1.53))*bottom;
    float hot=exp(-sq(length((ref.xz-vec2(.858*lantern.z,.524+.576*lantern.w))*vec2(2.19,2.616))));
    float pulse=lantern.y*(.57+.43*hot);
    float line=.844*glowLine+.99*foamLine;
    float wash=(.216+.194*refraction)*inner+.533*gleam+.116*fillet+line*.202;
    vec3 sky=vec3(.342,.497,.982)*(.322*moon+.211*rim);
    vec3 glow=mix(lit,juice,.31);
    vec3 evening=color*vec3(.716,.678,.838);
    evening+=sky+glow*(wash+.076*pulse)*(.812-.132*froth);
    evening+=color*vec3(.321,.242,.151)*(.67*pulse+.394*soft(.08,.642,h));
    evening+=vec3(1.,.839,.671)*(.093*bands+.129*glowLine+.312*foamLine);
    evening=mix(evening,evening*vec3(.593,.489,.771),.419*shadow+.437*contact);
    vec3 high=max(evening-.742,vec3(.0));
    evening+=high/(1.+high*3.139)-high;
    // Let the rolled lip occlude part of the under-light. Keep the
    // flutes distinct from their reflection even on a pale swirl.
    evening*=mix(vec3(.666,.625,.759),vec3(1.),soft(.004,.119,h));
    evening+=vec3(.066,.082,.119)*moon*inner;
    color=mix(color,evening,lantern.x);
  }
  // Frost stays on the mould as it wobbles. Sample the same fine grain
  // as Clover, once across the face and once across the shoulders.
  // Wrap four repeats round the flutes. The texture follows their
  // perimeter, avoiding stretched flecks down the side lobes.
  vec2 skin=vec2(.63661977*atan(ref.x,-ref.y),.765*ref.z-.371*width);
  vec3 frost=texture2D(powder,skin).rgb-.5;
  vec3 pulp=texture2D(powder,skin*.5).rgb-.5;
  vec3 zest=texture2D(powder,(ref.xy+vec2(.22,.84)*ref.z)*.155).rgb-.5;
  vec3 normal=normalize(n+.016*frost+.008*pulp+.005*zest);
  float grains=.041*frost.r+.026*pulp.g+.016*zest.b;
  // The window is high on the left. Keep its reflection on the
  // rounded shoulder, broken into a pearl, a dash and a soft halo.
  vec3 axis=normalize(vec3(-.623,.632,.643));
  vec3 across=normalize(cross(axis,vec3(0.,0.,1.)));
  vec3 along=cross(axis,across);
  vec2 spot=vec2(dot(normal,across),dot(normal,along));
  float litSide=soft(.72,.953,dot(normal,axis));
  float pearl=litSide*fade(.297,1.26,length(spot/vec2(.216,.091)));
  float edgeLite=litSide*fade(.29,1.17,length((spot-vec2(-.062,.131))/vec2(.114,.026)));
  float dotLight=range(normal,vec3(-.641,.415,.721),321.);
  float mainLight=range(normal,vec3(-.509,.566,.672),14.);
  float sun=range(normal,vec3(.273,.914,.336),36.);
  float fillLight=range(normal,vec3(.788,.411,.483),62.);
  float chin=range(normal,vec3(.53,-.648,.623),13.);
  float windowA=range(normal,vec3(-.661,.231,.734),137.)*exp(-sq((h-.728)*5.985));
  float windowB=range(normal,vec3(.712,.198,.684),170.)*exp(-sq((h-.69)*9.172));
  float softRim=pow(1.-a,1.36);
  float halo=soft(.289,.893,h)*fade(.881,1.2,h);
  float bounce=soft(.0,.159,h)*fade(.177,.521,h);
  // Preserve the colour of the filling through the rim. Compress the
  // diffuse shoulder first so the sunlit milk still holds a silhouette.
  vec3 excess=max(vec3(.0),color-.78);
  color+=excess/(1.+excess*3.761)-excess;
  float recess=soft(.024,.491,normal.x)*fade(.624,.991,normal.x);
  float pool=exp(-sq((a-.429)*6.82));
  float waist=exp(-sq((h-.616)*2.59));
  float ridge=soft(.627,.84,length(ref.xy));
  float shade=(.143*pool+.068*recess+.037*(1.-a))*(1.-soft(.807,.993,h));
  color*=1.-vec3(.93,1.12,1.01)*shade;
  color=mix(color,dark,.064*pool+.107*softRim);
  color=mix(color,dark,.074*waist*(1.-ridge));
  float edgeSun=range(normal,vec3(-.89,.615,.444),9.);
  color=mix(color,juice,.126*edgeSun*waist);
  color+=tint*(.056+.029*soft(.815,1.,h))+.045*softRim*juice;
  float wall=soft(.291,.671,h)*(1.-soft(.906,1.,h));
  float bead=exp(-sq((a-.74)*10.323));
  color+=vec3(.876,.972,1.)*wall*(.087*bead+.012);
  color=mix(color,lit,softRim*.132);
  color+=vec3(.048,.037,.014)*bounce*(.73+.27*a);
  color+=vec3(.085,.064,.052)*mainLight;
  color+=vec3(.122,.086,.061)*chin;
  float lobe=soft(.281,.866,abs(normal.x))*(1.-soft(.767,.966,h));
  color*=1.-vec3(.127,.119,.121)*lobe;
  color=mix(color,dark,(.116*recess+.081*(1.-h))*(1.-a));
  color+=vec3(.052,.036,.084)*rim;
  color*=1.-soft(.853,1.,h)*.067;
  color+=.056*lit*bead*bounce;
  color+=vec3(.99,.878,.823)*bubbles;
  color=mix(color,lit,.152*halo*range(normal,vec3(-.312,.251,.872),9.));
  float fromFace=length((ref.xz-vec2(.0,.483))*vec2(1.3,1.57));
  float litFoot=exp(-sq((h-.116-.029*rearLens)*36.));
  float gold=.116*litFoot*soft(.212,.912,a);
  color+=gold*mix(juice,vec3(1.,.81,.637),.43);
  float blush=soft(.22,.591,fromFace);
  float prickle=soft(.372,.494,pulp.r)*soft(-.186,.249,frost.g);
  float fizz=soft(.398,.484,frost.g)*soft(.157,.429,pulp.b);
  color+=vec3(1.,.943,.886)*blush*(.581*prickle+.701*fizz)*(.31+.69*halo);
  float ice=panel(normal,vec3(-.705,.248,.689),vec2(.161,.046),.058,.045,.049);
  float dash=panel(normal,vec3(.71,.195,.676),vec2(.135,.039),-.12,.04,.038);
  float glass=exp(-sq((h-.809)*7.1))+.28*exp(-sq((h-.663)*8.4));
  float glare=(.26*ice+.191*dash)*glass+.882*pearl+.36*edgeLite+.515*dotLight+.358*mainLight+.388*sun+.334*fillLight;
  glare+=.426*windowA+.252*windowB+.456*rim;
  color=mix(color,mix(vec3(1.,.999,.968),vec3(.861,.916,1.),lantern.x),clamp(glare*(1.-.63*contact),.0,.99));
  color+=grains*(1.-.32*lantern.x);
  color+=soft(.397,.492,pulp.r)*vec3(.165,.147,.128)*(.527+.473*halo);
  color*=1.-.075*soft(.401,.488,frost.b);
  if(flavor==-1.)color=vec3(thickness*.47);
  if(flavor==-2.)color=vec3(rear*.5+.5,.5);
  if(flavor==-3.)color=n*.5+.5;
  float aa=clamp(length(fwidth(ref.xz))*.46,.001,.015);
  if(ref.y<-.18 && h<.825 && h>.182 && abs(ref.x)<.543){
    color=paintFace(color,vec2(ref.x,ref.z-.549),aa);
  }
  gl_FragColor=vec4(color,1.);
}
`,ra=mt+`
uniform vec4 fruitShadow,secondFruit;
float fruitShade(vec4 sphere){
  vec3 d=p-sphere.xyz;
  float gap=length(d)-sphere.w;
  float cover=fade(-.016,.125,gap);
  float softEdge=fade(.012,.217,length(d-vec3(.034,-.019,-.023))-sphere.w);
  return (.674*cover+.326*softEdge)*soft(.002,.12,sphere.w);
}
void main(){
  vec3 n=normalize(nrm);
  float shade=clamp(.55+.45*dot(key,n)+.046*n.z,.0,1.);
  vec3 color=mix(vec3(.833,.605,.491),vec3(1.008,.981,.927),soft(-.088,.905,shade));
  color+=.032*range(n,vec3(.31,.3,.91),4.);
  color=mix(color,tint,.077*fade(.004,.13,p.z));
  color*=1.-vec3(.201,.292,.318)*occ;
  float flute=st.x*37.699+st.y*55.+.31*sin(st.y*7.31);
  float edge=pow(1.-clamp(n.z,.0,1.),2.);
  color+=vec3(.05,.083,.093)*edge+.016*cos(flute);
  color+=.012*(.36*cos(flute*5.)+.21*cos(flute*9.));
  color+=vec3(1.,.941,.822)*(.069*range(n,vec3(-.573,.631,.606),48.)+.037*range(n,vec3(.871,.424,.393),23.));
  color+=tint*fade(.013,.097,p.z)*.052;
  color*=1.-vec3(.087,.151,.22)*fade(.0,.076,p.z);
  color*=1.-vec3(.113,.257,.363)*smoothstep(-.12,.38,p.x)*.432;
  float shadeA=fruitShade(fruitShadow),shadeB=secondFruit.w>.0?fruitShade(secondFruit):0.;
  float ambient=max(shadeA,shadeB)+.256*min(shadeA,shadeB);
  color*=vec3(1.)-vec3(.377,.519,.562)*ambient;
  color+=tint*.081*ambient;
  color+=.038*range(n,vec3(-.198,.53,.75),15.);
  color-=vec3(.019,.034,.045)*pow(.5-.5*cos(flute),4.);
  color+=.018*pow(.5+.5*cos(flute*4.+.322),9.);
  color=midnight(color,n);
  color+=lantern.x*vec3(.096,.08,.017)*max(.0,n.z);
  vec3 cream=texture2D(powder,p.xy*1.031+p.z*vec2(.48,-1.)).rgb-.5;
  vec3 excess=max(color-.901,vec3(0.));
  color+=excess/(1.+excess*5.64)-excess;
  color+=.046*cream.r+.035*cream.g-.071*soft(.36,.468,cream.b);
  gl_FragColor=vec4(color,1.);
}
`,gc=mt+`
void main(){
  vec3 n=normalize(nrm);
  float l=dot(n,key);
  vec3 color=mix(vec3(.516,.004,.052),vec3(1.,.116,.187),soft(-.75,.7,l+.035));
  color+=vec3(.27,.019,.024)*range(n,vec3(.58,-.43,.81),8.);
  color+=vec3(.28,.055,.045)*range(n,vec3(-.38,.31,.88),8.);
  color+=vec3(.088,.059,.038)*range(n,vec3(.58,-.19,.73),18.);
  color*=.62+.38*soft(-.168,-.049,p.z);
  float dip=fade(.014,.081,length(p.xy))*soft(.056,.091,p.z);
  color*=1.-dip*.55;
  float edge=soft(.42,.97,1.-abs(n.z));
  color+=vec3(.277,.079,.044)*edge;
  color+=vec3(.114,.177,.143)*range(n,vec3(.66,-.64,.391),15.);
  float speck=noise(floor((ref.xy+.39*ref.z)*152.));
  color+=vec3(.129,.128,.054)*soft(.937,.998,speck)*(.271+.58*max(.0,l));
  color+=.19*panel(n,vec3(-.271,.574,.842),vec2(.063,.026),-.633,.021,.019);
  color=polish(midnight(color,n),n,1.-.9*dip);
  color*=1.-.185*fade(-.125,.002,ref.z);
  color+=.019*(noise(ref.xy*380.)-.5);
  gl_FragColor=vec4(color,1.);
}
`,Zr=mt+`
void main(){
  vec3 n=normalize(nrm);
  if(n.z<0.)n=-n;
  float u=abs(st.x-.5)*2.;
  float l=dot(n,key);
  vec3 color=mix(vec3(.118,.381,.089),vec3(.527,.829,.187),soft(-.1,1.,l));
  color+=.13*vec3(.71,1.,.32)*st.y;
  color=mix(color,vec3(.715,.934,.385),.73*fade(.0,.071,u));
  float v=abs(fract((st.y+.228*u-.074*u*u)*5.5+.111*step(.5,st.x))-.5);
  float wax=range(n,vec3(-.63,.46,.735),26.);
  color+=vec3(.095,.096,.049)*wax+.024*(noise(floor(st*139.))-.5);
  color-=vec3(.019,.059,.024)*smoothstep(.0,.26,u)*smoothstep(.76,.983,st.y);
  color+=.114*fade(.0,.117,v)*fade(.16,.94,u)+.087*smoothstep(.79,1.,u);
  color=polish(midnight(color,n),n,.264);
  gl_FragColor=vec4(color,1.);
}
`,Yr=mt+`
void main(){
  vec3 n=normalize(nrm);
  vec3 c=mix(vec3(.123,.247,.071),vec3(.423,.715,.146),soft(-.8,.92,dot(n,key)));
  c+=vec3(.211,.302,.096)*range(n,vec3(-.536,.579,.895),21.);
  c*=.48+.52*soft(.136,.18,p.z);
  c=midnight(c,n);
  gl_FragColor=vec4(c,1.);
}
`,Si=`
varying vec2 point,ndc;
void main(){point=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);ndc=gl_Position.xy;}
`,yc=rt+`
varying vec2 point,ndc;
uniform vec3 tint,nextTint,flow;
uniform vec4 state,lantern,recipe,spoon;
uniform vec3 swirlA,swirlC,moreA,moreC;
void main(){
  vec2 pt=(point-state.xy)/state.z;
  float lift=state.w;
  vec2 light=vec2(.276,-.238);
  float a=atan(pt.x,-pt.y);
  float edge=.848+.061*cos(8.*(a-.395*sin(a)));
  float df=length(pt)-edge;
  float pin=1.-smoothstep(-.054-lift,.096+lift,df);
  float glow=1.-smoothstep(-.29,.3+lift,df);
  float ambient=1.-smoothstep(.49,1.495+lift,length(pt-light*.56));
  float blur=1.-smoothstep(.54,1.643+lift,length((pt-light)*vec2(1.,.78)));
  float ray=max(.0,dot(normalize(pt),normalize(light)));
  float caustic=ray*(.24+.146*sin(8.*a)+.039*cos(16.*a))*exp(-pow(abs(df-.16)*5.4,2.));
  float amount=(.48*pin+.26*glow+.202*ambient+.091*blur+.18*caustic)/(1.+3.*lift);
  float blend=smoothstep(.02,.269,flow.x);
  vec3 stain=mix(tint,nextTint,blend);
  float milk=mix(recipe.x,recipe.y,blend);
  if(milk>.001){
    // Tint the pool of light under the jelly as the two swirls
    // settle into the foot of the mould.
    vec3 warm=mix(swirlA,moreA,blend),cool=mix(swirlC,moreC,blend);
    float curl=sin(3.417*a-.53*spoon.x-.27*spoon.y+1.73*flow.y);
    float softEdge=smoothstep(-.871,.673,curl);
    stain=mix(stain,mix(cool,warm,softEdge),milk*.837);
    caustic+=milk*exp(-pow(abs(df-.083)*7.67,2.))*(.081+.047*sin(9.21*a+.76*curl));
  }
  vec3 deep=mix(vec3(.281,.120,.057),stain,.124);
  vec3 c=mix(vec3(.52,.278,.134),stain,.158*glow+.32*caustic);
  c=mix(c,deep,pin);
  c=mix(c,stain,caustic);
  if(lantern.x>.0001){
    float halo=1.-smoothstep(.043,.502+lift,abs(df-.014));
    float streaks=sin(8.*a-2.41*flow.z+.73*flow.y);
    float spill=halo*(.465+.124*streaks+.25*lantern.y);
    vec3 dusk=mix(vec3(.119,.113,.242),stain,.519*spill+.443*caustic);
    dusk=mix(dusk,vec3(.111,.067,.182),pin*.842);
    c=mix(c,dusk,lantern.x);
    amount=mix(amount,clamp(.466*spill+amount*1.082,.0,.94),lantern.x);
  }
  amount*=edgeLight(ndc);
  gl_FragColor=vec4(c,amount);
}
`;var i3=`
varying vec3 eyeNormal;
varying vec3 info;
void main(){
  eyeNormal=normal;
  info=instanceColor;
  gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
}
`,n3=`
varying vec3 eyeNormal;
varying vec3 info;
uniform sampler2D under;
uniform vec2 size;
uniform float virtualWidth;
uniform vec3 pigment;
uniform float clock;
uniform vec4 lantern;
float sq(float x){return x*x;}
float gloss(vec3 n,vec3 l,float p){return pow(max(0.,dot(n,normalize(l))),p);}
void main(){
  vec3 n=normalize(eyeNormal);
  vec2 uv=gl_FragCoord.xy/size;
  float a=max(.0,n.z),edge=1.-a;
  float phase=clock*1.9+info.y;
  float wave=sin(phase+3.13*n.x+1.51*n.y);
  vec2 radial=n.xy*virtualWidth/size*info.x/2.76;
  vec2 lens=uv-radial*(.297+.419*edge+.029*wave);
  vec4 base=texture2D(under,lens);
  vec3 table=mix(vec3(.991,.978,.948),vec3(.183,.159,.283),lantern.x);
  vec3 seen=base.rgb+table*(1.-base.a);
  vec3 color=mix(seen,pigment,.114+.207*edge);
  color=mix(color,vec3(.779,.967,1.),.163+.11*n.y+.037*wave);
  vec3 iridescence=vec3(.67)+.28*cos(vec3(2.14,4.2,.0)+6.83*a+.51*wave+.639*n.y);
  color=mix(color,iridescence,.161+.39*edge);
  color*=1.-.224*exp(-sq((a-.308)*7.));
  float spark=gloss(n,vec3(-.416,.548,.671),66.);
  float near=gloss(n,vec3(-.618,.357,.616),16.);
  float window=gloss(n,vec3(.453,.499,.691),93.);
  float rain=gloss(n,vec3(.49,-.745,.224),18.);
  float band=(1.-smoothstep(.031,.106,abs(a-.545)))*smoothstep(.437,.813,n.y-n.x);
  float light=clamp(1.32*spark+.374*near+.712*window+.873*rain+.653*band,.0,1.);
  color=mix(color,vec3(1.,.997,.959),light);
  color+=vec3(.112,.196,.217)*pow(edge,2.);
  color+=vec3(.196,.151,.075)*exp(-sq((a-.656)*9.))*max(0.,-n.y);
  color=mix(color,vec3(1.),.391*smoothstep(.0,.922,light));
  float opacity=clamp(.487+.259*edge+.671*light+.294*base.a,.0,1.);
  gl_FragColor=vec4(color,opacity);
}`,la=class{constructor(e){this.view=e,this.scene=new ye,this.uniforms={lantern:{value:e.vars.lantern},under:{value:null},size:{value:new Ne},virtualWidth:{value:1},pigment:{value:e.vars.lit},clock:{value:0}};let o=new H({uniforms:this.uniforms,vertexShader:i3,fragmentShader:n3,transparent:!0,depthWrite:!1,depthTest:!1});this.lens=fe(this.scene,new $e(1,26,21),o,9),this.tone=new pe,this.dummy=new Pe,this.lens.setColorAt(0,this.tone)}draw(e){let o=e?.fizz?.items;if(!o?.length)return;let{renderer:s,cam:i}=this.view,n=this.uniforms.size.value,a=this.dummy,r=0;for(let f of o)f.r<.002||f.popped||(a.position.set(f.x,f.y,.02*r),a.scale.set(f.r*(1+f.wob),f.r*(1-f.wob),f.r),a.updateMatrix(),this.lens.setMatrixAt(r,a.matrix),this.lens.setColorAt(r,this.tone.setRGB(f.r,f.phase,0)),r++);if(!r)return;this.lens.count=r,this.lens.instanceMatrix.needsUpdate=this.lens.instanceColor.needsUpdate=!0,this.uniforms.virtualWidth.value=this.view.vars.viewport.x,s.getDrawingBufferSize(n);let l=this.uniforms.under;if(!l.value||l.value.image.width!==n.x||l.value.image.height!==n.y){l.value?.dispose();let f=l.value=new A1(n.x,n.y);f.minFilter=f.magFilter=nt}this.uniforms.clock.value=e.reduced?0:e.time,s.copyFramebufferToTexture(l.value);let c=s.autoClear;s.autoClear=!1;try{s.render(this.scene,i)}finally{s.autoClear=c}}};var a3=`
varying vec3 nrm, gelColor;
void main(){
  vec4 camera=modelViewMatrix*instanceMatrix*vec4(position,1.);
  nrm=normalMatrix*mat3(instanceMatrix)*normal;
  gelColor=instanceColor;
  gl_Position=projectionMatrix*camera;
}
`,r3=mt+`
varying vec3 gelColor;
void main(){
  vec3 n=normalize(nrm);
  float shade=dot(n,key);
  vec3 c=gelColor*(.785+.24*shade);
  c=mix(c,vec3(1.,.898,.816),soft(.0,.82,shade)*.46);
  c+=.25*range(n,vec3(.41,-.61,.66),12.)*vec3(1.,.744,.512);
  c=mix(c,vec3(1.,1.,.96),.94*range(n,vec3(-.54,.46,.73),26.));
  c=polish(c,n,1.);
  gl_FragColor=vec4(c,1.);
}
`,ca=class{constructor(e,o){let s=new $e(1,15,10),i=new H({vertexShader:a3,fragmentShader:r3});this.mesh=new ao(s,i,32),this.mesh.frustumCulled=!1,this.mesh.instanceMatrix.setUsage(De),this.mesh.setColorAt(0,new pe),this.mesh.instanceColor.setUsage(De),this.mesh.count=0,e.add(this.mesh),this.colors=o.map(n=>new pe(n.x,n.y,n.z)),this.milk=new pe(.999,.976,.916),this.dummy=new Pe}step(e){let o=this.dummy,s=this.mesh,i=0;for(let n of e.beads){let a=(e.time-n.start)/n.dur;if(a<=0||a>=1)continue;let r=Te(0,.114,a)*(1-Te(.52,.992,a)),l=n.size*r,c=a*(1.75-.75*a),f=n.z+4*a*(1-a)*n.rise-n.drop*a*a;if(f<=.031)continue;o.position.set(...e.droplet(n.x+c*n.dx,n.y+c*n.dy,f));let d=1-2*a;o.scale.set(l,l,l*(.91+.46*d*d)),o.rotation.y=S(.91*n.dx*d,-.6,.61),o.updateMatrix(),s.setMatrixAt(i,o.matrix),s.setColorAt(i,n.silky?this.milk:this.colors[n.id]),i++}s.count=i,s.visible=i>0,i&&(s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0)}},fa=class{constructor(e,o){let s=Ke(23,20,(n,a)=>[Math.sin(n),-Math.cos(n),a]);this.geo=s;let i=new H({uniforms:o,vertexShader:fs,fragmentShader:ra});this.mesh=new ie(s,i),this.mesh.frustumCulled=!1,e.add(this.mesh),this.mesh.visible=!1,this.life=0}step(e,o,s){if(this.life=e.pullingFruit,this.mesh.visible=this.life>.02,!this.mesh.visible)return;let i=this.geo,n=i.attributes.position.array,a=i.attributes.base.array,r=o.x,l=o.y,c=s*.228,f=o.z-.041,d=Math.hypot(r,l,f-c);for(let h=0;h<n.length;h+=3){let p=a[h+2],m=p*p,x=1-p,u=(.104*x**3+.079*m*m+.022/(1+.92*d))*this.life,g=.027*Math.sin(4.6*p+e.time*17)*p*x;n[h]=r*m+u*a[h]-g,n[h+1]=l*p-.074*x*x+u*a[h+1],n[h+2]=c+(f-c)*p-.021*Math.sin(p*3.14159)}zi(i)}};var kc=mt+`
uniform float ingredient;
uniform vec4 nearA,nearB;
vec3 sliceColor(vec3 n,float brightness,float kiwi){
  float r=length(ref.xy);
  float a=atan(ref.y,ref.x);
  float light=brightness*.61+.39*soft(-.9,.667,ref.x);
  float grain=noise(floor(ref.xy*58.));
  float edge=soft(.84,.94,r);
  float wedge=abs(fract(a*1.43239+.5)-.5);
  float pith=smoothstep(.027,.057,r)*fade(.77,.833,r);
  float membrane=soft(.036,.096,wedge)*soft(.056,.139,r)*fade(.694,.811,r);
  // Tiny individual juice sacs catch light inside each orange segment.
  vec2 bite=vec2(13.7*r+.331*sin(48.*a),a*12.89+.64*sin(r*5.+a));
  vec2 juice=fract(bite)-.5;
  float cells=length(juice*vec2(.926,1.264));
  float pip=noise(floor(bite));
  float flash=.056*grain+.192*(pip-.5)-.126*soft(.376,.624,cells);
  flash+=.417*fade(.043,.211,length(juice+vec2(.037,.173)))*pip;
  vec3 orange=mix(vec3(.984,.344,.041),vec3(1.,.771,.087),light)+flash*vec3(.2,.64,.2);
  orange=mix(vec3(1.,.905,.58),orange,clamp(membrane*1.8,.0,1.));
  vec3 rind=mix(vec3(.91,.31,.008),vec3(1.,.715,.061),brightness);
  rind+=.058*grain;
  orange+=membrane*vec3(.39,.43,.331)*pow(pip,3.)*fade(.013,.151,length(juice-vec2(.043,-.103)));
  orange-=pith*vec3(.031,.128,.107)*fade(.021,.062,abs(wedge-.095));
  orange=mix(orange,rind,edge);
  orange+=vec3(1.,.94,.641)*.166*exp(-sq((r-.89)*25.));
  orange+=.141*exp(-sq((wedge-.093)*22.))*membrane;
  orange+=.161*fade(.0,.041,abs(r-.742))*membrane;
  orange+=vec3(.244,.259,.077)*soft(.923,.995,grain)*edge;
  float core=r*(.89+.13*sin(2.*a+.8));
  vec3 lime=mix(vec3(.326,.614,.062),vec3(.825,.982,.203),light*.7+.4*fade(.36,1.,r));
  lime+=vec3(.093,.089,.066)*sin(58.*a+5.*r+sin(16.*a))*fade(.67,.936,r);
  lime+=vec3(.111,.092,.081)*(grain-.486);
  lime=mix(vec3(.951,1.,.742),lime,soft(.146,.31,core));
  vec2 spot=vec2((core-.39-.061*sin(11.*a))/.087,sin(a*11.5+.27*sin(5.*a))*1.966);
  lime=mix(lime,vec3(.184,.107,.092),.96*fade(.53,1.17,length(spot)));
  lime+=.394*fade(.032,.294,length(spot-vec2(.256,.153)));
  lime=mix(lime,mix(vec3(.3,.392,.026),vec3(.864,.851,.08),brightness)+vec3(.16,.06,.04)*grain,edge);
  vec3 fruit=mix(orange,lime,kiwi);
  // A wet, rounded bevel in front of the pith, just inside the peel.
  float meniscus=exp(-sq((r-.824)*62.));
  float lightArc=.52+.48*sin(a*3.+.43);
  fruit+=vec3(1.,.952,.696)*meniscus*(.124+.411*lightArc);
  fruit+=.453*exp(-sq((r-.937)*98.))*soft(.73,.919,sin(a*4.+.67));
  return fruit;
}
float contact(vec4 berry){
  vec3 d=berry.xyz-ref;
  float gap=length(d)-berry.w;
  return fade(.0,.47,gap)*(.53+.47*soft(-.35,.511,dot(d,ref)));
}
vec3 blueberry(vec3 n,float shine){
  float r=length(ref.xy);
  float a=atan(ref.x,-ref.y);
  float vent=.177+.05*cos(a*5.-.218);
  float ring=fade(.005,.107,abs(r-vent))*soft(.66,.763,ref.z);
  float depression=fade(.177,.376,r)*soft(.559,.868,ref.z);
  vec3 c=mix(vec3(.066,.041,.19),vec3(.317,.371,.856),shine);
  c+=.116*vec3(.52,.79,1.)*range(n,vec3(-.47,.52,.71),7.);
  c+=.114*vec3(1.,.61,.85)*range(n,vec3(.7,-.43,.51),5.);
  float bloom=soft(-.674,.853,ref.y-ref.x*.63);
  c=mix(c,vec3(.586,.612,.876),.329*bloom);
  float dust=noise(floor((ref.xy+ref.zz*.376)*76.));
  c+=.059*dust+.077*soft(.915,.974,dust)*shine;
  c+=vec3(.044,.056,.073)*soft(.37,.83,shine);
  c+=.132*range(n,vec3(.619,-.639,.439),9.);
  c-=vec3(.029,.024,.095)*fade(-.13,.24,ref.z);
  c+=vec3(.386,.436,.917)*.174*pow(1.-max(.0,n.z),3.);
  c*=1.-.71*depression;
  c+=.25*vec3(.473,.552,1.)*ring;
  return c;
}
vec3 star(vec3 n,float shine){
  // A rolled rim around a pool of translucent, amber-colored sugar.
  float a=clamp(n.z,0.,1.);
  float s=abs(sin((st.y-.5)*3.14159265));
  float rim=1.-a;
  float slope=clamp(ref.y*.636+.513-.187*ref.x,0.,1.);
  float heat=soft(-.68,.42,ref.y+.28*n.y-.294*n.x);
  float bright=.237*shine+.463*slope+.3*heat;
  vec3 syrup=mix(vec3(.976,.274,.008),vec3(1.,.919,.148),bright);
  float shoulder=exp(-sq((s-.338)*10.64));
  float foot=exp(-sq((s-.189)*16.04));
  float lip=exp(-sq((s-.47)*29.84));
  float inner=soft(.389,.651,s);
  vec3 seed=mix(vec3(.997,.41,.032),vec3(1.,.762,.033),slope);
  vec3 gold=mix(syrup,seed,.408*inner);
  gold+=vec3(.129,.122,.057)*pow(soft(.311,.996,s),1.48);
  gold*=1.-vec3(.042,.243,.319)*shoulder;
  gold+=vec3(.157,.425,.19)*(foot+.686*lip);
  gold+=vec3(.095,.21,.066)*range(n,vec3(.419,-.485,.754),5.)*inner;
  gold+=vec3(.154,.171,.096)*exp(-sq((a-.381)*6.337));
  vec2 uv=ref.xy+vec2(.036,.022)*n.xy;
  vec2 seedUV=vec2(uv.x*5.31,uv.y*4.71)+.137;
  vec2 cell=floor(seedUV);
  float value=noise(cell+4.19);
  vec2 v=fract(seedUV)-.5+.535*(vec2(value,noise(cell))-.5);
  float radius=.035+.074*noise(cell+3.1);
  float pearl=length(v/radius);
  float spot=exp(-sq(length(v/radius+vec2(.313,-.327))*1.631));
  float glint=spot+.417*exp(-sq((pearl-.793)*4.707));
  float depth=step(.704,value)*soft(.12,.511,s);
  gold*=1.-vec3(.063,.221,.269)*depth*exp(-sq((pearl-.51)*1.86));
  gold+=vec3(.996,.967,.811)*depth*glint*.653;
  float shineA=range(n,vec3(-.327,.432,.896),52.);
  float window=panel(n,vec3(-.387,.413,.826),vec2(.168,.061),.453,.061,.022);
  float blink=range(n,vec3(-.521,.319,.787),341.);
  float side=panel(n,vec3(.689,.151,.721),vec2(.084,.025),.063,.017,.021);
  float lower=range(n,vec3(.722,-.336,.543),55.);
  gold=mix(gold,vec3(1.,.943,.716),.433*pow(rim,1.37));
  gold+=vec3(1.,.952,.873)*(.368*shineA+.75*window+.71*blink+.487*side+.386*lower);
  gold+=.023*(noise(floor(ref.xy*183.))-.5);
  return gold;
}
vec3 strawberry(vec3 n,float shine){
  float a=atan(ref.x,-ref.y);
  float seed=.0,well=.0,glint=.0;
  for(int row=0;row<6;row++){
    float i=float(row);
    float count=i==0.?8.:i==1.?12.:i==2.?14.:i==3.?15.:i==4.?14.:11.;
    float dx=sin((a*count+mod(i,2.)*3.14159+.514*sin(3.*a+i*.533))*.5)*length(ref.xy)*2./count;
    float dy=(st.y-(.227+.114*i+.011*sin(a*3.+i*4.3)))*2.91;
    vec2 d=vec2(dx*1.379,dy*.857);
    well=max(well,fade(.043,.117,length(d)));
    glint=max(glint,fade(.006,.025,length(d-vec2(.011,.022))));
    seed=max(seed,fade(.022,.064,length(d)));
  }
  vec3 c=mix(vec3(.451,.012,.058),vec3(1.,.099,.137),shine);
  c+=.137*vec3(1.,.253,.121)*range(n,vec3(-.46,.66,.7),6.);
  c+=.23*vec3(.984,.284,.252)*range(n,vec3(.58,-.429,.79),4.);
  c*=1.-.33*soft(.76,1.14,ref.z);
  c*=1.-.248*well;
  c+=vec3(.189,.159,.135)*range(n,vec3(-.537,.591,.692),17.);
  c+=vec3(.215,.221,.223)*range(n,vec3(-.619,.485,.615),162.);
  c+=vec3(.147,.062,.041)*range(n,vec3(.428,-.313,.854),12.);
  c+=vec3(.074,.039,.058)*range(n,vec3(.62,.53,.577),11.);
  c+=vec3(.126,.048,.023)*well*(1.-well);
  c+=vec3(.107,.105,.121)*range(n,vec3(.872,.169,.382),8.);
  c=mix(c,vec3(1.,.579+.201*shine,.126+.172*shine),soft(.291,.953,seed)*.884);
  c+=.084*seed+.312*glint;
  c+=vec3(.026,.031,.044)*noise(floor((ref.xy+.52*ref.zz)*96.));
  c+=vec3(.128,.042,.052)*soft(.59,.932,ref.z);
  return c;
}
void main(){
  vec3 n=normalize(nrm);
  float brightness=soft(-.768,.759,dot(n,key));
  float gloss=.815;
  vec3 c;
  float occlusion=soft(-.946,-.29,ref.z);
  if(ingredient==1.||ingredient==4.){
    c=sliceColor(n,brightness,step(3.,ingredient));
    occlusion=soft(-.932,-.196,ref.y);
    gloss=.376+.536*soft(.761,1.,length(ref.xy));
    c*=.833+.167*brightness;
  }else if(ingredient==2.){
    c=blueberry(n,brightness);
    gloss=.571;
  }else if(ingredient==3.){
    c=star(n,brightness);
    occlusion=soft(-1.,-.21,ref.y);
  }else{
    c=strawberry(n,brightness);
    gloss=.633;
  }
  c*=.63+.37*occlusion;
  c=polish(midnight(c,n),n,gloss);
  if(ingredient==2.&&nearA.w>.0){
    float shade=min(1.,contact(nearA)+contact(nearB));
    c*=1.-vec3(.579,.574,.422)*shade;
  }
  if(ingredient==3.){
    float lit=soft(.104,.423,abs(ref.z));
    c+=lantern.x*vec3(.213,.196,.057)*lit*(.726+.15*lantern.y);
  }
  gl_FragColor=vec4(c,1.);
}
`;var{sin:ha,cos:zc,abs:l3,pow:c3,PI:_r}=Math;function da(t=!1){let e=t?.578:.608,o=t?1.141:1.097,s=t?.543:.38,i=t?.251:.213,n=t?19:12,a=t?5:4,r=[],l=c=>[ha(_r*c/5)*(c%2?e:o),zc(_r*c/5)*(c%2?e:o)];for(let c=0;c<10;c++){let f=l(c),d=l(c-1),h=l(c+1),p=c%2?i:s;for(let u=0;u<n;u++){let g=u/n,b=1-g,w=z=>f[z]+p*(b*b*(d[z]-f[z])+g*g*(h[z]-f[z]));r.push([w(0),w(1)])}let m=l(c+1),x=c%2?s:i;for(let u=0;u<a;u++){let g=u/a,b=p*(1-g)+g*(1-x);r.push([f[0]+(m[0]-f[0])*b,f[1]+(m[1]-f[1])*b])}}return r.reverse(),Ke(r.length,t?73:35,(c,f,d)=>{let h=(f-.5)*(_r-7e-4),p=zc(h),[m,x]=r[d],u=Math.sqrt(m*m+x*x);if(t){let b=ha(h),w=c3(l3(b),.634)*Math.sign(b),z=Math.exp(-(((p-.812)*21)**2)),y=p*(1.238-.238*p*p);return[m*y,x*y,w*(.431-.079*p*p*u)-.019*b*z]}let g=p*(1.31-.31*p*p);return[m*g,x*g,ha(h)*(.39-.077*p*p*u)-.047*ha(h)*p*p]})}var{cos:bo,sin:vt,max:f3,abs:Or,pow:Qr,PI:Er}=Math;function h3(){let t=[[.001,-.235],[.625,-.235],[.845,-.237],[.89,-.242],[.92,-.241],[.952,-.228],[.984,-.197],[1,-.139],[1,.139],[.984,.197],[.952,.228],[.92,.241],[.89,.242],[.845,.237],[.625,.235],[.001,.235]];return Ke(88,t.length,(e,o,s,i)=>[vt(e)*t[i][0],-bo(e)*t[i][0],t[i][1]])}function Mc(){return Ke(_?37:58,_?28:37,(t,e)=>{let o=(e-.5)*(Er-5e-4),s=bo(o)*(1+.056*bo(2*o)),i=Te(.726,.886,e),n=.172+.051*bo(5*t-.218),a=Or(s-n),r=Qr(S(1-a/.141),2),l=.94*vt(o)+i*(r*.111-.148*(1-Te(.07,.291,s))),c=s*(1+.035*vt(t*3)+.014*bo(5*t)*vt(2*o));return[vt(t)*c,-bo(t)*c,l]})}function d3(){return Ke(_?94:128,_?63:89,(e,o)=>{let s=(o-.5)*(Er-.0017),i=bo(s)*(.953+.403*vt(s)-.054*vt(2*s)),n=1.19*vt(s),a=0;for(let r=0;r<6;r++){let l=.227+.114*r+.011*vt(e*3+r*4.3),c=(o-l)*2.89;if(Or(c)>.22)continue;let f=[8,12,14,15,14,11][r],d=e*f+r%2*3.14159+.514*vt(3*e+r*.533),h=Math.sin(.5*d)*i*2*1.31/f,p=h*h+c*c;a+=-.052*Math.exp(-p*65)+.023*Math.exp(-p*345)}return n+=a*vt(s),i+=a*bo(s),n-=.106*Math.exp(-i*i*7)*Te(.64,.93,o),[i*vt(e),-i*bo(e),n]})}function p3(){let t=new ue(1,1,14,24),e=t.attributes.position;for(let o=0;o<=24;o++){let s=o/24,i=Qr(f3(.01,vt(s*Er)),.772);for(let n=0;n<=14;n++){let a=n/7-1,r=i*a;e.setXYZ(o*15+n,.043*r,-.155*s-.016*i,.176+.017*i-.045*s*s+.007*Or(r)+.018*Qr(s,5))}}return t.computeVertexNormals(),t.setAttribute("base",e.clone()),t}function Gs(t,e,o,s,i,n,a){let r=e(t,Hn(),Zr,{side:so});return r.position.set(o,s,i),r.scale.setScalar(a),r.rotation.set(...n),r}var pa=class{constructor(e,o){this.root=e,this.groups=[],this.mesh=o,this.geo={},this.flex=[],this.springs=[],this.offset=new B}make(e){let{mesh:o,geo:s,root:i}=this,n=new be;i.add(n);let a=this.flex[e]=new be;n.add(a),this.springs[e]=[];let r=(l,c,f=n)=>{let d=o(f,l,kc);return d.material.uniforms={...d.material.uniforms,ingredient:{value:c},nearA:{value:new le(0,0,0,0)},nearB:{value:new le(0,0,0,0)}},d};if(e===0)o(n,O("cherry",Nn),gc),o(a,Mi(),Yr),Gs(a,o,0,0,0,[0,0,0],1);else if(e===1||e===4){let l=e===1,c=r(s.slab??(s.slab=h3()),e);c.scale.setScalar(l?.247:.231),c.rotation.set(l?1.302:1.211,l?-.372:.224,l?.478:-.423,"ZYX"),c.position.set(l?.066:-.057,-.098,.048);let f=l?1:-1;Gs(a,o,-.033*f,.031,-.032,[0,l?.394:-.39,l?.072:3.02],.781),Gs(a,o,-.035*f,.052,-.088,[.11,l?-.081:-.02,l?-.074:3.34],.923);let d=r(s.blue??(s.blue=Mc()),2);d.position.set(f*-.189,-.144,-.008),d.rotation.set(.51,-.38*f,0),d.scale.setScalar(.086),this.springs[e].push([d,1])}else if(e===2)[[-.143,-.091,-.041,.131,.79,-.471],[.117,-.053,-.023,.153,.362,.344],[-.019,-.043,.193,.139,.363,-.333]].forEach(([c,f,d,h,p,m],x)=>{let u=r(s.blue??(s.blue=Mc()),2);u.position.set(c,f,d),u.rotation.set(p,m,.12),u.scale.setScalar(h),u.userData.intoBerry=u.quaternion.clone().invert(),this.springs[e].push([u,[.27,-.16,.73][x]])}),Gs(a,o,-.036,.087,.012,[.18,.012,.16],.963),Gs(a,o,.041,.126,.065,[-.246,-.36,2.73],.78);else if(e===3){let l=r(s.five??(s.five=da(!0)),3,a);l.position.set(.007,-.107,.036),l.rotation.set(1.238,.149,.217),l.scale.setScalar(.33)}else{let l=r(s.berry??(s.berry=d3()),5);l.position.z=.037,l.scale.set(.189,.181,.197),l.rotation.set(.067,.153,.084),a.position.set(.031,-.021,.076);for(let f=0;f<7;f++){let d=o(a,s.calyx??(s.calyx=p3()),Zr,{side:so});d.rotation.set(-(f%3)*.083,.12,f*V/7,"ZXY"),d.scale.y=1+f%3*.211}let c=o(a,Mi(),Yr);c.scale.set(.286,.561,.674),c.position.z=.003,Gs(a,o,-.032,.068,-.099,[0,.177,.19],.91)}return this.groups[e]=n,n}select(e){this.active&&(this.active.visible=!1),this.index=e,this.active=this.groups[e]||this.make(e),this.active.visible=!0}wiggle(e,o,s,i){let n=this.index;this.flex[n].rotation.y=e*(n===0?1:n===5?.21:.52);for(let a of this.springs[n]){let[r,l]=a;r.userData.original===void 0&&(r.userData.original=r.position.clone());let{x:c,z:f}=r.userData.original;r.position.x=c+.038*e*l,r.position.z=f+l*(o*.451+e*.019)}if(n===2){let a=this.springs[2];for(let r=0;r<3;r++){let[l]=a[r],c=l.material.uniforms;for(let f=1;f<=2;f++){let d=a[(r+f)%3][0],h=this.offset.copy(d.position).sub(l.position).applyQuaternion(l.userData.intoBerry).divideScalar(l.scale.x);(f===1?c.nearA:c.nearB).value.set(h.x,h.y,h.z,d.scale.x/l.scale.x)}}}this.active.scale.setScalar(s),this.active.rotation.z=i}};var{max:Cc,min:Tc,cos:Ac,sin:Hr,pow:u3}=Math,Nr=Ac(ki),ua=Hr(ki);function Wr(t,e){let o=t.x,s=o.length-1,i=S(e)*s,n=Tc(s-1,i|0),a=i-n,r=o[Cc(n-1,0)],l=o[n],c=o[n+1],f=o[Tc(n+2,s)];return l+a*.5*(c-r+a*(2*r-5*l+4*c-f+a*(3*(l-c)+f-r)))}function qc(t,e,o,s){let{attributes:{position:i,normal:n,base:a}}=t,r=i.array,l=a.array,c=n.array,f=o/e.S,d=(s+co-e.jumping*ua)/e.S,h=1e9,p=0;for(let m=0;m<r.length;m+=3){if(c[m+2]*Nr-c[m+1]*ua<-.038)continue;let x=r[m]-f,u=Nr*r[m+1]+ua*r[m+2]-d,g=Nr*r[m+2]-ua*r[m+1],b=x*x+u*u-g*.00123;b<h&&(h=b,p=m)}return{x:l[p],y:l[p+1],z:l[p+2]}}var Sc=new WeakMap;function m3(t,e){if(!e.length)return;let{profile:o,rows:s,cols:i}=t.userData,n=s*i,a=Sc.get(t);a||(a={frame:0,layers:[],push:new Float64Array(n),dz:new Float64Array(n),ridge:new Float64Array(n)},Sc.set(t,a));let{push:r,dz:l,ridge:c,layers:f}=a;r.fill(0),l.fill(0),c.fill(0);let d=t.attributes.base.array,h=++a.frame;for(let p of e){let m=f.find(b=>b.x===p.x&&b.y===p.y&&b.z===p.z);if(!m){m=f.find(w=>w.frame!==h),m||(m={index:new Uint16Array(n),r2:new Float64Array(n),dist:new Float64Array(n)},f.push(m)),m.x=p.x,m.y=p.y,m.z=p.z;let b=0;for(let w=0;w<s;w++){let z=o[w][1]-p.z;if(!(z*z>.76))for(let y=w*i;y<(w+1)*i;y++){let v=d[y*3]-p.x,k=d[y*3+1]-p.y,M=v*v+k*k+z*z;M>.76||(m.index[b]=y,m.r2[b]=M,m.dist[b++]=Math.sqrt(M))}}m.n=b}m.frame=h;let x=p.inset*p.pressure,u=.038*p.pressure,g=.135+p.late*.784;for(let b=0;b<m.n;b++){let w=m.index[b],z=1/(1+m.r2[b]*p.radius),y=x*z*z;if(p.spring>0){let v=m.dist[b]-g;y-=p.spring/(1+v*v*194)}r[w]+=y*(1-p.front),l[w]+=y*p.front,c[w]+=u*z*(1-1.79*z)}}return a}function Pc(t,e){let{cols:o,rows:s,profile:i}=t.userData,{position:n,base:a}=t.attributes,r=n.array,l=a.array,c=e.rot.x,f=S(e.pinch.x,-.23,.23),d=e.dimple,h=e.time,p=e.width/e.S,m=p-.318,x=S(e.pitch.x,-.212,.212),u=S(e.ring.x,-.074,.088);for(let b of d)b.pressure=S(b.energy.x,-.643,1.147),b.late=b.release<0?0:S((h-b.release)*2.3),b.spring=b.release<0?0:.055*u3(1-b.late,2),b.front=S((b.z-.758)*3.69),b.inset=.179+.069*b.front,b.radius=10+6.4*b.pressure;let g=m3(t,d);for(let b=0;b<s;b++){let[w,z]=i[b],y=S(z/On),v=Hr(y*Math.PI),k=y*y*y,M=Wr(e.x,y),C=Wr(e.y,y),T=Wr(e.tide,y),A=c*(.118+.941*y)+u*.362*v,D=1+(e.W-1)*(.68+.55*v+.095*y)+T,G=D*(1+f*(.61+.59*v)),$=D/(1+f*.73),W=Ac(A),ne=Hr(A),ge=z*e.H,we=-e.tilt*k*.72+u*.216*v,ae=x*k*.754,st=e.height.x*.075*v,Ae=S((w+.18)*1.72);for(let Ee=0;Ee<o;Ee++){let qt=b*o+Ee,ft=qt*3,yo=l[ft],K=l[ft+1],re=g?1-S(g.push[qt]-g.ridge[qt],-.155,.291):1,qe=g?g.dz[qt]:0,de=(yo*W-K*ne)*G*re,Me=(K*W+yo*ne)*$*re,it=M+de,bt=Math.abs(it)-m;r[ft]=bt<0?it:Math.sign(it)*(m+bt/Math.sqrt(1+bt*bt*9.89)),r[ft+1]=C+Me,r[ft+2]=Cc(.011,ge+(de*we+Me*ae)*Ae+st-S(qe,-.16,.258))}}zi(t)}var Jr=[["#9d0437","#fa1e54","#ff8076","#ff5835"],["#b94208","#ffa41e","#ffe39a","#ffba2f"],["#005fb7","#11b3ff","#78f7ff","#41dbff"],["#623cb9","#ab67f3","#ffb4f4","#e595f5"],["#248618","#8fdd48","#faffa5","#b7fa68"],["#8b225b","#ff80bc","#ffe2e7","#ffb77e"]];function ds(t){return new B(...t.slice(1).match(/../g).map(e=>parseInt(e,16)/255))}var v3=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}])),ma=class{constructor(e,o=!0,s=!1,i){if(this.assembly=this.assemble(e,o,i),!s)for(;!this.assembly.next().done;);}*assemble(e,o,s){this.renderer=e,this.scene=new ye,this.table=new be,this.table.rotation.x=-ki,this.table.position.y=-co,this.scene.add(this.table),this.body=new be,this.table.add(this.body),this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,25),this.cam.position.z=5,this.buffer=new Pt(64,64,{type:y1,depthBuffer:!0,minFilter:nt,magFilter:nt});let i=this.vars={powder:s?.map??(e?sa():null),lantern:new le,boundaries:new le(1.37,1.37,1.37,0),look:new Ne,mood:new le(0,0,0,0),fruitShadow:new le(.016,-.049,.402,.183),secondFruit:new le(0,0,0,0),viewport:new Ne,originPx:new Ne,crown:new Ne,flow:new B,swirlA:new B,swirlB:new B,swirlC:new B,moreA:new B,moreB:new B,moreC:new B,style:new Ne,pairA:new B,pairB:new B,recipe:new le,spoon:new le,nextTint:new B,nextLit:new B,nextJuice:new B,nextDark:new B,tint:new B,lit:new B,juice:new B,dark:new B,state:new le(0,0,1,0)};this.uniforms=v3({...i,pigmentDark:i.dark,pigmentTint:i.tint,pigmentLit:i.lit,pigmentJuice:i.juice,clock:0,flavor:0,exitData:this.buffer.texture}),this.mesh=(a,r,l,c={})=>{let f=new ie(r,new H({uniforms:this.uniforms,vertexShader:fs,fragmentShader:l,...c}));return f.frustumCulled=!1,a.add(f),f},this.floor=this.mesh(this.table,new ue(6,9),yc,{vertexShader:Si,transparent:!0,depthWrite:!1}),yield;let n=O("gel",()=>En(o));yield,this.skin=this.mesh(this.body,n,bc),this.skin.geometry.attributes.position.setUsage(De),this.skin.geometry.attributes.normal.setUsage(De),this.exitPass=new ye,this.backMesh=this.mesh(this.exitPass,n,xc,{side:m1}),this.backMesh.matrixAutoUpdate=!1,this.topping=new be,this.body.add(this.topping),this.topping.position.z=On,yield,this.cream=this.mesh(this.topping,O("cream",Wn),ra,{defines:{WHIPPED:1}}),yield,this.cherry=new be,this.topping.add(this.cherry),this.cherry.position.copy(Vr),yield,this.sweets=new pa(this.cherry,this.mesh),yield,this.beads=new ca(this.body,Jr.map(a=>ds(a[1]))),this.ribbon=new fa(this.topping,this.uniforms),this.lenses=new la(this),yield,this.switch(this.first??0),this.pair(1)}switch(e){this.id=e;let o=Jr[e];this.vars.pairA.copy(ds(Js[e])),["swirlA","swirlB","swirlC"].forEach((s,i)=>this.vars[s].copy(ds(Ks[e][i])));for(let s=0;s<4;s++)this.vars[["dark","tint","lit","juice"][s]].copy(ds(o[s]));this.uniforms.flavor.value=e,this.sweets.select(e)}pair(e){this.nextId=e,this.vars.pairB.copy(ds(Js[e])),["moreA","moreB","moreC"].forEach((o,s)=>this.vars[o].copy(ds(Ks[e][s]))),["nextDark","nextTint","nextLit","nextJuice"].forEach((o,s)=>this.vars[o].copy(ds(Jr[e][s])))}grabPoint(e,o,s){return qc(this.skin.geometry,e,o,s)}prime(){let e=this.renderer,o=e.getRenderTarget();e.compile(this.lenses.scene,this.cam);try{e.setRenderTarget(this.buffer),e.compile(this.exitPass,this.cam)}finally{e.setRenderTarget(o)}}draw(e){let o=this.renderer.getViewport(this.region??(this.region=new le));this.vars.originPx.set(o.x,o.y);let s=this.vars.viewport.set(o.z,o.w),i=2.76*s.y/s.x-1.38;i!==this.cam.top&&(this.cam.top=i,this.cam.updateProjectionMatrix());let n=Math.min(892,Math.ceil(Math.min(s.x,this.renderer.domElement.width)*.69));this.buffer.width!==n&&this.buffer.setSize(n,n),e&&this.update(e),this.skin.updateWorldMatrix(!0,!1),this.backMesh.matrix.copy(this.skin.matrixWorld),this.backMesh.matrixWorldNeedsUpdate=!0,this.renderer.setRenderTarget(this.buffer),this.renderer.render(this.exitPass,this.cam),this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.cam),this.lenses.draw(e)}update(e){this.floor.visible=!e.hopping;let o=this.vars;this.id!==e.id&&this.switch(e.id),this.nextId!==e.next&&this.pair(e.next),this.uniforms.clock.value=e.reduced?0:e.time,o.lantern.set(e.roomTone||0,e.reduced?0:S(.637*e.pressing+.653*Math.abs(e.height.x)+.137*Math.abs(e.height.v)),e.pressX||0,e.pressY||0),o.style.set(e.style||0,e.nextStyle||0),o.recipe.set(e.swirl?1:0,e.upcoming?1:0,e.id,e.next),o.spoon.set(e.furl||0,e.milk||0,e.coreX||0,e.coreY||0),o.look.set(e.gazeX.x,e.gazeY.x),at(o.boundaries,e.room,this.cam.top,1.38),o.mood.fromArray(e.mood),o.flow.set(S(e.melt.x),S(e.roll.x,-.31,.31),S(e.ring.x,-.092,.101)),this.body.scale.setScalar(e.S),this.body.position.z=e.jumping,this.body.rotation.y=.122*(e.carry||0),o.state.set(e.S*e.x.x[1],e.S*e.y.x[1],e.S*(1+.843*(e.W-1)+e.tide.x[1]),e.jumping),Pc(this.skin.geometry,e);let s=S(e.head.x,-.125,.18),i=S(e.headTilt.x,-.41,.41),n=1-1.12*s,a=1/Math.sqrt(n);this.topping.position.set(e.topX,e.topY,e.topZ-.016),this.topping.rotation.set(S(e.pitch.x,-.21,.212),e.tilt,e.rot.x),this.cream.scale.set(a,a,n),this.cream.rotation.y=i*.21,this.cherry.position.copy(Vr),this.cherry.position.x+=e.cherryX+i*.098,this.cherry.position.z+=e.cherryZ+e.bounce-.56*s;let r=e.fruit;if(r.active){let g=this.unwind??(this.unwind=new io);g.copy(this.topping.quaternion).invert(),this.cherry.position.set(r.x,r.y,r.z).sub(this.topping.position).applyQuaternion(g)}this.cherry.rotation.set(r.tilt,i+r.turn,0,"ZXY");let l=S(.31*e.cherryZ+.19*e.bounce-.115*e.height.x+.056*r.arc,-.173,.16);this.cherry.scale.set(1-l*.47,1-l*.47,1+l);let c=e.pending?Te(.114,0,e.pending-e.time):0,f=Te(0,.156,e.time-e.reveal),d=S((.999-c)*f,.001,1)+.083*Math.sin(Math.PI*f);this.sweets.wiggle(S(e.tip.x,-.64,.64),e.bounce,e.reduced?1:d,e.reduced?0:c*1.73+(f-1)*2.63);let h=this.cherry.position;this.beads.step(e),this.ribbon.step(e,h,n);let p=e.id===2,m=this.sweets.active.scale.x;o.secondFruit.w=0;let x=this.center??(this.center=new B),u=(this.uncream??(this.uncream=new io)).copy(this.cream.quaternion).invert();for(let g=0;g<(p?2:1);g++){let b=e.id===1||e.id===4?.207:Qn;if(p){let w=this.sweets.springs[2][g][0];x.copy(w.position).multiplyScalar(m).applyQuaternion(this.sweets.active.quaternion).multiply(this.cherry.scale).applyQuaternion(this.cherry.quaternion).add(h),b=w.scale.x}else x.copy(h);x.applyQuaternion(u).divide(this.cream.scale),(g?o.secondFruit:o.fruitShadow).set(x.x,x.y,x.z,b*m)}}};var{cos:Db}=Math;function ps(t,e,o,s,i,n){_&&(n=Math.ceil(n*.655));for(let a=0;a<n;a++){let r=a/n,l=1-r;t.push(e.map((c,f)=>c*l*l*l+3*l*l*r*o[f]+3*l*r*r*s[f]+i[f]*r*r*r))}}function jc(){let t=[];return ps(t,[.001,-.658],[.274,-.658],[.484,-.704],[.716,-.694],8),ps(t,[.716,-.694],[.86,-.686],[.956,-.59],[.975,-.434],13),ps(t,[.975,-.434],[.991,-.303],[1.001,-.199],[.997,-.142],9),ps(t,[.997,-.142],[.995,-.111],[1.021,-.106],[1.047,-.087],7),ps(t,[1.047,-.087],[1.103,-.049],[1.084,.058],[1.008,.059],11),ps(t,[1.008,.059],[.953,.06],[.943,.028],[.923,-.006],7),ps(t,[.923,-.006],[.919,-.053],[.53,-.055],[.001,-.055],6),t.push([.001,-.055]),Ke(_?128:208,t.length,(e,o,s,i)=>{let[n,a]=t[i],[r,l]=Cn(e,n,n*.418),c=.026+.026*Math.min(1,a*a*5);return[r*(1-c*l*l),l*(1-c*r*r),a]})}function Ic(){let t=[[.001,-.024],[.801,-.028],[.914,-.031],[.928,-.029],[.939,-.021],[.95,.002],[.941,.024],[.926,.038],[.908,.051]];for(let e=48;e>=0;e-=_?2:1){let o=.001+.0181*e;t.push([o,.054+.008*(1-o*o)])}return Ke(_?112:196,t.length,(e,o,s,i)=>{let[n,a]=t[i],[r,l]=Cn(e,Math.min(Pl+.012,n),ss*n);return[r,l,a]})}var{sin:Kr,cos:va,max:b3}=Math;function Lc(t,e){let o=[],s=[];for(let i=0;i<e.length;i++){let n=e[i];if(n<1?o.push(-1,n,0,1,n,0):o.push(0,n,0),i===0)continue;let a=(i-1)*2;s.push(a,a+1,a+2),n<1&&s.push(a+1,a+3,a+2)}t.setIndex(s),t.setAttribute("position",new no(o,3))}function Fc(t){let e=new jt;Lc(e,[0,.934]);for(let[o,s]of Object.entries(t.attributes))s.isInstancedBufferAttribute&&e.setAttribute(o,s);return e.instanceCount=t.instanceCount,e}function $r(t=!0){let e=new jt,{roots:o,info:s,shade:i,touch:n,fan:a}=An();Lc(e,t?[0,.344,.659,.879,.962,1]:[0,.64,.89,1]),e.setAttribute("bud",new Ue(new Float32Array(a),1));let l=[];for(let c=0;c<o.length;c+=4){let f=o[c],d=o[c+1],h=.51*Kr(6.71*f+4.13*d)+.267*va(9.82*d+3.86*f)+.23*va(8.73*f-8.08*d);l.push(.213*Kr(6.2*d+2.8*f)+.034+.049*va(12*f-26*d),.179*va(4.6*f-4.3*d)+.049*Kr(16*d+29*f),ze(-.237,-.03,qo(f,d)),h)}return e.setAttribute("breeze",new Ue(new Float32Array(l),4)),e.setAttribute("root",new Ue(new Float32Array(o),4)),e.setAttribute("blade",new Ue(new Float32Array(s),4)),e.setAttribute("daisy",new Ue(new Float32Array(i),1)),e.setAttribute("grove",new Ue(new Float32Array(n),4)),e.instanceCount=o.length/4,e}var xa=class{constructor(e){this.geometry=e,this.total=e.instanceCount;let{root:o,blade:s,bud:i}=e.attributes;this.layers=Object.values(e.attributes).filter(a=>a.isInstancedBufferAttribute);for(let a of this.layers)a.setUsage(De);this.anchors=new Uint16Array(this.total);let n=a=>b3(0,Math.min(se-2,Math.floor(.5*(1+a)*se-.5)));for(let a=0;a<this.total;a++){let r=.004*i.getX(a);this.anchors[a]=4*(n(o.getX(a)+r*s.getX(a))+se*n(o.getY(a)+r*s.getY(a)))}}update(e){let{geometry:o,layers:s,anchors:i,total:n}=this,a=0,r=n-1,l=!1,c=f=>e[f]===255&&e[f+4]===255&&e[f+se*4]===255&&e[f+se*4+4]===255;for(;a<=r;){for(;a<=r&&!c(i[a]);)a++;for(;a<=r&&c(i[r]);)r--;if(a>=r)break;let f=i[a];i[a]=i[r],i[r]=f;for(let d=0;d<s.length;d++){let{array:h,itemSize:p}=s[d];for(let m=0;m<p;m++){let x=a*p+m,u=r*p+m,g=h[x];h[x]=h[u],h[u]=g}}a++,r--,l=!0}if(o.instanceCount=a,l)for(let f of s)f.needsUpdate=!0}};var e1=`
uniform sampler2D lawn, drawing, atlas;
uniform vec4 badge;
uniform vec2 pose;
uniform vec3 low,mid,top,shortBase,shortTip;
uniform float clock,regrowth,joy,motif;
uniform vec4 hand,wind,lantern,bugs[6];
uniform vec4 shadow;
uniform vec3 shine;
float bump(vec2 p,float size){return exp(-dot(p,p)*size);}
float haze(vec2 p){
  return .51*sin(6.71*p.x+4.13*p.y)+.267*cos(9.82*p.y+3.86*p.x)+.23*cos(8.73*p.x-8.08*p.y);
}
float flicker(vec2 p){
  float sum=0.;
  for(int i=0;i<6;i++){
    vec4 f=bugs[i];
    vec2 d=p-f.xy;
    float reach=1./(1.+dot(d,d)*18.);
    sum+=f.w*reach*reach;
  }
  vec2 d=p-hand.xy;
  float h=1./(1.+dot(d,d)*13.);
  return min(1.3,sum+h*h*lantern.y*.733);
}
float sunlight(vec2 p){
  return clamp(.539-.383*p.x+.299*p.y,.0,1.);
}
vec3 reveal(vec3 grass,vec2 at,float trimmed,float t,float contrast){
  vec4 picture=texture2D(drawing,at*.50+.50);
  if(badge.z>.02&&trimmed>.16){
    vec2 q=at-badge.xy;
    vec2 v=mat2(badge.z,badge.w,-badge.w,badge.z)*q;
    if(max(abs(v.x),abs(v.y))<.494){
      vec4 face=texture2D(atlas,(pose+v)*vec2(.25,.5));
      picture.rgb=mix(picture.rgb,face.rgb,face.a);
    }
  }
  float amount=smoothstep(.52,.96,trimmed)*picture.a;
  vec3 thread=picture.rgb*(.837+.211*t+.04*contrast);
  thread=mix(thread,min(vec3(1.),picture.rgb+.21),.236*joy);
  float spark=exp(-pow(abs(at.x-.29*at.y-shine.x)*7.8,2.))*shine.y;
  thread=mix(thread,vec3(1.,.989,.872),.449*spark);
  return mix(grass,thread,amount*motif);
}
`,Ci=e1+`
uniform vec2 room;
#ifdef DEWDROP
  attribute float pearl;
  varying vec4 optics;
#endif
attribute vec4 grove,breeze;
attribute vec4 root,blade;
attribute float daisy,bud;
varying vec4 surface;
varying vec3 gardenPos;
varying vec4 lightInfo;
varying vec3 face;
void main(){
  vec2 p=root.xy;
  float t=position.y,r=root.z,a=root.w;
  #ifdef DEWDROP
    t=.973;
  #endif
  float shoot=step(.01,bud);
  vec2 uv=.5+.5*(p+.004*bud*blade.xy);
  vec4 info=texture2D(lawn,uv);
  float trim=info.r,press=info.g,tall=1.-smoothstep(.061+.087*a,.81+.14*r,trim);
  if(tall<.002){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec2 lean=info.zw*2.-1.;
  float bodyLight=sunlight(p);
  float patches=breeze.w;
  vec2 gust=vec2(sin(2.75*p.y+4.31*p.x-clock*1.42),cos(5.32*p.y+1.73*p.x-clock*1.74));
  float ends=breeze.z;
  vec2 flow=breeze.xy;
  vec2 fromBee=p-shadow.xy+vec2(.073,-.053);
  float downwash=bump(fromBee,17.4)*shadow.w;
  // Neighbouring tufts share a curl. Tuck the outside ring into the
  // curved well, even when the long pile sways against it.
  vec2 bend= .127*blade.xy+.151*gust+flow+.993*grove.xy+vec2(.059*patches,.056);
  bend=mix(bend,.131*p+.051*blade.xy+.065*gust,.892*ends);
  bend=mix(bend,.045*gust,shoot*.91);
  bend+=fromBee*downwash*1.137;
  bend+=vec2(.69,.517)*wind.x*sin(wind.y-2.79*p.x+1.78*p.y);
  vec2 away=p-hand.xy;
  float nearHand=bump(away,16.1)*hand.z;
  bend+=lean*(.599+press*.315)+away*nearHand*3.174;
  bend*=inversesqrt(1.+.613*dot(bend,bend));
  float height=blade.z*.931;
  float flex=clamp(1.-press*.481-.303*ends-.229*dot(bend,bend),.132,1.);
  float h=(height*flex-.024*downwash+.009*gust.x+.015*dot(lean,lean)+(.03*patches-.02*daisy)*(1.-ends))*tall;
  float base=.013-.02*ends;
  h+=.055;
  float width=blade.w*1.171*(1.+.222*press)*smoothstep(.015,.391,tall);
  vec2 drift=bend*tall*height*1.194;
  float arch=mix(.207,1.038,shoot);
  drift+=blade.xy*.107*bud*tall;
  vec3 center=vec3(p+t*(.25+.75*t)*drift,base+t*h*(1.+arch*(1.-t)));
  vec3 slope=vec3((.25+1.5*t)*drift,h*(1.+arch*(1.-2.*t)));
  vec3 axis=normalize(slope);
  #ifdef DEWDROP
    // A bead rides on the same bent tip as its host, even mid-swipe.
    float size=pearl*smoothstep(.39,.951,tall)*(1.-.49*press);
    vec3 mount=center+axis*(.002+.133*size)+vec3(.0,-.009,.009);
    vec3 drop=position*size*vec3(1.04,1.04,.979-.321*press);
    vec4 q=modelViewMatrix*vec4(mount+drop,1.);
    vec2 over=max(vec2(0.),abs(q.xy)-room+.158);
    q.xy-=sign(q.xy)*over*(1.-inversesqrt(vec2(1.)+40.057*over*over));
    face=normalMatrix*position;
    optics=vec4(r,a,tall,lantern.x>.001?flicker(p):.0);
    gl_Position=projectionMatrix*q;
    return;
  #else
  // Use one cross-section for the whole strip, even when a finger bends
  // the tip far enough to point back at the camera. This avoids a twist.
  #ifdef DEPTH_PASS
    vec3 view=vec3(-.369,.352,1.);
  #else
    vec3 view=normalize(vec3(modelViewMatrix[0].z,modelViewMatrix[1].z,modelViewMatrix[2].z));
  #endif
  vec3 right=normalize(cross(vec3(.71*drift,.11+h),view));
  vec3 across=cross(right,axis);
  float u=position.x;
  float profile=1.086-.875*t*t;
  #ifdef DEPTH_PASS
    profile=max(profile,.653);
  #endif
  vec3 pt=center+right*u*profile*width;
  vec3 normal=normalize(right*(u*.6)+across*.691+axis*(.119+.683*t*t*t));
  gardenPos=vec3(.5+.418*(pt.xy+vec2(.369,-.352)*pt.z),pt.z);
  #ifdef DEPTH_PASS
    gl_Position=vec4(gardenPos.xy*2.-1.,.923-3.51*pt.z,1.);
  #else
  vec4 q=modelViewMatrix*vec4(pt,1.);
  face=normalMatrix*normal;
  float ambient=bump((p-shadow.xy)*vec2(1.,1.23),19.)*shadow.w;
  float l=.242+.478*bodyLight+.164*patches+.192*(r-.5)+.309*grove.z*.914;
  float occlusion=1.-.177*nearHand-.167*press-.191*daisy-.45*ambient-.017*ends;
  float sparkle=lantern.x>.001?flicker(p):0.;
  // Keep the yellow in the light, deeper jade in the nooks.
  surface=vec4(t,r,a,l+.09*gust.y);
  lightInfo=vec4(occlusion,tall,sparkle,press);
  vec2 over=max(vec2(0.),abs(q.xy)-room+.158);
  q.xy-=sign(q.xy)*over*(1.-inversesqrt(vec2(1.)+40.057*over*over));
  gl_Position=projectionMatrix*q;
  #endif
  #endif
}
`,Dc=`
uniform vec3 low,mid,top;
uniform sampler2D coverMap;
uniform vec4 lantern;
varying vec4 surface;
varying vec3 gardenPos;
varying vec4 lightInfo;
varying vec3 face;
float sheen(vec3 n,vec3 l,float p){return pow(max(0.,dot(l,n)),p);}
void main(){
  vec3 n=normalize(face);
  float t=surface.x,r=surface.y,a=surface.z,l=surface.w;
  vec2 uv=gardenPos.xy;
  float z=gardenPos.z;
  vec2 local=textureLod(coverMap,uv,1.386).rg;
  vec2 broad=textureLod(coverMap,uv,3.263).rg;
  float casterHeight=local.x*.55;
  float ambient=broad.x*.55;
  float down=smoothstep(.001,.148,casterHeight-z);
  float indirect=smoothstep(-.037,.116,ambient-z);
  float shade=.173*down+.293*indirect;
  float shadow=lightInfo.x;
  shadow*=1.-.612*shade;
  shadow*=1.-(.173*local.y+.139*broad.y)*smoothstep(.0,.088,casterHeight-z);
  float tip=smoothstep(.578,.99,t);
  float side=1.-clamp(n.z,.0,1.);
  float warm=dot(n,vec3(-.48,.729,.451));
  float f=smoothstep(-1.02,1.,warm);
  float shine=smoothstep(.289,.869,t);
  float bounce=sheen(n,vec3(.392,-.669,.628),4.);
  float soft=sheen(n,vec3(-.417,.703,.576),6.);
  vec3 c=mix(low,mid,smoothstep(.024,.953,t+.142*warm+.074*r+.073*l));
  float sun=.177+.576*l+.164*r+.102*f;
  c=mix(c,top,clamp(smoothstep(.549,1.124,t+.088*warm)*sun*1.146,.0,.98));
  c*=.861+.124*f+.114*l+.064*(a-.5);
  c=mix(c,mid,shade*.32);
  c+=vec3(.066,.058,.041)*soft*shine;
  c+=vec3(.05,.054,.037)*bounce*shine;
  c+=vec3(1.,.983,.908)*side*side*.113*shine;
  c=mix(c,vec3(1.,.998,.909),shine*(.046+.092*r)*sheen(n,vec3(-.481,.583,.655),24.)*(1.-shade));
  c=mix(c,vec3(1.,1.,.875),.165*soft*shine);
  float kiss=lightInfo.w*(1.-lightInfo.y*.46)*smoothstep(.34,.921,t);
  c=mix(c,vec3(.999,.984,.803),.246*kiss);
  c*=mix(.938,1.,lightInfo.y)*mix(.14,1.,shadow);
  if(lantern.x>.0001){
    float point=lightInfo.z;
    vec3 dusk=c*vec3(.551,.628,.792)+vec3(.008,.039,.113)*shine;
    dusk+=vec3(.083,.143,.297)*soft*tip+vec3(.127,.073,.021)*tip*sheen(n,vec3(.315,.449,.813),5.);
    dusk+=vec3(1.,.789,.227)*point*(.154+.376*shine+.226*tip);
    dusk+=c*point*.252;
    c=mix(c,dusk,lantern.x);
  }
  gl_FragColor=vec4(c,1.);
}
`,Vc=e1+`
varying vec3 ref;
varying float relief;
void main(){
  ref=position;
  vec3 pt=position;
  vec2 uv=pt.xy*.5+.5;
  vec4 info=texture2D(lawn,uv);
  vec4 embroidery=textureLod(drawing,uv,3.17);
  float raised=smoothstep(.17,.989,embroidery.a);
  float puff=raised*(.018+.008*embroidery.g);
  float flex=exp(-dot(pt.xy-hand.xy,pt.xy-hand.xy)*18.11)*hand.z;
  float travel=pt.x-.29*pt.y-shine.x;
  float wave=exp(-travel*travel*9.1)*shine.y;
  relief=puff*(1.+1.493*wave+.48*joy)+.022*wave;
  relief-=.039*info.y+.023*flex;
  relief*=smoothstep(.118,.928,info.r)*smoothstep(.031,.057,pt.z);
  pt.z+=relief;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
}
`,Bc=e1+`
uniform sampler2D coverMap;
varying vec3 ref;
varying float relief;
vec3 speck(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));
  q+=dot(q,q.yzx+19.19);
  return fract((q.xxy+q.yzz)*q.zyx);
}
void main(){
  vec2 at=ref.xy,uv=at*.5+.5;
  vec4 info=texture2D(lawn,uv);
  float trim=info.r;
  vec2 lean=info.zw*2.-1.;
  vec2 delta=abs(at)-vec2(.578);
  float sdf=length(max(delta,.0))+min(max(delta.x,delta.y),.0)-.412;
  float ends=smoothstep(-.166,-.016,sdf);
  vec2 pt=at+lean*.0086;
  float sun=sunlight(at);
  float directional=dot(lean,vec2(-.48,.76));
  float brush=clamp(.184+.358*sun+.168*directional+.113*haze(at),0.,1.);
  // Short pile. Large loops of thread catch the light from one side,
  // then a finer layer rustles in the direction of the last stroke.
  vec2 coarse=(pt+vec2(.643*pt.y,.071*pt.x))*86.41;
  coarse+=.613*sin(pt.yx*18.82);
  vec3 warp=speck(floor(coarse));
  vec2 q=fract(coarse)-.5+(.5-warp.xy)*.235;
  q.y-=.34*q.x*lean.x;
  float strand=exp(-dot(q,q)*9.41);
  float visible=1.-smoothstep(.008,.027,length(fwidth(at)));
  vec2 stitch=at+(.64*warp.yx-.32)*.013*visible;
  vec3 fibre=speck(floor(pt*vec2(218.61,235.4)));
  vec3 turf=mix(shortBase,shortTip,brush);
  vec3 c=reveal(turf,stitch,trim,.572,.57);
  float behind=texture2D(lawn,uv+vec2(-.039,.045)).r;
  float cover=texture2D(lawn,uv+vec2(-.011,.014)).r;
  float castShadow=smoothstep(.01,.86,trim-behind);
  float dark=smoothstep(.0,.44,trim-cover);
  c*=1.-.18*castShadow-.17*dark;
  float sheen=1.+.051*directional;
  sheen+=((warp.x-.5)*.107+.068*(strand-.5)+.097*(fibre.b-.5))*visible;
  c*=sheen;
  c+=vec3(.061,.054,.021)*strand*visible;
  c=mix(mix(low,mid,.418),c,smoothstep(.245,.93,trim));
  // Project the soft foot of the retreating canopy onto the exposed pile.
  vec2 above=.5+.418*(at+vec2(.369,-.352)*ref.z);
  float contact=textureLod(coverMap,above,2.12).r;
  c*=1.-.269*smoothstep(.0,.263,contact)*trim;
  float ambient=bump((at-shadow.xy)*vec2(1.,1.23),22.)*shadow.w;
  vec2 slope=vec2(dFdx(relief),dFdy(relief))/max(vec2(.0001),fwidth(at));
  c*=1.+clamp(.171*slope.x-.225*slope.y,-.36,.212);
  c+=vec3(.042,.047,.018)*max(.0,directional);
  c*=1.-ambient*.37;
  c*=1.-.24*ends-.107*info.g;
  c*=.927+.073*smoothstep(-.022,.051,ref.z);
  if(lantern.x>.0001){
    float point=flicker(at);
    float design=texture2D(drawing,uv).a*smoothstep(.27,.86,trim);
    float sheen=smoothstep(-.17,.046,relief);
    vec3 dark=c*vec3(.487,.589,.717)+vec3(.023,.038,.121)*(.53+.47*sun);
    vec3 bright=c*vec3(.961,.896,.886)+.034*sheen;
    vec3 pile=mix(dark,bright,design);
    pile+=vec3(.968,.853,.243)*point*(.253-.176*design);
    pile+=c*point*.126;
    pile+=vec3(.089,.128,.302)*max(.0,slope.x-slope.y)*design;
    c=mix(c,pile,lantern.x);
  }
  gl_FragColor=vec4(c,1.);
}
`;var Xc=mt+hs+`
uniform sampler2D lawn,coverMap;
uniform vec3 mid,enamel,enamelShade;
void main(){
  vec3 n=normalize(nrm);
  float k=dot(n,key);
  float fres=pow(1.-clamp(n.z,0.,1.),2.6);
  float lip=smoothstep(-.126,-.081,p.z);
  float bend=smoothstep(-.689,-.312,p.z);
  float covered=1.-texture2D(lawn,p.xy*.483+.5).r;
  float glow=smoothstep(-.832,.631,k+.198*bend-.157*p.x);
  vec3 ivory=vec3(1.,.977,.871);
  vec3 c=mix(vec3(.92,.605,.349),ivory,.221+.769*glow);
  c=mix(c,enamel,.089);
  c=mix(c,vec3(.891,.538,.31),.57*(1.-bend));
  float steam=range(n,vec3(.07,-.86,.5),14.);
  float returnLight=range(n,vec3(.545,-.81,.393),17.);
  c+=vec3(.053,.066,.074)*steam+.095*returnLight;
  // Wrap the reflection of the two windows around the curved ends.
  float corner=range(n,vec3(-.738,-.481,.653),22.);
  float side=range(n,vec3(.846,-.36,.394),26.);
  c+=vec3(.074,.047,.036)*corner;
  c+=vec3(.054,.058,.069)*side;
  c+=vec3(.037,.041,.062)*fres;
  // A band of warm bounced light between the foot and the bowl.
  float base=exp(-sq((p.z+.59)*28.));
  c+=vec3(.033,.07,.082)*base;
  float overhang=exp(-max(0.,-p.z-.102)*11.9);
  c*=1.-vec3(.308,.439,.496)*overhang;
  c+=vec3(.07,.093,.087)*range(n,vec3(-.36,-.622,.71),27.);
  c+=vec3(.033,.051,.074)*range(n,vec3(.34,-.626,.704),18.);
  float trim=exp(-sq((p.z+.126)*79.));
  c*=1.-vec3(.191,.175,.161)*trim;
  float depth=smoothstep(.959,1.071,max(abs(p.x),abs(p.y)));
  vec3 honey=mix(enamelShade,enamel,smoothstep(-.861,.451,k+.128));
  float edge=smoothstep(-.102,-.019,p.z);
  honey=mix(honey,vec3(1.,.986,.928),.134*edge+.12*depth);
  honey=mix(honey,mid,.114*(1.-depth)*covered);
  honey*=1.-vec3(.217,.184,.196)*(1.-depth)*(.469+.528*covered);
  vec2 kRim=abs(p.xy)-.574;
  float rimDistance=length(max(vec2(.0),kRim))+min(max(kRim.x,kRim.y),.0)+.574;
  float under=1.-smoothstep(.947,1.014,rimDistance);
  float shadowLip=textureLod(coverMap,.5+.418*(p.xy+vec2(.369,-.352)*p.z),2.71).x;
  float shelter=clamp(.253*under+.594*shadowLip,.0,.716);
  honey=mix(honey,honey*vec3(.67,.471,.379)+mid*.229,shelter);
  float skim=exp(-sq((p.z+.003)*103.));
  float upper=range(n,vec3(-.28,.31,.923),26.);
  honey+=vec3(.23,.273,.284)*upper+.08*corner+.129*fres+.16*skim;
  honey+=vec3(.052,.079,.093)*exp(-sq((p.z+.081)*121.));
  honey=polish(honey,n,.86);
  float reflection=exp(-sq((p.z+.015)*178.))*(.32+.67*smoothstep(.22,.89,abs(p.x)));
  honey+=vec3(.242,.304,.32)*reflection;
  float band=soft(-.125,-.113,p.z)*fade(-.107,-.096,p.z);
  c+=vec3(.221,.164,.101)*band;
  honey=mix(honey,vec3(1.,.99,.958),.127*smoothstep(-.062,.077,p.z));
  c=mix(c,honey,lip);
  // Gloss is deliberately broken by the curvature of the wall.
  float pane=range(n,vec3(-.601,-.43,.712),78.)*exp(-sq((p.z+.278)*7.76));
  float pane2=range(n,vec3(.852,-.378,.37),66.)*exp(-sq((p.z+.247)*9.91));
  c=mix(c,vec3(1.,.997,.968),.747*pane+.656*pane2);
  float front=1.-smoothstep(-.8,-.676,p.y);
  float window=front*soft(-.446,-.255,p.z)*fade(-.219,-.161,p.z);
  float x=abs(p.x)+.257*sq((p.z+.216)*2.6)-.025*(p.z+.19);
  float gleam=fade(.022,.046,abs(x-.835))+.63*fade(.007,.021,abs(x-.907));
  c=mix(c,vec3(1.,1.,.978),gleam*window*.82);
  c+=vec3(.148,.147,.168)*front*exp(-sq((p.z+.231)*14.827))*smoothstep(.671,.948,abs(p.x));
  float aa=clamp(length(fwidth(ref.xz))*.451,.001,.012);
  if(lantern.x>.0001){
    float frontLit=exp(-sq((p.z+.384)*4.137))*front;
    float softbox=range(n,vec3(-.59,.7,.491),5.)+.5*fres;
    vec3 light=vec3(.261,.337,.639)*softbox;
    vec3 night=c*vec3(.663,.613,.789)+light*.538;
    night=mix(night,c*vec3(.984,.905,.767)+vec3(.091,.057,.041),frontLit);
    night+=vec3(.19,.141,.074)*max(0.,.631*band+gleam*window+.6*pane+.57*pane2);
    vec3 rim=c*vec3(.732,.654,.842)+light*.462;
    rim+=enamel*(.023+.316*reflection+.219*skim)+vec3(.154,.136,.146)*depth;
    night=mix(night,rim,lip);
    c=mix(c,night,lantern.x);
  }
  c+=.022*(noise(ref.xy*286.+ref.zz*377.)-.5);
  if(ref.y<-.755&&abs(ref.x)<.572&&p.z>-.623&&p.z<-.115){
    vec2 facePoint=vec2(p.x*1.042,(p.z+.338-.013*mood.w)*.811);
    c=paintFace(c,facePoint,aa);
    vec2 cheek=facePoint-look;
    cheek.x=abs(cheek.x);
    c=mix(c,vec3(1.,.388,.245),.483*circle(cheek-vec2(.35,-.068),vec2(.094,.056),.813));
  }
  gl_FragColor=vec4(c,1.);
}
`,Rc=rt+`
varying vec2 point,ndc;
uniform vec4 support,lantern;
uniform vec3 enamel;
void main(){
  // The toy rests directly on its soft, rounded base. Put the darkest
  // contact exactly at that seam and let it open when the toy springs up.
  float lift=support.w;
  vec2 q=mat2(cos(support.x),-sin(support.x),sin(support.x),cos(support.x))*point;
  q/=max(vec2(.01),support.yz);
  vec2 p=abs(q)-vec2(.432,.441);
  float d=length(max(p,.0))+min(max(p.x,p.y),.0)-.326;
  vec2 r=abs(q-vec2(.092,-.048)*(1.+lift))-.481;
  float farD=length(max(r,.0))+min(max(r.x,r.y),.0)-.388;
  float contact=exp2(-pow(max(0.,d-.018)/(.074+.356*lift),1.62));
  float wrap=exp2(-pow(max(0.,d)/(.157+.351*lift),1.92));
  float broad=exp2(-pow(max(0.,farD+.047)/(.223+.504*lift),2.));
  float bounce=exp2(-pow(max(0.,d)/(.317+.411*lift),2.));
  float nearness=1./(1.+21.*lift);
  float amount=(.399*contact*nearness+.192*wrap+.179*broad+.083*bounce)/(1.+2.92*lift);
  vec3 c=mix(vec3(.573,.397,.322),vec3(.364,.169,.082),contact*.85*nearness);
  c=mix(c,.408*enamel,.111*wrap);
  if(lantern.x>.0001){
    float aura=exp2(-pow(abs(d-.153)*4.9,2.))*.309;
    vec3 reflection=mix(vec3(.027,.028,.078),enamel,aura*(1.-contact));
    c=mix(c,reflection,lantern.x);
    amount+=.386*lantern.x*aura;
  }
  amount*=edgeLight(ndc);
  gl_FragColor=vec4(c,amount);
}
`;var Ai=new pe,ba=class{constructor(e){let o=new zt(9).ball([0,0,0],[.021,.015,.041],"#ffffff",null,{gloss:.628}).build();this.mesh=fe(e,o,vo(),192),this.mesh.setColorAt(0,Ai),this.mesh.instanceColor.setUsage(De),this.mesh.count=0,this.temp=new Pe}step(e,o){let s=this.mesh,i=this.temp,n=0;for(let a of e.clippings){let r=Sn(a,e.time);if(!r)continue;let{size:l,spin:c,compress:f}=r;i.position.set(...e.drifts(r.x,r.y,r.z)),i.rotation.set(a.angle+c*a.spin,a.twist-c*4.282,a.angle*.461+c*3.848),a.fluff?i.scale.set(1.463*l,1.165*l,1.196*l*f):i.scale.set(l/f,l,l*(1+a.twist*.224)*f),i.updateMatrix(),s.setMatrixAt(n,i.matrix);let d=o.mid,h=o.top,p=a.shade*.692+.178;a.fluff?Ai.setStyle(Lo(e.patch,a.blossom),gs):Ai.setRGB(d.x+(h.x-d.x)*p,d.y+(h.y-d.y)*p,d.z+(h.z-d.z)*p),Ai.multiplyScalar(1-.249*o.lantern.x),s.setColorAt(n++,Ai)}s.visible=n>0,s.count=n,n&&(s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0)}};var w3=`
varying vec3 gardenPos;
void main(){
  gl_FragColor=vec4(gardenPos.z/.55,.0,.0,1.);
}`,k3=`
varying float height;
void main(){
  vec3 pt=(instanceMatrix*vec4(position,1.)).xyz;
  height=pt.z;
  gl_Position=vec4(.836*(pt.xy+vec2(.369,-.352)*pt.z),.923-3.51*pt.z,1.);
}`,z3=`
varying float height;
void main(){
  gl_FragColor=vec4(height/.55,1.,.0,1.);
}`,ga=class{constructor(e,o,s,i,n){let a=n?256:192;this.target=new Pt(a,a,{minFilter:wo,magFilter:nt,generateMipmaps:!0}),this.scene=new ye,this.grass=e.geometry,this.shape=Fc(this.grass);let r=new ie(this.shape,new H({vertexShader:Ci,fragmentShader:w3,uniforms:{...i},defines:{DEPTH_PASS:1}})),l=new ao(o.geometry,new H({vertexShader:k3,fragmentShader:z3}),o.count);l.instanceMatrix=o.instanceMatrix,r.frustumCulled=l.frustumCulled=!1;let c=this.loose=new ao(s.geometry,l.material,s.count);c.instanceMatrix=s.instanceMatrix,c.frustumCulled=!1,this.scraps=s,this.scene.add(r,l,c),i.coverMap={value:this.target.texture}}draw(e,o){this.shape.instanceCount=this.grass.instanceCount,this.loose.visible=this.scraps.visible,this.loose.count=this.scraps.count;let s=e.getRenderTarget();e.setRenderTarget(this.target),e.render(this.scene,o),e.setRenderTarget(s)}};function Uc(t){let e=new jt,o=new $e(1,18,13);e.setIndex(o.index),e.setAttribute("position",o.attributes.position);let{root:s,blade:i,bud:n,daisy:a}=t.attributes,r=qn(s.array,i.array,a.array,n.array);for(let l of["root","blade","grove","bud","daisy","breeze"]){let{array:c,itemSize:f}=t.getAttribute(l),d=new Float32Array(f*r.length);r.forEach((h,p)=>d.set(c.subarray(h*f,(h+1)*f),p*f)),e.setAttribute(l,new Ue(d,f))}return e.setAttribute("pearl",new Ue(Float32Array.from(Vs,l=>l[2]),1)),e.instanceCount=Vs.length,e}var Gc=`
uniform vec3 mid,top;
uniform vec4 lantern;
varying vec3 face;
varying vec4 optics;
float sheen(vec3 n,vec3 l,float p){return pow(max(.0,dot(n,normalize(l))),p);}
void main(){
  vec3 n=normalize(face);
  float r=1.-clamp(n.z,.0,1.);
  vec3 water=mix(mid,top,.412+.299*optics.x);
  water=mix(water,vec3(.65,.942,1.),.332+.216*n.y);
  water=mix(water,vec3(.861,.995,1.),.63*r);
  float band=1.-smoothstep(.03,.131,abs(n.z-.321));
  float gleam=sheen(n,vec3(-.428,.583,.701),37.)*1.65;
  float scan=sheen(n,vec3(-.712,.147,.664),96.);
  float caustic=sheen(n,vec3(.325,-.669,.719),10.);
  float glint=gleam+1.136*scan+1.075*caustic+.493*band*smoothstep(.0,.74,n.y-n.x);
  vec3 night=water*vec3(.388,.613,.858)+vec3(.031,.138,.241)+optics.w*vec3(.363,.237,.163);
  water=mix(water,night,lantern.x);
  water*=1.-.294*band-.218*(1.-r)*(.51+.49*n.y);
  water=mix(water,vec3(1.,.996,.957),clamp(glint,.0,1.));
  gl_FragColor=vec4(water,min(1.,.416+.58*r+glint));
}
`;var M3,T3,qi="#44251a";function S3(){let t=new zt(24);t.ball([0,.067,.042],[.122,.155,.114],"#ffbd0b",null,{gloss:.29}),t.ball([0,.038,.043],[.124,.067,.117],qi),t.ball([0,.145,.042],[.108,.048,.098],qi),t.ball([0,-.083,.061],[.143,.132,.128],"#ffbd0a",null,{gloss:.39,detail:33});for(let e of[-1,1])t.ball([e*.059,.037,-.058],[.024,.042,.024],qi,[0,.23*e,.23*e],{detail:11}),t.ball([e*.111,-.128,-.019],[.028,.028,.048],qi,[.11,-.494*e,0],{detail:11}),t.ball([e*.052,-.193,.113],[.0147,.016,.0182],"#2d120d",null,{gloss:.89,detail:14}),t.ball([e*.052-.004,-.207,.121],.0046,"#fffffc",null,{emissive:.99,detail:8}),t.ball([e*.081,-.187,.085],[.022,.008,.012],"#ff7842",[0,-.16,e*.52],{detail:11}),t.tube([[e*.056,-.101,.171],[e*.061,-.122,.234],[e*.089,-.123,.239]],.0063,qi,{caps:!1,steps:8}),t.ball([e*.089,-.123,.239],.0169,"#522613",null,{gloss:.71,detail:13});return t.tube([[-.016,-.211,.088],[0,-.222,.071],[.016,-.211,.088]],.00491,"#2b1008",{steps:9}),t.build()}function C3(){let t=new zt(20),e=o=>{let s=Math.min(1,Math.abs(o.z)*1.54);return[.366+.466*s,.74+.207*s,.887+.107*s]};return t.ball([.079,.057,0],[.109,.065,.023],e,[0,-.226,.46],{gloss:.68}),t.ball([.133,-.042,.005],[.139,.081,.029],e,[0,-.143,-.27],{gloss:.74}),t.tube([[.089,-.099,.034],[.171,-.139,.053],[.199,-.103,.053]],.007,"#ffffff",{steps:11,emissive:1}),t.ball([.222,-.084,.053],[.018,.011,.005],"#faffff",[0,-.143,-.18],{emissive:.941,detail:11}),t.build(!1)}var Zs=class{constructor(e,o=vo()){this.root=new be,e.add(this.root),this.body=fe(this.root,M3??(M3=O("bee",S3)),o),this.wings=[-1,1].map(s=>{let i=fe(this.root,T3??(T3=O("wings",C3)),o);return i.position.set(.071*s,.046,.129),i.scale.x=s,i})}pose(e,o,s,i,n,a=0,r=0){this.root.position.set(e,o,s),this.root.rotation.set(r,a,i,"ZXY");for(let l=0;l<2;l++){let c=l?1:-1;this.wings[l].rotation.set(.096+n*.176,-c*(.551+.83*n),c*.532)}}};function A3(){let t=new zt(13);for(let e=0;e<6;e++){let o=e*V/6;t.ball([.058*Math.cos(o),.058*Math.sin(o),.012],[.056,.04,.033],"#fffef3",[.04,-.21,o,"ZXY"],{gloss:.706})}return t.ball([0,0,.034],[.042,.042,.039],"#ffbf05",null,{gloss:.858}),t.ball([.057,.021,-.052],[.081,.032,.022],"#93d036",[0,-.19,.366],{detail:9}),t.ball([-.064,-.036,-.059],[.074,.039,.021],"#6abb1a",[0,.34,.537],{detail:9}),t.tube([[0,0,-.127],[.013,0,-.081],[0,0,0]],.009,"#7fc131",{caps:!1,steps:6}),t.build()}var ya=class{constructor(e){this.mat=vo({defines:{IN_MEADOW:1},uniforms:{night:{value:0}}}),this.bee=new Zs(e,this.mat),this.daisy=fe(e,A3(),this.mat,jo.length),this.temp=new Pe,this.bee.root.scale.setScalar(.821),this.color=new pe}trim(e,o,s){return 1-ze(.025,.741,s[ns(e,o)*4]/255)}place(e,o,s,i,n,a,r,l,c){let f=this.temp;f.position.set(s,i,n),f.scale.setScalar(Math.max(a,1e-4)),f.rotation.set(r,l,c,"YXZ"),f.updateMatrix(),e.setMatrixAt(o,f.matrix)}step(e,o,s,i,n=0){this.mat.uniforms.night.value=s.lantern.x,n!==this.id&&(this.id=n,jo.forEach((r,l)=>{this.color.setStyle(Lo(n,l),gs),this.daisy.setColorAt(l,this.color)}),this.daisy.instanceColor.needsUpdate=!0),jo.forEach(([r,l,c,f,d],h)=>{let p=this.trim(r,l,e),m=Math.sin(o*1.571+3.7*r+l*5),x=i?Math.exp(-19*((r-i.x)**2+(l-i.y)**2)):0,u=e[ns(r,l)*4+1]/255,g=(1+.037*m-.132*x-.39*u)*ze(.01,.98,p);this.place(this.daisy,h,r+.017*m+.052*u,l+.01*Math.cos(o),(d+.033)*g,c*g*1.091,.41+.17*Math.cos(f*2)+u*.31,.243*m+.433*u,f+.09*m+u*.361)}),this.daisy.instanceMatrix.needsUpdate=!0;let a=i||{x:.502+.046*Math.cos(o*2.31),y:.411,z:.42+.031*Math.sin(o*3.26),yaw:-.476,flap:Math.sin(o*49),bank:.03,lean:.049};this.bee.pose(a.x,a.y,a.z,a.yaw,a.flap,a.bank,a.lean),s.shadow.set(a.x+.073,a.y-.053,a.z,Math.max(.2,1.25-a.z*1.12))}};var{sin:t1,cos:Zc,PI:q3,min:P3,max:wa}=Math,j3=`
varying vec3 nrm,basis;
varying float glow;
void main(){
  vec4 p=vec4(position,1.);
  vec3 n=normal;glow=1.;
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
    mat3 m=mat3(instanceMatrix);
    vec3 dims=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
    n=m*(normal/max(dims,vec3(.000001)));
  #endif
  #ifdef USE_INSTANCING_COLOR
    glow=instanceColor.r;
  #endif
  nrm=normalMatrix*n;
  basis=position;
  gl_Position=projectionMatrix*modelViewMatrix*p;
}`,I3=`
varying vec3 nrm,basis;
varying float glow;
uniform float loose;
uniform vec4 lantern;
void main(){
  vec3 n=normalize(nrm);
  float f=.529+.453*dot(n,vec3(-.623,.538,.568));
  float yarn=sin(14.*basis.x+4.*basis.y)*.043;
  vec3 low=mix(vec3(.496,.183,.038),vec3(.780,.213,.010),glow);
  vec3 high=mix(vec3(1.,.726,.175),vec3(1.,.978,.362),glow);
  vec3 color=mix(low,high,f+.069+yarn);
  float edge=smoothstep(.07,.48,abs(n.z));
  color=mix(vec3(.596,.243,.061),color,.56+.44*edge);
  float glint=pow(max(.0,dot(n,vec3(-.251,.352,.902))),9.);
  color+=vec3(1.,.87,.54)*(.378+.126*loose)*glint;
  color+=vec3(1.,.79,.32)*(.197*glow+.099*loose)*max(.0,n.z);
  color+=vec3(.051,.074,.131)*lantern.x;
  gl_FragColor=vec4(color,1.);
}`;function L3(){let t=new H({transparent:!0,depthWrite:!1,uniforms:{moment:{value:0}},vertexShader:`
      uniform float moment;
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
        float a=.72*moment-.324;
        v.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*p*vec2(.119,.151)*moment;
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      varying vec2 p;
      void main(){
        vec2 t=abs(p);
        float u=t.x+t.y+15.8*t.x*t.y;
        float sparkle=1.-smoothstep(.78,.966,u);
        float glow=exp(-4.74*dot(p,p));
        gl_FragColor=vec4(1.,.803+.197*sparkle,.108+.827*sparkle,
          .534*glow+sparkle*(1.-.534*glow));
      }`});return new ie(new ue(2,2),t)}var Uo=37,Bt=8;function F3(){let t=new We,e=[];for(let o=0;o<Uo;o++)for(let s=0;s<Bt;s++){let i=o*Bt+s,n=o*Bt+(s+1)%Bt;e.push(i,n,i+Bt,n,n+Bt,i+Bt)}t.setIndex(e);for(let o of["position","normal"])t.setAttribute(o,new ke(new Float32Array((Uo+1)*Bt*3),3).setUsage(De));return t}var ka=class{constructor(e,o){let s=i=>new H({vertexShader:j3,fragmentShader:I3,side:so,uniforms:{lantern:o.lantern,loose:{value:i}}});this.stitches=new ao(new $e(1,12,8),s(0),166),this.stitches.setColorAt(0,new pe),this.stitches.instanceMatrix.setUsage(De),this.stitches.instanceColor.setUsage(De),this.cord=new ie(F3(),s(1)),this.head=new ie(new $e(1,21,16),s(1)),this.star=L3();for(let i of[this.stitches,this.cord,this.head,this.star])i.frustumCulled=!1,i.visible=!1,e.add(i);this.color=new pe,this.point=new Pe,this.axis=new B,this.normal=new B,this.side=new B,this.up=new B(0,0,1),this.points=Array.from({length:Uo+1},()=>new B)}string(e,o,s){let i=Fn(e,o,s),{axis:n,side:a,normal:r,up:l,points:c,cord:f}=this;for(let h=0;h<=Uo;h++)c[h].fromArray(i(h/Uo));let d=f.geometry.attributes;for(let h=0;h<=Uo;h++){let p=h/Uo;n.subVectors(c[P3(Uo,h+1)],c[wa(0,h-1)]).normalize(),n.lengthSq()<.05&&n.set(0,.15,-.988),h===0&&(l.set(0,0,1),Math.abs(n.z)>.97&&l.set(1,0,0)),a.crossVectors(n,l).normalize(),l.crossVectors(a,n).normalize();let m=o.show*(.0113+62e-5*Zc(p*31*q3));for(let x=0;x<Bt;x++){let u=x*V/Bt+p*V;r.copy(a).multiplyScalar(Zc(u)).addScaledVector(l,t1(u));let g=h*Bt+x;d.normal.setXYZ(g,r.x,r.y,r.z),r.multiplyScalar(m).add(c[h]),d.position.setXYZ(g,r.x,r.y,r.z)}}d.position.needsUpdate=d.normal.needsUpdate=!0}step(e,o,s){let{stitches:i,point:n,cord:a,color:r,head:l,star:c}=this,f=s&&jn(e);if(i.visible=!!f,a.visible=!!f&&f.show>.025,c.visible=!!f&&f.flare>.002,l.visible=!!f&&f.show+f.flare>.003,!f)return;let d=0;for(let p=0;p<s.count;p++){let m=Ln(s,f,p);if(!m)break;let{x,y:u,a:g,length:b,width:w,height:z,glint:y}=m,v=x-.29*u-o.shine.x,k=o.shine.y*Math.exp(-v*v*9.1);n.position.set(x,u,z+.041*k+.009*e.joy),n.rotation.set(0,.227*t1(6.21*y),g),n.scale.set(wa(1e-4,b),wa(1e-4,w),wa(1e-4,w*.894)),n.updateMatrix(),i.setMatrixAt(d,n.matrix),r.setRGB(y,1,1),i.setColorAt(d,r),++d}i.count=d,i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0;let h=In(s,f);a.visible&&this.string(e,f,h),l.visible&&(l.position.set(h.x,h.y,.117+.018*f.show+.015*f.flare),l.scale.setScalar(.036*f.show*(1+.193*t1(f.t*62.74))+.037*f.flare),c.visible&&(c.position.copy(l.position),c.position.z+=.037,c.material.uniforms.moment.value=f.flare))}};var D3=[[-.679,.473],[-.264,.684],[.649,.101],[.535,-.539],[-.064,-.512],[-.724,-.244]],{sin:ty,cos:oy,exp:sy,PI:iy}=Math,Yc=D3.length;function _c(t,e){let o=new jt().copy(new ue(.287,.287));o.instanceCount=Yc;let s=new H({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
      uniform vec4 lantern,bugs[6];
      varying vec2 pos;
      varying float lit;
      void main(){
        vec4 f=bugs[gl_InstanceID];
        vec4 eye=modelViewMatrix*vec4(f.xyz,1.);
        eye.xy+=position.xy*(.67+.36*f.w);
        pos=uv*2.-1.;
        lit=f.w*lantern.x;
        gl_Position=projectionMatrix*eye;
      }
    `,fragmentShader:`
      varying vec2 pos;
      varying float lit;
      void main(){
        float r=length(pos);
        float core=1.-smoothstep(.054,.147,r);
        float ring=exp(-r*r*28.);
        float glow=exp(-r*r*4.7);
        vec3 c=mix(vec3(1.,.72,.129),vec3(1.,1.,.316),ring);
        c=mix(c,vec3(1.,1.,.861),core);
        float coverage=clamp(lit*(2.7*core+.743*ring+.52*glow),0.,1.);
        gl_FragColor=vec4(c,coverage);
      }
    `}),i=new ie(o,s);return i.frustumCulled=!1,i.renderOrder=2,i.visible=!1,t.add(i),i}var V3=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}]));function s1(t){return new B(...t.slice(1).match(/../g).map(e=>parseInt(e,16)/255))}var{Vector3:Go,Vector2:o1,Vector4:us}=oe,Ys=Fs.map(t=>t.map(s1)),za=class{constructor(e,o=!0,s=!1){if(this.assembly=this.assemble(e,o),!s)for(;!this.assembly.next().done;);}*assemble(e,o){this.renderer=e;let s=this.scene=new ye;this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,25),this.cam.position.z=5,this.table=new be,this.table.position.y=Co,this.table.rotation.x=-kn,s.add(this.table),this.body=new be,this.table.add(this.body),this.data=jl(),this.map=new Ri(this.data,se,se,w1),this.map.minFilter=this.map.magFilter=nt,this.map.needsUpdate=!0,this.patch=-1;let i=this.vars={badge:new us,pose:new o1,lantern:new us,bugs:new Float32Array(24),boundaries:new le(1.37,1.37,1.37,0),room:new o1(1.32,1.32),look:new o1,mood:new us(0,0,0,0),hand:new us(0,0,0,0),support:new us(0,1,1,0),shadow:new us(0,0,0,0),wind:new us(0,0,0,0),shine:new Go,enamel:new Go,enamelShade:new Go,low:new Go,mid:new Go,top:new Go,shortBase:new Go,shortTip:new Go};this.uniforms=V3({...i,lawn:this.map,drawing:null,atlas:null,regrowth:0,joy:0,tap:0,clock:0,motif:1});let n=this.mesh=(a,r,l,c={})=>{let f=new ie(r,new H({uniforms:this.uniforms,vertexShader:fs,fragmentShader:l,...c}));return f.frustumCulled=!1,a.add(f),f};this.floor=n(this.table,new ue(6,9),Rc,{vertexShader:Si,depthWrite:!1,transparent:!0}),this.floor.position.z=zn,yield,this.base=n(this.body,O("bowl",jc),Xc),yield,this.turf=n(this.body,O("pile",Ic),Bc,{vertexShader:Vc}),yield,this.green=n(this.body,O("blades",()=>$r(o)),Dc,{vertexShader:Ci}),yield,this.standing=new xa(this.green.geometry),this.meadow=new ya(this.body),this.cuttings=new ba(this.body),this.canopy=new ga(this.green,this.meadow.daisy,this.cuttings.mesh,this.uniforms,o),this.dew=n(this.body,Uc(this.green.geometry),Gc,{vertexShader:Ci,defines:{DEWDROP:1},transparent:!0,depthWrite:!1}),yield,this.fireflies=_c(this.body,this.uniforms),yield,this.trim=new ka(this.body,this.uniforms),yield,this.switch(this.first??0,this.firstPatch??0)}switch(e,o=e){this.id=e,this.tallId=o,this.patch=o;let s=Io[o];["low","mid","top","shortBase","shortTip"].forEach((n,a)=>this.vars[n].copy(s1(s[a]))),this.vars.enamel.copy(Ys[e][0]),this.vars.enamelShade.copy(Ys[e][1]);let i=Xn(o);if(!i.texture){let n=i.texture=new ws(i.image);n.userData=i.userData,n.minFilter=wo,n.magFilter=nt}this.uniforms.drawing.value=i.texture,this.uniforms.atlas.value=o>=6&&o<12?this.atlas??(this.atlas=new ws(jr())):this.uniforms.drawing.value,this.vars.badge.set(0,0,0,0)}draw(e){e&&this.update(e),this.meadow.step(this.data,this.uniforms.clock.value,this.vars,e?.bee,this.tallId),this.canopy.draw(this.renderer,this.cam),this.renderer.render(this.scene,this.cam)}update(e){let o=this.vars,s=this.uniforms,i=e.patch??e.id;this.patch!==i&&this.switch(e.id,i);let n=e.next+6*(e.nextStyle||0);this.warming!==n&&Number.isInteger(n)&&(this.warming=n,Bs(n));let a=Un(e);if(a){let{x:f,y:d,scale:h,angle:p,frame:m}=a;o.badge.set(f,-d,Math.cos(p)*.5/h,Math.sin(p)*.5/h),o.pose.set(.5+m%4,1.5-(m>>2))}o.lantern.set(e.roomTone||0,e.finger.z,e.joy,0),this.fireflies.visible=o.lantern.x>.001,this.fireflies.visible&&(e.lights.cold&&e.lights.step(e,0),o.bugs.set(e.lights.data));let r=Tn(e);o.enamel.copy(Ys[e.id][0]),o.enamelShade.copy(Ys[e.id][1]),r&&(o.enamel.lerp(Ys[e.next][0],r),o.enamelShade.lerp(Ys[e.next][1],r));let l=Mn(e);l!==this.tallId&&(this.tallId=l,["low","mid","top"].forEach((f,d)=>o[f].copy(s1(Io[l][d])))),(this.rev!==e.revision||e.data!==this.ref)&&(this.data.set(e.data),this.map.needsUpdate=!0,this.standing.update(this.data),this.rev=e.revision,this.ref=e.data),s.clock.value=e.reduced?0:e.time,s.joy.value=e.joy,this.body.position.z=e.z,this.body.scale.set(e.sx,e.sy,e.sz),this.body.rotation.z=e.turn.x-.115*(e.carry||0),o.room.set(Math.min(1.32,e.room?.side??1.32),Math.min(1.32,e.room?.sky??1.32)),at(o.boundaries,e.room),o.support.set(this.body.rotation.z,e.sx,e.sy,e.lift),o.hand.set(e.finger.x,e.finger.y,e.finger.z,0),o.wind.set(e.gust,3.11*e.time,0,0),o.look.set(e.lookX.x,e.lookY.x),o.mood.fromArray(e.mood);let c=e.time-e.filled;o.shine.set(-1.486+c*3.24,e.phase==="show"&&!e.reduced?1:0,0),this.trim.step(e,o,s.drawing.value.userData.seam),this.cuttings.step(e,o)}};function Qc(t){let e=[],o=[];function s(n,a,r=0,l=0){e.push(a[0],a[1],n),o.push(r,l)}for(let[n,a]of dt.entries())for(let r=0;r<a.length;r++)s(n,zo[n]),s(n,a[r]),s(n,a[(r+1)%a.length]);for(let[n,a,r,l]of t){let c=dt.findIndex(h=>As(n,a,h));if(c<0)continue;let f=Math.cos(l),d=Math.sin(l);for(let[h,p]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])s(c+16,[n+.009+.076*r*(h*f-p*d),a-.013+.063*r*(h*d+p*f)],h,p)}let i=new We;return i.setAttribute("position",new no(e,3)),i.setAttribute("spot",new no(o,2)),i}var Ma=class{constructor(){let e=_?320:512;this.target=new Pt(e,e,{minFilter:wo,magFilter:nt,generateMipmaps:!0,depthBuffer:!1}),this.map=this.target.texture,this.mask={value:-1},this.scene=new ye,this.material=new H({uniforms:{holes:this.mask},side:so,depthTest:!1,depthWrite:!1,vertexShader:`
        uniform int holes;
        attribute vec2 spot;
        varying vec3 shadow;
        void main(){
          int id=int(position.z);
          shadow=vec3(spot,step(15.,position.z));
          vec2 p=position.xy*vec2(.98,-.98);
          if((holes & (1 << (id & 15)))!=0)p=vec2(-2.);
          gl_Position=vec4(p,0.,1.);
        }`,fragmentShader:`
        varying vec3 shadow;
        void main(){
          float r=length(shadow.xy);
          if(r>1.)discard;
          float warmth=shadow.z*(1.-smoothstep(.067,1.,r));
          gl_FragColor=vec4(1.,1.-warmth,1.,1.);
        }`})}layout(e){this.plane?(this.plane.geometry.dispose(),this.plane.geometry=Qc(e)):(this.plane=new ie(Qc(e),this.material),this.plane.frustumCulled=!1,this.scene.add(this.plane)),this.mask.value=-1}update(e,o,s){if(e===this.mask.value)return;this.mask.value=e;let i=o.getRenderTarget();o.setRenderTarget(this.target),o.render(this.scene,s),o.setRenderTarget(i)}};var B3=(t,e=1)=>t.map(o=>o*e);function Sa(){let t=[],e=[],o=[],s=[];function i(f,d,h,p){return t.push(f[0],f[1],f[2]),e.push(f[3],f[4],f[5]),o.push(d,h,p),o.length/3-1}function n(f,d,h,p){s.push(f,d,h,f,h,p)}function a(f,d,h,p,m=!1,x=0){let u=d.length,[g,b]=f,w=i(p(g,b),g,b,x);for(let z=1;z<=h;z++){let y=z/h;for(let v=0;v<u;v++){let[k,M]=d[v],C=g+(k-g)*y,T=b+(M-b)*y,A=i(p(C,T),C,T,x),q=v===u-1?A-u+1:A+1;z===1?m?s.push(w,q,A):s.push(w,A,q):m?n(q-u,q,A,A-u):n(A-u,A,q,q-u)}}}function r(f,d){for(let h=0;h<f.length;h++){let[p,m]=f[h],[x,u]=f[(h+1)%f.length],[g,b,w,z]=[d(x,u,0),d(p,m,0),d(p,m,1),d(x,u,1)],v=new B(b[0]-g[0],b[1]-g[1],b[2]-g[2]).cross(new B(w[0]-b[0],w[1]-b[1],w[2]-b[2])).normalize(),k=(M,C,T,A)=>i([M[0],M[1],M[2],v.x,v.y,v.z],C,T,A);n(k(g,x,u,1),k(b,p,m,1),k(w,p,m,2),k(z,x,u,2))}}function l(){let f=new We;for(let[d,h]of[["position",t],["normal",e],["st",o]])f.setAttribute(d,new no(h,3));return f.setIndex(s),f}function c(f,d,h,p,m,x,u){for(let g of[f,d,h])s.push(i([...g,...p],m,x,u))}return{sheet:a,lip:r,tri:c,end:l}}function Ta(t){return t[2]*=-1,t[5]*=-1,t}function Oc(t,e){let o=dt[t],s=zo[t],i=Sa();return i.sheet(s,o,e?24:14,(n,a)=>Ze(n,a)),i.lip(o,(n,a,r)=>Ze(n,a,Ho*r)),i.sheet(s,o,e?9:6,(n,a)=>{let r=Ze(n,a,Ho-.001);return[...r.slice(0,3),...B3(r.slice(3),-1)]},!0,3),i.end()}function Ec(t){let e=Sa(),o=Jo(void 0,void 0,void 0,void 0,t?.024:.039);return e.sheet([0,0],o,t?36:24,(s,i)=>Ze(s,i,Ho-1e-4)),e.sheet([0,0],o,t?33:21,(s,i)=>Ta(Ze(s,i,Ho)),!0),e.lip(o,(s,i,n)=>n?Ta(Ze(s,i,Ho)):Ze(s,i,Ho)),e.end()}function Nc(){let t=Sa(),e=.157,o=.438,s=.154,i=Jo(e,o,s,s,_?.027:.016),n=(a,r)=>{let[l,c,f]=ni(a,r,e,o,s,s),d=Math.max(0,1.570796-l/.027),h=Math.sin(d);return[a-.027*(d-h)*c,r-.027*(d-h)*f,.023+.027*Math.cos(d),c*h,f*h,Math.cos(d)]};return t.sheet([0,0],i,_?27:48,n),t.sheet([0,0],i,_?27:48,(a,r)=>Ta(n(a,r)),!0),t.lip(i,(a,r,l)=>l?Ta(n(a,r)):n(a,r)),t.end()}function Wc(t){let e=Sa(),o=new B,s=new B;for(let[i,n,a,r]of t){let l=Math.abs(i*32+n*10),c=u=>.5+.5*Math.sin(u*106.13+l*69.017),f=[],d=5+Math.floor(3*c(54)),h=.037*a;for(let u=0;u<d;u++){let g=(u+c(u+1)*.329)*Math.PI*2/d,b=Math.cos(g)*(.034+.017*c(u+52))*a,w=Math.sin(g)*(.023+.009*c(u+26))*a;f.push([b*Math.cos(r)-w*Math.sin(r),b*Math.sin(r)+w*Math.cos(r),.8+.2*c(u+31)])}let p=Math.max(0,.62-(n-.408*i-.176*i*i-.478)**2*727)*.014,m=(u,g,b)=>{let[w,z,y]=f[u],v=i+w*g,k=n+z*g,[M,C,T,A,q,D]=Ze(v,k),G=(y*b+.197*w/a)*h+p;return[M+A*G,C+q*G,T+D*G]},x=(u,g,b,w)=>{o.fromArray(g).sub(s.fromArray(u));let z=o.cross(s.fromArray(b).sub(new B().fromArray(u))).normalize().toArray();e.tri(u,g,b,z,i,n,w)};for(let u=0;u<d;u++){let g=(u+1)%d,b=m(u,1,-.37),w=m(g,1,-.37),z=m(u,.99,.781),y=m(g,.99,.781),v=m(u,.74,1.01),k=m(g,.74,1.01),M=m(0,0,.982),C=.24+.27*c(u+5);x(b,w,y,C),x(b,y,z,C),x(z,y,k,.74),x(z,k,v,.74),x(M,v,k,.93)}}return e.end()}var Hc=`
attribute vec3 st;
uniform vec3 dent;
varying float occ;
varying vec3 nrm,p,eye,ref;
varying vec2 stp;
void main(){
  ref=st;p=position;
  #ifdef SOFT_CENTRE
    vec2 d=st.xy-dent.xy;
    float dip=dent.z*exp(-35.*dot(d,d))*step(.0,p.z);
    p.z-=.074*dip;
    nrm=normalMatrix*normalize(normal+vec3(-4.9*d*dip,0.));
  #else
    nrm=normalMatrix*normal;
  #endif
  eye=(modelViewMatrix*vec4(p,1.)).xyz;
  stp=uv;
  occ=0.;
  gl_Position=projectionMatrix*vec4(eye,1.);
}
`,Ca=`#define CONFECTION
`+mt+hs+`
uniform sampler2D field,noiseMap,label;
uniform vec3 sugar,honey,cream,fleck;
uniform vec4 effect;
uniform float flying,coatLevel;
vec4 mapN(vec2 p){
  return texture2D(noiseMap,p*.001953125);
}
float chocolate(vec2 p,float lod){
  return textureLod(field,.5+p*vec2(.49,-.49),lod).r;
}
vec3 warm(vec3 color,vec3 n){
  float rim=pow(1.-clamp(n.z,.0,1.),4.);
  float bounce=range(n,vec3(.634,-.81,.538),4.);
  vec3 blue=vec3(.391,.547,1.);
  float sky=range(n,vec3(-.62,.634,.286),4.);
  return mix(color,color*vec3(.868,.829,.917)+blue*(.266*sky+.197*rim)+honey*(.241*bounce+.029*lantern.y),lantern.x);
}
vec3 bump(vec3 N,vec3 v,float h){
  vec3 dx=dFdx(v),dy=dFdy(v);
  vec3 x=cross(dy,N),y=cross(N,dx);
  float d=dot(dx,x);
  vec3 off=(x*dFdx(h)+y*dFdy(h))/(max(abs(d),.0000000001));
  return normalize(N-sign(d)*off/max(1.,1.05*length(off)));
}
float syrup(vec2 p){
  float z=p.y-.408*p.x-.176*p.x*p.x;
  float w=.0284+.005*sin(13.*p.x+3.1)+.002*cos(33.*p.x);
  float l=.0;
  if(effect.x<.5)return .0;
  if(effect.x<1.5){
    float d=abs(z-.478-.014*sin(p.y*8.));
    float e=abs(z-.653+.016*sin(p.x*6.));
    float f=abs(z-.849-.017*cos(p.x*5.3));
    l=min(d/(.92*w),min(e/(1.22*w),f/(.718*w)));
  }else if(effect.x<2.5){
    float d=abs(z+.638-.008*sin(p.y*8.));
    float e=abs(z+.795+.004*sin(p.x*16.));
    l=min(d/(.88*w),e/(1.12*w));
  }else if(effect.x<3.5){
    z=p.y+.322*p.x-.169*p.x*p.x;
    float d=abs(z-.671-.016*sin(p.y*8.));
    float e=abs(z-.815+.011*sin(p.x*12.));
    l=min(d/(1.224*w),e/(.869*w));
  }
  if(effect.x==4.){
    // The dipped edge leaves little round drips along the shoulders.
    float q=p.y-.592+.062*sin(5.3*p.x+2.36)+.089*cos(13.8*p.x+.067);
    q+=.033*cos(29.*p.x)+.224*exp(-pow(abs((p.x+.34)*10.4),2.));
    return soft(-.003,.023,q)*(.761+.206*fade(.011,.067,q));
  }
  if(effect.x==5.){
    float q=p.y+.273*p.x-.039*sin(6.27*p.x);
    l=min(abs(q-.6)/(1.071*w),min(abs(q-.725)/(.57*w),abs(q+.682)/(.916*w)));
  }
  if(effect.x==6.){
    float q=p.y+.46*p.x-.522+.041*cos(3.7*p.x);
    l=abs(q+.124)/(.779*w);
    if(q>-.004)return soft(-.004,.024,q)*(.747+.237*fade(.0,.047,q));
  }
  if(effect.x==7.){
    float q=p.y-.217*p.x-.27;
    float s=abs(fract(4.1*p.x+4.3*p.y)-.5);
    float r=abs(fract(4.2*p.y-3.827*p.x)-.5);
    l=max(min(r,s)/(.068+.02*sin(16.*p.x)),1.-q*12.);
  }
  if(effect.x==8.){
    float q=p.y-.111*cos(p.x*4.8+.7)-.162*p.x;
    l=min(abs(q-.548)/(.654*w),abs(q-.695)/(1.474*w));
  }
  if(effect.x==9.){
    float q=p.y+.629-.11*sin(p.x*5.3)-.147*p.x;
    if(q<.022)return fade(-.008,.021,q)*(.716+.213*fade(.0,.066,-q));
    l=abs(q-.103)/(.65*w);
  }
  if(effect.x==10.){
    float q=length((p-vec2(-.158,1.497))*vec2(.879,1.));
    l=min(abs(q-.921)/(1.147*w),min(abs(q-.779)/(.61*w),abs(q-.698)/(.47*w)));
  }
  if(effect.x==11.){
    float q=p.y+.4*p.x+.108*sin(4.94*p.x);
    l=min(abs(q-.613)/(.57*w),abs(q-.801)/(1.06*w));
  }
  return sqrt(max(.0,1.-l*l));
}
vec3 toy(vec3 base,vec2 q){
  q+=vec2(-.009,.043);
  q/=.828*effect.y;
  float a=max(.003,.608*length(fwidth(q)));
  float l=dot(base,vec3(.269,.644,.087));
  float lift=fade(.212,.564,l);
  float glow=exp(-4.31*q.x*q.x-9.2*q.y*q.y);
  base+=vec3(.246,.153,.098)*lift*glow;
  vec2 flush=(abs(q-vec2(0.,-.069))-vec2(.322,.0))*vec2(6.67,11.3);
  base=mix(base,vec3(1.,.356,.291),.57*exp(-dot(flush,flush)));
  return paintFace(base,q,min(.017,a));
}
`,Jc=Ca+`
void main(){
  vec2 uv=ref.xy;
  vec3 baseN=normalize(nrm);
  vec4 s=mapN(uv*32.),g=mapN(uv*263.);
  vec4 m=mapN(uv*8.61);
  float grit=g.z-.5;
  float coat=syrup(uv);
  float rise=.019*coat+.00047*(s.y-.5)+.0031*(m.y-.5)+.000123*(g.r-.5);
  float coverage=soft(.028,.42,coat);
  float top=1.-step(.99,ref.z);
  float collar=1.-chocolate(uv,2.95);
  float border=collar*(1.-flying)*top;
  rise-=.005*sq(clamp(2.*border,.0,1.));
  vec3 n=mix(baseN,bump(baseN,eye,rise),.96*top);
  n=normalize(n+.009*(g.xyz-.5));
  float a=clamp(n.z,.0,1.);
  float mid=clamp(.263+.576*dot(n,normalize(vec3(-.73,.642,.638)))+.209*eye.y-.083*eye.x,.0,1.);
  float milk=.089+.469*mid+.417*soft(.294,1.123,mid);
  vec3 color=mix(dark,tint,soft(.019,.802,milk));
  color=mix(color,lit,.804*soft(.51,1.07,milk));
  if(effect.x==11.){
    float shimmer=uv.x+.426*uv.y+.28*sin(4.21*uv.y);
    color=mix(color,vec3(.381,.881,1.),.597*exp(-9.*sq(shimmer+.46)));
    color=mix(color,vec3(.916,.23,.659),.67*soft(.031,.798,shimmer));
    color+=.477*soft(.789,.893,g.w)*soft(.45,.815,s.z);
  }
  float fiber=.013*grit+.019*(s.x-.5)+.012*(m.x-.5)+.013*(m.z-.5);
  float wall=1.-top;
  if(ref.z>.99){
    float bright=.812+.153*mid+.268*(s.w-.5)+.349*grit;
    float edge=fade(1.,1.325,ref.z);
    float inner=soft(1.8,2.,ref.z);
    color=mix(tint*.81,lit*.823,mid)*bright+edge*.048+inner*.029;
    if(ref.z>2.5)color=mix(tint*.711,tint+.053,mid)*(.98+.132*grit);
  }
  // The piping is round, with a little diffuse cast on the chocolate.
  float shadow=syrup(uv+vec2(-.009,.017));
  color*=1.-.272*shadow;
  vec3 poured=mix(sugar*vec3(.612,.471,.384),sugar*1.073,.24+.76*mid);
  color=mix(color,poured,coverage);
  color+=fiber+wall*(.134*grit);
  vec2 pair=texture2D(field,.5+uv*vec2(.49,-.49)).rg;
  float bits=clamp(pair.r-pair.g,0.,1.);
  color*=1.-.167*border;
  color*=1.-.53*bits*top;
  float rim=pow(1.-a,2.73);
  float roll=effect.w;
  vec3 R=normalize(n+vec3(.189*eye.xy,0.));
  if(roll==1.)R=n;
  float gleam=range(R,vec3(-.457,.562,.742),23.);
  float mirror=panel(R,vec3(-.416,.41,.817),vec2(.209,.061),.938,.047,.047);
  float blade=panel(R,vec3(-.686,.211,.699),vec2(.279,.042),1.482,.041,.043);
  float softBox=panel(n,vec3(-.448,.622,.661),vec2(.278,.117),.422,.097,.092);
  float thin=panel(n,vec3(-.876,.277,.293),vec2(.327,.072),1.37,.067,.069);
  float windowlight=panel(n,vec3(.767,.372,.477),vec2(.26,.069),1.533,.067,.048);
  float wide=range(n,vec3(-.413,.51,.772),15.);
  float shiny=(.169*wide+.253*softBox+.143*thin+.116*windowlight+.077*range(n,vec3(.345,.846,.445),32.));
  float bounce=range(n,vec3(.622,-.712,.258),5.);
  shiny+=.247*rim+.073*bounce+.016*(a-.315);
  if(roll!=2.)shiny+=.103*gleam+.176*mirror+.249*blade;
  shiny+=.08*range(n,vec3(-.438,.916,.552),18.);
  shiny+=.293*range(n,vec3(-.532,.683,.651),152.)*coverage;
  shiny*=mix(effect.z,.795,coverage);
  color+=vec3(1.,.944,.94)*shiny*(1.-.936*wall);
  color+=vec3(1.,.675,.534)*.117*(1.-wall)*range(n,vec3(.16,-.766,.369),6.);
  if(flying<.5&&top>.5&&coatLevel<.5)color=toy(color,uv);
  vec3 shell=warm(color,n);
  if(lantern.x>.001){
    float turn=exp(-sq((eye.y+.481)*3.626));
    float shine=pow(max(.0,n.z),3.)*(1.-wall);
    shell+=lantern.x*vec3(1.,.646,.313)*(.096*turn*shine+.128*border*shine);
    shell+=lantern.x*vec3(.071,.082,.139)*(softBox+.419*thin+.246*windowlight);
  }
  gl_FragColor=vec4(shell,1.);
}
`,Kc=Ca+`
uniform vec3 dent;
uniform sampler2D inlay;
void main(){
  vec2 uv=ref.xy;
  vec2 coord=uv+p.z*vec2(.314,1.041)*step(.983,ref.z);
  vec4 s=mapN(coord*21.),g=mapN(coord*243.);
  vec4 m=mapN(coord*88.);
  vec2 veins=coord+(s.xy-.5)*.015+(m.zw-.5)*.007;
  veins.x+=.013*sin(uv.x*26.+uv.y*14.);
  veins.y+=.008*sin(uv.y*35.-uv.x*15.);
  vec4 bits=texture2D(inlay,.5+.5*veins);
  float pits=soft(.781,.926,g.g);
  float rise=.00228*(s.x-.5)+.00084*(m.z-.5)-.000476*pits+.00021*(g.z-.5);
  rise+=.0022*bits.a;
  vec3 n=bump(normalize(nrm),eye,rise);
  float diffuse=clamp(.297+.487*dot(n,normalize(vec3(-.511,.572,.675)))+.198*eye.y-.087*eye.x,.0,1.);
  float litSide=soft(.036,.932,diffuse);
  vec3 color=mix(honey,cream,.1+.9*litSide);
  vec3 blend=bits.rgb*(.679+.351*litSide);
  color=mix(color,blend,mix(bits.a,smoothstep(.054,.936,bits.a),.488));
  float glaze=chocolate(uv+vec2(-.043,.054),4.1);
  float near=chocolate(uv+vec2(-.011,.013),3.1);
  float ambient=chocolate(uv,5.7);
  float occlude=(.273*glaze+.212*near+.131*ambient)*(1.-step(.98,ref.z));
  color*=(.835+.16*litSide);
  color=mix(color,mix(honey,tint,.294)*.659,occlude);
  color+=.029*(g.x-.5)+.019*(s.y-.5)-pits*.069+.033*(m.x-.5);
  // Deeper undercut along the edge of the broken chocolate.
  color*=1.-.25*chocolate(uv+vec2(-.004,.006),1.79)*(1.-step(.98,ref.z));
  vec2 spread=uv*vec2(.9,.598);
  float silk=soft(.4,.74,length(spread));
  color=mix(color,cream,.115*(1.-silk)*(1.-bits.a));
  color+=vec3(.087,.058,.041)*silk*(1.-occlude);
  vec3 R=normalize(n+vec3(.137*eye.xy,0.));
  float glint=panel(R,vec3(-.501,.531,.694),vec2(.204,.046),.963,.123,.045);
  color+=vec3(1.,.981,.934)*(.252*glint+.126*range(R,vec3(-.71,.193,.677),48.));
  vec2 cell=coord*vec2(103.,84.);
  float seed=noise(floor(cell));
  float bean=circle((fract(cell)-.5)*vec2(1.28,.87),vec2(.321),.419)*step(.986,seed);
  color*=1.-.219*bean;
  color+=range(n,vec3(-.433,.599,.689),15.)*.048;
  color+=vec3(1.,.964,.889)*(.187*pow(1.-max(.0,n.z),3.)+.13*range(n,vec3(-.452,.634,.655),12.));
  // The uncovered ice cream catches a warm bounce under the milk.
  // Keep the face in front, with the same dark glossy eyes by night.
  vec3 filling=warm(color,n);
  float lamp=(1.-occlude)*(.929-.423*silk);
  filling=mix(filling,color*vec3(1.018,.937,.866)+vec3(.083,.041,.0),lamp*lantern.x);
  // At the base, wrap a narrow contact shadow around the wood.
  // Measure it on the solid so it stays put as the bar turns.
  if(p.y<-.703){
    vec2 gap=max(abs(p.xz+vec2(.0,.033))-vec2(.156,.05),.0);
    float base=dot(gap,gap)+sq(p.y+.798);
    filling*=1.-vec3(.177,.226,.277)*exp(-134.*base)-.197*exp(-1406.*base);
  }
  if(ref.z<.97&&p.z>0.){
    vec2 touch=uv-dent.xy;
    float pressure=exp(-29.*dot(touch,touch))*dent.z;
    float curve=dot(touch,vec2(-.778,.613));
    filling*=1.-vec3(.097,.126,.163)*pressure*(1.+7.1*curve);
    filling+=vec3(1.,.948,.856)*.179*pressure*fade(.016,.069,abs(curve+.086));
    // The expression sits in the milk and bends with the fingertip.
    filling=toy(filling,uv+touch*.158*pressure);
  }
  gl_FragColor=vec4(filling,1.);
}
`,$c=Ca+`
void main(){
  vec2 uv=ref.xy;
  vec4 wave=mapN(uv*vec2(38.,6.));
  float bend=(wave.x-.5)*.002676+.00094*sin(23.*uv.y);
  vec2 xy=vec2(uv.x+bend,uv.y);
  float grain=mapN(xy*vec2(224.,3.)).g;
  float fibre=mapN(xy*vec2(78.,4.)).x;
  float stipe=mapN(xy*vec2(593.,6.)).y;
  float knots=mapN(uv*93.).r;
  float ink=0.,engrave=0.;
  vec2 logo=vec2(.5-(uv.y+.15)/.297,.5-uv.x*sign(p.z)/.149);
  if(all(lessThan(abs(logo-.5),vec2(.498)))){
    ink=texture2D(label,logo).r;
    engrave=texture2D(label,logo+vec2(-.004,-.02)).r;
  }
  float z=.0004*(grain-.5)-.0035*ink;
  vec3 n=bump(normalize(nrm),eye,z);
  float l=.171+.71*dot(n,normalize(vec3(-.61,.53,.749)));
  float t=.368*grain+.209*stipe+.106*knots+.297*fibre+.044*wave.z;
  vec3 col=mix(vec3(.817,.505,.291),vec3(1.,.865,.665),t);
  col*=.755+.238*l+.042*max(.0,n.z);
  float tip=max(.0,.144-uv.y);
  float contact=exp(-tip*9.62);
  float shelter=exp(-max(.0,.091-uv.y+.046*uv.x)*14.);
  col*=1.-vec3(.415,.472,.543)*contact-vec3(.091,.139,.133)*shelter;
  col+=vec3(.04,.021,.011)*shelter;
  col=mix(col,col*vec3(.705,.484,.394),ink)+.128*max(.0,engrave-ink);
  gl_FragColor=vec4(warm(col,n),1.);
}
`,e0=`
varying vec2 plane,ndc;
void main(){
  plane=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  ndc=gl_Position.xy;
}`,t0=rt+`
varying vec2 plane,ndc;
uniform float heightLift,night;
uniform vec3 tint;
float box(vec2 p,vec2 e,float r){
  vec2 q=abs(p)-e+r;
  return length(max(q,.0))+min(.0,max(q.x,q.y))-r;
}
void main(){
  vec2 p=plane;
  float r=p.y>.0?.694:.283;
  float h=heightLift;
  float d=box(p-vec2(.027,-.036),vec2(.675,.786),r);
  float d2=box(p-vec2(.078,-.071)-h*vec2(.14,-.11),vec2(.691,.778),r);
  float stick=box(p-vec2(.059,-1.034),vec2(.116,.312),.111);
  float a=.469*exp(-pow(max(.0,d)/(.066+.321*h),1.367))+
       .223*exp(-pow(max(.0,d2)/(.132+.332*h),1.832))+
       .126*exp(-pow(max(.0,d2)/(.242+.497*h),1.846))+
       .212*exp(-pow(max(.0,stick)/(.078+.231*h),2.));
  vec3 c=mix(vec3(.252,.116,.053)+.125*tint,vec3(.018,.024,.076)+.058*tint,night);
  gl_FragColor=vec4(c,min(.789,a)*edgeLight(ndc)*exp(-2.186*h));
}
`,o0=Ca+`
void main(){
  vec3 n=normalize(nrm);
  vec4 grit=mapN(p.xy*171.+ref.xy*21.);
  float m=.48+.46*dot(n,normalize(vec3(-.514,.681,.793)));
  float v=.87*ref.z+.16*noise(ref.xy)-.078;
  vec3 shell=mix(fleck*vec3(.614,.42,.232),fleck,v);
  if(effect.x==4.&&fleck.r>.84){
    float q=fract(ref.x*35.+ref.y*17.);
    vec3 candy=q<.34?vec3(.1,.817,.836):q<.68?vec3(1.,.178,.392):vec3(.981,.668,.07);
    shell=candy*(.663+.431*v);
  }
  vec3 col=shell*(.71+.445*m)+.067*range(n,vec3(-.35,.477,.757),21.)+.149*(grit.g-.5);
  gl_FragColor=vec4(warm(col,n),1.);
}`;var{Vector2:X3,Vector3:Jt,Vector4:Aa}=oe,R3=ai.map(t=>t.map(e=>new Jt(...e.slice(1).match(/../g).map(o=>parseInt(o,16)/255)))),U3=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}])),Pi=(t,e,o,s,i={})=>{let n=new ie(e,new H({vertexShader:Hc,fragmentShader:s,uniforms:o,...i}));return t.add(n),n.frustumCulled=!1,n};function G3(){let t=document.createElement("canvas");t.width=256,t.height=128;let e=t.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,128),e.scale(.513,.513),e.translate(5,8),e.fillStyle="#fff";for(let s of document.querySelectorAll(".logo svg path"))e.fill(new Path2D(s.getAttribute("d")),"evenodd");let o=new ws(t);return o.flipY=!1,o}var qa=class{constructor(e,o=!0,s=!1,i){if(this.assembly=this.assemble(e,o,i),!s)for(;!this.assembly.next().done;);}*assemble(e,o,s){this.renderer=e,this.scene=new ye,this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,16),this.cam.position.z=5,this.frame=new be,this.scene.add(this.frame),this.tray=new be,this.frame.add(this.tray),this.bar=new be,this.tray.add(this.bar),this.field=new Ma,this.vars={noiseMap:s.map,field:this.field.map,label:G3(),dark:new Jt,tint:new Jt,lit:new Jt,sugar:new Jt,honey:new Jt,cream:new Jt,fleck:new Jt,boundaries:new Aa(1.37,1.37,1.37,0),mood:new Aa,look:new X3,dent:new Jt,lantern:new Aa,effect:new Aa,heightLift:0,night:0,coatLevel:0,flying:0};let i=this.u=U3(this.vars);this.shadow=Pi(this.frame,new ue(4.6,4.6),i,t0,{vertexShader:e0,transparent:!0,depthWrite:!1}),this.shadow.position.z=-.786,this.wood=Pi(this.bar,O("stick",Nc),i,$c),this.wood.position.set(0,-.938,-.033),yield;let n=document.createElement("canvas");n.width=n.height=o?512:320,this.mix=n.getContext("2d"),this.inlay=new ws(n),this.inlay.flipY=!1,this.mix.setTransform(n.width/2,0,0,n.height/2,n.width/2,n.height/2),this.body=Pi(this.bar,O("ice",()=>Ec(o)),{...i,inlay:{value:this.inlay}},Kc,{defines:{SOFT_CENTRE:1}}),yield,this.pieces=[];for(let a=0;a<dt.length;a++){let r=O("shell"+a,()=>Oc(a,o)),l=new Jt(...Ze(...zo[a],.031).slice(0,3));r.translate(-l.x,-l.y,-l.z);let c=Pi(this.bar,r,{...i,flying:{value:0}},Jc);c.position.copy(l),this.pieces.push({obj:c,center:l}),a%4===3&&(yield)}}nuts(e){this.nut!==e&&(this.nut=e,this.field.layout(ri[e]),this.pieces.forEach(({obj:o,center:s},i)=>{for(;o.children.length;){let a=o.children[0];o.remove(a),a.geometry.dispose(),a.material.dispose()}let n=ri[e].filter(([a,r])=>As(a,r,dt[i]));n.length&&Pi(o,Wc(n).translate(-s.x,-s.y,-s.z),this.u,o0)}))}prime(){this.nuts(2),this.renderer.compile(this.field.scene,this.cam)}choose(e){["dark","tint","lit","sugar","honey","cream","fleck"].forEach((o,s)=>this.vars[o].copy(R3[e][s])),this.mix.clearRect(-1,-1,2,2),sn(this.mix,e),this.inlay.needsUpdate=!0,this.id=e}draw(e){e&&this.update(e),this.renderer.render(this.scene,this.cam)}update(e){let o=e.pose||{};this.id!==e.id&&this.choose(e.id);let s=o.roll??-.215,i=e.roomTone||0,n=o.scale??1.066,a=o.air||0;this.frame.position.set(o.x||0,o.y||0,0),this.frame.rotation.z=s,this.frame.scale.setScalar(n),this.tray.rotation.set(o.pitch??-.284,o.turn??-.273,0,"XYZ"),this.bar.position.set(0,.211,0),this.bar.rotation.y=o.flip||0,this.shadow.position.y=.211,this.shadow.scale.set(Math.max(.43,Math.abs(Math.cos(this.tray.rotation.y+this.bar.rotation.y))),Math.cos(this.tray.rotation.x),1);let r=this.vars;this.u.heightLift.value=a,this.u.night.value=i,r.lantern.set(i,o.flash||0,0,0);let[l,c,f]=nn[e.id];r.effect.set(e.stripes??l,e.faceScale??1.292,e.shine??f,e.test||0),r.dent.set(e.dimple?.x||0,e.dimple?.y||0,e.dimple?.depth||0),at(r.boundaries,e.room),r.mood.fromArray(e.mood||[0,0,.133,0]),r.look.set(e.lx?.x||0,e.ly?.x||0),this.nuts(e.nuts??c),this.field.update(e.mask||0,this.renderer,this.cam);for(let[d,{obj:h,center:p}]of this.pieces.entries()){let m=e.flights?.[d];h.visible=!(e.mask&1<<d)||!!m,h.visible&&(h.material.uniforms.flying.value=m?1:0,h.position.copy(p),m?(h.position.x+=m.x,h.position.y+=m.y,h.position.z+=m.z,h.rotation.set(m.rx,m.ry,m.rz),h.scale.setScalar(m.scale)):(h.rotation.set(0,0,0),h.scale.setScalar(1)))}}};var Z3=t=>t?{nx:24,ny:136,rows:13}:{nx:16,ny:88,rows:8};function i1(t,e,o){let s=[],i=[],n=[],a=[],{nx:r,ny:l,rows:c}=Z3(e);function f(h,p=0){return s.push(...h.slice(0,3)),i.push(...h.slice(3)),n.push(p),n.length-1}for(let h=0;h<=r;h++){let p=lt(t)+h*_e/r;for(let m=0;m<l;m++){let x=es(p,2*Math.PI*m/l,o),u=f(x),g=(m===l-1?u-l:u)+1;h>0&&a.push(u-l,g-l,g,u-l,g,u)}}for(let h of[-1,1]){let p=lt(h===1?t+1:t),m=Math.abs(p)>Lt-1e-4,x=f([p,0,wt*.5,h,0,0],m?0:h);for(let u=1;u<=c;u++){let g=u/c;for(let b=0;b<l;b++){let w=es(p,b*2*Math.PI/l,o),z=f([p,g*w[1],wt*.5+(w[2]-wt*.5)*g,h,0,0],m?0:h),y=b===l-1?z+1-l:z+1,v=u===1?x:z-l;h>0?a.push(v,z,y):a.push(v,y,z),u!==1&&(h>0?a.push(v,y,y-l):a.push(v,y-l,y))}}}let d=new We;for(let[h,p,m]of[["position",s,3],["normal",i,3],["cut",n,1]])d.setAttribute(h,new no(p,m));return d.setIndex(a),d}var Y3=`
uniform vec4 act;
uniform float packedHeight;
uniform float mold;
uniform vec4 boundaries;
uniform vec4 hinge;
uniform vec4 bed;
uniform vec4 neighbor;
uniform float drape;
uniform vec4 scoring;

// Preserve tangency to the table even when the outside of a falling
// slice needs a little more room on a narrow phone.
vec4 within(vec4 p){
  float u=p.x*1.38;
  float pad=.101;
  float over=max(.0,abs(u)-(boundaries.x-pad));
  float slide=over*(1.-inversesqrt(1.+over*over/(pad*pad)));
  p.x-=sign(u)*slide/1.38;
  return p;
}
`,s0=Y3+`
attribute float cut;
varying vec3 grain,nrm,eye;
varying float end,bind,contact;
void main(){
  grain=position;
  // Use a whole cross-section in local coordinates, with the same
  // horizontal hinge and compression as the physical contact model.
  float sn=hinge.x*act.y,cs=hinge.y;
  float u=(position.x-bed.x)*hinge.z,v=position.z*hinge.w;
  vec3 pt=vec3(bed.y+u*cs+v*sn,position.y*bed.z,v*cs-u*sn-bed.w);
  vec3 n=normal/vec3(hinge.z,bed.z,hinge.w);
  float flex=max(0.,(position.z-.37)/.562);
  float slope=2.*drape*flex/(.562*hinge.w);
  pt.z-=drape*flex*flex;
  vec3 nn=vec3(n.x*(cs-slope)+n.z*sn,n.y*(1.-cs*slope),n.z*cs-n.x*sn);
  contact=0.;
  if(neighbor.w>.0){
    float dx=(pt.x-neighbor.x)*act.y;
    float beneath=neighbor.y*dx-neighbor.z*pt.z;
    float run=neighbor.z*dx+neighbor.y*pt.z;
    contact=(1.-smoothstep(-.013,.201,beneath))*
      (1.-smoothstep(.582,.793,run))*neighbor.w;
  }
  if(scoring.w>.001&&abs(scoring.x-act.w)<.5){
    float direction=scoring.y;
    float track=abs(scoring.z);
    float head=.608-1.394*track;
    float line=grain.y*(scoring.z<.0?-1.:1.);
    float wake=smoothstep(-.177,.14,line-head);
    float bite=exp(-pow(abs(line-head)*6.21,2.));
    float lip=smoothstep(.021,.131,.1141-(grain.x-act.z)*direction);
    float take=scoring.w*smoothstep(.023,.838,grain.z);
    pt.x+=direction*(.057*wake+.008*bite)*take;
    pt.z-=take*(.022*wake+.045*lip*(bite+.309*wake)+.031);
    nn.x-=direction*.166*lip*take;
    nn.y+=take*(.046+.319*bite)*lip*sign(scoring.z);
  }
  nrm=normalMatrix*nn;
  bind=pt.z;
  pt.z*=packedHeight;
  eye=(modelViewMatrix*vec4(pt,1.)).xyz;
  end=cut;
  gl_Position=within(projectionMatrix*vec4(eye,1.));
}`,_3=`
uniform vec3 colors[5];
uniform float night;
uniform sampler2D noiseMap;
uniform vec4 design;
uniform vec4 act;
uniform vec3 previous[5];
uniform float pour;
float sq(float x){return x*x;}
float soft(float a,float b,float x){return smoothstep(a,b,x);}
float fade(float a,float b,float x){return 1.-soft(a,b,x);}
vec4 grainAt(vec3 pos,float frequency){
  vec3 p=pos*frequency;
  vec2 key=vec2(37.,79.);
  vec2 uv=(p.xy+floor(p.z)*key)/512.;
  float level=max(.0,log2(max(length(dFdx(p)),length(dFdy(p))))-.386);
  return mix(textureLod(noiseMap,uv,level),textureLod(noiseMap,uv+key/512.,level),fract(p.z));
}
vec3 tone(int j){
  vec3 a=previous[j],b=colors[j];
  float wash=pour*(1.-pour)*clamp(3.4*distance(a,b),.0,1.);
  return sqrt(mix(a*a,b*b,pour))+wash*vec3(.523,.393,.322);
}
vec3 bands(float f,float edge){
  vec3 col=mix(tone(4),tone(3),soft(.207-edge,.207+edge,f));
  col=mix(col,tone(2),soft(.392-edge,.392+edge,f));
  col=mix(col,tone(1),soft(.563-edge,.563+edge,f));
  return mix(col,tone(0),soft(.756-edge,.756+edge,f));
}
float heart(vec2 p){
  p.x=abs(p.x);
  float a=length(p-vec2(.5,.5))-.707107;
  float b=min(length(p-vec2(0.,-1.)),length(p-.5*max(0.,p.x+p.y+1.)+vec2(0.,1.)));
  return p.x+p.y>0.?a:sign(p.x-p.y-1.)*b;
}
vec3 pigment(vec3 g,float slice,float grit){
  float w=.017*sin(7.*g.y-3.6*g.x)+.012*cos(9.1*g.x+4.*g.y)+.036*sin(3.*g.x-2.*g.y+4.*g.z);
  float x=(g.x+.913)*.547;
  float h=g.z*1.02+.013;
  float edge=.019;
  float kind=design.x;
  if(kind==1.){w*=.19;edge=.012;}
  if(kind==2.){w*=1.7;edge=.05;}
  if(kind==3.){w*=.74;edge=.193;}
  if(kind==4.){h=.83*x+.226*g.z-.045;w*=.716;edge=.135;}
  if(kind==5.){h=1.-length(vec2(g.x*.871,.943*g.z-.183));w*=.412;edge=.055;}
  if(kind==6.){h=.107+1.134*x-.271*g.z;w*=.82;edge=.121;}
  if(kind==7.){h=x+.485*g.z-.24;w*=1.041;edge=.035;}
  if(kind==8.){h=x;w=0.;edge=.174;}
  if(kind==9.){h=x+.604*g.z-.274;w*=1.14;edge=.117;}
  if(kind==10.){h=.086+.822*g.z+.107*sin(4.77*g.x-1.74*g.y)+.094*g.x;w*=.53;edge=.03;}
  if(kind==11.){h=1.62*g.z-.17*g.y*g.y;w*=.318;edge=.055;}
  if(kind==12.){h=length(vec2((g.x-.18)*.874,g.z-.213))-.042;w*=.45;edge=.084;}
  if(kind==13.){h=x*.848+.369*g.z+.088*sin(6.92*g.x+3.*g.y-3.*g.z)-.126;w*=.263;edge=.067;}
  if(kind==14.){h=1.-.883*length(vec3(g.x-.44,g.y*.834,g.z-.34));w*=.268;edge=.184;}
  if(kind==15.){h=.472+.38*sin(2.2*g.x-2.71*g.y)+.106*cos(4.91*g.y+4.01*g.z);w*=.43;edge=.166;}
  vec3 base=bands(h+w+grit*.036,edge);
  if(kind==7.||kind==10.){
    float stripe=abs(h+w-.516+.048*sin(6.*g.x+.82*g.y));
    base=mix(base,vec3(1.,.951,.847),.939*fade(.009,.016,stripe+grit*.006));
  }
  if(kind==11.&&h>.673){
    vec2 q=g.xy*vec2(4.379,4.578)+vec2(.5,.33);
    q.y+=.378*mod(floor(q.x),2.);
    float t=sin(dot(floor(q),vec2(4.081,8.361)));
    vec2 cell=fract(q)-.5;
    cell.x+=t*(.05+.35*cell.y);
    // Seeds are little ovoids in the sand, including in cross-section.
    float v=fract((g.z-.904)*5.12+.562+.069*t)-.5;
    float r=length(vec3(cell*vec2(1.19,.79),v*.936));
    float seed=fade(.083,.11,r+grit*.019)*soft(-.479,-.297,t);
    base=mix(base,vec3(.32,.068,.101),seed);
  }
  if(kind==15.)base=mix(base,vec3(1.,.984,.952),.216+.163*sin(h*13.+3.*g.z));
  if(slice>.5&&design.y>.1&&mod(round(g.x/.22825)+4.,2.)<.5){
    // A soft inlay runs through the block. Only a broken seam exposes it.
    vec2 p=(g.yz-vec2(0.,.431))*vec2(4.42,4.53);
    float theta=atan(p.y,p.x+.00001);
    float radius=length(p);
    float d=radius-.84+.16*cos(theta*6.);
    if(design.y==2.)d=heart(vec2(p.x,p.y-.026));
    if(design.y==3.)d=radius-.893;
    if(design.y==4.)d=radius-.763+.226*cos(5.*theta+1.571);
    if(design.y==5.)d=max(radius-.94,.792-length(p-vec2(.331,.292)));
    if(design.y==6.)d=radius-.819+.145*sin(5.*theta);
    float core=fade(-.017,.014,d+grit*.102);
    base*=1.-.092*fade(.008,.081,abs(d)+grit*.034);
    base=mix(base,vec3(1.,.962,.857),core);
    if(design.y==1.||design.y==6.)base=mix(base,vec3(1.,.664,.122),fade(.278,.326,radius+grit*.113));
    if(design.y==3.)base=mix(base,tone(0),fade(.663,.699,radius+grit*.081));
  }
  return base;
}
`,Q3=`
uniform vec2 look;
uniform vec4 mood;
float circle(vec2 p,vec2 r,float b){return fade(1.-b,1.+b,length(p/r));}
float range(vec3 n,vec3 h,float w){return pow(max(dot(n,normalize(h)),.0),w);}
`+hs+`
// Seal a little portrait into the end grain. On alternate cuts a
// buttery core appears underneath, leaving the other faces for motifs.
vec3 stamp(vec3 base,vec3 g,float grit,float cut,float grainSize){
  vec2 p=vec2(g.y*.651,g.z-.456+.331*g.y);
  vec2 q=p/(cut>.5?.516:.642);
  float r=length(q)+.071*grit;
  if(r>.72)return base;
  if(cut>.5){
    float edge=fade(.483,.535,r);
    float well=fade(.471,.613,r);
    base*=1.-(.14-.15*q.y)*well;
    vec3 cream=mix(vec3(1.,.982,.874),vec3(.913,.691,.461),
        .731*soft(.26,.549,r-.123*q.y+.062*q.x));
    cream+=.068*q.y+.254*grit;
    float reflection=circle(q-vec2(-.223,.284+.417*q.x),vec2(.112,.035),.631);
    cream+=vec3(.178,.122,.11)*reflection;
    base=mix(base,cream,edge);
  }else{
    base=mix(base,vec3(1.,.849,.674),.26*fade(.132,.563,r));
  }
  q+=vec2(.004,.011)*grit;
  q.y+=.01;
  vec3 teeny=paintFace(base,q,grainSize);
  return teeny+(.12*grit)*fade(.0,.51,r);
}
`,i0=_3+Q3+`
varying vec3 grain,nrm,eye;
varying float end,bind,contact;
uniform vec4 edges;
uniform vec4 scoring;
uniform float mold;
void main(){
  vec3 n=normalize(nrm);
  vec3 uv=grain;
  vec4 wide=grainAt(uv,16.);
  vec4 grit=grainAt(uv,143.);
  vec4 tiny=grainAt(uv,319.);
  vec4 clump=grainAt(uv,76.);
  vec4 grains=grainAt(grain.zyx,111.);
  vec4 z=grainAt(grain.xzy,202.);
  float dust=(grit.x-.5)*.59+(tiny.y-.5)*.28+(clump.z-.5)*.39;
  float coarse=(wide.w-.5);
  vec3 col=pigment(grain,abs(end),dust);
  float light=clamp(.358+.641*dot(normalize(vec3(-.69,.736,.329)),n),.0,1.);
  float wax=pow(1.-clamp(n.z,.0,1.),3.);
  float side=(.633+.326*light)+.054*eye.y-.017*eye.x;
  if(abs(end)>.5)side+=.129-.227*smoothstep(.194,.288,act.x)*(1.-mold);
  // Peach-coloured scatter softens the boundary between layers.
  vec3 shade=vec3(.038,-.063,-.049)*(1.-light);
  vec3 color=col*side+shade;
  color+=.079*col*max(.0,n.z)+.156*vec3(1.,.919,.808)*wax;
  color+=vec3(.174,.123,.117)*pow(light,2.)*.72;
  float granular=.913*design.z;
  if(act.x>=0.){
    float edge=act.x-.036*(.6-grain.y)-.053*(.936-grain.z);
    color+=vec3(1.,.898,.659)*.128*fade(.0,.049,abs(edge-.028))*fade(.117,.171,act.x);
    color*=1.-vec3(.393,.463,.483)*contact;
    color*=1.-.27*fade(.0,.159,bind)*(1.-mold);
  }
  float grainShadow=soft(.635,.931,grit.b)+.46*soft(.637,.902,tiny.b);
  color*=1.-.181*grainShadow*granular;
  color+=(vec3(.433*grit.r+.337*grit.g+.261*clump.r+.49*tiny.x+.39*tiny.b-.956)*.416+
    .062*coarse)*granular;
  float pit=soft(.611,.78,grains.r)*soft(.591,.843,clump.g);
  float sun=soft(.71,.83,z.r)*soft(.474,.784,grains.g);
  color+=.143*(sun-.94*pit);
  color-=.23*pit*(1.-light);
  color+=vec3(.276,.259,.223)*soft(.71,.892,tiny.a)*soft(.55,.786,grit.a);
  color+=.06*vec3(1.,.669,.213)*pow(max(.0,n.z),6.);
  float foot=fade(.0,.13,bind);
  color*=1.-.241*foot;
  if(act.x>=.0)color*=1.-vec3(.191,.261,.298)*fade(.0,.063,bind);
  color*=1.-.293*mold*(1.-mold);
  if(abs(end)>.5){
    color+=.059*vec3(1.,.862,.573)*soft(.5,.81,grain.z);
    color*=1.-.096*fade(.0,.112,grain.z);
  }
  if(scoring.w>.001){
    float inner=-scoring.y*.114125+(scoring.x-act.w)*.22825;
    float u=(grain.x-act.z-inner)*scoring.y;
    float forward=grain.y*(scoring.z<.0?-1.:1.);
    float head=.608-1.394*abs(scoring.z);
    float wake=smoothstep(-.172,.028,forward-head);
    float bite=exp(-sq((forward-head)*12.));
    float opening=scoring.w*soft(.0,.65,grain.z);
    float groove=fade(.002,.057,abs(u)+dust*.012);
    float edge=fade(.003,.044,abs(u-.064)+dust*.012);
    color*=1.-opening*(.287*wake+.206*bite)*groove;
    color+=vec3(1.,.91,.72)*opening*(.119*wake*edge+.27*bite*fade(.0,.154,abs(u))*(.5+grit.z));
  }
  float groove=abs(fract((grain.x+.913)/.22825+.5)-.5);
  color*=1.-design.w*.167*fade(.0,.041,groove)*fade(.02,.19,abs(end));
  float aa=clamp(.94*length(fwidth(grain.yz)),.002,.023);
  if((grain.x>.9129||end>.5&&(design.y<.5||mod(round(grain.x/.22825)+4.,2.)>.5))){
    vec3 cake=stamp(color,grain,dust,end,aa);
    color=mix(color,cake,max(mold,fade(.09,.276,act.x)));
  }
  if(night>.0001){
    // Blue skylight across the ridges and a warm, shallow spot on the
    // cut end. A few tiny sugar faces catch the light under the finger.
    float edge=range(n,vec3(-.519,.707,.299),4.);
    float window=range(n,vec3(.637,-.131,.685),5.);
    float warmth=soft(.142,.861,grain.x)*(.419+.581*window);
    vec3 cool=vec3(.367,.514,.965)*(.124*light+.164*wax+.193*edge);
    vec3 evening=color*vec3(.808,.809,.921)+cool;
    evening+=color*vec3(.227,.114,.012)*warmth;
    evening+=vec3(.117,.067,.028)*warmth*(1.-foot);
    evening+=vec3(.127,.162,.216)*soft(.704,.861,tiny.y)*edge;
    vec3 peak=max(vec3(0.),evening-.817);
    color=mix(color,evening-peak+peak/(1.+2.725*peak),night);
  }
  gl_FragColor=vec4(color,1.);
}`,n0=`
varying vec2 plane,ndc;
void main(){
  plane=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  ndc=gl_Position.xy;
}`,a0=rt+`
uniform vec4 edges;
uniform float night;
uniform vec3 colors[5];
uniform vec4 shadows[8],planes[8];
varying vec2 plane,ndc;
float box(vec2 v,vec2 halfsize,float r){
  vec2 q=abs(v)-halfsize+r;
  return length(max(q,.0))+min(.0,max(q.x,q.y))-r;
}
void main(){
  vec2 q=plane;
  float t=edges.z>.0?.913:(edges.y-edges.x)*.5;
  q.x-=edges.z>.0?.0:(edges.y+edges.x)*.5;
  // Use the contact patch of the lower rim, including the straight
  // edge left by the most recent cut. The softer cast extends past it.
  float margin=(edges.z>.0||(q.x<0.?edges.x<-.911:edges.y>.911))?1.:0.;
  float d=box(q,vec2(t-.014-.104*margin,.417),min(t*.663,.062+.064*margin));
  float near=box(q-vec2(.019,-.018),vec2(t-.063*margin,.462),min(t*.73,.104+.039*margin));
  float drop=box(q-vec2(.059,-.056),vec2(t-.017*margin,.51),min(t*.821,.153));
  float occ=.426*exp(-pow(max(.0,d)/.05,1.31))+
       .29*exp(-pow(max(.0,near)/.071,1.42))+
       .189*exp(-pow(max(.0,drop)/.154,1.79))+
       .056*exp(-pow(max(.0,drop)/.35,2.));
  occ*=edges.z>.0?edges.z:smoothstep(.0,.081,t);
  float loose=.0;
  for(int j=0;j<8;j++){
    vec4 row=shadows[j];
    if(row.w<.0001)continue;
    // Shortest distance from this point on the board to the rotated
    // underside. Only the part touching the table casts a tight shadow.
    float dx=(plane.x-row.x)*sign(row.y);
    if(dx<-.502||dx>1.18||abs(plane.y)>.896)continue;
    vec4 ext=planes[j];
    float cs=row.z,sn=abs(row.y);
    float px=dx*cs-ext.w*sn,pz=dx*sn+ext.w*cs;
    // The heel is rounded in both axes. Only its small central patch
    // is flat. Measure the shoulder independently of the thickness.
    float heel=step(ext.x,0.);
    float w=abs(ext.x),sz=ext.z;
    float dish=.008+.077*heel;
    float radius=min(.157,sz*.52);
    vec2 limit=vec2(ext.y-.023,sz)-dish;
    vec2 offset=abs(vec2(plane.y,pz-sz))-limit+radius;
    float side=length(max(vec2(.0),offset))+min(.0,max(offset.x,offset.y))-radius;
    float dxFace=abs(px+w)-w;
    float dist=length(max(vec2(.0),vec2(side,dxFace)));
    vec2 center=vec2(row.x+sign(row.y)*(sz*sn-w*cs)+.02,-.023);
    float stain=box(plane-center,vec2(sz*sn+w*cs,ext.y*.942),.141);
    float shade=.49*exp(-dist*dist*364.)+.223*exp(-dist*dist*51.)+
      .148*exp(-pow(max(.0,stain)/.159,2.));
    loose=max(loose,row.w*shade);
  }
  occ=edges.z>.0?occ+loose:max(occ,loose);
  vec3 c=mix(.126*colors[4]+vec3(.237,.136,.071),vec3(.023,.023,.063)+.047*colors[4],night);
  gl_FragColor=vec4(c,min(.852,occ)*edgeLight(ndc));
}`;var{Vector3:O3,Vector4:Xt}=oe,Pa=Ko.map(t=>t.map(e=>new O3(...e.slice(1).match(/../g).map(o=>parseInt(o,16)/255)))),E3=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}])),r0=(t,e,o,s,i={})=>{let n=new ie(e,new H({vertexShader:s0,fragmentShader:s,uniforms:o,...i}));return t.add(n),n.frustumCulled=!1,n},ja=class{constructor(e,o=!0,s=!1,i){if(this.assembly=this.assemble(e,o,i),!s)for(;!this.assembly.next().done;);}*assemble(e,o,s){this.renderer=e,this.scene=new ye,this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,16),this.cam.position.z=5,this.table=new be,this.scene.add(this.table),this.sand=new be,this.table.add(this.sand),this.vars={mood:new Xt,look:new Ne,noiseMap:s.map,colors:Pa[0],edges:new Xt(-Lt,Lt,0,0),night:0,boundaries:new Xt(1.37,1.37,1.37,0),previous:Pa[0],scoring:new Xt(-1,1,0,0),design:new Xt(0,0,1,0),shadows:Array.from({length:Ye},()=>new Xt),planes:Array.from({length:Ye},()=>new Xt)};let i=this.u=E3(this.vars);this.shadow=r0(this.sand,new ue(5,6),i,a0,{vertexShader:n0,transparent:!0,depthWrite:!1}),this.shadow.position.z=-.004,this.shadow.renderOrder=-20,yield,this.quality=o,this.parts=[],this.shape=3;for(let n=0;n<Ye;n++){let a={act:{value:new Xt},packedHeight:{value:1},mold:{value:0},pour:{value:1},drape:{value:0},neighbor:{value:new Xt},hinge:{value:new Xt},bed:{value:new Xt}};this.parts.push(r0(this.sand,O("sand"+n,()=>i1(n,o,this.shape)),{...i,...a},i0)),n%3===2&&(yield)}}draw(e){e&&this.update(e),this.renderer.render(this.scene,this.cam)}update(e){let o=this.vars,s=this.u,i=e.pose||{},n=i.turn??Ps,a=i.tilt??qs;this.table.position.set(i.slide||0,i.deck??cr,0),this.table.rotation.x=-a,this.sand.rotation.z=n,this.sand.scale.setScalar(i.scale||1),e.shape!==void 0&&this.shape!==e.shape&&(this.shape=e.shape,this.parts.forEach((h,p)=>{h.geometry.dispose(),h.geometry=i1(p,this.quality,e.shape)})),o.mood.fromArray(e.mood||[0,0,.16,0]),o.look.set(e.lx?.x||0,e.ly?.x||0),s.colors.value=Pa[e.id],s.night.value=e.roomTone||0,at(o.boundaries,e.room);let[r,l,c]=$o[e.id];o.design.set(e.pattern??r,e.center??l,e.grit??c,e.groove??0);let f=e.indent;f?o.scoring.set(f.j,f.dir,f.reach*f.slide,f.depth):o.scoring.w=0;let d=e.press??0;o.edges.set(lt(e.from||0),lt(e.to??Ye),d,0),s.previous.value=Pa[e.previous??e.id],this.parts.forEach((h,p)=>{let m=e.slices?.[p],x=m?.direction??1,u=m?.broken?m.t:p>=(e.from||0)&&p<(e.to??Ye)?-1:2,g=lt(p)+_e*.5,b=m?.axis!==void 0?m:Ml(h.userData,p,u,x),w=h.material.uniforms;w.packedHeight.value=b.rise??1,w.pour.value=b.color??1,w.act.value.set(u,x,g,p),w.mold.value=d,w.drape.value=b.sag,w.hinge.value.set(b.sine,b.cosine,b.thickness,b.length),w.bed.value.set(b.axis,b.pivot,b.depth,b.heel);let z=e.slices?.[p-x];m?.broken&&z?.broken&&z.direction===x?w.neighbor.value.set(z.pivot,z.cosine,z.sine,z.landing):w.neighbor.value.w=0,o.shadows[p].set(b.pivot,x*Math.max(b.sine,1e-5),b.cosine,u<0?0:1-d),o.planes[p].set((x*b.axis>.91?-.5:.5)*_e*b.thickness,rn*b.depth,.5*wt*b.length,b.heel)})}};var _s=72;function l0(t){let{index:e,attributes:o,userData:s}=t;if(s.touch||!e||e.count<=_s*2)return;let i=o.position.array,n=e.array,a=new Float32Array(6*Math.ceil(n.length/_s));for(let r=0,l=0;r<n.length;r+=_s,l+=6){let c=1/0,f=1/0,d=1/0,h=-1/0,p=-1/0,m=-1/0,x=Math.min(r+_s,n.length);for(let u=r;u<x;u++){let g=n[u]*3,b=i[g],w=i[g+1],z=i[g+2];c=Math.min(c,b),h=Math.max(h,b),f=Math.min(f,w),p=Math.max(p,w),d=Math.min(d,z),m=Math.max(m,z)}a[l]=c,a[l+1]=f,a[l+2]=d,a[l+3]=h,a[l+4]=p,a[l+5]=m}s.touch=a}var Ia=class{constructor(){this.box=new z1,this.ray=new T1,this.inv=new ys,this.a=new B,this.b=new B,this.c=new B,this.hit=new B,this.result={point:new B},this.others=[]}closest(e,o){let{inv:s,ray:i,box:n,a,b:r,c:l,hit:c,result:f,others:d}=this,h=1/0;f.object=null,f.instanceId=void 0;for(let p of e){let m=p.geometry,x=m.userData.touch;if(!x||p.isInstancedMesh||p.material.side!==Bi){d.length=0,p.raycast(o,d);for(let b of d)b.distance<h&&(f.object=p,f.point.copy(b.point),f.instanceId=b.instanceId,h=b.distance);continue}if(i.copy(o.ray).applyMatrix4(s.copy(p.matrixWorld).invert()),m.boundingSphere&&!i.intersectsSphere(m.boundingSphere))continue;let u=m.attributes.position.array,g=m.index.array;for(let b=0,w=0;b<x.length;b+=6,w+=_s){if(n.min.fromArray(x,b),n.max.fromArray(x,b+3),!i.intersectsBox(n))continue;let z=Math.min(w+_s,g.length);for(let y=w;y<z;y+=3){if(a.fromArray(u,g[y]*3),r.fromArray(u,g[y+1]*3),l.fromArray(u,g[y+2]*3),!i.intersectTriangle(a,r,l,!0,c))continue;c.applyMatrix4(p.matrixWorld);let v=o.ray.origin.distanceTo(c);v>=h||v<o.near||v>o.far||(h=v,f.object=p,f.point.copy(c),f.instanceId=void 0)}}}return f.object?f:null}};var{sin:tk,cos:ok,hypot:sk,abs:ik,min:nk,max:ak,PI:rk}=Math;function c0(t,e,o={}){let s=S(e),i=s*(1-s)*4;return o.x=t.ox+(t.x-t.ox)*s+t.swirl*i,o.y=t.oy+(t.y-t.oy)*s,o.z=t.oz+(t.z-t.oz)*s+t.arc*i,o}var N3=po.map(t=>t.map(Ce));function W3(){let t=new Z(19),e={gloss:.974,emissive:3,sides:12},o="#ffffff";return t.ball([-.026,-.061,0],[.073,.054,.051],o,[0,0,.412],e),t.tube([[.019,-.051,0],[.019,.089,0]],.0232,o,e),t.tube([[.019,.096,0],[.041,.072,0],[.097,.073,0],[.09,.008,0]],.0224,o,e),t.ball([.055,.064,.002],[.057,.024,.023],o,[0,0,-.67],e),t.build(!1)}var H3,n1=()=>H3??(H3=O("note",W3));function J3(){let t=new Z(9);return t.ball([0,0,0],1,"#ffffff",null,{gloss:1.13,emissive:3}),t.build(!1)}var La=class{constructor(e,o,s,i){this.u=s,this.tilt=i,this.notes=fe(e,n1(),o,12),this.glints=fe(e,J3(),o,60),this.tmp=new Pe,this.trail={},this.color=new pe;for(let n of[this.notes,this.glints])n.setColorAt(0,this.color),n.count=0,n.visible=!1}paint(e){let o=0,s=0,i=0,{notes:n,glints:a,color:r,tmp:l,trail:c,u:f}=this;for(let d=e.drops.list.length-1;d>=0;d--){let h=e.drops.list[d];if(!h.placed)continue;let{scale:p,spin:m,p:x,compress:u,phase:g,since:b}=h,w=N3[h.theme][h.j],z=S(g*6),y=S(1-b*11);if(p>.001){let v=.411*u;l.position.set(x.x,x.y,x.z),l.rotation.set(this.tilt-.148*Math.sin(g*5.7),Math.sin(g*6.2)*.416,m,"XYZ");let k=p*(.82+.319*S(1.14-Math.abs(g-.492)*2));l.scale.set(k*(1+v),k*(1-v),k),l.updateMatrix(),n.setMatrixAt(o,l.matrix);let M=.13*u+.052;r.setRGB(w[0]+M,w[1]+M,w[2]+M),n.setColorAt(o++,r)}if(g<1.182){l.rotation.set(0,0,0);for(let v=1;v<=5;v++){let k=g-v*.034;if(k<0||k>1)continue;c0(h,k,c);let M=(.034-v*.0051)*z*y;if(M<.001)continue;let C=.1+.091*v;l.position.set(c.x+.012*Math.sin(6*k+4*v),c.y,c.z),l.scale.setScalar(M),l.updateMatrix(),a.setMatrixAt(s,l.matrix),r.setRGB(w[0]+C,w[1]+C,w[2]+C),a.setColorAt(s++,r)}}b>-.156&&i<4&&(f.wave.value[i].set(x.x,x.y,b,h.power*(h.auto?.51:1)),f.tint.value[i].fromArray(w),i++)}f.chord.value=i,n.count=o,a.count=s;for(let d of[n,a])d.visible=d.count>0,d.count>0&&(d.instanceColor.needsUpdate=d.instanceMatrix.needsUpdate=!0)}};var K3=po.map(t=>t.map(Ce)),$3=Vo.replace("void main(){",`
attribute float energy;
varying float tone;
void main(){
  tone=energy;`),f0=`
varying vec3 vNormal,vPigment,vFinish,vLocal,vModel;
uniform float night;
varying float tone;
float sq(float x){return x*x;}
float bright(vec3 n,vec3 h,float shine){return pow(max(0.,dot(n,normalize(h))),shine);}
void main(){
  vec3 n=normalize(vNormal),base=vPigment;
  float light=dot(n,normalize(vec3(-.583,.615,.682)));
  float ao=vFinish.y;
  float pin=step(1.11,vFinish.x);
  if(pin>.5)base=vFinish.x>1.4?vec3(1.,.759,.156):vec3(.77,.344,.023);
  float rim=pow(1.-clamp(n.z,0.,1.),2.);
  float sky=smoothstep(-.656,.864,light);
  vec3 shade=mix(vec3(.596,.431,.52),vec3(.706,.439,.226),pin);
  vec3 c=mix(shade*base,base*1.09+vec3(.041,.071,.063),sky);
  c+=vec3(.088,.073,.045)*bright(n,vec3(.42,-.73,.21),4.);
  float kiss=bright(n,vec3(-.51,.632,.71),14.);
  float gloss=bright(n,vec3(-.45,.683,.83),94.);
  float fill=bright(n,vec3(.658,.472,.633),54.);
  float side=bright(n,vec3(-.941,.076,.366),32.);
  float sparkle=clamp((.186*kiss+.653*gloss+.389*fill+.25*side+.166*rim)*vFinish.x,.0,.966);
  c=mix(c,vec3(1.,.985,.936),sparkle);
  c=ao*c;
  c=mix(c,c*vec3(.682,.671,.885)+.18*base+.112*rim,night);
  float glow=clamp(tone,0.,1.);
  c+=glow*(.189*base+vec3(.13,.126,.081));
  if(glow>.1&&pin<.5&&vLocal.z>.062){
    // Little smiles pressed out of the lacquer catch the light as they sound.
    vec2 p=vec2(abs(vLocal.x),vLocal.y+.079);
    float a=smoothstep(.101,.677,glow);
    float smile=length(vec2(p.x-clamp(p.x,0.,.024),p.y+.007-.015*sq(clamp(p.x/.024,0.,1.))));
    float eye=length(vec2(p.x-clamp(p.x,.039,.063),p.y-.032+.009*sq(clamp((p.x-.051)/.012,-1.,1.))));
    float edge=min(smile,eye);
    float line=1.-smoothstep(.004,.009,edge);
    float cheek=exp(-sq(length((p-vec2(.062,.001))*vec2(1.,1.387))/.025));
    c=mix(c,vec3(.996,.16,.117),cheek*.376*a);
    c=mix(c,vec3(.243,.091,.041),a*line);
  }
  gl_FragColor=vec4(c,1.);
}`,eh=`
varying vec3 vLocal;
uniform float night;
void main(){
  vec2 q=(abs(vLocal.xy)-vec2(.052,.155));
  float d=length(max(q,vec2(0.)))+min(0.,max(q.x,q.y))-.054;
  float a=1.-smoothstep(-.043,.094,d);
  float b=1.-smoothstep(-.047,.033,d);
  vec3 shade=mix(vec3(.449,.213,.014),vec3(.039,.023,.151),night);
  gl_FragColor=vec4(shade,.186*a+.167*b);
}`;function th(){let t=new Z(10),e=(s,i)=>[s,i+.376*s*s,0],o=(s,i,n,a)=>{let r=Array.from({length:17},(l,c)=>e(.091+.0401*c,s));for(let l of[-1,1])t.tube(r.map(([c,f])=>[l*c,f,a]),i,n,{gloss:.856,steps:26,sides:12})};o(-.146,.065,"#d78220",-.018),o(-.126,.061,"#ffe5a8",.004),o(-.151,.016,"#ffbe33",.067),o(-.293,.027,"#bd6117",.013),o(-.285,.023,"#ffd36d",.029);for(let s of[-1,1])for(let i of[.147,.409,.656]){let n=.376*i*i;t.tube([[i*s*.916,n-.003,0],[i*s,n-.216,0]],.048,"#eb972a",{gloss:.78}),t.tube([[i*s*.917,n-.002,.019],[i*s,n-.211,.031]],.041,"#ffcb5b",{gloss:1})}return t.build(!1)}function oh(){let t=new Z(12);return ve(t,[0,.014,-.044],[.22,.461,.103],.051,"#d3b9ad",null,{gloss:.46,ao:.821}),ve(t,[0,.011,-.012],[.232,.468,.109],.052,"#e7d8c2",null,{gloss:.72}),ve(t,[0,0,.022],[.236,.469,.112],.055,"#ffffff",null,{gloss:.938}),N(t,[0,.126,.078],.03,.011,.004,"#faf4eb",null,{gloss:1.18},19),t.ball([0,.126,.084],[.024,.024,.014],"#ffffed",null,{gloss:1.52}),t.build(!1)}var Fa=class{constructor(e,o){let s=l=>new H({vertexShader:Vo,fragmentShader:l,uniforms:o}),i=O("cap",oh),n=this.energy=new Ue(new Float32Array(6),1);i.setAttribute("energy",n),this.caps=fe(e,i,new H({vertexShader:$3,fragmentShader:f0,uniforms:o}),6),this.sill=fe(e,O("rail",th),new H({vertexShader:Vo,fragmentShader:f0.replace("varying float tone;","const float tone=0.;"),uniforms:o}));let a=new Z(8).add(new ue(.53,.758),[0,0,0],null,"#ffffff").build(!1),r=s(eh);r.transparent=!0,r.depthWrite=!1,this.shadow=fe(e,a,r,6),this.dummy=new Pe,this.color=new pe,this.caps.setColorAt(0,this.color)}update(e){let o=e.chimes;if(!(this.sill.visible=this.shadow.visible=this.caps.visible=o.open>.013))return;let i=this.dummy,n=Math.max(-.466,Math.min(-.215,e.reel.ay));this.sill.position.set(0,n-.093*(1-o.open),-.539),this.sill.scale.set(.831+.169*o.open,o.open,o.open);for(let a of o.keys){let r=a.i,l=a.active,c=a.light,f=K3[e.id][r],d=.062*c;this.energy.setX(r,c),this.color.setRGB(f[0]+d,f[1]+d,f[2]+d),this.caps.setColorAt(r,this.color),i.position.set(a.x,a.y,-.292-.082*l),i.rotation.set(.374+.351*l,-.146*a.turn,a.turn,"ZXY"),i.scale.set(a.size*(1+.028*l),a.len/.468,a.size*(1-.243*l)),i.updateMatrix(),this.caps.setMatrixAt(r,i.matrix),i.position.set(a.x+.021,a.y-.069+.042*l,-.696),i.scale.set(a.size*(1.06-.041*l),a.len/.461,1),i.updateMatrix(),this.shadow.setMatrixAt(r,i.matrix)}this.shadow.instanceMatrix.needsUpdate=this.caps.instanceMatrix.needsUpdate=!0,this.energy.needsUpdate=this.caps.instanceColor.needsUpdate=!0}};var c1={};_0(c1,{baseZ:()=>ih,gold:()=>Kt,groundZ:()=>sh,jewel:()=>l1,keyHandle:()=>ah,keyStem:()=>nh,leaf:()=>Oe,metal:()=>te,platform:()=>a1,settings:()=>r1});var{cos:h0,sin:d0,PI:Qs,sqrt:Rk}=Math,sh=.079,ih=-.411,te={gloss:1.39},Kt="#ffb31e",Oe={gloss:.216,emissive:-2};function a1(){let t=new Z,e=(i,n,a,r,l,c,f)=>{N(t,[0,0,i],n,a,r,l,null,c,f);let d=t.pieces.at(-1).g,h=d.userData.cols*6;d.setIndex(new ke(d.index.array.subarray(h,-h),1))};e(-.366,.914,.091,.046,"#c46b28",{gloss:.592},116),e(-.312,.961,.098,.044,"#ffc847",te,136),e(-.21,.937,.22,.063,"#fff0cc",{gloss:.314},116),e(-.118,.971,.086,.041,"#ee9b27",te,132),he(t,[0,0,-.259],.932,.0083,"#dc7c28",null,te,116),he(t,[0,0,-.166],.938,.0073,"#ffe487",null,te,116);let s=Ie([[.001,-.101],[.781,-.101],[.94,-.096],[.982,-.076],[1.019,-.047],[1.028,.003],[1.014,.039],[.987,.065],[.937,.077],[.861,.079],[.56,.079],[.332,.079],[.001,.079]],144);return t.add(s,[0,0,0],null,i=>{let{x:n,y:a,z:r}=i,l=S((r+.081)/.164),c=Le("#15853a","#98d747",l),f=.986+.057*Math.sin(7.63*n-3.17*a)*Math.sin(11.9*a+4*n);return c.map(d=>d*f)},null,Oe),t.build(!1)}function r1(){let t=new Z;for(let e=0;e<12;e++){let o=e*V/12,s=[d0(o)*.938,-h0(o)*.938,-.212];he(t,s,.043,.0098,"#f1aa2b",[Qs/2,0,o,"ZXY"],te,26),N(t,s,.042,.015,.003,"#c28028",[Qs/2,0,o,"ZXY"],{gloss:.472},21);for(let i=1;i<4;i++){let n=o+i*V/48;t.ball([d0(n)*.937,-h0(n)*.937,-.212],i===2?.013:.008,i===2?"#ffb116":"#e4a154",null,{detail:8,gloss:.912})}}return t.build(!1)}function l1(){return new Z(17).ball([0,0,0],[.038,.021,.038],"#ffffff",null,{gloss:1.03}).build(!1)}function nh(){let t=new Z;return N(t,[.929,0,0],.087,.042,.017,"#b16917",[0,Qs/2,0],te),N(t,[.99,0,0],.042,.142,.016,Kt,[0,Qs/2,0],te),N(t,[1.069,0,0],.059,.062,.016,"#ffcd38",[0,Qs/2,0],te),t.build(!1)}function ah(){let t=new Z;t.ball([.058,0,0],[.118,.041,.049],Kt,null,te);for(let e of[-1,1])he(t,[.132,0,e*.094],.101,.0324,Kt,[Qs/2,0,0],te,44);return t.ball([.213,0,0],[.034,.024,.027],"#fff094",null,te),he(t,[.102,-.036,0],.031,.008,"#db8727",Fe,te,31),t.ball([.101,-.039,0],[.027,.012,.026],"#ff7943",null,{gloss:.963,emissive:3}),t.build()}var{cos:p0,sin:Ct,PI:ji,max:rh,min:Da,hypot:m0,atan2:lh,abs:oz}=Math,ch=po.map(t=>t.map(Ce)),fh=["ff4c66","ff8a1d","ffbf0d","ffdd29","8bd739","2dd890","28ccda","3aaafa","8081fd","b872fa","ff6db1","ff415d"].map(Ce),u0=`
varying vec3 vNormal,vPigment,vFinish,vLocal,vModel;
uniform float night,taut,sheen;
float sq(float x){return x*x;}
float highlight(vec3 n,vec3 h,float shine){return pow(clamp(dot(n,normalize(h)),.0,1.),shine);}
void main(){
  vec3 n=normalize(vNormal),albedo=vPigment;
  float gloss=vFinish.x,ao=vFinish.y;
  float key=dot(n,normalize(vec3(-.457,.65,.703)));
  float rim=pow(1.-clamp(n.z,0.,1.),2.);
  float sky=smoothstep(-.7,.941,key);
  float left=highlight(n,vec3(-.353,.491,.733),86.);
  float right=highlight(n,vec3(.646,.362,.749),38.);
  float edge=highlight(n,vec3(-.849,.21,.359),19.);
  float haze=highlight(n,vec3(-.434,.522,.741),11.);
  float foil=step(1.07,gloss);
  float glass=step(.6,gloss)*(1.-foil);
  vec3 shade=mix(vec3(.68,.431,.334),vec3(.69,.345,.54),glass);
  vec3 c=mix(shade*albedo,albedo*1.039+vec3(.063,.08,.075),sky);
  c+=vec3(.162,.07,.037)*highlight(n,vec3(.441,-.631,.16),5.);
  c+=vec3(.095,.043,.039)*rim;
  float br=1.-smoothstep(.11,.166,length((n.xy-vec2(-.423,.522))*vec2(.659,1.992)));
  if(foil>.5){
    float band=.214*sin(13.5*n.y+2.6*n.x+.7)+.084*sin(17.7*n.z);
    c+=albedo*band;
    c+=.2*vec3(.96,.852,.628)*exp(-sq((n.y-.31)*21.));
  }
  float reflected=.49*left+.31*right+.371*edge+.138*haze+.164*rim+.379*br;
  c=mix(c,vec3(1.,.991,.911),clamp(reflected*gloss,.0,.941));
  c*=vec3(.3+.7*ao,.16+.84*ao,ao);
  c=mix(c,c*vec3(.79,.786,.99)+vec3(.86,.75,1.)*(.091*haze+.14*rim),night);
  c+=vec3(.29,.15,.052)*taut*taut*(.38+.62*gloss);
  if(vFinish.z>.5)c=mix(c,albedo,.17)+vec3(.07,.047,.063)*rim;
  // Only a latched handle acquires a moving seam of gold.
  if(sheen>0.&&abs(gloss-.979)<.001){
    vec2 p=normalize(vLocal.xy);
    float arc=dot(p,vec2(cos(sheen),sin(sheen)));
    float wink=pow(abs(arc),48.);
    c=mix(c,vec3(1.,.71,.067),.214+.42*wink);
    c+=vec3(.79,.66,.423)*pow(abs(arc),192.)*(.29+.71*sky);
  }
  gl_FragColor=vec4(c,1.);
}
`,hh=`
varying vec2 pt;
void main(){pt=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,dh=`
varying vec2 pt;
uniform vec4 dropSpot;
uniform vec2 room;
uniform float night;
float sq(float x){return x*x;}
void main(){
  vec2 p=pt-dropSpot.xy;
  p.y*=1.213;
  float r=length(p);
  float light=exp(-sq((r-.157*dropSpot.z)*12.91));
  float blur=.71*exp(-sq(r*4.48));
  vec2 soft=1.-smoothstep(room-.196,room,abs(pt));
  float alpha=(.249*light+.274*blur)*dropSpot.w*soft.x*soft.y;
  gl_FragColor=vec4(mix(vec3(.388,.156,.031),vec3(.068,.041,.102),night),alpha);
}
`;function v0(){let t=new Z(20);return N(t,[0,-.932,-.231],.124,.062,.025,"#c96022",Fe,{gloss:.6},52),N(t,[0,-.969,-.231],.106,.047,.018,"#ffbc27",Fe,te,47),N(t,[0,-.997,-.231],.066,.026,.012,"#a84c1f",Fe,{},44),he(t,[0,-1.014,-.231],.063,.014,"#ffdb63",Fe,te,41),N(t,[0,-1.012,-.231],.045,.019,.004,"#592317",Fe,{},33),t.build(!1)}function ph(){let t=new Z(28),e=i=>{let n=S((i.z+.045)*10.87);return[.891+.109*n,.092+.117*n,.114+.213*n]},o=new ks(.158,.0528,_?16:28,_?52:96);t.add(o,[0,0,0],null,e,null,{gloss:.979}),t.ball([0,.157,-.003],[.077,.066,.058],"#fb2937",null,{gloss:.687});let s=[-ji*.5,0,0];return N(t,[0,.201,.002],.057,.097,.024,"#ffb31f",s,te,43),he(t,[0,.199,.002],.054,.009,"#ffe184",s,te,39),N(t,[0,.24,.002],.037,.056,.013,"#ffd957",s,te,33),t.ball([0,.203,.058],[.031,.029,.017],"#fff19e",null,{gloss:.789}),t.ball([0,.203,.067],[.022,.021,.013],"#ff5159",null,{gloss:.974}),t.build(!1)}function uh(){let t=_?62:92,e=_?6:7,o=3,s=new Z(8);for(let n=0;n<o;n++){let a=new Gi(new B(0,0,0),new B(0,1,0)),r=new Qo(a,t,.012,e,!1);s.add(r,[0,0,0],null,n===0?"#ff6346":n===1?"#fff6cc":"#ffe9a7",null,{gloss:.256})}let i=s.build(!1);return i.userData={length:t,segments:e,strands:o},i}function mh(){let t=O("cord",uh),{length:e,segments:o,strands:s}=t.userData,i=t.attributes.position,n=t.attributes.normal;i.setUsage(De),n.setUsage(De);function a(r,l,c,f,d,h,p,m){let x=c-r,u=f-l,g=Math.max(.001,m0(x,u)),b=x/g,w=u/g,z=V*g*5.3,y=.0136*p,v=.0118*p,k=0;for(let M=0;M<s;M++)for(let C=0;C<=e;C++){let T=C/e,A=Ct(ji*T),q=(1-T)*z+V*M/3+d,D=y*Ct(q)+h*A+m.bend(T),G=r+T*x-w*D,$=l+T*u+b*D-.023*A,W=y*p0(q)+.026*T;for(let ne=0;ne<=o;ne++){let ge=ne*V/o,we=Ct(ge),ae=p0(ge),st=-w*we,Ae=b*we;i.setXYZ(k,G+v*st,$+v*Ae,W+v*ae),n.setXYZ(k,st,Ae,ae),k++}}i.needsUpdate=n.needsUpdate=!0}return{geo:t,place:a}}var Va=class{constructor(e){this.renderer=e,this.scene=new ye;let o=this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,12);o.position.z=4;let s=this.uniforms={night:{value:0},taut:{value:0},sheen:{value:0},room:{value:new Ne(1.36,2.17)},dropSpot:{value:new le}},i=new H({vertexShader:Vo,fragmentShader:u0,uniforms:s});this.bars=new Fa(this.scene,s);let n=this.twine=mh();this.thread=fe(this.scene,n.geo,new H({vertexShader:Vo,fragmentShader:u0,uniforms:s,side:so})),this.loop=fe(this.scene,O("grip",ph),i),this.jewel=fe(this.scene,n1(),i,1),this.jewel.setColorAt(0,new pe),this.jewel.visible=!1;let a=new Z(18);a.ball([0,0,0],1,"#ffffff",null,{gloss:.969,emissive:.756}),this.beads=fe(this.scene,a.build(!1),i,12),this.dummy=new Pe,this.color=new pe,this.beads.setColorAt(0,this.color),this.ground=fe(this.scene,new ue(2.76,4.42),new H({vertexShader:hh,fragmentShader:dh,transparent:!0,depthWrite:!1,uniforms:s})),this.ground.position.z=-.17}update(e){this.bars.update(e);let o=e.reel,s=this.uniforms,i=o.centerX,n=o.centerY,a=lh(i-o.ax,o.ay-n),r=o.depth,l=1-.136*r,c=S(e.size,.73,1.04)*o.scale;this.loop.position.set(i,n,.067),this.loop.rotation.set(-.327+.128*r+.316*o.slip,.103*Ct(a*2)+o.turn,a,"ZXY"),this.loop.scale.set(c*l,c*(1+.158*r),c),this.loop.updateMatrix();let f=this.join||(this.join=new B);f.set(0,.242,0).applyMatrix4(this.loop.matrix);let d=.113*o.slip+.0085*Ct(o.angle*5.3);this.twine.place(o.ax,o.ay,f.x,f.y,o.angle*2,d,l,o.cord);let h=ch[e.id][o.note],p=this.jewel,m=o.jewel.x;if(p.visible=m>.018,p.visible){let v=this.dummy,k=o.latch&&!e.reduced,M=e.reduced?0:Ct(e.time*7.43)*.136;v.position.set(i-.005,n,.095),v.scale.setScalar(.674*c*m*(k?1+.074*Ct(e.time*10.1):1)),v.rotation.set(-.129,.269*Ct(a)+M,.116-a*.23+.9*M),v.updateMatrix(),p.setMatrixAt(0,v.matrix),this.color.setRGB(...h),p.setColorAt(0,this.color),p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0}let x=f.x-o.ax,u=f.y-o.ay,g=rh(.001,m0(x,u)),b=this.beads,w=g<.13?0:Da(12,Math.floor(r*12+.275)),z=g/(w+1),y=Da(.0476,z*.483);for(let v=0;v<w;v++){let k=e.time-o.tick[v],M=Ct(ji*S(k/.147)),C=o.latch?.5+.5*Ct(v*1.04+e.time*9.83):0,A=(1-(v+1)/(w+1))*Ct(ji*.5*S(k*18)),q=Ct(ji*A),D=q*d+o.cord.bend(A),G=this.dummy;G.position.set(o.ax+x*A-u/g*D,o.ay+u*A+x/g*D-.023*q,.026*A);let $=o.signal(v),W=y*(1+.26*M+.093*C+.094*$);G.rotation.set(0,0,0),G.scale.set(W,W,W),G.updateMatrix(),b.setMatrixAt(v,G.matrix);let ne=fh[(v+3*e.id)%12],ge=.17*M+.22*C,we=1-$;this.color.setRGB(we*ne[0]+$*h[0]+ge,we*ne[1]+$*h[1]+ge,we*ne[2]+$*h[2]+ge),b.setColorAt(v,this.color)}b.count=w,b.visible=w>0,w&&(b.instanceMatrix.needsUpdate=!0,b.instanceColor.needsUpdate=!0),s.night.value=e.roomTone,s.taut.value=r,s.sheen.value=o.shine,s.room.value.set(Da(1.34,e.room?.side??1.34),Da(2.157,e.room?.floor??2.157)),s.dropSpot.value.set(i+.047,n-.064-.022*r,c,S(1-.532*r))}draw(){let e=this.renderer;e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.cam),e.autoClear=!0}};var{PI:bz,sin:go,cos:Ii}=Math;function vh(t){let e=new Z(11);e.tube([[0,0,.003],[.009,0,.067],[0,0,.116]],.018,"#419541");for(let o of[-1,1])e.ball([o*.058,.003,.043],[.077,.042,.018],"#4eae26",[.237,-.41*o,.144*o],Oe);for(let o=0;o<7;o++){let s=o*V/7+.482;e.ball([Ii(s)*.064,-go(s)*.031,.16+go(s)*.058],[.065,.035,.037],t,[0,-s,0],{gloss:.418,detail:14})}return e.ball([0,-.026,.17],[.054,.053,.054],"#fff2af",null,{detail:16,gloss:.392}),$l(e,0,-.074,.183,.017,.0046),ec(e,0,-.079,.176,.007),ls(e,[.097,-.046,.018],.052,"#fffcef",5),ls(e,[-.078,-.027,.013],.048,"#ff8f95",6),e.build()}function xh(t){let e=new Z(16);function o(s,i,n,a){e.ball([s,i,.04*n],[.04*n,.04*n,.06*n],"#fff0c1"),e.ball([s,i,.093*n],[.077*n,.077*n,.041*n],"#ffe7b3"),e.ball([s,i,.11*n],[.081*n,.081*n,.059*n],a,null,{gloss:.524});for(let r=0;r<5;r++){let l=V*r/5+.415;e.ball([s+.056*n*go(l),i-.056*n*Ii(l),.151*n],[.012*n,.012*n,.009*n],"#fffef0",null,{detail:9})}e.ball([s,i,.167*n],[.02*n,.02*n,.006*n],"#fffef1",null,{detail:12})}return o(-.023,-.018,1.12,"#fe4c36"),o(.106,-.034,.712,t),e.build(!1)}function bh(t){let e=new Z(10);for(let[o,s,i,n]of[[-.037,.002,.22,-.24],[0,.039,.161,.07],[.057,-.01,.183,.32]]){e.tube([[o,s,0],[o-.017,s,i*.56],[o+go(n)*.074,s,i-.019]],.0071,"#569625",{caps:!1,steps:7}),e.ball([o+go(n)*.083,s,i],[.023,.023,.053],"#b56227",[0,n,0]);for(let a=0;a<5;a++){let r=V*a/5;e.ball([o+.041*go(r),s-.04*Ii(r),.043],[.017,.026,.069],a%2?"#62b126":"#73ca31",[.66,0,r,"ZXY"],Oe)}}return ls(e,[.049,-.061,.029],.051,"#ff87b1",5),e.build()}function gh(){let t=new Z(10);ve(t,[0,0,.084],[.618,.038,.063],.014,"#cd7a38");for(let e=-2;e<=2;e++)ve(t,[e*.124,-.021,.085],[.081,.049,e%2?.171:.205],.02,"#ffdd9d",[.019,.016*e,0]),t.ball([e*.124,-.045,.114],.009,"#c27321");return t.build(!1)}function yh(){let t=new Z(16);return N(t,[0,0,.013],.062,.038,.012,"#b36b32"),N(t,[0,0,.108],.026,.22,.012,"#8d451c"),N(t,[0,0,.181],.065,.031,.013,"#b96323"),t.ball([0,0,.236],[.058,.058,.071],"#ffe376",null,{gloss:.931,emissive:2}),t.ball([0,0,.299],[.078,.078,.035],"#e47333"),t.ball([0,0,.335],.021,Kt,null,te),t.build(!1)}function wh(){let t=new Z(12);t.ball([0,0,.044],[.107,.098,.067],"#66b537",null,Oe),t.ball([.046,-.044,.106],[.072,.06,.054],"#ff402b",null,{gloss:.743}),t.ball([.091,-.082,.114],[.036,.033,.029],"#44221b",null,{gloss:.672});for(let e=0;e<5;e++){let o=V*e/5;t.ball([.046+.044*go(o),-.042+.041*Ii(o),.144],.012,"#452315",null,{detail:9})}for(let e of[-1,1])t.tube([[.098+e*.018,-.086,.131],[.121+e*.025,-.109,.165]],.003,"#37201a",{steps:1}),t.ball([.121+e*.025,-.109,.165],.006,"#341b11",null,{detail:7});return t.build()}function kh(t){let e=new Z(10);for(let o=-3;o<=3;o++){let s=.062*o,i=.036*go(2.58*o);e.ball([s,i,.017],[.056,.048,.034],o%2?"#5cbb36":"#56b633",null,Oe),ls(e,[s,i-.014,.039],.046-.008*(o%2),[t,"#fff8d4","#ff708a"][(o+3)%3],5)}return e.build(!1)}function zh(){let t=new Z(12);return t.tube([[0,0,0],[0,0,.493]],.014,"#df8230",{steps:1}),t.ball([0,-.022,.449],.039,"#e57930"),t.build(!1)}function x0(){let t=new Z(11);for(let e=0;e<5;e++){let o=V*e/5;t.ball([.106*Ii(o),0,.106*go(o)],[.116,.026,.05],["#f8596e","#ffd83a","#77d246","#4bbcef","#bb71e8"][e],[.026,-o+.51,.16,"YXZ"],{gloss:.638,detail:16})}return t.ball([0,-.039,0],.053,"#ffca28",null,te),t.build()}function Mh(){let t=new Z(16);return N(t,[0,0,.099],.026,.21,.008,"#99502b"),ve(t,[0,0,.195],[.17,.172,.126],.052,"#e94d49"),ve(t,[0,-.084,.19],[.147,.027,.112],.029,"#ff6b3c"),ve(t,[0,-.102,.217],[.096,.01,.016],.005,"#85320c"),t.tube([[.082,0,.182],[.082,0,.316]],.009,"#b34216",{steps:2}),ve(t,[.119,0,.304],[.074,.018,.047],.008,"#ffbf1a"),t.ball([0,-.105,.172],[.015,.011,.012],"#ffdb35",null,te),t.build(!1)}function Th(){let t=new Z(22);for(let[e,o,s,i,n]of[[.177,0,.831,.133,"#ffbd0c"],[-.174,.025,.887,.134,"#4dd6fa"],[0,-.028,.987,.158,"#ff6f94"]])t.tube([[0,0,.121],[e*.43+.064,o,s*.4],[e,o,s-.085]],.00473,"#b56d37",{steps:19,caps:!1}),t.ball([e,o,s],[i,i,i*1.129],n,null,{gloss:.86}),t.ball([e,o,s-i*1.136],[.026,.026,.026],n),t.ball([e-.061,o-.87*i,s+.055],[.022,.008,.036],"#fff3d1",[0,.44,-.32],{emissive:.936});return t.build(!1)}var Sh=[vh,xh,null,null,bh,gh,yh,wh,kh,zh,Mh,Th],ms=un.map((t,e)=>[Sh[e],...t]);function b0(t,e){return ms[t][0](js[e])}var{sin:$t,cos:Ba,abs:Pz,pow:jz}=Math,Ch=`
attribute vec4 dotAndMix,place;
varying vec2 vPoint;
varying vec4 rgba;
void main(){
  vPoint=position.xy*2.;
  rgba=dotAndMix;
  vec4 p=modelViewMatrix*vec4(place.xyz,1.);
  p.xy+=position.xy*place.w*2.;
  p.z+=.012;
  gl_Position=projectionMatrix*p;
}
`,Ah=`
varying vec2 vPoint;
varying vec4 rgba;
void main(){
  float d=length(vPoint);
  float soft=exp(-5.41*d*d)+.463*exp(-19.*d);
  float hot=1.-smoothstep(.034,.126,d);
  float power=rgba.w;
  vec3 color=mix(rgba.rgb,vec3(1.,.988,.841),hot);
  gl_FragColor=vec4(color,power*(.482*soft+.967*hot)*(1.-smoothstep(.77,.99,d)));
}
`,Xa=class{constructor(e){let o=new jt,s=new ue(1,1);o.setAttribute("position",s.attributes.position),o.index=s.index,this.p=new Ue(new Float32Array(768),4),this.c=new Ue(new Float32Array(768),4),o.setAttribute("place",this.p),o.setAttribute("dotAndMix",this.c);let i=new H({vertexShader:Ch,fragmentShader:Ah,transparent:!0,depthWrite:!1,blending:v1,blendSrc:x1,blendDst:Za,blendSrcAlpha:Za,blendDstAlpha:b1});this.group=new ie(o,i),this.group.frustumCulled=!1,this.group.renderOrder=6,e.add(this.group),o.instanceCount=0;let n=Po(3229);this.bugs=Array.from({length:34},()=>[n()*V,n()*.574+.331,n()*.591+.471,.38+n(),n()*V])}add(e,o,s,i,n,a){a<.003||(this.p.setXYZW(this.count,e,o,s,i),this.c.setXYZW(this.count,n[0],n[1],n[2],a),this.count++)}step(e,o,s,i,n,a){this.count=0;let r=[1,.448,.076],l=[1,.724,.11];if(o>.001){s>6&&(this.add(.019,-.539,.351,.236,r,o*.344),this.add(.019,-.578,.349,.189,l,o*.485)),this.add(-.049,-.167,.281,.189,r,o*.663*i),this.add(.217,.187,.286,.213,r,o*.527*i),this.add(-.278,.579,.286,.213,r,o*.527*i),this.add(-.473,.035,.286,.213,r,o*.527*i);for(let[f,d,h,p,m]of this.bugs){let x=f+.381*$t(.735*p*e+m),u=$t(.681*p*e+f*4.13);this.add($t(x)*h,-Ba(x)*h,.04+d+.084*$t(m+e*p*2.17),.069+.035*p,u>.66?l:[1,.988,.373],o*(.151+.724*u*u))}}for(let f=0;f<s;f++){let d=f*V/12,h=Math.max(0,n?.tones?.[f]?.x||0);if(n&&!n.reduced&&h>.029){let[,p,m,x]=ms[f],u=[.158,.104,0,.453,.168,.117,.264,.102,.063,.417,.224,.92][f],g=x+u,b=u>.3?.128:.092,w=a[f];this.add(p,m-.087,g+h*.154,b*2.09,w,h*.634);for(let z=0;z<5;z++){let y=V*z/5+e*1.173+f,v=b*(1+h*1.53);this.add(p+v*$t(y),m+v*Ba(y),g+.12+h*.071+.049*$t(y*2),.048+.039*h,w,.952*h)}}this.add(.974*$t(d),-.974*Ba(d),-.213,.075+.073*h,a[f],o*.35+h*.91)}let c=n?.stage?.star;if(c&&c.t>0&&c.t<1.371){let f={};for(let d=0;d<21;d++){let h=c.t-d*.0155;if(h<0||h>1)continue;pn(c,h,f);let p=1-d/21,m=Math.min(1,h*9,(1-h)*12),x=.048*(1-p)*$t(d*2.197+7*h);this.add(f.x+x,f.y-x*.5,f.z+.079+.723*x,.067+p*.064,d%5?l:r,m*p*.874)}if(c.t>=1){let d=(c.t-1)/.371;for(let h=0;h<8;h++){let p=h*.785;this.add(.558+.206*$t(p)*d,-.374+.193*Ba(p)*d,.121+(.872+.28*$t(2.7*h))*d*(1-d),.099,[.614,.883,1],(1-d)*1.33)}}}this.group.geometry.instanceCount=this.count,this.c.needsUpdate=this.p.needsUpdate=!0}};var g0=`
attribute vec3 pigment,coat;
varying vec3 vNormal,vPigment,vFinish,vLocal,vWorld;
varying vec3 vSun;
uniform mat4 lightProjection;
void main(){
  vLocal=position;vFinish=coat;
  vec3 n=normal;vPigment=pigment;
  vec4 pos=vec4(position,1.);
  #ifdef USE_INSTANCING
    pos=instanceMatrix*pos;
    mat3 m=mat3(instanceMatrix);
    vec3 size=max(vec3(.0000001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
    n=m*(n/size);
  #endif
  #ifdef USE_INSTANCING_COLOR
    vPigment*=instanceColor;
  #endif
  vWorld=(modelMatrix*pos).xyz;
  vNormal=normalize(normalMatrix*n);
  vSun=(lightProjection*vec4(vWorld,1.)).xyz*.5+.5;
  gl_Position=projectionMatrix*modelViewMatrix*pos;
}
`,y0=`
varying vec3 vNormal,vPigment,vFinish,vLocal,vWorld,vSun;
uniform float time,night,turn,season,lantern,bulb;
uniform int chord;
uniform vec4 wave[4];
uniform vec3 tint[4];
uniform vec3 key;
uniform vec4 pond;
uniform sampler2D occluder,front;
uniform vec2 viewPx,originPx;
uniform float softness;
uniform vec4 ripple,frame,radiance;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){
  vec3 k=fract(vec3(p.xyx)*.1031);
  k+=dot(k,k.yzx+33.33);
  return fract((k.x+k.y)*k.z);
}
float bright(vec3 n,vec3 h,float l){return pow(clamp(dot(n,normalize(h)),0.,1.),l);}
float shade(vec3 p,float k){
  if(min(p.x,p.y)<.01||max(p.x,p.y)>.99)return 1.;
  vec2 stride=vec2(.00358,-.000784);
  mat2 rot=mat2(-.7374,.67549,-.67549,-.7374);
  float cover=0.;
  float slope=.00111+.00135*(1.-max(k,.0));
  float z=p.z-slope*1.22;
  vec2 baseUV=p.xy;
  for(int i=0;i<FILTER_TAPS;++i){
    vec2 a=baseUV+stride*(.432+2.31*float(i)/float(FILTER_TAPS-1))*softness;
    float depth=texture2D(occluder,a).r;
    cover+=smoothstep(.0,.00457,z-depth);
    stride=rot*stride;
  }
  return 1.-cover/float(FILTER_TAPS);
}

// Small-scale contact shading from the depth of the rotating toy itself.
// Work in camera coordinates so tiny windows, feet and fruit share the
// same physical scale, independent of resolution.
float ambient(vec3 n){
  vec2 uv=(gl_FragCoord.xy-originPx)/viewPx;
  vec2 direction=vec2(.874,.486);
  mat2 rot=mat2(-.8788,.47714,-.47714,-.8788);
  float shade=.0;
  for(int i=0;i<FILTER_TAPS;i++){
    float u=float(i)/float(FILTER_TAPS-1);
    float m=.009+.137*u*u;
    vec2 stepXY=direction*m;
    float frontDepth=texture2D(front,uv+stepXY*(viewPx.x/2.76)/viewPx).r;
    float gap=(gl_FragCoord.z-frontDepth)*23.99;
    vec3 delta=vec3(stepXY,gap);
    float radius=dot(delta,delta);
    float incident=max(.0,dot(delta,n)*inversesqrt(max(.00001,radius))-.117);
    shade+=incident*max(.0,1.-radius*33.47);
    direction=rot*direction;
  }
  return min(.463,shade*(1.888/float(FILTER_TAPS)));
}

vec3 tintWater(vec3 c,vec3 n,float v){
  vec2 p=vLocal.xy;
  float t=time;
  float d=length(p-ripple.xy);
  float ring=(1.-smoothstep(.56,1.43,ripple.z))*exp(-19.*abs(d-ripple.z*.29));
  float phase=sin(87.*d-19.*ripple.z);
  float light=sin(53.*p.y+1.673*t+3.*sin(22.*p.x+t*.71));
  light=.49*light+.51*sin(74.*p.y+26.*p.x+2.*cos(32.*p.x-.842*t));
  float crest=smoothstep(.762,.934,light)+ring*(.5+phase*.5);
  c=mix(c,vec3(.98,1.,.99),.633*crest);
  float duck=distance(pond.xy,p*vec2(1.,1.29));
  c*=1.-.26*exp(-154.*duck*duck);
  float wake=exp(-sq((duck-.118-.017*sin(5.*t))*173.));
  c+=v*wake*.29;
  c+=.083*vec3(.25,1.,1.)*light;
  return c;
}
void main(){
  vec3 n=normalize(vNormal);
  vec3 pigment=vPigment;
  float gloss=vFinish.x,ao=vFinish.y,material=vFinish.z;
  float d=dot(n,key);
  float sun=shade(vSun,d);
  float intensity=smoothstep(-.566,.971,d)*(.239+.761*sun);
  float proximity=ambient(n);
  float rim=pow(1.-clamp(n.z,.0,1.),2.78);
  float uplight=smoothstep(-.671,.519,n.y+.31*n.z);
  float metal=step(1.06,gloss);
  float leaf=material< -1.5?1.:0.;
  if(leaf>.5&&pigment.g>max(pigment.r,pigment.b)){
    if(season==1.)pigment=vec3(.91*pigment.r,pigment.g,.43*pigment.g+.92*pigment.b);
    if(season==2.)pigment=vec3(.731*pigment.r+.564*pigment.g,.902*pigment.g,.694*pigment.b);
    if(season==3.)pigment=vec3(.62*pigment.r+.216*pigment.g,.648*pigment.g+.248*pigment.b,.802*pigment.g+.94*pigment.b);
  }
  // The clear top coat has wide bloom and two tighter reflected panels.
  float broad=bright(n,vec3(-.339,.623,.703),11.);
  float hot=bright(n,vec3(-.511,.597,.616),112.);
  float fill=bright(n,vec3(.631,.43,.64),55.);
  float rimLight=bright(n,vec3(.886,.344,.17),9.);
  vec3 bounce=vec3(1.,.69,.339)*(.079*bright(n,vec3(.291,-.633,.68),5.)+.032*(1.-uplight));
  vec3 lower=pigment*vec3(.837,.697,.692);
  lower=lower*(.834+.236*uplight)+.041*vec3(.76,.563,.99)*uplight;
  vec3 lit=min(vec3(1.),pigment*vec3(1.067,1.085,1.061)+vec3(.046,.029,.021));
  vec3 c=mix(lower,lit,intensity);
  c+=bounce*(.39+.61*ao);
  c*=.902+.098*sun;
  if(metal>.5){
    float band=.132+.36*sin(n.y*11.+.829*n.x);
    c=mix(c,pigment*(.934+band),.43);
    c+=.212*exp(-sq((n.y-.436)*21.))*vec3(1.,.892,.529);
  }
  if(leaf>.5){
    c+=vec3(.026,.047,.023)*smoothstep(.3,.97,d)*sun;
    c+=vec3(.055,.079,.021)*rim;
  }
  if(material<-.5&&material>-1.51)c=tintWater(c,n,sun);
  float sheen=(.77*hot+.24*broad)*sun+.389*fill+.28*rimLight+.239*rim;
  c=mix(c,vec3(1.,1.,.944),clamp(.033*broad+gloss*sheen,.0,.982));
  c*=vec3(.169+.831*ao,.074+.926*ao,ao);
  c*=1.-vec3(.844,.967,1.081)*proximity;
  if(material>.9&&material<1.131)c=pigment;
  if(night>.0001){
    vec3 point=(vWorld-frame.xyz)/frame.w;
    vec3 pt=vec3(mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*point.xy,point.z);
    float garden=exp(-sq(length(pt-vec3(.019,-.539,.351))*3.67))*lantern;
    float home=exp(-sq(length(pt-vec3(-.052,-.17,.294))*3.18))*bulb;
    float side=exp(-sq(length(pt-vec3(.226,.169,.26))*3.71))*bulb;
    float back=exp(-sq(length(pt-vec3(-.261,.576,.26))*3.9))*bulb;
    float lamp=(garden*.833+.784*home+.708*side+.773*back)*(.952+.042*sin(2.934*time));
    float moon=bright(n,vec3(-.676,.617,.227),2.);
    float ceiling=smoothstep(.0,.882,n.y);
    vec3 evening=c*vec3(.507,.553,.763)+vec3(.018,.025,.077);
    evening=mix(evening,vec3(.214,.276,.743),.129*uplight);
    evening+=vec3(.214,.268,.392)*(.579*moon+.091*ceiling+.374*rim+.231*sheen);
    evening*=.807+.291*sun;
    evening+=c*vec3(.844,.586,.217)*lamp+.267*vec3(1.,.473,.17)*lamp*lamp;
    evening+=c*vec3(.287,.148,.069)*exp(-sq(length(pt-vec3(.04,-.13,.83))*2.406))*bulb;
    if(metal>.5){
      evening=mix(evening,c*vec3(.942,.819,.819),.692);
      evening+=.224*vec3(.783,.513,.141)*rim;
    }
    if(material>1.821&&material<2.312){
      evening=mix(evening,vec3(1.,.927,.594)+.174*c,.921*max(lantern*garden,bulb));
    }
    if(material>2.62)evening=mix(evening,c+.17,.82);
    if(material<-.5&&material>-1.54)evening+=vec3(.016,.056,.19);
    c=mix(c,evening,night);
  }
  if(radiance.w>.001){
    vec3 delta=(radiance.xyz-vWorld)/frame.w;
    float d=length(delta);
    // From turntable to the camera basis of the surface normals.
    vec3 ray=vec3(delta.x,.48626*delta.y+.87376*delta.z,.48626*delta.z-.87376*delta.y);
    float face=.27+.73*max(0.,dot(n,ray)/max(.00001,d));
    float j=radiance.w*exp(-sq(d*3.96))*face*(.29+.614*night);
    c+=j*vec3(1.,.622,.162);
  }
  if(chord>0){
    vec3 here=(vWorld-frame.xyz)/frame.w;
    for(int i=0;i<4;i++){
      if(i>=chord)break;
      vec4 drop=wave[i];
      vec3 diff=here-vec3(drop.xy,.131);
      float t=drop.z;
      float dist=length(diff);
      float power=drop.w*(1.-smoothstep(.044,.463,t))*smoothstep(-.152,.024,t);
      float center=exp(-sq(dist*3.86));
      float crest=exp(-sq((dist-.072-max(.0,t)*1.71)*17.1));
      vec3 glow=mix(tint[i],vec3(1.,.837,.592),.287);
      c+=(.47*center+.21*crest)*glow*power*(.68+.741*night);
      c=mix(c,vec3(1.,1.,.862),power*.283*crest*center);
    }
  }
  c+=.019*(hash(vLocal.xy*777.+vLocal.z*1519.)-.5);
  gl_FragColor=vec4(c,1.);
}
`,w0=`
varying vec2 plane,ndc;
void main(){
  plane=position.xy;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  ndc=gl_Position.xy;
}
`,k0=rt+`
varying vec2 plane,ndc;
uniform float lift,scale,night;
void main(){
  vec2 q=plane/scale;
  float d=length(q);
  float far=length((q-vec2(.24,.052))*vec2(1.,1.09));
  float x=1.-smoothstep(.806-lift,.976+lift,d);
  float spread=1.-smoothstep(.696,1.194+lift,d);
  float fill=1.-smoothstep(.602,1.564+lift,far);
  float a=(.548*x+.321*spread+.237*fill)/(1.+3.2*lift);
  a*=edgeLight(ndc);
  vec3 c=mix(vec3(.674,.482,.313),vec3(.407,.157,.054),x);
  gl_FragColor=vec4(mix(c,vec3(.037,.034,.077),night),a);
}
`;var{sin:Li,cos:Os,PI:z0}=Math;function M0(t=0){let e=new Z(16),o={gloss:.269},s=[[.001,0],[.26,0],[.296,.012],[.317,.039],[.324,.093],[.323,.278],[.315,.361],[.278,.405],[.001,.409]];e.add(Ie(s,74),[0,0,0],null,["#fff0b6","#fff0d4","#ffe19d","#f4dbf9"][t],null,o),he(e,[0,0,.041],.307,.022,"#ea9b4b"),he(e,[0,0,.337],.299,.021,"#f3b158");let i=Fe;N(e,[0,-.322,.152],.156,.046,.021,"#a8521c",i),N(e,[0,-.349,.152],.132,.021,.006,["#149785","#f9558b","#0ca1a5","#845eda"][t],i,{gloss:.449}),he(e,[0,-.354,.152],.144,.017,"#ffd074",i,{gloss:.343}),he(e,[0,-.358,.152],.126,.0056,["#067262","#b5124d","#13746f","#5829a6"][t],i,{gloss:.466});for(let n=-2;n<=2;n++){let a=n*.046,r=Math.sqrt(.124**2-a*a);e.tube([[a,-.359,.152-r],[a,-.359,.152+r]],.0019,["#057665","#bd2f5d","#127770","#4a278e"][t],{caps:!1,steps:1,sides:5})}N(e,[0,-.361,.203],.042,.012,.005,"#ffae37",i,{gloss:1.06,emissive:2},28),he(e,[0,-.369,.203],.0445,.007,"#fff2b5",i,{gloss:.643},31);for(let n=0;n<2;n++)e.tube([[n*.041,-.369,.203+(1-n)*.04],[-n*.041,-.369,.203-(1-n)*.04]],.0041,"#b06628",{steps:1,caps:!1});e.ball([.082,-.368,.123],.019,"#ffbd14",null,te),ve(e,[0,-.367,.013],[.237,.107,.046],.018,"#ed9959");for(let n of[1.24,-1.24,z0]){let a=(l,c)=>[l*Li(n),-l*Os(n),c],r=[z0/2,0,n,"ZXY"];N(e,a(.326,.207),.103,.041,.017,"#b76926",r),N(e,a(.349,.207),.087,.017,.006,"#ffb73d",r,{gloss:.332,emissive:2}),he(e,a(.358,.207),.089,.011,"#fff4b4",r,{gloss:.535}),ve(e,a(.363,.207),[.019,.014,.172],.006,"#b96727",[0,0,n]),ve(e,a(.363,.207),[.172,.014,.019],.006,"#b96727",[0,0,n]),ve(e,a(.339,.102),[.218,.072,.035],.014,"#e89443",[0,0,n]);for(let l=0;l<4;l++){let c=n+(l-1.5)*.163;e.ball([Li(c)*.375,-Os(c)*.375,.133],[.031,.026,.031],l%2?"#ff9c27":"#ff725a",null,{detail:13})}}return e.build()}function T0(){let t=new Z(19);N(t,[0,0,.011],.366,.077,.035,"#f49823",null,{gloss:.27},71);let o=Ie([[.001,-.008],[.241,-.008],[.343,-.014],[.384,-.023],[.41,-.022],[.43,-.013],[.442,.011],[.436,.044],[.415,.079],[.363,.127],[.31,.17],[.238,.211],[.177,.237],[.12,.253],[.049,.263],[.001,.266]],150,(s,i,n,a,r)=>{let l=Os(10*n+.64),c=.912+.094*l-.017*Os(20*n+1.28),f=s*(1+(c-1)*Math.min(1,s/.342)),d=i-.033*(s/.44)**2.2*l;return[f*Li(n),-f*Os(n),d]});t.add(o,[0,0,0],null,s=>Le("#ff9221","#ffda22",(s.z+.061)*3.08),null,{gloss:.458});for(let s=0;s<10;s++){let i=V*s/10-.064,n=Li(i),a=-Os(i),r=.107+Li(i+.38)*.011;t.ball([n*.235,a*.235,r],[.122,.242,.095],s%2?"#ffd32a":"#ffcb1c",[.537,0,i,"ZXY"],{gloss:.458,detail:24})}return t.build()}function Ph(){let t=new Z(22);t.ball([0,0,.06],[.192,.191,.166],r=>Le("#d99b59","#fff5d0",S((r.z+.374)*2.872)),null,{gloss:.382,detail:32});for(let r of[-1,1])t.ball([.107*r,-.15,.119],[.026,.007,.016],"#ff947b",[-.32,0,.54*r],{detail:14});t.ball([.1,-.162,.123],[.003,.0027,.006],"#ffedcf",[-.27,.246,.221],{gloss:.3,emissive:1}),t.ball([.113,-.154,.122],[.003,.0027,.005],"#ffedcf",[-.27,.454,.361],{gloss:.3,emissive:1}),t.tube([[-.032,-.178,.119],[-.017,-.182,.094],[.008,-.184,.091],[.032,-.18,.124]],.007,"#351708",{gloss:.34,steps:16});let e=t.build(),o=new Z(15);o.ball([0,0,0],[.017,.0149,.0217],"#33170e",null,{gloss:.91}),o.ball([-.004,-.0127,.01],.0051,"#fffdf4",null,{detail:9,emissive:1});let s=o.build(),i=new Z(16);i.ball([0,0,0],[.021,.006,.013],"#451613",null,{gloss:.238}),i.ball([0,-.005,-.007],[.012,.003,.004],"#fa7c73",null,{gloss:.163});let n=new Z(17);n.tube([[0,0,-.005],[-.008,.013,.042],[.02,0,.088]],.0144,"#619621",{steps:11});let a=[-1,1].map(r=>{let l=new Z(18);return l.ball([r*.067,0,.047],[r>0?.107:.094,r>0?.057:.048,.031],r>0?"#64c334":"#95d53d",[.28,r>0?-.578:.615,r>0?.257:-.139],Oe),l.build(!1)});return[e,s,i.build(!1),n.build(!1),...a]}function S0(t,e){let o,s=d=>O("sprout"+d,()=>(o??(o=Ph()))[d]),i=e(t,s(0),0,0,.233),n=s(1),a=e(i,n,-.067,-.158,.147),r=e(i,n,.067,-.158,.147);a.rotation.x=r.rotation.x=-.32;let l=e(i,s(2),0,-.184,.104);l.rotation.x=-.276,l.visible=!1;let c=e(i,s(3),0,0,.203),f=[e(c,s(4),0,0,.011),e(c,s(5),.016,.016,.011)];return{head:i,left:a,right:r,mouth:l,twig:c,petals:f}}function C0(t,e,o,s,i,n){let{head:a,left:r,right:l,mouth:c,twig:f,petals:d}=t;a.rotation.set(-.077-e.dip,e.sway,e.yaw.x-o-.309-i,"ZXY"),a.position.z=.233+e.hop,a.scale.set(e.width,e.width,e.height/(1-.744*s)),r.scale.set(1+.1*e.left,1-.204*e.left,1-.766*e.left),l.scale.set(1+.1*e.right,1-.204*e.right,1-.766*e.right),c.visible=e.openness>.143,c.scale.set(1,1,e.openness),f.rotation.set(.193*n,e.wave,0),d[0].rotation.y=e.tip,d[1].rotation.y=-e.tip*.853}var{sin:xt,cos:At,PI:Ra}=Math;function Ih(){let t=new Z(15);N(t,[0,0,.005],.371,.085,.041,"#df3c52",null,{gloss:.573},71);let e=En(!1,_);t.add(e,[0,0,.012],[.446,.446,.312],s=>Le("#e42754","#ff819e",s.z),null,{gloss:.942});for(let s=0;s<22;s++){let i=s*V/22;t.ball([.396*xt(i),-.396*At(i),.018],[.063,.063,.056],s%2?"#fff0d9":"#ffdfae")}let o=["#ffe409","#fff2c7","#6deaff","#ff96da"];for(let s=0;s<39;s++){let i=s/39*V,{cols:n,rows:a}=e.userData,r=Math.round((41+11*xt(i*9.7+.734))*(a-1)/84),l=Math.floor(s/39*n)+n*r,c=new B().fromBufferAttribute(e.attributes.position,l);t.ball([.446*c.x,.446*c.y,.012+.312*c.z],[.027,.009,.011],o[s%4],[0,.68*xt(6.41*i),i,"ZXY"],{detail:9,casts:!1})}return t.build()}function Lh(){let t=new Z(20);return t.add(Wn(_),[0,0,0],.593,"#fff0d8",null,{gloss:.251}),t.build(!1)}function A0(){let t=new Z(20);t.add(Nn(_),[0,0,0],.593,s=>Le("#cc0e33","#ff4361",.48+s.z*2),null,{gloss:1.05,emissive:3}),t.add(Mi(_),[0,0,0],.635,"#438534");let e=Hn(_),o=e.index.array;for(let s=0;s<o.length;s+=3){let i=o[s];o[s]=o[s+1],o[s+1]=i}return e.computeVertexNormals(),t.add(e,[0,0,0],.734,"#85cc3f",null,Oe),t.build(!1)}function Fh(){let t=new Z(19),e=Ie([[1e-4,0],[.332,0],[.356,.029],[.352,.052],[.278,.056],[.235,.253],[.201,.31],[.001,.316]],63);t.add(e,[0,0,0],null,"#ffebb5"),he(t,[0,0,.029],.338,.024,"#f28a29"),he(t,[0,0,.078],.277,.0139,"#dda03b"),he(t,[0,0,.213],.248,.0093,"#ee9a41");for(let s of[-1.29,1.29,Ra]){let i=[Ra/2,0,s,"ZXY"];N(t,[.255*xt(s),-.255*At(s),.158],.056,.045,.009,"#ffc032",i,{gloss:.521,emissive:2},31),he(t,[.277*xt(s),-.277*At(s),.158],.053,.009,"#8c4421",i,{},29)}let o=Ie([[.001,-.016],[.274,-.016],[.312,0],[.309,.031],[.261,.061],[.198,.148],[.107,.219],[.023,.261],[.001,.263]],78,(s,i,n)=>{let a=s*(1+.039*At(n*12));return[a*xt(n),-a*At(n),i]});return t.add(o,[0,0,.245],null,s=>Le("#098594","#62dad0",s.z*3.74),null,{gloss:.476}),he(t,[0,0,.249],.305,.014,"#98ecdc"),t.ball([0,0,.516],.041,"#ffbf13",null,te),t.tube([[0,0,.541],[0,0,.646]],.009,"#e28d17",{steps:2}),ve(t,[.076,0,.608],[.148,.027,.077],.012,"#ff5c4c"),N(t,[0,-.303,.217],.06,.217,.021,"#ad6127",Fe),t.build(!1)}function Dh(){let t=new Z(14);for(let e=0;e<4;e++){let o=V*e/4,s=[0,-o,0],i=(n,a,r=0)=>[n*At(o)-a*xt(o),r,n*xt(o)+a*At(o)];ve(t,i(.192,0),[.389,.037,.036],.016,"#a55322",s),ve(t,i(.247,.041),[.259,.047,.113],.019,"#fff4d7",s),ve(t,i(.249,.086,.0015),[.29,.054,.019],.009,"#f49c2e",s),ve(t,i(.222,0,-.015),[.335,.035,.023],.009,"#feae36",s);for(let n of[.141,.21,.279,.348])ve(t,i(n,.042,-.015),[.014,.024,.107],.006,"#e78d2f",s)}return N(t,[0,-.002,0],.081,.093,.019,"#cb7132",Fe),t.ball([0,-.047,0],[.068,.057,.068],Kt,null,te),t.build(!1)}function Vh(){let t=new Z(16);N(t,[0,0,.006],.363,.092,.038,"#6144a7",null,{gloss:.761},82),he(t,[0,0,.031],.353,.014,Kt,null,te);let e=Ie(Array.from({length:28},(o,s)=>{let i=s/27*Ra*.4997;return[.318*At(i),.019+.293*xt(i)]}),78);t.add(e,[0,0,.025],null,o=>Le("#374aa6","#998aff",o.z*3.36),null,{gloss:.816});for(let o=0;o<12;o++){let s=V*o/12;t.tube([[.311*xt(s),-.311*At(s),.044],[.317*xt(s),-.317*At(s),.223],[.173*xt(s),-.173*At(s),.337],[0,0,.34]],.0061,"#ffca5d",{caps:!1,steps:19,sides:6}),t.ball([.296*xt(s+.246),-.296*At(s+.246),.137],.018,"#ffe66d",null,{detail:10,emissive:2})}return t.ball([0,0,.336],[.089,.089,.067],"#ffd346",null,te),N(t,[0,0,.396],.04,.144,.021,Kt,null,te),t.build(!1)}function Bh(){let t=new Z(19),e=[0,Ra*.5,0];return N(t,[.044,0,0],.078,.351,.021,"#6173ed",e,{gloss:.47}),N(t,[.215,0,0],.103,.207,.034,"#8a60e7",e),N(t,[.294,0,0],.115,.077,.019,"#ffc75d",e,te),t.ball([.336,0,0],[.043,.097,.097],"#31c6ec",null,{gloss:.937,emissive:2,detail:23}),he(t,[.337,0,0],.101,.012,"#ffce4a",e,te),N(t,[-.109,0,0],.094,.057,.016,"#f2a63b",e,te),N(t,[-.186,0,0],.052,.121,.012,"#4b3193",e),N(t,[-.246,0,0],.067,.032,.014,"#f5b83e",e,te),N(t,[.117,0,0],.098,.048,.019,"#ffe891",e,te),t.build(!1)}function q0(){return new Z(12).ball([0,0,0],[1,.517,.224],"#ffffff",null,{gloss:.663,emissive:3}).build(!1)}function P0(){let t=new Z(14);t.add(da(),[0,0,0],1,e=>Le("#ff9112","#ffea3a",.56+.663*e.y),null,{gloss:.807,emissive:3});for(let e of[-1,1])t.ball([e*.217,.017,.377],[.062,.12,.044],"#422018",null,{gloss:.264}),t.ball([e*.349,-.114,.353],[.109,.069,.036],"#ff7847",null,{gloss:.34,emissive:3});return t.build(!1)}var Xh=[T0,Ih,Fh,Vh],Rh=[null,Lh,Dh,Bh];function j0(t){return Xh[t]()}function I0(t){return Rh[t]?.()}var L0=[[0,0,0],[0,-.007,.311],[0,-.369,.222],[0,0,.468]];var{sin:eo,cos:Zo,PI:PM}=Math,Es=[.433,-.305];function f1(t,e,o=0){let s=(1+.118*eo(3*e+.212)+.078*Zo(2*e))*t;return[s*eo(e),-s*Zo(e)*.812,o]}function F0(){let t=new Z(10),e=Ie([[1e-4,-.002],[.206,-.002],[.281,-.002],[.339,.012],[.352,.025],[.341,.037],[.32,.041],[.295,.034],[.282,.024],[1e-4,.017]],91,(s,i,n)=>f1(s,n,i));t.add(e,[0,0,0],null,"#81be30",null,Oe);let o=Ie([[1e-4,.013],[.258,.013],[.309,.023],[.306,.033],[.289,.035],[.238,.036],[.182,.036],[.093,.036],[.004,.036],[1e-4,.036]],86,(s,i,n)=>f1(s,n,i));t.add(o,[0,0,0],null,s=>{let i=Math.hypot(s.x,s.y*1.236);return Le("#29a6ed","#5df8f5",Math.pow(S(i/.341),1.61))},null,{gloss:.887,emissive:-1});for(let[s,i,n]of[[-.196,.037,.042],[-.142,.12,.035],[.182,-.113,.059],[.103,-.146,.04]])t.ball([s,i,.039],[n,n*.97,.009],"#81ca33",null,{gloss:.561});ls(t,[.175,-.114,.048],.044,"#ff8ab2",6);for(let[s,i]of[[.691,.062],[.944,.044],[-1.83,.056],[-1.622,.04],[2.739,.043],[2.925,.046],[2.46,.031]])t.ball(f1(.335,s,.033),[i,i*.79,i*.59],s>0?"#f6cc85":"#efd296",null,{detail:14});return t.build(!1)}function D0(){let t=new Z(19);t.ball([0,.018,.021],[.076,.092,.057],"#ffca1d",null,{gloss:.647}),t.ball([0,.083,.047],[.046,.051,.027],"#ffd63b",[.536,0,.12]),t.ball([0,-.043,.082],[.069,.068,.064],"#ffd325",null,{gloss:.537});for(let e of[-1,1])t.ball([e*.062,.017,.037],[.025,.056,.027],"#ffa911",[.274,0,.12*e]),t.ball([e*.041,-.093,.093],.0086,"#260f08",null,{detail:11,gloss:.834}),t.ball([e*.042-.0014,-.098,.098],.00229,"#ffffff",null,{detail:7,emissive:.99});return t.ball([0,-.11,.07],[.033,.031,.015],"#ff660e",null,{gloss:.7}),t.build()}function h1(t=0,e=0){let o=new Z(17);o.tube([[0,.004,-.009],[.028,0,.146],[-.033,.026,.317],[0,0,.401]],.044,"#a24d23",{steps:18,sides:13}),o.tube([[.013,0,.161],[.036,.017,.223],[.101,0,.287]],.023,"#9d5328"),o.tube([[0,0,.213],[-.06,-.009,.263],[-.087,-.028,.341]],.021,"#935025");let i=[[["#de5059","#f97992","#ff95ac","#ffb8a7"],["#3d9d37","#6dbe35","#7fc33c","#93ca28"]],[["#317fac","#58c6bc","#83e6d9","#b2f0bc"],["#b2548d","#e673a0","#ff8b9b","#ffa7b1"]],[["#c86422","#ff8848","#ffa131","#ffd331"],["#478d32","#87b030","#a0bc26","#bfd844"]],[["#99489d","#c864cf","#e586ee","#ffbded"],["#3d5ed5","#5b89e2","#5eacca","#8acced"]]][e][t%2],n=[[.002,.014,.37,.235,0],[-.125,-.041,.398,.139,2],[.138,-.026,.449,.15,1],[.089,.134,.418,.146,2],[-.077,.124,.456,.161,1],[-.085,.048,.543,.155,3],[-.013,-.108,.514,.161,2],[.041,.009,.611,.145,3],[.108,-.073,.529,.129,2],[.078,-.151,.419,.105,1]];for(let[a,r,l,c,f]of n)o.ball([a,r,l],[c*1.074,c,.933*c],i[f],null,{...Oe,detail:22});for(let a=0;a<9;a++){let r=V*a/9,l=.237+.02*eo(r*3.2),c=.411+.11*eo(2*r+1.324),f=l*eo(r),d=-l*Zo(r);if(t%2)o.ball([f,d,c],.047,["#ff7527","#df1d44","#f64d2b","#ffd43a"][e],null,{gloss:.542,detail:14}),o.ball([f+.012,d,c+.043],[.029,.018,.011],"#4b9e28",[0,-.471,.69],{detail:9});else{for(let h=0;h<5;h++){let p=V*h/5;o.ball([f+.031*Zo(p)*Zo(r),d+.031*Zo(p)*eo(r),c+.031*eo(p)],.0218,"#fff1df",null,{detail:9,gloss:.376,casts:!1})}o.ball([f+.007*eo(r),d-.007*Zo(r),c],.019,"#ffcb18",null,{detail:10})}}return o.build()}function V0(){let t=new Z(16),e=[[-.089,-.198,.132],[-.109,-.312,.122],[-.15,-.428,.109],[-.201,-.534,.114],[-.227,-.648,.104],[-.224,-.752,.112],[-.182,-.853,.116]];for(let[n,a,r]of e)t.ball([n,a,.004],[r,r*.476,r*.238],a<-.657?"#ffda91":"#ffdd9c",[0,.009,.285*eo(a*8.57)],{gloss:.227,detail:18,ground:!0});let o=[[-.661,.096,.234,.172],[-.5,.485,.157,.183],[-.404,.677,.166,.141],[.717,.318,.143,.13],[.164,.767,.242,.146],[.564,.546,.169,.123],[.62,-.554,.116,.076],[.047,-.867,.076,.048],[-.713,-.444,.154,.104]],s={...Oe,ground:!0};for(let[n,a,r,l]of o)t.ball([n,a,0],[r,r,l],a>.02?"#71b933":"#97d636",null,s),t.ball([n+r*.727,a-.047,0],[r*.713,r*.644,l*.69],"#74bd31",null,s),t.ball([n-r*.344,a-r*.676,0],[r*.644,r*.629,l*.59],"#43ab44",null,s);let i=Po(3321);for(let n=0;n<36;n++){let a=V*(n+i())/36,r=.826+.11*i(),l=r*eo(a),c=-r*Zo(a);if(l<-.107&&l>-.309&&c<-.44)continue;let f=i()*V,d=.034+.042*i();t.ball([l,c,.006],[d,.034,.017],n%2?"#8ec830":"#a4d83d",[0,-.056,f],{...Oe,detail:10});for(let h=0;h<2;h++){let p=i()*.075-.037;t.ball([l+p,c+.018,.013],[.016,.019,d*.476],h===0?"#6bb62d":"#88c832",[i()*.6,i()*1.04-.52,f],{...Oe,detail:8})}}return t.build(!1)}var{sin:ee,cos:ot,PI:d1,max:to,min:Zh,exp:Yh}=Math,_h=t=>Object.fromEntries(Object.entries(t).map(([e,o])=>[e,{value:o}])),vs=1.063,p1=.169,{groundZ:Qh,baseZ:B0}=c1,X0=js.map(Ce),Oh=t=>1-(1-S(t))**3;function Eh(t){return t<0?0:t>.86?1:1-Yh(-6.74*t)*ot(14.3*t)}var U0=["#ffc729","#ff6a92","#3fbbff","#ff722a","#ae84ff","#80da45"],u1=Array.from({length:12},(t,e)=>Ce(U0[e%6]));function xs(t,e=0,o=0,s=0){let i=new be;return i.position.set(e,o,s),t.add(i),i}var R0=new B(-3.536,-1.26,5.589),Ua=class{constructor(e,o=!0,s=!1){if(this.assembly=this.assemble(e,o),!s)for(;!this.assembly.next().done;);}*assemble(e,o){this.renderer=e,this.scene=new ye,this.scene.matrixWorldAutoUpdate=!1;let s=this.cam=new Ge(-1.38,1.38,1.38,-1.38,.01,24);s.up.set(0,0,1),s.position.set(0,-5*ee(vs),p1+5*ot(vs)),s.lookAt(0,0,p1),s.updateMatrixWorld();let i=this.lightCam=new Ge(-1.632,1.632,1.632,-1.632,.127,10);i.position.copy(R0),i.up.set(0,0,1),i.lookAt(0,0,.191),i.updateMatrixWorld();let n=o?1024:et?448:576,a=this.target=new Pt(n,n,{format:_a,minFilter:Ws,magFilter:Ws,depthTexture:new Qa(n,n,Ya)});this.depth=new P1({side:Bi,colorWrite:!1});let r=o?704:et?320:432;this.depthBuffer=new Pt(r,r,{format:_a,minFilter:Ws,magFilter:Ws,depthTexture:new Qa(r,r,Ya)}),this.vars={boundaries:new le(1.37,1.37,1.37,0),key:R0.clone().sub(new B(0,0,.19)).transformDirection(s.matrixWorldInverse),lightProjection:new ys().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),frame:new le(0,0,0,1),viewPx:new Ne,originPx:new Ne,radiance:new le(0,0,0,0),pond:new le,ripple:new le(0,0,5,0)},this.uniforms=_h({...this.vars,wave:Array.from({length:4},()=>new le),tint:Array.from({length:4},()=>new B),chord:0,time:0,night:0,lift:0,scale:1,turn:0,season:0,lantern:0,bulb:1,softness:1,occluder:a.depthTexture,front:this.depthBuffer.depthTexture}),this.mat=new H({vertexShader:g0,fragmentShader:y0,uniforms:this.uniforms,defines:{FILTER_TAPS:o?16:et?8:12}});let l=this.scene;this.floor=new ie(new ue(5.8,7.6),new H({vertexShader:w0,fragmentShader:k0,uniforms:this.uniforms,transparent:!0,depthWrite:!1})),this.frame=xs(l),this.floor.position.z=B0,this.frame.add(this.floor),this.base=xs(this.frame),this.disc=xs(this.base),this.top=xs(this.disc,0,0,Qh),this.touch=new Ia,this.cast=new j1,this.point=new Ne,this.projected=new B,this.emitter=new B,this.targets=[],this.lastScore=null,this.tint=u1.slice(),this.color=new pe,this.place=(c,f,d=0,h=0,p=0)=>{l0(f);let m=fe(c,f,this.mat);return m.position.set(d,h,p),m},yield,this.musical=new La(this.frame,this.mat,this.uniforms,vs),this.stand=this.place(this.disc,O("stand",a1)),yield,this.belt=this.place(this.disc,O("settings",r1)),this.gems=fe(this.disc,O("jewel",l1),this.mat,12),this.gems.setColorAt(0,this.color),this.dummy=new Pe,yield,this.key=this.place(this.base,O("eyelet",v0)),this.pull=new Va(e),this.room=xs(this.top,-.154,.204,0),this.room.rotation.z=.282,this.variants=[],this.sculpting=new Map,yield,yield*this.newTheme(0),this.select(0),yield,this.pond=this.place(this.top,O("pond",F0),...Es),this.duck=this.place(this.top,O("duck",D0),.427,-.294,.051),yield,this.path=this.place(this.top,O("path",V0)),yield,this.bee=new Zs(this.top,this.mat),this.bee.root.scale.setScalar(.469),yield,this.ornaments=[];for(let[c,f]of ms.entries()){let[,d,h,p,m]=f;if(c===2){this.ornaments.push(this.bee.root);continue}if(c===3){this.ornaments.push(this.orchard);continue}let x=xs(this.top,d,h,p);x.rotation.z=m;let u=this.place(x,O("prop"+c,()=>b0(c,c%6)));if(c===0||c===1||c===8){let g=u.geometry.attributes.pigment,[b,w,z]=X0[c%6],y=[];for(let v=0;v<g.count;v++)Math.abs(g.getX(v)-b)+Math.abs(g.getY(v)-w)+Math.abs(g.getZ(v)-z)<.002&&y.push(v);x.paint=v=>{for(let k of y)g.setXYZ(k,...v);g.needsUpdate=!0}}this.ornaments.push(x),yield}this.wheel=this.place(this.ornaments[9],O("spinner",x0),0,-.042,.449),yield,this.accents=new Map,yield*this.newPieces(0),this.extraPieces(0),yield,this.lights=new Xa(this.disc),this.set(0,11,0)}*assembleOnce(e,o){this.sculpting.has(e)||this.sculpting.set(e,o());let s=this.sculpting.get(e);for(;!s.next().done;)yield;this.sculpting.delete(e)}*newPieces(e){this.accents.has(e)||(yield*this.assembleOnce("pieces"+e,()=>this.makePieces(e)))}*makePieces(e){if(!this.accents.has(e)){let o=(r,l,c,f,d,h)=>{let p=this.place(this.ornaments[r],O("trinket"+(e*12+r),()=>oa(e*12+r,!0)),c,f,d);return p.visible=!1,p.scale.setScalar(l),p.rotation.set(-.17,0,h,"ZXY"),p},s=o(4,.104,.031,0,.341,.073);yield;let i=o(5,.301,-.019,.012,.341,2.99);yield;let n=o(8,.087,.019,-.012,.131,-.187);yield;let a=o(10,.069,-.01,-.112,.219,.005);this.accents.set(e,[s,i,n,a])}}extraPieces(e){if(this.gardenToys&&this.gardenToys.forEach(o=>o.visible=!1),!this.accents.has(e)){let o=this.newPieces(e);for(;!o.next().done;);}this.gardenToys=this.accents.get(e),this.gardenToys.forEach(o=>o.visible=!0)}*newTheme(e){this.variants[e]||(yield*this.assembleOnce("theme"+e,()=>this.makeTheme(e)))}*makeTheme(e){if(!this.variants[e]){let o=this.place(this.room,O("house"+e,()=>M0(e)));o.visible=!1,yield;let s=this.place(this.room,O("roof"+e,()=>j0(e)),0,0,.386);s.visible=!1,yield;let i=O("mobile"+e,()=>I0(e)),n=i?this.place(s,i,...L0[e]):xs(s);if(e===0&&(this.seed=S0(n,this.place)),e===1&&(this.cherry=this.place(s,O("berry",A0),.003,-.03,.546)),e===2){let l=this.flakes=fe(this.top,O("flake",q0),this.mat,mi.length);l.visible=!1,l.count=0;for(let[c,f]of mi.entries())l.setColorAt(c,new pe(...Ce(f)))}e===3&&(this.star=this.place(this.top,O("shootingStar",P0)),this.star.visible=!1),yield;let a=this.place(this.top,O("tree0"+e,()=>h1(0,e)),-.721,.287,.058);a.visible=!1,yield;let r=this.place(this.top,O("tree1"+e,()=>h1(1,e)),.572,.341,.039);r.visible=!1,r.scale.setScalar(.882),this.variants[e]=[o,s,a,r,n]}}select(e){if(this.theme!==e){if(this.v&&this.v.forEach(o=>o.visible=!1),this.flakes&&(this.flakes.visible=!1),this.star&&(this.star.visible=!1),this.theme=e,this.uniforms.season.value=e,!this.variants[e]){let o=this.newTheme(e);for(;!o.next().done;);}[this.door,this.roof,this.tree,this.orchard,this.mobile]=this.v=this.variants[e],this.v.forEach(o=>o.visible=!0),this.ornaments&&(this.ornaments[3]=this.orchard,this.extraPieces(e))}}set(e,o,s,i=0){this.withString=!1,this.key.visible=!1;let n=this.uniforms;n.time.value=s,n.night.value=i,n.turn.value=e,this.disc.rotation.z=e,n.lantern.value=o>6?1:0,this.lights.step(s,i,o,n.bulb.value,null,u1),this.bee.pose(.422+.133*ee(s*1.71),-.247,.537+.06*ot(s*2.651),-.63,ee(s*34));let a=.124*ee(s*1.39),r=.072*ee(2.78*s);this.duck.position.set(Es[0]+a,Es[1]+r,.056+.006*ee(4.347*s)),this.duck.rotation.set(.071*ee(s*2.61),.08*ot(s*3.6),-.487+.743*ee(s*1.91)),this.vars.pond.set(a,r*1.29,0,0);let l=this.dummy;for(let c=0;c<o;c++){let f=c*V/12;l.position.set(ee(f)*.943,-ot(f)*.943,-.211),l.rotation.z=f,l.scale.setScalar(1),l.updateMatrix(),this.gems.setMatrixAt(c,l.matrix),this.gems.setColorAt(c,new pe(...Ce(U0[c%6])))}this.gems.instanceMatrix.needsUpdate=!0,this.gems.instanceColor&&(this.gems.instanceColor.needsUpdate=!0),this.gems.count=o,this.ornaments.forEach((c,f)=>c.visible=f<o),this.wheel.rotation.y=s*.658,this.theme===1&&(this.mobile.rotation.y=.054*ee(s*2.4)),this.theme===2&&(this.mobile.rotation.y=-.448+s*.846),this.theme===3&&this.mobile.rotation.set(0,-.531+.106*ot(s*2),-.703+.395*ee(s*1.4),"ZYX")}*programs(){let e=this.renderer,o=this.pull;for(let a of[this.stand,this.gems,this.floor])e.compile(a,this.cam,this.scene),yield;let s=e.getRenderTarget(),i=this.stand.material,n=this.gems.material;try{e.setRenderTarget(this.target),this.stand.material=this.gems.material=this.depth,e.compile(this.stand,this.cam,this.scene),e.compile(this.gems,this.cam,this.scene)}finally{this.stand.material=i,this.gems.material=n,e.setRenderTarget(s)}yield;for(let a of[o.loop,o.thread,o.ground,o.beads,o.bars.caps,o.bars.sill,o.bars.shadow])e.compile(a,o.cam,o.scene),yield;e.compile(this.lights.group,this.cam,this.scene)}*primeGardens(e){for(let o of _i(e,et))yield*this.newTheme(o),yield*this.newPieces(o)}draw(e){e&&this.update(e);let{scene:o,renderer:s}=this,i=s.getViewport(this.region??(this.region=new le));this.vars.viewPx.set(i.z,i.w),this.vars.originPx.set(i.x,i.y);let n=2.76*this.vars.viewPx.y/this.vars.viewPx.x;if(this.extent!==n){this.extent=n;for(let r of[this.cam,this.pull.cam])r.bottom=1.38-n,r.updateProjectionMatrix()}o.updateMatrixWorld(),this.lights.group.visible=!1,this.floor.visible=!1,o.overrideMaterial=this.depth;let a=s.autoClearColor;try{s.autoClearColor=!1,s.setRenderTarget(this.target),s.render(o,this.lightCam),s.setRenderTarget(this.depthBuffer),s.render(o,this.cam)}finally{s.autoClearColor=a,s.setRenderTarget(null),this.floor.visible=!0,this.lights.group.visible=!0,o.overrideMaterial=null}s.render(o,this.cam),this.withString&&this.pull.draw(),e&&window.positionWeather?.(this.top,this.cam,this.extent||2.76)}pick(e,o){this.point.set(e/1.38,1-(1.38-o)*2/(this.extent||2.76)),this.cast.setFromCamera(this.point,this.cam);let s=this.targets;s.length=0,this.base.traverseVisible(a=>{a.isMesh&&a!==this.lights.group&&s.push(a)});let i=this.touch.closest(s,this.cast);if(!i)return null;let n=i.object;for(;n&&n!==this.base;){if(n===this.key)return{part:"key"};if(n===this.gems)return{part:"souvenir",j:i.instanceId};if(n===this.star||n===this.room)return{part:"home"};if(n===this.tree)return{part:"tree"};if(n===this.duck||n===this.pond){let r=this.pond.worldToLocal(i.point);return{part:n===this.duck?"duck":"pool",u:r.x,v:r.y}}let a=this.ornaments.indexOf(n);if(a!==-1)return{part:"souvenir",j:a};n=n.parent}return{part:"body"}}project(e){let o=this.projected;if(e<0||e>=this.ornaments.length)return[0,0];let s=this.ornaments[e];return o.set(0,0,e===11?.898:e===2?0:e===3?.38:ms[e][5]),s.localToWorld(o),o.project(this.cam),[o.x*1.38,1.38-(1-o.y)*(this.extent||2.76)*.5]}paint(e){this.lastScore=e.notes;for(let o=0;o<e.count;o++){let s=this.tint[o]=X0[Zi(e.notes[o])]||u1[o];this.ornaments[o].paint?.(s)}}update(e){this.theme!==e.id&&this.select(e.id),e.notes!==this.lastScore&&this.paint(e);let o=e.reduced?0:1,s=o*e.time,i=this.uniforms;at(this.vars.boundaries,e.room,1.38,Math.max(1.38,-this.cam.bottom));let n=e.reel,a=n.squeeze,r=e.launchHeight;this.withString=!0,this.key.visible=!0,i.time.value=s,i.night.value=e.roomTone,i.turn.value=e.loadTurn,i.lift.value=e.lift,i.scale.value=1,i.lantern.value=e.count>6?1:0,i.bulb.value=S(e.bulb.x,.77,1.28),this.disc.rotation.z=e.loadTurn-.415*(e.carry||0);let l=e.tableShift;this.frame.position.set(n.x,l*ot(vs),p1*(1-e.scale)+l*ee(vs)),this.frame.scale.setScalar(e.scale),this.vars.frame.set(n.x,l*ot(vs),this.frame.position.z,e.scale),this.base.rotation.y=o*e.lean.x+.023*ee(n.angle)*a,this.base.position.z=e.lift+(1-e.zScale)*B0,this.base.scale.set(1,1,e.zScale),this.pull.update(e),this.musical.paint(e);let c=e.stage,f=c.pulse;this.room.scale.set(1-f*.53,1-f*.53,1+f),this.roof.rotation.y=c.lean,this.roof.rotation.z=c.yaw,this.roof.position.z=c.height,this.tree.scale.set(1+.076*a,1+.076*a,1-.214*a+.171*r),this.tree.rotation.y=o*(e.tree.x+.008*ee(s*1.67)),this.tree.rotation.x=o*(e.tree.x*.551),this.wheel.rotation.y=e.wheel-n.crank*7.863;let[d,h,p,m]=this.gardenToys,x=o*to(0,e.tones[4].x);if(d.position.z=.331+.031*ee(s*4.17)+.081*x,d.rotation.z=.173*ee(s*2.04),d.rotation.y=.262*ee(s*3.461),d.scale.x=.108-.032*ee(s*15.5),h.rotation.y=.046*ee(s*2.4),p.position.x=.014+.102*ee(s*.693),p.rotation.y=.077*ot(s*6.791),m.rotation.x=-.549+.153*ee(s*2.1)+.297*o*e.tones[10].x,m.position.z=.196+.052*to(0,e.tones[10].x)*o,this.theme===0&&C0(this.seed,e.bud,this.disc.rotation.z,-f,this.roof.rotation.z,a),this.theme===1){let y=.054*ee(s*2.4),v=c.squish-.226*a;this.mobile.rotation.y=y,this.mobile.scale.set(1-.39*v,1-.39*v,1+v),this.cherry.position.set(.003+.235*ee(y)+c.sway,-.03,.546+.235*v+c.jump),this.cherry.rotation.set(0,y+c.roll,.33*ee(2*c.roll)),this.cherry.scale.set(1-.242*v,1-.242*v,1+.46*v)}if(this.theme===2){this.mobile.rotation.y=c.fan;let y=this.flakes,v=this.dummy;if(y.visible=c.id===2&&!c.landed,y.visible){y.count=c.petals.length;for(let[k,M]of c.petals.entries())v.position.set(M.x||0,M.y||0,M.z||0),v.rotation.set(M.pitch||0,(M.roll||0)*.631,M.roll||0,"ZXY"),v.scale.setScalar(to(1e-5,M.w)),v.updateMatrix(),y.setMatrixAt(k,v.matrix);y.instanceMatrix.needsUpdate=!0}}if(this.vars.radiance.w=0,this.theme===3){this.mobile.rotation.set(0,-c.pitch,c.azimuth,"ZYX");let y=c.star;if(this.star.visible=y.w>1e-4,this.star.visible&&(this.star.position.set(y.x,y.y,y.z),this.star.scale.setScalar(y.w),this.star.rotation.set(vs,.173*ee(y.t*d1*3),-this.disc.rotation.z,"ZXY"),this.star.rotateZ(y.roll)),c.charge>.001||y.t>=0&&y.t<1.382){let v=this.emitter;y.t<0?this.mobile.localToWorld(v.set(.376,0,0)):this.top.localToWorld(v.set(y.x,y.y,to(.103,y.z)));let k=y.t<0?0:to(0,Zh(1,y.t*7.6,(1.382-y.t)*2.62));this.vars.radiance.set(v.x,v.y,v.z,to(.79*c.charge,k))}}let u=this.dummy,g=0;for(let y=0;y<12;y++){let v=this.ornaments[y],k=y===e.lightOn,M=e.time-e.born-.407,C=y===e.newNote&&o?Eh(M):1;if(v.visible=y<e.count&&C>.002,y>=e.count)continue;if(g++,!v.visible){u.scale.setScalar(1e-4),u.updateMatrix(),this.gems.setMatrixAt(y,u.matrix);continue}let T=e.time-n.tick[y],A=o*ee(d1*S(T/.202)),q=o*e.energy*ee(d1*S((e.age-.095-y*.012)/.331)),D=S(e.tones[y].x+.44*q+.41*A-a*.37,-.51,1.173)*o,G=to(0,D),$=k?to(0,1-e.beat*3.3):0;if(y===2){let ae=to(e.beeExcite,r*.76),st=V*S((e.time-e.lastBee)/1.037),Ae=o*Oh((e.lastMove-e.time+1.4)*.928),Ee=.443+.102*ee(s*1.76)+ae*.124*ee(st),qt=-.24+.041*ot(s*.98)+.119*ae*ot(st),ft=.515+.056*ot(s*2.635)+.229*ae+G*.052;this.bee.pose(Ee,qt,ft,-.43+.471*ee(s*.761)+Ae*e.mx*.43,ee(s*34),.121*ee(s*1.934)-.411*ae,.118+.081*ot(s*2.57)),v.scale.setScalar(.469*C*(1+G*.083))}else{let ae=ms[y],st=y===3?.882:1,Ae=C*st,Ee=y===3||y===4||y===6||y===9||y===11;v.scale.set(Ae*(1-.139*D),Ae*(1-.139*D),Ae*(1+(y===11?.093:.251)*D)),v.position.z=ae[3]+(Ee?0:G*.116+q*.114),v.rotation.x=.063*D,v.rotation.y=D*(y%2?.122:-.122)+q*.138,y===3&&(v.rotation.y+=o*e.shake.x),y===11&&(v.rotation.y+=ee(s*1.827)*.067)}let W=y*V/12,ne=.943+.024*G;u.position.set(ee(W)*ne,-ot(W)*ne,-.211),u.rotation.set(0,0,W,"XYZ"),u.scale.setScalar(C*(1+.49*G)),u.updateMatrix(),this.gems.setMatrixAt(y,u.matrix);let ge=this.tint[y],we=.27*G+.17*$+.427*A+.22*a;this.color.setRGB(ge[0]+we,ge[1]+we,ge[2]+we),this.gems.setColorAt(y,this.color)}this.gems.instanceMatrix.needsUpdate=!0,this.gems.instanceColor&&(this.gems.instanceColor.needsUpdate=!0),this.gems.count=g,this.gems.boundingSphere=null,this.lights.step(s,e.roomTone,g,i.bulb.value,e,this.tint);let b=e.duckX.x*o,w=e.duckY.x*o,z=o*e.quack.x;this.duck.position.set(Es[0]+b,Es[1]+w,.056+.006*ee(4.347*s)+.356*to(0,z)+.162*r),this.duck.rotation.set(.071*ee(s*2.61)+o*e.wiggle.x,.08*ot(s*3.6)-.243*z,-.477+.743*ee(s*1.342)-z),this.duck.scale.set(1+z*.203,1+z*.203,1-z*.234),this.vars.pond.set(b,w*1.29,0,0),this.vars.ripple.set(e.wakeX,e.wakeY,e.waveAge,0)}};var Nh=[null,ma,za,Ua,ja,qa],Ga=class extends Zn{constructor(e,o,s,i,n=!1){super(e,o,s);try{if(!window.WebGL2RenderingContext)throw Error("WebGL unavailable");let a=this.base=new aa(e,i);this.views[0]=a;let r=a.renderer.getContext();this.viewportLimit=Math.min(...r.getParameter(r.MAX_VIEWPORT_DIMS)),a.renderer.debug.onShaderError=()=>{throw Error("3D shader unavailable")},o.b.mode===0&&a.renderer.compile(a.scene,a.camera),e.addEventListener("webglcontextlost",l=>{l.preventDefault(),this.fallback(),this.wake()})}catch{this.fallback()}n||this.controls()}showCharms(e,o,s){(this.charms??(this.charms=new Ti)).draw(this.base.renderer,e,o,s)}prepare(e,o=!1){var n;if(this.views[e]||this.lite)return;let s=!_,i=(n=this.preparing)[e]??(n[e]=new Nh[e](this.base.renderer,s,!0,this.base));if(e===1&&(i.first=this.game.b.jelly.id),e===2){let a=this.game.b.lawn;i.first=a.id,i.firstPatch=a.id+6*Wl(a)}for(;!i.assembly.next().done;)if(o)return;if(i.programs){let a=i.links??(i.links=i.programs());for(;!a.next().done;)if(o)return}else{let a=this.base.renderer;i.canopy&&a.compile(i.canopy.scene,i.cam),a.compile(i.scene,i.cam),i.prime?.()}delete this.preparing[e],this.views[e]=i}order(){return L1(this.game.b)}*behind(e){if(!(!e||this.lite)){for(;!this.views[e];)this.prepare(e,!0),yield;if(e===3){let o=this.views[3],s=this.game.b.garden;yield*o.newTheme(s),yield*o.newPieces(s),o.select(s)}yield*this.warm([e],!0)}}*warm(e,o=!1){let s=this.base.renderer,i=new Pt(4,4);try{for(let n of e){let a=this.views[n];if(!a)continue;let r=[];for(let[l,c]of[[a.canopy?.scene,a.cam],[a.scene,a.cam],[a.pull?.scene,a.pull?.cam],[a.field?.scene,a.cam],[a.exitPass,a.cam]])l&&(l.updateMatrixWorld(),l.traverseVisible(f=>{f.isMesh&&r.push([f,c])}));for(let l=0;l<r.length&&!(!o&&this.game.mode===n);){let c=performance.now()+1.5,f=s.getRenderTarget();try{s.setRenderTarget(i);do{let[d,h]=r[l++];s.render(d,h)}while(l<r.length&&performance.now()<c)}finally{s.setRenderTarget(f)}yield}}}finally{i.dispose()}}anticipate(e){if(!e||this.lite||this.game.mode===e||this.turning===e)return;this.turning=e;let o=performance.now()+165,s,i=window.requestIdleCallback?.bind(window)??(a=>setTimeout(a,9)),n=a=>{if(this.turning!==e){s?.return();return}if(document.hidden||this.game.mode===e||this.lite||performance.now()>o){s?.return(),this.turning=0;return}let r=a?.timeRemaining?.()??8;if(r<3||navigator.scheduling?.isInputPending?.()||this.warming?.has(e))return i(n);try{let l=performance.now()+Math.min(r*.55,4.6);do if(!this.views[e])this.prepare(e,!0);else if(!this.bindOne?.()&&(s??(s=this.warm([e])),s.next().done)){this.turning=0;return}while(performance.now()<l);i(n)}catch{s?.return(),this.turning=0}};i(n)}readyWhenIdle(e){if(this.lite)return super.readyWhenIdle(e);let o=this.game.b,s=this.base.renderer,i=!et&&this.game.audio.prime?.(o.mode),n=!!i,a=et,r=o.mode===0,l,c=0,f=s.extensions.has("KHR_parallel_shader_compile")?s.info?.programs:null,d=this.bindOne=()=>{let g=f?.[c];return g?.isReady?.()?(c++,g.getUniforms?.(),g.getAttributes?.(),!0):!1},h=this.order();!o.firstLap&&_&&h.includes(3)&&h.unshift(...h.splice(h.indexOf(3),1));let p=this.warm(h),m=window.requestIdleCallback?.bind(window)||(g=>setTimeout(g,16)),x=(g=5)=>setTimeout(()=>m(u),g),u=g=>{if(this.lite)return;let b=g?.timeRemaining?.()??0;if(this.turning||!e(b)||g&&b<3)return x(30);let w=h.find(z=>!this.views[z]&&!this.warming?.has(z));if(!w&&h.some(z=>!this.views[z]))return x(16);try{if(!a)a=!0,(this.charms??(this.charms=new Ti)).prime(s,Math.max(0,this.game.flights.id));else if(w){let z=performance.now()+Math.min(et?2.65:2.94,b?b*.56:2.4);do this.prepare(w,!0);while(!this.views[w]&&performance.now()<z)}else if(!r)s.compile(this.base.scene,this.base.camera),r=!0;else{if(d())return x(6);if(p)p.next().done&&(p=null);else{if(this.warming)return x(42);if(n)n=!i.next().done;else{let z=this.views[3];if(l??(l=z.primeGardens(o)),l.next().done)return}}}}catch{p?.return();return}x(w===3?1:et?9:5)};x(55)}select(){this.turning=0;let{mode:e}=this.game;try{this.prepare(e),e===0&&this.base.switch(this.game.b.index)}catch(o){console.warn("Using the portable renderer.",o),this.fallback()}}};function G0(t,e,o=!1){if(!globalThis.Worker)return;let s="./craft.js?v=d72f229186cc",i=t.game,n=i.b,a=()=>Yl(n,e);window.requestIdleCallback?window.requestIdleCallback(a,{timeout:334}):setTimeout(a,81);let r=t.lite?[]:t.order();o&&!t.lite&&n.mode&&r.unshift(n.mode);let l,c;function f(){c?.terminate(),c=null,l&&URL.revokeObjectURL(l),t.warming=null}try{if(!r.length)return;s.startsWith("./")?c=new Worker(s):(l=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),c=new Worker(l));let d=F1(n,i.flights.id,et).filter(p=>!Jl("prize"+p)),h=_i(n,et);t.warming=new Set(r),c.onmessage=({data:p})=>{p.key?Hl(p.key,p.packet):p.ready?t.warming?.delete(p.ready):p.done&&f()},c.onerror=f,c.postMessage({order:r,prizes:d,gardens:h,compact:_})}catch{f()}}function LT(t,e,o,s,i,n=!1){let a=new Ga(t,e,o,i,n);return G0(a,s,n),a}export{LT as mount};

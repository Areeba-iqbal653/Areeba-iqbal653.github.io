// Glowing smoke that follows the cursor (canvas 2D)
(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.getElementById('fx'),cx=cv.getContext('2d');
  let W,H;function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
  const P=[];let mx=W*.6,my=H*.4,hx=mx,hy=my,t=0,last=0;
  addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;last=performance.now()});
  function frame(now){
    requestAnimationFrame(frame);t+=.01;
    const px=hx,py=hy;hx+=(mx-hx)*.1;hy+=(my-hy)*.1;
    const vx=hx-px,vy=hy-py,sp=Math.hypot(vx,vy);
    if(sp>.3){const n=Math.min(5,1+(sp/5|0));
      for(let i=0;i<n;i++)P.push({x:hx,y:hy,vx:vx*.3+(Math.random()-.5),vy:vy*.3+(Math.random()-.5),r:22+Math.random()*26,life:1});}
    cx.clearRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    for(let i=P.length-1;i>=0;i--){
      const p=P[i],a=Math.sin(p.x*.008+t*2)+Math.cos(p.y*.009-t*1.7);
      p.vx+=Math.cos(a*2)*.06;p.vy+=Math.sin(a*2)*.06;p.vx*=.97;p.vy*=.97;
      p.x+=p.vx;p.y+=p.vy;p.r*=1.007;p.life-=.011;
      if(p.life<=0){P.splice(i,1);continue}
      const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);
      g.addColorStop(0,'rgba(125,211,252,'+(.11*p.life)+')');g.addColorStop(1,'rgba(125,211,252,0)');
      cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();
    }
    const al=Math.max(0,1-(now-last)/5000);
    if(al>0){
      const g=cx.createRadialGradient(hx,hy,0,hx,hy,75);
      g.addColorStop(0,'rgba(224,242,254,'+.6*al+')');g.addColorStop(.35,'rgba(56,189,248,'+.22*al+')');g.addColorStop(1,'rgba(56,189,248,0)');
      cx.fillStyle=g;cx.beginPath();cx.arc(hx,hy,75,0,7);cx.fill();
    }
    cx.globalCompositeOperation='source-over';
  }
  requestAnimationFrame(frame);
})();

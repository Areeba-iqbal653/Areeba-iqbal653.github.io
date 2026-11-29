// Scroll-triggered 3D crystal: iridescent faceted gem that travels across the page as you scroll
(function(){
  const cv=document.getElementById('gl');if(!cv||!window.THREE)return;
  const r=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  r.setPixelRatio(Math.min(devicePixelRatio,2));
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);cam.position.z=12;
  const vs='varying vec3 vN;varying vec3 vV;varying vec3 vP;'+
   'void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}';
  const fs='uniform float uT;varying vec3 vN;varying vec3 vV;varying vec3 vP;'+
   'void main(){vec3 n=normalize(vN),v=normalize(vV);float d=dot(n,v);float f=pow(1.0-abs(d),1.5);'+
   'vec3 a=vec3(.35,.55,.75),b=vec3(.35,.35,.30),c=vec3(1.0),dd=vec3(.55,.65,.80);'+
   'vec3 iri=a+b*cos(6.2831*(c*(d*1.15+vP.y*.2+uT*.03)+dd));'+
   'vec3 base=vec3(.015,.02,.03);vec3 L=normalize(vec3(.5,.8,.6));float l=max(dot(n,L),0.0);'+
   'vec3 col=mix(base,iri,.35+.65*f)*(.35+.9*l);'+
   'float sp=pow(max(dot(reflect(-L,n),v),0.0),28.0);col+=vec3(.85,.95,1.0)*sp*.9;col+=vec3(.2,.6,.95)*f*.35;'+
   'gl_FragColor=vec4(col,1.0);}';
  const mat=new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:{uT:{value:0}}});
  function crystal(seed,sy){
    const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position;
    for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      const h=Math.sin(x*12.9898+y*78.233+z*37.719+seed)*43758.5453;const j=1+((h-Math.floor(h))-.5)*.55;
      p.setXYZ(i,x*j,y*j*sy,z*j)}
    const ng=g.toNonIndexed();ng.computeVertexNormals();return ng}
  const main=new THREE.Mesh(crystal(1.3,1.35),mat);scene.add(main);
  const shards=[];
  for(let i=0;i<5;i++){const m=new THREE.Mesh(crystal(i*3.7+2,1+Math.random()*.6),mat);
    m.userData={s:.22+Math.random()*.28,a:i/5*Math.PI*2,rad:1.2+Math.random()*1.4,sp:.2+Math.random()*.3,rx:Math.random()*2,ry:Math.random()*2};
    scene.add(m);shards.push(m)}
  function rs(){r.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
  addEventListener('resize',rs);rs();
  let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  const cur={x:0,y:0,s:1.5,spread:0,rot:0};
  (function loop(t){
    requestAnimationFrame(loop);const k=t/1000;
    const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=Math.min(1,Math.max(0,scrollY/max));
    const halfH=Math.tan(cam.fov*Math.PI/360)*cam.position.z,halfW=halfH*cam.aspect,narrow=cam.aspect<.9;
    const tx=Math.cos(p*Math.PI*4)*(narrow?.35:.72)*halfW;
    const ty=Math.sin(p*Math.PI*6)*.18*halfH;
    const ts=(1.55+.45*Math.sin(p*Math.PI*5))*(narrow?.6:1);
    const tsp=.5+.5*Math.sin(p*Math.PI*3);
    cur.x+=(tx-cur.x)*.06;cur.y+=(ty-cur.y)*.06;cur.s+=(ts-cur.s)*.06;cur.spread+=(tsp-cur.spread)*.05;cur.rot+=(p*18-cur.rot)*.06;
    main.position.set(cur.x,cur.y,0);main.scale.setScalar(cur.s);
    main.rotation.set(cur.rot*.45+my*.6+k*.12,cur.rot+mx*.8+k*.1,cur.rot*.2);
    mat.uniforms.uT.value=k+p*10;
    shards.forEach(m=>{const u=m.userData,a=u.a+k*u.sp,R=(u.rad+cur.spread*2.6)*cur.s*.7;
      m.position.set(cur.x+Math.cos(a)*R,cur.y+Math.sin(a*1.3)*R*.6,Math.sin(a)*R*.5);
      m.scale.setScalar(u.s*cur.s*.8);m.rotation.set(k*u.rx,k*u.ry,0)});
    r.render(scene,cam);
  })(0);
})();

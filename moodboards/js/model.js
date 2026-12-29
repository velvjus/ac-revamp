/* The living model: Auto-City as a card-and-moss architect's model that builds itself.
   const m = LivingModel(canvas, {offset:[x,y], zoom:1}); m.stage(0..5); m.night(0..1)
   0 swamp, 1 the stalled tower, 2 showrooms, 3 food and lanterns, 4 gardens, 5 the river opens */
window.LivingModel=function(canvas,opt){
  const T=THREE,B=window.Board;opt=Object.assign({offset:[0,0],zoom:1,yaw:.62,pitch:.52},opt||{});
  let R;try{R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){return null}
  R.setPixelRatio(Math.min(devicePixelRatio||1,1.75));R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
  R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=.94;
  const S=new T.Scene(),cam=new T.PerspectiveCamera(24,1,1,200);
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.3;
  const hemi=new T.HemisphereLight(0xeaf1ff,0xcbbfae,.62);S.add(hemi);
  const sun=new T.DirectionalLight(0xfff0dc,2.75);sun.position.set(-15,15,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-17,right:17,top:14,bottom:-14,near:4,far:50});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sun.shadow.radius=5;S.add(sun);

  /* seeded random so the model is the same on every visit */
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const rx=z=>.5+2.2*Math.sin(z*.28+.4),rw=z=>1.36+.22*Math.sin(z*.7);
  const W=13,D=8.6,uni={spread:{value:0},tm:{value:0}};
  const mat=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.86},o||{}));
  const grain=(m,body)=>{m.onBeforeCompile=q=>{q.uniforms.tm=uni.tm;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec3 vP;uniform float tm;float h3(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}\nfloat n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace('#include <color_fragment>','#include <color_fragment>\n'+body)};return m};
  const mossy=m=>grain(m,'float a=n3(vP*34.),b=n3(vP*13.);diffuseColor.rgb*=.42+.95*a*a+.45*b;diffuseColor.rgb*=.62+.5*smoothstep(.55,1.35,vP.y);');
  const card=mat(0xf3f1ec),cardDark=mat(0xdedad1),paper=mat(0xe9e6de);
  const mesh=(g,m,x=0,y=0,z=0,sh=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!!sh;o.receiveShadow=true;return o};
  const box=(w,h,d)=>new T.BoxGeometry(w,h,d);

  /* base, land, river */
  S.add(mesh(new T.RoundedBoxGeometry(W*2+.5,1.1,D*2+.5,3,.08),mat(0xc9c3b7),0,-1.12,0));
  const floor=mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.24}),0,-1.68,0,0);floor.rotation.x=-Math.PI/2;S.add(floor);
  const land=mat(0xffffff);
  land.onBeforeCompile=s=>{s.uniforms.spread=uni.spread;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vW;uniform float spread;
      float h2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
      float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}`)
     .replace('#include <color_fragment>',`#include <color_fragment>
      float nn=n2(vW.xz*1.3)*.6+n2(vW.xz*5.)*.3+n2(vW.xz*19.)*.1;
      vec3 mud=mix(vec3(.13,.095,.066),vec3(.31,.245,.175),nn);mud=mix(mud,vec3(.13,.17,.075),smoothstep(.52,.72,n2(vW.xz*.7+4.))*.75);
      float d=length(vW.xz-vec2(-7.,-2.2))+nn*3.;
      diffuseColor.rgb=mix(mud,vec3(.66,.64,.595)*(.96+.06*n2(vW.xz*38.)),smoothstep(0.,.35,spread*25.-d));`)};
  const bank=(side)=>{const s=new T.Shape(),N=40;s.moveTo(side*W,-D);
    for(let i=0;i<=N;i++){const z=-D+i/N*2*D;s.lineTo(rx(z)+side*rw(z),z)}s.lineTo(side*W,D);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});g.rotateX(Math.PI/2);return mesh(g,land,0,-.05,0)};
  S.add(bank(-1),bank(1));
  const nx=new Uint8Array(128*128*4);for(let y=0;y<128;y++)for(let x=0;x<128;x++){const a=x/128*6.2832,b=y/128*6.2832,i=(y*128+x)*4;
    nx[i]=128+18*Math.sin(3*a+2*b)+14*Math.sin(7*b-2*a)+9*Math.sin(11*a+5*b);nx[i+1]=128+18*Math.cos(2*a-3*b)+14*Math.cos(5*a+6*b)+9*Math.cos(13*b-4*a);nx[i+2]=255;nx[i+3]=255}
  const nt=new T.DataTexture(nx,128,128);nt.wrapS=nt.wrapT=T.RepeatWrapping;nt.repeat.set(3,8);nt.needsUpdate=true;nt.magFilter=T.LinearFilter;
  const water=new T.MeshPhysicalMaterial({color:0x2f7a63,roughness:.12,clearcoat:1,clearcoatRoughness:.06,normalMap:nt,normalScale:new T.Vector2(.8,.8),envMapIntensity:2.4});
  grain(water,'float a=n3(vec3(vP.xy*.9,tm*.12)),b=n3(vec3(vP.xy*3.2+a,tm*.25));diffuseColor.rgb*=.55+.6*a+.35*b*b;');
  const muddy=new T.Color(0x5a4630),clear=new T.Color(0x2c7460);
  const wp=mesh(new T.PlaneGeometry(9,D*2+.02),water,.6,-.24,0,0);wp.rotation.x=-Math.PI/2;S.add(wp);
  const wall=mesh(box(5.2,.36,.02),water,1.2,-.42,D+.02,0);S.add(wall);

  /* things that grow: each has a start stage and, if it leaves, an end stage */
  const parts=[];const back=x=>{const c=1.4,y=x-1;return 1+(c+1)*y*y*y+c*y*y};
  const grow=(o,from,delay=0,to=99,axis='y')=>{parts.push({o,from,delay,to,axis});S.add(o);return o};

  /* mangroves and street trees, instanced */
  const blob=(r,x,y,z,k)=>{const g=new T.IcosahedronGeometry(r,2),p=g.attributes.position,v=new T.Vector3();
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const q=Math.sin(v.x*9.1/r*.4+k)*Math.sin(v.y*8.3/r*.4+k*2)*Math.sin(v.z*7.7/r*.4)+.6*Math.sin(v.x*31+v.y*27+k)*Math.sin(v.z*29);v.multiplyScalar(1+q*.17);p.setXYZ(i,v.x+x,v.y*.78+y,v.z+z)}return g};
  const crown=T.mergeGeometries([blob(.42,0,1,0,1),blob(.32,.34,.86,.12,2),blob(.3,-.3,.9,.16,3),blob(.3,.02,.84,-.34,4)]);
  const tube=(a,b,c,r)=>new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(...a),new T.Vector3(...b),new T.Vector3(...c)),5,r,4);
  const legs=[];for(let i=0;i<7;i++){const a=i/7*6.283+.3,r=.3+.07*(i%3);legs.push(tube([0,.52-.04*(i%3),0],[Math.cos(a)*r*.75,.5,Math.sin(a)*r*.75],[Math.cos(a)*r,-.02,Math.sin(a)*r],.018))}
  legs.push(new T.CylinderGeometry(.035,.05,.5,5).translate(0,.7,0));
  const roots=T.mergeGeometries(legs.map(g=>g.index?g.toNonIndexed():g));
  const moss=mossy(mat(0xffffff,{roughness:1})),bark=mat(0x5b4734);
  const plants=[];const free=(x,z,m)=>Math.abs(x-rx(z))>rw(z)+m&&Math.abs(x)<W-.4&&Math.abs(z)<D-.4;
  const keepOut=[[-7.6,-5.4,5,3.6],[-4.2,-5.4,2.4,3.2],[-7.9,1.5,4.4,3.6],[-3.6,1.6,3.8,3.4],[-7,5.9,5.2,3.4],[6.2,-5.6,5.4,3.6],[10.7,-5.4,3.2,3.4],[8.6,1.2,4.6,3.6],[10.7,5.6,3.2,3.8],[6.2,5.6,4,3.4],[-1.7,6,4.6,4]];
  const blocked=(x,z)=>keepOut.some(k=>Math.abs(x-k[0])<k[2]/2&&Math.abs(z-k[1])<k[3]/2)||Math.abs(z+2.3)<1||x<-9.8&&x>-12.4;
  for(let i=0;i<900&&plants.length<215;i++){const x=(rnd()*2-1)*W,z=(rnd()*2-1)*D;if(!free(x,z,.1)||plants.some(p=>(p.x-x)**2+(p.z-z)**2<.62))continue;
    const near=Math.abs(x-rx(z))<rw(z)+.85;plants.push({x,z,s:.75+rnd()*.6,r:rnd()*6.28,d:rnd(),from:-1,to:(near&&!blocked(x,z))||(!blocked(x,z)&&rnd()<.22)?99:1.05,c:rnd()})}
  for(let i=0;i<500&&plants.length<275;i++){const x=(rnd()*2-1)*W,z=(rnd()*2-1)*D;if(!free(x,z,.5)||blocked(x,z)||plants.some(p=>p.to>9&&(p.x-x)**2+(p.z-z)**2<.7))continue;plants.push({x,z,s:.55+rnd()*.4,r:rnd()*6.28,d:rnd(),from:3.05,to:99,c:.6+rnd()*.4})}
  const IC=new T.InstancedMesh(crown,moss,plants.length),IR=new T.InstancedMesh(roots,bark,plants.length);
  [IC,IR].forEach(m=>{m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m)});
  const g1=new T.Color(0x3a5230),g2=new T.Color(0x7f8a4e),tc=new T.Color();plants.forEach((p,i)=>IC.setColorAt(i,tc.copy(g1).lerp(g2,p.c)));

  /* soft contact shade and night light, both painted as small gradient planes */
  const soft=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,63);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(255,255,255,.45)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
  const pools=new T.MeshBasicMaterial({map:soft,color:0xff9a3d,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),shade=new T.MeshBasicMaterial({map:soft,color:0x2a2118,transparent:true,opacity:.42,depthWrite:false});
  const flat=(m,x,z,w,d,y=.022)=>{const o=mesh(new T.PlaneGeometry(w,d).rotateX(-Math.PI/2),m,x,y,z,0);o.receiveShadow=false;o.renderOrder=y>.03?2:1;return o};
  /* buildings */
  const glass=new T.MeshPhysicalMaterial({color:0xdfe9e6,roughness:.05,transparent:true,opacity:.24,envMapIntensity:2.2,depthWrite:false});
  const inside=mat(0xf6e3c0,{emissive:0xffb45e,emissiveIntensity:.12}),lawn=grain(mat(0x728a4a,{roughness:1}),'float a=n3(vP*30.);diffuseColor.rgb*=.5+.9*a;');
  const cars=[];const red=new T.MeshPhysicalMaterial({color:0xb5161c,roughness:.28,clearcoat:1,clearcoatRoughness:.08}),pale=new T.MeshPhysicalMaterial({color:0xd9dbda,roughness:.3,clearcoat:1}),dark=mat(0x23282a,{roughness:.3});
  const car=c=>{const g=new T.Group(),s=new T.Shape();[[-.34,.05],[-.35,.13],[-.3,.17],[-.17,.185],[-.08,.27],[.12,.275],[.22,.19],[.34,.165],[.36,.1],[.35,.05]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));
    const e=new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:true,bevelSize:.018,bevelThickness:.02,bevelSegments:2});e.translate(0,0,-.12);g.add(mesh(e,c));
    const w=new T.Shape();[[-.13,.19],[-.07,.25],[.1,.255],[.18,.19]].forEach((p,i)=>i?w.lineTo(...p):w.moveTo(...p));const we=new T.ExtrudeGeometry(w,{depth:.292,bevelEnabled:false});we.translate(0,0,-.146);g.add(mesh(we,dark));
    const wh=new T.CylinderGeometry(.062,.062,.27,14).rotateX(Math.PI/2);g.add(mesh(wh,dark,-.21,.06,0),mesh(wh,dark,.21,.06,0));return g};
  const lit=[];const build=(x,z,w,d,h,from,delay,o={})=>{const g=new T.Group(),f=o.floors||1;g.position.set(x,0,z);g.rotation.y=o.rot||0;
    g.add(mesh(box(w+.34,.07,d+.34),cardDark,0,.035,0));g.add(mesh(box(w,h,d*.5),card,0,h/2+.07,-d*.25));
    g.add(mesh(box(.06,h,d*.5),card,-w/2+.03,h/2+.07,d*.25),mesh(box(.06,h,d*.5),card,w/2-.03,h/2+.07,d*.25));
    g.add(mesh(box(w-.14,h-.12,.02),inside,0,h/2+.07,.015,0));g.add(mesh(box(w-.1,h-.02,.02),glass,0,h/2+.07,d*.5-.03,0));
    const n=Math.max(3,Math.round(w/.55));for(let i=1;i<n;i++)g.add(mesh(box(.028,h,.04),card,-w/2+i*w/n,h/2+.07,d*.5-.03));
    for(let i=1;i<f;i++)g.add(mesh(box(w,.07,d*.52),card,0,.07+h*i/f,d*.25));
    g.add(mesh(new T.RoundedBoxGeometry(w+.3,.12,d+.16,2,.03),card,0,h+.13,-.02));
    if(o.top)g.add(mesh(box(w*.4,.3,d*.34),paper,-w*.18,h+.33,-d*.2));
    if(o.car){const c=car(red);c.scale.setScalar(1.5);c.position.set(o.car,.075,d*.27);c.rotation.y=.35;g.add(c)}
    if(o.green){const l=mesh(blob(1,0,0,0,9).scale(w*.4,.1,d*.36),lawn,w*.04,h+.2,.02);grow(l,3.1,.3);l.position.set(x+.1,h+.2,z)}
    grow(flat(shade,x+.25,z,w*1.75,d*1.9),from,delay,99,'all').position.set(x+.25,.022,z);const pl=flat(pools,x,z+d*.5+.55,w*1.35,2.6,.05);pl.visible=true;S.add(pl);lit.push([pl,from,delay]);return grow(g,from,delay)};
  build(-7.6,-5.6,4.2,2.7,1.35,1.15,.05,{car:-.9,top:1});build(-4.2,-5.6,1.9,2.4,1.9,1.15,.2,{floors:2});
  build(-7.9,1.4,3.7,2.8,1.2,1.15,.3,{green:1});build(-3.6,1.5,3,2.5,1.75,1.15,.42,{floors:2,top:1});
  build(6.2,-5.7,4.6,2.7,1.45,1.15,.35,{car:.8});build(10.7,-5.5,2.6,2.5,2.2,1.15,.5,{floors:2,top:1});
  build(8.6,1.1,3.9,2.7,1.25,1.15,.45,{green:1});build(-7,5.8,4.5,2.4,1,2.1,.05,{});build(10.8,5.6,2.6,2.6,1.05,2.1,.2,{top:1});

  /* the tower that stopped */
  const tw=[];for(let f=0;f<7;f++){tw.push(box(1.9,.05,1.9).translate(0,f*.72+.05,0));if(f<6)[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1]].forEach(c=>tw.push(box(.055,.72,.055).translate(c[0]*.88,f*.72+.4,c[1]*.88)))}
  tw.push(box(.07,6.4,.07).translate(1.5,3.2,0),box(3.4,.06,.06).translate(.5,6.3,0),box(.02,1.1,.02).translate(-.9,5.75,0),box(.36,.2,.2).translate(1.9,6.18,0));
  const tower=grow(mesh(T.mergeGeometries(tw),mat(0xd8d3c8)),.02,0,1.02);tower.position.set(-3.6,0,1.5);

  /* road, bridge, footbridge, jetty */
  const tar=mat(0x9d998f);const r1=mesh(box(1.7,.03,D*2),tar,-11.1,.015,0,0),r2=mesh(box(23.2,.03,1.15),tar,1.35,.016,-2.3,0);
  r1.receiveShadow=r2.receiveShadow=true;grow(r1,1.02,0,99,'z');grow(r2,1.02,.1,99,'x');
  const deck=grow(mesh(box(4.2,.12,1.4),card,rx(-2.3),-.03,-2.3),1.05,.1);
  const arc=new T.Shape();arc.moveTo(-2.6,0);arc.quadraticCurveTo(0,1.15,2.6,0);arc.lineTo(2.5,-.02);arc.quadraticCurveTo(0,1,-2.5,-.02);
  const fb=grow(mesh(new T.ExtrudeGeometry(arc,{depth:.7,bevelEnabled:false}).translate(0,0,-.35),card,rx(2.6),0,2.6),2.1,.4);
  const jx=rx(5.2)-rw(5.2);const jet=[box(1.5,.05,.42)];[-.6,0,.6].forEach(x=>[-.17,.17].forEach(z=>jet.push(box(.04,.42,.04).translate(x,-.16,z))));
  grow(mesh(T.mergeGeometries(jet),mat(0x9a8468),jx+.45,.02,5.3),4.05,0,99,'x');

  /* food: rain tree, tables, people, lanterns */
  const leafy=grain(mat(0x55703a,{roughness:1}),'float a=n3(vP*26.),b=n3(vP*9.);diffuseColor.rgb*=.4+.95*a*a+.45*b;');const tree=new T.Group();[[0,2,0,.85],[.8,1.85,.25,.62],[-.8,1.9,.1,.66],[.2,1.85,.8,.6],[-.2,1.8,-.8,.62]].forEach((b,i)=>tree.add(mesh(blob(b[3],0,0,0,i+5).scale(1,.62,1),leafy,b[0],b[1],b[2])));
  tree.add(mesh(new T.CylinderGeometry(.07,.13,1.7,7),bark,0,.85,0));for(let i=0;i<5;i++){const a=i*1.257;tree.add(mesh(tube([0,1,0],[Math.cos(a)*.3,1.5,Math.sin(a)*.3],[Math.cos(a)*.8,1.75,Math.sin(a)*.8],.035),bark))}
  tree.position.set(-1.9,0,6.4);grow(tree,2.05,.05,99,'all');
  const tb=[];const seats=[[-3.7,5],[-3.6,6.3],[-3.5,7.5],[-2.4,7.7],[-1.1,7.6],[-.5,6.5],[-.5,5.3],[-2.5,4.9],[-1.4,4.8]];
  seats.forEach(s=>tb.push(new T.CylinderGeometry(.2,.2,.03,16).translate(s[0],.24,s[1]),new T.CylinderGeometry(.02,.08,.24,8).translate(s[0],.12,s[1])));grow(mesh(T.mergeGeometries(tb),card),2.15,.1);
  const who=T.mergeGeometries([new T.CapsuleGeometry(.05,.13,3,8).translate(0,.13,0),new T.SphereGeometry(.045,10,8).translate(0,.3,0)]),crowd=[];
  seats.forEach(s=>{for(let a=0;a<3;a++){const q=a*2.1+s[0];crowd.push([s[0]+Math.cos(q)*.32,s[1]+Math.sin(q)*.32,2.2])}});
  for(let i=0;i<46;i++)crowd.push([4.7+rnd()*3.1,7+rnd()*1.1,2.4]);[[-6,-3.6],[-8,-3.7],[5,-3.6],[7.2,-3.7],[7.5,3],[9.4,3.1],[-7.2,3.5],[-3.4,3.4],[1.2,2.6],[.3,2.5],[-5.4,-3.4],[11,-3.6]].forEach(p=>crowd.push([p[0],p[1],1.7]));
  const IP=new T.InstancedMesh(who,mat(0xfaf8f3),crowd.length);IP.castShadow=true;IP.frustumCulled=false;S.add(IP);
  const lamp=mat(0xc21d22,{emissive:0xff3a1c,emissiveIntensity:.12,roughness:.5}),lg=[],wire=[];
  [[-4.3,4.3,.6,4.5],[-4.4,5.6,.5,5.8],[-4.4,7,.4,7.1]].forEach(l=>{for(let i=0;i<=9;i++){const t=i/9;lg.push(new T.SphereGeometry(.085,12,9).scale(1,.85,1).translate(l[0]+(l[2]-l[0])*t,1.42-.34*Math.sin(t*3.1416),l[1]+(l[3]-l[1])*t))}wire.push(new T.CylinderGeometry(.018,.02,1.5,5).translate(l[0],.75,l[1]),new T.CylinderGeometry(.018,.02,1.5,5).translate(l[2],.75,l[3]))});
  grow(mesh(T.mergeGeometries(lg),lamp),2.3,.2);grow(mesh(T.mergeGeometries(wire),card),2.2,.1);
  const cs=new T.Shape();cs.absarc(0,0,1.75,.25,Math.PI-.25);cs.absarc(0,0,1.64,Math.PI-.25,.25,true);
  const canopy=new T.Group();canopy.add(mesh(new T.ExtrudeGeometry(cs,{depth:1.9,bevelEnabled:false,curveSegments:28}).translate(0,-.42,-.95),card),mesh(box(3,.18,1.7),cardDark,0,.09,0),mesh(box(2.5,.95,.04),inside,0,.68,-.8));canopy.position.set(6.2,0,5.6);grow(canopy,2.1,.35);

  [[-1.9,6,6.4,4.6],[6.2,6.6,4.4,3.2]].forEach(p=>{const o=flat(pools,p[0],p[1],p[2],p[3],.05);S.add(o);lit.push([o,2.2,.2])});
  /* gardens fed by the kitchens */
  const pb=[],pg=[];for(let i=0;i<4;i++){pb.push(box(1.3,.16,.36).translate(12,.08,-.1+i*.62));for(let j=0;j<6;j++)pg.push(blob(.1,11.5+j*.2,.2,-.1+i*.62,j))}
  for(let i=0;i<5;i++){pb.push(box(.34,.14,.9).translate(3.9+i*.52-.4,.07,0.2+(i%2)*.1));for(let j=0;j<4;j++)pg.push(blob(.1,3.5+i*.52,.19,-.1+j*.21,j+i))}
  grow(mesh(T.mergeGeometries(pb),mat(0xa58a68)),3.02,.1);grow(mesh(T.mergeGeometries(pg),mat(0x7fa04a,{flatShading:true})),3.25,.3);

  /* boats and traffic */
  const boat=()=>{const g=new T.Group(),s=new T.Shape();s.moveTo(-.55,-.15);s.lineTo(.4,-.15);s.quadraticCurveTo(.62,-.1,.75,0);s.quadraticCurveTo(.62,.1,.4,.15);s.lineTo(-.55,.15);s.closePath();
    const e=new T.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});e.rotateX(-Math.PI/2);g.add(mesh(e,card),mesh(box(.75,.03,.36),red,-.1,.45,0));
    [[-.42,-.13],[-.42,.13],[.22,-.13],[.22,.13]].forEach(p=>g.add(mesh(box(.02,.3,.02),card,p[0],.3,p[1])));for(let i=0;i<3;i++)g.add(mesh(who,card,-.3+i*.2,.1,0));return g};
  const boats=[0,.55].map(p=>{const g=boat();g.scale.setScalar(1.15);const h=new T.Group();h.add(g);h.userData.p=p;grow(h,4.1,p*.4,99,'all');return h});
  [[0,'x',red,1],[.2,'x',pale,1],[.45,'x',pale,1],[.62,'x',red,1],[.1,'x',pale,-1],[.38,'x',red,-1],[.8,'x',pale,-1],[.15,'z',pale,1],[.5,'z',red,1],[.85,'z',pale,1],[.3,'z',pale,-1],[.7,'z',red,-1]].forEach(c=>{const g=car(c[2]);const h=new T.Group();h.add(g);cars.push({h,p:c[0],a:c[1],dir:c[3]});grow(h,1.3,c[0]*.5,99,'all')});

  let st=0,cur=-9,ngt=0,ncur=-1,yaw=opt.yaw,vy=0,drag=null,pitch=opt.pitch,zoom=opt.zoom,zt=opt.zoom,yt=null;const M=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),V=new T.Vector3(),K=new T.Vector3();
  const amount=(from,to,d)=>{const a=B.clamp((cur-from-d*.45)/.42),z=to>9?0:B.clamp((cur-to-d*.35)/.45);return Math.max(.0001,(a>=1?1:Math.max(0,back(a)))*(1-z*z))};
  function apply(){
    uni.spread.value=B.smooth(1,1.75,cur);water.color.copy(muddy).lerp(clear,B.smooth(3.6,4.6,cur)*.85+B.smooth(1.5,3.6,cur)*.15);
    parts.forEach(p=>{const k=amount(p.from,p.to,p.delay);p.o.visible=k>.001;p.o.scale.set(p.axis==='x'||p.axis==='all'?k:1,p.axis==='y'||p.axis==='all'?k:1,p.axis==='z'||p.axis==='all'?k:1)});
    plants.forEach((p,i)=>{const k=amount(p.from,p.to,p.d)*p.s;Q.setFromAxisAngle(Y,p.r);M.compose(V.set(p.x,-.02,p.z),Q,K.set(k,k,k));IC.setMatrixAt(i,M);IR.setMatrixAt(i,M)});IC.instanceMatrix.needsUpdate=IR.instanceMatrix.needsUpdate=true;
    lit.forEach(l=>{l[0].visible=amount(l[1],99,l[2])>.5});
    crowd.forEach((p,i)=>{const k=amount(p[2],99,(i%9)/9);M.compose(V.set(p[0],.02,p[1]),Q.identity(),K.set(k,k,k));IP.setMatrixAt(i,M)});IP.instanceMatrix.needsUpdate=true}
  function light(){sun.intensity=2.75*(1-ncur*.9);sun.color.setHex(ncur>.5?0x86a5da:0xfff0dc);hemi.intensity=.62-.5*ncur;hemi.color.setHex(ncur>.5?0x9fb8e6:0xeaf1ff);S.environmentIntensity=.3-.2*ncur;inside.emissiveIntensity=.12+2.4*ncur;lamp.emissiveIntensity=.12+3*ncur;pools.opacity=.8*ncur;floor.material.opacity=.24+.2*ncur}
  let w=0,h=0;
  B.whileVisible(canvas,(t,dt)=>{
    const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw||!ch)return;if(cw!==w||ch!==h){w=cw;h=ch;R.setSize(w,h,false)}
    const nx=B.still||Math.abs(st-cur)>3?st:cur+(st-cur)*Math.min(1,dt*7);if(Math.abs(nx-cur)>.0004){cur=nx;apply()}
    const nn=ncur<0?ngt:ncur+(ngt-ncur)*Math.min(1,dt*3.2);if(Math.abs(nn-ncur)>.001){ncur=nn;light()}
    if(!drag){if(yt!==null)yaw+=(yt-yaw)*Math.min(1,dt*2.4);yaw+=vy;vy*=.94;if(!B.still&&yt===null)yaw+=dt*.035}zoom+=(zt-zoom)*Math.min(1,dt*2.4);
    uni.tm.value=B.still?1:t;nt.offset.set(t*.006,-t*.03);
    boats.forEach(b=>{const p=((B.still?.62:t*.022)+b.userData.p)%1,z=(1-p)*(D*2-1.6)-D+.8;b.position.set(rx(z),-.2+Math.sin(t*1.7+p*9)*.012,z);b.rotation.y=Math.atan2(1,-(rx(z-.1)-rx(z+.1))/.2);const e=B.smooth(0,.05,p)*(1-B.smooth(.95,1,p));if(b.visible)b.scale.multiplyScalar(1).setScalar(Math.max(.001,e*amount(4.1,99,.1)))});
    cars.forEach(c=>{const p=((B.still?0:t*.03)+c.p)%1;const e=B.smooth(0,.04,p)*(1-B.smooth(.96,1,p));if(c.a==='x'){const x=-9.9+22.4*p;c.h.position.set(c.dir>0?x:2.6-x,.09*Math.exp(-(((c.dir>0?x:2.6-x)-rx(-2.3))**2)/5)+.03,-2.3+c.dir*.27);c.h.rotation.y=c.dir>0?0:Math.PI}else{const z=(-D+.5)+(2*D-1)*p;c.h.position.set(-11.1+c.dir*.4,.03,z*c.dir);c.h.rotation.y=-c.dir*Math.PI/2}if(c.h.visible)c.h.scale.setScalar(Math.max(.001,1.12*e*amount(1.3,99,c.p*.5)))});
    const asp=w/h,dist=(asp<1?64/Math.max(.46,asp)*.72:asp<1.5?58:50)/zoom;cam.aspect=asp;
    cam.position.set(Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(0,-.4,0);
    cam.setViewOffset(w,h,-opt.offset[0]*w,-opt.offset[1]*h,w,h);cam.updateProjectionMatrix();R.render(S,cam);
  });
  if(opt.drag!==false){canvas.style.touchAction='pan-y';canvas.style.cursor='grab';
    canvas.addEventListener('pointerdown',e=>{drag=e.clientX;yt=null;canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing'});
    canvas.addEventListener('pointermove',e=>{if(drag===null)return;const d=(e.clientX-drag)*.006;yaw-=d;vy=-d*.6;drag=e.clientX});
    ['pointerup','pointercancel'].forEach(n=>canvas.addEventListener(n,()=>{drag=null;canvas.style.cursor='grab'}))}
  return{stage:v=>{st=v},night:v=>{ngt=v},turn:d=>{vy+=d},view:(y,z)=>{yt=y;zt=z},offset:(x,y)=>{opt.offset=[x,y]}};
};

/* The night drive: a wet road through Juru. Years are painted on the asphalt, pictures stand at the roadside.
   NightRoad(canvas, stops:[{year,img}]).at(0..1) */
window.NightRoad=function(canvas,stops){
  const T=THREE,B=window.Board;let R;try{R=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})}catch(e){return null}
  R.setPixelRatio(Math.min(devicePixelRatio||1,1.6));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.45;
  const S=new T.Scene(),BG=0x11151b;S.fog=new T.FogExp2(BG,.0145);{const c=document.createElement('canvas');c.width=8;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);[[0,'#07090c'],[.3,'#0b1016'],[.46,'#1b2632'],[.505,'#4a4238'],[.53,'#141619'],[1,'#0a0b0d']].forEach(q=>g.addColorStop(...q));x.fillStyle=g;x.fillRect(0,0,8,512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;S.background=t};
  const cam=new T.PerspectiveCamera(52,1,.1,190),GAP=46,LEN=GAP*(stops.length+1.4);
  let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  const cx=z=>9*Math.sin(z*.017)+4*Math.sin(z*.041+1),pt=(z,o=0)=>{const d=(cx(z+.5)-cx(z-.5)),l=Math.hypot(d,1);return[cx(z)+o/l,-z-o*-d/l]};
  /* road ribbon */
  const ribbon=(a,b,y,z0,z1,step)=>{const v=[],u=[],q=[];let n=0;for(let z=z0;z<=z1+.001;z+=step){const l=pt(z,a),r=pt(z,b);v.push(l[0],y,l[1],r[0],y,r[1]);u.push(0,(z-z0)/7,1,(z-z0)/7);if(n)q.push(n*2-2,n*2-1,n*2,n*2-1,n*2+1,n*2);n++}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(q);g.computeVertexNormals();return g};
  const noise=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),d=x.createImageData(w,h);for(let i=0;i<w*h;i++){const n=f(i%w,i/w|0);d.data.set([n,n,n,255],i*4)}x.putImageData(d,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
  const wet=noise(256,256,(x,y)=>95+75*Math.sin(x*.0491+1.7*Math.sin(y*.0245))*Math.sin(y*.0736+x*.0245)+rnd()*70),grit=noise(256,256,()=>70+rnd()*150);
  const asphalt=new T.MeshStandardMaterial({color:0x34363a,roughness:1,roughnessMap:wet,bumpMap:grit,bumpScale:.5,metalness:.15,side:T.DoubleSide});
  S.add(new T.Mesh(ribbon(-6.2,6.2,0,-30,LEN+130,1.5),asphalt));
  const ground=new T.Mesh(new T.PlaneGeometry(600,900).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x0f1410,roughness:1}));ground.position.set(0,-.06,-LEN/2);S.add(ground);
  const paint=new T.MeshStandardMaterial({color:0xd8d5cc,roughness:.55,side:T.DoubleSide});
  [-5.7,5.6].forEach(o=>S.add(new T.Mesh(ribbon(o,o+.13,.012,-30,LEN+130,1.5),paint)));
  const ds=[];for(let z=-26;z<LEN+120;z+=7){if(stops.some((s,i)=>Math.abs(z-(i+1)*GAP)<8))continue;ds.push(ribbon(-.08,.08,.012,z,z+3,1.5).toNonIndexed())}S.add(new T.Mesh(T.mergeGeometries(ds),paint));
  /* soft light sprite, kerb lamps */
  const glow=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.12,'rgba(255,255,255,.5)');g.addColorStop(.4,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
  const lampG=[],heads=[],HV=[];for(let z=-12;z<LEN+110;z+=19){const s=(Math.round(z/19)%2)?1:-1,p=pt(z,s*7.1),q=pt(z,s*5.4);lampG.push(new T.CylinderGeometry(.045,.07,7,6).translate(p[0],3.5,p[1]));const arm=new T.CylinderGeometry(.035,.035,1.75,5).rotateZ(Math.PI/2);arm.rotateY(Math.atan2(-(q[1]-p[1]),q[0]-p[0]));arm.translate((p[0]+q[0])/2,7,(p[1]+q[1])/2);lampG.push(arm);HV.push([q[0],6.9,q[1]])}
  S.add(new T.Mesh(T.mergeGeometries(lampG),new T.MeshStandardMaterial({color:0x26292c,roughness:.5,metalness:.6})));
  const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(HV.flat(),3));S.add(new T.Points(pg,new T.PointsMaterial({map:glow,color:0xffd7a3,size:4.6,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:true})));
  const pool=new T.MeshBasicMaterial({map:glow,color:0xffc27a,transparent:true,opacity:.55,depthWrite:false,blending:T.AdditiveBlending});HV.forEach(h=>{const m=new T.Mesh(new T.PlaneGeometry(11,17).rotateX(-Math.PI/2),pool);m.position.set(h[0],.03,h[2]);S.add(m)});
  /* palms */
  const leaf=[];for(let k=0;k<13;k++){const a=k/13*6.283,L=2.1+.5*(k%3),v=[],N=7;for(let i=0;i<N;i++){const t=i/N,t2=(i+1)/N,f=t=>[t*L,.75*Math.sin(t*2.3)-1.5*t*t,.3*Math.sin(Math.min(1,t*1.1+.12)*3.1)];const A=f(t),C=f(t2);v.push(A[0],A[1],-A[2],A[0],A[1]+.06,A[2],C[0],C[1],-C[2],A[0],A[1]+.06,A[2],C[0],C[1]+.06,C[2],C[0],C[1],-C[2])}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();g.rotateY(a);leaf.push(g)}
  const trunk=new T.CylinderGeometry(.1,.17,6.2,7).toNonIndexed();trunk.deleteAttribute('uv');trunk.translate(0,-3.1,0);const palm=T.mergeGeometries([...leaf,trunk]);palm.translate(0,6.2,0);
  const P=[];for(let z=-20;z<LEN+120;z+=5.2){[-1,1].forEach(s=>{if(rnd()<.72&&!stops.some((q,i)=>s===((i%2)?-1:1)&&Math.abs(z-((i+1)*GAP+9))<10))P.push([...pt(z,s*(10+rnd()*13)),.75+rnd()*.75,rnd()*6.28])})}
  const IP=new T.InstancedMesh(palm,new T.MeshStandardMaterial({color:0x3c5038,roughness:.8,side:T.DoubleSide}),P.length),M=new T.Matrix4(),Q=new T.Quaternion(),U=new T.Vector3(0,1,0);P.forEach((p,i)=>{M.compose(new T.Vector3(p[0],-.1,p[1]),Q.setFromAxisAngle(U,p[3]),new T.Vector3(p[2],p[2],p[2]));IP.setMatrixAt(i,M)});IP.frustumCulled=false;S.add(IP);
  /* years on the asphalt, pictures on the verge */
  const L=new T.TextureLoader(),boards=[];
  stops.forEach((s,i)=>{const z=(i+1)*GAP,c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d');x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.font='700 400px "Mona Sans",Arial';x.save();x.translate(512,512);x.scale(1.02,2.35);x.fillText(s.year,0,16);x.restore();
    x.globalCompositeOperation='destination-out';for(let k=0;k<2600;k++){x.globalAlpha=rnd()*.55;x.fillRect(rnd()*1024,rnd()*1024,1+rnd()*4,1+rnd()*13)}
    const t=new T.CanvasTexture(c);t.anisotropy=16;t.colorSpace=T.SRGBColorSpace;const h=Math.atan2(cx(z+1)-cx(z-1),2);
    const y=new T.Mesh(new T.PlaneGeometry(10.4,10.4),new T.MeshStandardMaterial({map:t,color:0xf4f0e6,emissive:0xf4f0e6,emissiveMap:t,emissiveIntensity:.24,transparent:true,roughness:.6,depthWrite:false}));y.rotation.set(-Math.PI/2,0,-h);const p=pt(z);y.position.set(p[0],.022,p[1]);S.add(y);
    const sd=(i%2)?-1:1,b=pt(z+11,sd*9.6),g=new T.Group(),mt=new T.MeshBasicMaterial({color:0x000000,toneMapped:false,fog:false});L.load(s.img,q=>{q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;mt.map=q;mt.needsUpdate=true});
    const f=new T.Mesh(new T.PlaneGeometry(11.2,6.3),mt);f.position.y=5;g.add(f);const bk=new T.Mesh(new T.BoxGeometry(11.5,6.6,.16),new T.MeshStandardMaterial({color:0x17191c,roughness:.5}));bk.position.set(0,5,-.1);g.add(bk);[-3.6,3.6].forEach(k=>{const l=new T.Mesh(new T.BoxGeometry(.16,1.9,.16),bk.material);l.position.set(k,.9,-.1);g.add(l)});
    const sp=new T.Mesh(new T.PlaneGeometry(17,10).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:glow,color:0xffe2bd,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));sp.position.set(0,.05,2);g.add(sp);
    g.position.set(b[0],0,b[1]);g.rotation.y=-h-sd*.42;S.add(g);boards.push({mt,sp:sp.material,z:z+11,v:0,x:b[0],zz:b[1]})});
  /* our car */
  S.add(new T.HemisphereLight(0x8ea6cc,0x1a1c1a,1.1));const L1=new T.SpotLight(0xfff3dc,1500,120,.6,.8,1.5);S.add(L1,L1.target);
  let to=0,cur=0,mx=0,my=0,sx=0,sy=0;if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
  let w=0,h=0;B.whileVisible(canvas,(t,dt)=>{const cw=canvas.clientWidth,ch=canvas.clientHeight;if(!cw)return;if(cw!==w||ch!==h){w=cw;h=ch;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?66:50;cam.updateProjectionMatrix()}
    cur+=(to-cur)*(B.still?1:Math.min(1,dt*5));sx+=(mx-sx)*Math.min(1,dt*3);sy+=(my-sy)*Math.min(1,dt*3);
    const u=cur*(stops.length-.42),k0=Math.floor(u),f=u-k0,z=1+GAP*(k0+f+.105*Math.sin(f*6.2832)),p=pt(z),a=pt(z+15);cam.position.set(p[0],3.1,p[1]);cam.lookAt(a[0]+sx*1.6,1.7-sy*.5,a[1]);cam.rotateZ((cx(z+6)-2*cx(z)+cx(z-6))*-.02);
    L1.position.set(p[0],1.5,p[1]);const g=pt(z+24);L1.target.position.set(g[0]+sx*5,.2,g[1]);
    boards.forEach(b=>{const d=b.z-z,v=B.smooth(58,40,d)*1;b.v+=(v-b.v)*Math.min(1,dt*6);const k=b.v*(.92+.08*Math.sin(t*37)*(b.v<.95?1:0));b.mt.color.setScalar(k*.95+.015);b.sp.opacity=k*.3});R.render(S,cam)});
  return{at:v=>{to=v}};
};

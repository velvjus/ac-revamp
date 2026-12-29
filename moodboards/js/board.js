/* Shared helpers for the mood boards. Plain script, no build step. */
(function(){
  const doc=document.documentElement;doc.classList.add('js');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
  const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
  let lenis=null;
  addEventListener('DOMContentLoaded',()=>{
    if(!still&&window.Lenis){lenis=new Lenis({lerp:.11});const f=t=>{lenis.raf(t);requestAnimationFrame(f)};requestAnimationFrame(f)}
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'99999px 0px -8% 0px'});
    document.querySelectorAll('[data-in]').forEach(e=>io.observe(e));
    const px=[...document.querySelectorAll('[data-drift]')];
    if(!still&&px.length){const f=()=>{const h=innerHeight;px.forEach(e=>{const r=(e.parentElement).getBoundingClientRect();if(r.bottom<-h||r.top>2*h)return;const c=(r.top+r.height/2-h/2)/h;e.style.translate='0 '+(c*parseFloat(e.dataset.drift)*Math.min(1,innerWidth/1440)**1.4).toFixed(1)+'px'});requestAnimationFrame(f)};requestAnimationFrame(f)}
  });
  /* run(frame) only while the element is on screen */
  function whileVisible(el,frame){
    let on=false,last=0;const loop=t=>{if(!on)return;frame(t/1000,Math.min(.05,(t-last)/1000));last=t;requestAnimationFrame(loop)};
    new IntersectionObserver(es=>{const v=es[es.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(loop)}else if(!v)on=false},{rootMargin:'10%'}).observe(el);
  }
  /* 0..1 progress of a tall .scene with a sticky .stage inside */
  const progress=el=>{const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))};
  /* one picture, one fragment shader; the <img> underneath stays as the fallback */
  function picture(canvas,src,frag,uniforms){
    const gl=canvas.getContext('webgl',{antialias:false,premultipliedAlpha:false});if(!gl)return;
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
    const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D img;uniform vec2 res,isz,focus;uniform float time;vec2 cover(vec2 p){float s=res.x/res.y,i=isz.x/isz.y;vec2 k=s>i?vec2(1.,i/s):vec2(s/i,1.);return (p-focus)*k+focus;}\n'+frag));
    gl.linkProgram(p);gl.useProgram(p);
    const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    const u=n=>gl.getUniformLocation(p,n);const im=new Image();
    im.onload=()=>{gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      const draw=t=>{const d=Math.min(devicePixelRatio||1,1.5),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d);if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}gl.viewport(0,0,w,h);
        gl.uniform2f(u('res'),w,h);gl.uniform2f(u('isz'),im.width,im.height);gl.uniform1f(u('time'),t);
        const q=uniforms(t,w,h);for(const k in q){const x=q[k];Array.isArray(x)?gl['uniform'+x.length+'f'](u(k),...x):gl.uniform1f(u(k),x)}gl.drawArrays(gl.TRIANGLES,0,3)};
      whileVisible(canvas,draw)};
    im.src=src;
  }
  window.Board={still,clamp,smooth,whileVisible,progress,picture,get lenis(){return lenis}};
})();

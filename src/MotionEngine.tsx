import { useEffect, useRef } from "react";

type Spring = {x:number;y:number;vx:number;vy:number;tx:number;ty:number};
export function useSpatialMotion(route:string,paused:boolean){
 useEffect(()=>{
  if(paused||matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(pointer: fine)").matches)return;
  const root=document.querySelector(".j-main");if(!root)return;
  const states=new Map<HTMLElement,Spring>();let raf=0,last=0;
  const tick=(now:number)=>{
   const dt=Math.min(.032,Math.max(.001,(now-(last||now-16))/1000));last=now;let active=false;
   states.forEach((s,el)=>{
    s.vx+=(145*(s.tx-s.x)-23*s.vx)*dt;s.vy+=(145*(s.ty-s.y)-23*s.vy)*dt;
    s.x+=s.vx*dt;s.y+=s.vy*dt;
    el.style.setProperty("--mx",s.x.toFixed(3));el.style.setProperty("--my",s.y.toFixed(3));
    if(Math.abs(s.tx-s.x)+Math.abs(s.ty-s.y)+Math.abs(s.vx)+Math.abs(s.vy)>.025)active=true;
   });
   raf=active?requestAnimationFrame(tick):0;if(!active)last=0;
  };
  const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const selector=".j-orbit,.ls-live-stage,.ls-life-spread,.sig-stage,.j-work-image,.j-collage button,.j-next-cover";
  const move=(e:Event)=>{
   const p=e as PointerEvent;if(p.pointerType!=="mouse")return;
   const el=(p.target as Element).closest<HTMLElement>(selector);
   states.forEach((s,k)=>{if(k!==el){s.tx=0;s.ty=0}});
   if(el){const r=el.getBoundingClientRect();const s=states.get(el)||{x:0,y:0,vx:0,vy:0,tx:0,ty:0};s.tx=Math.max(-1,Math.min(1,(p.clientX-r.left)/Math.max(1,r.width)*2-1));s.ty=Math.max(-1,Math.min(1,(p.clientY-r.top)/Math.max(1,r.height)*2-1));states.set(el,s)}
   wake();
  };
  const leave=()=>{states.forEach(s=>{s.tx=0;s.ty=0});wake()};
  root.addEventListener("pointermove",move,{passive:true});root.addEventListener("pointerleave",leave);
  return()=>{cancelAnimationFrame(raf);root.removeEventListener("pointermove",move);root.removeEventListener("pointerleave",leave);states.forEach((_,el)=>{el.style.removeProperty("--mx");el.style.removeProperty("--my")})};
 },[route,paused]);
}

export function Lens({src,enabled}:{src:string;enabled:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas||!enabled||matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(pointer: fine)").matches)return;
  const gl=canvas.getContext("webgl",{alpha:true,antialias:false,powerPreference:"low-power"});if(!gl)return;
  const shader=(type:number,source:string)=>{const sh=gl.createShader(type);if(!sh)return null;gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){gl.deleteShader(sh);return null}return sh};
  const vs=shader(gl.VERTEX_SHADER,"attribute vec2 a; varying vec2 uv; void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}");
  const fs=shader(gl.FRAGMENT_SHADER,"precision mediump float; varying vec2 uv; uniform sampler2D photo; uniform vec2 fit; uniform vec2 pointer; uniform float strength; void main(){vec2 p=(uv-.5)*fit+.5;vec2 d=uv-pointer;float w=exp(-dot(d,d)*9.);p+=d*w*strength*.11;gl_FragColor=texture2D(photo,clamp(p,.002,.998));}");
  const program=gl.createProgram();const buffer=gl.createBuffer();const texture=gl.createTexture();
  if(!vs||!fs||!program||!buffer||!texture){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);if(program)gl.deleteProgram(program);if(buffer)gl.deleteBuffer(buffer);if(texture)gl.deleteTexture(texture);return}
  gl.attachShader(program,vs);gl.attachShader(program,fs);gl.bindAttribLocation(program,0,"a");gl.linkProgram(program);
  gl.deleteShader(vs);gl.deleteShader(fs);
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteBuffer(buffer);gl.deleteTexture(texture);return}
  gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const fit=gl.getUniformLocation(program,"fit"),pointer=gl.getUniformLocation(program,"pointer"),strength=gl.getUniformLocation(program,"strength");
  let loaded=false,dead=false,raf=0,x=.5,y=.5,tx=.5,ty=.5,s=0,ts=0;const img=new Image();
  const draw=()=>{raf=0;if(dead||!loaded||gl.isContextLost())return;const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;
   const scale=Math.min(1.25,devicePixelRatio,1400/Math.max(r.width,r.height));const w=Math.max(1,Math.round(r.width*scale)),h=Math.max(1,Math.round(r.height*scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
   x+=(tx-x)*.16;y+=(ty-y)*.16;s+=(ts-s)*.14;
   const a=w/h,b=img.naturalWidth/img.naturalHeight;gl.viewport(0,0,w,h);gl.uniform2f(fit,Math.min(1,a/b),Math.min(1,b/a));gl.uniform2f(pointer,x,y);gl.uniform1f(strength,s);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);canvas.style.opacity="1";canvas.dataset.renderer="webgl";
   if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(ts-s)>.004)raf=requestAnimationFrame(draw);
  };
  const wake=()=>{if(!raf)raf=requestAnimationFrame(draw)};
  const parent=canvas.parentElement;
  const move=(e:PointerEvent)=>{const r=canvas.getBoundingClientRect();tx=(e.clientX-r.left)/Math.max(1,r.width);ty=1-(e.clientY-r.top)/Math.max(1,r.height);ts=1;wake()};
  const leave=()=>{ts=0;wake()};
  const lost=(e:Event)=>{e.preventDefault();dead=true;canvas.style.opacity="0";canvas.dataset.renderer="fallback";cancelAnimationFrame(raf)};
  const resize=new ResizeObserver(wake);resize.observe(canvas);
  canvas.addEventListener("webglcontextlost",lost);parent?.addEventListener("pointermove",move);parent?.addEventListener("pointerleave",leave);
  img.onload=()=>{if(dead)return;try{gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);loaded=true;wake()}catch{canvas.style.opacity="0"}};
  img.src=src;
  return()=>{dead=true;cancelAnimationFrame(raf);resize.disconnect();img.onload=null;parent?.removeEventListener("pointermove",move);parent?.removeEventListener("pointerleave",leave);canvas.removeEventListener("webglcontextlost",lost);canvas.style.opacity="0";canvas.dataset.renderer="fallback";gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program)};
 },[src,enabled]);
 return <canvas className="motion-lens" ref={ref} aria-hidden="true" data-renderer="fallback"/>;
}

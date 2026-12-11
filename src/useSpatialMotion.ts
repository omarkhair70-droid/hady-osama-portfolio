import { useEffect } from "react";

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


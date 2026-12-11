import {useEffect,useRef} from "react";

export function useScenePointer(route:string,blocked:boolean){
 const cursor=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=cursor.current;if(!el||blocked||!matchMedia("(hover: hover) and (pointer: fine)").matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  let raf=0,x=0,y=0,visible=false;
  const paint=()=>{raf=0;el.style.transform="translate3d("+x+"px,"+y+"px,0)";el.dataset.visible=String(visible)};
  const move=(e:PointerEvent)=>{
   const target=e.target instanceof Element?e.target.closest<HTMLElement>("[data-scene-action],.j-work-image,.j-next-cover,.j-collage button,.sc-piece,.sig-photo,.ls-monitor-image,.ls-live-shot,.ls-life-main"):null;
   if(e.pointerType!=="mouse"||!target){visible=false}else{
    visible=true;x=e.clientX;y=e.clientY;el.textContent=target.dataset.sceneAction||(target.matches(".sc-piece:not(.sc-selected),.ls-live-shot:not(.shot-1)")?"Focus":"Explore");
   }
   if(!raf)raf=requestAnimationFrame(paint);
  };
  const hide=()=>{visible=false;if(!raf)raf=requestAnimationFrame(paint)};
  document.addEventListener("pointermove",move,{passive:true});document.addEventListener("pointerdown",hide);document.addEventListener("pointerout",hide);
  return()=>{cancelAnimationFrame(raf);el.dataset.visible="false";document.removeEventListener("pointermove",move);document.removeEventListener("pointerdown",hide);document.removeEventListener("pointerout",hide)};
 },[route,blocked]);
 return cursor;
}

export function sceneCut(commit:()=>void,kind:string,done:()=>void){
 const doc=document.documentElement;
 doc.dataset.sceneCut=kind;
 const finish=()=>{delete doc.dataset.sceneCut;done()};
 const start=(document as Document & {startViewTransition?:(cb:()=>void)=>{finished:Promise<void>}}).startViewTransition;
 if(start){
  try{const transition=start.call(document,commit);void transition.finished.catch(()=>{}).finally(finish);return}catch{/* DOM fallback */}
 }
 const curtain=document.querySelector<HTMLElement>(".v17-cut");
 if(!curtain||!curtain.animate){commit();finish();return}
 const enter=curtain.animate([{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0)"}],{duration:240,easing:"cubic-bezier(.77,0,.18,1)",fill:"forwards"});
 void enter.finished.then(()=>{
  commit();enter.cancel();
  const exit=curtain.animate([{clipPath:"inset(0)"},{clipPath:"inset(100% 0 0 0)"}],{duration:390,easing:"cubic-bezier(.22,1,.36,1)",fill:"forwards"});
  return exit.finished.finally(()=>exit.cancel());
 }).catch(()=>{}).finally(finish);
}

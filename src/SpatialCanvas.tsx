import {useEffect,useRef,useState,type CSSProperties,type PointerEvent,type KeyboardEvent} from "react";
import {ArrowLeft,ArrowRight,ArrowUpRight,Minus,Plus,Maximize2,Crosshair} from "lucide-react";
import {Lens} from "./MotionEngine";
import "./spatial-canvas.css";

type Work={id:string;title:string;category:string;cover:string;tier?:string};
type Camera={x:number;y:number;z:number};
type Props<T extends Work>={projects:T[];selected:string;onSelect:(id:string)=>void;onOpen:(p:T,source?:HTMLElement)=>void;onArchive:()=>void;label:(c:string)=>string;paused:boolean;gpu:boolean;onGpu:(v:boolean)=>void;initialCamera?:Camera;onRemember:(camera:Camera)=>void;expanded?:boolean};
const clamp=(v:number,a:number,b:number)=>Math.max(a,Math.min(b,v));
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const pos=(i:number)=>{
 if(i===0)return{x:0,y:0,angle:0,w:320,h:240};
 const ring=Math.ceil((Math.sqrt(i+1)-1)/2),side=2*ring,offset=i-(2*ring-1)**2;
 const segment=Math.floor(offset/side),step=offset%side;
 const grid=segment===0?[ring,-ring+step+1]:segment===1?[ring-step-1,ring]:segment===2?[-ring,ring-step-1]:[-ring+step+1,-ring];
 return{x:grid[0]*370+Math.sin(i*2.9)*21,y:grid[1]*305+Math.cos(i*1.9)*19,angle:Math.sin(i*1.7)*5,w:i%4===0?310:i%3===0?216:270,h:i%3===0?252:198};
};
export default function SpatialCanvas<T extends Work>({projects,selected,onSelect,onOpen,onArchive,label,paused,gpu,onGpu,initialCamera,onRemember,expanded=false}:Props<T>){
 const limit=Math.max(1650,Math.ceil((Math.sqrt(projects.length)-1)/2)*370+100);
 const index=Math.max(0,projects.findIndex(p=>p.id===selected)),active=projects[index];
 const [query,setQuery]=useState("");
 const [scope,setScope]=useState<"all"|"featured">("all");
 const matches=projects.map((p,i)=>({p,i})).filter(({p})=>(scope==="all"||p.tier==="featured")&&p.title.toLowerCase().includes(query.trim().toLowerCase()));
 const stage=useRef<HTMLDivElement>(null),plane=useRef<HTMLDivElement>(null),meter=useRef<HTMLSpanElement>(null),map=useRef<SVGCircleElement>(null);
 const engine=useRef<{current:Camera;target:Camera;velocity:Camera;raf:number;last:number}>({current:initialCamera?{...initialCamera}:{...pos(index),z:.82},target:initialCamera?{...initialCamera}:{...pos(index),z:.82},velocity:{x:0,y:0,z:0},raf:0,last:0});
 const gesture=useRef<{id:number;x:number;y:number;startX:number;startY:number;lastX:number;lastY:number;lastT:number;vx:number;vy:number;moved:boolean}|null>(null);
 const block=useRef(false);
 const actions=useRef<{wake:()=>void;zoom:(factor:number)=>void;focus:(i:number)=>void}>({wake:()=>{},zoom:()=>{},focus:()=>{}});
 useEffect(()=>{
  const el=stage.current,world=plane.current;if(!el||!world)return;
  const e=engine.current;
  const paint=()=>{const c=e.current;world.style.transform="translate3d("+(-c.x*c.z)+"px,"+(-c.y*c.z)+"px,0) scale("+c.z+")";if(meter.current)meter.current.textContent=Math.round(c.z*100)+"%";map.current?.setAttribute("cx",String(50+c.x/limit*40));map.current?.setAttribute("cy",String(50+c.y/limit*40))};
  const tick=(t:number)=>{e.raf=0;const dt=Math.min(.032,Math.max(.001,(t-(e.last||t-16))/1000));e.last=t;let running=false;
   for(const k of ["x","y","z"] as const){const diff=e.target[k]-e.current[k];if(reduced()){e.current[k]=e.target[k];e.velocity[k]=0;continue}e.velocity[k]+=(diff*145-e.velocity[k]*24)*dt;e.current[k]+=e.velocity[k]*dt;if(Math.abs(diff)+Math.abs(e.velocity[k])>(k==="z"?.001:.12))running=true;else{e.current[k]=e.target[k];e.velocity[k]=0}}
   paint();if(running)e.raf=requestAnimationFrame(tick);else e.last=0;
  };
  const wake=()=>{if(!e.raf)e.raf=requestAnimationFrame(tick)};
  const zoom=(factor:number)=>{e.target.z=clamp(e.target.z*factor,.3,1.65);wake()};
  const focus=(i:number)=>{const p=pos(i);e.target.x=p.x;e.target.y=p.y;wake()};
  actions.current={wake,zoom,focus};
  const wheel=(event:WheelEvent)=>{if(paused)return;event.preventDefault();const r=el.getBoundingClientRect(),x=event.clientX-r.left-r.width/2,y=event.clientY-r.top-r.height/2;const before=e.target.z;const next=clamp(before*Math.exp(-event.deltaY*.0014),.3,1.65);e.target.x=clamp(e.target.x+x/before-x/next,-limit,limit);e.target.y=clamp(e.target.y+y/before-y/next,-limit,limit);e.target.z=next;wake()};
  el.addEventListener("wheel",wheel,{passive:false});paint();
  return()=>{el.removeEventListener("wheel",wheel);cancelAnimationFrame(e.raf);e.raf=0;e.last=0};
 },[paused,limit]);
 const enter=(p:T,source?:HTMLElement)=>{onRemember({...engine.current.target});onOpen(p,source)};
 const choose=(i:number)=>{const next=(i+projects.length)%projects.length;onSelect(projects[next].id);actions.current.focus(next)};
 const start=(event:PointerEvent<HTMLDivElement>)=>{if(event.button!==0||paused)return;const c=engine.current.target;gesture.current={id:event.pointerId,x:event.clientX,y:event.clientY,startX:c.x,startY:c.y,lastX:event.clientX,lastY:event.clientY,lastT:performance.now(),vx:0,vy:0,moved:false};block.current=false};
 const move=(event:PointerEvent<HTMLDivElement>)=>{const g=gesture.current;if(!g||g.id!==event.pointerId)return;const dx=event.clientX-g.x,dy=event.clientY-g.y;if(!g.moved&&Math.hypot(dx,dy)<7)return;g.moved=true;block.current=true;event.currentTarget.setPointerCapture(event.pointerId);event.currentTarget.dataset.dragging="true";const t=performance.now(),dt=Math.max(8,t-g.lastT);g.vx=.65*g.vx+.35*(event.clientX-g.lastX)/dt;g.vy=.65*g.vy+.35*(event.clientY-g.lastY)/dt;g.lastX=event.clientX;g.lastY=event.clientY;g.lastT=t;const e=engine.current;e.target.x=clamp(g.startX-dx/e.target.z,-limit,limit);e.target.y=clamp(g.startY-dy/e.target.z,-limit,limit);actions.current.wake()};
 const end=(event:PointerEvent<HTMLDivElement>)=>{const g=gesture.current;if(!g||g.id!==event.pointerId)return;const e=engine.current;if(g.moved&&event.type!=="pointercancel"&&!reduced()&&performance.now()-g.lastT<100){e.target.x=clamp(e.target.x-g.vx*150/e.target.z,-limit,limit);e.target.y=clamp(e.target.y-g.vy*150/e.target.z,-limit,limit);actions.current.wake()}gesture.current=null;delete event.currentTarget.dataset.dragging;window.setTimeout(()=>block.current=false,100)};
 const keys=(event:KeyboardEvent<HTMLElement>)=>{if((event.target as HTMLElement).closest("input,select"))return;if(event.key==="ArrowLeft"||event.key==="ArrowRight"){event.preventDefault();choose(index+(event.key==="ArrowRight"?1:-1))}else if(event.key==="+"||event.key==="="||event.key==="-"){event.preventDefault();actions.current.zoom(event.key==="-"?.8:1.25)}};
 if(!active)return null;
 return <section className="sc-space" aria-label="Spatial photographic archive" onKeyDown={keys}>
 <div className="sc-head"><div><span>HADY OSAMA / THE SPATIAL ARCHIVE</span><h1>Field of <em>vision.</em></h1></div><p>Every photograph is a point of entry.<br/>Move through the collection, follow your eye.</p></div>
 {expanded&&<div className="v23-field-tools"><div className="v23-field-scope" aria-label="Project scope"><button aria-pressed={scope==="all"} onClick={()=>setScope("all")}>All {projects.length}</button><button aria-pressed={scope==="featured"} onClick={()=>setScope("featured")}>Signature {projects.filter(p=>p.tier==="featured").length}</button></div><label><span>FIND A PROJECT</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the field" aria-label="Find a project"/></label><select aria-label="Jump to project" value="" onChange={e=>{if(e.target.value!==""){choose(Number(e.target.value));setQuery("")}}}><option value="">{matches.length} matches · jump to work</option>{matches.map(({p,i})=><option key={p.id} value={i}>{p.title}</option>)}</select></div>}
 <div className="sc-stage" ref={stage} onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
 <div className="sc-grid" aria-hidden="true"/><div className="sc-plane" ref={plane}>
 {projects.map((p,i)=>{const q=pos(i);return <button key={p.id} className={"sc-piece"+(i===index?" sc-selected":"")+(expanded&&scope==="featured"&&p.tier!=="featured"?" v23-muted-piece":"")} data-tier={p.tier} aria-label={(i===index?"Open ":"Focus ")+p.title} aria-pressed={i===index} tabIndex={i===index?0:-1} style={{"--px":q.x+"px","--py":q.y+"px","--pw":q.w+"px","--ph":q.h+"px","--pa":q.angle+"deg","--pd":(i===index?38:Math.sin(i*2.1)*48-15)+"px"} as CSSProperties} onClick={e=>{if(block.current)return;if(i===index)enter(p,e.currentTarget);else choose(i)}}><div className="sc-image"><img src={p.cover} alt="" draggable={false} loading={i<9?"eager":"lazy"}/>{i===index&&gpu&&!paused&&<Lens src={p.cover} enabled={true}/>}</div><span>{String(i+1).padStart(2,"0")} / {p.title}</span></button>})}
 </div>
 <div className="sc-reticle" aria-hidden="true"><Crosshair size={22}/></div><div className="sc-stage-label"><span>FREE EXPLORATION</span><span>DRAG TO MOVE / SCROLL TO ZOOM</span></div>
 </div>
 <div className="sc-console"><div className="sc-active" aria-live="polite"><small>{String(index+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")} · {label(active.category)}</small><h2>{active.title}</h2><button onClick={()=>enter(active,stage.current?.querySelector<HTMLElement>(".sc-selected")||undefined)}>Enter project <ArrowUpRight size={17}/></button></div>
 <div className="sc-map" aria-hidden="true"><svg viewBox="0 0 100 100">{projects.map((p,i)=>{const q=pos(i);return <circle key={p.id} cx={50+q.x/limit*40} cy={50+q.y/limit*40} r={i===index?2.5:1.3} fill={i===index?"#e8c8a3":"#a4a79b"}/>})}<circle ref={map} cx="50" cy="50" r="8" fill="none" stroke="#e8c8a3" strokeWidth=".8"/></svg></div>
 <div className="sc-controls"><div><button aria-label="Previous project" onClick={()=>choose(index-1)}><ArrowLeft size={19}/></button><button aria-label="Next project" onClick={()=>choose(index+1)}><ArrowRight size={19}/></button><button aria-label="Zoom out" onClick={()=>actions.current.zoom(.8)}><Minus size={19}/></button><span ref={meter}>82%</span><button aria-label="Zoom in" onClick={()=>actions.current.zoom(1.25)}><Plus size={19}/></button><button aria-label="Center selected project" onClick={()=>actions.current.focus(index)}><Maximize2 size={17}/></button></div><div><button aria-pressed={gpu} onClick={()=>onGpu(!gpu)}>Lens {gpu?"on":"off"}</button><button onClick={()=>{onRemember({...engine.current.target});onArchive()}}>List view <ArrowUpRight size={15}/></button></div></div></div>
 </section>;
}

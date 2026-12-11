import { useLayoutEffect, useRef, type KeyboardEvent, type PointerEvent, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize, Minimize } from "lucide-react";
import "./signature.css";

type Frame = {src:string;alt?:string;width?:number;height?:number};
type Work = {id:string;title:string;category:string;cover:string;frames:Frame[]};
type Props<T extends Work> = {projects:T[];selected:number;full:boolean;onFull:(v:boolean)=>void;onSelect:(n:number)=>void;onOpen:(p:T,source:HTMLElement)=>void;onWorld:(i:number)=>void;onArchive:()=>void;resolveId?:(id:string)=>string;expanded?:boolean};
const acts=[
 {name:"Before",sub:"The moments between takes",world:0,tone:"#c5a280",ids:["breadfast-bts","arsenic-amira-adeeb","3ady-kan-kadab","haier-bts"]},
 {name:"During",sub:"The energy of the present",world:1,tone:"#b9a3df",ids:["red-bull-marwan-pablo","mr1-live","disco-misr-live","marwan-pablo-live"]},
 {name:"After",sub:"The things that stay with us",world:2,tone:"#b6c1a3",ids:["wear-your-feelings","eslam-shendy","lifestyle-billiards","sarah-el-seoudi"]}
];
const archiveActs=[
 {...acts[0],ids:["254028137","Dd9bTggjN9z","241318113","254411453"]},
 {...acts[1],ids:["227711055","215903985","248722801","242421247"]},
 {...acts[2],ids:["237506971","Dfm5ppZiHQi","215614703","DdjkKAmjQhS"]}
];
const n=(v:number)=>String(v).padStart(2,"0");
export default function Signature<T extends Work>({projects,selected,full,onFull,onSelect,onOpen,onWorld,onArchive,resolveId=id=>id,expanded=false}:Props<T>){
 const movements=expanded?archiveActs:acts;
 const shots=movements.flatMap((act,a)=>act.ids.flatMap((id,i)=>{const p=projects.find(x=>x.id===resolveId(id));if(!p)return [];const frame=p.frames[Math.min(i%2,p.frames.length-1)];return [{p,frame,act,a}]}));
 const index=Math.max(0,Math.min(selected,shots.length-1));
 const shot=shots[index];
 const drag=useRef<{x:number;id:number;dx:number}|null>(null);
 const suppress=useRef(false);
 const strip=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{const el=strip.current;const child=el?.children[index] as HTMLElement|undefined;if(el&&child)el.scrollTo({left:child.offsetLeft+child.offsetWidth/2-el.clientWidth/2,behavior:"instant"})},[index]);
 if(!shot)return null;
 const choose=(i:number)=>{const next=Math.max(0,Math.min(shots.length-1,i));onSelect(next);const el=strip.current;const child=el?.children[next] as HTMLElement|undefined;if(el&&child)el.scrollTo({left:child.offsetLeft+child.offsetWidth/2-el.clientWidth/2,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})};
 const keys=(e:KeyboardEvent<HTMLElement>)=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();choose(index+(e.key==="ArrowRight"?1:-1))}if(e.key==="Home"||e.key==="End"){e.preventDefault();choose(e.key==="Home"?0:shots.length-1)}};
 const start=(e:PointerEvent<HTMLElement>)=>{if(e.button!==0)return;drag.current={x:e.clientX,id:e.pointerId,dx:0};suppress.current=false};
 const move=(e:PointerEvent<HTMLElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;d.dx=e.clientX-d.x;if(Math.abs(d.dx)>14){suppress.current=true;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.style.setProperty("--slip",Math.max(-100,Math.min(100,d.dx))+"px")}};
 const end=(e:PointerEvent<HTMLElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;if(Math.abs(d.dx)>45)choose(index+(d.dx<0?1:-1));drag.current=null;e.currentTarget.style.removeProperty("--slip");window.setTimeout(()=>suppress.current=false,100)};
 return <section className="sig-space" style={{"--sig-tone":shot.act.tone} as CSSProperties} onKeyDown={keys} aria-label="The interval, a selected photographic sequence">
 <div className="sig-heading"><div><span>HADY OSAMA / A SELECTED EDIT</span><h1>The <em>interval.</em></h1></div><p>Before. During. After.<br/>Twelve photographs across three worlds.<br/>An invitation to notice what remains.</p></div>
 <div className="sig-acts" aria-label="Three movements">{movements.map((act,i)=><button key={act.name} aria-pressed={shot.a===i} onClick={()=>choose(shots.findIndex(x=>x.a===i))}><small>0{i+1}</small><span>{act.name}</span><i/></button>)}</div>
 <div className="sig-stage" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
 <div className="sig-atmosphere" aria-hidden="true" style={{backgroundImage:"url("+JSON.stringify(shot.frame.src)+")"}}/>
 <button className="sig-photo" onClick={e=>{if(!suppress.current)onOpen(shot.p,e.currentTarget)}} aria-label={"Open "+shot.p.title}>
 <img key={shot.frame.src} src={shot.frame.src} alt={shot.frame.alt||shot.p.title} className={full?"sig-full":""} draggable={false}/>
 <span className="sig-corner tl"/><span className="sig-corner tr"/><span className="sig-corner bl"/><span className="sig-corner br"/>
 <span className="sig-photo-enter">ENTER THE STORY <ArrowUpRight size={17}/></span>
 </button>
 <span className="sig-side-label">{shot.act.sub}</span><span className="sig-frame-number">{n(index+1)} / {n(shots.length)}</span>
 </div>
 <div className="sig-controls"><div aria-live="polite"><small>MOVEMENT 0{shot.a+1} / {shot.act.name.toUpperCase()}</small><h2>{shot.p.title}</h2></div><div className="sig-actions"><button onClick={()=>onFull(!full)} aria-pressed={full} aria-label={full?"Show editorial crop":"Show entire photograph"}>{full?<Minimize size={18}/>:<Maximize size={18}/>}<span>{full?"Editorial":"Full frame"}</span></button><button onClick={()=>choose(index-1)} disabled={index===0} aria-label="Previous photograph"><ArrowLeft/></button><button onClick={()=>choose(index+1)} disabled={index===shots.length-1} aria-label="Next photograph"><ArrowRight/></button></div></div>
 <div className="sig-progress" role="progressbar" aria-label="Selected edit progress" aria-valuemin={0} aria-valuemax={shots.length} aria-valuenow={index+1}><i style={{width:(index+1)/shots.length*100+"%"}}/></div>
 <div className="sig-strip" ref={strip}>{shots.map((s,i)=><button key={s.p.id+'-'+i} aria-pressed={i===index} aria-label={"Select photograph "+n(i+1)+": "+s.p.title} onClick={()=>choose(i)}><img src={s.frame.src} alt="" loading="lazy"/><span>{n(i+1)}</span></button>)}</div>
 <div className="sig-exit"><span>SWIPE / ARROW KEYS / SELECT A FRAME</span><button onClick={()=>onWorld(shot.act.world)}>Explore {shot.act.name==="Before"?"On Set":shot.act.name==="During"?"Live":"Lifestyle"} <ArrowUpRight size={16}/></button><button onClick={onArchive}>All projects <ArrowUpRight size={16}/></button></div>
 </section>;
}

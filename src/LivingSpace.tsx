import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Crosshair } from "lucide-react";
import "./living-spaces.css";

type Work = { id:string; title:string; category:string; cover:string; frames:{src:string;alt?:string}[]; kind:"STORY"|"BEHANCE" };
type Props<T extends Work> = { world:string; items:T[]; activeId:string; onSelect:(id:string)=>void; onOpen:(p:T,source:HTMLElement)=>void; onArchive:()=>void; label:(s:string)=>string };
const num=(n:number)=>String(n).padStart(2,"0");
const wrap=(n:number,l:number)=>(n+l)%l;
const motionOff=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LivingSpace<T extends Work>({world,items,activeId,onSelect,onOpen,onArchive,label}:Props<T>){
  const index=Math.max(0,items.findIndex(p=>p.id===activeId));
  const active=items[index];
  const [detail,setDetail]=useState(0);
  const rail=useRef<HTMLDivElement>(null);
  const stage=useRef<HTMLElement>(null);
  const gesture=useRef<{x:number;id:number;dx:number}|null>(null);
  const ignoreClick=useRef(false);
  if(!active)return null;
  const select=(i:number,scroll=true)=>{
    const n=wrap(i,items.length);onSelect(items[n].id);setDetail(0);
    if(scroll){const el=rail.current;const child=el?.children[n] as HTMLElement|undefined;if(el&&child)el.scrollTo({left:child.offsetLeft+child.offsetWidth/2-el.clientWidth/2,behavior:motionOff()?"instant":"smooth"});}
  };
  const keys=(e:KeyboardEvent<HTMLElement>)=>{
    if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();select(index+(e.key==="ArrowRight"?1:-1))}
  };
  const pointer=(e:PointerEvent<HTMLElement>)=>{
    if(e.pointerType!=="mouse"||motionOff())return;
    const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--sx",String((e.clientX-r.left)/r.width-.5));e.currentTarget.style.setProperty("--sy",String((e.clientY-r.top)/r.height-.5));
  };
  const reset=(e:PointerEvent<HTMLElement>)=>{e.currentTarget.style.setProperty("--sx","0");e.currentTarget.style.setProperty("--sy","0")};
  const start=(e:PointerEvent<HTMLElement>)=>{if(e.button!==0)return;gesture.current={x:e.clientX,id:e.pointerId,dx:0};ignoreClick.current=false};
  const move=(e:PointerEvent<HTMLElement>)=>{const g=gesture.current;if(!g||g.id!==e.pointerId)return;g.dx=e.clientX-g.x;if(Math.abs(g.dx)>14){ignoreClick.current=true;e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.style.setProperty("--swipe",Math.max(-100,Math.min(100,g.dx))+"px")}};
  const end=(e:PointerEvent<HTMLElement>)=>{const g=gesture.current;if(!g||g.id!==e.pointerId)return;if(Math.abs(g.dx)>45)select(index+(g.dx<0?1:-1));gesture.current=null;e.currentTarget.style.removeProperty("--swipe");window.setTimeout(()=>ignoreClick.current=false,100)};
  const arrows=<div className="ls-arrows"><button onClick={()=>select(index-1)} aria-label="Previous work"><ArrowLeft size={20}/></button><span>{num(index+1)} <i/> {num(items.length)}</span><button onClick={()=>select(index+1)} aria-label="Next work"><ArrowRight size={20}/></button></div>;
  const archive=<button className="ls-archive-link" onClick={onArchive}>Browse the complete collection <ArrowUpRight size={17}/></button>;
  if(world==="on-set")return <section className="ls-space ls-set" ref={stage} onKeyDown={keys} onPointerMove={pointer} onPointerLeave={reset} aria-label="On set production contact desk">
    <div className="ls-kicker"><span>01 / ON SET</span><span><Crosshair size={13}/> THE CONTACT DESK</span></div>
    <div className="ls-set-head"><h1>Between<br/><em>takes.</em></h1><p>Production stills, commercial work and the people behind the frame.</p></div>
    <div className="ls-desk">
      <div className="ls-monitor"><span className="ls-monitor-top">SELECTED PROJECT <i/> {num(index+1)} / {num(items.length)}</span>
        <button className="ls-monitor-image" onClick={e=>onOpen(active,e.currentTarget)} aria-label={"Open "+active.title}><img key={active.id} src={active.frames[detail%active.frames.length]?.src||active.cover} alt={active.title}/><span><Crosshair size={18}/> ENTER PROJECT <ArrowUpRight size={17}/></span></button>
        <div className="ls-monitor-bottom"><span>{active.title}</span><small>{label(active.category)} / {active.frames.length} {active.frames.length===1?"FRAME":"FRAMES"}</small></div>
        <div className="ls-takes" aria-label="Preview project frames">{active.frames.map((f,i)=><button key={f.src+i} aria-pressed={detail%active.frames.length===i} onClick={()=>setDetail(i)} aria-label={"Preview frame "+(i+1)}><img src={f.src} alt="" loading="lazy"/><small>{num(i+1)}</small></button>)}</div>
      </div>
      <div className="ls-desk-list"><span>PROJECT LOG / SELECT A RECORD</span>{items.map((p,i)=><button key={p.id} aria-pressed={i===index} onClick={()=>select(i,false)}><img src={p.cover} alt="" loading="lazy"/><div><small>{num(i+1)} / {label(p.category)}</small><strong>{p.title}</strong></div><ArrowRight size={15}/></button>)}</div>
    </div><div className="ls-bottom">{arrows}{archive}</div>
  </section>;
  if(world==="live")return <section className="ls-space ls-live" ref={stage} onKeyDown={keys} onPointerMove={pointer} onPointerLeave={reset} aria-label="Live music and events stage">
    <div className="ls-live-atmosphere" aria-hidden="true" style={{backgroundImage:"url("+JSON.stringify(active.cover)+")"}}/>
    <div className="ls-kicker"><span>02 / LIVE</span><span>THE SPACE BETWEEN BEATS</span></div>
    <div className="ls-live-head"><h1>In the<br/><em>moment.</em></h1><p>Music, events and movement.<br/>Choose a moment to enter.</p></div>
    <div className="ls-live-stage" onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
      {[-1,0,1].map(offset=>{const p=items[wrap(index+offset,items.length)];return <button key={p.id} className={"ls-live-shot shot-"+(offset+1)} onClick={e=>{if(!ignoreClick.current){if(offset===0)onOpen(p,e.currentTarget);else select(index+offset)}}} aria-label={offset===0?"Open "+p.title:"Select "+p.title}><img src={p.cover} alt={p.title} draggable={false}/><span>{num(wrap(index+offset,items.length)+1)}</span>{offset===0&&<b>ENTER <ArrowUpRight size={20}/></b>}</button>})}
    </div>
    <div className="ls-live-now"><div><small>{label(active.category)} / NOW SHOWING</small><h2 aria-live="polite">{active.title}</h2></div>{arrows}</div>
    <div className="ls-live-rail" ref={rail}>{items.map((p,i)=><button key={p.id} onClick={()=>select(i)} aria-pressed={i===index} aria-label={"Select "+p.title}><img src={p.cover} alt="" loading="lazy"/><span>{num(i+1)}</span></button>)}</div>
    <div className="ls-bottom"><span>DRAG / SWIPE / ARROW KEYS</span>{archive}</div>
  </section>;
  return <section className="ls-space ls-life" aria-label="Lifestyle photographic editorial" onKeyDown={keys}>
    <div className="ls-kicker"><span>03 / LIFESTYLE</span><span>AN OPEN EDITORIAL</span></div>
    <div className="ls-life-head"><h1>Ways of<br/><em>seeing.</em></h1><p>Fashion, portraits and life outside the set. A collection to wander through at your own pace.</p><div>{arrows}</div></div>
    <div className="ls-life-spread" onPointerMove={pointer} onPointerLeave={reset}>
      <button className="ls-life-main" onClick={e=>onOpen(active,e.currentTarget)}><img key={active.id} src={active.cover} alt={active.title}/><span>{num(index+1)} / {label(active.category)} <ArrowUpRight size={20}/></span></button>
      <div className="ls-life-note"><small>FEATURED / {num(index+1)}</small><h2 aria-live="polite">{active.title}</h2><p>{active.frames.length} {active.frames.length===1?"photograph":"photographs"} in the available record.</p><button onClick={e=>onOpen(active,e.currentTarget)}>Read the story <ArrowUpRight size={16}/></button></div>
      <button className="ls-life-next" onClick={()=>select(index+1)}><img src={items[wrap(index+1,items.length)].cover} alt=""/><span>TURN THE PAGE <ArrowRight size={16}/></span></button>
    </div>
    <div className="ls-life-strip" ref={rail}>{items.map((p,i)=><button key={p.id} style={{"--n":i%3} as CSSProperties} aria-pressed={index===i} onClick={()=>select(i)}><img src={p.cover} alt="" loading="lazy"/><span>{num(i+1)} / {p.title}</span></button>)}</div>
    <div className="ls-bottom"><span>SELECT A STUDY / CONTINUE EXPLORING</span>{archive}</div>
  </section>;
}

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { flushSync } from "react-dom";
import "./journey.css";
import LivingSpace from "./LivingSpace";
import Signature from "./Signature";
import SpatialCanvas from "./SpatialCanvas";
import { Lens } from "./MotionEngine";
import { useSpatialMotion } from "./useSpatialMotion";
import "./motion.css";
import {sceneCut,useScenePointer} from "./sceneChoreography";
import "./choreography.css";
import rawPortfolio from "./data/portfolio.json";
import { directionFor } from "./projectArtDirection";
import "./project-art-direction.css";
import "./discovery.css";
import "./experience-refinement.css";
import { resolveArchive, type ExpandedProject, type ArchiveMedia } from "./archivePreview";

type Media = ArchiveMedia;
type StoryInput = {
  id: string; title: string; category: string; account: string;
  posts: { id: string; date: string | null; caption: string; url: string }[];
  media: Media[]; cover: string | null; postCount: number; sourceUrls: string[];
};
type BehanceInput = { slug: string; title: string; category: string; url: string; image: string | null; source: string };
type Credit = { role: string; value: string };
type LegacyProject = {
  id: string; title: string; category: string; kind: "STORY" | "BEHANCE";
  cover: string; frames: Media[]; date: string | null; description: string;
  credits: Credit[]; sources: string[]; account: string; postCount: number;
};
type Project = ExpandedProject;
type Portfolio = {
  stories: StoryInput[]; behanceProjects: BehanceInput[];
  about: string; location: string; availability: string;
  socials: { label: string; short: string; url: string }[];
  phone: string; phoneDisplay: string; taplink: string;
};

const portfolio = rawPortfolio as Portfolio;
const roleNames = [
  "Sound Mixing & Mastering", "Assistant producer", "Production House", "Director & Dop",
  "2nd unit camera", "Artist Manager", "Head of Production", "Graphic Designer",
  "Camera Assist", "Art Director", "Line producer", "Orchestra Music arrangement",
  "Creative Director", "Production team", "Photographer", "Photographer📸",
  "1st AD", "2nd AD", "1st AC", "2nd AC", "Make-up", "Colorist",
  "Producer", "Director", "Stylist", "Agency", "Editor", "Model", "Drone", "VO",
  "DOP", "Dop", "Star", "Corset", "📸"
];
const parseCredits = (captions: string): Credit[] => captions.split(/\r?\n/).map(line => line.trim()).filter(Boolean).flatMap(line => {
  const role = roleNames.find(name => line.toLowerCase().startsWith(name.toLowerCase() + " ") || line.toLowerCase().startsWith(name.toLowerCase() + ":"));
  if (!role) return [];
  const value = line.slice(role.length).replace(/^\s*:\s*|^\s+/, "").trim();
  return value ? [{ role, value }] : [];
}).filter((credit, index, all) => all.findIndex(item => item.role === credit.role && item.value === credit.value) === index);

const validFrames = (frames: Media[]) => frames.filter(frame => (frame.width ?? 1) > 0 && (frame.height ?? 1) > 0);
const storyProjects: Project[] = portfolio.stories.map(story => {
  const frames = validFrames(story.media);
  const captions = story.posts.map(post => post.caption).filter(Boolean);
  const description = captions.flatMap(caption => caption.split(/\r?\n/)).map(line => line.trim())
    .find(line => line && line.toLowerCase() !== story.title.toLowerCase() && !line.startsWith("#") && parseCredits(line).length === 0) ?? "";
  return {
    id: story.id, title: story.title, category: story.category, kind: "STORY" as const,
    cover: story.cover || frames[0]?.src || "", frames, date: story.posts.find(post => post.date)?.date ?? null,
    description, credits: parseCredits(captions.join("\n")), sources: story.sourceUrls,
    account: story.account, postCount: story.postCount
  };
}).filter(project => project.cover && project.frames.length);
const behanceProjects: Project[] = portfolio.behanceProjects.filter(project => project.image).map(project => ({
  id: "behance-" + project.slug, title: project.title, category: project.category, kind: "BEHANCE" as const,
  cover: project.image as string, frames: [{ src: project.image as string, alt: project.title }],
  date: null, description: "The complete published project lives on the original Behance page.",
  credits: [], sources: [project.url], account: "BEHANCE", postCount: 1
}));
const featuredOrder = [
  "red-bull-marwan-pablo", "wear-your-feelings", "eslam-shendy", "breadfast-bts",
  "mr1-live", "lifestyle-billiards", "arsenic-amira-adeeb", "event-portrait-dec-2026"
];
const legacyProjects: LegacyProject[] = [
  ...featuredOrder.map(id => storyProjects.find(project => project.id === id)).filter((project): project is Project => Boolean(project)),
  ...storyProjects.filter(project => !featuredOrder.includes(project.id)),
  ...behanceProjects
];
const archiveData = resolveArchive(legacyProjects);
const personalPortrait="/hady-portrait.webp";
const projects = archiveData.projects;
const worlds = [
  { id: "ON SET", name: "On Set", line: "Behind the frame", description: "Production stills, process, people and the moments between takes." },
  { id: "LIVE", name: "Live Music", line: "Inside the sound", description: "Artists, performances, stages and the energy beyond the spotlight." },
  { id: "EVENTS", name: "Events", line: "A moment in time", description: "People, atmosphere and the unscripted moments that make an occasion." },
  { id: "PEOPLE", name: "Portraits", line: "A study of presence", description: "Character-led portraits, artists and people in their own visual language." },
  { id: "FASHION", name: "Fashion", line: "Form / feeling / detail", description: "Editorial image-making, styling, movement, texture and personal expression." },
  { id: "LIFE", name: "Lifestyle", line: "Outside the frame", description: "Personal moments and visual stories beyond the set." },
  { id: "COMMERCIAL", name: "Commercial", line: "Made to be remembered", description: "Selected brand projects linked to their original presentations." },
  { id: "SPORT", name: "Sport", line: "Movement studies", description: "Movement-led coverage and the physical language of a moment." }
];
const labelFor = (category: string) => worlds.find(world => world.id === category)?.name ?? category;
const dateFor = (value: string | null) => {
  if (!value) return "UNDATED";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "UNDATED" : date.toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase();
};
const wrapIndex = (index: number, length: number) => length ? (index + length) % length : 0;


const featuredProjects=projects.filter(p=>p.tier==="featured");
const discoveryId=(id:string,legacy:string)=>archiveData.expanded&&projects.some(p=>p.id===id)?id:legacy;
const realms = [
  {name:"On set", sub:"Production / Commercial", tone:"#bd815f", categories:["ON SET","COMMERCIAL"], cover:discoveryId("254028137","breadfast-bts")},
  {name:"Live", sub:"Music / Events / Sport", tone:"#b8a1dc", categories:["LIVE","EVENTS","SPORT"], cover:discoveryId("248722801","mr1-live")},
  {name:"Lifestyle", sub:"Fashion / Portraits / Life", tone:"#a4b7a3", categories:["FASHION","PEOPLE","LIFE"], cover:discoveryId("237506971","wear-your-feelings")}
];
// Keep the primary source category, but allow theatrical and music productions to be discovered in both relevant worlds.
const belongsToRealm=(p:Project,r:typeof realms[number])=>r.categories.includes(p.category)||(archiveData.expanded&&r.name==="Live"&&["227711055","215903985","242421247"].includes(p.id));
const coverOf = (id:string) => projects.find(p=>p.id===archiveData.resolveId(id))?.cover || projects[0].cover;
const number = (n:number) => String(n).padStart(2,"0");
type View = "sequence"|"contact"|"layout";
type ArchiveMode = "wall"|"index"|"ribbon";
const reduced=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function App(){
  const [route,setRoute]=useState(location.hash.slice(1)||"home");
  const [realm,setRealm]=useState(0);
  const [editIndex,setEditIndex]=useState(0);
  const [canvasSelected,setCanvasSelected]=useState(projects[0].id);
  const [canvasGpu,setCanvasGpu]=useState(true);
  const [canvasCamera,setCanvasCamera]=useState<{x:number;y:number;z:number}|undefined>(undefined);
  const [editFull,setEditFull]=useState(true);
  const [spaceSelection,setSpaceSelection]=useState<Record<string,string>>({});
  const [filter,setFilter]=useState("ALL");
  const [archiveMode,setArchiveMode]=useState<ArchiveMode>("wall");
  const [view,setView]=useState<View>("sequence");
  const [fullGallery,setFullGallery]=useState(false);
  const [frame,setFrame]=useState<number|null>(null);
  const [progress,setProgress]=useState(0);
  const [handoff,setHandoff]=useState(0);
  const [menu,setMenu]=useState(false);
  const [menuPreview,setMenuPreview]=useState(0);
  const scenePointer=useScenePointer(route,menu||frame!==null);
  useSpatialMotion(route,menu);
  const [auto,setAuto]=useState(true);
  const [light,setLight]=useState(false);
  const [activeFrame,setActiveFrame]=useState(0);
  const [ribbonIndex,setRibbonIndex]=useState(0);
  const [moving,setMoving]=useState(false);
  const ribbon=useRef<HTMLDivElement>(null);
  const transitionLock=useRef(false);
  const positions=useRef(new Map<string,{y:number;filter:string;mode:ArchiveMode;ribbonX:number;ribbonIndex:number}>());
  const restore=useRef<{y:number;filter:string;mode:ArchiveMode;ribbonX:number;ribbonIndex:number}|undefined>(undefined);
  const drag=useRef<{id:number;x:number;dx:number;lastX:number;lastT:number;velocity:number;target:HTMLElement}|null>(null);
  const suppressClick=useRef(false);
  const nextTimer=useRef<number|undefined>(undefined);
  const main=useRef<HTMLElement>(null);
  const nextRef=useRef<HTMLElement>(null);
  const viewer=useRef<HTMLDialogElement>(null);
  const touch=useRef(0);
  const lastScroll=useRef(0);
  const armed=useRef(false);
  const [returning,setReturning]=useState("archive");
  const page=route.split("/")[0];
  const routeValue=page==="project"?archiveData.resolveId(route.split("/")[1]||""):route.split("/")[1]||"";
  const worldIndex=realms.findIndex(r=>r.name.toLowerCase().replace(" ","-")===routeValue);
  const projectRealm=page==="project"?realms.find(r=>r.categories.includes(projects.find(p=>p.id===routeValue)?.category||"")):undefined;
  const selectedRealm=realms[worldIndex]||projectRealm||realms[realm];
  const menuItems=[{id:"home",label:"Home",cover:coverOf(realms[realm].cover),note:"Three photographic worlds"},{id:"edit",label:"The interval",cover:coverOf("wear-your-feelings"),note:"A selected photographic edit"},{id:"canvas",label:"Field of vision",cover:coverOf("mr1-live"),note:"A spatial photographic archive"},{id:"archive",label:"All work",cover:coverOf("red-bull-marwan-pablo"),note:"The complete archive"},{id:"about",label:"About",cover:personalPortrait,note:"Behind the photograph"},{id:"contact",label:"Contact",cover:personalPortrait,note:"Bookings and collaborations"}];
  const worldProjects=projects.filter(p=>belongsToRealm(p,selectedRealm));
  const worldHighlights=worldProjects.filter(p=>p.tier==="featured");
  const collection=page==="world"?worldProjects:projects;
  const filtered=collection.filter(p=>filter==="ALL"||p.category===filter);
  const project=page==="project"?projects.find(p=>p.id===routeValue):undefined;
  const displayFrames=project?(fullGallery?(project.gallery||project.frames):project.frames):[];
  const art=directionFor(project?.id||"",archiveData.expanded);
  const directed=Boolean(art&&!fullGallery&&view==="sequence");
  const chapters=art?.chapters.filter(ch=>ch.at<displayFrames.length)||[];
  const chapterIndex=(i:number)=>Math.max(0,chapters.findLastIndex(ch=>ch.at<=i));
  const currentChapter=chapterIndex(activeFrame);
  const jumpChapter=(index:number)=>{const ch=chapters[index];if(!ch)return;setActiveFrame(ch.at);document.getElementById("art-chapter-"+ch.at)?.scrollIntoView({behavior:reduced()?"instant":"smooth",block:"start"})};
  const storyList=returning.startsWith("world/")?projects.filter(p=>realms.some(r=>"world/"+r.name.toLowerCase().replace(" ","-")===returning&&belongsToRealm(p,r))):projects;
  const projectOrder=storyList.includes(project!)?storyList:projects;
  const projectIndex=project?projectOrder.indexOf(project):0;
  const next=projectOrder[wrapIndex(projectIndex+1,projectOrder.length)];
  const prev=projectOrder[wrapIndex(projectIndex-1,projectOrder.length)];
  const sceneName=project?.title||(page==="world"?selectedRealm.name:menuItems.find(m=>m.id===page)?.label)||"Selected work";
  useEffect(()=>{document.title=page==="home"?"Hady Osama — Photographer | Through My Eyes":sceneName+" — Hady Osama";},[sceneName,page]);
  const resetScene=useCallback((saved?:{y:number;filter:string;mode:ArchiveMode;ribbonX:number;ribbonIndex:number})=>{
    setView("sequence");setFullGallery(false);setFrame(null);setFilter(saved?.filter||"ALL");if(saved)setArchiveMode(saved.mode);
    setProgress(0);setHandoff(0);setMenu(false);setActiveFrame(0);setRibbonIndex(saved?.ribbonIndex||0);
    armed.current=false;lastScroll.current=saved?.y||0;
  },[]);
  const go=useCallback((path:string,source?:HTMLElement,back=false)=>{
    if(path===route||transitionLock.current)return;
    positions.current.set(route,{y:window.scrollY,filter,mode:archiveMode,ribbonX:ribbon.current?.scrollLeft||0,ribbonIndex});
    restore.current=back?positions.current.get(path):undefined;
    const commit=()=>flushSync(()=>{
      history.pushState(null,"","#"+path);
      resetScene(restore.current);setRoute(path);
    });
    if(reduced()){commit();return;}
    transitionLock.current=true;
    const shot=source?.querySelector<HTMLImageElement>("img");
    const previous=document.querySelector<HTMLImageElement>(".j-project-cover>img");
    if(previous&&shot&&previous!==shot)previous.style.viewTransitionName="none";
    if(shot&&path.startsWith("project/"))shot.style.viewTransitionName="j-shot";
    const kind=path.startsWith("project/")&&shot?"image":back?"return":path.startsWith("world/")?"world":"chapter";
    sceneCut(commit,kind,()=>{transitionLock.current=false;if(shot?.isConnected)shot.style.viewTransitionName="";if(previous?.isConnected)previous.style.viewTransitionName="";});
  },[route,filter,archiveMode,resetScene,ribbonIndex]);
  const open=useCallback((p:Project,source?:HTMLElement)=>{
    if(page!=="project")setReturning(["world","edit","canvas","home"].includes(page)?route:"archive");
    go("project/"+p.id,source);
  },[page,route,go]);
  const enter=(i:number)=>go("world/"+realms[i].name.toLowerCase().replace(" ","-"));
  const closeOrNavigate=(id:string)=>{if(id===route)setMenu(false);else go(id)};
  useEffect(()=>{
    const sync=()=>{const path=location.hash.slice(1)||"home";restore.current=positions.current.get(path);resetScene(restore.current);setRoute(path)};
    window.addEventListener("hashchange",sync);
    return()=>window.removeEventListener("hashchange",sync);
  },[resetScene]);
  useLayoutEffect(()=>{
    const saved=restore.current;restore.current=undefined;
    window.scrollTo({top:saved?.y||0,behavior:"instant"});
    if(saved?.mode==="ribbon")ribbon.current?.scrollTo({left:saved.ribbonX,behavior:"instant"});
  },[route]);
  useEffect(()=>{
    if(!main.current||reduced())return;
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("j-in");observer.unobserve(entry.target)}
    }),{rootMargin:"0px 0px 10% 0px",threshold:.08});
    const nodes=main.current.querySelectorAll(".j-work,.j-frames figure,.j-story-intro,.j-credits,.j-world-links");
    nodes.forEach(node=>{node.classList.add("j-reveal");observer.observe(node)});
    return()=>{observer.disconnect();nodes.forEach(node=>node.classList.remove("j-reveal","j-in"))};
  },[route,filter,archiveMode,view,fullGallery]);
  useEffect(()=>{
    if(!project)return;
    const observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting)setActiveFrame(Number((e.target as HTMLElement).dataset.frame)||0);
    },{rootMargin:"-32% 0px -35% 0px"});
    main.current?.querySelectorAll("[data-frame]").forEach(node=>observer.observe(node));
    const preload=new Image();preload.src=next.cover;
    return()=>observer.disconnect();
  },[project,next,view,fullGallery]);
  useEffect(()=>{
    if(!menu)return;
    const old=document.body.style.overflow;document.body.style.overflow="hidden";
    const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
    document.querySelector<HTMLElement>(".j-menu button")?.focus({preventScroll:true});
    const trap=(e:KeyboardEvent)=>{
      if(e.key!=="Tab")return;
      const buttons=Array.from(document.querySelectorAll<HTMLElement>(".j-menu-trigger,.j-menu button"));
      const first=buttons[0],last=buttons[buttons.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}
    };
    window.addEventListener("keydown",trap);
    return()=>{document.body.style.overflow=old;window.removeEventListener("keydown",trap);if(previous?.isConnected)previous.focus({preventScroll:true})};
  },[menu]);
  useEffect(()=>{
    if(!project)return;
    const update=()=>{
      const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      const y=window.scrollY;
      if(main.current&&!reduced())main.current.style.setProperty("--cover-shift",Math.min(95,y*.13)+"px");
      setProgress(Math.min(100,Math.round(y/max*100)));
      if(nextRef.current){
        const rect=nextRef.current.getBoundingClientRect();
        const fraction=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(rect.height+window.innerHeight*.15)));
        setHandoff(Math.round(fraction*100));
        if(y>lastScroll.current+2&&fraction>.12)armed.current=true;
        if(auto&&armed.current&&y>lastScroll.current&&y>=max-2&&fraction>.85&&frame===null&&!menu&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
          armed.current=false;window.clearTimeout(nextTimer.current);nextTimer.current=window.setTimeout(()=>{if(window.scrollY>=document.documentElement.scrollHeight-window.innerHeight-5)open(next,nextRef.current?.querySelector<HTMLElement>(".j-next-cover")||undefined)},420);
        }
      }
      lastScroll.current=y;
    };
    window.addEventListener("scroll",update,{passive:true});update();
    return()=>{window.removeEventListener("scroll",update);window.clearTimeout(nextTimer.current)};
  },[project,next,auto,frame,menu,view,fullGallery,open]);
  useEffect(()=>{
    const d=viewer.current;
    if(frame!==null&&d&&!d.open)d.showModal();
    if(frame===null&&d?.open)d.close();
    if(frame===null)return;
    const old=document.body.style.overflow;document.body.style.overflow="hidden";
    return()=>{document.body.style.overflow=old};
  },[frame]);
  useEffect(()=>{
    const keys=(e:KeyboardEvent)=>{
      if(frame!==null&&project){
        if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();setFrame(i=>wrapIndex((i??0)+(e.key==="ArrowRight"?1:-1),displayFrames.length))}
      }else if(page==="home"&&!menu&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){
        e.preventDefault();setRealm(i=>wrapIndex(i+(e.key==="ArrowRight"?1:-1),realms.length));
      }
      if(e.key==="Escape"){setFrame(null);setMenu(false)}
    };
    window.addEventListener("keydown",keys);return()=>window.removeEventListener("keydown",keys);
  },[frame,project,page,menu,displayFrames.length]);
  const image=(p:Project,cls="",eager=false)=><img className={cls} src={p.cover} alt={p.title} loading={eager?"eager":"lazy"} decoding="async"/>;
  const moveRibbon=(direction:number)=>{const el=ribbon.current;if(!el)return;const index=Math.max(0,Math.min(filtered.length-1,ribbonIndex+direction));const target=el.children[index] as HTMLElement|undefined;if(target)el.scrollTo({left:target.offsetLeft+target.offsetWidth/2-el.clientWidth/2,behavior:reduced()?"instant":"smooth"})};
  const startDrag=(e:ReactPointerEvent<HTMLDivElement>)=>{if(e.button!==0)return;drag.current={id:e.pointerId,x:e.clientX,dx:0,lastX:e.clientX,lastT:performance.now(),velocity:0,target:e.currentTarget};suppressClick.current=false};
  const moveDrag=(e:ReactPointerEvent<HTMLDivElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const now=performance.now();const dt=Math.max(8,now-d.lastT);d.velocity=.65*d.velocity+.35*(e.clientX-d.lastX)/dt;d.lastX=e.clientX;d.lastT=now;d.dx=e.clientX-d.x;if(Math.abs(d.dx)>12){suppressClick.current=true;setMoving(true);d.target.setPointerCapture(e.pointerId);d.target.style.setProperty("--drag",Math.max(-150,Math.min(150,d.dx))+"px")}};
  const endDrag=(e:ReactPointerEvent<HTMLDivElement>)=>{const d=drag.current;if(!d||d.id!==e.pointerId)return;const projected=d.dx+(performance.now()-d.lastT<100?d.velocity*110:0);if(e.type!=="pointercancel"&&Math.abs(projected)>45)setRealm(i=>wrapIndex(i+(projected<0?1:-1),3));d.target.style.removeProperty("--drag");drag.current=null;setMoving(false);window.setTimeout(()=>suppressClick.current=false,80)};
  const archive=(items:Project[])=><div className={"j-archive "+(archiveMode==="index"?"j-index":"j-wall")}>
    {items.map((p,i)=><button key={p.id} onClick={e=>open(p,e.currentTarget)} className="j-work" style={{"--i":i%5} as CSSProperties}>
      <span className="j-work-image">{image(p)}<span>{number(i+1)}</span></span>
      <span className="j-work-info"><small>{labelFor(p.category)} / {p.kind==="BEHANCE"?"Source project":(p.gallery||p.frames).length+" frames"}</small><strong>{p.title}</strong><ArrowUpRight size={18}/></span>
    </button>)}
  </div>;
  return <div className={"journey"+(light?" j-light":"")} data-page={page} data-art={art?.style} data-expanded={archiveData.expanded} data-realm={selectedRealm.name.toLowerCase().replace(" ","-")} style={{"--world-tone":selectedRealm.tone} as CSSProperties}>
    <header className="j-header">
      <button className="j-brand" tabIndex={menu?-1:0} onClick={()=>go("home")}>Hady Osama<span> / PHOTOGRAPHER</span></button>
      <span className="j-location"><span className="v17-header-dot"/> {page==="home"?"CAIRO · AVAILABLE WORLDWIDE":sceneName}</span>
      <button className="j-menu-trigger" aria-controls="site-menu" aria-expanded={menu} onClick={()=>{if(!menu)setMenuPreview(Math.max(0,menuItems.findIndex(item=>item.id===page)));setMenu(v=>!v)}}>{menu?"Close":"Menu"} {menu?<X size={20}/>:<Menu size={20}/>}</button>
    </header>
    <nav id="site-menu" className="j-menu" data-open={menu} aria-hidden={!menu} inert={!menu} aria-label="Site navigation">
      <div className="m-menu-content"><div className="m-menu-list"><span>HADY OSAMA / NAVIGATION</span>{menuItems.map((item,i)=><button key={item.id} style={{"--order":i} as CSSProperties} className={menuPreview===i?"m-current":""} aria-current={page===item.id?"page":undefined} onPointerEnter={()=>setMenuPreview(i)} onFocus={()=>setMenuPreview(i)} onClick={()=>closeOrNavigate(item.id)}><small>{number(i+1)}</small><span>{item.label}</span><ArrowUpRight/></button>)}<button className="j-theme" onClick={()=>setLight(v=>!v)}>{light?"Light":"Dark"} mode</button></div>
      <div className="m-menu-preview" data-portrait={menuItems[menuPreview].id==="about"||menuItems[menuPreview].id==="contact"}><div className="m-menu-picture"><img key={menuItems[menuPreview].cover} src={menuItems[menuPreview].cover} alt="" /><Lens src={menuItems[menuPreview].cover} enabled={menu}/></div><span>{number(menuPreview+1)} / {number(menuItems.length)} — {menuItems[menuPreview].label}</span><p key={menuItems[menuPreview].id}>{menuItems[menuPreview].note}</p></div></div>
      <div className="m-menu-footer"><span>CAIRO / EGYPT</span><span>THROUGH MY EYES.</span><span>ESC TO CLOSE</span></div></nav>
    <div className="v17-cut" aria-hidden="true"><span>H / O</span><small>THROUGH MY EYES.</small></div><div className="v17-pointer" ref={scenePointer} aria-hidden="true"/>
    <main ref={main} key={route} className="j-main" inert={menu}>
    {page==="home"&&<>
      <section className="j-entry">
        <div className="j-entry-label"><span>SELECTED PHOTOGRAPHY / 2026</span><span>THREE WORLDS · ONE PERSPECTIVE</span></div>
        <h1 className="j-monument">Through <i>my eyes.</i></h1><div className="j-entry-sub">A photographic archive in three movements.</div>
        <div className={"j-orbit"+(moving?" is-dragging":"")} aria-label="Choose photographic world" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
          {realms.map((r,i)=>{const offset=(i-realm+3)%3;return <button key={r.name} className={"j-realm r"+offset} onClick={()=>{if(!suppressClick.current){if(i===realm)enter(i);else setRealm(i)}}} data-scene-action={i===realm?"Enter world":"Rotate"} aria-label={(i===realm?"Enter ":"Select ")+r.name}><img src={coverOf(r.cover)} alt="" draggable={false} fetchPriority={i===realm?"high":"auto"}/><span>{r.name}<small>{r.sub}</small></span></button>})}
        </div>
        <div className="j-orbit-caption"><span>DRAG / SWIPE TO ROTATE</span><span>{number(realm+1)} — 03</span></div><div className="j-entry-controls"><button onClick={()=>setRealm(i=>wrapIndex(i-1,3))} aria-label="Previous world"><ArrowLeft/></button><button className="j-enter" onClick={()=>enter(realm)}><small>{number(realm+1)} / 03</small> Enter {realms[realm].name}<ArrowUpRight size={18}/></button><button onClick={()=>setRealm(i=>wrapIndex(i+1,3))} aria-label="Next world"><ArrowRight/></button></div>
        <div className="j-entry-bottom"><span>SCROLL TO DISCOVER THE ARCHIVE</span><button className="sig-entry-link" onClick={()=>go("edit")}>The interval <ArrowUpRight size={15}/></button><button onClick={()=>go("archive")}>All {projects.length} projects <ArrowUpRight size={15}/></button></div>
      </section>
      <section className="v17-passage"><div className="v17-passage-intro"><span>01 / THE WAYS OF SEEING</span><h2>Not just what<br/>we see. <em>How.</em></h2><p>Two ways to wander through the same photographic archive.</p></div><button className="v17-feature v17-interval" data-scene-action="Enter edit" onClick={()=>go("edit")}><div className="v17-feature-image"><img src={coverOf(discoveryId("254028137","breadfast-bts"))} alt="" loading="lazy"/><img src={coverOf(discoveryId("215903985","mr1-live"))} alt="" loading="lazy"/><img src={coverOf(discoveryId("215614703","wear-your-feelings"))} alt="" loading="lazy"/></div><div className="v17-feature-text"><small>01 / A SELECTED EDIT</small><h3>The <em>interval.</em></h3><span>Before. During. After. <ArrowUpRight/></span></div></button><button className="v17-feature v17-field" data-scene-action="Enter field" onClick={()=>go("canvas")}><div className="v17-feature-image">{projects.slice(0,5).map(p=><img key={p.id} src={p.cover} alt="" loading="lazy"/>)}</div><div className="v17-feature-text"><small>02 / {projects.length} PROJECTS</small><h3>Field of <em>vision.</em></h3><span>Follow your eye. <ArrowUpRight/></span></div></button></section><section className="j-home-selection"><div className="j-section-heading"><span>01 / SELECTED WORK</span><h2>Look closer.</h2><button onClick={()=>go("archive")}>Complete archive <ArrowUpRight size={18}/></button></div>{archive(archiveData.expanded?featuredProjects:projects.slice(0,6))}</section>
    </>}
    {page==="edit"&&<Signature expanded={archiveData.expanded} resolveId={archiveData.resolveId} projects={projects} selected={editIndex} full={editFull} onFull={setEditFull} onSelect={setEditIndex} onOpen={open} onWorld={enter} onArchive={()=>go("archive")}/>}
    {page==="canvas"&&<SpatialCanvas expanded={archiveData.expanded} projects={projects} selected={canvasSelected} onSelect={setCanvasSelected} onOpen={open} onArchive={()=>go("archive")} label={labelFor} paused={menu} gpu={canvasGpu} onGpu={setCanvasGpu} initialCamera={canvasCamera} onRemember={setCanvasCamera}/>}
    {(page==="world"||page==="archive")&&<>
      {page==="world"&&worldIndex>=0?<LivingSpace key={route} world={routeValue} items={worldProjects} activeId={spaceSelection[routeValue]||archiveData.resolveId(selectedRealm.cover)} onSelect={id=>setSpaceSelection(old=>({...old,[routeValue]:id}))} onOpen={open} onArchive={()=>document.getElementById("collection-index")?.scrollIntoView({behavior:reduced()?"instant":"smooth"})} label={labelFor}/>:<section className="j-collection-head"><span>THE PHOTOGRAPHIC ARCHIVE</span><h1>All work<i>.</i></h1><p>A collection of moments, people and places.</p><div className="j-collage">{collection.slice(0,5).map((p,i)=><button key={p.id} onClick={e=>open(p,e.currentTarget)} style={{"--i":i} as CSSProperties}>{image(p,"",i<3)}<span>{p.title}</span></button>)}</div></section>}
      {page==="world"&&archiveData.expanded&&worldHighlights.length>0&&<section className="v23-world-edit"><div className="j-section-heading"><span>THE SIGNATURE EDIT</span><h2>Works in focus.</h2><small>{number(worldHighlights.length)} SELECTED PROJECTS</small></div>{archive(worldHighlights)}</section>}
      <div className="j-filter" id="collection-index"><div>{["ALL",...worlds.filter(w=>collection.some(p=>p.category===w.id)).map(w=>w.id)].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>{setFilter(c);setRibbonIndex(0);ribbon.current?.scrollTo({left:0,behavior:"instant"})}}>{c==="ALL"?"All work":labelFor(c)}</button>)}</div><div><button aria-pressed={archiveMode==="wall"} onClick={()=>{setArchiveMode("wall");setRibbonIndex(0)}}>Wall</button><button aria-pressed={archiveMode==="index"} onClick={()=>{setArchiveMode("index");setRibbonIndex(0)}}>Index</button><button aria-pressed={archiveMode==="ribbon"} onClick={()=>{setArchiveMode("ribbon");setRibbonIndex(0)}}>Filmstrip</button><button onClick={()=>go("canvas")}>Spatial ↗</button></div></div>
      <div className="j-count">{number(filtered.length)} PROJECTS / SELECT TO ENTER</div>{archiveMode==="ribbon"?<section className="j-filmstrip"><div className="j-filmstrip-track" ref={ribbon} onScroll={e=>{const el=e.currentTarget;const children=Array.from(el.children) as HTMLElement[];let nearest=0;let min=Infinity;children.forEach((n,i)=>{const d=Math.abs(n.offsetLeft+n.offsetWidth/2-el.scrollLeft-el.clientWidth/2);if(d<min){min=d;nearest=i}});setRibbonIndex(nearest)}}>{filtered.map((p,i)=><button key={p.id} onClick={e=>open(p,e.currentTarget)} aria-label={"Open "+p.title}>{image(p)}<span>{number(i+1)} / {p.title}</span></button>)}</div><div className="j-film-controls"><button onClick={()=>moveRibbon(-1)} aria-label="Previous projects"><ArrowLeft/></button><span>{number(Math.min(ribbonIndex+1,filtered.length))} / {number(filtered.length)}<strong>{filtered[ribbonIndex]?.title}</strong></span><button onClick={()=>moveRibbon(1)} aria-label="Next projects"><ArrowRight/></button></div></section>:archive(filtered)}
      <section className="j-world-links"><span>KEEP EXPLORING</span>{realms.map((r,i)=><button key={r.name} onClick={()=>enter(i)}>{r.name}<ArrowUpRight/></button>)}</section>
    </>}
    {project&&<>
      <section className="j-project-cover"><img src={project.fullCover||project.cover} alt={project.title} fetchPriority="high"/><div className="j-cover-shade"/><div className="j-cover-title"><small>{labelFor(project.category)} / {dateFor(project.date)}</small><h1>{project.title}</h1><span>{number(projectIndex+1)} / {number(projectOrder.length)} · {(project.gallery||project.frames).length} FRAMES</span></div><button className="j-cover-scroll" onClick={()=>document.getElementById("story")?.scrollIntoView({behavior:reduced()?"instant":"smooth"})}>Discover the story ↓</button></section>
      <section id="story" className="j-story">
        <div className="j-story-intro"><div><span>{art?.label||("THE STORY / "+(project.kind==="STORY"?"PHOTOGRAPHIC SEQUENCE":"ORIGINAL PROJECT"))}</span><h2>{project.title}</h2></div><div><p>{art?.statement||project.description||"A photographic story by Hady Osama."}</p><small>{project.account} · {dateFor(project.date)}</small>{project.kind==="BEHANCE"&&<p className="j-note">Only the project cover is available here. View the original for the complete published work.</p>}</div></div>
        {project.gallery&&<div className="j-view-switch v20-edit-switch"><span>PROJECT EDIT / {project.frames.length} SELECTED · {project.gallery.length} FULL</span><button aria-pressed={!fullGallery} onClick={()=>{setFrame(null);setActiveFrame(0);setFullGallery(false);setView("sequence")}}>Editorial edit</button><button aria-pressed={fullGallery} onClick={()=>{setFrame(null);setActiveFrame(0);setFullGallery(true);setView("contact")}}>Full gallery</button></div>}
        <div className="j-view-switch"><span>{number(displayFrames.length)} FRAMES {view==="sequence"&&<> / {number(activeFrame+1)} NOW</>}</span>{(["sequence","contact","layout"] as View[]).map(v=><button key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{v==="contact"?"Contact sheet":v}</button>)}</div>
        {directed&&art&&<div className="v21-index"><span className="v21-chapter-status">CHAPTER {number(currentChapter+1)} / {number(chapters.length)} · {chapters[currentChapter]?.title}</span><div className="v21-chapter-actions"><button aria-label="Previous chapter" disabled={currentChapter===0} onClick={()=>jumpChapter(currentChapter-1)}><ArrowLeft size={16}/></button><button aria-label="Next chapter" disabled={currentChapter===chapters.length-1} onClick={()=>jumpChapter(currentChapter+1)}><ArrowRight size={16}/></button></div><div className="v21-progress" aria-hidden="true"><i style={{width:((currentChapter+1)/Math.max(1,chapters.length)*100)+"%"}}/></div><nav className="v20-art-index" aria-label="Project chapters">{chapters.map((ch,i)=><button key={ch.at} aria-current={i===currentChapter?"step":undefined} onClick={()=>jumpChapter(i)}>{number(i+1)} / {ch.title} ↘</button>)}</nav></div>}
        <div className={"j-frames j-"+view+(directed&&art?" v20-directed v20-"+art.style:"")}>{displayFrames.flatMap((f,i)=>{const chapter=directed&&art?art.chapters.find(ch=>ch.at===i):undefined;const node=<figure key={f.src} data-frame={i} data-wide={(f.width||1)/(f.height||1)>1.25} data-pattern={i%5} data-chapter={directed?chapterIndex(i):undefined} data-opening={directed&&Boolean(chapter)} style={{"--i":i%6} as CSSProperties}><button data-scene-action="View photograph" onClick={()=>setFrame(i)} aria-label={"Open frame "+(i+1)}><img src={view==="contact"?(f.thumb||f.src):f.src} alt={f.alt||project.title} width={f.width} height={f.height} loading="lazy" decoding="async"/></button><figcaption>[{number(i+1)}] <span>VIEW FRAME ↗</span></figcaption></figure>;return chapter?[<div className="v20-chapter" data-chapter={chapterIndex(i)} id={"art-chapter-"+i} key={"chapter-"+i}><h3>{chapter.title}</h3><small>{chapter.note}</small></div>,node]:[node]})}</div>
        <section className="j-credits"><div><span>PROJECT RECORD</span><h2>Behind the image.</h2></div><div>{project.credits.length===0&&<p className="v27-credit-note">Full production credits are available in the original project records where published.</p>}{project.credits.map(c=><div className="j-credit" key={c.role+c.value}><span>{c.role}</span><span>{c.value}</span></div>)}<div className="j-sources">{project.sources.map((url,i)=><a key={url} href={url} target="_blank" rel="noreferrer">{url.includes("behance.net")?"Original Behance project":url.includes("instagram.com")?"Original Instagram post "+number(i+1):"Original source "+number(i+1)} <ArrowUpRight size={15}/></a>)}</div></div></section>
      </section>
      <section ref={nextRef} className="j-handoff"><div className="j-handoff-top"><button onClick={()=>open(prev)}><ArrowLeft size={17}/> Previous story</button><button onClick={()=>setAuto(v=>!v)} aria-pressed={auto}>Auto continue: {auto?"On":"Off"}</button></div><button className="j-next-cover" onClick={e=>open(next,e.currentTarget)}>{image(next)}<div><small>NEXT STORY / {number(wrapIndex(projectIndex+1,projectOrder.length)+1)}</small><h2>{next.title}</h2><span>Enter next story <ArrowUpRight/></span></div></button><div className="j-handoff-progress"><i style={{width:handoff+"%"}}/></div><p>{auto?"Continue scrolling to enter the next story, or select it.":"Select the next story to continue."} {handoff}%</p></section>
    </>}
    {(page==="about"||page==="contact")&&<section className={"j-info v17-info v26-"+page}><figure className="v17-info-image v25-portrait"><img src={personalPortrait} alt="Hady Osama holding a camera on location" width={1080} height={1080} fetchPriority="high"/><figcaption><span>HADY OSAMA / BEHIND THE FRAME</span><span>CAIRO, EGYPT</span></figcaption></figure><div className="v17-info-copy"><span>{page==="about"?"THE PERSON BEHIND THE FRAME":"BOOKINGS / COLLABORATIONS"}</span><h1>{page==="about"?"Hady Osama":"Let's make something."}</h1><p>{page==="about"?portfolio.about:"For production stills, live coverage, portraits, fashion and commercial assignments."}</p><small>{portfolio.location} / {portfolio.availability}</small>{page==="contact"&&<div className="v26-contact-actions"><a href={portfolio.taplink} target="_blank" rel="noreferrer"><span><small>01 / BOOKINGS</small>Start a project</span><ArrowUpRight size={24}/></a><a href={portfolio.phone}><span><small>02 / DIRECT CONTACT</small>{portfolio.phoneDisplay}</span><ArrowUpRight size={24}/></a></div>}<div className="j-socials"><span className="v26-social-kicker">{page==="about"?"FOLLOW THE WORK":"ELSEWHERE"}</span>{portfolio.socials.map(s=><a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}<ArrowUpRight/></a>)}</div><button className="v17-info-next" onClick={()=>go(page==="about"?"contact":"archive")}>{page==="about"?"Start a conversation":"Explore selected work"} <ArrowUpRight size={17}/></button></div></section>}
    {!["home","world","archive","project","about","contact","edit","canvas"].includes(page)||(page==="project"&&!project)?<section className="j-info"><h1>Not in the archive.</h1><button onClick={()=>go("archive")}>See all work</button></section>:null}
    </main>
    <div className="j-dock" inert={menu} aria-label="Journey controls">
      <button onClick={()=>go(page==="project"?returning:"home",undefined,true)} aria-label="Back to discovery"><ArrowLeft size={18}/></button>
      <button className="j-dock-main" onClick={()=>go("archive",undefined,true)}>{project?<><img src={project.cover} alt=""/><span>{project.title}<small>STORY / {progress}%</small></span></>:<span>{page==="world"?selectedRealm.name:page==="edit"?"The interval":page==="canvas"?"Field of vision":"Hady Osama"}<small>PROJECT INDEX</small></span>}</button>
      <button onClick={()=>setMenu(v=>!v)} aria-label="Open navigation"><Menu size={18}/></button>
      {project&&<i className="j-dock-progress" style={{width:progress+"%"}}/>}
    </div>
    {project&&<dialog className="j-viewer" aria-label="Photograph viewer" ref={viewer} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>45)setFrame(i=>wrapIndex((i??0)+(dx<0?1:-1),displayFrames.length))}} onCancel={()=>setFrame(null)} onClose={()=>setFrame(null)} onClick={e=>{if(e.target===e.currentTarget)setFrame(null)}}>
      {frame!==null&&displayFrames[frame]&&<><button className="j-view-close" onClick={()=>setFrame(null)} aria-label="Close image"><X/></button><img key={displayFrames[frame].src} src={displayFrames[frame].src} alt={displayFrames[frame].alt||project.title}/><div><button onClick={()=>setFrame(i=>wrapIndex((i??0)-1,displayFrames.length))} aria-label="Previous image"><ArrowLeft/></button><span>{number(frame+1)} / {number(displayFrames.length)}</span><button onClick={()=>setFrame(i=>wrapIndex((i??0)+1,displayFrames.length))} aria-label="Next image"><ArrowRight/></button></div></>}
    </dialog>}
    <footer className={"j-footer v17-footer"+(project?" v17-story-footer":"")} inert={menu}><span>HADY OSAMA / SELECTED PHOTOGRAPHY</span>{!project&&<div><button onClick={()=>go("home")}>Home</button><button onClick={()=>go("archive")}>Index</button><button onClick={()=>go("contact")}>Contact <ArrowUpRight size={12}/></button></div>}<span>CAIRO, EGYPT</span></footer>
  </div>
}
export default App;

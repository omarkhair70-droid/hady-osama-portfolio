import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent, type CSSProperties } from "react";
import { AnimatePresence, LazyMotion, m, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Menu, MoveUpRight, X } from "lucide-react";
import rawPortfolio from "./data/portfolio.json";

type Media = { src: string; alt?: string; width?: number; height?: number };
type StoryInput = {
  id: string; title: string; category: string; account: string;
  posts: { id: string; date: string | null; caption: string; url: string }[];
  media: Media[]; cover: string | null; postCount: number; sourceUrls: string[];
};
type BehanceInput = { slug: string; title: string; category: string; url: string; image: string | null; source: string };
type Credit = { role: string; value: string };
type Project = {
  id: string; title: string; category: string; kind: "STORY" | "BEHANCE";
  cover: string; frames: Media[]; date: string | null; description: string;
  credits: Credit[]; sources: string[]; account: string; postCount: number;
};
type Portfolio = {
  stories: StoryInput[]; behanceProjects: BehanceInput[];
  about: string; location: string; availability: string;
  socials: { label: string; short: string; url: string }[];
  phone: string; phoneDisplay: string; taplink: string;
};
type Scene = "HOME" | "PROJECT" | "INDEX" | "WORLDS" | "ABOUT" | "CONTACT";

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
const projects: Project[] = [
  ...featuredOrder.map(id => storyProjects.find(project => project.id === id)).filter((project): project is Project => Boolean(project)),
  ...storyProjects.filter(project => !featuredOrder.includes(project.id)),
  ...behanceProjects
];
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
const loadMotionFeatures = () => import("./motion-features").then(module => module.default);

function App() {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<Scene>("HOME");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [activeId, setActiveId] = useState(projects[0]?.id ?? "");
  const [frameIndex, setFrameIndex] = useState(0);
  const [indexFilter, setIndexFilter] = useState("ALL");
  const [lightMode, setLightMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [railProgress, setRailProgress] = useState(0);
  const previousHash = useRef("#home");
  const stagePointer = useRef<number | null>(null);
  const stagePointerX = useRef(0);
  const railRef = useRef<HTMLDivElement>(null);

  const visibleProjects = useMemo(
    () => activeCategory === "ALL" ? projects : projects.filter(project => project.category === activeCategory),
    [activeCategory]
  );
  const activeIndex = Math.max(0, visibleProjects.findIndex(project => project.id === activeId));
  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0] ?? projects[0];
  const previousProject = visibleProjects[wrapIndex(activeIndex - 1, visibleProjects.length)];
  const nextProject = visibleProjects[wrapIndex(activeIndex + 1, visibleProjects.length)];
  const currentFrames = activeProject?.frames ?? [];
  const activeFrame = currentFrames[frameIndex] ?? currentFrames[0];
  const indexProjects = useMemo(
    () => indexFilter === "ALL" ? projects : projects.filter(project => project.category === indexFilter),
    [indexFilter]
  );
  const categoryCounts = useMemo(
    () => worlds.map(world => ({
      ...world,
      count: projects.filter(project => project.category === world.id).length,
      cover: projects.find(project => project.category === world.id)?.cover ?? ""
    })),
    []
  );

  const selectProject = useCallback((project: Project, open = false) => {
    setActiveId(project.id);
    setFrameIndex(0);
    setMobileMenu(false);
    if (open) {
      previousHash.current = window.location.hash || "#home";
      window.history.pushState(null, "", "#project/" + encodeURIComponent(project.id));
      setScene("PROJECT");
    }
  }, []);

  const moveProject = useCallback((step: number) => {
    const next = visibleProjects[wrapIndex(activeIndex + step, visibleProjects.length)];
    if (next) {
      setActiveId(next.id);
      setFrameIndex(0);
      if (window.location.hash.startsWith("#project/")) {
        window.history.replaceState(null, "", "#project/" + encodeURIComponent(next.id));
      }
    }
  }, [visibleProjects, activeIndex]);

  const closeScene = useCallback(() => {
    if (scene === "PROJECT" && window.location.hash.startsWith("#project/")) {
      window.history.replaceState(null, "", previousHash.current);
    }
    setScene("HOME");
    setFrameIndex(0);
    setMobileMenu(false);
  }, [scene]);

  const openPanel = (nextScene: Scene) => {
    setScene(nextScene);
    setMobileMenu(false);
    if (nextScene === "INDEX") setIndexFilter("ALL");
  };

  const chooseWorld = (category: string) => {
    setActiveCategory(category);
    setIndexFilter(category);
    const first = projects.find(project => project.category === category);
    if (first) setActiveId(first.id);
    setFrameIndex(0);
    setScene("HOME");
  };

  const moveFrame = useCallback((step: number) => {
    setFrameIndex(index => wrapIndex(index + step, currentFrames.length));
  }, [currentFrames.length]);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#project/")) {
        setScene(current => current === "PROJECT" ? "HOME" : current);
        return;
      }
      let id = "";
      try { id = decodeURIComponent(hash.slice(9)); } catch { return; }
      const project = projects.find(item => item.id === id);
      if (project) {
        setActiveCategory("ALL");
        setActiveId(project.id);
        setFrameIndex(0);
        setScene("PROJECT");
      }
    };
    syncHash();
    window.addEventListener("popstate", syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  useEffect(() => {
    if (scene === "HOME") return;
    const oldOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => document.querySelector<HTMLElement>("[data-scene-close]")?.focus(), prefersReducedMotion ? 0 : 180);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); closeScene(); }
      if (scene === "PROJECT" && event.key === "ArrowLeft") { event.preventDefault(); moveFrame(-1); }
      if (scene === "PROJECT" && event.key === "ArrowRight") { event.preventDefault(); moveFrame(1); }
      if (event.key === "Tab") {
        const panel = document.querySelector<HTMLElement>(".project-scene, .archive-scene, .worlds-scene, .about-scene, .contact-scene");
        const focusable = Array.from(panel?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], summary, [tabindex]:not([tabindex="-1"])') ?? []);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKey);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [scene, closeScene, moveFrame, prefersReducedMotion]);

  useEffect(() => {
    if (scene !== "HOME") return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select")) return;
      if (event.key === "ArrowLeft") { event.preventDefault(); moveProject(-1); }
      if (event.key === "ArrowRight") { event.preventDefault(); moveProject(1); }
      if (event.key === "Enter" && activeProject) { event.preventDefault(); selectProject(activeProject, true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [scene, moveProject, activeProject, selectProject]);

  const updatePointer = (event: ReactPointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5) * 2,
      y: ((event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5) * 2
    });
  };
  const onStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") return;
    stagePointer.current = event.pointerId;
    stagePointerX.current = event.clientX;
  };
  const onStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (stagePointer.current !== event.pointerId) return;
    const delta = event.clientX - stagePointerX.current;
    if (Math.abs(delta) > 55) moveProject(delta < 0 ? 1 : -1);
    stagePointer.current = null;
  };

  const setCategory = (category: string) => {
    setActiveCategory(category);
    const first = projects.find(project => category === "ALL" || project.category === category);
    if (first) setActiveId(first.id);
    setFrameIndex(0);
    setRailProgress(0);
  };
  const scrollRail = (direction: number) => {
    const rail = railRef.current;
    if (rail) rail.scrollBy({ left: direction * Math.max(220, rail.clientWidth * 0.7), behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const frameSource = frameIndex === 0 ? (activeProject?.cover ?? activeFrame?.src ?? "") : (activeFrame?.src ?? "");
  const sceneVariants = {
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 16 },
    animate: { opacity: 1, y: 0, transition: { duration: prefersReducedMotion ? 0 : 0.48 } },
    exit: { opacity: 0, y: prefersReducedMotion ? 0 : -10, transition: { duration: prefersReducedMotion ? 0 : 0.22 } }
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div className={"immersive-app" + (lightMode ? " is-light" : "")} data-scene={scene}>
        <div className="ambient-grain" aria-hidden="true" />
        <div className="ambient-orbit ambient-orbit-one" aria-hidden="true" />
        <div className="ambient-orbit ambient-orbit-two" aria-hidden="true" />

        <header className="immersive-header">
          <button className="brand-mark" onClick={() => { closeScene(); setCategory("ALL"); }} aria-label="Hady Osama home">
            <span className="brand-monogram">H<span>.</span></span>
            <span className="brand-caption">HADY OSAMA<br/>PHOTOGRAPHER</span>
          </button>
          <div className="header-center">
            <span className="header-location"><i /> CAIRO / EGYPT</span>
            <span className="header-divider">/</span>
            <span className="header-availability">AVAILABLE WORLDWIDE</span>
          </div>
          <nav className="desktop-nav" aria-label="Main navigation">
            <button onClick={() => openPanel("INDEX")} aria-pressed={scene === "INDEX"}>INDEX</button>
            <button onClick={() => openPanel("WORLDS")} aria-pressed={scene === "WORLDS"}>WORLDS</button>
            <button onClick={() => openPanel("ABOUT")} aria-pressed={scene === "ABOUT"}>ABOUT</button>
            <button onClick={() => openPanel("CONTACT")} aria-pressed={scene === "CONTACT"}>CONTACT <MoveUpRight size={13}/></button>
            <button className="theme-toggle" onClick={() => setLightMode(value => !value)}>{lightMode ? "DARK" : "LIGHT"}</button>
          </nav>
          <button className="mobile-menu-trigger" onClick={() => setMobileMenu(value => !value)} aria-label={mobileMenu ? "Close menu" : "Open menu"}><Menu size={20}/></button>
        </header>

        <AnimatePresence>
          {mobileMenu && (
            <m.nav className="mobile-nav-overlay" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}} aria-label="Mobile navigation">
              <button onClick={() => openPanel("INDEX")}>INDEX <ArrowUpRight size={16}/></button>
              <button onClick={() => openPanel("WORLDS")}>WORLDS <ArrowUpRight size={16}/></button>
              <button onClick={() => openPanel("ABOUT")}>ABOUT <ArrowUpRight size={16}/></button>
              <button onClick={() => openPanel("CONTACT")}>CONTACT <ArrowUpRight size={16}/></button>
              <button onClick={() => setLightMode(value => !value)}>{lightMode ? "DARK MODE" : "LIGHT MODE"}</button>
            </m.nav>
          )}
        </AnimatePresence>

        <AnimatePresence mode="sync" initial={false}>
          {scene === "HOME" && activeProject && (
            <m.main className="home-scene" key="home" variants={sceneVariants} initial="initial" animate="animate" exit="exit" onPointerMove={updatePointer} onPointerDown={onStagePointerDown} onPointerUp={onStagePointerUp}>
              <div className="home-scene-top">
                <span>INDEPENDENT IMAGE-MAKING / SELECTED WORK</span>
                <span>{String(projects.length).padStart(2,"0")} PROJECTS / {String(storyProjects.length).padStart(2,"0")} STORIES</span>
              </div>
              <div className="home-composition" style={{"--pointer-x": pointer.x, "--pointer-y": pointer.y} as CSSProperties}>
                <aside className="composition-left">
                  <div className="vertical-index"><span>SCROLL / SWIPE</span><i /></div>
                  <div className="composition-note"><span>01 — 08</span><p>Different worlds.<br/>One way of seeing.</p></div>
                </aside>
                <div className="visual-stage">
                  <div className="stage-backdrop-type" aria-hidden="true">{labelFor(activeProject.category).toUpperCase()}</div>
                  {previousProject && (
                    <button className="neighbour-frame neighbour-previous" onClick={() => selectProject(previousProject)} aria-label={"Select previous project: " + previousProject.title}>
                      <img src={previousProject.cover} alt="" loading="lazy"/>
                      <span><ArrowLeft size={13}/> PREVIOUS FRAME</span>
                    </button>
                  )}
                  <m.button className="featured-project-frame" onClick={() => selectProject(activeProject, true)} aria-label={"Enter project " + activeProject.title}
                    whileHover={prefersReducedMotion ? undefined : {scale:1.012}} transition={{duration:.45,ease:[.22,1,.36,1]}}>
                    <m.img layoutId={"project-image-" + activeProject.id} src={activeProject.cover} alt={activeProject.title} fetchPriority="high"/>
                    <span className="frame-topline"><span>{activeProject.kind === "STORY" ? "PHOTOGRAPHIC STORY" : "SELECTED PROJECT"}</span><span>{String(activeIndex+1).padStart(2,"0")} / {String(visibleProjects.length).padStart(2,"0")}</span></span>
                    <span className="frame-bottomline"><span>OPEN THE STORY <ArrowUpRight size={16}/></span><span>{activeProject.frames.length} {activeProject.frames.length === 1 ? "FRAME" : "FRAMES"}</span></span>
                    <span className="frame-vignette" aria-hidden="true"/>
                  </m.button>
                  {nextProject && (
                    <button className="neighbour-frame neighbour-next" onClick={() => selectProject(nextProject)} aria-label={"Select next project: " + nextProject.title}>
                      <img src={nextProject.cover} alt="" loading="lazy"/>
                      <span>NEXT FRAME <ArrowRight size={13}/></span>
                    </button>
                  )}
                  <div className="stage-crosshair stage-crosshair-one" aria-hidden="true"/>
                  <div className="stage-crosshair stage-crosshair-two" aria-hidden="true"/>
                </div>
                <aside className="composition-right">
                  <div className="composition-counter"><span>{String(activeIndex+1).padStart(2,"0")}</span><i/><span>{String(visibleProjects.length).padStart(2,"0")}</span></div>
                  <div className="composition-title">
                    <span>{labelFor(activeProject.category)} / {dateFor(activeProject.date)}</span>
                    <h1>Hady<br/><em>Osama.</em></h1>
                    <p>Photography across the set, the stage and the spaces in between.</p>
                  </div>
                  <div className="composition-current"><span>NOW VIEWING</span><b>{activeProject.title}</b><button onClick={() => selectProject(activeProject, true)}>ENTER PROJECT <ArrowUpRight size={15}/></button></div>
                </aside>
              </div>
              <footer className="home-footer">
                <div className="category-switcher"><span className="switcher-label">EXPLORE BY WORLD</span><div className="category-options">
                  <button className={activeCategory === "ALL" ? "active" : ""} onClick={() => setCategory("ALL")}>ALL</button>
                  {worlds.map(world => <button key={world.id} className={activeCategory === world.id ? "active" : ""} onClick={() => setCategory(world.id)}>{world.name.toUpperCase()}</button>)}
                </div></div>
                <div className="project-rail-wrap">
                  <div className="project-rail-heading"><span>THE IMAGE INDEX</span><span>{String(visibleProjects.length).padStart(2,"0")} SELECTED</span></div>
                  <div className="project-rail" ref={railRef} onScroll={event => {
                    const node = event.currentTarget;
                    setRailProgress(node.scrollWidth <= node.clientWidth ? 1 : node.scrollLeft / (node.scrollWidth-node.clientWidth));
                  }}>
                    {visibleProjects.map((project,index) => <button key={project.id} className={"rail-project" + (project.id === activeProject.id ? " active" : "")} onClick={() => selectProject(project)}>
                      <img src={project.cover} alt="" loading="lazy"/><span>{String(index+1).padStart(2,"0")}</span>
                    </button>)}
                  </div>
                  <div className="rail-progress"><i style={{width:(railProgress*100)+"%"}}/></div>
                </div>
                <div className="footer-controls"><span>USE ← → TO MOVE</span><div><button onClick={() => scrollRail(-1)} aria-label="Scroll image index left"><ArrowLeft size={15}/></button><button onClick={() => scrollRail(1)} aria-label="Scroll image index right"><ArrowRight size={15}/></button></div></div>
              </footer>
            </m.main>
          )}

          {scene === "PROJECT" && activeProject && (
            <m.main className="project-scene" key={"project-" + activeProject.id} variants={sceneVariants} initial="initial" animate="animate" exit="exit">
              <div className="project-scene-top">
                <button className="back-to-world" onClick={closeScene} data-scene-close><ArrowLeft size={16}/> BACK TO THE INDEX</button>
                <span>PROJECT / {String(activeIndex+1).padStart(2,"0")} — {String(visibleProjects.length).padStart(2,"0")}</span>
                <span>{labelFor(activeProject.category)} / {dateFor(activeProject.date)}</span>
              </div>
              <div className="project-experience">
                <div className="project-image-world">
                  <div className="project-image-mat">
                    <m.img layoutId={frameIndex === 0 ? "project-image-" + activeProject.id : undefined} key={frameSource} src={frameSource} alt={activeFrame?.alt || activeProject.title}/>
                    <span className="project-image-number">{String(frameIndex+1).padStart(2,"0")} / {String(currentFrames.length).padStart(2,"0")}</span>
                    {currentFrames.length > 1 && <>
                      <button className="project-image-arrow image-arrow-left" onClick={() => moveFrame(-1)} aria-label="Previous image"><ArrowLeft size={20}/></button>
                      <button className="project-image-arrow image-arrow-right" onClick={() => moveFrame(1)} aria-label="Next image"><ArrowRight size={20}/></button>
                    </>}
                  </div>
                  <div className="project-frame-strip">{currentFrames.map((frame,index) => <button key={frame.src} className={index === frameIndex ? "active" : ""} onClick={() => setFrameIndex(index)} aria-label={"Show frame " + (index+1)}>
                    <img src={index === 0 ? activeProject.cover : frame.src} alt="" loading="lazy"/><span>{String(index+1).padStart(2,"0")}</span>
                  </button>)}</div>
                </div>
                <aside className="project-information">
                  <div className="project-info-top"><span>{activeProject.kind === "STORY" ? "PHOTOGRAPHIC STORY" : "BEHANCE PROJECT"}</span><span>{activeProject.postCount} {activeProject.postCount === 1 ? "SOURCE POST" : "SOURCE POSTS"}</span></div>
                  <h1>{activeProject.title}</h1>
                  <p className="project-intro">{activeProject.description || "A photographic story by Hady Osama."}</p>
                  <div className="project-data-pair"><span>WORLD</span><b>{labelFor(activeProject.category)}</b></div>
                  <div className="project-data-pair"><span>DATE</span><b>{dateFor(activeProject.date)}</b></div>
                  {activeProject.credits.length > 0 && <div className="project-credits">
                    <span className="project-credits-heading">PRODUCTION CREDITS / SOURCE CAPTIONS</span>
                    {activeProject.credits.slice(0,8).map(credit => <div key={credit.role+credit.value}><b>{credit.role}</b><span>{credit.value}</span></div>)}
                    {activeProject.credits.length > 8 && <details><summary>VIEW ALL {activeProject.credits.length} CREDITS</summary>{activeProject.credits.slice(8).map(credit=><div key={credit.role+credit.value}><b>{credit.role}</b><span>{credit.value}</span></div>)}</details>}
                  </div>}
                  {activeProject.kind === "BEHANCE" && <p className="source-limit-note">This is the available project cover. The full published gallery remains on Behance.</p>}
                  <div className="project-source-links">{activeProject.sources.map((url,index)=><a key={url} href={url} target="_blank" rel="noreferrer">{activeProject.kind === "BEHANCE" ? "OPEN ORIGINAL PROJECT" : "OPEN SOURCE " + String(index+1).padStart(2,"0")} <ArrowUpRight size={14}/></a>)}</div>
                  <div className="project-next-prev"><button onClick={() => moveProject(-1)}><ArrowLeft size={15}/> PREVIOUS PROJECT</button><button onClick={() => moveProject(1)}>NEXT PROJECT <ArrowRight size={15}/></button></div>
                </aside>
              </div>
            </m.main>
          )}

          {scene === "INDEX" && (
            <m.main className="archive-scene" key="index" variants={sceneVariants} initial="initial" animate="animate" exit="exit">
              <div className="panel-heading"><div><span>THE COMPLETE ARCHIVE / {String(indexProjects.length).padStart(2,"0")} PROJECTS</span><h1>Image<br/><em>Index.</em></h1></div><button onClick={closeScene} data-scene-close aria-label="Close index"><X size={22}/></button></div>
              <div className="index-filter-row"><span>FILTER THE ARCHIVE</span><div>{["ALL",...worlds.map(world=>world.id)].map(category=><button key={category} className={indexFilter===category?"active":""} onClick={()=>setIndexFilter(category)}>{category === "ALL" ? "ALL WORK" : labelFor(category).toUpperCase()}</button>)}</div></div>
              <div className="archive-grid">{indexProjects.map((project,index)=><button key={project.id} className="archive-tile" onClick={()=>{setActiveCategory("ALL");selectProject(project,true);}}>
                <span className="archive-tile-image"><img src={project.cover} alt={project.title} loading="lazy"/><i>{String(index+1).padStart(2,"0")}</i><b><ArrowUpRight size={18}/></b></span>
                <span className="archive-tile-meta">{labelFor(project.category)} / {project.kind === "STORY" ? project.frames.length + " FRAMES" : "EXTERNAL PROJECT"}</span><strong>{project.title}</strong>
              </button>)}</div>
            </m.main>
          )}

          {scene === "WORLDS" && (
            <m.main className="worlds-scene" key="worlds" variants={sceneVariants} initial="initial" animate="animate" exit="exit">
              <div className="panel-heading"><div><span>EIGHT PHOTOGRAPHIC DIRECTIONS</span><h1>Choose a<br/><em>world.</em></h1></div><button onClick={closeScene} data-scene-close aria-label="Close worlds"><X size={22}/></button></div>
              <div className="worlds-grid">{categoryCounts.map((world,index)=><button className="world-tile" key={world.id} onClick={()=>chooseWorld(world.id)}>
                <span className="world-tile-image"><img src={world.cover} alt="" loading="lazy"/><i>{String(index+1).padStart(2,"0")}</i><b>{String(world.count).padStart(2,"0")} PROJECTS</b></span>
                <span className="world-tile-line">{world.line}</span><strong>{world.name}</strong><p>{world.description}</p>
              </button>)}</div>
            </m.main>
          )}

          {scene === "ABOUT" && (
            <m.main className="about-scene" key="about" variants={sceneVariants} initial="initial" animate="animate" exit="exit">
              <div className="panel-heading"><div><span>THE PERSON BEHIND THE FRAME</span><h1>Hady<br/><em>Osama.</em></h1></div><button onClick={closeScene} data-scene-close aria-label="Close about"><X size={22}/></button></div>
              <div className="about-experience-grid"><div className="about-large-mark">H<span>.</span></div><div className="about-copy-block"><p>{portfolio.about}</p><span>{portfolio.location} / {portfolio.availability}</span><div className="about-specialties">{worlds.map(world=><button key={world.id} onClick={()=>chooseWorld(world.id)}>{world.name} <ArrowUpRight size={13}/></button>)}</div></div></div>
              <div className="social-index">{portfolio.socials.map(social=><a key={social.label} href={social.url} target="_blank" rel="noreferrer"><span>{social.label}</span><b>{social.short}</b><ArrowUpRight size={16}/></a>)}</div>
            </m.main>
          )}

          {scene === "CONTACT" && (
            <m.main className="contact-scene" key="contact" variants={sceneVariants} initial="initial" animate="animate" exit="exit">
              <div className="panel-heading"><div><span>BOOKINGS / COLLABORATIONS / ENQUIRIES</span><h1>Let's make<br/><em>something.</em></h1></div><button onClick={closeScene} data-scene-close aria-label="Close contact"><X size={22}/></button></div>
              <div className="contact-main"><p>For production stills, live coverage, portraits, fashion, commercial assignments and creative collaborations.</p><span>{portfolio.location} / {portfolio.availability}</span><div className="contact-actions"><a href={portfolio.phone}>CALL / {portfolio.phoneDisplay} <ArrowUpRight size={18}/></a><a href={portfolio.taplink} target="_blank" rel="noreferrer">BOOKINGS & ENQUIRIES <ArrowUpRight size={18}/></a></div></div>
              <div className="contact-social-row">{portfolio.socials.map(social=><a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.short} <ArrowUpRight size={13}/></a>)}</div>
            </m.main>
          )}
        </AnimatePresence>

        <div className="global-status"><span><i/> INDEPENDENT PHOTOGRAPHER</span><span>CAIRO / EGYPT</span><span>© HADY OSAMA 2026</span></div>
      </div>
    </LazyMotion>
  );
}

export default App;

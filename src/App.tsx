import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { AnimatePresence, LazyMotion, m, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import portfolioData from "./data/portfolio.json";

type MediaItem = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

type Post = {
  id: string;
  handle: string;
  title: string;
  category: string;
  date: string | null;
  caption: string;
  description: string;
  url: string;
  videoUrl?: string | null;
  media: MediaItem[];
};

type Story = {
  id: string;
  title: string;
  category: string;
  postIds: string[];
  account: string;
  posts: Post[];
  media: MediaItem[];
  cover: string | null;
  postCount: number;
  sourceUrls: string[];
};

type BehanceProject = {
  slug: string;
  title: string;
  category: string;
  url: string;
  image: string | null;
  source: string;
};

const loadMotionFeatures = () => import("./motion-features").then((module) => module.default);
const mobileMediaQuery = "(max-width: 760px)";
const subscribeMobileViewport = (callback: () => void) => {
  const media = window.matchMedia(mobileMediaQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const getMobileViewportSnapshot = () => window.matchMedia(mobileMediaQuery).matches;
const getMobileViewportServerSnapshot = () => false;

const portfolio = portfolioData as {
  profiles: { handle: string; label: string; category: string; description: string; url: string }[];
  posts: Post[];
  stories: Story[];
  behanceProjects: BehanceProject[];
  behanceProfile: string;
  taplink: string;
  phone: string;
  phoneDisplay: string;
  location: string;
  availability: string;
  about: string;
  socials: { label: string; short: string; url: string }[];
};


const primaryNavItems = [
  { id: "discover", label: "Explore" },
  { id: "disciplines", label: "Work" },
  { id: "archive", label: "Instagram archive" },
  { id: "behance", label: "Projects" },
  { id: "info", label: "About" },
  { id: "contact", label: "Contact" },
];

const categories = ["ALL", "ON SET", "LIVE", "EVENTS", "PEOPLE", "FASHION", "LIFE"];
const validMedia = (media: MediaItem[]) => media.filter((item) => (item.width ?? 1) > 0 && (item.height ?? 1) > 0);
const stories: Story[] = portfolio.stories.map((story): Story => {
  const media = validMedia(story.media);
  const cover = story.cover || media[0]?.src || null;
  return { ...story, media, cover };
}).filter((story) => story.media.length > 0);
const posts: Post[] = portfolio.posts.map((post): Post => ({ ...post, media: validMedia(post.media) })).filter((post) => post.media.length > 0);
const behanceProjects = portfolio.behanceProjects.filter((project) => project.image);

const dateLabel = (date: string | null) => {
  if (!date) return "UNDATED";
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "UNDATED";
  return value.toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase();
};

const categoryLabel = (category: string) => {
  if (category === "ON SET") return "ON-SET STILLS";
  if (category === "LIVE") return "LIVE MUSIC";
  if (category === "EVENTS") return "EVENTS / PERFORMANCE";
  if (category === "SPORT") return "SPORT / MOVEMENT";
  if (category === "COMMERCIAL") return "COMMERCIAL / BRAND";
  if (category === "PEOPLE") return "PORTRAITS";
  if (category === "FASHION") return "FASHION";
  if (category === "LIFE") return "LIFESTYLE";
  return category;
};

const creditRoles = [
  "Sound Mixing & Mastering", "Assistant producer", "Production House", "Director & Dop",
  "2nd unit camera", "Artist Manager", "Head of Production", "Graphic Designer",
  "Camera Assist", "Art Director", "Line producer", "1st AD", "2nd AD", "1st AC",
  "2nd AC", "Make-up", "Colorist", "Producer", "Director", "Stylist", "Agency",
  "Editor", "Model", "Drone", "VO", "DOP", "Dop", "Creative Director", "Production team",
  "Orchestra Music arrangement", "Photographer📸", "Photographer", "Star", "Corset", "📸",
];

const extractCredits = (caption: string) => caption
  .split(/\r?\n/)
  .map((line) => line.trim())
  .filter(Boolean)
  .flatMap((line) => {
    const role = creditRoles.find((candidate) => {
      const lower = line.toLowerCase();
      const name = candidate.toLowerCase();
      return lower.startsWith(name + " ") || lower.startsWith(name + ":");
    });
    if (!role) return [];
    const value = line.slice(role.length).replace(/^\s*:\s*|^\s+/, "").trim();
    return value ? [{ role, value }] : [];
  })
  .filter((credit, index, all) => all.findIndex((item) => item.role === credit.role && item.value === credit.value) === index);

function ImageFrame({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`image-frame ${className}`}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" fetchPriority={priority ? "high" : "auto"} />
      <span className="image-frame-grain" aria-hidden="true" />
    </div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isMobileViewport = useSyncExternalStore(subscribeMobileViewport, getMobileViewportSnapshot, getMobileViewportServerSnapshot);
  const [activeSection, setActiveSection] = useState("disciplines");
  const readingProgressRef = useRef<HTMLDivElement>(null);
  const [archiveFilter, setArchiveFilter] = useState("ALL");
  const [archiveView, setArchiveView] = useState<"LIST" | "GRID">("GRID");
  const [behanceFilter, setBehanceFilter] = useState("ALL");
  const [viewer, setViewer] = useState<({ kind: "story"; item: Story } | { kind: "post"; item: Post }) | null>(null);
  const [viewerIndex, setViewerIndex] = useState(0);
  const [heroMode, setHeroMode] = useState<"RIBBON" | "MOSAIC" | "STACK">("RIBBON");
  const [heroIndex, setHeroIndex] = useState(0);
  const [siteTheme, setSiteTheme] = useState<"LIGHT" | "DARK">("LIGHT");
  const [journeyLayout, setJourneyLayout] = useState<"WIDE" | "ALTERNATING">("WIDE");
  const [projectWallIndex, setProjectWallIndex] = useState(0);
  const [projectIndexOpen, setProjectIndexOpen] = useState(false);
  const [projectDetailOpen, setProjectDetailOpen] = useState(false);
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [workMode, setWorkMode] = useState<"STAGE" | "VISUAL" | "INDEX">("STAGE");
  const [viewerMode, setViewerMode] = useState<"SEQUENCE" | "JOURNEY" | "SHEET" | "EDITORIAL">("SEQUENCE");
  const [discoveryFilter, setDiscoveryFilter] = useState("ALL");
  const [discoveryIndex, setDiscoveryIndex] = useState(0);
  const discoveryRailRef = useRef<HTMLDivElement>(null);
  const previousHashRef = useRef("#discover");
  const viewerOpen = Boolean(viewer);
  const prefersReducedMotion = useReducedMotion();
  const heroStackStep = isMobileViewport ? 10 : 60;
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);
  const viewerPanelRef = useRef<HTMLDivElement>(null);
  const viewerCloseRef = useRef<HTMLButtonElement>(null);
  const projectIndexCloseRef = useRef<HTMLButtonElement>(null);
  const projectIndexTriggerRef = useRef<HTMLButtonElement>(null);
  const projectIndexPanelRef = useRef<HTMLDivElement>(null);
  const projectDetailCloseRef = useRef<HTMLButtonElement>(null);
  const projectDetailTriggerRef = useRef<HTMLButtonElement>(null);
  const projectDetailPanelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  const storyById = (id: string) => stories.find((story) => story.id === id);
  const orderedStories = (ids: string[]) => ids.map(storyById).filter((story): story is Story => Boolean(story));
  const onSetStories = orderedStories(["breadfast-bts", "arsenic-amira-adeeb", "3ady-kan-kadab", "haier-bts"]);
  const liveStories = orderedStories(["mr1-live", "marwan-pablo-live", "disco-misr-live", "karim-osama-alexandria", "red-bull-marwan-pablo"]);
  const eventStories = orderedStories(["event-portrait-dec-2026", "event-group-portraits", "vodafone-business-event"]);
  const portraitStories = orderedStories(["eslam-shendy", "artist-portrait-dec-2026", "samar-gaber", "portrait-dec-03-2026", "portrait-dec-01-2026", "red-flag-premiere"]);
  const fashionStories = orderedStories(["wear-your-feelings", "fashion-editorial-nov-29", "sarah-el-seoudi", "hanady-ali-halloween", "fashion-editorial-nov-09", "fashion-editorial-nov-07"]);
  const lifestyleStories = orderedStories(["lifestyle-billiards"]);
  const commercialProjects = ["exeed", "il-nilo", "coverage-hanimex"].map((slug) => behanceProjects.find((project) => project.slug === slug)).filter((project): project is BehanceProject => Boolean(project));
  const sportProjects = ["marathon-the-trifactory"].map((slug) => behanceProjects.find((project) => project.slug === slug)).filter((project): project is BehanceProject => Boolean(project));

  const heroStories = orderedStories(["red-bull-marwan-pablo", "wear-your-feelings", "eslam-shendy", "breadfast-bts", "mr1-live", "lifestyle-billiards", "arsenic-amira-adeeb", "event-portrait-dec-2026", "3ady-kan-kadab"]);

  const disciplineItems = [
    { label: "On Set & BTS", category: "ON SET", description: "Production stills, process and the world behind the frame.", cover: storyById("breadfast-bts")?.cover, count: posts.filter((post) => post.category === "ON SET").length },
    { label: "Live Music", category: "LIVE", description: "Artists, performances, stages and the energy around them.", cover: storyById("mr1-live")?.cover, count: posts.filter((post) => post.category === "LIVE").length },
    { label: "Events & Performance", category: "EVENTS", description: "People, moments and the atmosphere of an occasion.", cover: storyById("event-portrait-dec-2026")?.cover, count: posts.filter((post) => post.category === "EVENTS").length },
    { label: "Portraits & People", category: "PEOPLE", description: "Character-led portraits, artists and people in context.", cover: storyById("eslam-shendy")?.cover, count: posts.filter((post) => post.category === "PEOPLE").length },
    { label: "Fashion & Beauty", category: "FASHION", description: "Editorial image-making, styling, movement and detail.", cover: storyById("wear-your-feelings")?.cover, count: posts.filter((post) => post.category === "FASHION").length },
    { label: "Lifestyle", category: "LIFE", description: "Personal moments and visual stories beyond the set.", cover: storyById("lifestyle-billiards")?.cover, count: posts.filter((post) => post.category === "LIFE").length },
    { label: "Commercial & Brand", category: "COMMERCIAL", description: "Selected brand and commercial projects from Behance.", cover: commercialProjects[0]?.image || null, count: commercialProjects.length },
    { label: "Sport & Movement", category: "SPORT", description: "Movement-led coverage in the project archive.", cover: sportProjects[0]?.image || null, count: sportProjects.length },
  ].filter((item) => item.cover && item.count > 0);

  const activeDiscipline = disciplineItems[categoryIndex] || disciplineItems[0];
  const moveDiscipline = (step: number) => {
    const total = disciplineItems.length;
    if (total) setCategoryIndex((current) => (current + step + total) % total);
  };
  const openDiscipline = (category: string) => {
    const chapterTargets: Record<string, string> = { "ON SET": "on-set", LIVE: "live", EVENTS: "events", PEOPLE: "people", FASHION: "fashion", LIFE: "lifestyle" };
    if (category === "COMMERCIAL" || category === "SPORT") {
      setBehanceFilter(category);
      document.getElementById("behance")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else {
      document.getElementById(chapterTargets[category])?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  };
  const changeHeroMode = () => setHeroMode((mode) => mode === "RIBBON" ? "MOSAIC" : mode === "MOSAIC" ? "STACK" : "RIBBON");

  const filteredPosts = useMemo(
    () => archiveFilter === "ALL" ? posts : posts.filter((post) => post.category === archiveFilter),
    [archiveFilter],
  );

  const filteredBehanceProjects = useMemo(
    () => behanceFilter === "ALL" ? behanceProjects : behanceProjects.filter((project) => project.category === behanceFilter),
    [behanceFilter],
  );
  const activeWallProject = filteredBehanceProjects[projectWallIndex] ?? filteredBehanceProjects[0];
  const projectWallCards = filteredBehanceProjects.map((project, index) => {
    const rawOffset = (index - projectWallIndex + filteredBehanceProjects.length) % filteredBehanceProjects.length;
    const offset = rawOffset > filteredBehanceProjects.length / 2 ? rawOffset - filteredBehanceProjects.length : rawOffset;
    return { project, index, offset };
  }).filter(({ offset }) => Math.abs(offset) <= 2);
  const moveProjectWall = useCallback((step: number) => {
    const total = filteredBehanceProjects.length;
    if (total) setProjectWallIndex((current) => (current + step + total) % total);
  }, [filteredBehanceProjects.length]);

  const discoveryStories = useMemo(() => discoveryFilter === "ALL" ? stories : stories.filter(story => story.category === discoveryFilter), [discoveryFilter]);
  const currentDiscovery = discoveryStories[discoveryIndex] || discoveryStories[0];
  const moveDiscovery = (index: number) => {
    const rail = discoveryRailRef.current;
    const target = Math.max(0, Math.min(discoveryStories.length - 1, index));
    const card = rail?.children[target] as HTMLElement | undefined;
    if (rail && card) rail.scrollTo({ left: card.offsetLeft - (rail.firstElementChild as HTMLElement).offsetLeft, behavior: prefersReducedMotion ? "auto" : "smooth" });
    setDiscoveryIndex(target);
  };
  const updateDiscovery = () => {
    const rail = discoveryRailRef.current;
    if (!rail?.children.length) return;
    const origin = (rail.firstElementChild as HTMLElement).offsetLeft;
    const index = Array.from(rail.children).reduce((best, child, i) => Math.abs((child as HTMLElement).offsetLeft - origin - rail.scrollLeft) < Math.abs((rail.children[best] as HTMLElement).offsetLeft - origin - rail.scrollLeft) ? i : best, 0);
    setDiscoveryIndex(index);
  };
  const viewerImages = viewer?.item.media ?? [];
  const viewerStoryIndex = viewer?.kind === "story" ? stories.findIndex((story) => story.id === viewer.item.id) : -1;
  const nextStory = viewerStoryIndex >= 0 ? stories[(viewerStoryIndex + 1) % stories.length] : undefined;
  const previousStory = viewerStoryIndex >= 0 ? stories[(viewerStoryIndex - 1 + stories.length) % stories.length] : undefined;
  const switchStory = (story: Story) => { window.history.replaceState(null, "", "#project/" + encodeURIComponent(story.id)); setViewer({ kind: "story", item: story }); setViewerIndex(0); };
  const viewerTitle = viewer?.item.title ?? "";
  const viewerCategory = viewer?.item.category ?? "";
  const viewerDate = viewer?.kind === "post"
    ? viewer.item.date
    : viewer?.item.posts[0]?.date ?? null;
  const viewerCaption = viewer?.kind === "post"
    ? viewer.item.caption
    : viewer?.item.posts.map((post) => post.caption).filter(Boolean).join("\n") ?? "";
  const viewerSource = viewer?.kind === "post"
    ? viewer.item.url
    : viewer?.item.sourceUrls[0] ?? "";
  const viewerCredits = extractCredits(viewerCaption);
  const viewerDescription = viewerCaption.split(/\r?\n/).map((line) => line.trim()).find((line) => line && line.toLowerCase() !== viewerTitle.toLowerCase() && !line.startsWith("#") && extractCredits(line).length === 0) ?? "";

  const openStory = (story: Story) => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    previousHashRef.current = window.location.hash || "#discover";
    window.history.pushState(null, "", "#project/" + encodeURIComponent(story.id));
    setViewer({ kind: "story", item: story });
    setViewerIndex(0);
    setViewerMode("SEQUENCE");
    setMobileOpen(false);
  };

  const openPost = (post: Post) => {
    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setViewer({ kind: "post", item: post });
    setViewerIndex(0);
    setViewerMode("SEQUENCE");
    setMobileOpen(false);
  };

  const closeViewer = () => { if (window.location.hash.startsWith("#project/")) window.history.replaceState(null, "", previousHashRef.current); setViewer(null); setViewerMode("SEQUENCE"); };
  useEffect(() => {
    const syncProject = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#project/")) { setViewer(null); return; }
      let id: string;
      try { id = decodeURIComponent(hash.slice(9)); } catch { return; }
      const story = stories.find(item => item.id === id);
      if (story) { setViewer({ kind: "story", item: story }); setViewerIndex(0); setViewerMode("SEQUENCE"); }
    };
    syncProject();
    window.addEventListener("popstate", syncProject);
    window.addEventListener("hashchange", syncProject);
    return () => { window.removeEventListener("popstate", syncProject); window.removeEventListener("hashchange", syncProject); };
  }, []);


  useEffect(() => {
    if (!projectDetailOpen) return;
    const previousOverflow = document.body.style.overflow;
    const triggerElement = projectDetailTriggerRef.current;
    document.body.style.overflow = "hidden";
    projectDetailCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setProjectDetailOpen(false); }
      if (event.key === "ArrowRight") { event.preventDefault(); moveProjectWall(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); moveProjectWall(-1); }
      if (event.key === "Tab") {
        const focusable = Array.from(projectDetailPanelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? []);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (triggerElement?.isConnected) triggerElement.focus();
    };
  }, [projectDetailOpen, moveProjectWall]);

  useEffect(() => {
    if (!projectIndexOpen) return;
    const previousOverflow = document.body.style.overflow;
    const triggerElement = projectIndexTriggerRef.current;
    document.body.style.overflow = "hidden";
    projectIndexCloseRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setProjectIndexOpen(false); }
      if (event.key === "Tab") {
        const focusable = Array.from(projectIndexPanelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? []);
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (triggerElement?.isConnected) triggerElement.focus();
    };
  }, [projectIndexOpen]);


  useEffect(() => {
    const targets = primaryNavItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection((visible.target as HTMLElement).id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.12, 0.3, 0.55] },
    );
    targets.forEach((target) => observer.observe(target));

    const updateProgress = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (readingProgressRef.current) readingProgressRef.current.style.transform = "scaleX(" + progress + ")";
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const menu = document.getElementById("mobile-navigation");
    const getFocusable = () => Array.from(menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    getFocusable()[0]?.focus();

    const onMenuKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMobileOpen(false);
        mobileMenuToggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onMenuKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onMenuKeyDown);
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!viewerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    viewerCloseRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
      }
      if (viewerMode === "SEQUENCE" && event.key === "ArrowRight" && viewerImages.length > 1) {
        setViewerIndex((current) => (current + 1) % viewerImages.length);
      }
      if (viewerMode === "SEQUENCE" && event.key === "ArrowLeft" && viewerImages.length > 1) {
        setViewerIndex((current) => (current - 1 + viewerImages.length) % viewerImages.length);
      }
      if (event.key === "Tab") {
        const focusable = Array.from(
          viewerPanelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])') ?? [],
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);

    };
  }, [viewerOpen, viewerImages.length, viewerMode]);

  useEffect(() => {
    if (!viewer && restoreFocusRef.current) {
      if (restoreFocusRef.current.isConnected) restoreFocusRef.current.focus();
      restoreFocusRef.current = null;
    }
  }, [viewer]);

  const closeMobile = () => setMobileOpen(false);

  const renderChapter = (
    id: string,
    number: string,
    label: string,
    title: string,
    description: string,
    feature: Story | undefined,
    list: Story[],
    reverse = false,
  ) => {
    if (!feature) return null;
    return (
      <m.section className={["chapter-section", "chapter-" + id, reverse ? "chapter-reverse" : ""].filter(Boolean).join(" ")} id={id} initial={prefersReducedMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:prefersReducedMotion?0:.75,ease:[.22,1,.36,1]}}>
        <div className="chapter-visual">
          <button className="chapter-image-button" onClick={() => openStory(feature)} aria-label={`Open ${feature.title}`}>
            <ImageFrame src={feature.cover || feature.media[0].src} alt={feature.title} />
            <span className="chapter-image-index">{number} / 06</span>
            <span className="chapter-image-action">OPEN SEQUENCE <ArrowUpRight size={15} /></span>
          </button>
          {list[1] && (
            <button className="chapter-secondary-image" onClick={() => openStory(list[1])} aria-label={`Open ${list[1].title}`}>
              <ImageFrame src={list[1].cover || list[1].media[0].src} alt={list[1].title} />
              <span>{list[1].title}</span>
            </button>
          )}
        </div>
        <div className="chapter-copy">
          <div className="chapter-kicker"><span>{number} / 06</span><span>{label}</span></div>
          <h2>{title}</h2>
          <p className="chapter-description">{description}</p>
          <div className="chapter-rule" />
          <div className="chapter-story-list">
            {list.map((story, index) => (
              <button className="chapter-story-link" key={story.id} onClick={() => openStory(story)}>
                <span className="chapter-story-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="chapter-story-title">{story.title}</span>
                <span className="chapter-story-count">{story.media.length} FRAMES</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          <div className="chapter-visual-index" aria-label={label + " photo stories"}>
            {list.map((story) => <button key={story.id} onClick={() => openStory(story)} aria-label={"Open " + story.title}><img src={story.cover || story.media[0].src} alt="" loading="lazy" /><span>{story.title}</span></button>)}
          </div>
          <a className="chapter-account-link" href={portfolio.profiles.find((profile) => profile.handle === feature.account.replace("@", ""))?.url || portfolio.profiles[0].url} target="_blank" rel="noreferrer">
            FOLLOW THIS STREAM <ArrowUpRight size={14} />
          </a>
        </div>
      </m.section>
    );
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
    <div className="site-shell" data-theme={siteTheme.toLowerCase()}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div ref={readingProgressRef} className="reading-progress" aria-hidden="true" />
      <aside className="desktop-sidebar">
        <a className="sidebar-wordmark" href="#top" aria-label="Hady Osama home">
          HADY<span>OSAMA</span>
        </a>
        <div className="sidebar-role">
          <span>PHOTOGRAPHER</span>
          <span>{portfolio.location}</span>
          <span>{portfolio.availability}</span>
        </div>
        <div className="sidebar-divider" />
        <nav className="sidebar-nav" aria-label="Main navigation">
          {primaryNavItems.map((item, index) => (
            <a href={"#" + item.id} key={item.id} className={activeSection === item.id ? "active" : ""} aria-current={activeSection === item.id ? "location" : undefined}>
              <span>{String(index + 1).padStart(2, "0")}</span> {item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="sidebar-small-label">THREE CHANNELS</span>
          {portfolio.profiles.map((profile, index) => (
            <a className="sidebar-social" key={profile.handle} href={profile.url} target="_blank" rel="noreferrer">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>@{profile.handle}</span>
              <ArrowUpRight size={13} />
            </a>
          ))}
          <a className="sidebar-contact" href={portfolio.taplink} target="_blank" rel="noreferrer">
            ENQUIRIES <ArrowUpRight size={15} />
          </a>
          <span className="sidebar-copyright">© HADY OSAMA / 2026</span>
        </div>
      </aside>

      <header className="mobile-header">
        <a className="mobile-wordmark" href="#top">HADY<span>OSAMA</span></a>
        <button className="mobile-theme-toggle" onClick={() => setSiteTheme((theme) => theme === "LIGHT" ? "DARK" : "LIGHT")} aria-label={siteTheme === "LIGHT" ? "Switch to dark mode" : "Switch to light mode"}>{siteTheme === "LIGHT" ? "DARK" : "LIGHT"}</button>
        <button ref={mobileMenuToggleRef} className="mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen} aria-controls="mobile-navigation">
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <m.nav id="mobile-navigation" className="mobile-menu" tabIndex={-1} initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }} transition={{ duration: prefersReducedMotion ? 0 : 0.18 }} aria-label="Mobile navigation">
            {primaryNavItems.map((item, index) => (
              <a href={"#" + item.id} onClick={closeMobile} key={item.id} className={activeSection === item.id ? "active" : ""} aria-current={activeSection === item.id ? "location" : undefined}>
                <span>{String(index + 1).padStart(2, "0")}</span>{item.label}
              </a>
            ))}
            <a href={portfolio.phone} onClick={closeMobile}>Call Hady / {portfolio.phoneDisplay} <ArrowUpRight size={16} /></a>
            <a href={portfolio.taplink} target="_blank" rel="noreferrer" onClick={closeMobile}>Bookings & enquiries <ArrowUpRight size={16} /></a>
          </m.nav>
        )}
      </AnimatePresence>

      <main id="main-content" className="site-main">
        <section className={"signature-hero hero-animation-" + heroMode.toLowerCase()} id="top">
          <span className="signature-corner corner-top-left" aria-hidden="true" />
          <span className="signature-corner corner-top-right" aria-hidden="true" />
          <span className="signature-corner corner-bottom-left" aria-hidden="true" />
          <span className="signature-corner corner-bottom-right" aria-hidden="true" />
          <header className="signature-header">
            <a className="signature-monogram" href="#top" aria-label="Hady Osama home">H</a>
            <nav aria-label="Signature navigation">
              <a href="#discover">INDEX</a><span>/</span><a href="#info">ABOUT</a><span>/</span><a href="#contact">CONTACT</a>
            </nav>
            <button className="signature-theme-toggle" onClick={() => setSiteTheme((theme) => theme === "LIGHT" ? "DARK" : "LIGHT")} aria-label={siteTheme === "LIGHT" ? "Switch to dark mode" : "Switch to light mode"}>{siteTheme === "LIGHT" ? "DARK MODE" : "LIGHT MODE"}</button>
            <span className="signature-year">(O)</span>
          </header>
          <div className="signature-animation-control">
            <button onClick={changeHeroMode} aria-label="Change image animation">
              CHANGE ANIMATION <span>{heroMode === "RIBBON" ? "01 / RIBBON" : heroMode === "MOSAIC" ? "02 / MOSAIC" : "03 / STACK"}</span>
            </button>
          </div>
          <div className="signature-stage" aria-label="Selected photographic stories">
            <div className="signature-ribbon">
              <AnimatePresence mode="popLayout" initial={false}>
                {heroStories.map((story,index) => {
                  const offset = ((index - heroIndex + heroStories.length + Math.floor(heroStories.length / 2)) % heroStories.length) - Math.floor(heroStories.length / 2);
                  return (
                  <m.button
                    layout
                    key={story.id}
                    className={"signature-frame" + (heroIndex === index ? " is-selected" : "")}
                    onClick={() => { setHeroIndex(index); openStory(story); }}
                    aria-label={"Open " + story.title}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: .96 }}
                    animate={{
                      opacity: 1,
                      y: heroMode === "RIBBON" ? (index % 2 ? 7 : -7) : heroMode === "MOSAIC" ? ((index % 3) - 1) * 18 : 0,
                      x: heroMode === "STACK" ? offset * heroStackStep : 0,
                      rotate: heroMode === "RIBBON" ? 0 : heroMode === "MOSAIC" ? (index % 2 ? 3 : -3) : offset * 1.8,
                      scale: heroMode === "RIBBON" ? 1 : heroMode === "MOSAIC" ? (index === 4 ? 1.04 : .94) : (index === heroIndex ? 1.08 : .91),
                      zIndex: heroMode === "STACK" ? 10 - Math.abs(offset) : 1,
                    }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: .94 }}
                    transition={{ duration: prefersReducedMotion ? 0 : .48, delay: prefersReducedMotion ? 0 : index * .025, layout: { duration: prefersReducedMotion ? 0 : .42 } }}
                  >
                    <img src={story.cover || story.media[0].src} alt={story.title} loading={index < 5 ? "eager" : "lazy"} decoding="async" />
                    <span>{String(index + 1).padStart(2,"0")}</span>
                    <b>{story.title}</b>
                  </m.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
          <footer className="signature-footer">
            <p>Capturing moments, one frame<br/>at a time. Explore Hady's work.</p>
            <div className="signature-wordmark"><h1>Hady <em>Osama.</em></h1><span>PHOTOGRAPHY / CAIRO / EGYPT</span></div>
            <div className="signature-index"><span>{String(heroIndex + 1).padStart(2,"0")} / {String(heroStories.length).padStart(2,"0")} SELECTED STORIES</span><div className="signature-index-controls"><button onClick={() => setHeroIndex((index) => (index - 1 + heroStories.length) % heroStories.length)} aria-label="Previous selected story"><ArrowLeft size={13}/></button>{heroStories.map((story,index)=><i key={story.id} className={index === heroIndex ? "active" : ""}/>)}<button onClick={() => setHeroIndex((index) => (index + 1) % heroStories.length)} aria-label="Next selected story"><ArrowRight size={13}/></button></div></div>
          </footer>
        </section>

        <section className="discovery-section" id="discover">
          <div className="discovery-top"><span>THE PHOTOGRAPHIC INDEX / 01</span><a href="#disciplines">ALL DISCIPLINES <ArrowDown size={15}/></a></div>
          <div className="discovery-heading"><h2>Follow<br/>the <em>frame.</em></h2><p>Move through the work. A collection of separate photographic stories, each with its own sequence and original context.</p></div>
          <div className="discovery-filters" role="group" aria-label="Explore by discipline">{categories.map(category => <button key={category} aria-pressed={discoveryFilter===category} onClick={()=>{setDiscoveryFilter(category);setDiscoveryIndex(0);discoveryRailRef.current?.scrollTo({left:0,behavior:"instant"});}}>{category==="ALL"?"ALL STORIES":categoryLabel(category)}</button>)}</div>
          <div ref={discoveryRailRef} className="discovery-rail" onScroll={updateDiscovery} aria-label="Photographic stories">
            {discoveryStories.map((story,index)=><m.button layout key={story.id} className="discovery-card" onClick={()=>openStory(story)} aria-label={"Open "+story.title} initial={prefersReducedMotion?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} whileHover={prefersReducedMotion?undefined:{y:-7}} transition={{duration:prefersReducedMotion?0:.5,delay:prefersReducedMotion?0:(index%4)*.04}}><div className="discovery-photo"><img src={story.cover || story.media[0].src} alt={story.title} loading="lazy" decoding="async"/><span className="discovery-number">{String(index+1).padStart(2,"0")}</span><span className="discovery-open"><ArrowUpRight size={22}/></span></div><div className="discovery-caption"><small>{categoryLabel(story.category)} / {story.media.length} FRAMES</small><h3>{story.title}</h3></div></m.button>)}
          </div>
          <div className="discovery-bottom"><div className="discovery-current" aria-live="polite"><span>{String(discoveryIndex+1).padStart(2,"0")} / {String(discoveryStories.length).padStart(2,"0")}</span><b>{currentDiscovery?.title}</b></div><div className="discovery-progress" aria-hidden="true"><i style={{width: ((discoveryIndex+1)/Math.max(1,discoveryStories.length)*100)+"%"}}/></div><div className="discovery-arrows"><button onClick={()=>moveDiscovery(discoveryIndex-1)} disabled={discoveryIndex===0} aria-label="Previous story"><ArrowLeft size={20}/></button><button onClick={()=>moveDiscovery(discoveryIndex+1)} disabled={discoveryIndex>=discoveryStories.length-1} aria-label="Next story"><ArrowRight size={20}/></button></div></div>
        </section>

        <section className="intro-section" id="work">
          <div className="intro-index"><span>INDEX / 00</span><span>THE WORK</span></div>
          <div className="intro-body">
            <h2>A still record<br />of <em>moving worlds.</em></h2>
            <p>Selected work across production stills, live music, events, portraiture, fashion and lifestyle. Commercial, food and advertising assignments are also part of Hady’s practice.</p>
          </div>
          <div className="intro-bottom">
            <span>CAIRO / AVAILABLE WORLDWIDE</span>
            <span>ON SET <b /> LIVE <b /> EVENTS <b /> PORTRAITS <b /> FASHION <b /> LIFESTYLE</span>
          </div>
        </section>

        <section className="discipline-index-section" id="disciplines">
          <div className="discipline-index-heading">
            <div>
              <span className="section-eyebrow">PHOTOGRAPHIC DISCIPLINES / 01</span>
              <h2>One practice.<br /><em>Many worlds.</em></h2>
            </div>
            <p>Explore Hady's work by discipline. Each stream has its own visual language, pace and photographic brief.</p>
          </div>
          <div className="work-mode-bar">
            <span>WORK INDEX / {String(disciplineItems.length).padStart(2,"0")} DISCIPLINES</span>
            <div role="group" aria-label="Work index view">
              {(["STAGE","VISUAL","INDEX"] as const).map(mode=><button key={mode} onClick={()=>setWorkMode(mode)} aria-pressed={workMode===mode}>{mode}</button>)}
            </div>
          </div>
          {workMode === "STAGE" ? (
            <div className="discipline-stage">
              <div className="discipline-stage-main">
                <AnimatePresence mode="wait" initial={false}>
                  {activeDiscipline && <m.button
                    key={activeDiscipline.category}
                    className="discipline-stage-image"
                    onClick={() => openDiscipline(activeDiscipline.category)}
                    initial={prefersReducedMotion ? false : {opacity:0,scale:1.035,x:20}}
                    animate={{opacity:1,scale:1,x:0}}
                    exit={prefersReducedMotion ? {opacity:0} : {opacity:0,scale:.98,x:-18}}
                    transition={{duration:prefersReducedMotion?0:.55,ease:[.22,1,.36,1]}}
                    aria-label={"Explore "+activeDiscipline.label}
                  >
                    <img src={activeDiscipline.cover || ""} alt={activeDiscipline.label} loading="lazy" decoding="async"/>
                    <span className="discipline-stage-image-index">{String(categoryIndex+1).padStart(2,"0")} / {String(disciplineItems.length).padStart(2,"0")}</span>
                    <span className="discipline-stage-image-action">ENTER DISCIPLINE <ArrowUpRight size={17}/></span>
                  </m.button>}
                </AnimatePresence>
                <div className="discipline-stage-copy">
                  <span>{activeDiscipline?.category} / PHOTOGRAPHIC DISCIPLINE</span>
                  <h3>{activeDiscipline?.label}</h3>
                  <p>{activeDiscipline?.description}</p>
                  <button onClick={() => activeDiscipline && openDiscipline(activeDiscipline.category)}>EXPLORE THIS WORLD <ArrowUpRight size={16}/></button>
                </div>
              </div>
              <div className="discipline-stage-dock">
                <button onClick={() => moveDiscipline(-1)} aria-label="Previous category"><ArrowLeft size={17}/><span>BACK</span></button>
                <div><small>CATEGORY</small><b>{activeDiscipline?.label}</b></div>
                <button onClick={() => setWorkMode("VISUAL")}><span>MODE / VISUAL</span></button>
                <button onClick={() => moveDiscipline(1)} aria-label="Next category"><span>NEXT CATEGORY</span><ArrowRight size={17}/></button>
              </div>
              <div className="discipline-stage-rail" aria-label="All photographic disciplines">
                {disciplineItems.map((item,index)=><button key={item.category} onClick={()=>setCategoryIndex(index)} aria-pressed={categoryIndex===index} aria-label={"Select "+item.label}><img src={item.cover || ""} alt="" loading="lazy"/><span>{String(index+1).padStart(2,"0")}</span></button>)}
              </div>
            </div>
          ) : (
            <div className={"discipline-grid " + (workMode === "INDEX" ? "discipline-list-mode" : "discipline-visual-mode")}>
              {disciplineItems.map((item, index) => (
                <m.button
                  className="discipline-card"
                  key={item.category}
                  onClick={() => openDiscipline(item.category)}
                  initial={prefersReducedMotion ? false : {opacity:0,y:22}}
                  whileInView={{opacity:1,y:0}}
                  viewport={{once:true,amount:.15}}
                  transition={{duration:prefersReducedMotion?0:.55,delay:prefersReducedMotion?0:(index%4)*.045}}
                >
                  <div className="discipline-card-image">
                    <img src={item.cover || ""} alt="" loading="lazy" />
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <ArrowUpRight size={17} />
                  </div>
                  <div className="discipline-card-meta"><span>{item.category}</span><span>{String(item.count).padStart(2, "0")} ITEMS</span></div>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </m.button>
              ))}
            </div>
          )}
          <div className="discipline-index-foot"><span>THREE CHANNELS / EIGHT DISCIPLINES</span><span>EXPLORE THE FULL WORK INDEX</span></div>
        </section>

        <div className="chapters-wrap">
          {renderChapter(
            "on-set",
            "01",
            "ON SET / BTS",
            "Between\nthe takes.",
            "Production stills and behind-the-scenes frames — the crew, the set and the moments around the action.",
            onSetStories[0],
            onSetStories,
          )}
          {renderChapter(
            "live",
            "02",
            "LIVE MUSIC",
            "Inside the\nnoise.",
            "Artists, stages and live moments — photographed from inside the energy, with the crowd and atmosphere in frame.",
            liveStories[0],
            liveStories,
            true,
          )}
          {renderChapter(
            "events",
            "03",
            "EVENTS / PERFORMANCE",
            "The room's\nfull story.",
            "People, details and atmosphere that make an event more than a stage or a guest list.",
            eventStories[0],
            eventStories,
          )}
          {renderChapter(
            "people",
            "04",
            "PORTRAITS / PEOPLE",
            "The person\nin frame.",
            "Portraits shaped by expression, gesture and presence — from artist portraits to people in their environment.",
            portraitStories[0],
            portraitStories,
            true,
          )}
          {renderChapter(
            "fashion",
            "05",
            "FASHION / BEAUTY",
            "Clothes\nin m.",
            "Editorial fashion stories built around silhouette, styling, texture and the character of the frame.",
            fashionStories[0],
            fashionStories,
          )}
          {renderChapter(
            "lifestyle",
            "06",
            "LIFESTYLE",
            "Outside the\nframe.",
            "A quieter stream of everyday scenes, personal observation and the details that give a place its atmosphere.",
            lifestyleStories[0],
            lifestyleStories,
            true,
          )}
        </div>

        <section className="frame-index-section" id="archive">
          <div className="frame-index-header">
            <div>
              <span className="section-eyebrow">THE FULL PUBLIC INDEX</span>
              <h2>Frame<br /><em>by frame.</em></h2>
            </div>
            <p>Browse the visible Instagram archive across all three channels. Select a frame to open its sequence and original post</p>
          </div>
          <div className="archive-toolbar">
            <span>FILTER / {String(filteredPosts.length).padStart(2, "0")} POSTS</span>
            <div className="archive-toolbar-actions">
              <div className="archive-filters" role="group" aria-label="Filter frame archive">
              {categories.map((category) => (
                <button key={category} className={archiveFilter === category ? "archive-filter active" : "archive-filter"} onClick={() => setArchiveFilter(category)}>
                  {category}
                </button>
              ))}
              </div>
              <div className="archive-view-toggle" role="group" aria-label="Archive view">
                <button className={archiveView === "LIST" ? "active" : ""} onClick={() => setArchiveView("LIST")} aria-pressed={archiveView === "LIST"}>LIST</button>
                <button className={archiveView === "GRID" ? "active" : ""} onClick={() => setArchiveView("GRID")} aria-pressed={archiveView === "GRID"}>GRID</button>
              </div>
            </div>
          </div>
          <div className={archiveView === "GRID" ? "frame-index-list frame-index-grid" : "frame-index-list"}>
            {filteredPosts.map((post, index) => archiveView === "GRID" ? (
              <m.button layout className="frame-grid-card" key={post.id} onClick={() => openPost(post)} initial={prefersReducedMotion?false:{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.1}} whileHover={prefersReducedMotion?undefined:{y:-5}} transition={{duration:prefersReducedMotion?0:.4,delay:prefersReducedMotion?0:(index%4)*.025}}>
                <span className="frame-grid-image">{post.media[0] && <img src={post.media[0].src} alt={post.title} loading="lazy" />}</span>
                <span className="frame-grid-meta"><b>{post.title}</b><small>{categoryLabel(post.category)} / {dateLabel(post.date)}</small></span>
              </m.button>
            ) : (
              <m.button className="frame-index-row" key={post.id} onClick={() => openPost(post)} initial={prefersReducedMotion?false:{opacity:0,x:-12}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.1}} transition={{duration:prefersReducedMotion?0:.35,delay:prefersReducedMotion?0:(index%6)*.02}}>
                <span className="frame-index-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="frame-index-thumb">{post.media[0] && <img src={post.media[0].src} alt={post.title} loading="lazy" />}</span>
                <span className="frame-index-name"><b>{post.title}</b><small>@{post.handle}</small></span>
                <span className="frame-index-category">{categoryLabel(post.category)}</span>
                <span className="frame-index-date">{dateLabel(post.date)}</span>
                <ArrowUpRight size={16} />
              </m.button>
            ))}
          </div>
        </section>

        <section className="behance-section" id="behance">
          <div className="project-wall-topline">
            <span>SELECTED PROJECTS / BEHANCE</span>
            <div className="project-wall-top-actions"><button ref={projectIndexTriggerRef} onClick={() => setProjectIndexOpen(true)}>PROJECTS INDEX <ArrowUpRight size={14}/></button><a href={portfolio.behanceProfile} target="_blank" rel="noreferrer">OPEN FULL BEHANCE <ArrowUpRight size={15}/></a></div>
          </div>
          <div className="project-wall-stage">
            <div className="project-wall-cards" aria-label="Select a project">
              {projectWallCards.map(({project,index,offset}) => (
                <button
                  key={project.slug}
                  className={"project-wall-card deck-offset-" + offset + (offset === 0 ? " is-active" : "")}
                  onClick={() => setProjectWallIndex(index)}
                  aria-pressed={offset === 0}
                  aria-label={"Select " + project.title}
                >
                  {project.image && <img src={project.image} alt={project.title} loading="lazy" decoding="async"/>}
                  <span>{project.category}</span>
                </button>
              ))}
            </div>
            <h2 className="project-wall-title">All <em>Projects</em></h2>
            <span className="project-wall-instruction">SELECT A FRAME TO EXPLORE</span>
            <div className="project-wall-menu"><span>HADY OSAMA / PROJECT INDEX</span><span>{String(projectWallIndex+1).padStart(2,"0")} / {String(filteredBehanceProjects.length).padStart(2,"0")}</span></div>
          </div>
          <AnimatePresence>
            {projectIndexOpen && (
              <m.div className="project-index-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setProjectIndexOpen(false)}>
                <m.div ref={projectIndexPanelRef} className="project-index-panel" role="dialog" aria-modal="true" aria-labelledby="project-index-title" tabIndex={-1} initial={prefersReducedMotion ? false : {opacity:0,y:24,scale:.985}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.99}} transition={{duration:prefersReducedMotion?0:.3}} onClick={(event)=>event.stopPropagation()}>
                  <div className="project-index-overlay-top"><span>HADY OSAMA / PROJECT ARCHIVE</span><button ref={projectIndexCloseRef} onClick={()=>setProjectIndexOpen(false)} aria-label="Close project index">CLOSE <X size={17}/></button></div>
                  <div className="project-index-overlay-heading"><span>THE FULL PROJECT INDEX / {String(filteredBehanceProjects.length).padStart(2,"0")} PROJECTS</span><h2 id="project-index-title">Projects<br/><em>Index.</em></h2></div>
                  <div className="project-index-overlay-grid">
                    {filteredBehanceProjects.map((project,index)=><button key={project.slug} onClick={()=>{setProjectWallIndex(index);setProjectIndexOpen(false);}}>
                      <span className="project-index-overlay-image">{project.image && <img src={project.image} alt="" loading="lazy"/>}<i>{String(index+1).padStart(2,"0")}</i></span>
                      <span className="project-index-overlay-meta">{project.category} / {project.source==="Behance project cover"?"BEHANCE":"RELATED FRAME"}</span>
                      <b>{project.title}</b>
                    </button>)}
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {projectDetailOpen && activeWallProject && (
              <m.div className="project-detail-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setProjectDetailOpen(false)}>
                <m.div ref={projectDetailPanelRef} className="project-detail-panel" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" tabIndex={-1} initial={prefersReducedMotion?false:{opacity:0,y:24,scale:.985}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:12,scale:.99}} transition={{duration:prefersReducedMotion?0:.32}} onClick={(event)=>event.stopPropagation()}>
                  <div className="project-detail-topline"><span>HADY OSAMA / PROJECT {String(projectWallIndex+1).padStart(2,"0")} — {String(filteredBehanceProjects.length).padStart(2,"0")}</span><button ref={projectDetailCloseRef} onClick={()=>setProjectDetailOpen(false)}>CLOSE <X size={17}/></button></div>
                  <div className="project-detail-layout">
                    <div className="project-detail-image">{activeWallProject.image && <img src={activeWallProject.image} alt={activeWallProject.title}/>}<span>{activeWallProject.category} / {activeWallProject.source==="Behance project cover"?"BEHANCE COVER":"RELATED FRAME"}</span></div>
                    <div className="project-detail-copy">
                      <span>SELECTED PROJECT / {activeWallProject.category}</span>
                      <h2 id="project-detail-title">{activeWallProject.title}</h2>
                      <p>This entry is presented from the source material currently available in Hady's portfolio archive. The original project page contains the full source context.</p>
                      <a href={activeWallProject.url} target="_blank" rel="noreferrer">OPEN ORIGINAL PROJECT <ArrowUpRight size={17}/></a>
                      <div className="project-detail-navigation"><button onClick={()=>moveProjectWall(-1)} aria-label="Previous project"><ArrowLeft size={17}/><span>PREVIOUS</span></button><button onClick={()=>moveProjectWall(1)} aria-label="Next project"><span>NEXT PROJECT</span><ArrowRight size={17}/></button></div>
                    </div>
                  </div>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>
          {activeWallProject && (
            <div className="project-wall-caption">
              <div><span>{activeWallProject.category} / {activeWallProject.source === "Behance project cover" ? "BEHANCE PROJECT" : "RELATED FRAME"}</span><h3>{activeWallProject.title}</h3></div>
              <div className="project-wall-controls">
                <button onClick={() => moveProjectWall(-1)} aria-label="Previous project"><ArrowLeft size={18}/></button>
                <button onClick={() => moveProjectWall(1)} aria-label="Next project"><ArrowRight size={18}/></button>
                <button ref={projectDetailTriggerRef} onClick={() => setProjectDetailOpen(true)}>VIEW PROJECT <ArrowUpRight size={16}/></button>
                <a href={activeWallProject.url} target="_blank" rel="noreferrer">OPEN SOURCE <ArrowUpRight size={16}/></a>
              </div>
            </div>
          )}
          <div className="behance-toolbar">
            <span>PROJECT INDEX / {String(filteredBehanceProjects.length).padStart(2, "0")} PROJECTS</span>
            <div className="behance-filters" role="group" aria-label="Filter Behance projects">
              {["ALL", "ON SET", "LIVE", "EVENTS", "PEOPLE", "COMMERCIAL", "SPORT"].map((category) => (
                <button key={category} className={behanceFilter === category ? "behance-filter active" : "behance-filter"} onClick={() => { setBehanceFilter(category); setProjectWallIndex(0); }}>
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="behance-grid">
            {filteredBehanceProjects.map((project, index) => (
              <m.a className="behance-project" href={project.url} target="_blank" rel="noreferrer" key={project.slug} initial={prefersReducedMotion?false:{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} whileHover={prefersReducedMotion?undefined:{y:-7}} transition={{duration:prefersReducedMotion?0:.5,delay:prefersReducedMotion?0:(index%3)*.05}}>
                <div className="behance-project-image">
                  {project.image && <img src={project.image} alt={project.title} loading="lazy" decoding="async" />}
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={17} />
                </div>
                <div className="behance-project-meta"><span>{project.category}</span><span>{project.source === "Behance project cover" ? "BEHANCE" : "RELATED FRAME"}</span></div>
                <h3>{project.title}</h3>
              </m.a>
            ))}

          </div>

        </section>

        <m.section className="about-section" id="info" initial={prefersReducedMotion?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:prefersReducedMotion?0:.7}}>
          <div className="about-topline"><span>INFO / 01</span><span>THE PHOTOGRAPHER</span></div>
          <div className="about-layout">
            <h2>Hady<br /><em>Osama.</em></h2>
            <div className="about-copy">
              <p className="about-lead">{portfolio.about}</p>
              <p>The portfolio brings together three connected visual streams: on-set stills, live music and events, and lifestyle, fashion and portrait work. Each project is presented in its original context, with source links and production credits where available.</p>
              <div className="about-experience">
                <span>BASE / AVAILABILITY</span>
                <p>{portfolio.location} <i /> {portfolio.availability}</p>
              </div>
              <div className="about-experience about-specialties">
                <span>PHOTOGRAPHIC SPECIALTIES</span>
                <p>BTS <i /> FASHION <i /> PORTRAIT <i /> FOOD <i /> COMMERCIAL <i /> COVERAGE <i /> ADVERTISING</p>
              </div>
              <div className="about-channels">
                {portfolio.socials.map((social) => (
                  <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                    <span>{social.label}</span><b>{social.short}</b><ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </m.section>

        <m.section className="contact-section" id="contact" initial={prefersReducedMotion?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:prefersReducedMotion?0:.7}}>
          <div className="contact-topline"><span>CONTACT / 02</span><span>{portfolio.location} / {portfolio.availability}</span></div>
          <div className="contact-content">
            <span className="section-eyebrow"><span className="red-dot" /> BOOKINGS & CREATIVE COLLABORATIONS</span>
            <h2>Have a story<br />worth <em>keeping?</em></h2>
            <p className="contact-intro">For production stills, live coverage, portraits, fashion, commercial assignments and collaborations.</p>
            <div className="contact-actions">
              <a className="contact-cta" href={portfolio.phone}>CALL / {portfolio.phoneDisplay} <ArrowUpRight size={19} /></a>
              <a className="contact-cta contact-cta-secondary" href={portfolio.taplink} target="_blank" rel="noreferrer">BOOKINGS & ENQUIRIES <ArrowUpRight size={19} /></a>
            </div>
          </div>
          <div className="contact-bottom">
            <span>CAIRO / EGYPT <i /> AVAILABLE WORLDWIDE</span>
            <span>© HADY OSAMA — 2026</span>
          </div>
        </m.section>

        <footer className="site-footer">
          <a className="footer-wordmark" href="#top" aria-label="Back to Hady Osama home">HADY<span>OSAMA</span></a>
          <div className="footer-links">
            {portfolio.socials.map((social) => (
              <a href={social.url} target="_blank" rel="noreferrer" key={social.label}>{social.short} <ArrowUpRight size={13} /></a>
            ))}
            <a href={portfolio.phone}>Call <ArrowUpRight size={13} /></a>
            <a href="#top" className="footer-top-link">Back to top <ArrowUpRight size={13} /></a>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {viewer && (
          <m.div className="viewer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeViewer}>
            <m.div ref={viewerPanelRef} className="viewer-panel" role="dialog" aria-modal="true" aria-labelledby="viewer-title" tabIndex={-1} initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: .99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={prefersReducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: .99 }} transition={{ duration: prefersReducedMotion ? 0 : 0.22 }} onClick={(event) => event.stopPropagation()}>
              <div className="viewer-topbar">
                <span>HADY OSAMA / {categoryLabel(viewerCategory)} / {String(viewerIndex + 1).padStart(2, "0")} — {String(viewerImages.length).padStart(2, "0")}</span>
                <button ref={viewerCloseRef} className="viewer-close" onClick={closeViewer} aria-label="Close sequence"><X size={20} /></button>
              </div>
              <div className="viewer-mode-bar"><div role="group" aria-label="Project viewing mode">{(["SEQUENCE","JOURNEY","EDITORIAL","SHEET"] as const).map(mode=><button key={mode} aria-pressed={viewerMode===mode} onClick={()=>setViewerMode(mode)}>{mode==="SHEET"?"CONTACT SHEET":mode}</button>)}</div><span>{viewerTitle}</span></div>
              <div className="viewer-main">
                {viewerMode === "JOURNEY" ? <div className={"viewer-journey journey-" + journeyLayout.toLowerCase()} key={viewer?.item.id}><div className="journey-opening"><span>PROJECT JOURNEY / {categoryLabel(viewerCategory)}</span><h3>{viewerTitle}</h3></div><div className="journey-frame-index" aria-label="Jump to photograph">{viewerImages.map((_,index)=><button key={index} onClick={()=>document.getElementById("journey-frame-"+index)?.scrollIntoView({behavior:prefersReducedMotion?"auto":"smooth",block:"center"})}>{String(index+1).padStart(3,"0")}</button>)}</div>{viewerImages.map((media,index)=><figure className="journey-frame" id={"journey-frame-"+index} key={media.src}><img src={media.src} alt={media.alt || viewerTitle} loading={index===0?"eager":"lazy"}/><figcaption>{String(index+1).padStart(2,"0")} / {String(viewerImages.length).padStart(2,"0")}</figcaption></figure>)}<div className="journey-dock"><button onClick={()=>previousStory && switchStory(previousStory)} disabled={!previousStory}><ArrowLeft size={16}/><span>PREVIOUS</span></button><div className="journey-category"><small>CATEGORY</small><b>{categoryLabel(viewerCategory)}</b></div><button onClick={()=>setViewerMode("SHEET")}><span>CHANGE VIEW</span></button><button onClick={()=>setJourneyLayout(layout=>layout==="WIDE"?"ALTERNATING":"WIDE")}><span>LAYOUT / {journeyLayout}</span></button><button onClick={()=>nextStory && switchStory(nextStory)} disabled={!nextStory}><span>NEXT</span><ArrowRight size={16}/></button></div></div> : viewerMode === "EDITORIAL" ? <div className="viewer-editorial" key={viewer?.item.id}><div className="editorial-opening"><span>{categoryLabel(viewerCategory)} / {dateLabel(viewerDate)}</span><h3>{viewerTitle}</h3></div>{viewerImages.map((media,index)=><figure className={"editorial-frame editorial-frame-"+(index%3)} key={media.src}><img src={media.src} alt={media.alt || viewerTitle} loading="lazy"/><figcaption>FRAME {String(index+1).padStart(2,"0")} / {String(viewerImages.length).padStart(2,"0")}</figcaption></figure>)}{nextStory && <button className="editorial-next" onClick={()=>switchStory(nextStory)}><span>CONTINUE TO NEXT PROJECT <ArrowUpRight size={20}/></span><img src={nextStory.cover || nextStory.media[0].src} alt=""/><b>{nextStory.title}</b></button>}</div> : viewerMode === "SHEET" ? <div className="viewer-contact-sheet" aria-label="All project frames">{viewerImages.map((media,index)=><button key={media.src} onClick={()=>{setViewerIndex(index);setViewerMode("SEQUENCE");}} aria-label={"Open frame "+(index+1)}><img src={media.src} alt={media.alt || viewerTitle} loading="lazy"/><span>{String(index+1).padStart(2,"0")}</span></button>)}</div> : <div className="viewer-image">
                  <AnimatePresence mode="wait" initial={false}>{viewerImages[viewerIndex] && <m.img key={viewerImages[viewerIndex].src} src={viewerImages[viewerIndex].src} alt={viewerImages[viewerIndex].alt || viewerTitle} initial={prefersReducedMotion ? false : {opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:prefersReducedMotion?0:.18}}/>}</AnimatePresence>
                  {viewerImages.length > 1 && (
                    <>
                      <button className="viewer-arrow viewer-prev" onClick={() => setViewerIndex((current) => (current - 1 + viewerImages.length) % viewerImages.length)} aria-label="Previous frame"><ArrowLeft size={19} /></button>
                      <button className="viewer-arrow viewer-next" onClick={() => setViewerIndex((current) => (current + 1) % viewerImages.length)} aria-label="Next frame"><ArrowRight size={19} /></button>
                    </>
                  )}
                </div>}
                <aside className="viewer-info">
                  <span className="section-eyebrow">{viewerCategory} / {dateLabel(viewerDate)}</span>
                  <h2 id="viewer-title">{viewerTitle}</h2>
                  {viewerDescription && <p className="viewer-description">{viewerDescription.slice(0, 220)}</p>}
                  {viewerCredits.length > 0 && (
                    <div className="viewer-credits">
                      <span className="viewer-credits-label">SOURCE CREDITS</span>
                      {viewerCredits.map((credit) => (
                        <div className="viewer-credit-row" key={credit.role + credit.value}><b>{credit.role}</b><span>{credit.value}</span></div>
                      ))}
                    </div>
                  )}
                  <div className="viewer-info-rule" />
                  <span className="viewer-source">{viewer?.kind === "post" ? `@${viewer.item.handle}` : viewer?.item.account}</span>
                  {viewer?.kind === "story" ? viewer.item.sourceUrls.map((url,index)=><a key={url} href={url} target="_blank" rel="noreferrer">SOURCE {String(index+1).padStart(2,"0")} <ArrowUpRight size={14}/></a>) : viewerSource && <a href={viewerSource} target="_blank" rel="noreferrer">OPEN SOURCE <ArrowUpRight size={14}/></a>}
                  {nextStory && previousStory && <div className="viewer-project-nav"><button onClick={()=>switchStory(previousStory)}><ArrowLeft size={14}/> PREVIOUS PROJECT</button><button onClick={()=>switchStory(nextStory)}>NEXT PROJECT <ArrowRight size={14}/><b>{nextStory.title}</b></button></div>}
                  <span className="viewer-frame-count">{String(viewerIndex + 1).padStart(2, "0")} / {String(viewerImages.length).padStart(2, "0")}</span>
                </aside>
              </div>
              {viewerMode === "SEQUENCE" && viewerImages.length > 1 && (
                <div className="viewer-filmstrip">
                  {viewerImages.map((media, index) => (
                    <button className={viewerIndex === index ? "filmstrip-thumb active" : "filmstrip-thumb"} key={media.src} onClick={() => setViewerIndex(index)} aria-label={`View frame ${index + 1}`}>
                      <img src={media.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
    </LazyMotion>
  );
}

export default App;

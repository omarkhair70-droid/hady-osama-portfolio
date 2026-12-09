import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

const portfolio = portfolioData as {
  profiles: { handle: string; label: string; category: string; description: string; url: string }[];
  posts: Post[];
  stories: Story[];
  behanceProjects: BehanceProject[];
  behanceProfile: string;
  taplink: string;
};

const categories = ["ALL", "ON SET", "LIVE", "PEOPLE", "FASHION", "LIFE"];
const stories = portfolio.stories.filter((story) => story.media.length > 0);
const posts = portfolio.posts.filter((post) => post.media.length > 0);
const behanceProjects = portfolio.behanceProjects.filter((project) => project.image);

const dateLabel = (date: string | null) => {
  if (!date) return "UNDATED";
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) return "UNDATED";
  return value.toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase();
};

const categoryLabel = (category: string) => {
  if (category === "ON SET") return "ON-SET STILLS";
  if (category === "LIVE") return "LIVE / EVENTS";
  if (category === "PEOPLE") return "PORTRAITS";
  if (category === "FASHION") return "FASHION";
  if (category === "LIFE") return "LIFESTYLE";
  return category;
};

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
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} />
      <span className="image-frame-grain" aria-hidden="true" />
    </div>
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState("ALL");
  const [viewer, setViewer] = useState<({ kind: "story"; item: Story } | { kind: "post"; item: Post }) | null>(null);
  const [viewerIndex, setViewerIndex] = useState(0);

  const onSetStories = stories.filter((story) => story.category === "ON SET");
  const liveStories = stories.filter((story) => story.category === "LIVE");
  const lifeStories = stories.filter((story) => ["PEOPLE", "FASHION", "LIFE"].includes(story.category));

  const heroStory =
    stories.find((story) => story.id === "red-bull-marwan-pablo") ||
    stories.find((story) => story.id === "breadfast-bts") ||
    stories[0];
  const heroPortrait =
    stories.find((story) => story.id === "eslam-shendy") ||
    stories.find((story) => story.category === "PEOPLE");

  const filteredPosts = useMemo(
    () => archiveFilter === "ALL" ? posts : posts.filter((post) => post.category === archiveFilter),
    [archiveFilter],
  );

  const viewerImages = viewer?.item.media ?? [];
  const viewerTitle = viewer?.item.title ?? "";
  const viewerCategory = viewer?.item.category ?? "";
  const viewerDate = viewer?.kind === "post"
    ? viewer.item.date
    : viewer?.item.posts[0]?.date ?? null;
  const viewerCaption = viewer?.kind === "post"
    ? viewer.item.caption
    : viewer?.item.posts.map((post) => post.caption).find(Boolean) ?? "";
  const viewerSource = viewer?.kind === "post"
    ? viewer.item.url
    : viewer?.item.sourceUrls[0] ?? "";

  const openStory = (story: Story) => {
    setViewer({ kind: "story", item: story });
    setViewerIndex(0);
    setMobileOpen(false);
  };

  const openPost = (post: Post) => {
    setViewer({ kind: "post", item: post });
    setViewerIndex(0);
    setMobileOpen(false);
  };

  const closeViewer = () => setViewer(null);

  useEffect(() => {
    if (!viewer) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeViewer();
      if (event.key === "ArrowRight" && viewerImages.length > 1) {
        setViewerIndex((current) => (current + 1) % viewerImages.length);
      }
      if (event.key === "ArrowLeft" && viewerImages.length > 1) {
        setViewerIndex((current) => (current - 1 + viewerImages.length) % viewerImages.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [viewer, viewerImages.length]);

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
      <section className={`chapter-section ${reverse ? "chapter-reverse" : ""}`} id={id}>
        <div className="chapter-visual">
          <button className="chapter-image-button" onClick={() => openStory(feature)} aria-label={`Open ${feature.title}`}>
            <ImageFrame src={feature.cover || feature.media[0].src} alt={feature.title} />
            <span className="chapter-image-index">{number} / 03</span>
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
          <div className="chapter-kicker"><span>{number} / 03</span><span>{label}</span></div>
          <h2>{title}</h2>
          <p className="chapter-description">{description}</p>
          <div className="chapter-rule" />
          <div className="chapter-story-list">
            {list.slice(0, 5).map((story, index) => (
              <button className="chapter-story-link" key={story.id} onClick={() => openStory(story)}>
                <span className="chapter-story-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="chapter-story-title">{story.title}</span>
                <span className="chapter-story-count">{story.media.length} FRAMES</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
          <a className="chapter-account-link" href={portfolio.profiles.find((profile) => profile.handle === feature.account.replace("@", ""))?.url || portfolio.profiles[0].url} target="_blank" rel="noreferrer">
            FOLLOW THIS STREAM <ArrowUpRight size={14} />
          </a>
        </div>
      </section>
    );
  };

  return (
    <div className="site-shell">
      <aside className="desktop-sidebar">
        <a className="sidebar-wordmark" href="#top" aria-label="Hady Osama home">
          HADY<span>OSAMA</span>
        </a>
        <div className="sidebar-role">
          <span>PHOTOGRAPHER</span>
          <span>GIZA / EGYPT</span>
        </div>
        <div className="sidebar-divider" />
        <nav className="sidebar-nav" aria-label="Main navigation">
          <a href="#work"><span>01</span> Selected work</a>
          <a href="#on-set"><span>02</span> On set</a>
          <a href="#live"><span>03</span> Live</a>
          <a href="#life"><span>04</span> People / life</a>
          <a href="#behance"><span>05</span> Behance archive</a>
          <a href="#info"><span>06</span> Info</a>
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
        <button className="mobile-menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation">
            {[
              ["Selected work", "#work"],
              ["On set", "#on-set"],
              ["Live", "#live"],
              ["People / life", "#life"],
              ["Behance archive", "#behance"],
              ["Info", "#info"],
            ].map(([label, href], index) => (
              <a href={href} onClick={closeMobile} key={href}><span>{String(index + 1).padStart(2, "0")}</span>{label}</a>
            ))}
            <a href={portfolio.taplink} target="_blank" rel="noreferrer" onClick={closeMobile}>Enquiries <ArrowUpRight size={16} /></a>
          </motion.nav>
        )}
      </AnimatePresence>

      <main className="site-main">
        <section className="hero-section" id="top">
          <div className="hero-topline">
            <span>PHOTOGRAPHY / ON-SET STILLS / LIVE</span>
            <span className="hero-location">GIZA, EGYPT <i /> 2026</span>
          </div>
          <div className="hero-composition">
            <div className="hero-copy">
              <span className="hero-overline"><span className="red-dot" /> PHOTOGRAPHER / GIZA, EGYPT</span>
              <h1>Hady<br /><em>Osama.</em></h1>
              <p>Between the set, the stage<br />and everything in between</p>
              <a className="hero-cta" href="#work">ENTER THE ARCHIVE <ArrowDown size={15} /></a>
            </div>
            <div className="hero-image-stage">
              {heroStory && <ImageFrame src={heroStory.cover || heroStory.media[0].src} alt={heroStory.title} className="hero-main-image" priority />}
              {heroPortrait && <ImageFrame src={heroPortrait.cover || heroPortrait.media[0].src} alt={heroPortrait.title} className="hero-inset-image" priority />}
              <div className="hero-image-meta">
                <span>FRAME / 001</span>
                <span>ON FILE — HADY OSAMA</span>
              </div>
              <div className="hero-side-note">STILLS / LIVE / LIFE</div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>01 — A PHOTOGRAPHIC PRACTICE</span>
            <span>SCROLL TO EXPLORE <ArrowDown size={13} /></span>
          </div>
        </section>

        <section className="intro-section" id="work">
          <div className="intro-index"><span>INDEX / 00</span><span>THE WORK</span></div>
          <div className="intro-body">
            <h2>A still record<br />of <em>moving worlds.</em></h2>
            <p>On-set stills, live events and portraits — a photographic practice shaped by the people, places and moments around the frame</p>
          </div>
          <div className="intro-bottom">
            <span>35 PUBLIC POSTS / 3 CHANNELS</span>
            <span>ON SET <b /> LIVE <b /> PEOPLE <b /> LIFE</span>
          </div>
        </section>

        <div className="chapters-wrap">
          {renderChapter(
            "on-set",
            "01",
            "ON SET",
            "Between\nthe takes.",
            "Production stills and behind-the-scenes work — the people, atmosphere and details that live around a production",
            onSetStories[0],
            onSetStories,
          )}
          {renderChapter(
            "live",
            "02",
            "LIVE",
            "In the\nmiddle of it.",
            "Music, events and live moments — photographed from inside the energy, not from the edge of it",
            liveStories[0],
            liveStories,
            true,
          )}
          {renderChapter(
            "life",
            "03",
            "PEOPLE / LIFE",
            "People,\nwithout a pose.",
            "Portrait, fashion and lifestyle work from the @dedography and @hadygphy streams",
            lifeStories[0],
            lifeStories,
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
            <span>FILTER / {String(filteredPosts.length).padStart(2, "0")} FRAMES</span>
            <div className="archive-filters" role="group" aria-label="Filter frame archive">
              {categories.map((category) => (
                <button key={category} className={archiveFilter === category ? "archive-filter active" : "archive-filter"} onClick={() => setArchiveFilter(category)}>
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="frame-index-list">
            {filteredPosts.map((post, index) => (
              <button className="frame-index-row" key={post.id} onClick={() => openPost(post)}>
                <span className="frame-index-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="frame-index-thumb">
                  {post.media[0] && <img src={post.media[0].src} alt={post.title} loading="lazy" />}
                </span>
                <span className="frame-index-name">
                  <b>{post.title}</b>
                  <small>@{post.handle}</small>
                </span>
                <span className="frame-index-category">{categoryLabel(post.category)}</span>
                <span className="frame-index-date">{dateLabel(post.date)}</span>
                <ArrowUpRight size={16} />
              </button>
            ))}
          </div>
        </section>

        <section className="behance-section" id="behance">
          <div className="behance-heading">
            <div>
              <span className="section-eyebrow">SELECTED PROJECTS / BEHANCE</span>
              <h2>Project<br /><em>archive.</em></h2>
            </div>
            <a href={portfolio.behanceProfile} target="_blank" rel="noreferrer">OPEN FULL BEHANCE <ArrowUpRight size={15} /></a>
          </div>
          <div className="behance-strip">
            {behanceProjects.map((project, index) => (
              <a className="behance-project" href={project.url} target="_blank" rel="noreferrer" key={project.slug}>
                <div className="behance-project-image">
                  {project.image && <img src={project.image} alt={project.title} loading="eager" />}
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <ArrowUpRight size={17} />
                </div>
                <div className="behance-project-meta"><span>{project.category}</span><span>{project.source === "Behance project cover" ? "BEHANCE" : "RELATED FRAME"}</span></div>
                <h3>{project.title}</h3>
              </a>
            ))}
          </div>
        </section>

        <section className="about-section" id="info">
          <div className="about-topline"><span>INFO / 01</span><span>THE PHOTOGRAPHER</span></div>
          <div className="about-layout">
            <h2>Hady<br /><em>Osama.</em></h2>
            <div className="about-copy">
              <p className="about-lead">A photographer based in Giza, Egypt, working across on-set stills, events, fashion, food, portraits and lifestyle</p>
              <p>From production sets to live stages and portrait sessions, the work follows the details that give a moment its atmosphere — light, gesture, place and the people within it</p>
              <div className="about-experience">
                <span>SELECTED EXPERIENCE</span>
                <p>Sahel Night Life <i /> Yalla Night Life <i /> Render</p>
              </div>
              <div className="about-channels">
                {portfolio.profiles.map((profile) => (
                  <a key={profile.handle} href={profile.url} target="_blank" rel="noreferrer">
                    <span>{profile.label}</span><b>@{profile.handle}</b><ArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-topline"><span>CONTACT / 02</span><span>GIZA / CAIRO / EVERYWHERE</span></div>
          <div className="contact-content">
            <span className="section-eyebrow"><span className="red-dot" /> AVAILABLE FOR FREELANCE & FULL-TIME</span>
            <h2>Have a story<br />worth <em>keeping?</em></h2>
            <a className="contact-cta" href={portfolio.taplink} target="_blank" rel="noreferrer">START AN ENQUIRY <ArrowUpRight size={19} /></a>
          </div>
          <div className="contact-bottom">
            <span>ON-SET STILLS / LIVE EVENTS / LIFESTYLE</span>
            <span>© HADY OSAMA — 2026</span>
          </div>
        </section>

        <footer className="site-footer">
          <a className="footer-wordmark" href="#top">HADY<span>OSAMA</span></a>
          <div className="footer-links">
            <a href={portfolio.behanceProfile} target="_blank" rel="noreferrer">Behance <ArrowUpRight size={13} /></a>
            <a href="https://www.instagram.com/hadygraphy/" target="_blank" rel="noreferrer">On Set <ArrowUpRight size={13} /></a>
            <a href="https://www.instagram.com/hadygphy/" target="_blank" rel="noreferrer">Live <ArrowUpRight size={13} /></a>
            <a href="https://www.instagram.com/dedography/" target="_blank" rel="noreferrer">Life <ArrowUpRight size={13} /></a>
          </div>
        </footer>
      </main>

      <AnimatePresence>
        {viewer && (
          <motion.div className="viewer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeViewer}>
            <motion.div className="viewer-panel" initial={{ opacity: 0, y: 20, scale: .99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .99 }} onClick={(event) => event.stopPropagation()}>
              <div className="viewer-topbar">
                <span>HADY OSAMA / {categoryLabel(viewerCategory)} / {String(viewerIndex + 1).padStart(2, "0")} — {String(viewerImages.length).padStart(2, "0")}</span>
                <button className="viewer-close" onClick={closeViewer} aria-label="Close sequence"><X size={20} /></button>
              </div>
              <div className="viewer-main">
                <div className="viewer-image">
                  {viewerImages[viewerIndex] && <img src={viewerImages[viewerIndex].src} alt={viewerImages[viewerIndex].alt || viewerTitle} />}
                  {viewerImages.length > 1 && (
                    <>
                      <button className="viewer-arrow viewer-prev" onClick={() => setViewerIndex((current) => (current - 1 + viewerImages.length) % viewerImages.length)} aria-label="Previous frame"><ArrowLeft size={19} /></button>
                      <button className="viewer-arrow viewer-next" onClick={() => setViewerIndex((current) => (current + 1) % viewerImages.length)} aria-label="Next frame"><ArrowRight size={19} /></button>
                    </>
                  )}
                </div>
                <aside className="viewer-info">
                  <span className="section-eyebrow">{viewerCategory} / {dateLabel(viewerDate)}</span>
                  <h2>{viewerTitle}</h2>
                  {viewerCaption && <p>{viewerCaption.slice(0, 260)}</p>}
                  <div className="viewer-info-rule" />
                  <span className="viewer-source">{viewer?.kind === "post" ? `@${viewer.item.handle}` : viewer?.item.account}</span>
                  {viewerSource && <a href={viewerSource} target="_blank" rel="noreferrer">OPEN SOURCE <ArrowUpRight size={14} /></a>}
                  <span className="viewer-frame-count">{String(viewerIndex + 1).padStart(2, "0")} / {String(viewerImages.length).padStart(2, "0")}</span>
                </aside>
              </div>
              {viewerImages.length > 1 && (
                <div className="viewer-filmstrip">
                  {viewerImages.map((media, index) => (
                    <button className={viewerIndex === index ? "filmstrip-thumb active" : "filmstrip-thumb"} key={media.src} onClick={() => setViewerIndex(index)} aria-label={`View frame ${index + 1}`}>
                      <img src={media.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

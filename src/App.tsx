import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

type Work = {
  title: string;
  category: "People" | "Live" | "BTS" | "Commercial";
  kind: string;
  href: string;
  tone: string;
  number: string;
};

const work: Work[] = [
  { title: "Marwan Pablo", category: "People", kind: "Artist portrait", href: "https://www.behance.net/gallery/248722801/Marwan-Pablo", tone: "ember", number: "01" },
  { title: "Karim Osama", category: "People", kind: "Portrait", href: "https://www.behance.net/gallery/248721715/Karim-Osama", tone: "blue", number: "02" },
  { title: "Everest & Essam Elhadary", category: "People", kind: "Portrait series", href: "https://www.behance.net/gallery/248720987/Everest-Essam-Elhadary", tone: "sand", number: "03" },
  { title: "IL Nilo", category: "Commercial", kind: "Selected project", href: "https://www.behance.net/gallery/242718659/IL-Nilo", tone: "olive", number: "04" },
  { title: "BTS Clip (Kol Sana)", category: "BTS", kind: "Behind the scenes", href: "https://www.behance.net/gallery/242421247/Bts-Clip-%28Kol-Sana%29", tone: "violet", number: "05" },
  { title: "Marathon The Trifactory", category: "Live", kind: "Event coverage", href: "https://www.behance.net/gallery/242316263/Marathon-The-Trifactory", tone: "cobalt", number: "06" },
  { title: "Party MR1", category: "Live", kind: "Live coverage", href: "https://www.behance.net/gallery/242313865/Party-Mr1", tone: "pink", number: "07" },
  { title: "International Show", category: "Live", kind: "Event coverage", href: "https://www.behance.net/gallery/242312907/International-Show", tone: "amber", number: "08" },
  { title: "Concert MR1", category: "Live", kind: "Live coverage", href: "https://www.behance.net/gallery/242312225/Concert-Mr1", tone: "night", number: "09" },
  { title: "Event Kokomo", category: "Live", kind: "Event coverage", href: "https://www.behance.net/gallery/241319737/Event-Kokomo", tone: "mint", number: "10" },
  { title: "EXEED", category: "Commercial", kind: "Commercial project", href: "https://www.behance.net/gallery/241319367/EXEED", tone: "silver", number: "11" },
  { title: "Coverage Hanimex", category: "Commercial", kind: "Brand coverage", href: "https://www.behance.net/gallery/241318905/Coverage-Hanimex", tone: "red", number: "12" },
];

const filters = ["All", "People", "Live", "BTS", "Commercial"] as const;

function ProjectArtwork({ workItem }: { workItem: Work }) {
  return (
    <div className={`project-art tone-${workItem.tone}`} aria-label={`Image placeholder for ${workItem.title}`}>
      <div className="art-grain" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-line" />
      <span className="art-index">{workItem.number} / 12</span>
      <span className="art-caption">PHOTO FRAME<br />TO BE ADDED</span>
      <span className="art-mark">H.</span>
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [selected, setSelected] = useState<Work | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleWork = useMemo(
    () => activeFilter === "All" ? work : work.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selected]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Hady Osama home">H<span>.</span>O</a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Selected work <span>01</span></a>
          <a href="#about" onClick={closeMenu}>About <span>02</span></a>
          <a href="#contact" onClick={closeMenu}>Contact <span>03</span></a>
        </nav>
        <a className="header-availability" href="https://taplink.cc/hadyosamaph" target="_blank" rel="noreferrer">
          <span className="availability-dot" /> Available for projects <ArrowUpRight size={14} />
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="top">
        <div className="hero-topline">
          <span>PHOTOGRAPHER / GIZA, EGYPT</span>
          <span className="hero-topline-right">FASHION · FOOD · PEOPLE · CULTURE</span>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              THE WORLD, IN HIS FRAME
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .08 }}>
              Hady<br /><span>Osama<span className="hero-period">.</span></span>
            </motion.h1>
            <motion.div className="hero-bottom-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2 }}>
              <p>Finding the feeling<br />inside the frame.</p>
              <a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDownRight size={25} /></a>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: .18 }}>
            <div className="hero-visual-frame">
              <div className="hero-sun" />
              <div className="hero-arc arc-a" />
              <div className="hero-arc arc-b" />
              <div className="hero-silhouette" />
              <div className="hero-visual-grain" />
              <div className="hero-visual-label"><span>FRAME 001</span><span>LIGHT / MOMENT / MEMORY</span></div>
              <div className="hero-stamp">HADY<br />OSAMA</div>
            </div>
            <div className="hero-visual-foot"><span>01 — A STUDY OF LIGHT</span><span>CAIRO / EGYPT</span></div>
          </motion.div>
        </div>
        <div className="hero-footer">
          <span>PHOTOGRAPHY THAT FEELS LIKE BEING THERE</span>
          <span className="scroll-cue">SCROLL TO EXPLORE <ArrowDownRight size={15} /></span>
        </div>
      </section>

      <section className="intro-strip">
        <p>Not just what happened.<br /><em>How it felt.</em></p>
        <div className="intro-meta">
          <span>01 / THE APPROACH</span>
          <p>Authentic moments, powerful light and considered compositions — across fashion, food, behind-the-scenes, events and weddings.</p>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">A SELECTION OF RECENT WORK</span>
            <h2>Selected<br /><em>frames.</em></h2>
          </div>
          <p className="section-aside">A collection of people, places and moments — seen through Hady's lens.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          <span className="filter-label">FILTER BY</span>
          {filters.map((filter) => (
            <button key={filter} className={activeFilter === filter ? "filter-chip active" : "filter-chip"} onClick={() => setActiveFilter(filter)}>
              {filter}
            </button>
          ))}
          <span className="work-count">{String(visibleWork.length).padStart(2, "0")} PROJECTS</span>
        </div>
        <motion.div layout className="work-grid">
          <AnimatePresence mode="popLayout">
            {visibleWork.map((item, index) => (
              <motion.button
                layout
                key={item.title}
                className={`work-card work-card-${index % 3}`}
                onClick={() => setSelected(item)}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: .35 }}
              >
                <ProjectArtwork workItem={item} />
                <span className="work-card-meta"><span>{item.category.toUpperCase()}</span><span>{item.number}</span></span>
                <span className="work-card-title">{item.title}<ArrowUpRight size={17} /></span>
                <span className="work-card-kind">{item.kind}</span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <div className="behance-row">
          <span>MORE FROM THE ARCHIVE</span>
          <a href="https://www.behance.net/hadyosama2" target="_blank" rel="noreferrer">Explore on Behance <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-topline"><span>02 / ABOUT</span><span>THE PERSON BEHIND THE CAMERA</span></div>
        <div className="about-content">
          <p className="about-quote">“A photograph should make you <em>feel</em> something before you understand why.”</p>
          <div className="about-description">
            <span className="eyebrow">HADY OSAMA — PHOTOGRAPHER</span>
            <p>Based in Giza, Egypt, Hady works across fashion, food, behind-the-scenes, events and wedding photography. His approach is rooted in authentic moments, expressive lighting and compositions that tell a story.</p>
            <a href="https://www.behance.net/hadyosama2" target="_blank" rel="noreferrer" className="text-link">Discover the full portfolio <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="about-bottom">
          <span>GIZA, EGYPT</span>
          <span>FASHION / FOOD / BTS / EVENTS / WEDDINGS</span>
          <span>H.O — 2026</span>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-orbit" />
        <span className="eyebrow">03 / LET'S MAKE SOMETHING</span>
        <h2>Have a story<br />worth <em>framing?</em></h2>
        <a className="contact-cta" href="https://taplink.cc/hadyosamaph" target="_blank" rel="noreferrer">
          Start a conversation <ArrowUpRight size={20} />
        </a>
        <div className="contact-bottom"><span>AVAILABLE FOR FREELANCE & FULL-TIME</span><span>GIZA / CAIRO / EVERYWHERE</span></div>
      </section>

      <footer className="site-footer">
        <a className="footer-logo" href="#top">H<span>.</span>O</a>
        <span>© 2026 HADY OSAMA. ALL RIGHTS RESERVED.</span>
        <div className="footer-links">
          <a href="https://www.behance.net/hadyosama2" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={13} /></a>
          <a href="https://taplink.cc/hadyosamaph" target="_blank" rel="noreferrer">Contact <ArrowUpRight size={13} /></a>
        </div>
      </footer>

      <AnimatePresence>
        {selected && (
          <motion.div className="project-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div className="project-modal" initial={{ opacity: 0, y: 28, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }} onClick={(event) => event.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project"><X size={21} /></button>
              <ProjectArtwork workItem={selected} />
              <div className="modal-copy">
                <span className="eyebrow">{selected.category.toUpperCase()} / {selected.number}</span>
                <h3>{selected.title}</h3>
                <p>The selected project gallery will be populated with Hady's approved photographs before launch.</p>
                <a href={selected.href} target="_blank" rel="noreferrer" className="text-link">View project on Behance <ArrowUpRight size={16} /></a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default App;

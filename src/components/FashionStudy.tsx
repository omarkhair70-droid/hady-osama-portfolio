import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";

type FashionFrame = {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
};

type FashionStory = {
  id: string;
  title: string;
  category: string;
  media: FashionFrame[];
  sourceUrls?: string[];
};

type FashionStudyProps = {
  stories: FashionStory[];
  onClose: () => void;
};

export default function FashionStudy({ stories, onClose }: FashionStudyProps) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [view, setView] = useState<"sequence" | "contact">("sequence");
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const activeStory = stories[storyIndex] ?? stories[0];
  const frames = activeStory?.media ?? [];
  const onCloseRef = useRef(onClose);
  const viewRef = useRef(view);
  const frameCountRef = useRef(frames.length);

  onCloseRef.current = onClose;
  viewRef.current = view;
  frameCountRef.current = frames.length;

  useEffect(() => {
    setFrameIndex(0);
  }, [storyIndex]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const focusable = () => Array.from(
      panelRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      ) ?? [],
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
      }

      if (viewRef.current === "sequence" && frameCountRef.current > 1 && event.key === "ArrowRight") {
        event.preventDefault();
        setFrameIndex((current) => (current + 1) % frameCountRef.current);
      }

      if (viewRef.current === "sequence" && frameCountRef.current > 1 && event.key === "ArrowLeft") {
        event.preventDefault();
        setFrameIndex((current) => (current - 1 + frameCountRef.current) % frameCountRef.current);
      }

      if (event.key === "Tab") {
        const nodes = focusable();
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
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
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);

  if (!activeStory) return null;

  const selectStory = (index: number) => {
    setStoryIndex(index);
    setFrameIndex(0);
    setView("sequence");
  };

  const selectFrame = (index: number) => {
    setFrameIndex((index + frames.length) % frames.length);
    setView("sequence");
  };

  const previousFrame = () => selectFrame(frameIndex - 1);
  const nextFrame = () => selectFrame(frameIndex + 1);

  return (
    <motion.div
      className="fashion-study-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        ref={panelRef}
        className="fashion-study-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="fashion-study-title"
        tabIndex={-1}
        initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: reducedMotion ? 0 : 0.24 }}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="fashion-study-topbar">
          <div className="fashion-study-brand">
            <span>HADY OSAMA</span>
            <i />
            <span>IMAGE STUDY / 05</span>
          </div>
          <span className="fashion-study-counter">
            SET {String(storyIndex + 1).padStart(2, "0")} / {String(stories.length).padStart(2, "0")}
          </span>
          <button ref={closeRef} className="fashion-study-close" onClick={onClose} aria-label="Close fashion study">
            <X size={19} />
          </button>
        </header>

        <div className="fashion-study-body">
          <aside className="fashion-study-index">
            <span className="fashion-study-eyebrow">DISCIPLINE / 05</span>
            <h1 id="fashion-study-title">Fashion<br /><em>in motion.</em></h1>
            <p className="fashion-study-intro">
              A closer look at the fashion frames. Move through each photo story, then change the view to see the full sequence.
            </p>

            <div className="fashion-study-story-nav" aria-label="Fashion photo stories">
              {stories.map((story, index) => (
                <button
                  key={story.id}
                  className={storyIndex === index ? "active" : ""}
                  onClick={() => selectStory(index)}
                  aria-pressed={storyIndex === index}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <b>{story.title}</b>
                  <small>{story.media.length} FRAMES</small>
                </button>
              ))}
            </div>

            <div className="fashion-study-index-foot">
              <span>ORIGINAL PHOTOGRAPHY</span>
              <span>{frames.length} FRAMES / {activeStory.sourceUrls?.length ?? 0} SOURCES</span>
            </div>
          </aside>

          <section className="fashion-study-stage" aria-label="Fashion image sequence">
            {view === "sequence" ? (
              <>
                <div className="fashion-study-image-stage">
                  <AnimatePresence mode="wait" initial={false}>
                    {frames[frameIndex] && (
                      <motion.img
                        key={activeStory.id + frames[frameIndex].src}
                        src={frames[frameIndex].src}
                        alt={frames[frameIndex].alt || activeStory.title + ", frame " + (frameIndex + 1)}
                        loading="eager"
                        decoding="async"
                        initial={reducedMotion ? false : { opacity: 0, scale: 1.012 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0 : 0.28 }}
                      />
                    )}
                  </AnimatePresence>
                  <span className="fashion-study-image-label">HADY OSAMA / FASHION</span>
                  {frames.length > 1 && (
                    <>
                      <button className="fashion-study-arrow fashion-study-prev" onClick={previousFrame} aria-label="Previous frame">
                        <ArrowLeft size={18} />
                      </button>
                      <button className="fashion-study-arrow fashion-study-next" onClick={nextFrame} aria-label="Next frame">
                        <ArrowRight size={18} />
                      </button>
                    </>
                  )}
                  <span className="fashion-study-image-count">
                    {String(frameIndex + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="fashion-study-controls">
                  <button className="fashion-study-view-toggle" onClick={() => setView("contact")}>
                    CHANGE VIEW <ArrowUpRight size={13} />
                  </button>
                  <span>{activeStory.title}</span>
                  <span>USE ← → TO EXPLORE</span>
                </div>

                {frames.length > 1 && (
                  <div className="fashion-study-filmstrip" aria-label="Choose a frame">
                    {frames.map((frame, index) => (
                      <button
                        key={frame.src}
                        className={frameIndex === index ? "active" : ""}
                        onClick={() => selectFrame(index)}
                        aria-label={"View frame " + (index + 1)}
                        aria-pressed={frameIndex === index}
                      >
                        <img src={frame.src} alt="" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="fashion-study-contact-sheet">
                <div className="fashion-study-contact-heading">
                  <div>
                    <span className="fashion-study-eyebrow">CONTACT SHEET / {String(frames.length).padStart(2, "0")} FRAMES</span>
                    <h2>{activeStory.title}</h2>
                  </div>
                  <button className="fashion-study-view-toggle" onClick={() => setView("sequence")}>
                    BACK TO SEQUENCE <ArrowUpRight size={13} />
                  </button>
                </div>
                <div className="fashion-study-contact-grid">
                  {frames.map((frame, index) => (
                    <button key={frame.src} onClick={() => selectFrame(index)} aria-label={"Open frame " + (index + 1)}>
                      <img src={frame.src} alt={frame.alt || activeStory.title + ", frame " + (index + 1)} loading="lazy" />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>

        <footer className="fashion-study-footer">
          <span>FASHION / SELECTED PHOTO STORIES</span>
          <div>
            {(activeStory.sourceUrls ?? []).map((url, index) => (
              <a key={url} href={url} target="_blank" rel="noreferrer">
                SOURCE {String(index + 1).padStart(2, "0")} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </footer>
      </motion.section>
    </motion.div>
  );
}

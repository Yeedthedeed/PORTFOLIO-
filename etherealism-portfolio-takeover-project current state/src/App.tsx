import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { MouseProvider } from "./hooks/useMouse";
import { useLenis } from "./hooks/useLenis";
import { useSoundEvents } from "./hooks/useSoundEvents";
import { useDeviceLayout } from "./hooks/useDeviceLayout";

import Background from "./components/Background";
import ChapterGeometry from "./components/ChapterGeometry";
import { runSurfaceTransition, releaseSurfaceTransition } from "./utils/transition";
import { dur, ease, prefersReducedMotion } from "./motion";
import Loader from "./components/Loader";
import Nav from "./components/Nav";
import Portrait from "./components/Portrait";
import HeroText from "./components/HeroText";
import MetaCard from "./components/MetaCard";
import Marquee from "./components/Marquee";
import ScrollSphere from "./components/ScrollSphere";
import FilmSphere from "./components/FilmSphere";
import FeaturedProject from "./components/FeaturedProject";
import ArchiveLinks from "./components/ArchiveLinks";
import About from "./components/About";
import Footer from "./components/Footer";
import ChapterRail from "./components/ChapterRail";
import PhotographyGallery from "./components/PhotographyGallery";
import FilmographyGallery from "./components/FilmographyGallery";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showPhotography, setShowPhotography] = useState(false);
  const [showFilmography, setShowFilmography] = useState(false);
  useEffect(() => () => releaseSurfaceTransition(), []);

  /* ESCAPE SAFETY NET
     Each overlay owns its own Escape handling (and its inner viewers keep
     priority). This listener only guarantees that an archive opened during a
     surface dissolve — before its own listener has mounted — can still be
     dismissed with a single Escape. It never closes a nested viewer. */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      /* Nested viewers keep precedence: Escape closes the image first. */
      if (document.querySelector(".ps-viewer, .film-detail, .stills-showcase")) return;
      /* Check state as well as DOM: an overlay may not have committed yet when
         the visitor hits Escape immediately after opening it. */
      /* Route through the coordinator so any queued open request is
         invalidated; a raw setState would be overwritten by it. */
      if (photoIntent.current || showPhotography || document.querySelector(".archive")) {
        closePhotography();
        return;
      }
      if (filmIntent.current || showFilmography || document.querySelector(".film-archive")) {
        closeFilmography();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showPhotography, showFilmography]);
  useLenis();
  useSoundEvents();
  useDeviceLayout();

  /* Synchronous intent. A view transition can delay the commit, so Escape must
     be able to cancel an overlay that is asked for and dismissed immediately. */
  const photoIntent = useRef(false);
  const filmIntent = useRef(false);

  /* A surface change is atomic: opening one archive always closes the other,
     so rapid input can never leave two overlays mounted. */
  const openPhotography = () => {
    photoIntent.current = true;
    filmIntent.current = false;
    runSurfaceTransition(() => {
      setShowFilmography(false);
      setShowPhotography(true);
    });
  };
  const openFilmography = () => {
    filmIntent.current = true;
    photoIntent.current = false;
    runSurfaceTransition(() => {
      setShowPhotography(false);
      setShowFilmography(true);
    });
  };
  const closePhotography = () => {
    photoIntent.current = false;
    runSurfaceTransition(() => setShowPhotography(false));
  };
  const closeFilmography = () => {
    filmIntent.current = false;
    runSurfaceTransition(() => setShowFilmography(false));
  };

  return (
    <MouseProvider>
      <div
        className="relative min-h-screen"
        style={{ background: "var(--bg)", color: "var(--ink)" }}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div className="scroll-progress" aria-hidden />

        <Background />
        {/* Grain, scanlines and vignette were previously global overlays at
            z-84–90, above the photography. They now live inside the background
            so masters are never textured or dimmed. */}

        <AnimatePresence mode="wait">
          {loading && <Loader key="loader" onDone={() => setLoading(false)} />}
        </AnimatePresence>

        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion() ? 0.001 : dur.chapter, ease: ease.out }}
          >
            <Nav />
            <main id="main">
              <section
                id="work"
                aria-label="Salim Bakhouch — Cinematographer and Director of Photography"
                className="relative z-10 flex h-[100svh] w-full items-end justify-center overflow-hidden"
              >
                <ChapterGeometry preset="hero" />
                <MetaCard />
                <HeroText />
                <Portrait />
              </section>

              <Marquee />
              <ScrollSphere
                onOpenArchive={openPhotography}
                paused={showPhotography || showFilmography}
              />
              <FilmSphere
                onOpenGallery={openFilmography}
                overlayOpen={showPhotography || showFilmography}
              />
              <FeaturedProject />
              <ArchiveLinks
                onPhotographyOpen={openPhotography}
                onFilmographyOpen={openFilmography}
              />
              <About />
              <Footer />
            </main>
            <ChapterRail />
          </motion.div>
        )}


        <AnimatePresence>
          {showPhotography && (
            <PhotographyGallery
              key="photography"
              onClose={closePhotography}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showFilmography && (
            <FilmographyGallery
              key="filmography"
              onClose={closeFilmography}
            />
          )}
        </AnimatePresence>
      </div>
    </MouseProvider>
  );
}

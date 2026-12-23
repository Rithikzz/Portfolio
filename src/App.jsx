import { useCallback, useEffect, useState } from "react";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import AboutStory from "./components/AboutStory";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Reports from "./components/Reports";
import Contact from "./components/Contact";
import ScrollEffects from "./components/ScrollEffects";
import { sectionIds } from "./data/portfolio";
import useReducedMotion from "./hooks/useReducedMotion";
import useReveal from "./hooks/useReveal";
import useScrollSpy from "./hooks/useScrollSpy";
import useSmoothScroll from "./hooks/useSmoothScroll";
import { scrollToElement, scrollToY } from "./lib/scroll";
import { playChime, playTick } from "./lib/sound";

function initialIntroDone() {
  if (typeof window === "undefined") return true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reduced || window.location.hash.length > 1;
}

export default function App() {
  const reduced = useReducedMotion();
  const [introDone, setIntroDone] = useState(initialIntroDone);
  const [soundOn, setSoundOn] = useState(false);
  const active = useScrollSpy(sectionIds);
  useReveal();
  useSmoothScroll();

  // Deep links (e.g. /#projects) arrive before the app has rendered; align to
  // the target once the layout and pinned-section spacers have been measured.
  useEffect(() => {
    if (!introDone) return undefined;
    const raw = window.location.hash.slice(1);
    if (!raw) return undefined;
    let id = raw;
    try {
      id = decodeURIComponent(raw);
    } catch {
      /* keep the raw value */
    }
    if (!document.getElementById(id)) return undefined;
    let jumpedTo = 0;
    const align = () => {
      const el = document.getElementById(id);
      if (!el) return;
      if (id === "home") {
        scrollToY(0, { immediate: true });
        jumpedTo = 0;
      } else {
        scrollToElement(el, { immediate: true });
        jumpedTo = Math.round(window.scrollY);
      }
    };
    let raf1 = 0;
    let raf2 = 0;
    let timer = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        align();
        // Fonts and ScrollTrigger refresh can shift the target slightly.
        timer = window.setTimeout(() => {
          if (Math.abs(window.scrollY - jumpedTo) <= 4) align();
        }, 420);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, [introDone]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    root.classList.toggle("reduced-motion", reduced);
    if (reduced) setIntroDone(true);
  }, [reduced]);

  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next) playChime();
      return next;
    });
  }, []);

  useEffect(() => {
    if (!soundOn) return undefined;
    const onClick = (event) => {
      const target = event.target instanceof Element ? event.target.closest("a, button") : null;
      if (!target || target.classList.contains("sound-toggle")) return;
      playTick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [soundOn]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {!introDone && <Intro onDone={handleIntroDone} />}
      <Nav active={active} soundOn={soundOn} onToggleSound={handleToggleSound} />
      <main id="main">
        <Hero ready={introDone} />
        <Projects />
        <AboutStory />
        <Services />
        <Experience />
        <Reports />
        <Contact />
        <ScrollEffects />
      </main>
      <div className="grain" aria-hidden="true" />
    </>
  );
}

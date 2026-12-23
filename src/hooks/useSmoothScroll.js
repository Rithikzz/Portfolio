import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { registerLenis, scrollToElement, scrollToY } from "../lib/scroll";

/**
 * Inertia smooth scrolling for wheel / trackpad, driven by the GSAP ticker so
 * ScrollTrigger and the scrub animations advance on the same frame as the
 * smoothed scroll position.
 *
 * - Disabled for reduced motion (native scrolling takes over).
 * - Touch input keeps native momentum (syncTouch is off).
 * - Automatically pauses while an intro, the mobile menu or a modal case
 *   dialog holds the body lock, so the page never scrolls underneath them.
 * - Same-page anchor links are routed through Lenis so nav jumps glide too.
 */
export default function useSmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis = null;
    let raf = null;
    let stopped = false;

    const onTrigger = () => ScrollTrigger.update();
    const isLocked = () =>
      document.body.classList.contains("is-locked") ||
      Boolean(document.querySelector("dialog[open]"));

    const stopIfLocked = () => {
      if (!lenis) return;
      const locked = isLocked();
      if (locked && !stopped) {
        stopped = true;
        lenis.stop();
      } else if (!locked && stopped) {
        stopped = false;
        lenis.start();
        // The lock briefly hid the page overflow; re-measure so the scroll
        // limit and pinned triggers reflect the unlocked layout again.
        lenis.resize();
        ScrollTrigger.refresh();
      }
    };

    const onAnchorClick = (event) => {
      if (event.defaultPrevented) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      let id = href.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* keep raw id */
      }
      const target = document.getElementById(id);
      if (!target || !lenis) return;
      event.preventDefault();

      const go = () => {
        if (!lenis) return;
        // A menu/intro may have just released the body lock; restart Lenis
        // before scrolling, otherwise the next ticker frame resets the
        // in-flight animation, and re-measure so a stale limit cannot clamp
        // the destination.
        if (stopped && !isLocked()) {
          stopped = false;
          lenis.start();
        }
        lenis.resize();
        if (id === "home" || id === "main") {
          scrollToY(0, { duration: 1.15, force: true, lock: true });
        } else {
          scrollToElement(target, { duration: 1.25, force: true, lock: true });
        }
        if (anchor.classList.contains("skip")) {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      };

      try {
        window.history.pushState(null, "", href);
      } catch {
        /* history may be unavailable (file://) */
      }

      // Menu links close the overlay on click; wait for the body lock to lift
      // before measuring and gliding, otherwise the hidden-overflow layout
      // clamps the target to the current position.
      if (isLocked()) {
        let tries = 0;
        const wait = () => {
          if (!lenis) return;
          if (!isLocked() || tries++ > 180) {
            go();
          } else {
            window.requestAnimationFrame(wait);
          }
        };
        window.requestAnimationFrame(wait);
      } else {
        go();
      }
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.95,
        autoRaf: false,
        anchors: false,
      });
      registerLenis(lenis);
      stopped = false;
      lenis.on("scroll", onTrigger);
      raf = (time) => {
        stopIfLocked();
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", onAnchorClick);
      ScrollTrigger.refresh();
    };

    const stop = () => {
      if (!lenis) return;
      document.removeEventListener("click", onAnchorClick);
      if (raf) gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", onTrigger);
      lenis.destroy();
      registerLenis(null);
      lenis = null;
      raf = null;
      stopped = false;
    };

    const sync = () => (mq.matches ? stop() : start());
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, []);
}

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const q = (selector, root = document) => root.querySelector(selector);
const qa = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const vh = () => window.innerHeight;

/**
 * Scroll-driven motion shared across sections. Everything here is scrubbed by
 * scroll position and only registered when the visitor allows motion, so the
 * reduced-motion and no-JS experiences stay completely still.
 */
export default function ScrollEffects() {
  useEffect(() => {
    let alive = true;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      /* ---------- Hero: layered exit parallax ---------- */
      const hero = q(".hero");
      if (hero) {
        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        const copy = q(".hero-copy", hero);
        const tools = q(".hero-tools", hero);
        const glow = q(".hero-glow", hero);
        const arcs = q(".hero-arcs", hero);
        const topLine = q(".hero-top", hero);
        const statement = q(".hero-statement", hero);
        const actions = q(".hero-actions", hero);
        const foot = q(".hero-foot", hero);

        if (copy) {
          tl.fromTo(
            copy,
            { y: 0, opacity: 1 },
            { y: () => vh() * 0.22, opacity: 0.04 },
            0
          );
        }
        if (tools) {
          tl.fromTo(
            tools,
            { y: 0, opacity: 1 },
            { y: () => vh() * 0.11, opacity: 0.32 },
            0
          );
        }
        if (glow) {
          // CSS centres the glow with translate(-50%, -50%); keep that offset
          // explicit so GSAP doesn't drop it when it takes over the transform.
          tl.fromTo(
            glow,
            { xPercent: -50, yPercent: -50, scale: 1 },
            { xPercent: -50, yPercent: -36, scale: 1.24 },
            0
          );
        }
        if (arcs) {
          tl.fromTo(arcs, { y: 0 }, { y: () => -vh() * 0.18 }, 0);
        }
        if (topLine) {
          tl.fromTo(topLine, { y: 0, opacity: 1 }, { y: () => -vh() * 0.05, opacity: 0.15 }, 0);
        }
        if (statement) {
          tl.fromTo(
            statement,
            { y: 0, opacity: 1 },
            { y: () => vh() * 0.13, opacity: 0.08 },
            0
          );
        }
        if (actions) {
          tl.fromTo(
            actions,
            { y: 0, opacity: 1 },
            { y: () => vh() * 0.09, opacity: 0.08 },
            0
          );
        }
        if (foot) {
          tl.fromTo(
            foot,
            { y: 0, opacity: 1 },
            { y: () => vh() * 0.04, opacity: 0.2 },
            0
          );
        }
      }

      /* ---------- Projects: 3D deck rises and flattens into view ---------- */
      const projects = q(".projects-section");
      if (projects) {
        const deck = q(".proj-deck", projects);
        if (deck) {
          gsap.fromTo(
            deck,
            {
              y: () => Math.min(210, vh() * 0.21),
              scale: 0.86,
              rotationX: 16,
              opacity: 0.2,
              transformPerspective: 1400,
              transformOrigin: "50% 72%",
            },
            {
              y: 0,
              scale: 1,
              rotationX: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: projects,
                start: "top 84%",
                end: "top 12%",
                scrub: 0.8,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      }

      /* ---------- About: background orbs drift across the whole story ---------- */
      const about = q("#about");
      if (about) {
        qa(".story-orb", about).forEach((orb, index) => {
          gsap.fromTo(
            orb,
            { xPercent: 0, yPercent: 0 },
            {
              xPercent: index === 0 ? -24 : 28,
              yPercent: index === 0 ? 18 : -16,
              ease: "none",
              scrollTrigger: {
                trigger: about,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }

      /* ---------- Services: copy and demo frame slide at different depths ---------- */
      qa(".service-row").forEach((row) => {
        const demo = q(".demo", row);
        const title = q(".service-title", row);
        if (demo) {
          gsap.fromTo(
            demo,
            { y: () => Math.min(90, vh() * 0.095) },
            {
              y: () => -Math.min(60, vh() * 0.065),
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }
        if (title) {
          gsap.fromTo(
            title,
            { y: 26 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      /* ---------- Experience: the ivory sheet rises, settles and flattens ---------- */
      const experience = q(".experience-section");
      const sheet = q(".xp-sheet", experience || document);
      if (experience && sheet) {
        gsap.fromTo(
          sheet,
          {
            y: () => Math.min(150, vh() * 0.15),
            scale: 0.93,
            transformOrigin: "50% 0%",
          },
          {
            y: 0,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: experience,
              start: "top 94%",
              end: "top 22%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      /* ---------- Reports: index numerals float against the rows ---------- */
      qa(".report-row").forEach((row) => {
        const index = q(".report-index", row);
        if (!index) return;
        gsap.fromTo(
          index,
          { y: 18 },
          {
            y: -18,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      /* ---------- Contact: wordmark and glow drift as the section passes ---------- */
      const contact = q(".contact-section");
      if (contact) {
        const talk = q(".talk", contact);
        if (talk) {
          gsap.fromTo(
            talk,
            { y: 34 },
            {
              y: -24,
              ease: "none",
              scrollTrigger: {
                trigger: contact,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            }
          );
        }
        qa(".contact-glow", contact).forEach((glow, index) => {
          gsap.fromTo(
            glow,
            { yPercent: 0 },
            {
              yPercent: index === 0 ? -18 : 14,
              ease: "none",
              scrollTrigger: {
                trigger: contact,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      }
    });

    // Layout settles after fonts + pinned-section measurement.
    const refresh = window.requestAnimationFrame(() => {
      if (alive) ScrollTrigger.refresh();
    });
    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled && alive) ScrollTrigger.refresh();
      });
    }

    return () => {
      alive = false;
      cancelled = true;
      window.cancelAnimationFrame(refresh);
      mm.revert();
    };
  }, []);

  return null;
}

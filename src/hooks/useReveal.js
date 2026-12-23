import { useEffect } from "react";

/**
 * Reveals every `[data-reveal]` element once it scrolls into view.
 * The hidden starting state only applies when JS is available (`html.js`).
 */
export default function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length) return undefined;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      // Anything already above the fold on load appears immediately.
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add("is-in");
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, []);
}

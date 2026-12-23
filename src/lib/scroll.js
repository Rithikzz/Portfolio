/**
 * Shared scroll helpers.
 *
 * When Lenis is active (smooth scrolling, motion allowed) these route through
 * the Lenis instance so programmatic scrolls share its easing and stay in sync
 * with ScrollTrigger. Otherwise they fall back to native scrolling.
 */

let lenis = null;

export function registerLenis(instance) {
  lenis = instance || null;
}

export function getLenis() {
  return lenis;
}

export function scrollToY(
  top,
  { immediate = false, duration = 1.15, force = true, lock = true } = {}
) {
  const y = Math.max(0, Math.round(top));
  if (lenis) {
    lenis.scrollTo(y, { immediate, duration, force, lock });
    return;
  }
  window.scrollTo({ top: y, behavior: immediate ? "instant" : "smooth" });
}

/** Scroll position that mirrors native anchor alignment for an element. */
export function targetTopFor(el) {
  if (!el) return 0;
  const root = document.documentElement;
  const padTop = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
  const marginTop = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  return el.getBoundingClientRect().top + window.scrollY - (padTop + marginTop);
}

export function scrollToElement(el, opts = {}) {
  if (!el) return;
  scrollToY(targetTopFor(el), opts);
}

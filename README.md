# Rithik S — Portfolio

Cinematic single-page portfolio for **Rithik S** — AI & Data Science student, full-stack developer and creative technologist from Ooty, Tamil Nadu.

Live: [rithiks.tech](https://rithiks.tech)

---

## Design direction

Near-black green canvas, off-white type, a single lime accent and one contrasting ivory Experience section. Bold geometric sans headlines with small handwritten script labels, hairline rules, generous spacing and film grain.

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `--bg` | `#070A08` |
| Raised surfaces | `--bg-2` / `--bg-3` | `#0B110D` / `#111913` |
| Accent | `--lime` | `#B7F34A` |
| Primary text | `--text` | `#F3F3EC` |
| Secondary text | `--text-dim` | `#939C91` |
| Hairlines | `--line` | `rgba(243, 243, 236, 0.12)` |
| Ivory section | `--ivory` | `#F0EFE6` |
| Ink on ivory | `--ink` | `#141813` |

- **Type** (all self-hosted via Fontsource, no runtime Google Fonts request): Poppins 700/800 for display headlines, Mrs Saint Delafield for the lime script labels, Manrope Variable for body copy, Space Grotesk Variable for sub-headings, IBM Plex Mono 500 for metadata.
- **Motion**: Lenis inertia smooth scrolling wired to the GSAP ticker, GSAP ScrollTrigger for the pinned About story and scroll-scrubbed parallax (layered hero exit, 3D project deck entering, drifting story orbs, service frame depth, rising ivory Experience sheet, floating report indices, contact glow drift), Three.js for the glossy hero “o” (lazy-loaded, with a plain-text fallback), Canvas 2D for the particle portrait and the dot-matrix “LET’S TALK” finale. Touch keeps native momentum, overlays pause smooth scrolling, and all animation loops pause off-screen or when the tab is hidden.

## Page flow

0. **Intro** — a lime signature draws itself in about two seconds, then lifts away. Click anywhere, press Esc/Enter/Space, or use **Skip intro** to jump straight in. Skipped entirely for reduced-motion users and deep links.
1. **Hero** — oversized `P[o]rtfolio` wordmark with a glossy 3D lime-rimmed “o”, role rotator, signature, statement, **View projects** and **Download CV** buttons, floating real-tool icons (React, Python, PyTorch, OpenCV, MongoDB, Next.js, Docker, AWS), pointer parallax and a social/scroll footer strip.
2. **Projects** — eight verified projects in a draggable, curved 3D coverflow carousel with arrows, index ticks, keyboard controls and a counter. The active card (or Enter on the carousel) opens a full-screen native `<dialog>` case study with screenshot gallery, description, highlights, stack and real repository / live-demo links where they exist.
3. **About** — one continuous story with five chapters (About, Skills, Education, Certificates, Achievements). On desktop the stage pins and scrolls horizontally on a lime path with a progress bar and chapter jump buttons; the About chapter carries a cursor-reactive particle portrait rendered from Rithik’s photo. On smaller screens and with reduced motion it becomes a vertical story with a sticky chapter strip.
4. **Services** — two offerings (custom business websites and custom AI models & vision tools), each paired with a browser-framed demo built from real project screenshots. The demos include small interactive samples labelled as sample data: a status-cycling lead pipeline and a simulated vision scan.
5. **Experience** — an ivory sheet sliding up over the dark page with rounded top corners, an expandable three-item timeline (dot.dev Club, Elevance Skills internship, independent projects) and a LinkedIn link.
6. **Reports** — a clean dark list of three self-authored research / course reports with year, kind, field, topics, authors and PDF links. No peer-review claim is made.
7. **Contact** — dot-matrix “LET’S TALK” heading with a lime square period that ripples under the pointer, large email address with copy-to-clipboard button, availability pill, social / quick-link / back-to-top bar, Formspree contact form with inline validation, and the footer.

Navigation folds Skills, Education, Certificates and Achievements under “About” (they live inside the About story). An optional interface-sound toggle sits in the nav and defaults to **off** (Web Audio, no audio files).

## Accessibility & resilience

- Semantic landmarks, a skip link, labelled controls, `aria-live` status regions and visible focus rings.
- Mobile menu: scroll lock, focus trap, Escape to close, focus returned to the menu button, and auto-close when resizing to desktop.
- Project case dialog: native `<dialog>` with focus moved into the case, Escape / backdrop / button close, arrow-key case switching, and focus returned to the triggering card. The native `close` event never drives parent state, so StrictMode remounts and programmatic closes cannot dismiss a freshly opened case.
- Carousel: draggable with pointer events (capture starts only after a 6px move so plain clicks pass through), ArrowLeft/ArrowRight/Home/End on the region, Enter to open the active case, and flanking-deck clicks as a fallback for browsers that skip hit-testing rotated 3D siblings. On phones the deck tightens into swipeable cards.
- `prefers-reduced-motion`: intro skipped, reveals shown in place, smooth scrolling (Lenis) and all scroll-scrubbed effects off, hero parallax/role rotation off, 3D “o” renders one static frame, About story stacks vertically, portrait and dot-matrix heading render statically.
- WebGL failure or missing support falls back to a plain text “o”; canvas failures fall back to static images; clipboard failure falls back to selecting the email.
- Deep links such as `/#projects` skip the intro and align to the target once layout and ScrollTrigger spacers are measured.

## Tech

- React 18 + Vite 5
- GSAP 3 (ScrollTrigger) — pinned horizontal About story and section scroll effects
- Lenis — inertia smooth scrolling synced to the GSAP ticker (wheel/trackpad only; off for reduced motion)
- Three.js — glossy hero “o” (lazy-loaded chunk)
- Canvas 2D — particle portrait, dot-matrix heading
- lucide-react icons
- Bespoke CSS design system split by section in `src/styles/` (PostCSS + Autoprefixer only)
- Fontsource fonts (Poppins, Mrs Saint Delafield, Manrope Variable, Space Grotesk Variable, IBM Plex Mono)

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the production build
npx eslint src    # lint
```

## Project map

```text
index.html                     Meta, Open Graph/Twitter, JSON-LD Person, head preload
src/main.jsx                   React entry
src/App.jsx                    Composition, intro/sound/reduced-motion state, deep-link alignment
src/data/portfolio.js          Single source of truth for all content
src/data/signature.js          Signature SVG path generated from Mrs Saint Delafield
src/lib/sound.js               Optional Web Audio chime/tick (off by default)
src/lib/scroll.js              Shared scroll helpers routed through Lenis
src/hooks/
  useReducedMotion.js          matchMedia("prefers-reduced-motion")
  useReveal.js                 IntersectionObserver [data-reveal] helper
  useScrollSpy.js              Active section tracking
  useSmoothScroll.js           Lenis smooth wheel scrolling + anchor handling
src/components/
  Intro.jsx                    Signature draw intro with skip
  Nav.jsx                      Header, scroll progress, sound toggle, mobile menu
  Hero.jsx                     Wordmark, role rotator, tools, parallax
  GlossyO.jsx                  Lazy Three.js glossy “o” with WebGL fallback
  Projects.jsx                 3D coverflow carousel (drag, arrows, keys, ticks)
  ProjectCase.jsx              Native dialog case study
  AboutStory.jsx               Pinned horizontal / stacked vertical story
  ParticlePortrait.jsx         Canvas 2D particle portrait
  Services.jsx                 Two service rows
  ServiceDemo.jsx              Browser-framed demo + interactive sample widgets
  Experience.jsx               Ivory accordion timeline
  Reports.jsx                  Report list with PDF links
  Contact.jsx                  Contact finale, copy, socials, Formspree form, footer
  DottedTalk.jsx               Canvas dot-matrix “LET’S TALK” heading
  ScrollEffects.jsx            Scroll-scrubbed parallax timelines across sections
  Icon.jsx / Magnetic.jsx      Shared icon map and magnetic wrapper
src/styles/                    base + one stylesheet per section
public/
  projects/*.webp              Screenshots captured from the real projects
  research/*.pdf               Authored reports
  Rithik_Resume.pdf            Downloaded by “Download CV”
  rithik-head.webp             Source cut-out for the particle portrait
  rithik-medallion.webp        Hero portrait asset
  og.jpg                       1200×630 share card
  grain.svg, favicon.svg
```

## Notes

- All project screenshots were captured from the real projects running locally (or from their live deployment). The multimodal vision case uses a frame produced by the repository’s object-detection module and is labelled “Public repository · in progress”.
- The three reports are self-authored research / course reports and are labelled explicitly as not peer-reviewed. No project or repository links are shown for them because none are available.
- Ooty is the primary home location; Coimbatore appears only for the Karunya degree.
- The contact form posts JSON `{ name, email, message, _gotcha }` to `https://formspree.io/f/mdklqdgl` with an abort timeout and client-side validation.
- `public/google69971c601d2409b3.html` is the Google Search Console verification file and is kept as-is.

## Credits

Designed and developed by Rithik S.

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Instagram, Linkedin, Volume2, VolumeX, X, Menu } from "lucide-react";
import { navItems, profile, socials } from "../data/portfolio";
import Magnetic from "./Magnetic";

const SOCIAL_ICONS = { github: Github, linkedin: Linkedin, instagram: Instagram };

export default function Nav({ active, soundOn, onToggleSound }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const burgerRef = useRef(null);

  // Scroll progress + scrolled state, written to the DOM to avoid re-renders.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (navRef.current) navRef.current.style.setProperty("--scroll-progress", progress.toFixed(4));
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Menu: scroll lock, Escape, focus trap, focus return.
  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.classList.add("is-locked");
    const menu = menuRef.current;
    const focusables = () =>
      menu
        ? [...menu.querySelectorAll("a[href], button:not([disabled])")].filter(
            (el) => el.offsetParent !== null
          )
        : [];
    const first = focusables()[0];
    first?.focus({ preventScroll: true });

    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const firstEl = items[0];
      const lastEl = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstEl) {
        event.preventDefault();
        lastEl.focus();
      } else if (!event.shiftKey && document.activeElement === lastEl) {
        event.preventDefault();
        firstEl.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    window.setTimeout(() => burgerRef.current?.focus({ preventScroll: true }), 0);
  };

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1081px)");
    const onChange = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (open) document.body.classList.add("is-locked");
    else if (!document.querySelector(".intro")) document.body.classList.remove("is-locked");
  }, [open]);

  return (
    <>
      <header
        ref={navRef}
        className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}
      >
        <div className="nav-bar">
          <a className="nav-brand" href="#home" aria-label="Rithik S — home" onClick={() => open && closeMenu()}>
            Rithik
          </a>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? "is-active" : ""}`}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="sound-toggle"
              aria-pressed={soundOn}
              aria-label={soundOn ? "Turn interface sound off" : "Turn interface sound on"}
              title={soundOn ? "Sound on" : "Sound off"}
              onClick={onToggleSound}
            >
              {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
            </button>
            <Magnetic strength={0.16}>
              <a className="btn btn-lime nav-cta" href="#contact">
                Let&apos;s talk <ArrowUpRight aria-hidden="true" />
              </a>
            </Magnetic>
            <button
              ref={burgerRef}
              type="button"
              className="nav-burger"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => (open ? closeMenu() : setOpen(true))}
            >
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
        <span className="nav-progress" aria-hidden="true" />
      </header>

      {open && (
        <div className="nav-menu is-open" id="mobile-menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Site menu">
          <div>
            <nav className="nav-menu-list" aria-label="Mobile">
              {navItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-menu-link ${active === item.id ? "is-active" : ""}`}
                  onClick={closeMenu}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="nav-menu-foot">
              <a className="btn btn-lime" href="#contact" onClick={closeMenu}>
                Let&apos;s talk <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="nav-menu-meta">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <div className="nav-menu-socials">
                  {socials.map((social) => {
                    const Icon = SOCIAL_ICONS[social.icon];
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={social.name}
                      >
                        {Icon ? <Icon aria-hidden="true" /> : null}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

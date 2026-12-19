import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navItems = [
  { label: "About", id: "About" },
  { label: "Projects", id: "Projects" },
  { label: "Skills", id: "Skills" },
  { label: "Experience", id: "Experience" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["Home", ...navItems.map((item) => item.id), "Contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-22% 0px -62% 0px", threshold: [0, 0.12, 0.35] });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    const onKeyDown = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="page-wrap header-inner">
        <a className="brand" href="#Home" onClick={closeMenu} aria-label="Rithik S — home">
          <span className="brand-monogram">R<span>.</span></span>
          <span className="brand-name">Rithik S<span className="brand-period">.</span></span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={activeSection === item.id ? "active" : ""} aria-current={activeSection === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-contact" href="#Contact">Let’s talk <ArrowUpRight size={14} aria-hidden="true" /></a>

        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </div>

      <div id="mobile-navigation" className={`mobile-nav ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <nav className="page-wrap mobile-nav-inner" aria-label="Mobile navigation">
          <p className="mobile-nav-label">Navigate</p>
          {navItems.map((item, index) => (
            <a key={item.id} href={`#${item.id}`} onClick={closeMenu} className={activeSection === item.id ? "active" : ""} style={{ "--item-index": index }} tabIndex={menuOpen ? 0 : -1}>
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
          <a className="mobile-contact-link" href="#Contact" onClick={closeMenu} tabIndex={menuOpen ? 0 : -1}>Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  );
}

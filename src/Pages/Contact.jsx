import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Github, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import Reveal from "../components/Reveal";

const socialLinks = [
  { label: "GitHub", handle: "@Rithikzz", href: "https://github.com/Rithikzz", icon: Github },
  { label: "LinkedIn", handle: "Connect professionally", href: "https://www.linkedin.com/in/rithik-s-056804363", icon: Linkedin },
  { label: "Instagram", handle: "@_rithik_.s", href: "https://www.instagram.com/_rithik_.s/", icon: Instagram },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const statusTimer = useRef(null);

  useEffect(() => () => window.clearTimeout(statusTimer.current), []);

  const handleChange = (event) => {
    setFormData((previous) => ({ ...previous, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    window.clearTimeout(statusTimer.current);
    setIsSubmitting(true);
    setStatus({ type: "", text: "" });

    try {
      const response = await fetch("https://formspree.io/f/mdklqdgl", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error("Message could not be sent.");
      setStatus({ type: "success", text: "Thanks — your message has been sent." });
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus({ type: "error", text: "Something went wrong. Please email me directly instead." });
    } finally {
      setIsSubmitting(false);
      statusTimer.current = window.setTimeout(() => setStatus({ type: "", text: "" }), 7000);
    }
  };

  return (
    <section className="section-block contact-section" id="Contact" aria-labelledby="contact-title">
      <div className="page-wrap">
        <div className="section-kicker"><span>05</span><span className="kicker-line" /><span>Let’s connect</span></div>
        <div className="contact-layout">
          <Reveal className="contact-copy">
            <p className="overline">Have a good problem?</p>
            <h2 id="contact-title" className="section-title">Let’s make something <em>useful.</em></h2>
            <p className="contact-lead">I’m always glad to hear from people building thoughtful things. Get in touch about a project, an idea, or just to say hello.</p>
            <a className="email-link" href="mailto:sankarrithik5@gmail.com">sankarrithik5@gmail.com <ArrowUpRight size={18} aria-hidden="true" /></a>
            <p className="location-line contact-location"><MapPin size={15} aria-hidden="true" /> Coimbatore, India</p>
            <div className="contact-socials">
              {socialLinks.map(({ label, handle, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${handle}`}><Icon size={17} aria-hidden="true" /><span>{label}</span><ArrowUpRight size={13} aria-hidden="true" /></a>
              ))}
            </div>
          </Reveal>

          <Reveal as="div" className="contact-form-wrap" delay={120}>
            <div className="form-heading"><span>WRITE A NOTE</span><span>01 — 03</span></div>
            <form onSubmit={handleSubmit} className="contact-form">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" autoComplete="name" value={formData.name} onChange={handleChange} placeholder="How should I address you?" required disabled={isSubmitting} />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required disabled={isSubmitting} />
              <label htmlFor="contact-message">What’s on your mind?</label>
              <textarea id="contact-message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Tell me a little about it…" required disabled={isSubmitting} />
              <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send message"}{status.type === "success" ? <Check size={17} aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}</button>
              <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.text}</p>
              <p className="form-note">Your message is sent securely through Formspree.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

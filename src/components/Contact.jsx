import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { profile, socials } from "../data/portfolio";
import DottedTalk from "./DottedTalk";
import Icon from "./Icon";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdklqdgl";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialValues = { name: "", email: "", message: "", company: "" };

const validateField = (field, values) => {
  const value = values[field];
  if (field === "name") {
    if (!value.trim()) return "Please add your name.";
    if (value.trim().length < 2) return "That looks a little short.";
  }
  if (field === "email") {
    if (!value.trim()) return "Please add your email.";
    if (!EMAIL_PATTERN.test(value.trim())) return "That email doesn't look right.";
  }
  if (field === "message") {
    if (!value.trim()) return "Add a short message.";
    if (value.trim().length < 10) return "Tell me a little more — at least 10 characters.";
  }
  return "";
};

const validateAll = (values) => {
  const nextErrors = {};
  ["name", "email", "message"].forEach((field) => {
    const error = validateField(field, values);
    if (error) nextErrors[field] = error;
  });
  return nextErrors;
};

export default function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  const isSubmitting = status.type === "submitting";

  useEffect(
    () => () => {
      window.clearTimeout(copyTimer.current);
    },
    []
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (errors[name]) {
      const nextError = validateField(name, nextValues);
      setErrors((previous) => {
        const updated = { ...previous };
        if (nextError) updated[name] = nextError;
        else delete updated[name];
        return updated;
      });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    if (name === "company") return;
    const error = validateField(name, values);
    setErrors((previous) => {
      const updated = { ...previous };
      if (error) updated[name] = error;
      else delete updated[name];
      return updated;
    });
  };

  const markCopied = () => {
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(profile.email);
      markCopied();
    } catch {
      try {
        const area = document.createElement("textarea");
        area.value = profile.email;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(area);
        if (!ok) throw new Error("Copy failed");
        markCopied();
      } catch {
        setCopied(false);
        window.location.href = `mailto:${profile.email}`;
      }
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateAll(values);
    setErrors(nextErrors);

    const firstErrorField = Object.keys(nextErrors)[0];
    if (firstErrorField) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields and try again.",
      });
      const field = document.getElementById(firstErrorField);
      if (field) field.focus();
      return;
    }

    setStatus({ type: "submitting", message: "" });

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          _gotcha: values.company,
        }),
        signal: controller.signal,
      });

      if (response.ok) {
        setValues(initialValues);
        setErrors({});
        setStatus({
          type: "success",
          message: "Message sent. I'll get back to you soon.",
        });
      } else {
        let detail = "";
        try {
          const data = await response.json();
          detail = Array.isArray(data?.errors)
            ? data.errors
                .map((item) => item.message)
                .filter(Boolean)
                .join(" ")
            : "";
        } catch {
          detail = "";
        }
        setStatus({
          type: "error",
          message: detail || "That didn't send. Please try again or email me directly.",
        });
      }
    } catch (error) {
      const timedOut = error?.name === "AbortError";
      setStatus({
        type: "error",
        message: timedOut
          ? "The request timed out. Please try again or email me directly."
          : "Network issue. Please try again, or email me directly.",
      });
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const fieldProps = (field) => ({
    id: field,
    name: field,
    value: values[field],
    onChange: handleChange,
    onBlur: handleBlur,
    placeholder:
      field === "name"
        ? "Your name"
        : field === "email"
          ? "you@example.com"
          : "Tell me about the project, role or idea…",
    disabled: isSubmitting,
    "aria-invalid": errors[field] ? "true" : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="contact-backdrop" aria-hidden="true">
        <span className="contact-glow contact-glow-1" />
        <span className="contact-glow contact-glow-2" />
        <span className="contact-grid" />
      </div>

      <div className="wrap contact-inner">
        <header className="contact-head" data-reveal>
          <p className="script contact-script">Contact</p>
          <h2 id="contact-title" className="sr-only">
            Let&apos;s talk — contact Rithik S
          </h2>
          <DottedTalk />
        </header>

        <div className="contact-email-row" data-reveal>
          <a
            className="contact-email"
            href={`mailto:${profile.email}`}
            aria-label={`Email Rithik at ${profile.email}`}
          >
            {profile.email}
          </a>
          <button
            type="button"
            className={`contact-copy ${copied ? "is-copied" : ""}`}
            onClick={handleCopyEmail}
            aria-label={copied ? "Email address copied" : "Copy email address"}
          >
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span>{copied ? "Copied" : "Copy email"}</span>
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </div>

        <div className="contact-lede-row" data-reveal>
          <p className="contact-lede">
            Have a project, an internship opening, or an idea worth exploring? Tell
            me what you&apos;re building — or write directly, whatever is easier.
          </p>
          <p className="contact-avail">
            <i aria-hidden="true" /> {profile.availability}
          </p>
        </div>

        <div className="contact-bar" data-reveal>
          <div className="contact-socials" aria-label="Social profiles">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} — ${social.handle}`}
              >
                <Icon name={social.icon} size={15} />
                <span>{social.handle}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="contact-quick">
            <a href={`tel:${profile.phoneHref}`}>
              <Phone aria-hidden="true" /> {profile.phone}
            </a>
            <span>
              <MapPin aria-hidden="true" /> {profile.locationShort} · IST
            </span>
          </div>
          <a className="contact-top" href="#home">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>

        <div className="contact-form-shell" data-reveal>
          <div className="contact-form-intro">
            <span className="eyebrow">Or send a message</span>
            <h3>
              Tell me what you&apos;re <span className="lime">building</span>.
            </h3>
            <p>
              Share a few lines about the project, role or idea. I usually reply by
              email — messages land straight in my inbox.
            </p>
            <ul className="contact-form-points">
              <li>
                <MapPin aria-hidden="true" /> Based in {profile.location}
              </li>
              <li>
                <Phone aria-hidden="true" /> {profile.phone}
              </li>
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="cform-top">
              <span>Send a message</span>
              <em>All fields required</em>
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={handleChange}
              />
            </div>

            <div className="cform-row">
              <div className="cfield">
                <label htmlFor="name">Your name</label>
                <input {...fieldProps("name")} type="text" autoComplete="name" required />
                {errors.name ? (
                  <p id="name-error" className="field-error">
                    {errors.name}
                  </p>
                ) : null}
              </div>
              <div className="cfield">
                <label htmlFor="email">Your email</label>
                <input
                  {...fieldProps("email")}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  required
                />
                {errors.email ? (
                  <p id="email-error" className="field-error">
                    {errors.email}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="cfield">
              <label htmlFor="message">The message</label>
              <textarea {...fieldProps("message")} rows="5" autoComplete="off" required />
              {errors.message ? (
                <p id="message-error" className="field-error">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="cform-foot">
              <span className="cform-note">
                Prefer email? Write directly — it lands in the same inbox.
              </span>
              <button
                type="submit"
                className="btn btn-lime cform-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Sending…" : "Send message"}
                <Send aria-hidden="true" />
              </button>
            </div>

            <p
              className={`form-status ${
                status.type === "success"
                  ? "is-success"
                  : status.type === "error"
                    ? "is-error"
                    : ""
              }`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          </form>
        </div>

        <footer className="site-footer">
          <span>© 2026 Rithik S · rithiks.tech</span>
          <span className="footer-mid">Designed &amp; built by Rithik S · Ooty, India</span>
          <a className="footer-top" href="#home">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  );
}

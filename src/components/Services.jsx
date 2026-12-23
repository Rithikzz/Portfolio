import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "../data/portfolio";
import ServiceDemo from "./ServiceDemo";

function ServiceTitle({ title }) {
  const label = title.endsWith(".") ? title.slice(0, -1) : title;
  return (
    <>
      {label}
      <span className="dot">.</span>
    </>
  );
}

export default function Services() {
  return (
    <section id="services" className="services-section" aria-labelledby="services-title">
      <div className="wrap">
        <header className="services-head" data-reveal>
          <div className="services-heading">
            <span className="script">What I do</span>
            <h2 className="display" id="services-title">
              Services<span className="dot">.</span>
            </h2>
          </div>
          <p className="services-lead">
            Two ways I can help — a complete website built end to end, or an applied
            AI tool taken from idea to a working demo. Try the small interactive
            samples below.
          </p>
        </header>

        <div className="service-list">
          {services.map((service, index) => (
            <article
              key={service.id}
              className={`service-row ${index % 2 === 1 ? "is-flipped" : ""}`}
              aria-labelledby={`service-title-${service.id}`}
            >
              <div className="service-copy" data-reveal>
                <p className="service-kicker">
                  <span>{service.index}</span>
                  {service.kicker}
                </p>
                <span className="script service-script">{service.script}</span>
                <h3 className="service-title" id={`service-title-${service.id}`}>
                  <ServiceTitle title={service.title} />
                </h3>
                <p className="service-body">{service.body}</p>
                <p className="service-body service-body-2">{service.body2}</p>
                <ul className="service-tags" aria-label="Typical stack">
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <div className="service-actions">
                  <a className="btn btn-lime" href={service.primary.href}>
                    {service.primary.label} <ArrowUpRight aria-hidden="true" />
                  </a>
                  <a className="service-link" href={service.secondary.href}>
                    {service.secondary.label} <ArrowRight aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div
                className="service-demo-col"
                data-reveal
                style={{ "--reveal-delay": `${index * 90}ms` }}
              >
                <ServiceDemo service={service} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

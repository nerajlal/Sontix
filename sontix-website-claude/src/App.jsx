import { useEffect, useState } from "react";
import Lattice from "./Lattice.jsx";
import { EMAIL, services, steps, studios, quoteServices } from "./data.js";

function Wordmark() {
  return (
    <a className="wordmark" href="#top" aria-label="SONTIX Digital Connect, back to top">
      <img className="wordmark__mark" src={`${import.meta.env.BASE_URL}logo.png`} alt="" width="46" height="22" />
      <span className="wordmark__name">SONTIX</span>
      <span className="wordmark__sub">Digital Connect</span>
    </a>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav__inner">
        <Wordmark />
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="primary-nav" className={`nav__links ${open ? "is-open" : ""}`} aria-label="Primary">
          <a href="#services" onClick={close}>Services</a>
          <a href="#approach" onClick={close}>Approach</a>
          <a href="#studios" onClick={close}>Studios</a>
          <a className="btn btn--pine btn--small" href="#quote" onClick={close}>
            Request a quote
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const tickerItems = [...services, ...services];

  return (
    <>
      <section className="hero" id="top">
        <Lattice />
        <div className="wrap hero__inner">
          <h1 className="hero__title">The digital side of your business, done properly.</h1>
          <p className="hero__lead">
            SONTIX Digital Connect is a digital agency working between Dubai and Kerala. Websites,
            brands and marketing, delivered by one team.
          </p>
          <div className="hero__actions">
            <a className="btn btn--pine" href="#quote">Request a quote</a>
            <a className="btn btn--ghost" href="#services">See our services</a>
          </div>
        </div>
      </section>

      <div className="claude-marquee" aria-label="Services ticker">
        <div className="claude-marquee__track">
          {tickerItems.map((item, idx) => (
            <span key={`${item.title}-${idx}`} className="claude-marquee__item">
              <span>{item.title}</span>
              <span className="claude-marquee__dot">◆</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

function Services() {
  return (
    <section className="section" id="services">
      <div className="wrap">
        <div className="section__head">
          <h2 className="h2">What we do</h2>
          <p className="section__intro">
            Everything a business needs to be found, trusted and chosen online, from one studio.
          </p>
        </div>
        <ul className="services">
          {services.map((s) => (
            <li className="service" key={s.title}>
              <h3 className="service__title">{s.title}</h3>
              <p className="service__text">{s.text}</p>
              <ul className="service__tags" aria-label={`${s.title} includes`}>
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section className="section section--white" id="approach">
      <div className="wrap">
        <div className="section__head">
          <h2 className="h2">How a project runs</h2>
          <p className="section__intro">
            Four stages, each with something you can review before we move on.
          </p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__num" aria-hidden="true">{i + 1}</span>
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Clock({ tz }) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: tz,
  }).format(now);
  return <time className="clock__time" dateTime={now.toISOString()}>{time}</time>;
}

function Studios() {
  return (
    <section className="section section--mist" id="studios">
      <div className="wrap">
        <div className="section__head">
          <h2 className="h2">Two studios, one team</h2>
          <p className="section__intro">
            Work is handed across the two time zones, so projects keep moving while one side is offline.
          </p>
        </div>
        <div className="studios">
          {studios.map((s) => {
            const imgName = s.city.toLowerCase().includes("dubai")
              ? "dubai-hub.jpg"
              : "kerala-studio.jpg";
            return (
              <article className="studio reveal" key={s.city}>
                <div className="studio__media">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${imgName}`}
                    alt={`${s.city} studio`}
                    loading="lazy"
                  />
                </div>
                <div className="studio__body">
                  <div className="studio__top">
                    <h3 className="studio__city">{s.city}</h3>
                    <p className="clock">
                      <span className="clock__label">Local time</span>
                      <Clock tz={s.tz} />
                      <span className="clock__zone">{s.zone}</span>
                    </p>
                  </div>
                  <p className="studio__country">{s.country}</p>
                  <p className="studio__text">{s.text}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Quote() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const message = String(f.get("message") || "").trim();

    if (!name || !email || !message) {
      setError("Add your name, email and a few lines about the project, then send again.");
      return;
    }
    setError("");

    const subject = `Quote request from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Company: ${f.get("company") || "-"}`,
      `Service: ${f.get("service") || "-"}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section className="quote" id="quote">
      <div className="wrap quote__inner">
        <div className="quote__copy">
          <h2 className="h2 h2--light">Tell us what you need.</h2>
          <p className="quote__lead">
            Share a few lines about the project and we will reply with questions or a first
            estimate.
          </p>
          <p className="quote__mail">
            Prefer email? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>

        <form className="form" onSubmit={onSubmit} noValidate>
          <div className="form__row">
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
          </div>
          <div className="form__row">
            <label>
              Company
              <input name="company" type="text" autoComplete="organization" />
            </label>
            <label>
              Service
              <select name="service" defaultValue={quoteServices[0]}>
                {quoteServices.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Project details
            <textarea name="message" rows="5" required />
          </label>

          {error && <p className="form__error" role="alert">{error}</p>}
          {sent && (
            <p className="form__sent" role="status">
              Your email app should open with the request ready to send. If it does not, write to{" "}
              {EMAIL}.
            </p>
          )}

          <button className="btn btn--red" type="submit">Send request</button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <Wordmark />
        <p className="footer__meta">
          Dubai, United Arab Emirates and Kerala, India
        </p>
        <p className="footer__meta">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p className="footer__meta">&copy; 2026 SONTIX Digital Connect</p>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const targets = document.querySelectorAll(".reveal, .service, .step");
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Approach />
        <Studios />
        <Quote />
      </main>
      <Footer />
    </>
  );
}

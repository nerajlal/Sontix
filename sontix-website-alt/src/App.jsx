import { useEffect, useState } from "react";
import { ArrowUpRight, Minus, Plus, Send, CheckCircle2, Loader2 } from "lucide-react";
import { AGENCY, HUBS, SERVICES } from "./data.js";

function LiveClock({ tz, zone }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  const formatted = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: tz,
  }).format(now);

  return (
    <span className="hub-clock">
      {formatted} {zone}
    </span>
  );
}

export default function App() {
  const [openIndex, setOpenIndex] = useState(0);
  const [selectedServices, setSelectedServices] = useState([
    "Website Development",
  ]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    region: "Dubai, UAE",
    budget: "AED 10,000 – 25,000",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const els = document.querySelectorAll(".alt-reveal");
    if (!els.length) return undefined;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const requestServiceQuote = (title) => {
    setSelectedServices((prev) => (prev.includes(title) ? prev : [...prev, title]));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  const mailtoHref = `mailto:${AGENCY.email}?subject=${encodeURIComponent(
    `SONTIX Inquiry — ${form.company || form.name || "New Project"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nRegion: ${form.region}\nBudget: ${form.budget}\nServices: ${selectedServices.join(", ")}\n\n${form.message}`
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setStatus("error");
      setErrorMsg("Please select at least one service.");
      return;
    }
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${AGENCY.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `SONTIX Editorial Quote — ${form.name} (${form.region})`,
          _template: "table",
          ...form,
          services: selectedServices.join(", "),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Mail relay unreachable. Use the direct email button below.");
    }
  };

  const ticker = [...SERVICES, ...SERVICES];

  return (
    <>
      <header className="alt-header">
        <div className="wrap alt-header-inner">
          <a href="#top" className="alt-brand">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt=""
              width="44"
              height="21"
            />
            <span className="alt-brand-text">
              <span className="alt-brand-title">{AGENCY.name}</span>
              <span className="alt-brand-sub">{AGENCY.sub}</span>
            </span>
          </a>

          <nav className="alt-nav" aria-label="Primary">
            <a href="#disciplines">Disciplines</a>
            <a href="#hubs">Studios</a>
            <a href="#quote">Concierge Quote</a>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span className="coords-pill">DXB 25.20°N • COK 9.93°N</span>
            <a href="#quote" className="alt-btn alt-btn-gold alt-btn-sm">
              Book Consultation <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="alt-hero">
          <div className="alt-hero-bg" aria-hidden="true">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-dubai.jpg`}
              alt=""
            />
            <div className="alt-hero-scrim" />
          </div>

          <div className="wrap alt-hero-content">
            <div className="editorial-kicker">
              <span className="kicker-dot" />
              <span>Dubai, UAE &amp; Kerala, India — Est. 2026</span>
            </div>

            <h1 className="editorial-h1">
              Where Strategy Meets <em>Digital Craft.</em>
            </h1>

            <div className="alt-hero-bottom">
              <p className="alt-hero-desc">
                SONTIX Digital Connect is a boutique digital marketing, web
                engineering, and AI creative studio serving visionary brands
                between Dubai and Kerala.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a href="#quote" className="alt-btn alt-btn-gold">
                  Request a Proposal <ArrowUpRight size={16} />
                </a>
                <a href="#disciplines" className="alt-btn alt-btn-outline">
                  View 10 Disciplines
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="alt-marquee" aria-label="Agency Disciplines">
          <div className="alt-marquee-track">
            {ticker.map((item, i) => (
              <span key={`${item.num}-${i}`} className="alt-marquee-item">
                <span>{item.title}</span>
                <span className="sep">✦</span>
              </span>
            ))}
          </div>
        </div>

        <section id="disciplines" className="alt-section">
          <div className="wrap">
            <div className="alt-reveal">
              <div className="editorial-kicker">
                <span className="kicker-dot" />
                <span>01 — Capabilities Index</span>
              </div>
              <h2 className="editorial-h2">Ten Disciplines, Executed In-House.</h2>
              <p className="section-sub">
                Expand any discipline below to inspect every deliverable and add
                it directly to your project brief.
              </p>
            </div>

            <div className="accordion-list">
              {SERVICES.map((srv, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={srv.num}
                    className={`accordion-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    >
                      <span className="acc-num">{srv.num}</span>
                      <span className="acc-title">{srv.title}</span>
                      <span className="acc-cat">{srv.category}</span>
                      <span>
                        {isOpen ? (
                          <Minus size={18} color="var(--gold)" />
                        ) : (
                          <Plus size={18} color="var(--taupe)" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="acc-body">
                        <p style={{ color: "var(--taupe)", maxWidth: "680px" }}>
                          {srv.summary}
                        </p>
                        <div className="acc-deliverables">
                          {srv.deliverables.map((d) => (
                            <div key={d} className="acc-pill">
                              {d}
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="alt-btn alt-btn-gold alt-btn-sm"
                          onClick={() => requestServiceQuote(srv.title)}
                        >
                          Add {srv.title} to Quote <ArrowUpRight size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="hubs" className="alt-section">
          <div className="wrap">
            <div className="alt-reveal">
              <div className="editorial-kicker">
                <span className="kicker-dot" />
                <span>02 — Dual Studio Presence</span>
              </div>
              <h2 className="editorial-h2">Two Time Zones. One Seamless Team.</h2>
              <p className="section-sub">
                Strategy and client growth anchored in Dubai; engineering,
                visual design, and AI production crafted in Kerala.
              </p>
            </div>

            <div className="hubs-grid">
              {HUBS.map((hub) => (
                <article key={hub.city} className="hub-card alt-reveal">
                  <div className="hub-img-wrap">
                    <img
                      src={`${import.meta.env.BASE_URL}${hub.image}`}
                      alt={hub.city}
                      loading="lazy"
                    />
                  </div>
                  <div className="hub-content">
                    <div className="hub-top">
                      <h3 className="editorial-h2" style={{ fontSize: "2.1rem", marginBottom: 0 }}>
                        {hub.city}
                      </h3>
                      <LiveClock tz={hub.tz} zone={hub.zone} />
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        color: "var(--taupe)",
                        marginBottom: "14px",
                      }}
                    >
                      {hub.coords} — {hub.role}
                    </div>
                    <p style={{ color: "var(--taupe)", fontSize: "0.95rem" }}>
                      {hub.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="alt-section" style={{ borderBottom: "none" }}>
          <div className="wrap concierge-grid">
            <div className="alt-reveal">
              <div className="editorial-kicker">
                <span className="kicker-dot" />
                <span>03 — Project Concierge</span>
              </div>
              <h2 className="editorial-h2">
                Commission Your Next Digital Chapter.
              </h2>
              <p className="section-sub" style={{ marginBottom: "28px" }}>
                Select your required disciplines and share your goals. Every
                brief is routed directly to{" "}
                <a
                  href={`mailto:${AGENCY.email}`}
                  style={{ color: "var(--gold)", textDecoration: "underline" }}
                >
                  {AGENCY.email}
                </a>
                .
              </p>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.8rem",
                  color: "var(--taupe)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <span>UAE: Dubai Strategy &amp; Paid Media</span>
                <span>INDIA: Kerala Engineering &amp; AI Studio</span>
                <span>RESPONSE: Within 24 Business Hours</span>
              </div>
            </div>

            <div className="concierge-card alt-reveal">
              {status === "success" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <CheckCircle2 size={36} color="var(--gold)" />
                  <h3 className="editorial-h2" style={{ fontSize: "2rem" }}>
                    Brief Dispatched to {AGENCY.email}
                  </h3>
                  <p style={{ color: "var(--taupe)" }}>
                    Thank you, {form.name}. We have received your inquiry for{" "}
                    {selectedServices.join(", ")} and will reply shortly.
                  </p>
                  <button
                    type="button"
                    className="alt-btn alt-btn-outline alt-btn-sm"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => setStatus("idle")}
                  >
                    Submit Another Brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      color: "var(--gold)",
                      textTransform: "uppercase",
                    }}
                  >
                    Select Disciplines ({selectedServices.length})
                  </div>
                  <div className="alt-chip-grid">
                    {SERVICES.map((s) => {
                      const active = selectedServices.includes(s.title);
                      return (
                        <button
                          key={s.num}
                          type="button"
                          className={`alt-chip ${active ? "selected" : ""}`}
                          onClick={() => toggleService(s.title)}
                        >
                          {s.title}
                        </button>
                      );
                    })}
                  </div>

                  <div className="alt-form-grid">
                    <input
                      className="alt-input"
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      className="alt-input"
                      type="email"
                      required
                      placeholder="Work Email *"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                      className="alt-input"
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    <input
                      className="alt-input"
                      type="text"
                      placeholder="Company / Brand"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                    />
                    <select
                      className="alt-select"
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
                    >
                      <option value="Dubai, UAE">Dubai, UAE</option>
                      <option value="Kerala, India">Kerala, India</option>
                      <option value="Both UAE & Kerala">Both UAE &amp; Kerala</option>
                      <option value="International">International</option>
                    </select>
                    <select
                      className="alt-select"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    >
                      <option value="AED 5,000 – 10,000">AED 5,000 – 10,000</option>
                      <option value="AED 10,000 – 25,000">AED 10,000 – 25,000</option>
                      <option value="AED 25,000 – 50,000">AED 25,000 – 50,000</option>
                      <option value="AED 50,000+">AED 50,000+</option>
                    </select>
                  </div>

                  <textarea
                    className="alt-textarea"
                    rows={4}
                    required
                    placeholder="Project scope, timeline & goals *"
                    style={{ marginBottom: "18px" }}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  {status === "error" && (
                    <div
                      style={{
                        marginBottom: "16px",
                        fontSize: "0.85rem",
                        color: "var(--gold)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      <span>{errorMsg}</span>
                      <a href={mailtoHref} className="alt-btn alt-btn-outline alt-btn-sm" style={{ alignSelf: "flex-start" }}>
                        Open Email App
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="alt-btn alt-btn-gold"
                    style={{ width: "100%" }}
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} /> Dispatching Brief...
                      </>
                    ) : (
                      <>
                        Send Proposal Request <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="alt-footer">
        <div className="wrap alt-footer-inner">
          <span>
            © 2026 {AGENCY.name} {AGENCY.sub}. Dubai, UAE &amp; Kerala, India.
          </span>
          <a href={`mailto:${AGENCY.email}`} style={{ color: "var(--gold)" }}>
            {AGENCY.email}
          </a>
        </div>
      </footer>
    </>
  );
}

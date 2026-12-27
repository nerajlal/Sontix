import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Send,
  X,
} from "lucide-react";
import { AGENCY, HUBS, SERVICES } from "./data.js";

const CATEGORIES = [
  "All",
  "Engineering & Web",
  "Performance Media",
  "Search & Organic",
  "Social & Community",
  "Brand & Creative",
  "Video & AI",
];

function ClockPill({ tz, zone }) {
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
  return (
    <span
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: "0.78rem",
        color: "#38bdf8",
      }}
    >
      {time} {zone}
    </span>
  );
}

export default function App() {
  const [category, setCategory] = useState("All");
  const [drawerService, setDrawerService] = useState(null);
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState([
    "Website Development",
  ]);
  const [region, setRegion] = useState("Dubai, UAE");
  const [budget, setBudget] = useState("AED 10,000 – 25,000");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const filtered =
    category === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const addServiceAndJump = (title) => {
    setSelectedServices((prev) => (prev.includes(title) ? prev : [...prev, title]));
    setDrawerService(null);
    setStep(1);
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${AGENCY.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `SONTIX Bento Quote — ${form.name} (${region})`,
          _template: "table",
          ...form,
          region,
          budget,
          services: selectedServices.join(", "),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const mailtoHref = `mailto:${AGENCY.email}?subject=${encodeURIComponent(
    `Quote Request — ${form.company || form.name || "New Client"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nRegion: ${region}\nBudget: ${budget}\nServices: ${selectedServices.join(", ")}\n\n${form.message}`
  )}`;

  return (
    <>
      <div className="bento-nav-wrap">
        <header className="bento-nav">
          <a href="#top" className="bento-brand">
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt=""
              width="38"
              height="18"
            />
            <span>SONTIX</span>
          </a>

          <nav className="bento-links" aria-label="Primary">
            <a href="#bento">Capabilities</a>
            <a href="#hubs">Dubai &amp; Kerala</a>
            <a href="#quote">Quote Wizard</a>
          </nav>

          <a href="#quote" className="bento-btn bento-btn-primary bento-btn-sm">
            Start Brief <ArrowUpRight size={15} />
          </a>
        </header>
      </div>

      <main>
        <section id="top" className="bento-hero">
          <div className="wrap bento-hero-grid">
            <div>
              <div className="bento-pill">
                <span>DUBAI, UAE &amp; KERALA, INDIA</span>
              </div>
              <h1 className="bento-h1">
                Growth Engineering for <span>Modern Brands.</span>
              </h1>
              <p className="bento-lead">
                We combine high-speed web development, Google &amp; Meta paid
                acquisition, technical SEO, and AI video creation into one
                agile studio across Dubai and Kerala.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <a href="#quote" className="bento-btn bento-btn-primary">
                  Build Your Quote <ArrowRight size={16} />
                </a>
                <a href="#bento" className="bento-btn bento-btn-ghost">
                  Explore 10 Services
                </a>
              </div>
            </div>

            <div className="hero-mosaic">
              <div className="mosaic-photo">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-dubai.jpg`}
                  alt="Dubai Skyline"
                />
              </div>
              <div className="mosaic-tile dark">
                <div className="mosaic-val">10</div>
                <div className="mosaic-lbl">Integrated Digital Services</div>
              </div>
              <div className="mosaic-tile">
                <div className="mosaic-val" style={{ color: "var(--cobalt)" }}>
                  2 Hubs
                </div>
                <div className="mosaic-lbl">Dubai Strategy • Kerala Tech</div>
              </div>
            </div>
          </div>
        </section>

        <section id="bento" className="section-pad">
          <div className="wrap">
            <h2 className="section-h2">Interactive Capabilities Bento</h2>
            <p style={{ color: "var(--muted)", maxWidth: "560px" }}>
              Filter by discipline or click any tile to slide open its full
              deliverables drawer.
            </p>

            <div className="filter-bar">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-btn ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="services-bento">
              {filtered.map((srv, idx) => (
                <article
                  key={srv.num}
                  className={`srv-tile ${
                    category === "All" && idx === 0 ? "featured" : ""
                  }`}
                >
                  <div>
                    <div className="srv-badge">
                      {srv.num} • {srv.category}
                    </div>
                    <h3 className="srv-title">{srv.title}</h3>
                    <p className="srv-desc">{srv.summary}</p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "14px",
                      borderTop: "1px solid var(--line)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.75rem",
                        color: "var(--muted)",
                      }}
                    >
                      {srv.deliverables.length} Deliverables
                    </span>
                    <button
                      type="button"
                      onClick={() => setDrawerService(srv)}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        fontSize: "0.84rem",
                        fontWeight: 700,
                        color: "var(--cobalt)",
                      }}
                    >
                      Inspect <ArrowUpRight size={15} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="hubs" className="navy-band">
          <div className="wrap">
            <h2 className="section-h2" style={{ color: "#ffffff" }}>
              Two Studios. Continuous Delivery.
            </h2>
            <p style={{ color: "#94a3b8", maxWidth: "560px" }}>
              Operating seamlessly across Gulf Standard Time and Indian Standard
              Time.
            </p>

            <div className="hubs-split">
              {HUBS.map((hub) => (
                <article key={hub.city} className="hub-tile">
                  <img
                    src={`${import.meta.env.BASE_URL}${hub.image}`}
                    alt={hub.city}
                    loading="lazy"
                  />
                  <div className="hub-tile-body">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "8px",
                      }}
                    >
                      <h3 style={{ fontSize: "1.35rem", fontWeight: 700 }}>
                        {hub.city}
                      </h3>
                      <ClockPill tz={hub.tz} zone={hub.zone} />
                    </div>
                    <div
                      style={{
                        fontSize: "0.85rem",
                        fontWeight: 600,
                        color: "#e2e8f0",
                        marginBottom: "8px",
                      }}
                    >
                      {hub.role}
                    </div>
                    <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
                      {hub.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="section-pad">
          <div className="wrap wizard-grid">
            <div>
              <div className="bento-pill">2-STEP QUOTE WIZARD</div>
              <h2 className="section-h2">Ready to Launch?</h2>
              <p style={{ color: "var(--muted)", marginBottom: "20px" }}>
                Configure your scope in 30 seconds. Your brief goes straight to{" "}
                <strong style={{ color: "var(--ink)" }}>{AGENCY.email}</strong>.
              </p>
              <a
                href={`mailto:${AGENCY.email}`}
                style={{
                  fontWeight: 700,
                  color: "var(--cobalt)",
                  fontSize: "0.95rem",
                }}
              >
                {AGENCY.email}
              </a>
            </div>

            <div className="wizard-card">
              {status === "success" ? (
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  <CheckCircle2 size={38} color="var(--mint)" />
                  <h3 style={{ fontSize: "1.45rem", fontWeight: 800 }}>
                    Quote Sent to {AGENCY.email}
                  </h3>
                  <p style={{ color: "var(--muted)" }}>
                    Thanks, {form.name}. We received your brief for{" "}
                    {selectedServices.join(", ")} ({region}) and will respond
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="bento-btn bento-btn-ghost bento-btn-sm"
                    style={{ alignSelf: "flex-start" }}
                    onClick={() => {
                      setStatus("idle");
                      setStep(1);
                    }}
                  >
                    Start New Quote
                  </button>
                </div>
              ) : step === 1 ? (
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.74rem",
                      color: "var(--cobalt)",
                    }}
                  >
                    STEP 1 OF 2 — SCOPE &amp; MARKET
                  </div>
                  <div className="wiz-chips">
                    {SERVICES.map((s) => (
                      <button
                        key={s.num}
                        type="button"
                        className={`wiz-chip ${
                          selectedServices.includes(s.title) ? "active" : ""
                        }`}
                        onClick={() => toggleService(s.title)}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "12px",
                      marginBottom: "22px",
                    }}
                  >
                    <select
                      className="wiz-select"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                    >
                      <option value="Dubai, UAE">Dubai, UAE</option>
                      <option value="Kerala, India">Kerala, India</option>
                      <option value="Both UAE & Kerala">Both UAE &amp; Kerala</option>
                    </select>

                    <select
                      className="wiz-select"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      <option value="AED 5,000 – 10,000">AED 5,000 – 10,000</option>
                      <option value="AED 10,000 – 25,000">AED 10,000 – 25,000</option>
                      <option value="AED 25,000 – 50,000">AED 25,000 – 50,000</option>
                      <option value="AED 50,000+">AED 50,000+</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    className="bento-btn bento-btn-primary"
                    style={{ width: "100%" }}
                    onClick={() => setStep(2)}
                  >
                    Continue to Contact Details <ArrowRight size={16} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "18px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.74rem",
                        color: "var(--cobalt)",
                      }}
                    >
                      STEP 2 OF 2 — YOUR DETAILS
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      style={{ fontSize: "0.82rem", color: "var(--muted)" }}
                    >
                      ← Back
                    </button>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "12px",
                      marginBottom: "12px",
                    }}
                  >
                    <input
                      className="wiz-input"
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                    <input
                      className="wiz-input"
                      type="email"
                      required
                      placeholder="Work Email *"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                    <input
                      className="wiz-input"
                      type="tel"
                      required
                      placeholder="Phone / WhatsApp *"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                    <input
                      className="wiz-input"
                      type="text"
                      placeholder="Company Name"
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                    />
                  </div>

                  <textarea
                    className="wiz-textarea"
                    rows={3}
                    required
                    placeholder="Briefly describe your goals *"
                    style={{ marginBottom: "16px" }}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />

                  {status === "error" && (
                    <div style={{ marginBottom: "14px", fontSize: "0.84rem" }}>
                      <a href={mailtoHref} style={{ color: "var(--cobalt)", fontWeight: 700 }}>
                        Open pre-filled email to {AGENCY.email} →
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="bento-btn bento-btn-primary"
                    style={{ width: "100%" }}
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 size={16} /> Sending...
                      </>
                    ) : (
                      <>
                        Submit Quote Request <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bento-footer">
        © 2026 SONTIX Digital Connect • Dubai, UAE &amp; Kerala, India •{" "}
        <a href={`mailto:${AGENCY.email}`} style={{ color: "var(--cobalt)" }}>
          {AGENCY.email}
        </a>
      </footer>

      {drawerService && (
        <div className="drawer-backdrop" onClick={() => setDrawerService(null)}>
          <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "18px",
                }}
              >
                <span className="srv-badge">
                  {drawerService.num} • {drawerService.category}
                </span>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => setDrawerService(null)}
                >
                  <X size={20} />
                </button>
              </div>
              <h3 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "10px" }}>
                {drawerService.title}
              </h3>
              <p style={{ color: "var(--muted)", marginBottom: "22px" }}>
                {drawerService.summary}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {drawerService.deliverables.map((d) => (
                  <div
                    key={d}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      background: "var(--canvas)",
                      fontSize: "0.88rem",
                      fontWeight: 500,
                    }}
                  >
                    <CheckCircle2 size={16} color="var(--cobalt)" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="bento-btn bento-btn-primary"
              style={{ width: "100%" }}
              onClick={() => addServiceAndJump(drawerService.title)}
            >
              Add to Quote Wizard <ArrowRight size={16} />
            </button>
          </aside>
        </div>
      )}
    </>
  );
}

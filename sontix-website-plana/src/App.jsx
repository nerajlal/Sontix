import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Loader2,
  Mail,
  MapPin,
  Moon,
  Send,
  Sun,
  X,
} from "lucide-react";
import {
  AGENCY,
  AUDIENCE_TIERS,
  CASE_STUDIES,
  FAQS,
  HERO_STATS,
  INDUSTRIES,
  PROCESS_STEPS,
  SERVICE_CATEGORIES,
  SERVICES,
  STUDIOS,
  TECH_STACK,
  TESTIMONIALS,
} from "./data.js";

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
    <span style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--red)" }}>
      {formatted} {zone}
    </span>
  );
}

const PAGES = [
  { id: "home", label: "Overview" },
  { id: "services", label: "Services" },
  { id: "cases", label: "Case Studies" },
  { id: "about", label: "Studios & Process" },
  { id: "quote", label: "Get a Quote" },
];

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("sontix-plana-theme") || "light"
  );
  const [page, setPage] = useState("home");
  const [category, setCategory] = useState("All");
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);
  const [detailCase, setDetailCase] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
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
    timeline: "Immediate (1–2 Weeks)",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sontix-plana-theme", theme);
  }, [theme]);

  const navigateTo = (targetPage, serviceId) => {
    setPage(targetPage);
    if (serviceId) setActiveServiceId(serviceId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredServices =
    category === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  const activeService =
    filteredServices.find((s) => s.id === activeServiceId) ||
    filteredServices[0] ||
    SERVICES[0];

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  const requestServiceQuote = (title) => {
    setSelectedServices((prev) => (prev.includes(title) ? prev : [...prev, title]));
    setDetailCase(null);
    if (page !== "home" && page !== "quote") {
      setPage("quote");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const mailtoHref = `mailto:${AGENCY.email}?subject=${encodeURIComponent(
    `SONTIX Enterprise Quote — ${form.company || form.name || "New Project"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nRegion: ${form.region}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\nServices: ${selectedServices.join(", ")}\n\n${form.message}`
  )}`;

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
          _subject: `SONTIX Detailed Quote — ${form.name} (${form.region})`,
          _template: "table",
          ...form,
          services: selectedServices.join(", "),
        }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const marquee = [...SERVICES, ...SERVICES];
  const showHome = page === "home";

  return (
    <>
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <span>
            {AGENCY.regions} • Digital Engineering, Paid Media &amp; AI Video Agency
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <span>24h Proposal Turnaround</span>
            <a href={`mailto:${AGENCY.email}`} style={{ color: "#ffffff", fontWeight: 600 }}>
              {AGENCY.email}
            </a>
          </div>
        </div>
      </div>

      <header className="plana-nav">
        <div className="wrap plana-nav-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => navigateTo("home")}
            aria-label="SONTIX Home"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt=""
              width="42"
              height="20"
            />
            <span className="brand-text">
              <span className="brand-title">{AGENCY.name}</span>
              <span className="brand-sub">{AGENCY.sub}</span>
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary">
            {PAGES.map((p) => (
              <button
                key={p.id}
                type="button"
                className={page === p.id ? "active-page" : ""}
                onClick={() => navigateTo(p.id)}
              >
                {p.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
            >
              {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            </button>
            <button
              type="button"
              className="btn btn-red btn-sm"
              onClick={() => navigateTo("quote")}
            >
              Book Discovery Call <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Full-Bleed Background Video Hero (on Home) */}
        {showHome && (
          <>
            <section id="top" className="hero">
              <video
                className="hero-video-bg"
                autoPlay
                muted
                loop
                playsInline
                poster={`${import.meta.env.BASE_URL}images/hero-dubai.jpg`}
              >
                <source
                  src={`${import.meta.env.BASE_URL}videos/hero-dubai.webm`}
                  type="video/webm"
                />
              </video>
              <div className="hero-video-overlay" aria-hidden="true" />

              <div className="wrap">
                <div style={{ maxWidth: "780px" }}>
                  <div className="kicker">Dubai, UAE &amp; Kerala, India</div>
                  <h1 className="h1">
                    Digital Engineering &amp; Growth Systems Built to{" "}
                    <span style={{ color: "var(--red)" }}>Scale.</span>
                  </h1>
                  <p className="lead" style={{ marginBottom: "28px" }}>
                    SONTIX Digital Connect partners with ambitious businesses
                    across the UAE and India to deliver custom &amp; WordPress
                    websites, technical SEO, Google &amp; Meta lead funnels,
                    brand identity, and AI-powered video marketing.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                    <button
                      type="button"
                      className="btn btn-red"
                      onClick={() => navigateTo("quote")}
                    >
                      Request a Proposal <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => navigateTo("cases")}
                    >
                      Explore Case Studies
                    </button>
                  </div>
                </div>

                <div className="hero-stats">
                  {HERO_STATS.map((s) => (
                    <div key={s.value} className="stat-cell">
                      <div className="stat-val">{s.value}</div>
                      <div className="stat-lbl">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div className="marquee">
              <div className="marquee-track">
                {marquee.map((s, idx) => (
                  <span key={`${s.id}-${idx}`} className="marquee-item">
                    <span>{s.title}</span>
                    <span style={{ color: "var(--red)" }}>●</span>
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Sub-page Banner when navigating directly to a page */}
        {!showHome && (
          <div className="subpage-banner">
            <div className="wrap">
              <div className="breadcrumb">
                <button type="button" onClick={() => navigateTo("home")}>
                  Home
                </button>
                <span>/</span>
                <span>{PAGES.find((p) => p.id === page)?.label}</span>
              </div>
              <h1 className="h1" style={{ marginBottom: "10px" }}>
                {page === "services" && "Capabilities & Deliverables"}
                {page === "cases" && "Regional Case Studies & Outcomes"}
                {page === "about" && "Dubai & Kerala Studios, Process & Stack"}
                {page === "quote" && "Request a Detailed Project Proposal"}
              </h1>
              <p className="lead" style={{ color: "#cbd5e1" }}>
                SONTIX Digital Connect • Operating across Dubai, UAE and Kerala,
                India.
              </p>
            </div>
          </div>
        )}

        {/* Services Section */}
        {(showHome || page === "services") && (
          <section id="services" className="section section-soft">
            <div className="wrap">
              <div className="kicker">Core Capabilities</div>
              <h2 className="h2">Ten Specialized Disciplines Under One Roof.</h2>
              <p className="lead">
                Filter by category and inspect every deliverable included in
                each engagement.
              </p>

              <div className="tabs-row">
                {SERVICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${category === cat ? "active" : ""}`}
                    onClick={() => {
                      setCategory(cat);
                      const first =
                        cat === "All"
                          ? SERVICES[0]
                          : SERVICES.find((s) => s.category === cat);
                      if (first) setActiveServiceId(first.id);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="services-split">
                <div className="srv-list">
                  {filteredServices.map((s) => {
                    const isActive = s.id === activeService.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        className={`srv-row ${isActive ? "active" : ""}`}
                        onClick={() => setActiveServiceId(s.id)}
                      >
                        <div>
                          <span
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              color: isActive ? "var(--red)" : "var(--text-muted)",
                              marginRight: "10px",
                            }}
                          >
                            {s.num}
                          </span>
                          <span style={{ fontWeight: 600 }}>{s.title}</span>
                        </div>
                        <ChevronRight
                          size={16}
                          color={isActive ? "var(--red)" : "var(--text-muted)"}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="srv-detail">
                  <div className="kicker">
                    {activeService.num} • {activeService.category}
                  </div>
                  <h3 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "10px" }}>
                    {activeService.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)" }}>
                    {activeService.summary}
                  </p>

                  <div className="deliv-grid">
                    {activeService.deliverables.map((d) => (
                      <div key={d} className="deliv-item">
                        <CheckCircle2
                          size={15}
                          color="var(--red)"
                          style={{ flexShrink: 0, marginTop: "3px" }}
                        />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>
                      Outcome: {activeService.outcome}
                    </span>
                    <button
                      type="button"
                      className="btn btn-red btn-sm"
                      onClick={() => requestServiceQuote(activeService.title)}
                    >
                      Request Quote <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Case Studies */}
        {(showHome || page === "cases") && (
          <section id="cases" className="section">
            <div className="wrap">
              <div className="kicker">Selected Case Studies</div>
              <h2 className="h2">Measured Impact Across UAE &amp; India.</h2>
              <p className="lead">
                Real-world growth architectures combining web engineering, paid
                media, SEO, and short-form video. Click any case study for the
                full breakdown.
              </p>

              <div className="cases-grid">
                {CASE_STUDIES.map((cs) => (
                  <article key={cs.id} className="case-card">
                    <div>
                      <div className="kicker">{cs.sector}</div>
                      <h3 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "10px" }}>
                        {cs.title}
                      </h3>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "10px" }}>
                        <strong>Challenge:</strong> {cs.challenge}
                      </p>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                        <strong>Solution:</strong> {cs.solution}
                      </p>
                    </div>

                    <div style={{ paddingTop: "16px", borderTop: "1px solid var(--border)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "12px", marginBottom: "10px" }}>
                        <div>
                          <div className="case-metric">{cs.metric}</div>
                          <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                            {cs.metricSub}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => setDetailCase(cs)}
                        >
                          View Case Study <ArrowUpRight size={14} />
                        </button>
                      </div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {cs.services.map((srv) => (
                          <span
                            key={srv}
                            style={{
                              fontSize: "0.74rem",
                              padding: "4px 10px",
                              borderRadius: "999px",
                              border: "1px solid var(--border)",
                              color: "var(--text-muted)",
                            }}
                          >
                            {srv}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Industries, Process, Tech Stack & Dual Studios */}
        {(showHome || page === "about") && (
          <>
            <section id="industries" className="section section-soft">
              <div className="wrap">
                <div className="kicker">Who We Partner With</div>
                <h2 className="h2">Built for Complex, Ambitious Organizations.</h2>
                <div className="grid-3">
                  {AUDIENCE_TIERS.map((tier) => (
                    <div key={tier.title} className="card-box">
                      <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: "8px" }}>
                        {tier.title}
                      </h3>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
                        {tier.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "28px" }}>
                  {INDUSTRIES.map((ind) => (
                    <span
                      key={ind}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "999px",
                        border: "1px solid var(--border)",
                        background: "var(--bg)",
                        fontSize: "0.84rem",
                        fontWeight: 600,
                      }}
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            <section id="process" className="section">
              <div className="wrap">
                <div className="kicker">Methodology</div>
                <h2 className="h2">Four-Stage Execution Framework.</h2>
                <div className="grid-4">
                  {PROCESS_STEPS.map((p) => (
                    <div key={p.step} className="card-box" style={{ borderTop: "2px solid var(--red)" }}>
                      <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--red)", marginBottom: "10px" }}>
                        PHASE {p.step}
                      </div>
                      <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: "8px" }}>
                        {p.title}
                      </h3>
                      <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
                        {p.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="stack" className="section section-dark">
              <div className="wrap">
                <div className="kicker">Technology &amp; Growth Stack</div>
                <h2 className="h2" style={{ color: "#ffffff" }}>
                  Tools &amp; Platforms Powering Your Growth.
                </h2>
                <div className="grid-4">
                  {TECH_STACK.map((grp) => (
                    <div key={grp.group} className="dark-card">
                      <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "14px", color: "#ffffff" }}>
                        {grp.group}
                      </h3>
                      <ul style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {grp.items.map((item) => (
                          <li key={item} style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="studios" className="section section-soft">
              <div className="wrap">
                <div className="kicker">Regional Presence</div>
                <h2 className="h2">Dual Studios in Dubai &amp; Kerala.</h2>
                <div className="grid-2">
                  {STUDIOS.map((st) => (
                    <article key={st.city} className="studio-card">
                      <img
                        src={`${import.meta.env.BASE_URL}${st.image}`}
                        alt={st.city}
                        loading="lazy"
                      />
                      <div style={{ padding: "28px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                          <h3 style={{ fontSize: "1.35rem", fontWeight: 800, display: "flex", alignItems: "center", gap: "8px" }}>
                            <MapPin size={18} color="var(--red)" /> {st.city}
                          </h3>
                          <LiveClock tz={st.tz} zone={st.zone} />
                        </div>
                        <div style={{ fontWeight: 600, fontSize: "0.9rem", marginBottom: "8px" }}>
                          {st.role}
                        </div>
                        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                          {st.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="faq" className="section">
              <div className="wrap">
                <div className="kicker">Client Feedback</div>
                <h2 className="h2">Trusted by Regional Leaders.</h2>
                <div className="grid-3" style={{ marginBottom: "72px" }}>
                  {TESTIMONIALS.map((t) => (
                    <blockquote key={t.author} className="card-box">
                      <p style={{ fontSize: "0.94rem", marginBottom: "16px", color: "var(--text-muted)" }}>
                        “{t.quote}”
                      </p>
                      <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{t.author}</div>
                      <div style={{ fontSize: "0.8rem", color: "var(--red)" }}>{t.role}</div>
                    </blockquote>
                  ))}
                </div>

                <div className="kicker">Frequently Asked Questions</div>
                <h2 className="h2">Everything You Need to Know.</h2>
                <div className="faq-list">
                  {FAQS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className="faq-item">
                        <button
                          type="button"
                          className="faq-btn"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            size={18}
                            style={{
                              transform: isOpen ? "rotate(180deg)" : "none",
                              transition: "transform 0.2s ease",
                            }}
                          />
                        </button>
                        {isOpen && <div className="faq-ans">{item.a}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        )}

        {/* Enterprise Quote Form */}
        {(showHome || page === "quote") && (
          <section id="quote" className="section section-soft" style={{ borderBottom: "none" }}>
            <div className="wrap quote-grid">
              <div>
                <div className="kicker">Start a Conversation</div>
                <h2 className="h2">Request a Detailed Proposal.</h2>
                <p className="lead" style={{ marginBottom: "24px" }}>
                  Select your required services and share your project scope. Your
                  inquiry goes directly to <strong>{AGENCY.email}</strong>.
                </p>
                <a
                  href={`mailto:${AGENCY.email}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    fontWeight: 700,
                    color: "var(--red)",
                  }}
                >
                  <Mail size={18} /> {AGENCY.email}
                </a>
              </div>

              <div className="card-box">
                {status === "success" ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    <CheckCircle2 size={38} color="var(--green)" />
                    <h3 style={{ fontSize: "1.4rem", fontWeight: 700 }}>
                      Proposal Request Sent to {AGENCY.email}
                    </h3>
                    <p style={{ color: "var(--text-muted)" }}>
                      Thank you, {form.name}. Our Dubai &amp; Kerala team will
                      respond within 24 hours.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ alignSelf: "flex-start" }}
                      onClick={() => setStatus("idle")}
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                      Select Services ({selectedServices.length})
                    </div>
                    <div className="chips">
                      {SERVICES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className={`chip ${
                            selectedServices.includes(s.title) ? "selected" : ""
                          }`}
                          onClick={() => toggleService(s.title)}
                        >
                          {s.title}
                        </button>
                      ))}
                    </div>

                    <div className="form-grid">
                      <input
                        className="input"
                        type="text"
                        required
                        placeholder="Full Name *"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                      <input
                        className="input"
                        type="email"
                        required
                        placeholder="Work Email *"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                      <input
                        className="input"
                        type="tel"
                        required
                        placeholder="Phone / WhatsApp *"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                      <input
                        className="input"
                        type="text"
                        placeholder="Company Name"
                        value={form.company}
                        onChange={(e) =>
                          setForm({ ...form, company: e.target.value })
                        }
                      />
                      <select
                        className="select"
                        value={form.region}
                        onChange={(e) => setForm({ ...form, region: e.target.value })}
                      >
                        <option value="Dubai, UAE">Dubai, UAE</option>
                        <option value="Kerala, India">Kerala, India</option>
                        <option value="Both UAE & Kerala">Both UAE &amp; Kerala</option>
                        <option value="International">International</option>
                      </select>
                      <select
                        className="select"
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
                      className="textarea"
                      rows={4}
                      required
                      placeholder="Project scope, timeline & goals *"
                      style={{ marginBottom: "16px" }}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />

                    {status === "error" && (
                      <div style={{ marginBottom: "12px", fontSize: "0.85rem" }}>
                        <a href={mailtoHref} style={{ color: "var(--red)", fontWeight: 600 }}>
                          Open pre-filled email to {AGENCY.email} →
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-red"
                      style={{ width: "100%" }}
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={16} /> Sending Proposal Request...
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
        )}
      </main>

      {/* Detailed Enterprise Footer */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div style={{ fontFamily: "var(--font-brand)", fontSize: "1.2rem", letterSpacing: "0.16em", color: "#ffffff", marginBottom: "10px" }}>
                {AGENCY.name}
              </div>
              <p style={{ fontSize: "0.88rem", color: "#94a3b8", marginBottom: "14px" }}>
                Digital Engineering, Performance Marketing &amp; AI Creative
                Studio partnering with businesses across Dubai, UAE and Kerala,
                India.
              </p>
              <a href={`mailto:${AGENCY.email}`} style={{ color: "var(--red)", fontWeight: 600 }}>
                {AGENCY.email}
              </a>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#ffffff", marginBottom: "12px", fontSize: "0.85rem" }}>
                Web &amp; Performance
              </div>
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.84rem" }}>
                {SERVICES.slice(0, 5).map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => navigateTo("services", s.id)}>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#ffffff", marginBottom: "12px", fontSize: "0.85rem" }}>
                Creative &amp; AI Video
              </div>
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.84rem" }}>
                {SERVICES.slice(5).map((s) => (
                  <li key={s.id}>
                    <button type="button" onClick={() => navigateTo("services", s.id)}>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#ffffff", marginBottom: "12px", fontSize: "0.85rem" }}>
                Explore Pages
              </div>
              <ul style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.84rem" }}>
                {PAGES.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => navigateTo(p.id)}>
                      {p.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div style={{ fontWeight: 700, color: "#ffffff", marginBottom: "12px", fontSize: "0.85rem" }}>
                Regional Studios
              </div>
              <div style={{ fontSize: "0.84rem", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <strong style={{ color: "#ffffff" }}>Dubai, UAE</strong>
                  <div>GCC Strategy &amp; Paid Media</div>
                  <LiveClock tz="Asia/Dubai" zone="GST" />
                </div>
                <div>
                  <strong style={{ color: "#ffffff" }}>Kerala, India</strong>
                  <div>Web Engineering &amp; AI Studio</div>
                  <LiveClock tz="Asia/Kolkata" zone="IST" />
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 SONTIX DIGITAL CONNECT. All rights reserved.</span>
            <span>Dubai, UAE • Kerala, India • {AGENCY.email}</span>
          </div>
        </div>
      </footer>

      {/* Case Study Detail Page Modal */}
      {detailCase && (
        <div className="detail-overlay" onClick={() => setDetailCase(null)}>
          <article className="detail-page-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <span className="kicker" style={{ marginBottom: 0 }}>
                Case Study • {detailCase.sector}
              </span>
              <button type="button" aria-label="Close" onClick={() => setDetailCase(null)}>
                <X size={20} />
              </button>
            </div>
            <h2 className="h2">{detailCase.title}</h2>
            <div className="case-metric" style={{ marginBottom: "6px" }}>
              {detailCase.metric}
            </div>
            <div style={{ fontWeight: 600, marginBottom: "22px", fontSize: "0.92rem" }}>
              {detailCase.metricSub}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: "4px" }}>The Challenge</h4>
                <p style={{ color: "var(--text-muted)" }}>{detailCase.challenge}</p>
              </div>
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: "4px" }}>SONTIX Solution</h4>
                <p style={{ color: "var(--text-muted)" }}>{detailCase.solution}</p>
              </div>
              <div>
                <h4 style={{ fontWeight: 700, marginBottom: "8px" }}>Disciplines Deployed</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {detailCase.services.map((s) => (
                    <span
                      key={s}
                      style={{
                        padding: "6px 12px",
                        borderRadius: "999px",
                        background: "var(--red-soft)",
                        color: "var(--red)",
                        fontSize: "0.82rem",
                        fontWeight: 600,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-red"
              onClick={() => requestServiceQuote(detailCase.services[0])}
            >
              Build a Similar System <ArrowRight size={16} />
            </button>
          </article>
        </div>
      )}
    </>
  );
}

import { ArrowRight, FileText } from 'lucide-react';
import { SERVICES, TRUST_METRICS } from '../data/agencyData';
import AmbientMotionBg from './AmbientMotionBg';

export default function Hero({ theme }) {
  const marqueeItems = [...SERVICES, ...SERVICES];

  return (
    <>
      <section id="top" className="hero">
        <AmbientMotionBg theme={theme} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-split">
            <div className="hero-top">
              <div className="section-kicker">
                <span>UAE &amp; Kerala • Digital Marketing &amp; Engineering</span>
              </div>

              <h1 className="hero-title">
                Digital Systems &amp; Performance Marketing{' '}
                <span className="hero-highlight">Built for Scale.</span>
              </h1>

              <p className="hero-desc">
                Sontix Digital Connect partners with ambitious businesses across{' '}
                <strong>Dubai, UAE</strong> and <strong>Kerala, India</strong> to
                build high-converting websites, technical SEO, Google &amp; Meta
                lead-generation funnels, and AI-powered video campaigns.
              </p>

              <div className="hero-actions">
                <a href="#quote" className="btn btn-primary">
                  <FileText size={17} /> Request a Custom Quote
                </a>
                <a href="#capabilities" className="btn btn-secondary">
                  Explore 10 Capabilities <ArrowRight size={17} />
                </a>
              </div>
            </div>

            <div className="hero-media-frame">
              <img
                src="/images/hero-dubai.jpg"
                alt="Dubai architectural skyline — Sontix Digital Connect"
                className="hero-media-img"
              />
              <div className="hero-media-overlay">
                <div className="live-pulse">
                  <span className="live-pulse-dot" />
                  <span>Dubai &amp; Kerala Studios Active</span>
                </div>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: 'var(--brand-red)',
                  }}
                >
                  SONTIX 2026
                </span>
              </div>
            </div>
          </div>

          <div className="hero-trust-strip" aria-label="Agency Highlights">
            {TRUST_METRICS.map((item) => (
              <div key={item.value} className="trust-cell">
                <div className="trust-value">{item.value}</div>
                <div className="trust-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="marquee-strip" aria-label="Core Services Ticker">
        <div className="marquee-track">
          {marqueeItems.map((service, idx) => (
            <span key={`${service.id}-${idx}`} className="marquee-item">
              <span>{service.title}</span>
              <span className="marquee-dot">●</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

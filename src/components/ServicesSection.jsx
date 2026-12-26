import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import { ServiceIcon } from './IconMapper';

export default function ServicesSection({ onRequestQuote }) {
  const [activeId, setActiveId] = useState(SERVICES[0].id);

  const activeService =
    SERVICES.find((service) => service.id === activeId) || SERVICES[0];

  return (
    <section id="capabilities" className="section section-alt">
      <div className="container">
        <div className="section-kicker">
          <span>Capabilities Architecture</span>
        </div>
        <h2 className="section-title">
          Ten Specialized Disciplines. One Accountable Partner.
        </h2>
        <p className="section-lead">
          Select any capability below to inspect its full scope, deliverables,
          and request a tailored quote for your UAE or Kerala market goals.
        </p>

        <div className="matrix-layout">
          <div className="matrix-list" role="tablist" aria-label="Sontix Services">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`matrix-item ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveId(service.id)}
                >
                  <div className="matrix-item-left">
                    <span className="matrix-num">{service.num}</span>
                    <div>
                      <div className="matrix-name">{service.title}</div>
                      <div className="matrix-cat">{service.category}</div>
                    </div>
                  </div>
                  <ChevronRight
                    size={17}
                    color={isActive ? 'var(--brand-red)' : 'var(--text-muted)'}
                  />
                </button>
              );
            })}
          </div>

          <div className="matrix-detail-card" role="tabpanel">
            <div className="detail-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="detail-icon-box">
                  <ServiceIcon name={activeService.icon} size={23} />
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--brand-red)',
                    }}
                  >
                    {activeService.num} • {activeService.category}
                  </div>
                  <h3 style={{ fontSize: '1.55rem', fontWeight: 700 }}>
                    {activeService.title}
                  </h3>
                </div>
              </div>
            </div>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {activeService.summary}
            </p>

            <div
              style={{
                marginTop: '22px',
                fontSize: '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              Scope &amp; Deliverables ({activeService.deliverables.length})
            </div>

            <div className="deliverables-list">
              {activeService.deliverables.map((item) => (
                <div key={item} className="deliverable-row">
                  <CheckCircle2
                    size={16}
                    color="var(--brand-red)"
                    style={{ flexShrink: 0, marginTop: '2px' }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                paddingTop: '20px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Target Outcome
                </div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600 }}>
                  {activeService.outcome}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onRequestQuote(activeService.title)}
              >
                Get Quote for This Service <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

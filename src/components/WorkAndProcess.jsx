import { CheckCircle2, MapPin } from 'lucide-react';
import { LOCATIONS, PROCESS_STEPS } from '../data/agencyData';

export default function WorkAndProcess() {
  return (
    <>
      <section id="locations" className="section">
        <div className="container">
          <div className="reveal">
            <div className="section-kicker">
              <span>Global Delivery Presence</span>
            </div>
            <h2 className="section-title">
              Dual Hubs Across the UAE &amp; Kerala.
            </h2>
            <p className="section-lead">
              Strategically positioned between Dubai’s fast-moving commercial
              ecosystem and Kerala’s engineering and creative talent hub.
            </p>
          </div>

          <div className="presence-grid">
            {LOCATIONS.map((loc) => (
              <article key={loc.city} className="presence-card reveal">
                <div className="presence-media">
                  <img src={loc.image} alt={`${loc.city} — ${loc.role}`} loading="lazy" />
                </div>

                <div className="presence-body">
                  <span className="presence-tag">{loc.region}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <MapPin size={20} color="var(--brand-red)" />
                    <h3 style={{ fontSize: '1.45rem', fontWeight: 700 }}>
                      {loc.city}
                    </h3>
                  </div>
                  <div
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {loc.role}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.7 }}>
                    {loc.description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      marginTop: '6px',
                      paddingTop: '16px',
                      borderTop: '1px solid var(--border-subtle)',
                    }}
                  >
                    {loc.highlights.map((item) => (
                      <div
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '0.88rem',
                        }}
                      >
                        <CheckCircle2 size={15} color="var(--brand-red)" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="section section-alt">
        <div className="container">
          <div className="reveal">
            <div className="section-kicker">
              <span>Execution Methodology</span>
            </div>
            <h2 className="section-title">
              Structured Delivery From Audit to Scale.
            </h2>
            <p className="section-lead">
              Every engagement follows a disciplined four-stage process with clear
              deliverables and monthly performance reporting.
            </p>
          </div>

          <div className="process-grid">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-card reveal">
                <div className="process-num">PHASE {item.step}</div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '10px' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

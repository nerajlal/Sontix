import { AGENCY_INFO, LOCATIONS, SERVICES } from '../data/agencyData';
import SontixLogo from './SontixLogo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#top" style={{ display: 'inline-block', marginBottom: '14px' }}>
              <SontixLogo />
            </a>
            <p
              style={{
                color: 'var(--text-secondary)',
                maxWidth: '300px',
                fontSize: '0.9rem',
                marginBottom: '14px',
              }}
            >
              {AGENCY_INFO.tagline} serving ambitious businesses across the UAE
              and Kerala.
            </p>
            <a
              href={`mailto:${AGENCY_INFO.email}`}
              style={{ color: 'var(--brand-red)', fontWeight: 600, fontSize: '0.92rem' }}
            >
              {AGENCY_INFO.email}
            </a>
          </div>

          <div>
            <div className="footer-heading">Core Capabilities</div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#capabilities" className="nav-link" style={{ fontSize: '0.85rem' }}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">Creative &amp; Video</div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {SERVICES.slice(5).map((service) => (
                <li key={service.id}>
                  <a href="#capabilities" className="nav-link" style={{ fontSize: '0.85rem' }}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">Locations</div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {LOCATIONS.map((loc) => (
                <li key={loc.city} style={{ fontSize: '0.85rem' }}>
                  <div style={{ fontWeight: 600 }}>{loc.city}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {loc.role}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {AGENCY_INFO.name} {AGENCY_INFO.subName}. All rights reserved.</span>
          <span>Dubai, UAE • Kerala, India</span>
        </div>
      </div>
    </footer>
  );
}

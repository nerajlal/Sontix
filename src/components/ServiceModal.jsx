import { CheckCircle2, X, ArrowUpRight } from 'lucide-react';
import { ServiceIcon } from './IconMapper';

export default function ServiceModal({ service, onClose, onRequestQuote }) {
  if (!service) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-service-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div className="service-icon-box" style={{ marginBottom: 0 }}>
              <ServiceIcon name={service.icon} size={22} />
            </div>
            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--accent-cyan)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
              >
                {service.category}
              </div>
              <h3
                id="modal-service-title"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  fontWeight: 700,
                }}
              >
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{
              padding: '8px',
              borderRadius: '10px',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <X size={18} />
          </button>
        </div>

        <p
          style={{
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            marginBottom: '24px',
          }}
        >
          {service.summary}
        </p>

        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 600,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '12px',
          }}
        >
          Full Scope &amp; Deliverables
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '10px',
            marginBottom: '28px',
          }}
        >
          {service.deliverables.map((item) => (
            <div key={item} className="deliverable-item">
              <CheckCircle2 size={16} className="deliverable-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            paddingTop: '20px',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <span style={{ fontSize: '0.85rem', color: '#a7f3d0', fontWeight: 600 }}>
            {service.outcome}
          </span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              onRequestQuote(service.title);
              onClose();
            }}
          >
            Add to Project Brief <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

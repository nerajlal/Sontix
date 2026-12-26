import { useState, useEffect } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { AGENCY_INFO, SERVICES } from '../data/agencyData';

const BUDGET_OPTIONS = [
  'AED 5,000 – 10,000 / ₹1L – 2.2L',
  'AED 10,000 – 25,000 / ₹2.2L – 5.5L',
  'AED 25,000 – 50,000 / ₹5.5L – 11L',
  'AED 50,000+ / Enterprise',
];

const REGION_OPTIONS = [
  'UAE (Dubai / Abu Dhabi / Sharjah)',
  'Kerala, India',
  'Both UAE & Kerala',
  'International / GCC',
];

const TIMELINE_OPTIONS = [
  'Immediate (Within 1–2 Weeks)',
  'This Month',
  '1 – 3 Months',
  'Flexible / Exploratory',
];

export default function ContactSection({ preselectedService }) {
  const [selectedServices, setSelectedServices] = useState([
    'Website Development',
  ]);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    region: REGION_OPTIONS[0],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[0],
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setSelectedServices((prev) =>
        prev.includes(preselectedService) ? prev : [...prev, preselectedService]
      );
    }
  }, [preselectedService]);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  const mailtoSubject = encodeURIComponent(
    `Quote Request: ${formState.company || formState.name || 'New Client'} (${formState.region})`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\nPhone/WhatsApp: ${formState.phone}\nCompany: ${formState.company}\nTarget Region: ${formState.region}\nEstimated Budget: ${formState.budget}\nTimeline: ${formState.timeline}\nSelected Services: ${selectedServices.join(', ')}\n\nProject Brief:\n${formState.message}`
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setStatus('error');
      setErrorMsg('Please select at least one service for your quote.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${AGENCY_INFO.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Quote Request from ${formState.name} (${formState.region})`,
            _template: 'table',
            name: formState.name,
            email: formState.email,
            phone: formState.phone || 'Not provided',
            company: formState.company || 'Not provided',
            region: formState.region,
            budget: formState.budget,
            timeline: formState.timeline,
            services: selectedServices.join(', '),
            message: formState.message,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Mail service returned an error.');
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMsg(
        'Direct submission could not reach the mail relay. You can send the pre-filled quote directly via your email app below.'
      );
    }
  };

  return (
    <section id="quote" className="section">
      <div className="container">
        <div className="section-kicker">
          <span>Request a Quote</span>
        </div>
        <h2 className="section-title">
          Tell Us About Your Project. Get a Tailored Proposal.
        </h2>
        <p className="section-lead" style={{ marginBottom: '36px' }}>
          Complete the quote form below and your requirements will be sent
          directly to <strong>{AGENCY_INFO.email}</strong>.
        </p>

        <div className="quote-layout">
          <aside className="quote-info-card">
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px' }}>
                Direct Agency Desk
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                Whether you are launching in Dubai or scaling operations from
                Kerala, our senior strategists respond within 24 hours with a
                scoped quote and timeline.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <a
                href={`mailto:${AGENCY_INFO.email}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  fontWeight: 600,
                  color: 'var(--brand-red)',
                }}
              >
                <Mail size={19} />
                <span>{AGENCY_INFO.email}</span>
              </a>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  fontSize: '0.92rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <MapPin size={19} color="var(--brand-red)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Dubai, UAE</strong>
                  <div>Strategy, Client Growth &amp; GCC Campaigns</div>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '12px',
                  fontSize: '0.92rem',
                  color: 'var(--text-secondary)',
                }}
              >
                <MapPin size={19} color="var(--brand-red)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: 'var(--text-primary)' }}>Kerala, India</strong>
                  <div>Web Engineering, Design &amp; AI Video Studio</div>
                </div>
              </div>
            </div>
          </aside>

          <div className="quote-form-card">
            {status === 'success' ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                  padding: '16px 0',
                }}
              >
                <CheckCircle2 size={40} color="var(--status-green)" />
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  Quote Request Sent to {AGENCY_INFO.email}
                </h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  Thank you, <strong>{formState.name}</strong>. Your quote request
                  for <strong>{selectedServices.join(', ')}</strong> ({formState.region})
                  has been dispatched. Our team will reply to{' '}
                  <strong>{formState.email}</strong> within 24 hours.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStatus('idle')}
                  >
                    Submit Another Quote
                  </button>
                  <a
                    href={`mailto:${AGENCY_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                    className="btn btn-primary"
                  >
                    Send Copy via Email App <Mail size={16} />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '20px' }}>
                  <span className="field-label">
                    1. Select Services Required ({selectedServices.length} selected)
                  </span>
                  <div className="service-chips">
                    {SERVICES.map((service) => {
                      const isSelected = selectedServices.includes(service.title);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          className={`service-chip ${isSelected ? 'selected' : ''}`}
                          onClick={() => toggleService(service.title)}
                        >
                          {service.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-grid">
                  <div className="field-group">
                    <label className="field-label" htmlFor="q-name">
                      Full Name *
                    </label>
                    <input
                      id="q-name"
                      type="text"
                      required
                      placeholder="e.g. Ahmed Al Mansoori"
                      className="form-input"
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="q-email">
                      Work Email *
                    </label>
                    <input
                      id="q-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      className="form-input"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="q-phone">
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="q-phone"
                      type="tel"
                      required
                      placeholder="+971 50 ... / +91 98 ..."
                      className="form-input"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="q-company">
                      Company / Brand Name
                    </label>
                    <input
                      id="q-company"
                      type="text"
                      placeholder="Your company name"
                      className="form-input"
                      value={formState.company}
                      onChange={(e) =>
                        setFormState({ ...formState, company: e.target.value })
                      }
                    />
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="q-region">
                      Target Location
                    </label>
                    <select
                      id="q-region"
                      className="form-select"
                      value={formState.region}
                      onChange={(e) =>
                        setFormState({ ...formState, region: e.target.value })
                      }
                    >
                      {REGION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="q-budget">
                      Estimated Budget
                    </label>
                    <select
                      id="q-budget"
                      className="form-select"
                      value={formState.budget}
                      onChange={(e) =>
                        setFormState({ ...formState, budget: e.target.value })
                      }
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field-group" style={{ marginBottom: '16px' }}>
                  <label className="field-label" htmlFor="q-timeline">
                    Preferred Timeline
                  </label>
                  <select
                    id="q-timeline"
                    className="form-select"
                    value={formState.timeline}
                    onChange={(e) =>
                      setFormState({ ...formState, timeline: e.target.value })
                    }
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group" style={{ marginBottom: '20px' }}>
                  <label className="field-label" htmlFor="q-message">
                    Project Scope &amp; Goals *
                  </label>
                  <textarea
                    id="q-message"
                    rows={4}
                    required
                    placeholder="Briefly describe your goals, website/campaign needs, and target audience..."
                    className="form-textarea"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                  />
                </div>

                {status === 'error' && (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      padding: '14px',
                      marginBottom: '16px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--brand-red-border)',
                      background: 'var(--brand-red-soft)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <AlertCircle size={17} color="var(--brand-red)" />
                      <span>{errorMsg}</span>
                    </div>
                    <a
                      href={`mailto:${AGENCY_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                      className="btn btn-secondary btn-sm"
                      style={{ alignSelf: 'flex-start' }}
                    >
                      Open Pre-filled Email to {AGENCY_INFO.email}
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 size={17} /> Sending Quote Request...
                    </>
                  ) : (
                    <>
                      Submit Quote Request <Send size={17} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

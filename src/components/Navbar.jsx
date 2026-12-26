import { useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { AGENCY_INFO } from '../data/agencyData';
import SontixLogo from './SontixLogo';

const NAV_ITEMS = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Locations', href: '#locations' },
  { label: 'Approach', href: '#approach' },
  { label: 'Get a Quote', href: '#quote' },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" aria-label="Sontix Digital Connect Home">
          <SontixLogo compact />
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="region-badge">
            <span className="region-dot" />
            <span>{AGENCY_INFO.regions}</span>
          </div>
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a href="#quote" className="btn btn-primary btn-sm">
            Request a Quote <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Operating in {AGENCY_INFO.regions} • {AGENCY_INFO.email}
        </span>
      </div>
    </header>
  );
}

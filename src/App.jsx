import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import WorkAndProcess from './components/WorkAndProcess';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('sontix-theme') || 'light';
  });
  const [preselectedQuoteService, setPreselectedQuoteService] = useState('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sontix-theme', theme);
  }, [theme]);

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRequestQuote = (serviceTitle) => {
    setPreselectedQuoteService(serviceTitle);
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
      quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <ServicesSection onRequestQuote={handleRequestQuote} />
        <WorkAndProcess />
        <ContactSection preselectedService={preselectedQuoteService} />
      </main>
      <Footer />
    </>
  );
}

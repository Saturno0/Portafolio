import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#experience', label: UI_COPY.nav.experience[lang] },
    { href: '#projects', label: UI_COPY.nav.projects[lang] },
    { href: '#skills', label: UI_COPY.nav.skills[lang] },
    { href: '#education', label: UI_COPY.nav.education[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  return (
    <header className="nav-wrapper">
      <nav className="container nav-inner" aria-label="Primary Navigation">
        <a href="#top" className="brand">
          <span className="brand-mark">LT</span>
          <span>{PROFILE.shortName}</span>
        </a>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <div className="lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={`lang-btn ${lang === 'es' ? 'active' : ''}`}
              onClick={() => setLang('es')}
            >
              ES
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>

          <a href="#contact" className="btn btn-primary btn-sm nav-cta-desktop">
            {UI_COPY.nav.hireMe[lang]}
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
};

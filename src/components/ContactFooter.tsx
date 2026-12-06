import React, { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';

export const ContactFooter: React.FC = () => {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <>
      <section id="contact" className="section">
        <div className="container">
          <div className="contact-box">
            <span className="eyebrow">{UI_COPY.contact.eyebrow[lang]}</span>
            <h2 className="section-title">{UI_COPY.contact.title[lang]}</h2>
            <p className="section-subtitle" style={{ maxWidth: '640px' }}>
              {UI_COPY.contact.subtitle[lang]}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Mail size={17} />
                <span>{UI_COPY.contact.sendEmail[lang]}</span>
              </a>

              <button type="button" className="btn btn-secondary" onClick={handleCopyEmail}>
                {copied ? <Check size={17} color="#38bdf8" /> : <Copy size={17} />}
                <span>{copied ? UI_COPY.contact.copied[lang] : UI_COPY.contact.copyEmail[lang]}</span>
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="contact-grid">
              <div className="contact-item">
                <span className="contact-item-label">Email</span>
                <a href={`mailto:${PROFILE.email}`} className="contact-item-value">
                  {PROFILE.email}
                </a>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">
                  <Phone size={12} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                  {UI_COPY.contact.phoneLabel[lang]}
                </span>
                <span className="contact-item-value">{PROFILE.phone}</span>
              </div>

              <div className="contact-item">
                <span className="contact-item-label">
                  <MapPin size={12} style={{ marginRight: '5px', verticalAlign: '-1px' }} />
                  {UI_COPY.contact.locationLabel[lang]}
                </span>
                <span className="contact-item-value">{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <span>{UI_COPY.footer.rights[lang]}</span>
        </div>
      </footer>
    </>
  );
};

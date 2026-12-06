import React from 'react';
import { Globe2, Layout, Server, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/portfolioData';

export const AboutExperience: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <>
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{UI_COPY.about.eyebrow[lang]}</span>
            <h2 className="section-title">{UI_COPY.about.title[lang]}</h2>
          </div>

          <div className="about-grid">
            <div className="card about-text">
              {UI_COPY.about.paragraphs[lang].map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="card">
                <h3
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    margin: '0 0 14px',
                    fontSize: '1.04rem',
                    color: 'var(--sky-300)',
                  }}
                >
                  <Globe2 size={18} />
                  <span>{UI_COPY.about.languagesTitle[lang]}</span>
                </h3>
                {UI_COPY.about.languages.map((item) => (
                  <div key={item.name.en} className="lang-row">
                    <strong>{item.name[lang]}</strong>
                    <span>{item.level[lang]}</span>
                  </div>
                ))}
              </div>

              <div className="card">
                <h3
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    margin: '0 0 14px',
                    fontSize: '1.04rem',
                    color: 'var(--sky-300)',
                  }}
                >
                  <Sparkles size={18} />
                  <span>{UI_COPY.about.softSkillsTitle[lang]}</span>
                </h3>
                <div className="pill-list">
                  {UI_COPY.about.softSkills[lang].map((skill) => (
                    <span key={skill} className="pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{UI_COPY.experience.eyebrow[lang]}</span>
            <h2 className="section-title">{UI_COPY.experience.title[lang]}</h2>
          </div>

          <div className="card exp-card">
            <div className="exp-header">
              <h3 className="exp-role">{UI_COPY.experience.role[lang]}</h3>
              <span className="exp-period">{UI_COPY.experience.period}</span>
            </div>

            <div className="exp-columns">
              <div className="exp-col">
                <h4>
                  <Layout size={18} />
                  <span>{UI_COPY.experience.frontendTitle[lang]}</span>
                </h4>
                <ul className="bullet-list">
                  {UI_COPY.experience.frontendBullets[lang].map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>

              <div className="exp-col">
                <h4>
                  <Server size={18} />
                  <ShieldCheck size={16} />
                  <span>{UI_COPY.experience.backendTitle[lang]}</span>
                </h4>
                <ul className="bullet-list">
                  {UI_COPY.experience.backendBullets[lang].map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

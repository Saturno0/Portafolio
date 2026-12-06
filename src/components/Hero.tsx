import React from 'react';
import { ArrowDownRight, FileText, Github, Linkedin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE, UI_COPY } from '../data/portfolioData';

export const Hero: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{UI_COPY.hero.status[lang]}</span>
          </div>

          <p className="hero-name">
            {PROFILE.name} — {PROFILE.role[lang]}
          </p>

          <h1 className="hero-title">
            {UI_COPY.hero.headlinePrefix[lang]}{' '}
            <span className="gradient-text">{UI_COPY.hero.headlineAccent[lang]}</span>
          </h1>

          <p className="hero-summary">{UI_COPY.hero.summary[lang]}</p>

          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
              <ArrowDownRight size={18} />
            </a>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              <FileText size={17} />
              <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
            </button>
          </div>

          <div className="hero-metrics">
            {UI_COPY.hero.metrics.map((metric) => (
              <div key={metric.value} className="metric-box">
                <span className="metric-value">{metric.value}</span>
                <span className="metric-label">{metric.label[lang]}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="hero-panel" aria-label="Developer Profile Summary">
          <div className="hero-panel-bar">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="panel-filename">lautaro.profile.ts</span>
          </div>

          <div className="hero-panel-body">
            <span className="code-line">
              <span className="c-kw">export const</span> <span className="c-key">developer</span> = {'{'}
            </span>
            <span className="code-line">
              {'  '}name: <span className="c-str">"{PROFILE.name}"</span>,
            </span>
            <span className="code-line">
              {'  '}location: <span className="c-str">"{PROFILE.location}"</span>,
            </span>
            <span className="code-line">
              {'  '}focus: [<span className="c-str">"React"</span>, <span className="c-str">"TypeScript"</span>, <span className="c-str">"Node.js"</span>, <span className="c-str">"MongoDB"</span>],
            </span>
            <span className="code-line">
              {'  '}cloud: [<span className="c-str">"AWS S3"</span>, <span className="c-str">"Firebase"</span>, <span className="c-str">"Vercel"</span>],
            </span>
            <span className="code-line">
              {'  '}education: <span className="c-str">"UTN Full Stack &amp; IT Tech"</span>,
            </span>
            <span className="code-line">
              {'  '}languages: [<span className="c-str">"ES (Native)"</span>, <span className="c-str">"EN (B2 First)"</span>],
            </span>
            <span className="code-line">
              {'}'}; <span className="c-muted">// Ready for production</span>
            </span>
          </div>

          <div className="panel-footer-links">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={16} />
              <span>GitHub ({PROFILE.githubHandle})</span>
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};

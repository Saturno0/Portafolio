import React from 'react';
import { Code2, Database, GraduationCap, Layers, Terminal } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EDUCATION, SKILL_GROUPS, UI_COPY } from '../data/portfolioData';

const groupIcons: Record<string, React.ReactNode> = {
  languages: <Code2 size={18} />,
  frontend: <Layers size={18} />,
  backend: <Terminal size={18} />,
  databases: <Database size={18} />,
};

export const SkillsEducation: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <>
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{UI_COPY.skills.eyebrow[lang]}</span>
            <h2 className="section-title">{UI_COPY.skills.title[lang]}</h2>
            <p className="section-subtitle">{UI_COPY.skills.subtitle[lang]}</p>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.id} className="card skill-group">
                <h3>
                  {groupIcons[group.id]}
                  <span>{group.label[lang]}</span>
                </h3>
                <div className="pill-list">
                  {group.items.map((item) => (
                    <span key={item} className="pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{UI_COPY.education.eyebrow[lang]}</span>
            <h2 className="section-title">{UI_COPY.education.title[lang]}</h2>
          </div>

          <div className="edu-grid">
            {EDUCATION.map((item) => (
              <article key={item.institution} className="card">
                <span className="edu-badge">
                  <GraduationCap size={13} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                  {item.badge[lang]}
                </span>
                <h3 className="edu-degree">{item.degree[lang]}</h3>
                <p className="edu-inst">{item.institution}</p>
                <p className="edu-details">{item.details[lang]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

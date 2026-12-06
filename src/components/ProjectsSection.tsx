import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS, UI_COPY, type ProjectCategory } from '../data/portfolioData';

type FilterType = 'all' | ProjectCategory;

export const ProjectsSection: React.FC = () => {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">{UI_COPY.projects.eyebrow[lang]}</span>
          <h2 className="section-title">{UI_COPY.projects.title[lang]}</h2>
          <p className="section-subtitle">{UI_COPY.projects.subtitle[lang]}</p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Project categories">
          {UI_COPY.projects.filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label[lang]}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`card project-card ${project.featured ? 'featured' : ''}`}
            >
              <div>
                <div className="project-top">
                  <span className="project-year">{project.year}</span>
                  {project.featured && (
                    <span className="featured-badge">{UI_COPY.projects.featuredBadge[lang]}</span>
                  )}
                </div>

                <h3 className="project-title">{project.title[lang]}</h3>
                <p className="project-subtitle">{project.subtitle[lang]}</p>
                <p className="project-desc">{project.description[lang]}</p>

                <ul className="bullet-list" style={{ marginBottom: '16px' }}>
                  {project.highlights[lang].map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

                {project.subProjects && (
                  <div className="subprojects-grid">
                    {project.subProjects.map((sub) => (
                      <a
                        key={sub.url}
                        href={sub.url}
                        target="_blank"
                        rel="noreferrer"
                        className="subproject-chip"
                      >
                        <strong>
                          {sub.name}
                          <ArrowUpRight size={14} color="#38bdf8" />
                        </strong>
                        <span>{sub.description[lang]}</span>
                      </a>
                    ))}
                  </div>
                )}

                <div className="tech-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={15} />
                    <span>{UI_COPY.projects.liveDemo[lang]}</span>
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <Github size={15} />
                  <span>{UI_COPY.projects.sourceCode[lang]}</span>
                </a>

                {project.secondaryGithubUrl && project.secondaryGithubLabel && (
                  <a
                    href={project.secondaryGithubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Github size={15} />
                    <span>{project.secondaryGithubLabel[lang]}</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

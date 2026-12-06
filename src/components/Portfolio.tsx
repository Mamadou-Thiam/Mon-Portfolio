import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations, type Project } from '../i18n/translations';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

function ProjectLink({ project, t }: { project: Project; t: ReturnType<typeof getTranslations> }) {
  if (!project.url) {
    return (
      <span className="text-sm text-[rgb(var(--highlight-muted))]">
        {project.context ?? t.portfolio.noDemo}
      </span>
    );
  }

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.portfolio.viewProjectAria(project.title)}
      className="link-text text-[rgb(var(--highlight-text))] hover:!text-[rgb(var(--highlight-accent))]"
    >
      {t.portfolio.viewProject}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
    </a>
  );
}

function HighlightProject({ project, index, t }: { project: Project; index: number; t: ReturnType<typeof getTranslations> }) {
  return (
    <Reveal delay={(index % 2) * 70}>
      <article className="group">
        {project.image && (
          <img
            src={project.image}
            alt={t.portfolio.coverAlt(project.title)}
            loading="lazy"
            className="w-full border border-[rgb(var(--highlight-rule)_/_0.15)] object-cover"
          />
        )}
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--highlight-accent))]">
              {String(index + 1).padStart(2, '0')} — {project.context ?? t.portfolio.categoryLabels[project.category]}
            </p>
            <h3 className="mt-2 font-display text-2xl tracking-[-0.01em] text-[rgb(var(--highlight-text))] sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <ArrowUpRight
            className="mt-1 h-5 w-5 shrink-0 text-[rgb(var(--highlight-muted))] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[rgb(var(--highlight-accent))]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-3 max-w-xl text-sm leading-[1.75] text-[rgb(var(--highlight-muted))]">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="tag border-[color:rgb(var(--highlight-muted))] text-[rgb(var(--highlight-muted))]"
            >
              {tag}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <ProjectLink project={project} t={t} />
        </div>
      </article>
    </Reveal>
  );
}

function Portfolio() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const projects = t.portfolio.items;
  const highlights = t.portfolio.highlightedProjectTitles
    .map((title) => projects.find((project) => project.title === title))
    .filter((project): project is Project => Boolean(project));
  const others = projects.filter((project) => !project.highlight);

  return (
    <section id="portfolio" className="section rule-top">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.portfolio.eyebrow}
            title={
              <>
                {t.portfolio.title[0]}<span className="italic text-accent-indigo">{t.portfolio.title[1]}</span>
              </>
            }
            subtitle={t.portfolio.subtitle}
          />
          <span className="shrink-0 text-sm text-slate-400">
            {t.portfolio.count(projects.length)}
          </span>
        </div>

        <Reveal>
          <div className="mt-14 bg-[rgb(var(--highlight-bg))] px-6 pb-10 pt-8 sm:px-10 sm:pb-14 sm:pt-10 lg:px-14">
            <div className="flex items-baseline justify-between gap-4 border-b border-[rgb(var(--highlight-rule)_/_0.15)] pb-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[rgb(var(--highlight-text))]">
                {t.portfolio.highlightTitle}
              </h3>
              <span className="shrink-0 text-xs tabular-nums text-[rgb(var(--highlight-muted))]">
                {t.portfolio.highlightCount(highlights.length)}
              </span>
            </div>

            <div className="mt-9 grid gap-x-10 gap-y-14 sm:grid-cols-2">
              {highlights.map((project, index) => (
                <HighlightProject key={project.title} project={project} index={index} t={t} />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 border-t border-[rgb(var(--rule))] pt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {t.portfolio.othersTitle}
              </h3>
              <span className="shrink-0 text-xs tabular-nums text-slate-400">
                {t.portfolio.othersCount(others.length)}
              </span>
            </div>

            <ul className="mt-6 grid border-t border-[rgb(var(--rule))] md:grid-cols-2 md:gap-x-10 xl:grid-cols-3">
              {others.map((project) => {
                const content = (
                  <>
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {project.context ?? t.portfolio.categoryLabels[project.category]}
                      </p>
                      {project.url ? (
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-indigo"
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>

                    <h4 className="mt-3 font-display text-lg leading-tight tracking-[-0.01em] text-white">
                      {project.title}
                    </h4>

                    <p className="mt-2 text-sm leading-[1.7] text-slate-400">
                      {project.description}
                    </p>

                    <p className="mt-4 text-xs leading-relaxed text-slate-500">
                      {project.tags.join(' · ')}
                    </p>

                    <span className={`mt-5 inline-flex items-center gap-2 text-sm ${project.url ? 'text-white transition-colors duration-200 group-hover:text-accent-indigo' : 'text-slate-500'}`}>
                      {project.url ? t.portfolio.viewProject : t.portfolio.localProject}
                      {project.url && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                    </span>
                  </>
                );

                return (
                  <li key={project.title} className="border-b border-[rgb(var(--rule))]">
                    {project.url ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t.portfolio.viewProjectAria(project.title)}
                        className="group flex h-full flex-col py-6"
                      >
                        {content}
                      </a>
                    ) : (
                      <article className="flex h-full flex-col py-6">
                        {content}
                      </article>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Portfolio;

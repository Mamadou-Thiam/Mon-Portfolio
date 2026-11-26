import { useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

function Skills() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const categories = t.skills.categories;
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const active = categories[activeIndex];
  const technologyCount = categories.reduce((total, category) => total + category.skills.length, 0);
  const indexLabel = (index: number) => String(index + 1).padStart(2, '0');

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = categories.length - 1;
    let next: number | null = null;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = last;

    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="skills" className="section rule-top bg-base-900/40">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t.skills.eyebrow}
            title={t.skills.title}
            subtitle={t.skills.subtitle}
          />

          <Reveal delay={140}>
            <dl className="flex shrink-0 gap-8 border-l border-[rgb(var(--rule))] pl-8">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {t.skills.statDomains}
                </dt>
                <dd className="mt-2 font-display text-4xl leading-none tabular-nums text-white">
                  {String(categories.length).padStart(2, '0')}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  {t.skills.statTechnologies}
                </dt>
                <dd className="mt-2 font-display text-4xl leading-none tabular-nums text-white">
                  {technologyCount}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={160}>
          <div className="mt-14 flex items-center gap-5 border-t border-[rgb(var(--rule))] pt-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              {t.skills.indexLabel}
            </h3>
            <span className="h-px flex-1 bg-[rgb(var(--rule))]" aria-hidden="true" />
            <span className="shrink-0 text-[11px] tabular-nums text-slate-500">
              {indexLabel(0)} — {indexLabel(categories.length - 1)}
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-10">
          <Reveal>
            <div
              role="tablist"
              aria-label={t.skills.indexLabel}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1"
            >
              {categories.map((category, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={category.title}
                    ref={(node) => { tabRefs.current[index] = node; }}
                    id={`skills-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="skills-panel"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleKeyDown(event, index)}
                    className={`group flex items-center gap-3 border-l px-4 py-3.5 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border-accent-indigo bg-base-900'
                        : 'border-[rgb(var(--rule))] hover:border-accent-indigo/50 hover:bg-base-900/50'
                    }`}
                  >
                    <span
                      className={`text-[11px] tabular-nums transition-colors duration-200 ${
                        isActive ? 'text-accent-indigo' : 'text-slate-500'
                      }`}
                    >
                      {indexLabel(index)}
                    </span>
                    <span
                      className={`min-w-0 font-display text-lg leading-tight tracking-[-0.01em] transition-colors duration-200 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'
                      }`}
                    >
                      {category.title}
                    </span>
                    <span className="ml-auto shrink-0 text-[11px] tabular-nums text-slate-500">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div
              id="skills-panel"
              role="tabpanel"
              aria-labelledby={`skills-tab-${activeIndex}`}
              tabIndex={0}
              className="border border-[rgb(var(--highlight-rule)_/_0.15)] bg-[rgb(var(--highlight-bg))] px-6 pb-9 pt-8 sm:px-10 sm:pb-12 sm:pt-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[rgb(var(--highlight-rule)_/_0.15)] pb-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgb(var(--highlight-accent))]">
                  {t.skills.domainLabel} {indexLabel(activeIndex)}
                </span>
                <span className="shrink-0 text-xs tabular-nums text-[rgb(var(--highlight-muted))]">
                  {t.skills.skillCount(active.skills.length)}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <h3 className="font-display text-3xl leading-tight tracking-[-0.02em] text-[rgb(var(--highlight-text))] sm:text-4xl">
                  {active.title}
                </h3>
                {active.note && (
                  <p className="max-w-md text-sm leading-[1.75] text-[rgb(var(--highlight-muted))]">
                    {active.note}
                  </p>
                )}
              </div>

              <ul className="mt-9 grid grid-cols-2 gap-x-6 sm:grid-cols-3 xl:grid-cols-4">
                {active.skills.map((skill, skillIndex) => (
                  <li
                    key={skill}
                    className="group flex items-baseline gap-3 border-t border-[rgb(var(--highlight-rule)_/_0.15)] py-4"
                  >
                    <span className="text-[10px] tabular-nums text-[rgb(var(--highlight-muted))]" aria-hidden="true">
                      {indexLabel(skillIndex)}
                    </span>
                    <span className="text-sm leading-snug text-[rgb(var(--highlight-text))] transition-colors duration-200 group-hover:text-[rgb(var(--highlight-accent))]">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex gap-1.5" aria-hidden="true">
                {categories.map((category, index) => (
                  <span
                    key={category.title}
                    className={`h-px flex-1 transition-colors duration-300 ${
                      index === activeIndex
                        ? 'bg-[rgb(var(--highlight-accent))]'
                        : 'bg-[rgb(var(--highlight-rule)_/_0.2)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Skills;

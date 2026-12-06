import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

function Skills() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);
  const categories = t.skills.categories;
  const technologyCount = categories.reduce((total, category) => total + category.skills.length, 0);
  const indexLabel = (index: number) => String(index + 1).padStart(2, '0');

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

        <div className="mt-14 grid border-t border-[rgb(var(--rule))] md:grid-cols-2 md:gap-x-10 xl:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal
              key={category.title}
              as="article"
              delay={index * 60}
              className="flex h-full flex-col border-b border-[rgb(var(--rule))] py-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="text-[11px] font-semibold tabular-nums text-accent-indigo" aria-hidden="true">
                  {indexLabel(index)}
                </span>
                <h3 className="font-display text-xl leading-tight tracking-[-0.01em] text-white sm:text-[1.35rem]">
                  {category.title}
                </h3>
              </div>

              {category.note && (
                <p className="mt-3 pl-7 text-sm leading-[1.75] text-slate-400">
                  {category.note}
                </p>
              )}

              <ul className="mt-5 flex flex-wrap gap-2 pl-7" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li key={skill} className="tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import SectionHeading from './ui/SectionHeading';
import Reveal from './ui/Reveal';

function About() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <section id="about" className="section rule-top">
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={
            <>
              {t.about.title[0]}<span className="italic text-accent-indigo">{t.about.title[1]}</span>{t.about.title[2]}
            </>
          }
        />

        <div>
          <Reveal>
            <div className="space-y-5 text-base leading-[1.85] text-slate-300">
              {t.about.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 border-t border-[rgb(var(--rule))]">
            {t.about.domains.map((domain, index) => (
              <Reveal key={domain.number} delay={index * 70}>
                <div className="grid gap-2 border-b border-[rgb(var(--rule))] py-5 sm:grid-cols-[3rem_1fr] sm:gap-4">
                  <span className="text-xs tabular-nums text-accent-indigo">{domain.number}</span>
                  <div>
                    <h3 className="font-display text-xl tracking-[-0.01em] text-white">{domain.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">{domain.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

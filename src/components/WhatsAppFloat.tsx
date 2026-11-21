import { profile } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { getTranslations } from '../i18n/translations';
import WhatsAppIcon from './WhatsAppIcon';

/** Bouton de contact flottant, accessible et discret, présent sur toutes les pages. */
function WhatsAppFloat() {
  const { lang } = useLanguage();
  const t = getTranslations(lang);

  return (
    <a
      href={profile.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.ariaLabel}
      title={t.whatsapp.title}
      className="fixed bottom-[calc(3.5rem_+_env(safe-area-inset-bottom)_+_1rem)] right-5 z-40 flex h-12 w-12 items-center justify-center border border-[rgb(var(--rule))] bg-base-950 text-[#1FA855] shadow-glow transition-colors duration-200 hover:border-[#1FA855] md:bottom-7 md:right-7"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  );
}

export default WhatsAppFloat;

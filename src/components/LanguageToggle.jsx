import { Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';

export function LanguageToggle({ compact = false }) {
  const { lang, toggleLang } = useApp();

  return (
    <button
      id="lang-toggle"
      type="button"
      onClick={toggleLang}
      aria-label={STRINGS.langToggle.ariaLabel}
      className={`min-h-[44px] sm:min-h-[48px] ${
        compact ? 'px-2.5 sm:px-gutter-sm' : 'px-gutter-md'
      } rounded-md bg-surface-container border border-outline flex items-center gap-gutter-xs text-on-surface hover:border-outline-bright transition-colors duration-state-change ease-state-change shrink-0`}
    >
      {!compact && (
        <Languages className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
      )}
      <span className="font-label text-xs sm:text-label-md text-on-surface whitespace-nowrap">
        {lang === 'bn' ? STRINGS.langToggle.bnLabel : STRINGS.langToggle.enLabel}
      </span>
    </button>
  );
}

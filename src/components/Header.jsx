import { Link } from 'react-router-dom';
import { ArrowLeft, Lock } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';
import { HelpButton } from './HelpButton';
import { LanguageToggle } from './LanguageToggle';

export function Header({
  backTo,
  titleBn,
  titleEn,
  showBrand = true,
  sticky = true,
  transparent = false,
}) {
  const { lang } = useApp();
  const brand = pickText(STRINGS.brand.bn, STRINGS.brand.en, lang);
  const title = titleBn && titleEn ? pickText(titleBn, titleEn, lang) : null;

  return (
    <header
      className={`${sticky ? 'sticky top-0 z-30' : ''} ${
        transparent ? '' : 'bg-surface border-b border-outline px-page-margin py-gutter-md'
      } flex items-center justify-between gap-gutter-sm`}
    >
      {backTo ? (
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Link
            to={backTo}
            aria-label="Go back"
            className="min-h-[48px] min-w-[48px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright transition-colors duration-state-change ease-state-change shrink-0"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </Link>
          {title && (
            <div className="min-w-0">
              <span className="font-headline text-title-md text-on-surface block leading-tight">
                {title.primary}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant block">
                {title.secondary}
              </span>
            </div>
          )}
        </div>
      ) : (
        showBrand && (
          <Link to="/" className="flex items-center gap-gutter-sm shrink-0">
            <div className="w-10 h-10 rounded-md bg-gradient-to-b from-primary to-primary-silver flex items-center justify-center border border-outline-bright shrink-0">
              <Lock className="w-5 h-5 text-on-primary" aria-hidden="true" />
            </div>
            <div>
              <span className="font-headline text-title-md text-on-surface block leading-none">
                {brand.primary}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant block mt-0.5">
                {brand.secondary}
              </span>
            </div>
          </Link>
        )
      )}

      <div className="flex items-center gap-gutter-sm shrink-0">
        <LanguageToggle compact={Boolean(backTo)} />
        <HelpButton />
      </div>
    </header>
  );
}

import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  AudioLines,
  Lock,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Sprout,
} from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';
import { HelpButton } from '../components/HelpButton';
import { LanguageToggle } from '../components/LanguageToggle';

export function Welcome() {
  const { lang, setRole, openHelp } = useApp();
  const navigate = useNavigate();

  const brand = pickText(STRINGS.brand.bn, STRINGS.brand.en, lang);
  const tagline = pickText(STRINGS.tagline.bn, STRINGS.tagline.en, lang);
  const rolePrompt = pickText(
    STRINGS.welcome.choosePromptBn,
    STRINGS.welcome.choosePromptEn,
    lang
  );
  const farmer = pickText(STRINGS.welcome.farmerBn, STRINGS.welcome.farmerEn, lang);
  const buyer = pickText(STRINGS.welcome.buyerBn, STRINGS.welcome.buyerEn, lang);
  const safety = pickText(STRINGS.safetyBanner.bn, STRINGS.safetyBanner.en, lang);
  const callShort = pickText(STRINGS.help.callShortBn, STRINGS.help.callShortEn, lang);
  const voiceShort = pickText(STRINGS.help.voiceShortBn, STRINGS.help.voiceShortEn, lang);

  const handleSelectRole = (chosenRole, path) => {
    setRole(chosenRole);
    navigate(path);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col justify-between px-page-margin py-gutter-lg">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-11 h-11 rounded-md bg-gradient-to-b from-primary to-primary-silver flex items-center justify-center border border-outline-bright shrink-0">
            <Lock className="w-5 h-5 text-on-primary" aria-hidden="true" />
          </div>
          <div>
            <span className="font-headline text-title-lg text-on-surface block leading-none">
              {brand.primary}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant block mt-0.5">
              {brand.secondary}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <LanguageToggle />
          <HelpButton />
        </div>
      </header>

      {/* Main Onboarding Content */}
      <main className="flex flex-col gap-gutter-xl my-gutter-xl">
        <section className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-display-lg-mobile text-on-surface text-balance">
            {tagline.primary}
          </h1>
          <p className="font-label text-body-md text-on-surface-variant text-pretty">
            {tagline.secondary}
          </p>
        </section>

        {/* Two Large Role Choice Cards */}
        <section className="flex flex-col gap-gutter-md" aria-label="Choose your role">
          <p className="font-body text-label-lg text-on-surface-variant">
            {rolePrompt.primary}{' '}
            <span className="font-label text-label-md text-on-surface-muted">
              • {rolePrompt.secondary}
            </span>
          </p>

          <button
            type="button"
            onClick={() => handleSelectRole('farmer', '/farmer')}
            className="min-h-[112px] w-full text-left rounded-lg bg-surface-container border border-outline p-gutter-lg shadow-card flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-outline-bright"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-md bg-gradient-to-b from-primary to-primary-silver border border-outline-bright flex items-center justify-center shrink-0">
                <Sprout className="w-7 h-7 text-on-primary" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {farmer.primary}
                </h2>
                <p className="font-label text-body-md text-on-surface-variant">
                  {farmer.secondary}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleSelectRole('buyer', '/market')}
            className="min-h-[112px] w-full text-left rounded-lg bg-surface-container border border-outline p-gutter-lg shadow-card flex items-center justify-between gap-gutter-md transition-colors duration-state-change ease-state-change hover:bg-surface-container-high hover:border-outline-bright"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-14 h-14 rounded-md bg-surface-container-high border border-outline-bright flex items-center justify-center shrink-0">
                <ShoppingBag className="w-7 h-7 text-on-surface" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-on-surface">
                  {buyer.primary}
                </h2>
                <p className="font-label text-body-md text-on-surface-variant">
                  {buyer.secondary}
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          </button>
        </section>

        {/* Reassuring Safety Microcopy */}
        <section className="rounded-lg bg-surface-container border border-outline p-gutter-md flex items-start gap-gutter-md">
          <ShieldCheck className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-body text-body-md text-on-surface">{safety.primary}</p>
            <p className="font-label text-label-md text-on-surface-variant">
              {safety.secondary}
            </p>
          </div>
        </section>
      </main>

      {/* Persistent Help Footer */}
      <footer className="pt-gutter-md border-t border-outline flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={openHelp}
          className="min-h-[48px] flex-1 px-gutter-md py-gutter-sm rounded-md bg-surface-container border border-outline flex items-center justify-center gap-gutter-sm text-on-surface hover:border-outline-bright transition-colors duration-state-change"
        >
          <Phone className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          <span className="flex flex-col items-start text-left">
            <span className="font-body text-label-lg text-on-surface">{callShort.primary}</span>
            <span className="font-label text-label-sm text-on-surface-variant">
              {callShort.secondary}
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={openHelp}
          className="min-h-[48px] flex-1 px-gutter-md py-gutter-sm rounded-md bg-surface-container border border-outline flex items-center justify-center gap-gutter-sm text-on-surface hover:border-outline-bright transition-colors duration-state-change"
        >
          <AudioLines className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
          <span className="flex flex-col items-start text-left">
            <span className="font-body text-label-lg text-on-surface">{voiceShort.primary}</span>
            <span className="font-label text-label-sm text-on-surface-variant">
              {voiceShort.secondary}
            </span>
          </span>
        </button>
      </footer>
    </div>
  );
}

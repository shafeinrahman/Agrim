import { useEffect, useState } from 'react';
import { ArrowRight, Headphones, Phone, Play, Volume2, X } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';

export function HelpButton({ className = '', label }) {
  const { openHelp } = useApp();

  return (
    <button
      type="button"
      onClick={openHelp}
      aria-label={label || 'Open help options'}
      className={`min-h-[48px] min-w-[48px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright transition-colors duration-state-change ease-state-change ${className}`}
    >
      <Headphones className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

export function HelpModal() {
  const { helpOpen, closeHelp, lang } = useApp();
  const [voiceActive, setVoiceActive] = useState(false);

  useEffect(() => {
    if (!helpOpen) {
      setVoiceActive(false);
    }
  }, [helpOpen]);

  useEffect(() => {
    if (!helpOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeHelp();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [helpOpen, closeHelp]);

  if (!helpOpen) return null;

  const title = pickText(STRINGS.help.titleBn, STRINGS.help.titleEn, lang);
  const callText = pickText(STRINGS.help.callFullBn, STRINGS.help.callFullEn, lang);
  const voiceText = pickText(STRINGS.help.voiceListenBn, STRINGS.help.voiceListenEn, lang);

  return (
    <div
      className="fixed inset-0 z-50 bg-surface/90 flex items-end sm:items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-title"
      onClick={closeHelp}
    >
      <div
        className="w-full max-w-md rounded-xl bg-surface-container border border-outline-bright p-gutter-lg flex flex-col gap-gutter-md shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h2 id="help-title" className="font-headline text-headline-md text-on-surface">
              {title.primary}
            </h2>
            <p className="font-label text-label-md text-on-surface-variant">
              {title.secondary}
            </p>
          </div>
          <button
            type="button"
            onClick={closeHelp}
            aria-label="Close help"
            className="min-h-[48px] min-w-[48px] rounded-md bg-surface-container-high border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <a
          href="tel:16200"
          className="min-h-[64px] rounded-md bg-gradient-to-b from-primary to-primary-silver border border-outline-bright px-gutter-md py-gutter-sm flex items-center justify-between text-on-primary hover:opacity-95 transition-opacity duration-state-change"
        >
          <div className="flex items-center gap-gutter-md">
            <Phone className="w-5 h-5 text-on-primary shrink-0" aria-hidden="true" />
            <div>
              <span className="font-body text-label-lg text-on-primary block">
                {callText.primary}
              </span>
              <span className="font-label text-label-md text-on-primary block">
                {callText.secondary}
              </span>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-on-primary shrink-0" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setVoiceActive((prev) => !prev)}
          className="min-h-[64px] rounded-md bg-surface-container-high border border-outline-bright px-gutter-md py-gutter-sm flex items-center justify-between text-on-surface hover:bg-surface-container-highest transition-colors duration-state-change"
        >
          <div className="flex items-center gap-gutter-md">
            <Volume2 className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
            <div className="text-left">
              <span className="font-body text-label-lg text-on-surface block">
                {voiceText.primary}
              </span>
              <span className="font-label text-label-md text-on-surface-variant block">
                {voiceText.secondary}
              </span>
            </div>
          </div>
          <Play className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
        </button>

        {voiceActive && (
          <div
            role="status"
            className="rounded-md bg-surface border border-outline-bright p-gutter-md flex items-start gap-gutter-sm"
          >
            <Volume2 className="w-5 h-5 text-on-surface shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-on-surface">
                {lang === 'bn' ? STRINGS.help.voicePlayingBn : STRINGS.help.voicePlayingEn}
              </p>
              <p className="font-label text-label-sm text-on-surface-variant">
                {lang === 'bn' ? STRINGS.help.voicePlayingEn : STRINGS.help.voicePlayingBn}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

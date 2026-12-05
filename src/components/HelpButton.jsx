import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Headphones, Mail, Phone, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';

// Voice help REMOVED — replaced by FAQ + call + email everywhere.
export function HelpButton({ className = '' }) {
  const { openHelp } = useApp();
  return (
    <button type="button" onClick={openHelp} aria-label="Open help"
      className={`min-h-[44px] min-w-[44px] sm:min-h-[48px] sm:min-w-[48px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright transition-colors ${className}`}>
      <Headphones className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}

export function HelpModal() {
  const { helpOpen, closeHelp, lang } = useApp();
  useEffect(() => {
    if (!helpOpen) return undefined;
    const h = (e) => { if (e.key === 'Escape') closeHelp(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [helpOpen, closeHelp]);
  if (!helpOpen) return null;
  const faqs = STRINGS.faq.slice(0, 3);
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center p-4" role="dialog" aria-modal="true" onClick={closeHelp}>
      <div className="w-full max-w-md rounded-xl bg-surface-container border border-outline p-5 flex flex-col gap-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.help.title, lang)}</h2>
            <p className="text-sm text-on-surface-variant">{tx(STRINGS.help.titleSub, lang)}</p>
          </div>
          <button type="button" onClick={closeHelp} aria-label="Close help" className="min-h-[44px] min-w-[44px] rounded-md bg-surface-container-high border border-outline flex items-center justify-center text-on-surface">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <a href="tel:16200" className="min-h-[56px] rounded-lg bg-primary text-on-primary px-4 py-2.5 flex items-center justify-between hover:opacity-95">
          <span className="flex items-center gap-3"><Phone className="w-5 h-5 shrink-0" aria-hidden="true" /><span className="font-medium">{tx(STRINGS.help.callFull, lang)}</span></span>
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
        <a href={`mailto:${STRINGS.supportEmail}`} className="min-h-[56px] rounded-lg bg-surface-container-high border border-outline px-4 py-2.5 flex items-center justify-between text-on-surface hover:border-outline-bright">
          <span className="flex items-center gap-3"><Mail className="w-5 h-5 shrink-0" aria-hidden="true" /><span className="font-medium">{STRINGS.supportEmail}</span></span>
          <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
        <div className="rounded-lg border border-outline p-4 flex flex-col gap-2">
          <p className="font-semibold text-on-surface text-sm">{tx(STRINGS.help.faqFull, lang)}</p>
          {faqs.map((f, i) => (
            <p key={i} className="text-sm text-on-surface-variant">• {lang === 'bn' ? f.qBn : f.qEn}</p>
          ))}
          <Link to="/help" onClick={closeHelp} className="text-sm font-medium text-primary underline mt-1">{tx(STRINGS.help.openHelpPage, lang)} →</Link>
        </div>
      </div>
    </div>
  );
}

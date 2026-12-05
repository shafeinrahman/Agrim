import { useState } from 'react';
import { Check, ChevronDown, ShieldCheck, Star } from 'lucide-react';
import { agencyById } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Card } from './Card';

// Shared "Awaiting Protection" section — used on Farmer home + My Deals.
// Collapsed by default at BOTH levels so it never takes over the page:
// the whole section is one collapsed row, and each contract's bids are
// collapsed inside it. Farmer expands a contract to see its bids and
// can Accept one (→ contract goes to market).
export function AwaitingProtectionSection({ contracts }) {
  const { lang, acceptBid } = useApp();
  const [sectionOpen, setSectionOpen] = useState(false);
  const [openContracts, setOpenContracts] = useState({});
  const [accepted, setAccepted] = useState({});
  if (!contracts || contracts.length === 0) return null;

  const totalBids = contracts.reduce((s, c) => s + (c.bids || []).length, 0);
  const toggleContract = (id) => setOpenContracts((p) => ({ ...p, [id]: !p[id] }));
  const expandAll = () => {
    const all = {};
    contracts.forEach((c) => { all[c.id] = true; });
    setOpenContracts(all);
  };
  const collapseAll = () => setOpenContracts({});

  return (
    <section className="flex flex-col gap-3">
      {/* Section header — the only thing visible when collapsed. */}
      <button
        type="button"
        onClick={() => setSectionOpen((o) => !o)}
        aria-expanded={sectionOpen}
        className="w-full rounded-xl bg-surface-container border border-outline p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left hover:border-outline-bright"
      >
        <span className="flex items-center gap-3 min-w-0">
          <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
          <span className="min-w-0">
            <span className="font-bold text-on-surface block truncate">{tx(STRINGS.home.awaitingProtection, lang)}</span>
            <span className="text-sm text-on-surface-variant block break-words">{tx(STRINGS.home.awaitingProtectionSub, lang)}</span>
          </span>
        </span>
        <span className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950 dark:border-amber-800">
            {formatNumber(contracts.length, lang)} {lang === 'bn' ? 'চুক্তি' : 'contracts'} • {formatNumber(totalBids, lang)} {tx(STRINGS.protection.bidsReceived, lang)}
          </span>
          <span className="text-sm font-medium text-primary hidden sm:inline">
            {sectionOpen ? tx(STRINGS.protection.hideSection, lang) : tx(STRINGS.protection.showSection, lang)}
          </span>
          <ChevronDown className={`w-5 h-5 text-on-surface-variant transition-transform ${sectionOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
        </span>
      </button>

      {sectionOpen && (
        <>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={expandAll} className="text-sm font-medium text-primary underline">{tx(STRINGS.protection.expandAll, lang)}</button>
            <span className="text-on-surface-muted" aria-hidden="true">•</span>
            <button type="button" onClick={collapseAll} className="text-sm font-medium text-primary underline">{tx(STRINGS.protection.collapseAll, lang)}</button>
          </div>
          {contracts.map((c) => {
            const isOpen = !!openContracts[c.id];
            return (
              <Card key={c.id} variant="highlight" className="flex flex-col gap-3">
                {/* Contract header — collapsed by default, click to see its bids. */}
                <button
                  type="button"
                  onClick={() => toggleContract(c.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="font-semibold text-on-surface block">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</span>
                    <span className="text-sm text-on-surface-variant block">
                      {formatUnitQuantity(c.quantityKg, lang)} • {lang === 'bn' ? c.districtBn : c.districtEn} • {lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}
                    </span>
                    <span className="text-sm font-semibold text-on-surface tabular-nums block mt-1">{tx(STRINGS.protection.contractValue, lang)}: {formatCurrency(c.quantityKg * c.pricePerKg, lang)}</span>
                  </span>
                  <span className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-medium text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950 dark:border-amber-800">
                      {(c.bids || []).length} {tx(STRINGS.protection.bidsReceived, lang)}
                    </span>
                    <span className="text-sm font-medium text-primary hidden sm:inline">
                      {isOpen ? tx(STRINGS.protection.hideBids, lang) : tx(STRINGS.protection.viewBids, lang)}
                    </span>
                    <ChevronDown className={`w-5 h-5 text-on-surface-variant transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </span>
                </button>

                {isOpen && (
                  <div className="flex flex-col gap-2">
                    {(c.bids || []).map((bid) => {
                      const agency = agencyById(bid.agencyId);
                      const isAccepted = accepted[c.id] === bid.id || c.acceptedBidId === bid.id;
                      return (
                        <div key={bid.id} className="rounded-lg bg-surface-container-high border border-outline p-3 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                          <div className="min-w-0">
                            <p className="font-medium text-on-surface flex items-center gap-1.5 flex-wrap">
                              {lang === 'bn' ? agency.bn : agency.en}
                              <span className="inline-flex items-center gap-0.5 text-xs text-amber-600"><Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />{agency.rating}</span>
                            </p>
                            <p className="text-sm text-on-surface-variant tabular-nums">
                              {tx(STRINGS.protection.feePct, lang)} {bid.feePct}% • {tx(STRINGS.protection.coverage, lang)} {formatCurrency(bid.coverage, lang)}
                            </p>
                            <p className="text-sm text-on-surface-variant">{lang === 'bn' ? bid.notesBn : bid.notesEn}</p>
                          </div>
                          {isAccepted ? (
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 dark:text-emerald-300 shrink-0"><Check className="w-4 h-4" aria-hidden="true" />{tx(STRINGS.protection.accepted, lang)}</span>
                          ) : (
                            <button type="button" onClick={() => { acceptBid(c.id, bid.id); setAccepted((p) => ({ ...p, [c.id]: bid.id })); }}
                              className="min-h-[44px] px-4 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-95 shrink-0">
                              {tx(STRINGS.protection.acceptBid, lang)}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </Card>
            );
          })}
        </>
      )}
    </section>
  );
}

import { HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pickText, useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from './Card';
import { StatusLabel } from './StatusLabel';

export function DealCard({ deal, isCompleted = false }) {
  const { lang, openHelp } = useApp();

  const title = pickText(
    `${deal.cropBn} • ${formatUnitQuantity(deal.quantityMaunds, 'bn')}`,
    `${deal.cropEn} • ${formatUnitQuantity(deal.quantityMaunds, 'en')}`,
    lang
  );
  const subtitle = pickText(
    `${deal.farmerBn} (${deal.districtBn})`,
    `${deal.farmerEn} (${deal.districtEn})`,
    lang
  );

  const amount = formatCurrency(deal.totalAmount, lang);

  const dateLine = isCompleted
    ? lang === 'bn'
      ? `${STRINGS.myDeals.completedPrefixBn}: ${deal.deliveryShortBn} • ${deal.deliveryShortEn}`
      : `${STRINGS.myDeals.completedPrefixEn}: ${deal.deliveryShortEn} • ${deal.deliveryShortBn}`
    : lang === 'bn'
      ? `${STRINGS.marketplace.deliveryPrefixBn}: ${deal.deliveryShortBn} • ${deal.deliveryShortEn}`
      : `${STRINGS.marketplace.deliveryPrefixEn}: ${deal.deliveryShortEn} • ${deal.deliveryShortBn}`;

  const needHelp = pickText(STRINGS.help.needHelpBn, STRINGS.help.needHelpEn, lang);
  const ctaText = isCompleted
    ? pickText(STRINGS.myDeals.receiptBn, STRINGS.myDeals.receiptEn, lang)
    : pickText(STRINGS.myDeals.detailsBn, STRINGS.myDeals.detailsEn, lang);

  return (
    <Card className="flex flex-col gap-gutter-md">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="min-w-0">
          <h2 className="font-title text-title-lg text-on-surface">{title.primary}</h2>
          <p className="font-label text-label-sm text-on-surface-variant">
            {lang === 'bn'
              ? `${deal.cropEn} • ${subtitle.secondary}`
              : `${deal.cropBn} • ${subtitle.secondary}`}
          </p>
        </div>
        <StatusLabel status={deal.status} bilingual />
      </header>

      <div className="flex items-baseline justify-between gap-gutter-sm flex-wrap">
        <span className="font-headline text-headline-md text-on-surface tabular-nums">
          {amount}
        </span>
        <span className="font-label text-label-md text-on-surface-variant">{dateLine}</span>
      </div>

      <footer className="pt-gutter-sm border-t border-outline flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={openHelp}
          className="min-h-[48px] flex items-center gap-gutter-xs text-on-surface-variant hover:text-on-surface transition-colors duration-state-change"
        >
          <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="font-body text-label-sm underline">
            {needHelp.primary} • {needHelp.secondary}
          </span>
        </button>

        <Link
          to={`/deal/${deal.id}`}
          className="min-h-[48px] px-gutter-md rounded-md bg-surface-container-high border border-outline flex flex-col items-center justify-center text-on-surface hover:border-outline-bright transition-colors duration-state-change shrink-0"
        >
          <span className="font-body text-label-md leading-tight">{ctaText.primary}</span>
          <span className="font-label text-label-sm text-on-surface-variant leading-tight">
            {ctaText.secondary}
          </span>
        </Link>
      </footer>
    </Card>
  );
}

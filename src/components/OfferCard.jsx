import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pickText, useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from './Card';
import { CropIcon } from './CropIcon';
import { StatusLabel } from './StatusLabel';

export function OfferCard({ offer }) {
  const { lang } = useApp();

  const title = pickText(
    `${offer.cropBn} • ${offer.farmerBn} (${offer.districtBn})`,
    `${offer.cropEn} • ${offer.farmerEn} • ${offer.districtEn}`,
    lang
  );

  const primaryPrice = `${formatCurrency(offer.pricePerMaund, lang)} / ${
    lang === 'bn' ? 'মণ' : 'maund'
  }`;
  const altLang = lang === 'bn' ? 'en' : 'bn';
  const secondaryMeta = `${formatCurrency(offer.pricePerMaund, altLang)} / ${
    altLang === 'bn' ? 'মণ' : 'maund'
  } • ${formatUnitQuantity(offer.quantityMaunds, lang)} (${formatUnitQuantity(
    offer.quantityMaunds,
    altLang
  )})`;

  const deliveryText =
    lang === 'bn'
      ? `${STRINGS.marketplace.deliveryPrefixBn}: ${offer.deliveryShortBn} • ${offer.deliveryShortEn}`
      : `${STRINGS.marketplace.deliveryPrefixEn}: ${offer.deliveryShortEn} • ${offer.deliveryShortBn}`;

  const viewLabel = pickText(STRINGS.marketplace.viewBtnBn, STRINGS.marketplace.viewBtnEn, lang);

  return (
    <Card className="flex flex-col gap-gutter-md">
      <header className="flex items-start justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-md min-w-0">
          <div className="w-12 h-12 rounded-md bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
            <CropIcon cropId={offer.cropId} className="w-6 h-6 text-on-surface" />
          </div>
          <div className="min-w-0">
            <h3 className="font-title text-title-lg text-on-surface">{title.primary}</h3>
            <p className="font-label text-label-sm text-on-surface-variant">{title.secondary}</p>
          </div>
        </div>
        {offer.verified && <StatusLabel status="verified" />}
      </header>

      <div className="flex items-baseline justify-between gap-gutter-sm">
        <div>
          <p className="font-headline text-headline-md text-on-surface tabular-nums">
            {primaryPrice}
          </p>
          <p className="font-label text-label-md text-on-surface-variant tabular-nums">
            {secondaryMeta}
          </p>
        </div>
      </div>

      <footer className="pt-gutter-sm border-t border-outline flex items-center justify-between gap-gutter-sm">
        <span className="font-label text-label-md text-on-surface-variant">{deliveryText}</span>
        <Link
          to={`/deal/${offer.id}`}
          className="min-h-[48px] px-gutter-md rounded-md bg-gradient-to-b from-primary to-primary-silver border border-outline-bright flex items-center gap-gutter-xs text-on-primary hover:opacity-95 transition-opacity duration-state-change shrink-0"
        >
          <span className="font-body text-label-lg text-on-primary">{viewLabel.primary}</span>
          <ArrowRight className="w-4 h-4 text-on-primary" aria-hidden="true" />
        </Link>
      </footer>
    </Card>
  );
}

import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Card } from './Card';
import { CropIcon } from './CropIcon';
import { StatusLabel } from './StatusLabel';
import { changePct } from './PriceChart';

export function OfferCard({ offer }) {
  const { lang } = useApp();
  const chg = changePct(offer.history?.slice(-8) || []);
  const name = lang === 'bn' ? `${offer.cropBn} (${offer.varietyBn})` : `${offer.cropEn} (${offer.varietyEn})`;
  return (
    <Card className="flex flex-col gap-3 hover:border-outline-bright transition-colors">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
            <CropIcon cropId={offer.cropId} className="w-6 h-6 text-on-surface" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-on-surface leading-snug line-clamp-3">{name}</h3>
            <p className="text-sm text-on-surface-variant leading-snug">
              {lang === 'bn' ? offer.farmerBn : offer.farmerEn} • {lang === 'bn' ? offer.districtBn : offer.districtEn}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          {offer.verified && <StatusLabel status="verified" />}
          {offer.cropType === 'processed' && <span className="inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-medium shrink-0 whitespace-nowrap text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-950 dark:border-violet-800">{tx(STRINGS.crops.processed, lang)}</span>}
        </div>
      </header>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xl font-bold text-on-surface tabular-nums">
            {formatCurrency(offer.currentPricePerKg, lang)}
            <span className="text-sm font-normal text-on-surface-variant"> /{lang === 'bn' ? 'কেজি' : 'kg'}</span>
          </p>
          <p className="text-sm text-on-surface-variant tabular-nums">
            {tx(STRINGS.dealDetails.priceLabel, lang)}: {formatCurrency(offer.pricePerKg, lang)}/{lang === 'bn' ? 'কেজি' : 'kg'}
          </p>
          <p className="text-sm font-semibold text-on-surface tabular-nums mt-0.5">
            {formatUnitQuantity(offer.quantityKg, lang)} • {tx(STRINGS.dealDetails.totalPrefix, lang)}: {formatCurrency(offer.quantityKg * offer.pricePerKg, lang)}
          </p>
        </div>
        <span className={`text-sm font-semibold tabular-nums shrink-0 ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
          {chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%
        </span>
      </div>
      <footer className="pt-3 border-t border-outline flex items-center justify-between gap-3">
        <span className="text-sm text-on-surface-variant">
          {tx(STRINGS.common.delivery, lang)}: {lang === 'bn' ? offer.deliveryShortBn : offer.deliveryShortEn}
        </span>
        <Link to={`/deal/${offer.id}`} className="min-h-[44px] px-4 rounded-lg bg-primary text-on-primary flex items-center gap-1.5 text-sm font-medium hover:opacity-95 shrink-0">
          {tx(STRINGS.marketplace.viewBtn, lang)} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </footer>
    </Card>
  );
}

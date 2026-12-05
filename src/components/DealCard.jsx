import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Card } from './Card';
import { StatusLabel } from './StatusLabel';
import { PriceChart, slicePeriod } from './PriceChart';

export function profitOf(deal) {
  if (!deal.purchasePricePerKg) return null;
  const perKg = deal.currentPricePerKg - deal.purchasePricePerKg;
  const total = perKg * deal.quantityKg;
  const pct = (perKg / deal.purchasePricePerKg) * 100;
  return { perKg, total, pct };
}

export function DealCard({ deal, isCompleted = false, period = '3M' }) {
  const { lang } = useApp();
  const profit = profitOf(deal);
  const name = lang === 'bn' ? `${deal.cropBn} (${deal.varietyBn})` : `${deal.cropEn} (${deal.varietyEn})`;
  const total = deal.quantityMaunds * deal.pricePerMaund;
  return (
    <Card className="flex flex-col gap-3">
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-semibold text-on-surface">{name}</h2>
          <p className="text-sm text-on-surface-variant">
            {lang === 'bn' ? deal.farmerBn : deal.farmerEn} ({lang === 'bn' ? deal.districtBn : deal.districtEn}) • {formatUnitQuantity(deal.quantityMaunds, lang)}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <StatusLabel status={deal.status} />
          {deal.cropType === 'processed' && <span className="inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-medium shrink-0 whitespace-nowrap text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-950 dark:border-violet-800">{tx(STRINGS.crops.processed, lang)}</span>}
        </div>
      </header>
      <PriceChart series={slicePeriod(deal.history, period)} height={64} className="w-full" />
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-lg bg-surface-container-high border border-outline p-2">
          <p className="text-[11px] text-on-surface-variant">{tx(STRINGS.myDeals.boughtAt, lang)}</p>
          <p className="font-semibold text-on-surface tabular-nums text-sm">{deal.purchasePricePerKg ? formatCurrency(deal.purchasePricePerKg, lang) : '—'}</p>
        </div>
        <div className="rounded-lg bg-surface-container-high border border-outline p-2">
          <p className="text-[11px] text-on-surface-variant">{tx(STRINGS.myDeals.currentPrice, lang)}</p>
          <p className="font-semibold text-on-surface tabular-nums text-sm">{formatCurrency(deal.currentPricePerKg, lang)}</p>
        </div>
        <div className={`rounded-lg border p-2 ${profit && profit.total >= 0 ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950 dark:border-emerald-800' : 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800'}`}>
          <p className="text-[11px] text-on-surface-variant">{tx(STRINGS.myDeals.profitLoss, lang)}</p>
          <p className={`font-semibold tabular-nums text-sm ${profit && profit.total >= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            {profit ? `${profit.total >= 0 ? '+' : ''}${formatCurrency(profit.total, lang)} (${profit.pct.toFixed(1)}%)` : '—'}
          </p>
        </div>
      </div>
      <footer className="pt-3 border-t border-outline flex items-center justify-between gap-3">
        <span className="font-bold text-on-surface tabular-nums">{formatCurrency(total, lang)}</span>
        <Link to={`/deal/${deal.id}`} className="min-h-[44px] px-4 rounded-lg bg-surface-container-high border border-outline flex items-center text-sm font-medium text-on-surface hover:border-outline-bright">
          {tx(isCompleted ? STRINGS.myDeals.receipt : STRINGS.myDeals.details, lang)}
        </Link>
      </footer>
    </Card>
  );
}

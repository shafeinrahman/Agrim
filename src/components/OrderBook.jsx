import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, tx, STRINGS } from '../i18n/strings';

// Dummy market-depth / order book (demo only — indicative orders, no backend).
// Deterministic per contract so it is stable across reloads.
export function OrderBook({ contract }) {
  const { lang } = useApp();
  const { bids, asks } = useMemo(() => {
    let seed = 0;
    for (const ch of contract.id) seed = (seed * 31 + ch.charCodeAt(0)) % 100000;
    const rand = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    const p = contract.currentPricePerKg;
    const mk = (side) => Array.from({ length: 5 }, (_, i) => ({
      price: Math.round(p * (side === 'bid' ? 1 - 0.004 * (i + 1) : 1 + 0.004 * (i + 1)) * 100) / 100,
      qty: (2 + Math.floor(rand() * 18)) * 50,
    }));
    return { bids: mk('bid'), asks: mk('ask') };
  }, [contract.id, contract.currentPricePerKg]);

  const maxQty = Math.max(...bids.map((b) => b.qty), ...asks.map((a) => a.qty));
  const row = (o, side) => (
    <div key={o.price} className="relative flex items-center justify-between gap-1 px-2 sm:px-3 py-1.5 text-xs sm:text-sm min-w-0">
      <span className="absolute inset-y-0 left-0 opacity-10" style={{ width: `${(o.qty / maxQty) * 100}%`, background: side === 'bid' ? '#16a34a' : '#dc2626' }} aria-hidden="true" />
      <span className={`relative font-semibold tabular-nums ${side === 'bid' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{formatCurrency(o.price, lang)}</span>
      <span className="relative text-on-surface-variant tabular-nums">{formatNumber(o.qty, lang)} {lang === 'bn' ? 'কেজি' : 'kg'}</span>
    </div>
  );

  return (
    <div className="min-w-0 w-full rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
      <div>
        <h3 className="font-bold text-on-surface">{tx(STRINGS.orderBook.title, lang)}</h3>
        <p className="text-xs text-on-surface-muted">{tx(STRINGS.orderBook.demoNote, lang)}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 px-2 sm:px-3 pb-1">{tx(STRINGS.orderBook.bids, lang)}</p>
          <div className="rounded-lg bg-surface border border-outline overflow-hidden divide-y divide-[var(--color-outline)]">{bids.map((b) => row(b, 'bid'))}</div>
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-red-600 dark:text-red-400 px-2 sm:px-3 pb-1">{tx(STRINGS.orderBook.asks, lang)}</p>
          <div className="rounded-lg bg-surface border border-outline overflow-hidden divide-y divide-[var(--color-outline)]">{asks.map((a) => row(a, 'ask'))}</div>
        </div>
      </div>
    </div>
  );
}

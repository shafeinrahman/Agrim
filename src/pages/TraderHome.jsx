import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Bell, CalendarDays, LineChart, Star, Store, TrendingDown, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS, formatCurrency, formatNumber, formatUnitQuantity } from '../i18n/strings';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { StatusLabel } from '../components/StatusLabel';
import { changePct } from '../components/PriceChart';
import { profitOf } from '../components/DealCard';
import { WatchStar } from '../components/WatchStar';

// Trader dashboard: portfolio, movers, most active, settlements, watchlist, alerts.
export function TraderHome() {
  const { lang, contracts, tradable, watchlist, alerts } = useApp();
  const held = contracts.filter((c) => c.holderId === 'rahim' && c.status === 'held');
  const completedMine = contracts.filter((c) => c.holderId === 'rahim' && c.status === 'completed');
  const shown = held.slice(0, 3);
  const portfolioValue = held.reduce((s, c) => s + c.quantityKg * c.currentPricePerKg, 0);
  const unrealised = held.reduce((s, c) => s + (profitOf(c)?.total || 0), 0);
  const realised = completedMine.reduce((s, c) => s + (profitOf(c)?.total || 0), 0);
  const totalProfit = unrealised + realised;
  const marginUsed = Math.round(portfolioValue * 0.2);
  const cashAvailable = 250000 - marginUsed; // demo cash balance
  const wins = [...held, ...completedMine].filter((c) => (profitOf(c)?.total || 0) >= 0).length;
  const allMine = [...held, ...completedMine];
  const winRate = allMine.length ? Math.round((wins / allMine.length) * 100) : 0;
  const best = [...allMine].sort((a, b) => (profitOf(b)?.total || 0) - (profitOf(a)?.total || 0))[0];
  const worst = [...allMine].sort((a, b) => (profitOf(a)?.total || 0) - (profitOf(b)?.total || 0))[0];

  const movers = useMemo(() => [...tradable].sort((a, b) => Math.abs(changePct(b.history.slice(-8))) - Math.abs(changePct(a.history.slice(-8)))).slice(0, 3), [tradable]);
  const gainers = useMemo(() => [...tradable].sort((a, b) => changePct(b.history.slice(-8)) - changePct(a.history.slice(-8))).slice(0, 3), [tradable]);
  const losers = useMemo(() => [...tradable].sort((a, b) => changePct(a.history.slice(-8)) - changePct(b.history.slice(-8))).slice(0, 3), [tradable]);
  const mostActive = useMemo(() => [...tradable].sort((a, b) => (b.volume || 0) - (a.volume || 0)).slice(0, 3), [tradable]);
  const upcoming = useMemo(() => [...contracts].filter((c) => c.status !== 'completed' && c.status !== 'awaiting-protection')
    .sort((a, b) => new Date(a.deliveryDate) - new Date(b.deliveryDate)).slice(0, 5), [contracts]);
  const watchedContracts = contracts.filter((c) => watchlist.includes(c.id));
  const allocation = useMemo(() => {
    const by = {};
    held.forEach((c) => { by[c.cropId] = by[c.cropId] || { bn: c.cropBn, en: c.cropEn, value: 0 }; by[c.cropId].value += c.quantityKg * c.currentPricePerKg; });
    return Object.values(by).sort((a, b) => b.value - a.value);
  }, [held]);
  const allocMax = allocation[0]?.value || 1;

  const moverRow = (c) => {
    const chg = changePct(c.history.slice(-8));
    return (
      <Link key={c.id} to={`/deal/${c.id}`} className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between hover:border-outline-bright">
        <span className="flex items-center gap-3 min-w-0">
          <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface shrink-0" />
          <span className="min-w-0">
            <span className="font-medium text-on-surface block truncate">{lang === 'bn' ? c.cropBn : c.cropEn} • {lang === 'bn' ? c.varietyBn : c.varietyEn}</span>
            <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
          </span>
        </span>
        <span className={`text-sm font-semibold tabular-nums shrink-0 ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <TickerStrip />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-6">
        <section>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.home.traderWelcome, lang)}</h1>
          <p className="text-on-surface-variant">{lang === 'bn' ? 'আপনার পোর্টফোলিও ও ট্রেডিং বাজার' : 'Your portfolio and the trading market'}</p>
        </section>

        {/* Portfolio summary */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.home.portfolioValue, lang)}</p>
            <p className="font-bold text-on-surface tabular-nums text-base sm:text-xl">{formatCurrency(portfolioValue, lang)}</p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.home.totalProfit, lang)}</p>
            <p className={`font-bold tabular-nums text-base sm:text-xl ${totalProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {totalProfit >= 0 ? '+' : ''}{formatCurrency(totalProfit, lang)}
            </p>
            <p className="text-[11px] text-on-surface-variant tabular-nums">{tx(STRINGS.myDeals.realised, lang)} {realised >= 0 ? '+' : ''}{formatCurrency(realised, lang)} • {tx(STRINGS.myDeals.unrealised, lang)} {unrealised >= 0 ? '+' : ''}{formatCurrency(unrealised, lang)}</p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.home.cashAvailable, lang)}</p>
            <p className="font-bold text-on-surface tabular-nums text-base sm:text-xl">{formatCurrency(Math.max(0, cashAvailable), lang)}</p>
            <p className="text-[11px] text-on-surface-variant">{tx(STRINGS.home.openPositions, lang)}: {formatNumber(held.length, lang)} • {tx(STRINGS.myDeals.winRate, lang)} {formatNumber(winRate, lang)}%</p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.myDeals.bestContract, lang)} / {tx(STRINGS.myDeals.worstContract, lang)}</p>
            <p className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums text-sm sm:text-base">{best ? `${lang === 'bn' ? best.cropBn : best.cropEn} +${formatCurrency(profitOf(best)?.total || 0, lang)}` : '—'}</p>
            <p className="font-bold text-red-600 dark:text-red-400 tabular-nums text-sm sm:text-base">{worst ? `${lang === 'bn' ? worst.cropBn : worst.cropEn} ${formatCurrency(profitOf(worst)?.total || 0, lang)}` : '—'}</p>
          </Card>
        </section>

        {/* Allocation by produce */}
        {allocation.length > 0 && (
          <section className="flex flex-col gap-3">
            <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.home.allocation, lang)}</h2>
            <Card className="flex flex-col gap-2">
              {allocation.map((a) => (
                <div key={a.en} className="flex items-center gap-2 sm:gap-3 text-sm min-w-0">
                  <span className="w-20 sm:w-24 shrink-0 text-on-surface truncate">{lang === 'bn' ? a.bn : a.en}</span>
                  <div className="flex-1 min-w-0 h-3 rounded-full bg-surface-container-high border border-outline overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${Math.max(4, (a.value / allocMax) * 100)}%` }} />
                  </div>
                  <span className="w-20 sm:w-24 text-right font-semibold text-on-surface tabular-nums shrink-0">{formatCurrency(a.value, lang)}</span>
                </div>
              ))}
            </Card>
          </section>
        )}

        {/* Watchlist */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-on-surface flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" aria-hidden="true" />{tx(STRINGS.watchlist.title, lang)} ({formatNumber(watchedContracts.length, lang)})</h2>
            <Link to="/trade" className="text-sm font-medium text-primary underline">{tx(STRINGS.home.quickTrade, lang)} →</Link>
          </div>
          {watchedContracts.length === 0 ? (
            <Card><p className="text-on-surface-variant text-sm">{tx(STRINGS.watchlist.empty, lang)}</p></Card>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {watchedContracts.slice(0, 3).map((c) => {
                const chg = changePct(c.history.slice(-8));
                return (
                  <Link key={c.id} to={`/deal/${c.id}`} className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between hover:border-outline-bright">
                    <span className="flex items-center gap-3 min-w-0">
                      <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface shrink-0" />
                      <span className="min-w-0">
                        <span className="font-medium text-on-surface block truncate">{lang === 'bn' ? c.cropBn : c.cropEn} • {lang === 'bn' ? c.varietyBn : c.varietyEn}</span>
                        <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                      </span>
                    </span>
                    <span className={`text-sm font-semibold tabular-nums shrink-0 ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</span>
                  </Link>
                );
              })}
            </div>
          )}
          {alerts.length > 0 && (
            <Card variant="subtle" className="flex flex-col gap-1.5">
              <p className="text-sm font-semibold text-on-surface flex items-center gap-2"><Bell className="w-4 h-4 text-primary" aria-hidden="true" />{tx(STRINGS.alerts.active, lang)} ({formatNumber(alerts.length, lang)})</p>
              {alerts.slice(0, 3).map((a) => (
                <p key={a.id} className="text-sm text-on-surface-variant">{a.label} • {a.direction === 'above' ? '▲' : '▼'} {formatCurrency(a.target, lang)}/kg</p>
              ))}
            </Card>
          )}
        </section>

        {/* Held contracts */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.home.currentContracts, lang)}</h2>
            <Link to="/deals" className="text-sm font-medium text-primary underline">{tx(STRINGS.common.viewAll, lang)} →</Link>
          </div>
          {shown.length === 0 && <Card><p className="text-on-surface-variant">{tx(STRINGS.home.noContracts, lang)}</p></Card>}
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((c) => {
              const profit = profitOf(c);
              return (
                <Card key={c.id} className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                        <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-on-surface truncate">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</h3>
                        <p className="text-sm text-on-surface-variant tabular-nums">{formatUnitQuantity(c.quantityKg, lang)} • {tx(STRINGS.dealDetails.totalPrefix, lang)}: {formatCurrency(c.quantityKg * c.currentPricePerKg, lang)} • {lang === 'bn' ? c.districtBn : c.districtEn}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0"><WatchStar contractId={c.id} size="sm" /><StatusLabel status={c.status} /></div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-lg text-on-surface tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}<span className="text-sm font-normal text-on-surface-variant"> /kg</span></span>
                    {profit && (
                      <span className={`text-sm font-semibold tabular-nums ${profit.total >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                        {profit.total >= 0 ? '+' : ''}{formatCurrency(profit.total, lang)}
                      </span>
                    )}
                  </div>
                  <Link to={`/deal/${c.id}`} className="text-sm font-medium text-primary underline">{tx(STRINGS.myDeals.details, lang)} →</Link>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Gainers / losers / most active */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface flex items-center gap-2"><TrendingUp className="w-5 h-5 text-emerald-600" aria-hidden="true" />{tx(STRINGS.trading.gainersList, lang)}</h2>
            {gainers.map(moverRow)}
          </div>
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface flex items-center gap-2"><TrendingDown className="w-5 h-5 text-red-600" aria-hidden="true" />{tx(STRINGS.trading.losersList, lang)}</h2>
            {losers.map(moverRow)}
          </div>
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface">{tx(STRINGS.home.mostActive, lang)}</h2>
            {mostActive.map((c) => (
              <Link key={c.id} to={`/deal/${c.id}`} className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between hover:border-outline-bright">
                <span className="flex items-center gap-3 min-w-0">
                  <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface shrink-0" />
                  <span className="min-w-0">
                    <span className="font-medium text-on-surface block truncate">{lang === 'bn' ? c.cropBn : c.cropEn} • {lang === 'bn' ? c.varietyBn : c.varietyEn}</span>
                    <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                  </span>
                </span>
                <span className="text-sm font-semibold text-on-surface tabular-nums shrink-0">{lang === 'bn' ? 'লেনদেন' : 'Vol'} {formatNumber(c.volume || 0, lang)}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Upcoming settlements / expiries */}
        <section className="flex flex-col gap-3">
          <h2 className="font-bold text-lg text-on-surface flex items-center gap-2"><CalendarDays className="w-5 h-5 text-primary" aria-hidden="true" />{tx(STRINGS.home.upcomingSettlements, lang)}</h2>
          <Card className="flex flex-col gap-2">
            {upcoming.map((c) => {
              const days = Math.max(0, Math.round((new Date(c.deliveryDate) - new Date('2027-02-01T00:00:00')) / 86400000));
              return (
                <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-3 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm hover:text-primary">
                  <span className="text-on-surface truncate">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`} • {lang === 'bn' ? c.districtBn : c.districtEn}</span>
                  <span className="text-on-surface-variant tabular-nums shrink-0">{lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn} • {formatNumber(days, lang)} {tx(STRINGS.common.daysLeft, lang)}</span>
                </Link>
              );
            })}
          </Card>
        </section>

        <section className="grid gap-3 sm:grid-cols-3">
          <Link to="/market" className="rounded-xl bg-surface-container border border-outline p-4 flex items-center gap-3 hover:border-outline-bright">
            <Store className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span><span className="font-medium text-on-surface block">{tx(STRINGS.nav.offers, lang)}</span><span className="text-sm text-on-surface-variant">{tx(STRINGS.marketplace.titleSub, lang)}</span></span>
          </Link>
          <Link to="/trade" className="rounded-xl bg-surface-container border border-outline p-4 flex items-center gap-3 hover:border-outline-bright">
            <ArrowLeftRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span><span className="font-medium text-on-surface block">{tx(STRINGS.nav.trade, lang)}</span><span className="text-sm text-on-surface-variant">{tx(STRINGS.trading.titleSub, lang)}</span></span>
          </Link>
          <Link to="/prices" className="rounded-xl bg-surface-container border border-outline p-4 flex items-center gap-3 hover:border-outline-bright">
            <LineChart className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
            <span><span className="font-medium text-on-surface block">{tx(STRINGS.nav.prices, lang)}</span><span className="text-sm text-on-surface-variant">{tx(STRINGS.prices.titleSub, lang)}</span></span>
          </Link>
        </section>
      </main>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, tx, STRINGS } from '../i18n/strings';
import { DealCard, profitOf } from '../components/DealCard';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { AwaitingProtectionSection } from '../components/Protection';

const PERIODS = ['1D', '1W', '1M', '3M', 'All'];

export function MyDeals() {
  const { lang, deals, awaiting, role, contracts } = useApp();
  const [activeTab, setActiveTab] = useState('active');
  const [period, setPeriod] = useState('3M');

  // Role-aware lists: farmer sees their own contracts, trader sees what they hold.
  const mine = role === 'farmer'
    ? deals.filter((d) => d.farmerId === 'karim')
    : role === 'trader'
      ? deals.filter((d) => d.holderId === 'rahim')
      : deals;
  const activeDeals = mine.filter((d) => d.tab === 'active');
  const completedDeals = mine.filter((d) => d.tab === 'completed');
  const list = activeTab === 'active' ? activeDeals : completedDeals;
  // Farmer: contracts posted but NOT bought yet (listed / awaiting a buyer).
  const listedAwaiting = role === 'farmer' ? contracts.filter((c) => c.farmerId === 'karim' && c.status === 'available') : [];

  const totals = useMemo(() => {
    const value = activeDeals.reduce((s, c) => s + c.quantityKg * c.currentPricePerKg, 0);
    const unrealised = activeDeals.reduce((s, c) => s + (profitOf(c)?.total || 0), 0);
    const realised = completedDeals.reduce((s, c) => s + (profitOf(c)?.total || 0), 0);
    return { value, profit: unrealised + realised, unrealised, realised };
  }, [activeDeals, completedDeals]);

  const plList = [...mine].filter((c) => profitOf(c));
  const best = [...plList].sort((a, b) => (profitOf(b)?.total || 0) - (profitOf(a)?.total || 0))[0];
  const worst = [...plList].sort((a, b) => (profitOf(a)?.total || 0) - (profitOf(b)?.total || 0))[0];
  const wins = plList.filter((c) => (profitOf(c)?.total || 0) >= 0).length;
  const winRate = plList.length ? Math.round((wins / plList.length) * 100) : 0;

  const allocation = useMemo(() => {
    const by = {};
    activeDeals.forEach((c) => { by[c.cropId] = by[c.cropId] || { bn: c.cropBn, en: c.cropEn, value: 0 }; by[c.cropId].value += c.quantityKg * c.currentPricePerKg; });
    return Object.values(by).sort((a, b) => b.value - a.value);
  }, [activeDeals]);
  const allocMax = allocation[0]?.value || 1;

  const recent = useMemo(() => [...mine].sort((a, b) => new Date(b.deliveryDate) - new Date(a.deliveryDate)).slice(0, 5), [mine]);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <TickerStrip />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-5">
        <div>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.myDeals.title, lang)}</h1>
          <p className="text-on-surface-variant">{tx(STRINGS.myDeals.titleSub, lang)}</p>
        </div>

        {/* P/L summary — prominent for traders, useful for farmers too */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.myDeals.totalValue, lang)}</p>
            <p className="font-bold text-lg sm:text-xl text-on-surface tabular-nums">{formatCurrency(totals.value, lang)}</p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.myDeals.profitLoss, lang)}</p>
            <p className={`font-bold text-lg sm:text-xl tabular-nums ${totals.profit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {totals.profit >= 0 ? '+' : ''}{formatCurrency(totals.profit, lang)}
            </p>
            <p className="text-[11px] text-on-surface-variant tabular-nums">{tx(STRINGS.myDeals.realised, lang)} {totals.realised >= 0 ? '+' : ''}{formatCurrency(totals.realised, lang)} • {tx(STRINGS.myDeals.unrealised, lang)} {totals.unrealised >= 0 ? '+' : ''}{formatCurrency(totals.unrealised, lang)}</p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.myDeals.bestContract, lang)}</p>
            <p className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums text-sm sm:text-base">{best ? `${lang === 'bn' ? best.cropBn : best.cropEn} +${formatCurrency(profitOf(best)?.total || 0, lang)}` : '—'}</p>
            <p className="text-[11px] text-on-surface-variant">{tx(STRINGS.myDeals.worstContract, lang)}: <span className="text-red-600 dark:text-red-400 font-semibold">{worst ? `${lang === 'bn' ? worst.cropBn : worst.cropEn} ${formatCurrency(profitOf(worst)?.total || 0, lang)}` : '—'}</span></p>
          </Card>
          <Card variant="subtle" className="text-center">
            <p className="text-xs text-on-surface-variant">{tx(STRINGS.myDeals.winRate, lang)}</p>
            <p className="font-bold text-lg sm:text-xl text-on-surface tabular-nums">{formatNumber(winRate, lang)}%</p>
            <p className="text-[11px] text-on-surface-variant">{formatNumber(wins, lang)} / {formatNumber(plList.length, lang)} {lang === 'bn' ? 'চুক্তিতে লাভ' : 'profitable contracts'}</p>
          </Card>
        </section>

        {role === 'farmer' && <AwaitingProtectionSection contracts={awaiting} />}

        {/* Farmer: posted but not bought yet */}
        {role === 'farmer' && (
          <section className="flex flex-col gap-3">
            <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.myDeals.listedAwaiting, lang)} ({formatNumber(listedAwaiting.length, lang)})</h2>
            {listedAwaiting.length === 0 && <Card><p className="text-on-surface-variant">{tx(STRINGS.home.noContracts, lang)}</p></Card>}
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {listedAwaiting.slice(0, 3).map((c) => (
                <Card key={c.id} className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                      <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-on-surface truncate">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</h3>
                      <p className="text-sm text-amber-700 dark:text-amber-300">{tx(STRINGS.home.pending, lang)} — {tx(STRINGS.home.notPurchasedYet, lang)}</p>
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-lg text-on-surface tabular-nums">{formatCurrency(c.pricePerKg, lang)}<span className="text-sm font-normal text-on-surface-variant"> /{lang === 'bn' ? 'কেজি' : 'kg'}</span></span>
                    <span className="text-sm text-on-surface-variant">{lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</span>
                  </div>
                  <Link to={`/deal/${c.id}`} className="text-sm font-medium text-primary underline">{tx(STRINGS.myDeals.details, lang)} →</Link>
                </Card>
              ))}
            </div>
            {listedAwaiting.length > 3 && <p className="text-sm text-on-surface-variant">+ {formatNumber(listedAwaiting.length - 3, lang)} {lang === 'bn' ? 'টি আরও' : 'more'} — {tx(STRINGS.marketplace.title, lang)}</p>}
          </section>
        )}

        {/* Portfolio allocation + recent activity */}
        <section className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col gap-2">
            <h3 className="font-bold text-on-surface">{tx(STRINGS.myDeals.allocationByProduce, lang)}</h3>
            {allocation.length === 0 && <p className="text-sm text-on-surface-variant">—</p>}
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
          <Card className="flex flex-col gap-2">
            <h3 className="font-bold text-on-surface">{tx(STRINGS.myDeals.recentActivity, lang)}</h3>
            {recent.length === 0 && <p className="text-sm text-on-surface-variant">—</p>}
            {recent.map((c) => {
              const profit = profitOf(c);
              return (
                <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-2 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm hover:text-primary">
                  <span className="text-on-surface truncate">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</span>
                  <span className={`font-semibold tabular-nums shrink-0 ${profit && profit.total >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                    {profit ? `${profit.total >= 0 ? '+' : ''}${formatCurrency(profit.total, lang)}` : formatCurrency(c.quantityKg * c.pricePerKg, lang)}
                  </span>
                </Link>
              );
            })}
          </Card>
        </section>

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-surface-container border border-outline w-full sm:w-auto" role="tablist" aria-label="Deals filter">
              {['active', 'completed'].map((tab) => (
                <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)}
                  className={`min-h-[48px] px-5 rounded-md text-sm font-medium ${activeTab === tab ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'}`}>
                  {tx(tab === 'active' ? STRINGS.myDeals.activeTab : STRINGS.myDeals.completedTab, lang)} ({formatNumber(tab === 'active' ? activeDeals.length : completedDeals.length, lang)})
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-surface-container border border-outline w-full sm:w-auto" role="group" aria-label={tx(STRINGS.myDeals.period, lang)}>
              {PERIODS.map((p) => (
                <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}
                  className={`min-h-[40px] flex-1 sm:flex-initial px-3 rounded-md text-sm font-medium ${period === p ? 'bg-surface-container-high border-outline-bright text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}>{p}</button>
              ))}
            </div>
          </div>

          <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.myDeals.historyTitle, lang)} • {period}</h2>
          {list.length === 0 && <Card><p className="text-center text-on-surface-variant">{tx(STRINGS.common.noResults, lang)}</p></Card>}
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {list.map((deal) => <DealCard key={deal.id} deal={deal} isCompleted={activeTab === 'completed'} period={period} />)}
          </div>
        </section>
      </main>
    </div>
  );
}

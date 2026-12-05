import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CROPS, DISTRICTS } from '../data/mockData';
import { formatCurrency, formatNumber, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { PriceChart, changePct } from '../components/PriceChart';
import { WatchStar } from '../components/WatchStar';

const DEMO_TODAY = new Date('2027-02-01T00:00:00');
function daysUntil(dateStr) {
  return Math.round((new Date(dateStr) - DEMO_TODAY) / 86400000);
}

// Secondary market: trade contracts already held by other traders.
// (Offers page is for buying NEW contracts from farmers.)
export function Trading() {
  const { lang, tradable, watchlist } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [varietyFilter, setVarietyFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [changeFilter, setChangeFilter] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minVolume, setMinVolume] = useState('');
  const [maxVolume, setMaxVolume] = useState('');
  const [expiryWithin, setExpiryWithin] = useState('any');
  const [watchOnly, setWatchOnly] = useState(false);
  const [sortKey, setSortKey] = useState('change');
  const [sortDir, setSortDir] = useState('desc');

  const stats = useMemo(() => {
    const changes = tradable.map((c) => changePct(c.history.slice(-8)));
    const gainers = changes.filter((x) => x >= 0).length;
    return {
      volume: tradable.reduce((s, c) => s + (c.volume || 0), 0),
      gainers, losers: changes.length - gainers,
      avg: changes.length ? changes.reduce((a, b) => a + b, 0) / changes.length : 0,
    };
  }, [tradable]);

  const gainers = useMemo(() => [...tradable].sort((a, b) => changePct(b.history.slice(-8)) - changePct(a.history.slice(-8))).slice(0, 3), [tradable]);
  const losers = useMemo(() => [...tradable].sort((a, b) => changePct(a.history.slice(-8)) - changePct(b.history.slice(-8))).slice(0, 3), [tradable]);
  const mostActive = useMemo(() => [...tradable].sort((a, b) => (b.volume || 0) - (a.volume || 0)).slice(0, 3), [tradable]);
  const settlingSoon = useMemo(() => [...tradable].sort((a, b) => daysUntil(a.deliveryDate) - daysUntil(b.deliveryDate)).slice(0, 5), [tradable]);

  const varieties = cropFilter === 'all' ? [] : (CROPS.find((c) => c.id === cropFilter)?.varieties || []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = tradable.filter((c) => {
      if (cropFilter !== 'all' && c.cropId !== cropFilter) return false;
      if (varietyFilter !== 'all' && c.varietyId !== varietyFilter) return false;
      if (districtFilter !== 'all' && c.districtId !== districtFilter) return false;
      const chg = changePct(c.history.slice(-8));
      if (changeFilter === 'up' && chg < 0) return false;
      if (changeFilter === 'down' && chg >= 0) return false;
      if (minPrice !== '' && c.currentPricePerKg < Number(minPrice)) return false;
      if (maxPrice !== '' && c.currentPricePerKg > Number(maxPrice)) return false;
      if (minVolume !== '' && (c.volume || 0) < Number(minVolume)) return false;
      if (maxVolume !== '' && (c.volume || 0) > Number(maxVolume)) return false;
      if (expiryWithin !== 'any' && daysUntil(c.deliveryDate) > Number(expiryWithin)) return false;
      if (watchOnly && !watchlist.includes(c.id)) return false;
      if (q && !c.searchTokens.toLowerCase().includes(q)) return false;
      return true;
    });
    const dir = sortDir === 'asc' ? 1 : -1;
    const val = (c) => ({
      produce: lang === 'bn' ? c.cropBn : c.cropEn,
      price: c.currentPricePerKg,
      change: changePct(c.history.slice(-8)),
      volume: c.volume || 0,
      seller: lang === 'bn' ? (c.holderBn || '') : (c.holderEn || ''),
      expiry: daysUntil(c.deliveryDate),
    })[sortKey];
    return [...list].sort((a, b) => {
      const va = val(a), vb = val(b);
      if (typeof va === 'string') return va.localeCompare(vb) * dir;
      return (va - vb) * dir;
    });
  }, [tradable, searchQuery, cropFilter, varietyFilter, districtFilter, changeFilter, minPrice, maxPrice, minVolume, maxVolume, expiryWithin, watchOnly, watchlist, sortKey, sortDir, lang]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir(key === 'produce' || key === 'seller' ? 'asc' : 'desc'); }
  };
  const arrow = (key) => (sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : ' ↕');
  const reset = () => { setSearchQuery(''); setCropFilter('all'); setVarietyFilter('all'); setDistrictFilter('all'); setChangeFilter('all'); setMinPrice(''); setMaxPrice(''); setMinVolume(''); setMaxVolume(''); setExpiryWithin('any'); setWatchOnly(false); };
  const selectCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";
  const inputCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";

  const moverCard = (c) => {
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
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-5">
        <section>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.trading.title, lang)}</h1>
          <p className="text-on-surface-variant">{tx(STRINGS.trading.titleSub, lang)}</p>
          <p className="text-sm text-on-surface-variant mt-1 bg-surface-container border border-outline rounded-lg px-3 py-2">{tx(STRINGS.trading.tradeNote, lang)}</p>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <Card variant="subtle" className="text-center"><p className="text-xs text-on-surface-variant">{tx(STRINGS.trading.totalVolume, lang)}</p><p className="font-bold text-lg text-on-surface tabular-nums">{formatNumber(stats.volume, lang)}</p></Card>
          <Card variant="subtle" className="text-center"><p className="text-xs text-on-surface-variant">{tx(STRINGS.trading.gainers, lang)}</p><p className="font-bold text-lg text-emerald-600 dark:text-emerald-400 tabular-nums">{formatNumber(stats.gainers, lang)}</p></Card>
          <Card variant="subtle" className="text-center"><p className="text-xs text-on-surface-variant">{tx(STRINGS.trading.losers, lang)}</p><p className="font-bold text-lg text-red-600 dark:text-red-400 tabular-nums">{formatNumber(stats.losers, lang)}</p></Card>
          <Card variant="subtle" className="text-center"><p className="text-xs text-on-surface-variant">{tx(STRINGS.trading.avgChange, lang)}</p><p className={`font-bold text-lg tabular-nums ${stats.avg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{stats.avg >= 0 ? '+' : ''}{stats.avg.toFixed(1)}%</p></Card>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface">{tx(STRINGS.trading.gainersList, lang)}</h2>
            {gainers.map(moverCard)}
          </div>
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface">{tx(STRINGS.trading.losersList, lang)}</h2>
            {losers.map(moverCard)}
          </div>
          <div className="flex flex-col gap-2 min-w-0">
            <h2 className="font-bold text-on-surface">{tx(STRINGS.trading.mostActive, lang)}</h2>
            {mostActive.map((c) => (
              <Link key={c.id} to={`/deal/${c.id}`} className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between hover:border-outline-bright">
                <span className="flex items-center gap-3 min-w-0">
                  <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface shrink-0" />
                  <span className="min-w-0">
                    <span className="font-medium text-on-surface block truncate">{lang === 'bn' ? c.cropBn : c.cropEn} • {lang === 'bn' ? c.varietyBn : c.varietyEn}</span>
                    <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                  </span>
                </span>
                <span className="text-sm font-semibold text-on-surface tabular-nums shrink-0">{tx(STRINGS.common.volume, lang)} {formatNumber(c.volume || 0, lang)}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Settlement calendar — contracts expiring soonest */}
        <section className="flex flex-col gap-2 min-w-0">
          <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.home.upcomingSettlements, lang)}</h2>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {settlingSoon.map((c) => (
              <Link key={c.id} to={`/deal/${c.id}`} className="shrink-0 rounded-xl bg-surface-container border border-outline px-4 py-3 hover:border-outline-bright">
                <span className="font-medium text-on-surface block text-sm">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</span>
                <span className="text-xs text-on-surface-variant">{lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn} • {formatNumber(daysUntil(c.deliveryDate), lang)} {tx(STRINGS.common.daysLeft, lang)}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="min-w-0 w-full rounded-xl bg-surface-container border border-outline p-3 sm:p-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-5 h-5 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={tx(STRINGS.marketplace.searchPlaceholder, lang)}
              className="min-h-[52px] w-full rounded-lg bg-surface border border-outline pl-11 pr-3 text-on-surface placeholder:text-on-surface-muted" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button type="button" onClick={() => { setCropFilter('all'); setVarietyFilter('all'); }} className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === 'all' ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>{tx(STRINGS.common.all, lang)}</button>
            {CROPS.map((crop) => (
              <button key={crop.id} type="button" onClick={() => { setCropFilter(crop.id); setVarietyFilter('all'); }} className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === crop.id ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>
                {lang === 'bn' ? crop.nameBn : crop.nameEn}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 min-w-0">
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterVariety, lang)}
              <select value={varietyFilter} onChange={(e) => setVarietyFilter(e.target.value)} disabled={cropFilter === 'all'} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {varieties.map((v) => <option key={v.id} value={v.id}>{lang === 'bn' ? v.bn : v.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.common.district, lang)}
              <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{lang === 'bn' ? d.bn : d.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterChange, lang)}
              <select value={changeFilter} onChange={(e) => setChangeFilter(e.target.value)} className={selectCls}>
                <option value="all">{tx(STRINGS.trading.changeAll, lang)}</option>
                <option value="up">{tx(STRINGS.trading.changeUp, lang)}</option>
                <option value="down">{tx(STRINGS.trading.changeDown, lang)}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterExpiry, lang)}
              <select value={expiryWithin} onChange={(e) => setExpiryWithin(e.target.value)} className={selectCls}>
                <option value="any">{tx(STRINGS.marketplace.anyTime, lang)}</option>
                <option value="45">≤ 45 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="60">≤ 60 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="90">≤ 90 {tx(STRINGS.marketplace.days, lang)}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterMinPrice, lang)}
              <input type="number" min="0" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterMaxPrice, lang)}
              <input type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterMinVolume, lang)}
              <input type="number" min="0" value={minVolume} onChange={(e) => setMinVolume(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.trading.filterMaxVolume, lang)}
              <input type="number" min="0" value={maxVolume} onChange={(e) => setMaxVolume(e.target.value)} className={inputCls} />
            </label>
          </div>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <button type="button" aria-pressed={watchOnly} onClick={() => setWatchOnly((w) => !w)}
              className={`min-h-[44px] px-4 rounded-full border text-sm font-medium flex items-center gap-1.5 ${watchOnly ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950 dark:border-amber-700 dark:text-amber-300' : 'bg-surface border-outline text-on-surface'}`}>
              <Star className={`w-4 h-4 ${watchOnly ? 'fill-current' : ''}`} aria-hidden="true" />{tx(STRINGS.watchlist.only, lang)}
            </button>
            <span className="text-sm text-on-surface-variant">{formatNumber(filtered.length, lang)} {tx(STRINGS.marketplace.results, lang)}</span>
            <button type="button" onClick={reset} className="text-sm font-medium text-primary underline">{tx(STRINGS.common.reset, lang)}</button>
          </div>
        </section>

        {/* Trading board — desktop table with CLICKABLE sortable headers, cards on mobile */}
        <section className="hidden md:block rounded-xl bg-surface-container border border-outline overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-outline text-left text-on-surface-variant">
              {[
                ['produce', STRINGS.common.produce],
                ['price', STRINGS.common.price],
                ['change', STRINGS.common.change],
                ['volume', STRINGS.common.volume],
                ['seller', STRINGS.trading.seller],
                ['expiry', STRINGS.trading.expiry],
              ].map(([key, label]) => (
                <th key={key} className="px-4 py-3 font-medium">
                  <button type="button" onClick={() => toggleSort(key)} className={`hover:text-on-surface font-medium ${sortKey === key ? 'text-primary' : ''}`}>
                    {tx(label, lang)}{key === 'price' ? ' /kg' : ''}{key === 'change' ? ' (7d)' : ''}{arrow(key)}
                  </button>
                </th>
              ))}
              <th className="px-4 py-3" />
            </tr></thead>
            <tbody>
              {filtered.map((c) => {
                const chg = changePct(c.history.slice(-8));
                return (
                  <tr key={c.id} className="border-b border-outline last:border-0 hover:bg-surface-container-high">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <WatchStar contractId={c.id} size="sm" />
                        <Link to={`/deal/${c.id}`} className="font-medium text-on-surface hover:text-primary">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}<span className="block text-xs text-on-surface-variant font-normal">{lang === 'bn' ? c.districtBn : c.districtEn} • {formatUnitQuantity(c.quantityKg, lang)}</span></Link>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-on-surface tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}</td>
                    <td className={`px-4 py-3 font-semibold tabular-nums ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</td>
                    <td className="px-4 py-3 text-on-surface-variant tabular-nums">{formatNumber(c.volume || 0, lang)}</td>
                    <td className="px-4 py-3 text-on-surface-variant">{lang === 'bn' ? c.holderBn : c.holderEn}</td>
                    <td className="px-4 py-3 text-on-surface-variant">{lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</td>
                    <td className="px-4 py-3 text-right"><Link to={`/deal/${c.id}`} className="min-h-[40px] inline-flex items-center px-4 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-95">{tx(STRINGS.trading.buyContract, lang)}</Link></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="p-6 text-center text-on-surface-variant">{tx(STRINGS.common.noResults, lang)}</p>}
        </section>

        <section className="grid gap-3 md:hidden">
          {filtered.map((c) => {
            const chg = changePct(c.history.slice(-8));
            return (
              <Card key={c.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold text-on-surface min-w-0"><CropIcon cropId={c.cropId} className="w-5 h-5 shrink-0" /><span className="truncate">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</span></span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <WatchStar contractId={c.id} size="sm" />
                    <span className={`text-sm font-semibold tabular-nums ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</span>
                  </span>
                </div>
                <PriceChart series={c.history.slice(-30)} height={56} className="w-full" />
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-on-surface tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                  <span className="text-on-surface-variant">{tx(STRINGS.trading.seller, lang)}: {lang === 'bn' ? c.holderBn : c.holderEn}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-on-surface-variant">
                  <span>{tx(STRINGS.common.volume, lang)}: {formatNumber(c.volume || 0, lang)}</span>
                  <span>{tx(STRINGS.trading.expiry, lang)}: {lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</span>
                </div>
                <Link to={`/deal/${c.id}`} className="min-h-[48px] rounded-lg bg-primary text-on-primary flex items-center justify-center font-medium">{tx(STRINGS.trading.buyContract, lang)}</Link>
              </Card>
            );
          })}
          {filtered.length === 0 && <Card><p className="text-center text-on-surface-variant">{tx(STRINGS.common.noResults, lang)}</p></Card>}
        </section>
      </main>
    </div>
  );
}

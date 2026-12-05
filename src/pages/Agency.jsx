import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Search, ShieldCheck, Star } from 'lucide-react';
import { AGENCIES, CROPS, DISTRICTS, agencyById } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatNumber, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { Card } from '../components/Card';

// Protection Agency dashboard — agencies see ONLY contracts awaiting protection,
// bid on them, and the farmer accepts one bid to list the contract on the market.
const DEMO_TODAY = new Date('2027-02-01T00:00:00');
function daysUntil(dateStr) {
  return Math.round((new Date(dateStr) - DEMO_TODAY) / 86400000);
}

export function AgencyDashboard() {
  const { lang, awaiting, contracts, agencyId, setAgencyId, setRole, submitBid } = useApp();
  const [fee, setFee] = useState({});
  const [coverage, setCoverage] = useState({});
  const [notes, setNotes] = useState({});
  const [submitted, setSubmitted] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [varietyFilter, setVarietyFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [minQty, setMinQty] = useState('');
  const [maxQty, setMaxQty] = useState('');
  const [minValue, setMinValue] = useState('');
  const [maxValue, setMaxValue] = useState('');
  const [deliveryWithin, setDeliveryWithin] = useState('any');
  const [sort, setSort] = useState('soonest');

  const agency = agencyById(agencyId);
  const myBids = contracts.flatMap((c) => (c.bids || []).filter((b) => b.agencyId === agencyId).map((b) => ({ ...b, contract: c })));
  const protectedContracts = contracts.filter((c) => c.agencyId === agencyId && c.status !== 'awaiting-protection');

  const varieties = cropFilter === 'all' ? [] : (CROPS.find((c) => c.id === cropFilter)?.varieties || []);
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = awaiting.filter((c) => {
      if (cropFilter !== 'all' && c.cropId !== cropFilter) return false;
      if (varietyFilter !== 'all' && c.varietyId !== varietyFilter) return false;
      if (districtFilter !== 'all' && c.districtId !== districtFilter) return false;
      if (minQty !== '' && c.quantityKg < Number(minQty)) return false;
      if (maxQty !== '' && c.quantityKg > Number(maxQty)) return false;
      const value = c.quantityKg * c.pricePerKg;
      if (minValue !== '' && value < Number(minValue)) return false;
      if (maxValue !== '' && value > Number(maxValue)) return false;
      if (deliveryWithin !== 'any' && daysUntil(c.deliveryDate) > Number(deliveryWithin)) return false;
      if (q && !c.searchTokens.toLowerCase().includes(q)) return false;
      return true;
    });
    const sorted = [...list];
    if (sort === 'value-high') sorted.sort((a, b) => (b.quantityKg * b.pricePerKg) - (a.quantityKg * a.pricePerKg));
    if (sort === 'value-low') sorted.sort((a, b) => (a.quantityKg * a.pricePerKg) - (b.quantityKg * b.pricePerKg));
    if (sort === 'soonest') sorted.sort((a, b) => daysUntil(a.deliveryDate) - daysUntil(b.deliveryDate));
    if (sort === 'bids') sorted.sort((a, b) => (b.bids || []).length - (a.bids || []).length);
    return sorted;
  }, [awaiting, searchQuery, cropFilter, varietyFilter, districtFilter, minQty, maxQty, minValue, maxValue, deliveryWithin, sort]);

  const reset = () => { setSearchQuery(''); setCropFilter('all'); setVarietyFilter('all'); setDistrictFilter('all'); setMinQty(''); setMaxQty(''); setMinValue(''); setMaxValue(''); setDeliveryWithin('any'); setSort('soonest'); };
  const selectCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";
  const inputCls = "min-h-[48px] rounded-lg bg-surface-container border border-outline px-3 text-sm text-on-surface w-full";

  const handleBid = (contractId) => {
    submitBid(contractId, { feePct: fee[contractId] || 2.5, coverage: coverage[contractId] || 100000, notes: notes[contractId] || '' });
    setSubmitted((p) => ({ ...p, [contractId]: true }));
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-5">
        <div>
          <h1 className="font-bold text-2xl text-on-surface flex items-center gap-2"><ShieldCheck className="w-6 h-6 text-primary" aria-hidden="true" />{tx(STRINGS.protection.dashboardTitle, lang)}</h1>
          <p className="text-on-surface-variant">{tx(STRINGS.protection.dashboardSub, lang)}</p>
          <p className="text-xs text-on-surface-muted mt-1">{tx(STRINGS.protection.loginNote, lang)}</p>
        </div>

        <section className="grid gap-3 sm:grid-cols-3">
          {AGENCIES.map((a) => {
            const sel = a.id === agencyId;
            return (
              <button key={a.id} type="button" onClick={() => { setAgencyId(a.id); setRole('agency'); }}
                className={`rounded-xl border p-4 text-left ${sel ? 'bg-surface-container-high border-outline-bright' : 'bg-surface-container border-outline hover:border-outline-bright'}`}>
                <p className="font-bold text-on-surface flex items-center gap-2">{lang === 'bn' ? a.bn : a.en}
                  <span className="inline-flex items-center gap-0.5 text-xs text-amber-600"><Star className="w-3.5 h-3.5 fill-current" aria-hidden="true" />{a.rating}</span>
                </p>
                <p className="text-sm text-on-surface-variant mt-1">{tx(STRINGS.protection.completedProtections, lang)}: {a.completed}</p>
                <p className="text-sm text-on-surface-variant">{tx(STRINGS.protection.coverageCap, lang)}: {formatCurrency(a.coverageCap, lang)} • {lang === 'bn' ? 'ফি' : 'Fee'} {a.feeRange}</p>
                {sel && <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-2 flex items-center gap-1"><Check className="w-4 h-4" aria-hidden="true" />{lang === 'bn' ? 'লগইন করা আছে' : 'Logged in'}</p>}
              </button>
            );
          })}
        </section>

        {/* Filters — all actually filter the awaiting list */}
        <section className="min-w-0 w-full rounded-xl bg-surface-container border border-outline p-3 sm:p-4 flex flex-col gap-3">
          <div className="relative">
            <Search className="w-5 h-5 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={tx(STRINGS.marketplace.searchPlaceholder, lang)}
              className="min-h-[52px] w-full rounded-lg bg-surface border border-outline pl-11 pr-3 text-on-surface placeholder:text-on-surface-muted" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar" role="group" aria-label="Filter by crop">
            <button type="button" aria-pressed={cropFilter === 'all'} onClick={() => { setCropFilter('all'); setVarietyFilter('all'); }}
              className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === 'all' ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>{tx(STRINGS.common.all, lang)}</button>
            {CROPS.map((crop) => (
              <button key={crop.id} type="button" aria-pressed={cropFilter === crop.id} onClick={() => { setCropFilter(crop.id); setVarietyFilter('all'); }}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropFilter === crop.id ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>
                {lang === 'bn' ? crop.nameBn : crop.nameEn}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 min-w-0">
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.marketplace.filterVariety, lang)}
              <select value={varietyFilter} onChange={(e) => setVarietyFilter(e.target.value)} disabled={cropFilter === 'all'} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {varieties.map((v) => <option key={v.id} value={v.id}>{lang === 'bn' ? v.bn : v.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.marketplace.filterDistrict, lang)}
              <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} className={selectCls}>
                <option value="all">{tx(STRINGS.common.all, lang)}</option>
                {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{lang === 'bn' ? d.bn : d.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.filterMinQty, lang)}
              <input type="number" min="0" value={minQty} onChange={(e) => setMinQty(e.target.value)} placeholder={lang === 'bn' ? 'কেজি' : 'kg'} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.filterMaxQty, lang)}
              <input type="number" min="0" value={maxQty} onChange={(e) => setMaxQty(e.target.value)} placeholder={lang === 'bn' ? 'কেজি' : 'kg'} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.filterMinValue, lang)}
              <input type="number" min="0" value={minValue} onChange={(e) => setMinValue(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.filterMaxValue, lang)}
              <input type="number" min="0" value={maxValue} onChange={(e) => setMaxValue(e.target.value)} className={inputCls} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.filterDelivery, lang)}
              <select value={deliveryWithin} onChange={(e) => setDeliveryWithin(e.target.value)} className={selectCls}>
                <option value="any">{tx(STRINGS.marketplace.anyTime, lang)}</option>
                <option value="45">≤ 45 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="60">≤ 60 {tx(STRINGS.marketplace.days, lang)}</option>
                <option value="90">≤ 90 {tx(STRINGS.marketplace.days, lang)}</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant min-w-0">{tx(STRINGS.protection.sortBy, lang)}
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectCls}>
                <option value="soonest">{tx(STRINGS.protection.sortSoonest, lang)}</option>
                <option value="value-high">{tx(STRINGS.protection.sortValueHigh, lang)}</option>
                <option value="value-low">{tx(STRINGS.protection.sortValueLow, lang)}</option>
                <option value="bids">{tx(STRINGS.protection.sortMostBids, lang)}</option>
              </select>
            </label>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-on-surface-variant">{formatNumber(filtered.length, lang)} / {formatNumber(awaiting.length, lang)} {tx(STRINGS.protection.pendingTitle, lang)}</span>
            <button type="button" onClick={reset} className="text-sm font-medium text-primary underline">{tx(STRINGS.common.reset, lang)}</button>
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.protection.pendingTitle, lang)} ({formatNumber(filtered.length, lang)})</h2>
          {filtered.length === 0 && <Card><p className="text-on-surface-variant">{tx(STRINGS.protection.noPending, lang)}</p></Card>}
          {filtered.map((c) => (
            <Card key={c.id} variant="highlight" className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h3 className="font-semibold text-on-surface">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</h3>
                  <p className="text-sm text-on-surface-variant">
                    {tx(STRINGS.common.farmer, lang)}: {lang === 'bn' ? c.farmerBn : c.farmerEn} • {lang === 'bn' ? c.districtBn : c.districtEn} • {formatUnitQuantity(c.quantityKg, lang)}
                  </p>
                  <p className="text-sm font-semibold text-on-surface tabular-nums mt-1">{tx(STRINGS.protection.contractValue, lang)}: {formatCurrency(c.quantityKg * c.pricePerKg, lang)} • {tx(STRINGS.common.delivery, lang)}: {lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</p>
                  <p className="text-sm text-on-surface-variant">{tx(STRINGS.protection.bidsReceived, lang)}: {(c.bids || []).length}</p>
                </div>
                <Link to={`/deal/${c.id}`} className="text-sm font-medium text-primary underline">{tx(STRINGS.myDeals.details, lang)} →</Link>
              </div>
              {submitted[c.id] ? (
                <p className="rounded-lg bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-3 py-2 text-sm font-medium flex items-center gap-2">
                  <Check className="w-4 h-4" aria-hidden="true" />{tx(STRINGS.protection.bidSubmitted, lang)} ({lang === 'bn' ? agency.bn : agency.en})
                </p>
              ) : (
                <div className="grid gap-2 sm:grid-cols-4">
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.protection.feePct, lang)}
                    <input type="number" step="0.1" min="0.5" max="10" value={fee[c.id] ?? 2.5} onChange={(e) => setFee((p) => ({ ...p, [c.id]: e.target.value }))} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface" />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.protection.coverage, lang)}
                    <input type="number" min="1000" value={coverage[c.id] ?? 100000} onChange={(e) => setCoverage((p) => ({ ...p, [c.id]: e.target.value }))} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface" />
                  </label>
                  <label className="flex flex-col gap-1 text-xs text-on-surface-variant sm:col-span-1">{tx(STRINGS.protection.notes, lang)}
                    <input type="text" value={notes[c.id] ?? ''} onChange={(e) => setNotes((p) => ({ ...p, [c.id]: e.target.value }))} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface" />
                  </label>
                  <div className="flex items-end">
                    <button type="button" onClick={() => handleBid(c.id)} className="min-h-[48px] w-full rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-95">{tx(STRINGS.protection.submitBid, lang)}</button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <Card className="flex flex-col gap-2">
            <h3 className="font-bold text-on-surface">{tx(STRINGS.protection.yourBids, lang)} ({myBids.length})</h3>
            {myBids.length === 0 && <p className="text-sm text-on-surface-variant">—</p>}
            {myBids.map((b) => (
              <div key={b.id} className="flex items-center justify-between gap-2 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm">
                <span className="text-on-surface">{lang === 'bn' ? `${b.contract.cropBn} (${b.contract.varietyBn})` : `${b.contract.cropEn} (${b.contract.varietyEn})`}</span>
                <span className="text-on-surface-variant tabular-nums">{b.feePct}% • {formatCurrency(b.coverage, lang)}</span>
              </div>
            ))}
          </Card>
          <Card className="flex flex-col gap-2">
            <h3 className="font-bold text-on-surface">{tx(STRINGS.protection.protectedContracts, lang)} ({protectedContracts.length})</h3>
            {protectedContracts.length === 0 && <p className="text-sm text-on-surface-variant">—</p>}
            {protectedContracts.map((c) => (
              <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-2 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm hover:text-primary">
                <span className="text-on-surface">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</span>
                <span className="text-on-surface-variant tabular-nums">{formatCurrency(c.quantityKg * c.pricePerKg, lang)}</span>
              </Link>
            ))}
          </Card>
        </section>
      </main>
    </div>
  );
}

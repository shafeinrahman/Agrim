import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CROPS, DISTRICTS, PRICE_SERIES } from '../data/mockData';
import { formatCurrency, formatNumber, tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { Card } from '../components/Card';
import { PriceChart, changePct, slicePeriod } from '../components/PriceChart';

// District price factor (demo): same variety, slightly different local prices.
const DISTRICT_FACTOR = { bogura: 1.0, rangpur: 0.97, jessore: 1.03, dinajpur: 0.99, kushtia: 1.01 };
const PERIODS = ['1W', '1M', '3M', 'All'];

export function PriceHistory() {
  const { lang, contracts } = useApp();
  const [cropId, setCropId] = useState('rice');
  const [varietyId, setVarietyId] = useState('dhan28');
  const [districtId, setDistrictId] = useState('bogura');
  const [period, setPeriod] = useState('3M');

  const crop = CROPS.find((c) => c.id === cropId) || CROPS[0];
  const variety = crop.varieties.find((v) => v.id === varietyId) || crop.varieties[0];
  const factor = DISTRICT_FACTOR[districtId] || 1;
  const baseSeries = PRICE_SERIES[`${crop.id}:${variety.id}`] || [];
  const series = useMemo(() => baseSeries.map((p) => ({ ...p, price: Math.round(p.price * factor * 100) / 100 })), [baseSeries, factor]);
  const shown = slicePeriod(series, period);
  const open = shown[0]?.price || 0;
  const close = shown[shown.length - 1]?.price || 0;
  const high = shown.length ? Math.max(...shown.map((p) => p.price)) : 0;
  const low = shown.length ? Math.min(...shown.map((p) => p.price)) : 0;
  const chg30 = changePct(series.slice(-30));
  const chg90 = changePct(series);
  const volume = Math.round(120 + (close % 17) * 13);
  const insight = chg30 > 2 ? STRINGS.prices.insightUp : chg30 < -2 ? STRINGS.prices.insightDown : STRINGS.prices.insightFlat;
  const related = useMemo(() => contracts
    .filter((c) => c.cropId === crop.id && c.varietyId === variety.id)
    .map((c) => ({ ...c, chg: changePct(c.history.slice(-8)) }))
    .sort((a, b) => Math.abs(b.chg) - Math.abs(a.chg)), [contracts, crop.id, variety.id]);
  const relatedOtherVarieties = useMemo(() => contracts
    .filter((c) => c.cropId === crop.id && c.varietyId !== variety.id)
    .map((c) => ({ ...c, chg: changePct(c.history.slice(-8)) }))
    .sort((a, b) => Math.abs(b.chg) - Math.abs(a.chg))
    .slice(0, 6), [contracts, crop.id, variety.id]);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <TickerStrip />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-5">
        <div>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.prices.title, lang)}</h1>
          <p className="text-on-surface-variant">{tx(STRINGS.prices.titleSub, lang)}</p>
        </div>

        <section className="rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CROPS.map((c) => (
              <button key={c.id} type="button" aria-pressed={cropId === c.id}
                onClick={() => { setCropId(c.id); setVarietyId(c.varieties[0].id); }}
                className={`min-h-[44px] px-4 rounded-full border text-sm font-medium shrink-0 ${cropId === c.id ? 'bg-primary text-on-primary border-primary' : 'bg-surface border-outline text-on-surface'}`}>
                {lang === 'bn' ? c.nameBn : c.nameEn}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.common.variety, lang)}
              <select value={varietyId} onChange={(e) => setVarietyId(e.target.value)} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface w-full">
                {crop.varieties.map((v) => <option key={v.id} value={v.id}>{lang === 'bn' ? v.bn : v.en}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.common.district, lang)}
              <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface w-full">
                {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{lang === 'bn' ? d.bn : d.en}</option>)}
              </select>
            </label>
            <div className="flex flex-col gap-1 text-xs text-on-surface-variant">{tx(STRINGS.myDeals.period, lang)}
              <div className="flex gap-1">
                {PERIODS.map((p) => (
                  <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)}
                    className={`min-h-[48px] flex-1 rounded-lg border text-sm font-medium ${period === p ? 'bg-surface-container-high border-outline-bright text-on-surface' : 'bg-surface border-outline text-on-surface-variant'}`}>{p}</button>
                ))}
              </div>
            </div>
            <div className="flex items-end pb-1"><span className="text-sm text-on-surface-variant">{lang === 'bn' ? `${crop.nameBn} • ${variety.bn}` : `${crop.nameEn} • ${variety.en}`}</span></div>
          </div>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2 flex-wrap">
              <div>
                <h2 className="font-bold text-xl text-on-surface">{lang === 'bn' ? `${crop.nameBn} — ${variety.bn}` : `${crop.nameEn} — ${variety.en}`}</h2>
                <p className="text-sm text-on-surface-variant">{lang === 'bn' ? DISTRICTS.find((d) => d.id === districtId).bn : DISTRICTS.find((d) => d.id === districtId).en} • {tx(STRINGS.common.perKg, lang)}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-2xl text-on-surface tabular-nums">{formatCurrency(close, lang)}<span className="text-sm font-normal text-on-surface-variant"> /kg</span></p>
                <p className={`text-sm font-semibold tabular-nums ${chg30 >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg30 >= 0 ? '▲' : '▼'} {Math.abs(chg30).toFixed(1)}% (30d)</p>
              </div>
            </div>
            <PriceChart series={shown} height={180} className="w-full" />
            <div className="grid grid-cols-4 gap-2 text-center">
              {[[STRINGS.prices.open, open], [STRINGS.prices.high, high], [STRINGS.prices.low, low], [STRINGS.prices.close, close]].map(([label, v], i) => (
                <div key={i} className="rounded-lg bg-surface-container-high border border-outline p-2">
                  <p className="text-[11px] text-on-surface-variant">{tx(label, lang)}</p>
                  <p className="font-semibold text-on-surface tabular-nums text-sm">{formatCurrency(v, lang)}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-on-surface-variant rounded-lg bg-surface-container-high border border-outline px-3 py-2">{tx(insight, lang)}</p>
          </Card>

          <Card className="flex flex-col gap-3">
            <h3 className="font-bold text-on-surface">{lang === 'bn' ? 'পরিসংখ্যান' : 'Statistics'}</h3>
            {[
              [STRINGS.prices.change30d, `${chg30 >= 0 ? '+' : ''}${chg30.toFixed(1)}%`],
              [STRINGS.prices.change90d, `${chg90 >= 0 ? '+' : ''}${chg90.toFixed(1)}%`],
              [STRINGS.prices.volumeLabel, formatNumber(volume, lang)],
              [STRINGS.common.perMaund, formatCurrency(close * 37.32, lang)],
            ].map(([label, v], i) => (
              <div key={i} className="flex items-center justify-between pb-2 border-b border-outline last:border-0 last:pb-0">
                <span className="text-sm text-on-surface-variant">{tx(label, lang)}</span>
                <span className="font-semibold text-on-surface tabular-nums text-sm">{v}</span>
              </div>
            ))}
            <h3 className="font-bold text-on-surface mt-2">{lang === 'bn' ? 'এই জাতের চুক্তি' : 'Contracts of this variety'} ({formatNumber(related.length, lang)})</h3>
            {related.length === 0 && <p className="text-sm text-on-surface-variant">{tx(STRINGS.common.noResults, lang)}</p>}
            <div className="flex flex-col gap-2 max-h-[420px] overflow-y-auto pr-1">
              {related.map((c) => (
                <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-high border border-outline px-3 py-2 hover:border-outline-bright">
                  <span className="text-sm text-on-surface min-w-0">
                    <span className="block truncate">{lang === 'bn' ? c.farmerBn : c.farmerEn} • {c.quantityMaunds} {lang === 'bn' ? 'মণ' : 'maunds'}</span>
                    <span className="block text-xs text-on-surface-variant">{lang === 'bn' ? c.districtBn : c.districtEn} • {lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</span>
                  </span>
                  <span className="text-right shrink-0">
                    <span className="text-sm font-semibold text-on-surface tabular-nums block">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                    <span className={`text-xs font-semibold tabular-nums ${c.chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{c.chg >= 0 ? '▲' : '▼'} {Math.abs(c.chg).toFixed(1)}%</span>
                  </span>
                </Link>
              ))}
            </div>
            {relatedOtherVarieties.length > 0 && (
              <>
                <h3 className="font-bold text-on-surface mt-2">{lang === 'bn' ? `অন্যান্য ${crop.nameBn} জাত` : `Other ${crop.nameEn} varieties`}</h3>
                <div className="flex flex-col gap-2">
                  {relatedOtherVarieties.map((c) => (
                    <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-high border border-outline px-3 py-2 hover:border-outline-bright">
                      <span className="text-sm text-on-surface min-w-0">
                        <span className="block truncate">{lang === 'bn' ? `${c.varietyBn} • ${c.farmerBn}` : `${c.varietyEn} • ${c.farmerEn}`}</span>
                        <span className="block text-xs text-on-surface-variant">{lang === 'bn' ? c.districtBn : c.districtEn} • {lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</span>
                      </span>
                      <span className="text-right shrink-0">
                        <span className="text-sm font-semibold text-on-surface tabular-nums block">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
                        <span className={`text-xs font-semibold tabular-nums ${c.chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{c.chg >= 0 ? '▲' : '▼'} {Math.abs(c.chg).toFixed(1)}%</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </Card>
        </section>
      </main>
    </div>
  );
}

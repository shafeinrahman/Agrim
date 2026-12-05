import { Link } from 'react-router-dom';
import { ArrowRight, LineChart, PlusCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { TickerStrip } from '../components/TickerStrip';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { StatusLabel } from '../components/StatusLabel';
import { AwaitingProtectionSection } from '../components/Protection';
import { formatCurrency, formatUnitQuantity } from '../i18n/strings';
import { changePct } from '../components/PriceChart';
import { CROPS, PRICE_SERIES } from '../data/mockData';

function ContractRow({ c }) {
  const { lang } = useApp();
  return (
    <Card className="flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
            <CropIcon cropId={c.cropId} className="w-6 h-6 text-on-surface" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-on-surface break-words">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`}</h3>
            <p className="text-sm text-on-surface-variant tabular-nums break-words">{formatUnitQuantity(c.quantityKg, lang)} • {tx(STRINGS.dealDetails.totalPrefix, lang)}: {formatCurrency(c.quantityKg * c.pricePerKg, lang)} • {lang === 'bn' ? c.districtBn : c.districtEn}</p>
          </div>
        </div>
        <StatusLabel status={c.status === 'available' ? 'pending' : c.status} />
      </div>
      <div className="flex items-baseline justify-between">
        <span className="font-bold text-lg text-on-surface tabular-nums">{formatCurrency(c.pricePerKg, lang)}<span className="text-sm font-normal text-on-surface-variant"> /{lang === 'bn' ? 'কেজি' : 'kg'}</span></span>
        <span className="text-sm text-on-surface-variant">{lang === 'bn' ? c.deliveryShortBn : c.deliveryShortEn}</span>
      </div>
      {c.status === 'available' ? (
        <p className="text-sm text-amber-700 dark:text-amber-300">{tx(STRINGS.home.notPurchasedYet, lang)} — {tx(STRINGS.home.pending, lang)}</p>
      ) : c.status === 'completed' ? (
        <p className="text-sm text-emerald-700 dark:text-emerald-300">{tx(STRINGS.home.delivered, lang)}{c.holderId ? ` • ${lang === 'bn' ? c.holderBn : c.holderEn}` : ''}</p>
      ) : c.holderId ? (
        <p className="text-sm text-on-surface-variant">
          {tx(STRINGS.common.holder, lang)}:{' '}
          <Link to={`/profile/${c.holderId}`} className="font-medium text-primary underline">
            {lang === 'bn' ? c.holderBn : c.holderEn}
          </Link>
        </p>
      ) : null}
      <Link to={`/deal/${c.id}`} className="text-sm font-medium text-primary underline">{tx(STRINGS.myDeals.details, lang)} →</Link>
    </Card>
  );
}

function ContractSection({ title, count, contracts }) {
  const { lang } = useApp();
  const shown = contracts.slice(0, 3);
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-lg text-on-surface">{title} <span className="text-sm font-normal text-on-surface-variant">({count})</span></h2>
        {contracts.length > 3 && <Link to="/deals" className="text-sm font-medium text-primary underline">{tx(STRINGS.common.viewAll, lang)} →</Link>}
      </div>
      {contracts.length === 0 && <Card><p className="text-on-surface-variant">{tx(STRINGS.home.noContracts, lang)}</p></Card>}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => <ContractRow key={c.id} c={c} />)}
      </div>
    </section>
  );
}

export function FarmerHome() {
  const { lang, contracts, awaiting } = useApp();
  // Farmer's own contracts (Karim in the demo), split by lifecycle stage.
  const mine = contracts.filter((c) => c.farmerId === 'karim');
  const onMarket = mine.filter((c) => c.status === 'available');
  const inProgress = mine.filter((c) => c.status === 'held' && c.tab === 'active');
  const delivered = mine.filter((c) => c.status === 'completed');
  const movers = CROPS.map((crop) => {
    const v = crop.varieties[0];
    const s = PRICE_SERIES[`${crop.id}:${v.id}`];
    return { crop, variety: v, chg: changePct(s.slice(-8)), price: s[s.length - 1].price };
  }).sort((a, b) => Math.abs(b.chg) - Math.abs(a.chg)).slice(0, 3);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <TickerStrip />
      <main className="max-w-7xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-6">
        <section>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.home.farmerWelcome, lang)}</h1>
          <p className="text-on-surface-variant">{lang === 'bn' ? 'আপনার চুক্তি ও বাজার এক নজরে' : 'Your contracts and the market at a glance'}</p>
        </section>

        {/* Only the farmer home shows Create Contract */}
        <section>
          <Link to="/create" className="min-h-[64px] w-full px-5 py-3 rounded-xl bg-primary text-on-primary flex items-center justify-between shadow-sm hover:opacity-95">
            <span className="flex items-center gap-3">
              <PlusCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
              <span className="text-left">
                <span className="font-bold text-lg block leading-tight">{tx(STRINGS.home.createContract, lang)}</span>
                <span className="text-sm opacity-90 block">{tx(STRINGS.home.createContractSub, lang)}</span>
              </span>
            </span>
            <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
          </Link>
        </section>

        <AwaitingProtectionSection contracts={awaiting} />

        <ContractSection title={tx(STRINGS.home.onMarket, lang)} count={onMarket.length} contracts={onMarket} />
        <ContractSection title={tx(STRINGS.home.inProgress, lang)} count={inProgress.length} contracts={inProgress} />
        <ContractSection title={tx(STRINGS.home.delivered, lang)} count={delivered.length} contracts={delivered} />

        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.home.marketSnapshot, lang)}</h2>
            <Link to="/prices" className="text-sm font-medium text-primary underline flex items-center gap-1">
              <LineChart className="w-4 h-4" aria-hidden="true" />{tx(STRINGS.home.seePrices, lang)}
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {movers.map(({ crop, variety, chg, price }) => (
              <Link key={crop.id} to="/prices" className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between hover:border-outline-bright">
                <span className="flex items-center gap-3">
                  <CropIcon cropId={crop.id} className="w-6 h-6 text-on-surface" />
                  <span>
                    <span className="font-medium text-on-surface block">{lang === 'bn' ? crop.nameBn : crop.nameEn} • {lang === 'bn' ? variety.bn : variety.en}</span>
                    <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(price, lang)}/kg</span>
                  </span>
                </span>
                <span className={`text-sm font-semibold tabular-nums ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Crop swap — COMMENTED OUT for now (functionality disabled, kept for later).
        <section>
          <Link to="/swap">…swap entry…</Link>
        </section>
        */}
      </main>
    </div>
  );
}

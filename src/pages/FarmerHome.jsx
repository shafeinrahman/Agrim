import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  ArrowRight,
  PlusCircle,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { MARKET_PRICE_SUMMARY } from '../data/mockData';
import { formatCurrency, formatNumber, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';
import { StatusLabel } from '../components/StatusLabel';

function buildChartGeometry(series) {
  const width = 300;
  const topPad = 18;
  const bottomY = 82;
  const minVal = Math.min(...series.map((p) => p.price)) - 10;
  const maxVal = Math.max(...series.map((p) => p.price)) + 10;
  const span = Math.max(1, maxVal - minVal);
  const stepX = (width - 20) / Math.max(1, series.length - 1);

  const points = series.map((item, idx) => {
    const x = Math.round(10 + idx * stepX);
    const y = Math.round(bottomY - ((item.price - minVal) / span) * (bottomY - topPad));
    return { x, y, price: item.price };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');
  const last = points[points.length - 1];
  const first = points[0];
  const areaPath = `${linePath} L ${last.x} 88 L ${first.x} 88 Z`;

  return { points, linePath, areaPath, last };
}

export function FarmerHome() {
  const { lang, deals } = useApp();

  const currentDeal = deals.find((d) => d.tab === 'active') || deals[0];
  const altLang = lang === 'bn' ? 'en' : 'bn';

  const greeting = pickText(STRINGS.farmerHome.welcomeBn, STRINGS.farmerHome.welcomeEn, lang);
  const createCta = pickText(
    STRINGS.farmerHome.createCtaBn,
    STRINGS.farmerHome.createCtaEn,
    lang
  );
  const dealsHeading = pickText(
    STRINGS.farmerHome.currentDealsBn,
    STRINGS.farmerHome.currentDealsEn,
    lang
  );
  const viewAll = pickText(STRINGS.farmerHome.viewAllBn, STRINGS.farmerHome.viewAllEn, lang);
  const marketTitle = pickText(
    STRINGS.farmerHome.marketPriceTitleBn,
    "Today's market price",
    lang
  );
  const marketSub = pickText(
    STRINGS.farmerHome.marketPriceSubEn,
    STRINGS.farmerHome.marketPriceSubBn,
    lang
  );
  const marketLoc = pickText(
    STRINGS.farmerHome.marketLocationBn,
    STRINGS.farmerHome.marketLocationEn,
    lang
  );
  const swapTitle = pickText(
    STRINGS.farmerHome.swapCardTitleBn,
    STRINGS.farmerHome.swapCardSubBn,
    lang
  );
  const swapCta = pickText(STRINGS.farmerHome.swapCtaBn, STRINGS.farmerHome.swapCtaEn, lang);

  const chart = buildChartGeometry(MARKET_PRICE_SUMMARY.series);

  const dealTitle = currentDeal.varietyBn
    ? pickText(
        `${currentDeal.cropBn} (${currentDeal.varietyBn})`,
        `${currentDeal.cropEn} (${currentDeal.varietyEn})`,
        lang
      )
    : pickText(currentDeal.cropBn, currentDeal.cropEn, lang);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        {/* Greeting */}
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-on-surface">{greeting.primary}</h1>
          <p className="font-label text-body-md text-on-surface-variant">{greeting.secondary}</p>
        </section>

        {/* Single Primary Action: Create a Price Lock */}
        <section>
          <Link
            to="/create"
            className="min-h-[60px] w-full px-gutter-lg py-gutter-md rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright flex items-center justify-between shadow-card transition-opacity duration-state-change ease-state-change hover:opacity-95"
          >
            <div className="flex items-center gap-gutter-md">
              <PlusCircle className="w-6 h-6 text-on-primary shrink-0" aria-hidden="true" />
              <div className="flex flex-col items-start text-left">
                <span className="font-headline text-title-md text-on-primary">
                  {createCta.primary}
                </span>
                <span className="font-label text-label-md text-on-primary">
                  {createCta.secondary}
                </span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-on-primary shrink-0" aria-hidden="true" />
          </Link>
        </section>

        {/* Summary Card of Current Deals */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-title text-title-lg text-on-surface">{dealsHeading.primary}</h2>
              <p className="font-label text-label-md text-on-surface-variant">
                {dealsHeading.secondary}
              </p>
            </div>
            <Link
              to="/deals"
              className="min-h-[48px] px-gutter-sm flex items-center text-on-surface-variant hover:text-on-surface"
            >
              <span className="font-label text-label-md underline">
                {viewAll.primary} • {viewAll.secondary}
              </span>
            </Link>
          </div>

          <Card className="flex flex-col gap-gutter-md">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-md min-w-0">
                <div className="w-12 h-12 rounded-md bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                  <CropIcon cropId={currentDeal.cropId} className="w-6 h-6 text-on-surface" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-title text-title-lg text-on-surface">{dealTitle.primary}</h3>
                  <p className="font-label text-label-sm text-on-surface-variant">
                    {lang === 'bn' ? currentDeal.cropEn : currentDeal.cropBn} •{' '}
                    {formatUnitQuantity(currentDeal.quantityMaunds, lang)} (
                    {formatUnitQuantity(currentDeal.quantityMaunds, altLang)})
                  </p>
                </div>
              </div>
              <StatusLabel status={currentDeal.status} />
            </header>

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline">
              <div>
                <span className="font-label text-label-sm text-on-surface-variant block">
                  {STRINGS.farmerHome.lockedPriceLabelBn} / {STRINGS.farmerHome.lockedPriceLabelEn}
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {formatCurrency(currentDeal.pricePerMaund, lang)} /{' '}
                  {lang === 'bn' ? 'মণ' : 'maund'}
                </span>
                <span className="font-label text-label-sm text-on-surface-muted block tabular-nums">
                  {formatCurrency(currentDeal.pricePerMaund, altLang)} /{' '}
                  {altLang === 'bn' ? 'মণ' : 'maund'}
                </span>
              </div>
              <div>
                <span className="font-label text-label-sm text-on-surface-variant block">
                  {STRINGS.farmerHome.harvestLabelBn} / {STRINGS.farmerHome.harvestLabelEn}
                </span>
                <span className="font-title text-title-lg text-on-surface">
                  {lang === 'bn' ? currentDeal.deliveryShortBn : currentDeal.deliveryShortEn}
                </span>
                <span className="font-label text-label-sm text-on-surface-muted block">
                  {lang === 'bn' ? currentDeal.deliveryFullEn : currentDeal.deliveryFullBn}
                </span>
              </div>
            </div>

            <div className="rounded-md bg-surface-container-high border border-outline px-gutter-md py-gutter-sm flex items-center gap-gutter-sm">
              <ShieldCheck
                className="w-5 h-5 text-on-surface-variant shrink-0"
                aria-hidden="true"
              />
              <p className="font-body text-label-md text-on-surface-variant">
                {STRINGS.farmerHome.priceLockedBannerBn} •{' '}
                {STRINGS.farmerHome.priceLockedBannerEn}
              </p>
            </div>
          </Card>
        </section>

        {/* Today's Market Price Card with Static SVG Line Chart */}
        <section className="flex flex-col gap-gutter-sm">
          <div>
            <h2 className="font-title text-title-lg text-on-surface">{marketTitle.primary}</h2>
            <p className="font-label text-label-md text-on-surface-variant">
              {marketSub.primary}
            </p>
          </div>

          <Card className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm">
              <div>
                <span className="font-body text-label-md text-on-surface-variant block">
                  {marketLoc.primary}
                </span>
                <span className="font-headline text-headline-lg text-on-surface tabular-nums">
                  {formatCurrency(MARKET_PRICE_SUMMARY.currentPrice, lang)} /{' '}
                  {lang === 'bn' ? 'মণ' : 'maund'}
                </span>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-high border border-outline text-on-surface">
                  <TrendingUp className="w-3.5 h-3.5 text-on-surface" aria-hidden="true" />
                  <span className="font-label text-label-sm text-on-surface tabular-nums">
                    +{formatCurrency(MARKET_PRICE_SUMMARY.weeklyChange, lang)}{' '}
                    {lang === 'bn'
                      ? STRINGS.farmerHome.weeklyTrendBn
                      : STRINGS.farmerHome.weeklyTrendEn}
                  </span>
                </span>
              </div>
            </div>

            <div className="w-full pt-gutter-xs">
              <svg
                viewBox="0 0 300 96"
                className="w-full h-24 overflow-visible"
                role="img"
                aria-label="7-day potato price trend in Bogura"
              >
                <defs>
                  <linearGradient id="silverArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line
                  x1="0"
                  y1="20"
                  x2="300"
                  y2="20"
                  stroke="var(--color-outline)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <line
                  x1="0"
                  y1="55"
                  x2="300"
                  y2="55"
                  stroke="var(--color-outline)"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
                <path d={chart.areaPath} fill="url(#silverArea)" />
                <path
                  d={chart.linePath}
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {chart.points.slice(0, -1).map((pt) => (
                  <circle
                    key={pt.x}
                    cx={pt.x}
                    cy={pt.y}
                    r="2.5"
                    fill="var(--color-primary-silver)"
                  />
                ))}
                <circle
                  cx={chart.last.x}
                  cy={chart.last.y}
                  r="4.5"
                  fill="var(--color-primary)"
                  stroke="var(--color-surface)"
                  strokeWidth="2"
                />
              </svg>
              <div className="flex items-center justify-between text-on-surface-muted pt-gutter-xs">
                <span className="font-label text-label-sm">
                  {STRINGS.farmerHome.sevenDaysAgoBn} • {STRINGS.farmerHome.sevenDaysAgoEn}
                </span>
                <span className="font-label text-label-sm">
                  {formatNumber(MARKET_PRICE_SUMMARY.series[0].price, lang)} →{' '}
                  {formatNumber(MARKET_PRICE_SUMMARY.series[6].price, lang)} ৳
                </span>
                <span className="font-label text-label-sm">
                  {STRINGS.farmerHome.todayBn} • {STRINGS.farmerHome.todayEn}
                </span>
              </div>
            </div>
          </Card>
        </section>

        {/* Optional Crop Swap Entry */}
        <section>
          <Link
            to="/swap"
            className="min-h-[64px] rounded-lg bg-surface-container border border-outline p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-surface-container-high hover:border-outline-bright transition-colors duration-state-change"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-11 h-11 rounded-md bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                <ArrowLeftRight className="w-5 h-5 text-on-surface" aria-hidden="true" />
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">{swapTitle.primary}</p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {swapTitle.secondary}
                </p>
              </div>
            </div>
            <span className="font-label text-label-md text-on-surface shrink-0 flex items-center gap-1">
              {swapCta.primary}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </main>
    </div>
  );
}

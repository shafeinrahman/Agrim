import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, HelpCircle, Mail, Phone, ShieldCheck, ShoppingBag, Sprout } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CROPS, PRICE_SERIES } from '../data/mockData';
import { formatCurrency, tx, STRINGS } from '../i18n/strings';
import { LanguageToggle } from '../components/LanguageToggle';
import { ThemeToggle } from '../components/ThemeToggle';
import { TickerStrip } from '../components/TickerStrip';
import { Logo } from '../components/Logo';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { OfferCard } from '../components/OfferCard';
import { PriceChart } from '../components/PriceChart';

// Homepage. Below 768px the layout is exactly the original single-column
// phone layout. From lg (1024px) it becomes a two-column hero (headline +
// role cards on the left, sample contract + today's prices on the right),
// with crop tiles, how-it-works and featured offers below it.
export function Welcome() {
  const { lang, setRole, offers } = useApp();
  const navigate = useNavigate();
  const handleSelectRole = (chosenRole, path) => { setRole(chosenRole); navigate(path); };

  const sampleOffer = offers.find((o) => o.status === 'available') || offers[0];
  const featuredOffers = offers.slice(0, 3);
  const todayPrices = CROPS.slice(0, 4).map((crop) => {
    const v = crop.varieties[0];
    const series = PRICE_SERIES[`${crop.id}:${v.id}`];
    const last = series[series.length - 1].price;
    const weekAgo = series[series.length - 8].price;
    return { crop, variety: v, price: last, chg: ((last - weekAgo) / weekAgo) * 100, series };
  });

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <header className="mx-auto flex w-full max-w-md md:max-w-3xl lg:max-w-7xl items-center justify-between gap-3 px-5 lg:px-8 py-5">
        <Logo variant="lockup" size={44} />
        {/* Desktop top nav — mobile keeps the bottom nav only. */}
        <nav className="hidden lg:flex items-center gap-1 nav-group" aria-label="Main navigation">
          <Link to="/" className="nav-btn nav-btn-active" aria-current="page">{tx(STRINGS.nav.home, lang)}</Link>
          <Link to="/market" className="nav-btn">{tx(STRINGS.nav.offers, lang)}</Link>
          <Link to="/deals" className="nav-btn">{tx(STRINGS.nav.deals, lang)}</Link>
          <Link to="/help" className="nav-btn">{tx(STRINGS.nav.help, lang)}</Link>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </header>

      <TickerStrip />

      <main className="mx-auto flex w-full max-w-md md:max-w-3xl lg:max-w-7xl flex-1 flex-col gap-6 px-5 lg:px-8 py-6 lg:py-10">
        <div className="lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:items-start">
          <div className="flex min-w-0 flex-col gap-6">
            <section className="flex flex-col gap-3">
              <h1 className="leading-tight">
                <span className="block text-lg font-medium text-on-surface-variant">{tx(STRINGS.taglineLead, lang)}</span>
                <span className="block text-[34px] sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">{tx(STRINGS.taglineMain, lang)}</span>
                <span className="block text-[28px] sm:text-3xl lg:text-4xl font-light text-on-surface leading-tight">{tx(STRINGS.taglineTail, lang)}</span>
              </h1>
              <span className="h-1 w-16 rounded-full bg-primary/80" aria-hidden="true" />
              <p className="text-base text-on-surface-variant">{tx(STRINGS.taglineSub, lang)}</p>
            </section>

            <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-1" aria-label="Choose your role">
              <p className="font-medium text-on-surface-variant md:col-span-2 lg:col-span-1">{tx(STRINGS.welcome.choosePrompt, lang)}</p>
              <button type="button" onClick={() => handleSelectRole('farmer', '/farmer')}
                className="min-h-[96px] w-full text-left rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between gap-3 hover:border-outline-bright transition-colors">
                <span className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center shrink-0"><Sprout className="w-6 h-6 text-on-primary" aria-hidden="true" /></span>
                  <span>
                    <span className="font-bold text-lg text-on-surface block">{tx(STRINGS.welcome.farmer, lang)}</span>
                    <span className="text-sm text-on-surface-variant block">{tx(STRINGS.welcome.farmerSub, lang)}</span>
                  </span>
                </span>
                <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => handleSelectRole('trader', '/trader')}
                className="min-h-[96px] w-full text-left rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between gap-3 hover:border-outline-bright transition-colors">
                <span className="flex items-center gap-3">
                  <span className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0"><ShoppingBag className="w-6 h-6 text-on-surface" aria-hidden="true" /></span>
                  <span>
                    <span className="font-bold text-lg text-on-surface block">{tx(STRINGS.welcome.trader, lang)}</span>
                    <span className="text-sm text-on-surface-variant block">{tx(STRINGS.welcome.traderSub, lang)}</span>
                  </span>
                </span>
                <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
              </button>
            </section>

            <section className="rounded-xl bg-surface-container border border-outline p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-on-surface-variant">{tx(STRINGS.welcome.insuranceNote, lang)}</p>
            </section>

            <section className="grid grid-cols-3 gap-2">
              <a href="tel:16200" className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
                <Phone className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.callShort, lang)}</span>
              </a>
              <a href={`mailto:${STRINGS.supportEmail}`} className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
                <Mail className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.emailShort, lang)}</span>
              </a>
              <Link to="/help" className="min-h-[56px] rounded-lg bg-surface-container border border-outline flex flex-col items-center justify-center gap-0.5 text-on-surface hover:border-outline-bright">
                <HelpCircle className="w-5 h-5" aria-hidden="true" /><span className="text-xs font-medium">{tx(STRINGS.help.faqShort, lang)}</span>
              </Link>
            </section>
          </div>

          {/* Desktop-only right column: sample contract + today's prices,
              built from the existing OfferCard / PriceChart components. */}
          <div className="hidden lg:flex min-w-0 flex-col gap-4">
            {sampleOffer && (
              <section className="flex flex-col gap-3" aria-label={tx(STRINGS.welcome.sampleContract, lang)}>
                <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.welcome.sampleContract, lang)}</h2>
                <OfferCard offer={sampleOffer} />
              </section>
            )}
            <Card className="flex flex-col gap-3">
              <h2 className="font-bold text-lg text-on-surface">{tx(STRINGS.welcome.todayPrices, lang)}</h2>
              <div className="flex flex-col gap-3">
                {todayPrices.map(({ crop, variety, price, chg, series }) => (
                  <div key={crop.id} className="flex items-center gap-3 min-w-0 pb-3 border-b border-outline last:border-0 last:pb-0">
                    <span className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                      <CropIcon cropId={crop.id} className="w-5 h-5 text-on-surface" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="font-medium text-on-surface block truncate">{lang === 'bn' ? `${crop.nameBn} (${variety.bn})` : `${crop.nameEn} (${variety.en})`}</span>
                      <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(price, lang)}/kg <span className={chg >= 0 ? 'text-emerald-600 dark:text-emerald-400 font-semibold' : 'text-red-600 dark:text-red-400 font-semibold'}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}%</span></span>
                    </span>
                    <PriceChart series={series.slice(-14)} height={36} className="w-20 shrink-0" />
                  </div>
                ))}
              </div>
              <Link to="/prices" className="min-h-[48px] rounded-lg bg-surface-container-high border border-outline flex items-center justify-center font-medium text-on-surface hover:border-outline-bright">
                {tx(STRINGS.home.seePrices, lang)}
              </Link>
            </Card>
          </div>
        </div>

        {/* Desktop-only sections below the hero. */}
        <div className="hidden lg:flex lg:flex-col lg:gap-10 lg:pt-4">
          <section className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3 flex-wrap">
              <h2 className="font-bold text-2xl text-on-surface">{tx(STRINGS.welcome.browseCrops, lang)}</h2>
              <Link to="/market" className="text-sm font-medium text-primary hover:underline">{tx(STRINGS.common.viewAll, lang)}</Link>
            </div>
            <div className="grid grid-cols-5 gap-3">
              {CROPS.map((crop) => (
                <Link key={crop.id} to="/market" className="min-h-[7.5rem] rounded-xl bg-surface-container border border-outline p-4 flex flex-col items-center justify-center gap-2 text-center hover:border-outline-bright transition-colors">
                  <CropIcon cropId={crop.id} className="w-8 h-8 text-on-surface" />
                  <span className="font-semibold text-on-surface leading-tight">{lang === 'bn' ? crop.nameBn : crop.nameEn}</span>
                  {crop.type === 'processed' && <span className="inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-medium text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-950 dark:border-violet-800">{tx(STRINGS.crops.processed, lang)}</span>}
                  <span className="text-xs text-on-surface-variant">{crop.varieties.length} {tx(STRINGS.common.variety, lang)}</span>
                </Link>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="font-bold text-2xl text-on-surface">{tx(STRINGS.welcome.howTitle, lang)}</h2>
            <div className="grid grid-cols-3 gap-3">
              {[
                [STRINGS.welcome.howStep1Title, STRINGS.welcome.howStep1Body],
                [STRINGS.welcome.howStep2Title, STRINGS.welcome.howStep2Body],
                [STRINGS.welcome.howStep3Title, STRINGS.welcome.howStep3Body],
              ].map(([t, b], i) => (
                <Card key={i} className="flex flex-col gap-2">
                  <p className="font-bold text-on-surface">{tx(t, lang)}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{tx(b, lang)}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3 flex-wrap">
              <h2 className="font-bold text-2xl text-on-surface">{tx(STRINGS.welcome.featuredTitle, lang)}</h2>
              <Link to="/market" className="text-sm font-medium text-primary hover:underline">{tx(STRINGS.common.viewAll, lang)}</Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {featuredOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}
            </div>
          </section>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-md md:max-w-3xl lg:max-w-7xl flex-col items-center gap-3 px-5 lg:px-8 pb-6 pt-2">
        {/* Protection-agency entry: bigger and easy to find, at the BOTTOM,
            muted/secondary — clearly quieter than the Farmer / Trader buttons. */}
        <button type="button" onClick={() => { setRole('agency'); navigate('/agency'); }}
          className="w-full lg:max-w-xl min-h-[64px] rounded-xl bg-surface-container border border-outline px-4 py-3 flex items-center justify-between gap-3 shadow-sm hover:border-outline-bright">
          <span className="flex items-center gap-3 text-left">
            <span className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-on-surface-variant" aria-hidden="true" />
            </span>
            <span>
              <span className="font-semibold text-base text-on-surface block">{tx(STRINGS.welcome.agencyLink, lang)}</span>
              <span className="text-xs text-on-surface-variant block">{tx(STRINGS.welcome.agencyLinkSub, lang)}</span>
            </span>
          </span>
          <ArrowRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
        </button>
        <p className="text-xs text-on-surface-muted">{tx(STRINGS.welcome.demoNote, lang)}</p>
      </footer>
    </div>
  );
}

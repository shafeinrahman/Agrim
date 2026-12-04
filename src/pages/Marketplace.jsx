import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, ArrowRight, Check, Search, Users } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { CROPS } from '../data/mockData';
import { formatNumber, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { OfferCard } from '../components/OfferCard';

export function Marketplace() {
  const { lang, offers, groupOrder, groupJoined, joinGroupOrder } = useApp();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const pageTitle = pickText(STRINGS.marketplace.titleBn, STRINGS.marketplace.titleEn, lang);
  const groupTitle = pickText(
    STRINGS.marketplace.groupTitleBn,
    STRINGS.marketplace.groupJoinEn,
    lang
  );
  const joinBtn = groupJoined
    ? pickText(STRINGS.marketplace.groupJoinedBn, STRINGS.marketplace.groupJoinedEn, lang)
    : pickText(STRINGS.marketplace.groupJoinBn, STRINGS.marketplace.groupJoinEn, lang);

  const filteredOffers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return offers.filter((offer) => {
      const matchesCrop = activeFilter === 'all' || offer.cropId === activeFilter;
      const matchesSearch =
        !q ||
        offer.searchTokens.toLowerCase().includes(q) ||
        offer.cropBn.toLowerCase().includes(q) ||
        offer.cropEn.toLowerCase().includes(q) ||
        offer.districtBn.toLowerCase().includes(q) ||
        offer.districtEn.toLowerCase().includes(q) ||
        offer.farmerBn.toLowerCase().includes(q) ||
        offer.farmerEn.toLowerCase().includes(q);
      return matchesCrop && matchesSearch;
    });
  }, [offers, activeFilter, searchQuery]);

  const progressPct = Math.round(
    (groupOrder.joinedCount / Math.max(1, groupOrder.targetCount)) * 100
  );

  const groupProgressBn = `${formatNumber(groupOrder.targetCount, 'bn')} জনের মধ্যে ${formatNumber(
    groupOrder.joinedCount,
    'bn'
  )} জন যোগ দিয়েছেন`;
  const groupProgressEn = `${groupOrder.joinedCount}/${groupOrder.targetCount} joined`;

  const groupSub =
    lang === 'bn'
      ? `${STRINGS.marketplace.groupJoinEn} • ${formatUnitQuantity(
          groupOrder.quantityMaunds,
          'bn'
        )} ${groupOrder.cropBn} (${groupOrder.districtBn})`
      : `${STRINGS.marketplace.groupTitleBn} • ${formatUnitQuantity(
          groupOrder.quantityMaunds,
          'en'
        )} ${groupOrder.cropEn} (${groupOrder.districtEn})`;

  const swapText = pickText(STRINGS.marketplace.swapBannerBn, STRINGS.marketplace.swapBannerEn, lang);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        {/* Page Title & Search Bar */}
        <section className="flex flex-col gap-gutter-md">
          <div>
            <h1 className="font-headline text-headline-lg text-on-surface">{pageTitle.primary}</h1>
            <p className="font-label text-body-md text-on-surface-variant">{pageTitle.secondary}</p>
          </div>

          <div className="relative">
            <Search
              className="w-5 h-5 text-on-surface-variant absolute left-gutter-md top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="offer-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={STRINGS.marketplace.searchPlaceholder}
              aria-label="Search crop or district"
              className="min-h-[52px] w-full rounded-md bg-surface-container border border-outline pl-12 pr-gutter-md font-body text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-outline-bright focus:outline-none"
            />
          </div>

          {/* Crop Filter Chips */}
          <div
            className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
            role="group"
            aria-label="Filter by crop"
          >
            <button
              type="button"
              aria-pressed={activeFilter === 'all'}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[48px] px-gutter-md rounded-full border flex items-center gap-gutter-xs shrink-0 transition-colors duration-state-change ${
                activeFilter === 'all'
                  ? 'bg-gradient-to-b from-primary to-primary-silver text-on-primary border-outline-bright'
                  : 'bg-surface-container text-on-surface border-outline hover:border-outline-bright'
              }`}
            >
              <span className="font-body text-label-lg">
                {lang === 'bn' ? STRINGS.marketplace.filterAllBn : STRINGS.marketplace.filterAllEn}
              </span>
              <span
                className={`font-label text-label-sm ${
                  activeFilter === 'all' ? 'text-on-primary' : 'text-on-surface-variant'
                }`}
              >
                {lang === 'bn' ? STRINGS.marketplace.filterAllEn : STRINGS.marketplace.filterAllBn}
              </span>
            </button>

            {CROPS.map((crop) => {
              const selected = activeFilter === crop.id;
              const chipLabel = pickText(crop.nameBn, crop.nameEn, lang);
              return (
                <button
                  key={crop.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveFilter(crop.id)}
                  className={`min-h-[48px] px-gutter-md rounded-full border flex items-center gap-gutter-xs shrink-0 transition-colors duration-state-change ${
                    selected
                      ? 'bg-gradient-to-b from-primary to-primary-silver text-on-primary border-outline-bright'
                      : 'bg-surface-container text-on-surface border-outline hover:border-outline-bright'
                  }`}
                >
                  <span className="font-body text-label-lg">{chipLabel.primary}</span>
                  <span
                    className={`font-label text-label-sm ${
                      selected ? 'text-on-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {chipLabel.secondary}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Group Order Card */}
        <section>
          <Card variant="highlight" className="flex flex-col gap-gutter-md">
            <header className="flex items-start justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <Users className="w-6 h-6 text-on-surface shrink-0" aria-hidden="true" />
                <div>
                  <h2 className="font-title text-title-lg text-on-surface">
                    {groupTitle.primary}
                  </h2>
                  <p className="font-label text-label-sm text-on-surface-variant">{groupSub}</p>
                </div>
              </div>
            </header>

            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-xs">
                <span className="font-body text-label-md text-on-surface">
                  {lang === 'bn' ? groupProgressBn : groupProgressEn}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums shrink-0">
                  {lang === 'bn' ? groupProgressEn : groupProgressBn}
                </span>
              </div>
              <div
                className="w-full h-2.5 rounded-full bg-surface border border-outline overflow-hidden"
                role="progressbar"
                aria-valuenow={groupOrder.joinedCount}
                aria-valuemin={0}
                aria-valuemax={groupOrder.targetCount}
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-silver to-primary transition-all duration-surface-enter ease-surface-enter"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <button
                type="button"
                onClick={joinGroupOrder}
                disabled={groupJoined}
                className={`min-h-[52px] w-full rounded-md border flex flex-col items-center justify-center px-gutter-md py-gutter-xs transition-all duration-state-change ${
                  groupJoined
                    ? 'bg-surface-container-high border-outline-bright text-on-surface'
                    : 'bg-gradient-to-b from-primary to-primary-silver border-outline-bright text-on-primary hover:opacity-95'
                }`}
              >
                <span className="font-body text-label-lg flex items-center gap-gutter-xs">
                  {groupJoined && <Check className="w-4 h-4" aria-hidden="true" />}
                  {joinBtn.primary}
                </span>
                <span
                  className={`font-label text-label-sm ${
                    groupJoined ? 'text-on-surface-variant' : 'text-on-primary'
                  }`}
                >
                  {joinBtn.secondary}
                </span>
              </button>

              {groupJoined && (
                <Link
                  to={`/deal/${groupOrder.id}`}
                  className="min-h-[48px] w-full rounded-md bg-surface-container-high border border-outline flex items-center justify-center gap-gutter-xs text-on-surface hover:border-outline-bright text-label-md font-label"
                >
                  <span>
                    {lang === 'bn'
                      ? 'দলগত চুক্তির বিবরণ দেখুন • View group deal'
                      : 'View group deal details'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </Card>
        </section>

        {/* Offer Cards List */}
        <section className="flex flex-col gap-gutter-md" aria-label="Available offers">
          {filteredOffers.length > 0 ? (
            filteredOffers.map((offer) => <OfferCard key={offer.id} offer={offer} />)
          ) : (
            <Card className="flex flex-col items-center text-center gap-gutter-md py-gutter-xl">
              <p className="font-title text-title-md text-on-surface">
                {lang === 'bn'
                  ? STRINGS.marketplace.emptyTitleBn
                  : STRINGS.marketplace.emptyTitleEn}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter('all');
                  setSearchQuery('');
                }}
                className="min-h-[48px] px-gutter-lg rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright font-body text-label-lg"
              >
                {lang === 'bn'
                  ? STRINGS.marketplace.resetFilterBn
                  : STRINGS.marketplace.resetFilterEn}
              </button>
            </Card>
          )}
        </section>

        {/* Swap Screen Entry */}
        <section>
          <Link
            to="/swap"
            className="min-h-[56px] rounded-lg bg-surface-container border border-outline px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm hover:border-outline-bright transition-colors"
          >
            <div className="flex items-center gap-gutter-sm">
              <ArrowLeftRight className="w-5 h-5 text-on-surface-variant shrink-0" aria-hidden="true" />
              <div>
                <p className="font-body text-label-lg text-on-surface">{swapText.primary}</p>
                <p className="font-label text-label-sm text-on-surface-variant">
                  {swapText.secondary}
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-on-surface-variant shrink-0" aria-hidden="true" />
          </Link>
        </section>
      </main>
    </div>
  );
}

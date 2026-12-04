import { useState } from 'react';
import { pickText, useApp } from '../context/AppContext';
import { formatNumber, STRINGS } from '../i18n/strings';
import { DealCard } from '../components/DealCard';
import { Header } from '../components/Header';

export function MyDeals() {
  const { lang, deals } = useApp();
  const [activeTab, setActiveTab] = useState('active');

  const activeDeals = deals.filter((d) => d.tab === 'active');
  const completedDeals = deals.filter((d) => d.tab === 'completed');

  const pageTitle = pickText(STRINGS.myDeals.titleBn, 'My Deals', lang);
  const pageSub =
    lang === 'bn'
      ? STRINGS.myDeals.titleEn
      : 'আমার চুক্তি • পাকা দাম ও ডেলিভারি দেখুন';

  const activeTabLabel =
    lang === 'bn'
      ? `${STRINGS.myDeals.activeTabBn} (${formatNumber(activeDeals.length, 'bn')})`
      : `${STRINGS.myDeals.activeTabEn} (${activeDeals.length})`;
  const activeTabSub =
    lang === 'bn' ? STRINGS.myDeals.activeTabEn : STRINGS.myDeals.activeTabBn;

  const completedTabLabel =
    lang === 'bn'
      ? `${STRINGS.myDeals.completedTabBn} (${formatNumber(completedDeals.length, 'bn')})`
      : `${STRINGS.myDeals.completedTabEn} (${completedDeals.length})`;
  const completedTabSub =
    lang === 'bn' ? STRINGS.myDeals.completedTabEn : STRINGS.myDeals.completedTabBn;

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">{pageTitle.primary}</h1>
          <p className="font-label text-body-md text-on-surface-variant">{pageSub}</p>
        </div>

        {/* Segmented Tabs: Active / Completed */}
        <div className="w-full">
          <div
            role="tablist"
            aria-label="Deals filter"
            className="grid grid-cols-2 gap-gutter-xs p-gutter-xs rounded-md bg-surface-container border border-outline"
          >
            <button
              type="button"
              role="tab"
              id="tab-active"
              aria-selected={activeTab === 'active'}
              aria-controls="panel-active"
              onClick={() => setActiveTab('active')}
              className={`min-h-[52px] rounded-sm flex flex-col items-center justify-center py-gutter-xs px-gutter-sm transition-colors duration-state-change ${
                activeTab === 'active'
                  ? 'bg-gradient-to-b from-primary to-primary-silver text-on-primary'
                  : 'bg-transparent text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="font-body text-label-lg">{activeTabLabel}</span>
              <span className="font-label text-label-sm">{activeTabSub}</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-completed"
              aria-selected={activeTab === 'completed'}
              aria-controls="panel-completed"
              onClick={() => setActiveTab('completed')}
              className={`min-h-[52px] rounded-sm flex flex-col items-center justify-center py-gutter-xs px-gutter-sm transition-colors duration-state-change ${
                activeTab === 'completed'
                  ? 'bg-gradient-to-b from-primary to-primary-silver text-on-primary'
                  : 'bg-transparent text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="font-body text-label-lg">{completedTabLabel}</span>
              <span className="font-label text-label-sm">{completedTabSub}</span>
            </button>
          </div>

          {activeTab === 'active' ? (
            <div
              role="tabpanel"
              id="panel-active"
              aria-labelledby="tab-active"
              className="mt-gutter-md flex flex-col gap-gutter-md"
            >
              {activeDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          ) : (
            <div
              role="tabpanel"
              id="panel-completed"
              aria-labelledby="tab-completed"
              className="mt-gutter-md flex flex-col gap-gutter-md"
            >
              {completedDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} isCompleted />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

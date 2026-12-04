import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, Landmark, Shield, Smartphone } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';
import { StatusLabel } from '../components/StatusLabel';
import { Timeline } from '../components/Timeline';

export function DealDetails() {
  const { id } = useParams();
  const { lang, offers, deals, groupOrder, confirmDealBooking } = useApp();
  const [paymentMethod, setPaymentMethod] = useState('bkash');
  const [confirmed, setConfirmed] = useState(false);

  const matchedDeal =
    deals.find((d) => d.id === id) ||
    offers.find((o) => o.id === id) ||
    (groupOrder.id === id ? groupOrder : null) ||
    offers[0];

  const totalAmount =
    matchedDeal.totalAmount || matchedDeal.quantityMaunds * matchedDeal.pricePerMaund;
  const altLang = lang === 'bn' ? 'en' : 'bn';

  const heading = pickText(
    `${matchedDeal.cropBn} • ${matchedDeal.farmerBn} (${matchedDeal.districtBn})`,
    `${matchedDeal.cropEn} • ${matchedDeal.farmerEn} • ${matchedDeal.districtEn}`,
    lang
  );
  const timelineTitle = pickText(
    STRINGS.dealDetails.timelineTitleBn,
    STRINGS.dealDetails.timelineSubBn,
    lang
  );
  const safetyCopy = pickText(
    STRINGS.dealDetails.safetyExtendedBn,
    STRINGS.dealDetails.safetyExtendedEn,
    lang
  );
  const confirmBtn = pickText(
    STRINGS.dealDetails.confirmBtnBn,
    STRINGS.dealDetails.confirmBtnEn,
    lang
  );
  const successTitle = pickText(
    STRINGS.dealDetails.successTitleBn,
    STRINGS.dealDetails.successTitleEn,
    lang
  );
  const successBody = pickText(
    STRINGS.dealDetails.successBodyBn,
    STRINGS.dealDetails.successBodyEn,
    lang
  );
  const goDeals = pickText(STRINGS.dealDetails.goDealsBn, STRINGS.dealDetails.goDealsEn, lang);

  const handleConfirm = () => {
    confirmDealBooking(matchedDeal);
    setConfirmed(true);
  };

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header
        backTo="/market"
        titleBn={STRINGS.dealDetails.headerBn}
        titleEn={STRINGS.dealDetails.headerEn}
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        {confirmed ? (
          <section className="flex flex-col items-center text-center gap-gutter-lg py-gutter-xl flex-1 justify-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-b from-primary to-primary-silver border border-outline-bright flex items-center justify-center">
              <Check className="w-10 h-10 text-on-primary" strokeWidth={2.5} aria-hidden="true" />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-on-surface">
                {successTitle.primary}
              </h1>
              <p className="font-label text-title-md text-on-surface-variant">
                {successTitle.secondary}
              </p>
            </div>

            <Card className="w-full text-left flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-body text-label-md text-on-surface-variant">
                  {heading.primary}
                </span>
                <StatusLabel status="locked" />
              </div>
              <div className="flex items-center justify-between pt-gutter-xs border-t border-outline">
                <span className="font-label text-label-md text-on-surface-variant">
                  {STRINGS.dealDetails.paymentMethodBn}
                </span>
                <span className="font-body text-label-lg text-on-surface">
                  {paymentMethod === 'bkash'
                    ? `${STRINGS.dealDetails.bkashBn} (${STRINGS.dealDetails.bkashEn})`
                    : `${STRINGS.dealDetails.bankBn} (${STRINGS.dealDetails.bankEn})`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-on-surface-variant">
                  {STRINGS.dealDetails.totalPrefixBn} • {STRINGS.dealDetails.totalPrefixEn}
                </span>
                <span className="font-headline text-title-lg text-on-surface tabular-nums">
                  {formatCurrency(totalAmount, lang)}
                </span>
              </div>
            </Card>

            <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
              {successBody.primary}
            </p>

            <Link
              to="/deals"
              className="min-h-[56px] w-full rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright flex flex-col items-center justify-center px-gutter-lg py-gutter-sm hover:opacity-95 transition-opacity"
            >
              <span className="font-body text-label-lg text-on-primary">{goDeals.primary}</span>
              <span className="font-label text-label-md text-on-primary">{goDeals.secondary}</span>
            </Link>
          </section>
        ) : (
          <>
            {/* Deal Summary Card */}
            <Card className="flex flex-col gap-gutter-md">
              <header className="flex items-start justify-between gap-gutter-sm">
                <div className="flex items-center gap-gutter-md min-w-0">
                  <div className="w-12 h-12 rounded-md bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                    <CropIcon cropId={matchedDeal.cropId} className="w-6 h-6 text-on-surface" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="font-headline text-headline-md text-on-surface">
                      {heading.primary}
                    </h1>
                    <p className="font-label text-label-sm text-on-surface-variant">
                      {heading.secondary}
                    </p>
                  </div>
                </div>
                <StatusLabel status={matchedDeal.status || 'verified'} />
              </header>

              <div className="grid grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-outline">
                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    {STRINGS.dealDetails.qtyLabelBn} • {STRINGS.dealDetails.qtyLabelEn}
                  </span>
                  <span className="font-title text-title-lg text-on-surface tabular-nums">
                    {formatUnitQuantity(matchedDeal.quantityMaunds, lang)}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-muted block tabular-nums">
                    {formatUnitQuantity(matchedDeal.quantityMaunds, altLang)}
                  </span>
                </div>

                <div>
                  <span className="font-label text-label-sm text-on-surface-variant block">
                    {STRINGS.dealDetails.priceLabelBn} • {STRINGS.dealDetails.priceLabelEn}
                  </span>
                  <span className="font-title text-title-lg text-on-surface tabular-nums">
                    {formatCurrency(matchedDeal.pricePerMaund, lang)} /{' '}
                    {lang === 'bn' ? 'মণ' : 'maund'}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-muted block tabular-nums">
                    {STRINGS.dealDetails.totalPrefixEn}: {formatCurrency(totalAmount, lang)}
                  </span>
                </div>

                <div className="col-span-2 pt-gutter-xs border-t border-outline flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-label-md text-on-surface-variant">
                    {STRINGS.dealDetails.deliveryLabelBn} • {STRINGS.dealDetails.deliveryLabelEn}
                  </span>
                  <span className="font-body text-label-lg text-on-surface">
                    {lang === 'bn'
                      ? `${matchedDeal.deliveryFullBn} • ${matchedDeal.deliveryShortEn}`
                      : `${matchedDeal.deliveryFullEn} • ${matchedDeal.deliveryShortBn}`}
                  </span>
                </div>
              </div>
            </Card>

            {/* 4-Step Vertical Timeline */}
            <section className="flex flex-col gap-gutter-sm">
              <div>
                <h2 className="font-title text-title-lg text-on-surface">
                  {timelineTitle.primary}
                </h2>
                <p className="font-label text-label-md text-on-surface-variant">
                  {timelineTitle.secondary}
                </p>
              </div>

              <Timeline
                totalAmount={totalAmount}
                currentStep={matchedDeal.timelineStep || 2}
              />
            </section>

            {/* Safety Explanation Card */}
            <section className="rounded-lg bg-surface-container-high border border-outline-bright p-gutter-md flex items-start gap-gutter-md">
              <Shield className="w-5 h-5 text-on-surface shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-body text-body-md text-on-surface">{safetyCopy.primary}</p>
                <p className="font-label text-label-md text-on-surface-variant">
                  {safetyCopy.secondary}
                </p>
              </div>
            </section>

            {/* Static Payment Options */}
            <section className="flex flex-col gap-gutter-sm">
              <p className="font-body text-label-lg text-on-surface">
                {STRINGS.dealDetails.paymentMethodBn} • {STRINGS.dealDetails.paymentMethodEn}
              </p>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  aria-pressed={paymentMethod === 'bkash'}
                  onClick={() => setPaymentMethod('bkash')}
                  className={`min-h-[60px] rounded-md p-gutter-md flex items-center gap-gutter-sm text-left transition-colors duration-state-change ${
                    paymentMethod === 'bkash'
                      ? 'bg-surface-container-high border border-outline-bright'
                      : 'bg-surface-container border border-outline hover:border-outline-bright'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-on-surface shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-body text-label-lg text-on-surface block">
                      {lang === 'bn' ? STRINGS.dealDetails.bkashBn : STRINGS.dealDetails.bkashEn}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {lang === 'bn' ? STRINGS.dealDetails.bkashEn : STRINGS.dealDetails.bkashBn}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  aria-pressed={paymentMethod === 'bank'}
                  onClick={() => setPaymentMethod('bank')}
                  className={`min-h-[60px] rounded-md p-gutter-md flex items-center gap-gutter-sm text-left transition-colors duration-state-change ${
                    paymentMethod === 'bank'
                      ? 'bg-surface-container-high border border-outline-bright'
                      : 'bg-surface-container border border-outline hover:border-outline-bright'
                  }`}
                >
                  <Landmark
                    className="w-5 h-5 text-on-surface-variant shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-body text-label-lg text-on-surface block">
                      {lang === 'bn' ? STRINGS.dealDetails.bankBn : STRINGS.dealDetails.bankEn}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {lang === 'bn' ? STRINGS.dealDetails.bankEn : STRINGS.dealDetails.bankBn}
                    </span>
                  </div>
                </button>
              </div>
            </section>

            {/* Primary Confirm Button */}
            <section className="pt-gutter-xs">
              <button
                type="button"
                onClick={handleConfirm}
                className="min-h-[60px] w-full px-gutter-lg py-gutter-md rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright flex flex-col items-center justify-center shadow-card transition-opacity duration-state-change ease-state-change hover:opacity-95"
              >
                <span className="font-headline text-title-md text-on-primary">
                  {confirmBtn.primary}
                </span>
                <span className="font-label text-label-md text-on-primary">
                  {confirmBtn.secondary}
                </span>
              </button>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

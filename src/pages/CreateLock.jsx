import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { CROPS, HARVEST_DATE_OPTIONS } from '../data/mockData';
import { formatCurrency, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';
import { StepProgress } from '../components/StepProgress';

export function CreateLock() {
  const { lang, addFarmerPriceLock } = useApp();
  const [step, setStep] = useState(1);
  const [selectedCropId, setSelectedCropId] = useState(CROPS[0].id);
  const [quantity, setQuantity] = useState(40);
  const [harvestDate, setHarvestDate] = useState(HARVEST_DATE_OPTIONS[0].value);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedCrop = CROPS.find((c) => c.id === selectedCropId) || CROPS[0];
  const totalAmount = quantity * selectedCrop.defaultPrice;
  const altLang = lang === 'bn' ? 'en' : 'bn';

  const matchedQuickDate = HARVEST_DATE_OPTIONS.find((opt) => opt.value === harvestDate);
  const resolvedDateMeta = matchedQuickDate || {
    value: harvestDate,
    labelBn: harvestDate,
    labelEn: harvestDate,
  };

  const handleNext = () => {
    if (step < 4) {
      setStep((s) => s + 1);
      return;
    }
    addFarmerPriceLock({
      crop: selectedCrop,
      quantityMaunds: quantity,
      harvestDate: resolvedDateMeta,
    });
    setIsSuccess(true);
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const step1Title = pickText(STRINGS.createLock.step1TitleBn, STRINGS.createLock.step1TitleEn, lang);
  const step2Title = pickText(STRINGS.createLock.step2TitleBn, STRINGS.createLock.step2TitleEn, lang);
  const step3Title = pickText(STRINGS.createLock.step3TitleBn, STRINGS.createLock.step3TitleEn, lang);
  const step4Title = pickText(STRINGS.createLock.step4TitleBn, STRINGS.createLock.step4TitleEn, lang);
  const nextLabel =
    step === 4
      ? pickText(STRINGS.createLock.confirmBn, STRINGS.createLock.confirmEn, lang)
      : pickText(STRINGS.createLock.nextBn, STRINGS.createLock.nextEn, lang);
  const successTitle = pickText(
    STRINGS.createLock.successTitleBn,
    STRINGS.createLock.successTitleEn,
    lang
  );
  const successBody = pickText(
    STRINGS.createLock.successBodyBn,
    STRINGS.createLock.successBodyEn,
    lang
  );
  const toMarket = pickText(STRINGS.createLock.toMarketBn, STRINGS.createLock.toMarketEn, lang);
  const toDeals = pickText(STRINGS.createLock.toDealsBn, STRINGS.createLock.toDealsEn, lang);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header
        backTo="/farmer"
        titleBn={STRINGS.createLock.headerBn}
        titleEn={STRINGS.createLock.headerEn}
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col justify-between gap-gutter-lg">
        {!isSuccess && <StepProgress step={step} total={4} />}

        {/* Step 1: Choose Crop */}
        {!isSuccess && step === 1 && (
          <section className="flex flex-col gap-gutter-md flex-1">
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">
                {step1Title.primary}
              </h1>
              <p className="font-label text-body-md text-on-surface-variant">
                {step1Title.secondary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-md">
              {CROPS.map((crop) => {
                const isSelected = crop.id === selectedCropId;
                const cropTitle = pickText(crop.nameBn, crop.nameEn, lang);
                return (
                  <button
                    key={crop.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCropId(crop.id)}
                    className={`min-h-[132px] rounded-lg p-gutter-md flex flex-col items-center justify-center gap-gutter-sm text-center transition-colors duration-state-change ease-state-change ${
                      isSelected
                        ? 'bg-surface-container-high border border-outline-bright'
                        : 'bg-surface-container border border-outline hover:border-outline-bright'
                    }`}
                  >
                    <CropIcon
                      cropId={crop.id}
                      className={`w-9 h-9 ${
                        isSelected ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    />
                    <div>
                      <span className="font-title text-title-lg text-on-surface block">
                        {cropTitle.primary}
                      </span>
                      <span className="font-label text-label-md text-on-surface-variant block">
                        {cropTitle.secondary}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-muted block mt-0.5 tabular-nums">
                        {formatCurrency(crop.defaultPrice, lang)} /{' '}
                        {lang === 'bn' ? 'মণ' : 'maund'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Step 2: Quantity in Maunds with +/- Stepper */}
        {!isSuccess && step === 2 && (
          <section className="flex flex-col gap-gutter-lg flex-1">
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">
                {step2Title.primary}
              </h1>
              <p className="font-label text-body-md text-on-surface-variant">
                {step2Title.secondary}
              </p>
            </div>

            <div
              role="group"
              aria-labelledby="stp-qty-label"
              className="w-full rounded-lg bg-surface-container border border-outline p-gutter-lg flex items-center justify-between gap-gutter-md"
            >
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(5, q - 5))}
                className="min-h-[56px] min-w-[56px] rounded-md bg-surface-container-high border border-outline text-on-surface flex items-center justify-center hover:border-outline-bright"
              >
                <Minus className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex flex-col items-center text-center">
                <span
                  id="stp-qty-label"
                  className="font-headline text-display-lg-mobile text-on-surface tabular-nums"
                >
                  {formatUnitQuantity(quantity, lang)}
                </span>
                <span className="font-label text-body-md text-on-surface-variant tabular-nums">
                  {formatUnitQuantity(quantity, altLang)}
                </span>
              </div>

              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(500, q + 5))}
                className="min-h-[56px] min-w-[56px] rounded-md bg-gradient-to-b from-primary to-primary-silver border border-outline-bright text-on-primary flex items-center justify-center hover:opacity-95"
              >
                <Plus className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-lg bg-surface-container border border-outline p-gutter-md flex items-center justify-between gap-gutter-sm">
              <span className="font-body text-body-md text-on-surface-variant">
                {STRINGS.createLock.estimateLabelBn} • {STRINGS.createLock.estimateLabelEn}
              </span>
              <span className="font-title text-title-lg text-on-surface tabular-nums">
                {formatCurrency(totalAmount, lang)}
              </span>
            </div>
          </section>
        )}

        {/* Step 3: Expected Harvest Date Picker */}
        {!isSuccess && step === 3 && (
          <section className="flex flex-col gap-gutter-lg flex-1">
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">
                {step3Title.primary}
              </h1>
              <p className="font-label text-body-md text-on-surface-variant">
                {step3Title.secondary}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <label htmlFor="harvest-date" className="font-body text-label-lg text-on-surface">
                {STRINGS.createLock.pickDateBn} • {STRINGS.createLock.pickDateEn}
              </label>
              <input
                id="harvest-date"
                type="date"
                value={harvestDate}
                onChange={(e) => setHarvestDate(e.target.value)}
                className="min-h-[56px] w-full rounded-md bg-surface-container border border-outline-bright px-gutter-md text-body-lg font-label text-on-surface focus:border-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              {HARVEST_DATE_OPTIONS.map((option) => {
                const active = harvestDate === option.value;
                const optLabel = pickText(option.labelBn, option.labelEn, lang);
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setHarvestDate(option.value)}
                    className={`min-h-[52px] rounded-md px-gutter-md py-gutter-sm text-left transition-colors duration-state-change ${
                      active
                        ? 'bg-surface-container-high border border-outline-bright'
                        : 'bg-surface-container border border-outline hover:border-outline-bright'
                    }`}
                  >
                    <span className="font-body text-label-lg text-on-surface block">
                      {optLabel.primary}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant block">
                      {optLabel.secondary}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Step 4: Review & Confirm */}
        {!isSuccess && step === 4 && (
          <section className="flex flex-col gap-gutter-md flex-1">
            <div>
              <h1 className="font-headline text-headline-lg text-on-surface">
                {step4Title.primary}
              </h1>
              <p className="font-label text-body-md text-on-surface-variant">
                {step4Title.secondary}
              </p>
            </div>

            <article className="rounded-lg bg-surface-container border border-outline-bright p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between pb-gutter-sm border-b border-outline gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">
                  {STRINGS.createLock.cropRowBn} • {STRINGS.createLock.cropRowEn}
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {selectedCrop.nameBn} ({selectedCrop.nameEn})
                </span>
              </div>

              <div className="flex items-center justify-between pb-gutter-sm border-b border-outline gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">
                  {STRINGS.createLock.qtyRowBn} • {STRINGS.createLock.qtyRowEn}
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {formatUnitQuantity(quantity, lang)} ({formatUnitQuantity(quantity, altLang)})
                </span>
              </div>

              <div className="flex items-center justify-between pb-gutter-sm border-b border-outline gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">
                  {STRINGS.createLock.rateRowBn} • {STRINGS.createLock.rateRowEn}
                </span>
                <span className="font-title text-title-md text-on-surface tabular-nums">
                  {formatCurrency(selectedCrop.defaultPrice, lang)} /{' '}
                  {lang === 'bn' ? 'মণ' : 'maund'}
                </span>
              </div>

              <div className="flex items-center justify-between pb-gutter-sm border-b border-outline gap-gutter-sm">
                <span className="font-body text-body-md text-on-surface-variant">
                  {STRINGS.createLock.dateRowBn} • {STRINGS.createLock.dateRowEn}
                </span>
                <span className="font-title text-title-md text-on-surface">
                  {lang === 'bn' ? resolvedDateMeta.labelBn : resolvedDateMeta.labelEn}
                </span>
              </div>

              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-title text-title-md text-on-surface">
                  {STRINGS.createLock.totalRowBn} • {STRINGS.createLock.totalRowEn}
                </span>
                <span className="font-headline text-headline-md text-on-surface tabular-nums">
                  {formatCurrency(totalAmount, lang)}
                </span>
              </div>
            </article>

            <div className="rounded-lg bg-surface-container border border-outline p-gutter-md flex items-start gap-gutter-sm">
              <ShieldCheck
                className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="font-body text-label-md text-on-surface-variant">
                {STRINGS.safetyBanner.bn}
                <br />
                <span className="font-label text-on-surface-muted">
                  {STRINGS.safetyBanner.en}
                </span>
              </p>
            </div>
          </section>
        )}

        {/* Success State */}
        {isSuccess && (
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

            <p className="font-body text-body-md text-on-surface-variant max-w-xs text-pretty">
              {successBody.primary}
            </p>

            <div className="w-full flex flex-col gap-gutter-sm">
              <Link
                to="/market"
                className="min-h-[56px] w-full rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright flex flex-col items-center justify-center px-gutter-lg py-gutter-sm hover:opacity-95 transition-opacity"
              >
                <span className="font-body text-label-lg text-on-primary">
                  {toMarket.primary}
                </span>
                <span className="font-label text-label-md text-on-primary">
                  {toMarket.secondary}
                </span>
              </Link>

              <Link
                to="/deals"
                className="min-h-[52px] w-full rounded-md bg-surface-container border border-outline text-on-surface flex flex-col items-center justify-center px-gutter-lg py-gutter-sm hover:border-outline-bright transition-colors"
              >
                <span className="font-body text-label-md text-on-surface">
                  {toDeals.primary}
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {toDeals.secondary}
                </span>
              </Link>
            </div>
          </section>
        )}

        {/* Bottom Step Action Bar */}
        {!isSuccess && (
          <footer className="flex items-center gap-gutter-sm pt-gutter-md">
            {step > 1 && (
              <button
                type="button"
                aria-label="Previous step"
                onClick={handlePrev}
                className="min-h-[56px] px-gutter-md rounded-md bg-surface-container border border-outline text-on-surface flex items-center justify-center hover:border-outline-bright"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              className="min-h-[56px] flex-1 px-gutter-lg py-gutter-sm rounded-md bg-gradient-to-b from-primary to-primary-silver text-on-primary border border-outline-bright flex flex-col items-center justify-center shadow-card hover:opacity-95 transition-opacity"
            >
              <span className="font-body text-label-lg text-on-primary">
                {nextLabel.primary}
              </span>
              <span className="font-label text-label-md text-on-primary">
                {nextLabel.secondary}
              </span>
            </button>
          </footer>
        )}
      </main>
    </div>
  );
}

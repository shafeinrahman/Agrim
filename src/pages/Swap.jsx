import { useState } from 'react';
import { ArrowLeftRight, CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { BARTER_MATCHES } from '../data/mockData';
import { formatCurrency, formatUnitQuantity, STRINGS } from '../i18n/strings';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';

export function Swap() {
  const { lang, role } = useApp();
  const [previewedId, setPreviewedId] = useState(null);

  const backTarget = role === 'buyer' ? '/market' : '/farmer';
  const intro = pickText(STRINGS.swap.introBn, STRINGS.swap.introEn, lang);
  const equalLabel = pickText(STRINGS.swap.equalValueBn, STRINGS.swap.equalValueEn, lang);
  const reqBtn = pickText(STRINGS.swap.requestBtnBn, STRINGS.swap.requestBtnEn, lang);
  const toast = pickText(STRINGS.swap.matchedToastBn, STRINGS.swap.matchedToastEn, lang);

  return (
    <div className="min-h-screen max-w-md mx-auto flex flex-col">
      <Header
        backTo={backTarget}
        titleBn={STRINGS.swap.headerBn}
        titleEn={STRINGS.swap.headerEn}
      />

      <main className="flex-1 px-page-margin pt-gutter-lg pb-28 flex flex-col gap-gutter-lg">
        <section className="rounded-lg bg-surface-container border border-outline p-gutter-md flex items-start gap-gutter-sm">
          <ShieldCheck className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-body text-body-md text-on-surface">{intro.primary}</p>
            <p className="font-label text-label-md text-on-surface-variant">{intro.secondary}</p>
          </div>
        </section>

        <section className="flex flex-col gap-gutter-md" aria-label="Barter matching diagram">
          {BARTER_MATCHES.map((match) => {
            const isPreviewed = previewedId === match.id;
            const leftCrop = pickText(match.leftCropBn, match.leftCropEn, lang);
            const rightCrop = pickText(match.rightCropBn, match.rightCropEn, lang);
            const leftFarmer = pickText(match.leftFarmerBn, match.leftFarmerEn, lang);
            const rightFarmer = pickText(match.rightFarmerBn, match.rightFarmerEn, lang);
            const hub = pickText(match.hubBn, match.hubEn, lang);
            const date = pickText(match.exchangeDateBn, match.exchangeDateEn, lang);

            return (
              <Card key={match.id} variant="highlight" className="flex flex-col gap-gutter-md">
                {/* Barter Diagram Row */}
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-gutter-sm">
                  {/* Left Farmer Crop */}
                  <div className="rounded-md bg-surface-container-high border border-outline p-gutter-sm flex flex-col items-center text-center gap-1">
                    <CropIcon cropId={match.leftCropId} className="w-6 h-6 text-on-surface" />
                    <span className="font-title text-title-md text-on-surface">
                      {leftCrop.primary}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {formatUnitQuantity(match.leftQty, lang)}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      {leftFarmer.primary}
                    </span>
                  </div>

                  {/* Center Swap Connector */}
                  <div className="flex flex-col items-center gap-1 px-1">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-b from-primary to-primary-silver border border-outline-bright flex items-center justify-center">
                      <ArrowLeftRight className="w-5 h-5 text-on-primary" aria-hidden="true" />
                    </div>
                    <span className="font-label text-label-sm text-on-surface tabular-nums">
                      {formatCurrency(match.matchedValue, lang)}
                    </span>
                  </div>

                  {/* Right Farmer Crop */}
                  <div className="rounded-md bg-surface-container-high border border-outline p-gutter-sm flex flex-col items-center text-center gap-1">
                    <CropIcon cropId={match.rightCropId} className="w-6 h-6 text-on-surface" />
                    <span className="font-title text-title-md text-on-surface">
                      {rightCrop.primary}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {formatUnitQuantity(match.rightQty, lang)}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-muted">
                      {rightFarmer.primary}
                    </span>
                  </div>
                </div>

                {/* Hub & Value Verification Row */}
                <div className="pt-gutter-sm border-t border-outline flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {hub.primary}
                    </span>
                    <span className="font-label text-label-sm text-on-surface">
                      {equalLabel.primary} • {date.primary}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewedId(match.id)}
                  className={`min-h-[48px] w-full rounded-md border flex items-center justify-center gap-gutter-xs transition-colors duration-state-change ${
                    isPreviewed
                      ? 'bg-surface-container-high border-outline-bright text-on-surface'
                      : 'bg-gradient-to-b from-primary to-primary-silver border-outline-bright text-on-primary hover:opacity-95'
                  }`}
                >
                  {isPreviewed && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  <span className="font-body text-label-lg">
                    {isPreviewed ? toast.primary : reqBtn.primary}
                  </span>
                </button>
              </Card>
            );
          })}
        </section>
      </main>
    </div>
  );
}

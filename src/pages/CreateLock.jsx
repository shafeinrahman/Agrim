import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CROPS, DISTRICTS, HARVEST_DATE_OPTIONS, KG_PER_MAUND, KG_PER_TON } from '../data/mockData';
import { formatCurrency, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';
import { StepProgress } from '../components/StepProgress';

export function CreateLock() {
  const { lang, addFarmerPriceLock } = useApp();
  const [step, setStep] = useState(1);
  const [selectedCropId, setSelectedCropId] = useState(CROPS[0].id);
  const [selectedVarietyId, setSelectedVarietyId] = useState(CROPS[0].varieties[0].id);
  const [unit, setUnit] = useState('maund'); // maund | kg | ton
  const [qtyInUnit, setQtyInUnit] = useState(40);
  const [districtId, setDistrictId] = useState('bogura');
  const [harvestDate, setHarvestDate] = useState(HARVEST_DATE_OPTIONS[0].value);
  const [isSuccess, setIsSuccess] = useState(false);
  const [priceEdited, setPriceEdited] = useState(false);
  const [customPrice, setCustomPrice] = useState('');

  const selectedCrop = CROPS.find((c) => c.id === selectedCropId) || CROPS[0];
  const selectedVariety = selectedCrop.varieties.find((v) => v.id === selectedVarietyId) || selectedCrop.varieties[0];
  const suggestedPerMaund = Math.round(selectedVariety.basePerKg * KG_PER_MAUND);
  const pricePerMaund = priceEdited && customPrice !== '' ? Number(customPrice) || suggestedPerMaund : suggestedPerMaund;
  // Live conversion: 1 maund = 37.32 kg, 1 ton = 1000 kg.
  const quantityKg = unit === 'maund' ? qtyInUnit * KG_PER_MAUND : unit === 'ton' ? qtyInUnit * KG_PER_TON : qtyInUnit;
  const quantityMaunds = quantityKg / KG_PER_MAUND;
  const totalAmount = Math.round(quantityMaunds * pricePerMaund);
  const matchedQuickDate = HARVEST_DATE_OPTIONS.find((opt) => opt.value === harvestDate);
  const resolvedDateMeta = matchedQuickDate || { value: harvestDate, labelBn: harvestDate, labelEn: harvestDate };
  const titles = [STRINGS.createLock.step1Title, STRINGS.createLock.step2Title, STRINGS.createLock.priceStepTitle, STRINGS.createLock.step4Title, STRINGS.createLock.step5Title];
  const unitStep = unit === 'maund' ? 5 : unit === 'ton' ? 1 : 50;
  const unitMin = unit === 'maund' ? 5 : unit === 'ton' ? 1 : 100;

  const handleNext = () => {
    if (step < 5) { setStep((s) => s + 1); return; }
    addFarmerPriceLock({ crop: selectedCrop, variety: selectedVariety, quantityMaunds: Math.round(quantityMaunds * 10) / 10, harvestDate: resolvedDateMeta, pricePerMaund, districtId });
    setIsSuccess(true);
  };
  const handlePrev = () => { if (step > 1) setStep((s) => s - 1); };
  const unitLabel = unit === 'maund' ? tx(STRINGS.createLock.unitMaund, lang) : unit === 'ton' ? tx(STRINGS.createLock.unitTon, lang) : tx(STRINGS.createLock.unitKg, lang);

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header backTo="/farmer" title={STRINGS.createLock.header} />
      <main className="mx-auto w-full max-w-[35rem] px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-6">
        {!isSuccess && <StepProgress step={step} total={5} />}
        {!isSuccess && (
          <div>
            <h1 className="font-bold text-2xl text-on-surface">{tx(titles[step - 1], lang)}</h1>
            <p className="text-sm text-on-surface-variant mt-1">{tx(STRINGS.createLock.protectionNote, lang)}</p>
          </div>
        )}

        {!isSuccess && step === 1 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {CROPS.map((crop) => {
              const sel = crop.id === selectedCropId;
              return (
                <button key={crop.id} type="button" aria-pressed={sel} onClick={() => { setSelectedCropId(crop.id); setSelectedVarietyId(crop.varieties[0].id); setPriceEdited(false); setCustomPrice(''); }}
                  className={`min-h-[120px] rounded-xl p-4 flex flex-col items-center justify-center gap-2 text-center border ${sel ? 'bg-surface-container-high border-outline-bright' : 'bg-surface-container border-outline hover:border-outline-bright'}`}>
                  <CropIcon cropId={crop.id} className="w-8 h-8 text-on-surface" />
                  <span className="font-semibold text-on-surface">{lang === 'bn' ? crop.nameBn : crop.nameEn}</span>
                  {crop.type === 'processed' && <span className="inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-medium text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-950 dark:border-violet-800">{tx(STRINGS.crops.processed, lang)}</span>}
                  <span className="text-xs text-on-surface-variant">{crop.varieties.length} {tx(STRINGS.common.variety, lang)}{crop.unit ? ` • ${lang === 'bn' ? crop.unitBn : crop.unit}` : ''}</span>
                </button>
              );
            })}
          </div>
        )}

        {!isSuccess && step === 2 && (
          <div className="grid grid-cols-2 gap-3">
            {selectedCrop.varieties.map((v) => {
              const sel = v.id === selectedVarietyId;
              return (
                <button key={v.id} type="button" aria-pressed={sel} onClick={() => { setSelectedVarietyId(v.id); setPriceEdited(false); setCustomPrice(''); }}
                  className={`rounded-xl p-4 text-left border ${sel ? 'bg-surface-container-high border-outline-bright' : 'bg-surface-container border-outline hover:border-outline-bright'}`}>
                  <span className="font-semibold text-on-surface block">{lang === 'bn' ? v.bn : v.en}</span>
                  <span className="text-sm text-on-surface-variant tabular-nums">{formatCurrency(v.basePerKg, lang)} /kg • {formatCurrency(Math.round(v.basePerKg * KG_PER_MAUND), lang)} /{lang === 'bn' ? 'মণ' : 'maund'}</span>
                </button>
              );
            })}
          </div>
        )}

        {!isSuccess && step === 3 && (
          <section className="flex flex-col gap-4">
            {/* Quantity with unit picker + live conversion */}
            <div>
              <p className="font-medium text-on-surface mb-2">{tx(STRINGS.createLock.unitLabel, lang)}</p>
              <div className="grid grid-cols-3 gap-2" role="group" aria-label={tx(STRINGS.createLock.unitLabel, lang)}>
                {['maund', 'kg', 'ton'].map((u) => (
                  <button key={u} type="button" aria-pressed={unit === u} onClick={() => { setUnit(u); setQtyInUnit(u === 'maund' ? 40 : u === 'ton' ? 2 : 1500); }}
                    className={`min-h-[52px] rounded-lg border text-sm font-medium ${unit === u ? 'bg-primary text-on-primary border-primary' : 'bg-surface-container border-outline text-on-surface'}`}>
                    {u === 'maund' ? tx(STRINGS.createLock.unitMaund, lang) : u === 'ton' ? tx(STRINGS.createLock.unitTon, lang) : tx(STRINGS.createLock.unitKg, lang)}
                  </button>
                ))}
              </div>
              <p className="text-xs text-on-surface-variant mt-2">{tx(STRINGS.createLock.conversionNote, lang)}</p>
            </div>
            <div className="w-full rounded-xl bg-surface-container border border-outline p-5 flex items-center justify-between gap-4">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQtyInUnit((q) => Math.max(unitMin, q - unitStep))} className="min-h-[56px] min-w-[56px] rounded-lg bg-surface-container-high border border-outline flex items-center justify-center hover:border-outline-bright"><Minus className="w-5 h-5" aria-hidden="true" /></button>
              <div className="text-center">
                <span className="font-bold text-3xl text-on-surface tabular-nums block">{qtyInUnit} {unitLabel}</span>
                <span className="text-sm text-on-surface-variant">{Math.round(quantityKg)} kg • {quantityMaunds.toFixed(1)} {lang === 'bn' ? 'মণ' : 'maunds'}</span>
              </div>
              <button type="button" aria-label="Increase quantity" onClick={() => setQtyInUnit((q) => Math.min(unit === 'ton' ? 50 : unit === 'kg' ? 20000 : 500, q + unitStep))} className="min-h-[56px] min-w-[56px] rounded-lg bg-primary text-on-primary flex items-center justify-center hover:opacity-95"><Plus className="w-5 h-5" aria-hidden="true" /></button>
            </div>

            {/* Farmer-set price: suggested market price, editable */}
            <div className="rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <span className="font-medium text-on-surface">{tx(STRINGS.createLock.yourPrice, lang)}</span>
                <span className="text-sm text-on-surface-variant">{tx(STRINGS.createLock.suggestedPrice, lang)}: <b className="text-on-surface tabular-nums">{formatCurrency(suggestedPerMaund, lang)}</b></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant font-semibold">৳</span>
                <input type="number" min="100" value={priceEdited ? customPrice : suggestedPerMaund} onChange={(e) => { setPriceEdited(true); setCustomPrice(e.target.value); }}
                  className="min-h-[56px] flex-1 rounded-lg bg-surface border border-outline px-4 text-lg font-bold text-on-surface tabular-nums" aria-label={tx(STRINGS.createLock.yourPrice, lang)} />
                <span className="text-sm text-on-surface-variant">/ {lang === 'bn' ? 'মণ' : 'maund'}</span>
              </div>
              <p className="text-xs text-on-surface-variant">{tx(STRINGS.createLock.priceWhy, lang)}</p>
              {priceEdited && Number(customPrice) !== suggestedPerMaund && (
                <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                  {Number(customPrice) > suggestedPerMaund ? '▲' : '▼'} {lang === 'bn' ? 'বাজারের চেয়ে' : 'vs market'} {Math.abs(Math.round(((Number(customPrice) - suggestedPerMaund) / suggestedPerMaund) * 100))}%
                </p>
              )}
            </div>

            <div className="rounded-xl bg-surface-container border border-outline p-4 flex items-center justify-between">
              <span className="text-on-surface-variant">{tx(STRINGS.createLock.estimateLabel, lang)}</span>
              <span className="font-bold text-lg text-on-surface tabular-nums">{formatCurrency(totalAmount, lang)}</span>
            </div>
          </section>
        )}

        {!isSuccess && step === 4 && (
          <section className="flex flex-col gap-3">
            <label htmlFor="harvest-date" className="font-medium text-on-surface">{lang === 'bn' ? 'তারিখ বেছে নিন' : 'Pick a date'}</label>
            <input id="harvest-date" type="date" value={harvestDate} onChange={(e) => setHarvestDate(e.target.value)} className="min-h-[56px] w-full rounded-lg bg-surface-container border border-outline px-4 text-on-surface" />
            <div className="grid grid-cols-3 gap-2">
              {HARVEST_DATE_OPTIONS.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setHarvestDate(opt.value)} className={`min-h-[52px] rounded-lg px-3 py-2 text-sm border ${harvestDate === opt.value ? 'bg-surface-container-high border-outline-bright font-semibold text-on-surface' : 'bg-surface-container border-outline text-on-surface-variant'}`}>
                  {lang === 'bn' ? opt.labelBn : opt.labelEn}
                </button>
              ))}
            </div>
            <label className="flex flex-col gap-1 text-sm text-on-surface-variant mt-2">{tx(STRINGS.createLock.districtRow, lang)}
              <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="min-h-[56px] rounded-lg bg-surface-container border border-outline px-4 text-on-surface">
                {DISTRICTS.map((d) => <option key={d.id} value={d.id}>{lang === 'bn' ? d.bn : d.en}</option>)}
              </select>
            </label>
          </section>
        )}

        {!isSuccess && step === 5 && (
          <section className="flex flex-col gap-4">
            <article className="rounded-xl bg-surface-container border border-outline-bright p-5 flex flex-col gap-3">
              {[
                [STRINGS.createLock.cropRow, lang === 'bn' ? selectedCrop.nameBn : selectedCrop.nameEn],
                [STRINGS.createLock.varietyRow, lang === 'bn' ? selectedVariety.bn : selectedVariety.en],
                [STRINGS.createLock.qtyRow, `${qtyInUnit} ${unitLabel} (${Math.round(quantityKg)} kg)`],
                [STRINGS.createLock.rateRow, `${formatCurrency(pricePerMaund, lang)} / ${lang === 'bn' ? 'মণ' : 'maund'}`],
                [STRINGS.createLock.districtRow, lang === 'bn' ? DISTRICTS.find((d) => d.id === districtId).bn : DISTRICTS.find((d) => d.id === districtId).en],
                [STRINGS.createLock.dateRow, lang === 'bn' ? resolvedDateMeta.labelBn : resolvedDateMeta.labelEn],
              ].map(([label, value], i) => (
                <div key={i} className="flex items-center justify-between gap-3 pb-3 border-b border-outline last:border-0 last:pb-0">
                  <span className="text-on-surface-variant">{tx(label, lang)}</span>
                  <span className="font-semibold text-on-surface text-right">{value}</span>
                </div>
              ))}
              <div className="flex items-center justify-between gap-3">
                <span className="font-bold text-on-surface">{tx(STRINGS.createLock.totalRow, lang)}</span>
                <span className="font-bold text-xl text-on-surface tabular-nums">{formatCurrency(totalAmount, lang)}</span>
              </div>
            </article>
            <div className="rounded-xl bg-surface-container border border-outline p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-on-surface-variant">{tx(STRINGS.createLock.protectionNote, lang)}</p>
            </div>
          </section>
        )}

        {isSuccess && (
          <section className="flex flex-col items-center text-center gap-5 py-10">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center"><Check className="w-10 h-10 text-on-primary" strokeWidth={2.5} aria-hidden="true" /></div>
            <div>
              <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.createLock.successTitle, lang)}</h1>
              <p className="text-on-surface-variant mt-2 max-w-sm">{tx(STRINGS.createLock.successBody, lang)}</p>
            </div>
            <div className="w-full flex flex-col gap-2">
              <Link to="/deals" className="min-h-[56px] w-full rounded-lg bg-primary text-on-primary flex items-center justify-center font-medium hover:opacity-95">{tx(STRINGS.createLock.toDeals, lang)}</Link>
              <Link to="/market" className="min-h-[52px] w-full rounded-lg bg-surface-container border border-outline flex items-center justify-center font-medium text-on-surface hover:border-outline-bright">{tx(STRINGS.createLock.toMarket, lang)}</Link>
            </div>
          </section>
        )}

        {!isSuccess && (
          <footer className="flex items-center gap-3 pt-2">
            {step > 1 && (
              <button type="button" aria-label="Previous step" onClick={handlePrev} className="min-h-[56px] px-4 rounded-lg bg-surface-container border border-outline flex items-center justify-center hover:border-outline-bright"><ArrowLeft className="w-5 h-5" aria-hidden="true" /></button>
            )}
            <button type="button" onClick={handleNext} className="min-h-[56px] flex-1 rounded-lg bg-primary text-on-primary font-semibold hover:opacity-95">
              {step === 5 ? tx(STRINGS.createLock.confirm, lang) : tx(STRINGS.createLock.next, lang)}
            </button>
          </footer>
        )}
      </main>
    </div>
  );
}

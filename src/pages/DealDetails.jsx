import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bell, Check, Landmark, Shield, Smartphone } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { agencyById, cropById, districtById } from '../data/mockData';
import { formatCurrency, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Card } from '../components/Card';
import { CropIcon } from '../components/CropIcon';
import { Header } from '../components/Header';
import { StatusLabel } from '../components/StatusLabel';
import { Timeline } from '../components/Timeline';
import { PriceChart, changePct } from '../components/PriceChart';
import { OrderBook } from '../components/OrderBook';
import { WatchStar } from '../components/WatchStar';

const MARGIN_PCT = 20;

export function DealDetails() {
  const { id } = useParams();
  const { lang, contracts, buyContract, alerts, addAlert, removeAlert } = useApp();
  const [paymentMethod, setPaymentMethod] = useState('mobile');
  const [confirmed, setConfirmed] = useState(false);
  const [alertTarget, setAlertTarget] = useState('');
  const [alertDir, setAlertDir] = useState('above');

  const matched = contracts.find((c) => c.id === id) || contracts[0];
  const totalAmount = matched.quantityMaunds * matched.pricePerMaund;
  const margin = Math.round(totalAmount * (MARGIN_PCT / 100));
  const balance = totalAmount - margin;
  const hist = matched.history || [];
  const open = hist[0]?.price, close = hist[hist.length - 1]?.price;
  const high = hist.length ? Math.max(...hist.map((p) => p.price)) : 0;
  const low = hist.length ? Math.min(...hist.map((p) => p.price)) : 0;
  const chg = changePct(hist.slice(-8));
  const agency = matched.agencyId ? agencyById(matched.agencyId) : null;
  const cropMeta = cropById(matched.cropId);
  const isNewJute = cropMeta?.id === 'raw-jute' || cropMeta?.id === 'jute-yarn';
  const isMine = matched.holderId === 'rahim';
  const canBuy = matched.status === 'available' || (matched.status === 'held' && matched.tradable && !isMine);
  const myAlerts = alerts.filter((a) => a.contractId === matched.id);

  const handleConfirm = () => { buyContract(matched.id, 'rahim'); setConfirmed(true); };

  // Confirm panel — rendered once as a sticky card on desktop (right column)
  // and once in-flow on mobile; only one is visible at a time (CSS).
  const confirmPanel = (
    <>
      {canBuy && (
        <>
          <section className="flex flex-col gap-2">
            <p className="font-medium text-on-surface">{tx(STRINGS.dealDetails.paymentMethod, lang)}</p>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" aria-pressed={paymentMethod === 'mobile'} onClick={() => setPaymentMethod('mobile')}
                className={`min-h-[60px] rounded-lg p-3 flex items-center gap-3 text-left border ${paymentMethod === 'mobile' ? 'bg-surface-container-high border-outline-bright' : 'bg-surface-container border-outline'}`}>
                <Smartphone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-medium text-on-surface">{tx(STRINGS.dealDetails.mobileBanking, lang)}</span>
              </button>
              <button type="button" aria-pressed={paymentMethod === 'bank'} onClick={() => setPaymentMethod('bank')}
                className={`min-h-[60px] rounded-lg p-3 flex items-center gap-3 text-left border ${paymentMethod === 'bank' ? 'bg-surface-container-high border-outline-bright' : 'bg-surface-container border-outline'}`}>
                <Landmark className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-medium text-on-surface">{tx(STRINGS.dealDetails.bank, lang)}</span>
              </button>
            </div>
          </section>
          <button type="button" onClick={handleConfirm} className="min-h-[60px] w-full rounded-lg bg-primary text-on-primary font-bold text-lg hover:opacity-95">
            {tx(STRINGS.dealDetails.payMarginBtn, lang)} • {formatCurrency(margin, lang)}
          </button>
          <p className="text-xs text-center text-on-surface-variant">{tx(STRINGS.dealDetails.escrowNote, lang)}</p>
        </>
      )}
      {isMine && (
        <p className="rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 px-4 py-3 text-sm font-medium text-center">
          {tx(STRINGS.dealDetails.alreadyHeld, lang)} — <Link to="/deals" className="underline">{tx(STRINGS.nav.deals, lang)}</Link>
        </p>
      )}
    </>
  );

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header backTo="/market" title={STRINGS.dealDetails.header} />
      <main className="mx-auto w-full max-w-7xl px-4 pt-6 pb-28 lg:pb-10">
        {confirmed ? (
          <section className="mx-auto flex w-full max-w-[35rem] flex-col items-center text-center gap-5 py-10">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center"><Check className="w-10 h-10 text-on-primary" strokeWidth={2.5} aria-hidden="true" /></div>
            <div>
              <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.dealDetails.successTitle, lang)}</h1>
              <p className="text-on-surface-variant mt-2 max-w-sm">{tx(STRINGS.dealDetails.marginPaidNote, lang)}</p>
            </div>
            <Card className="w-full text-left flex flex-col gap-2">
              <div className="flex items-center justify-between"><span className="text-on-surface-variant text-sm">{lang === 'bn' ? `${matched.cropBn} (${matched.varietyBn})` : `${matched.cropEn} (${matched.varietyEn})`}</span><StatusLabel status="held" /></div>
              <div className="flex items-center justify-between pt-2 border-t border-outline"><span className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.marginDeposit, lang)}</span><span className="font-bold text-lg text-on-surface tabular-nums">{formatCurrency(margin, lang)}</span></div>
              <div className="flex items-center justify-between"><span className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.balanceDue, lang)}</span><span className="font-semibold text-on-surface tabular-nums">{formatCurrency(balance, lang)}</span></div>
            </Card>
            <Link to="/deals" className="min-h-[56px] w-full rounded-lg bg-primary text-on-primary flex items-center justify-center font-medium hover:opacity-95">{tx(STRINGS.dealDetails.goDeals, lang)}</Link>
          </section>
        ) : (
          <>
            {/* Desktop: summary + timeline on the left, sticky confirm card on the right. Mobile: single column, as before. */}
            <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:items-start lg:gap-6">
              <div className="flex min-w-0 flex-col gap-5">
                <Card className="flex flex-col gap-4">
                  <header className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-lg bg-surface-container-high border border-outline flex items-center justify-center shrink-0">
                        <CropIcon cropId={matched.cropId} className="w-6 h-6 text-on-surface" />
                      </div>
                      <div className="min-w-0">
                        <h1 className="font-bold text-xl text-on-surface">{lang === 'bn' ? `${matched.cropBn} (${matched.varietyBn})` : `${matched.cropEn} (${matched.varietyEn})`}</h1>
                        <p className="text-sm text-on-surface-variant">
                          {tx(STRINGS.common.farmer, lang)}: {lang === 'bn' ? matched.farmerBn : matched.farmerEn} • {lang === 'bn' ? matched.districtBn : matched.districtEn}
                          {matched.holderId && <> • {tx(STRINGS.common.holder, lang)}: <Link to={`/profile/${matched.holderId}`} className="text-primary underline">{lang === 'bn' ? matched.holderBn : matched.holderEn}</Link></>}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <WatchStar contractId={matched.id} />
                      <StatusLabel status={matched.status} />
                    </div>
                  </header>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-3 border-t border-outline">
                    <div><p className="text-xs text-on-surface-variant">{tx(STRINGS.dealDetails.priceLabel, lang)}</p><p className="font-bold text-on-surface tabular-nums">{formatCurrency(matched.pricePerMaund, lang)} <span className="text-xs font-normal text-on-surface-variant">/{lang === 'bn' ? 'মণ' : 'maund'}</span></p></div>
                    <div><p className="text-xs text-on-surface-variant">{tx(STRINGS.dealDetails.currentPriceLabel, lang)}</p><p className="font-bold text-on-surface tabular-nums">{formatCurrency(matched.currentPricePerKg, lang)} <span className="text-xs font-normal text-on-surface-variant">/kg</span></p></div>
                    <div><p className="text-xs text-on-surface-variant">{tx(STRINGS.dealDetails.qtyLabel, lang)}</p><p className="font-bold text-on-surface tabular-nums">{formatUnitQuantity(matched.quantityMaunds, lang)}</p></div>
                    <div><p className="text-xs text-on-surface-variant">{tx(STRINGS.dealDetails.deliveryLabel, lang)}</p><p className="font-bold text-on-surface">{lang === 'bn' ? matched.deliveryFullBn : matched.deliveryFullEn}</p></div>
                  </div>
                  {/* Futures payment breakdown — margin now, balance on delivery. No full payment upfront. */}
                  <div className="rounded-lg bg-surface-container-high border border-outline p-3 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between"><span className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.contractTotal, lang)}</span><span className="font-bold text-on-surface tabular-nums">{formatCurrency(totalAmount, lang)}</span></div>
                    <div className="flex items-center justify-between"><span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">{tx(STRINGS.dealDetails.marginDeposit, lang)}</span><span className="font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">{formatCurrency(margin, lang)}</span></div>
                    <div className="flex items-center justify-between"><span className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.balanceDue, lang)}</span><span className="font-semibold text-on-surface tabular-nums">{formatCurrency(balance, lang)}</span></div>
                  </div>
                </Card>

                {/* New-crop detail card (raw jute / jute yarn only): buyers,
                    growing districts or storage note, plus a small 7-day chart. */}
                {isNewJute && (
                  <Card className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <h2 className="font-bold text-on-surface">{lang === 'bn' ? cropMeta.nameBn : cropMeta.nameEn}</h2>
                      {cropMeta.type === 'processed' && <span className="inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-medium text-violet-700 bg-violet-50 border-violet-200 dark:text-violet-300 dark:bg-violet-950 dark:border-violet-800">{tx(STRINGS.crops.processed, lang)}</span>}
                    </div>
                    <div>
                      <p className="text-xs text-on-surface-variant mb-1">{tx(STRINGS.crops.last7Days, lang)}</p>
                      <PriceChart series={hist.slice(-7)} height={64} className="w-full" />
                    </div>
                    <div className="flex flex-col gap-1.5 text-sm">
                      <p className="text-on-surface-variant"><span className="font-medium text-on-surface">{tx(STRINGS.crops.soldBy, lang)}: </span>{lang === 'bn' ? cropMeta.unitBn : cropMeta.unit}</p>
                      <p className="text-on-surface-variant"><span className="font-medium text-on-surface">{tx(STRINGS.crops.buyers, lang)}: </span>{lang === 'bn' ? cropMeta.buyersBn : cropMeta.buyersEn}</p>
                      {cropMeta.type === 'processed' ? (
                        <p className="font-medium text-emerald-700 dark:text-emerald-300">{lang === 'bn' ? cropMeta.storageBn : cropMeta.storageEn}</p>
                      ) : (
                        <p className="text-on-surface-variant"><span className="font-medium text-on-surface">{tx(STRINGS.crops.growingDistricts, lang)}: </span>{(cropMeta.districts || []).map((d) => { const dd = districtById(d); return dd ? (lang === 'bn' ? dd.bn : dd.en) : d; }).join(' • ')}</p>
                      )}
                    </div>
                  </Card>
                )}

                {/* Plain-language futures explainer */}
                <section className="rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
                  <h2 className="font-bold text-on-surface">{tx(STRINGS.futures.title, lang)}</h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{tx(STRINGS.futures.body, lang)}</p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {[
                      [STRINGS.futures.marginTitle, STRINGS.futures.marginBody],
                      [STRINGS.futures.tradableTitle, STRINGS.futures.tradableBody],
                      [STRINGS.futures.settlementTitle, STRINGS.futures.settlementBody],
                    ].map(([t, b], i) => (
                      <div key={i} className="rounded-lg bg-surface-container-high border border-outline p-3">
                        <p className="font-semibold text-sm text-on-surface">{tx(t, lang)}</p>
                        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{tx(b, lang)}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <Card className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-2 flex-wrap">
                    <h2 className="font-bold text-on-surface">{tx(STRINGS.dealDetails.priceHistoryTitle, lang)}</h2>
                    <span className={`text-sm font-semibold tabular-nums ${chg >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{chg >= 0 ? '▲' : '▼'} {Math.abs(chg).toFixed(1)}% (7d)</span>
                  </div>
                  <PriceChart series={hist} height={140} className="w-full" />
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[[STRINGS.prices.open, open], [STRINGS.prices.high, high], [STRINGS.prices.low, low], [STRINGS.prices.close, close]].map(([label, v], i) => (
                      <div key={i} className="rounded-lg bg-surface-container-high border border-outline p-2">
                        <p className="text-[11px] text-on-surface-variant">{tx(label, lang)}</p>
                        <p className="font-semibold text-on-surface tabular-nums text-sm">{formatCurrency(v || 0, lang)}</p>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Contract specifications */}
                <Card className="flex flex-col gap-2">
                  <h2 className="font-bold text-on-surface">{tx(STRINGS.specs.title, lang)}</h2>
                  {[
                    [STRINGS.specs.lotSize, `${formatUnitQuantity(matched.quantityMaunds, lang)} (${matched.quantityKg} kg)`],
                    [STRINGS.specs.tickSize, `${formatCurrency(0.5, lang)} /kg`],
                    [STRINGS.specs.marginPct, `${MARGIN_PCT}% (${formatCurrency(margin, lang)})`],
                    [STRINGS.specs.settlementDate, lang === 'bn' ? matched.deliveryFullBn : matched.deliveryFullEn],
                    [STRINGS.specs.deliveryDistrict, lang === 'bn' ? matched.districtBn : matched.districtEn],
                    [STRINGS.specs.tradableUntil, lang === 'bn' ? matched.deliveryFullBn : matched.deliveryFullEn],
                  ].map(([label, v], i) => (
                    <div key={i} className="flex items-center justify-between gap-3 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm">
                      <span className="text-on-surface-variant">{tx(label, lang)}</span>
                      <span className="font-semibold text-on-surface text-right tabular-nums">{v}</span>
                    </div>
                  ))}
                </Card>

                <OrderBook contract={matched} />

                {matched.status === 'awaiting-protection' && (
                  <Card variant="highlight">
                    <p className="font-semibold text-on-surface">{tx(STRINGS.protection.title, lang)} — {tx(STRINGS.status.awaitingProtection, lang)}</p>
                    <p className="text-sm text-on-surface-variant mt-1">{tx(STRINGS.home.awaitingProtectionSub, lang)}</p>
                  </Card>
                )}

                {agency && (
                  <section className="rounded-xl bg-surface-container border border-outline p-4 flex items-start gap-3">
                    <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-on-surface">{tx(STRINGS.dealDetails.protectionTitle, lang)}: {lang === 'bn' ? agency.bn : agency.en} {matched.protectionFeePct ? `• ${matched.protectionFeePct}%` : ''}</p>
                      <p className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.protectionBody, lang)}</p>
                    </div>
                  </section>
                )}

                <section className="flex flex-col gap-2">
                  <h2 className="font-bold text-on-surface">{tx(STRINGS.dealDetails.timelineTitle, lang)}</h2>
                  <Timeline totalAmount={totalAmount} currentStep={matched.timelineStep || 2} />
                </section>

                <section className="rounded-xl bg-surface-container border border-outline p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-on-surface-variant shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-on-surface-variant">{tx(STRINGS.dealDetails.escrowNote, lang)}</p>
                </section>

                {/* Price alert (demo, local state) */}
                <section className="rounded-xl bg-surface-container border border-outline p-4 flex flex-col gap-3">
                  <h2 className="font-bold text-on-surface flex items-center gap-2"><Bell className="w-5 h-5 text-primary" aria-hidden="true" />{tx(STRINGS.alerts.title, lang)}</h2>
                  <p className="text-sm text-on-surface-variant">{tx(STRINGS.alerts.body, lang)}</p>
                  <div className="flex gap-2 flex-wrap">
                    <input type="number" min="0" value={alertTarget} onChange={(e) => setAlertTarget(e.target.value)} placeholder={tx(STRINGS.alerts.target, lang)}
                      className="min-h-[48px] flex-1 min-w-[140px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface" />
                    <select value={alertDir} onChange={(e) => setAlertDir(e.target.value)} className="min-h-[48px] rounded-lg bg-surface border border-outline px-3 text-sm text-on-surface">
                      <option value="above">{tx(STRINGS.alerts.above, lang)}</option>
                      <option value="below">{tx(STRINGS.alerts.below, lang)}</option>
                    </select>
                    <button type="button" disabled={!alertTarget} onClick={() => { addAlert({ contractId: matched.id, label: `${lang === 'bn' ? matched.cropBn : matched.cropEn} (${lang === 'bn' ? matched.varietyBn : matched.varietyEn})`, target: alertTarget, direction: alertDir }); setAlertTarget(''); }}
                      className="min-h-[48px] px-4 rounded-lg bg-primary text-on-primary text-sm font-medium hover:opacity-95 disabled:opacity-50">{tx(STRINGS.alerts.set, lang)}</button>
                  </div>
                  {myAlerts.length > 0 && (
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xs font-semibold text-on-surface-variant">{tx(STRINGS.alerts.active, lang)}</p>
                      {myAlerts.map((a) => (
                        <div key={a.id} className="flex items-center justify-between gap-2 rounded-lg bg-surface-container-high border border-outline px-3 py-2 text-sm">
                          <span className="text-on-surface">{a.label} • {a.direction === 'above' ? '▲' : '▼'} {formatCurrency(a.target, lang)}/kg</span>
                          <button type="button" onClick={() => removeAlert(a.id)} className="text-red-600 dark:text-red-400 font-medium">✕</button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>

              {(canBuy || isMine) && (
                <aside className="hidden lg:block lg:sticky lg:top-24">
                  <Card className="flex flex-col gap-4">{confirmPanel}</Card>
                </aside>
              )}
            </div>

            {(canBuy || isMine) && (
              <div className="mt-5 flex flex-col gap-5 lg:hidden">{confirmPanel}</div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

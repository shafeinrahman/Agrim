import { createContext, useContext, useEffect, useState } from 'react';
import { CONTRACTS, cropById, varietyOf, districtById, agencyById } from '../data/mockData';

const AppContext = createContext(null);

function readStored(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v || fallback;
  } catch { return fallback; }
}

export function AppProvider({ children }) {
  // Language + theme persist across ALL pages (localStorage).
  const [lang, setLang] = useState(() => readStored('agrim-lang', 'bn'));
  const [theme, setTheme] = useState(() => readStored('agrim-theme', 'light'));
  // Bangla font: 'noto' = Noto Sans Bengali (new, default — most readable),
  // 'hind' = Hind Siliguri (the first / Round 2 font). Toggle with Ctrl+Alt+J
  // when Bangla is selected; choice persists in localStorage.
  const [banglaFont, setBanglaFont] = useState(() => {
    const v = readStored('agrim-bangla-font', 'noto');
    return v === 'hind' ? 'hind' : 'noto';
  });
  const [role, setRole] = useState(() => readStored('agrim-role', 'farmer'));
  const [agencyId, setAgencyId] = useState(() => readStored('agrim-agency', 'saferoute'));
  const [helpOpen, setHelpOpen] = useState(false);
  const [contracts, setContracts] = useState(CONTRACTS);
  const [watchlist, setWatchlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('agrim-watchlist') || '[]'); } catch { return []; }
  });
  const [alerts, setAlerts] = useState([]); // {id, contractId, label, target, direction}

  useEffect(() => {
    try { localStorage.setItem('agrim-watchlist', JSON.stringify(watchlist)); } catch { /* ignore */ }
  }, [watchlist]);

  const toggleWatch = (contractId) => setWatchlist((prev) =>
    prev.includes(contractId) ? prev.filter((x) => x !== contractId) : [...prev, contractId]);
  const isWatched = (contractId) => watchlist.includes(contractId);
  const addAlert = ({ contractId, label, target, direction }) => {
    const id = `alert-${Date.now()}`;
    setAlerts((prev) => [...prev, { id, contractId, label, target: Number(target), direction }]);
    return id;
  };
  const removeAlert = (alertId) => setAlerts((prev) => prev.filter((a) => a.id !== alertId));

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('agrim-lang', lang); } catch { /* ignore */ }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.banglaFont = banglaFont;
    try { localStorage.setItem('agrim-bangla-font', banglaFont); } catch { /* ignore */ }
  }, [banglaFont]);

  const toggleBanglaFont = () => setBanglaFont((p) => (p === 'noto' ? 'hind' : 'noto'));

  // Ctrl+Alt+J switches between the two Bangla fonts — only when Bangla is selected.
  useEffect(() => {
    const onKey = (e) => {
      if (e.ctrlKey && e.altKey && (e.key === 'j' || e.key === 'J' || e.key === 'ञ')) {
        if (lang !== 'bn') return;
        e.preventDefault();
        toggleBanglaFont();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('agrim-theme', theme); } catch { /* ignore */ }
  }, [theme]);

  useEffect(() => {
    try { localStorage.setItem('agrim-role', role); } catch { /* ignore */ }
  }, [role]);

  useEffect(() => {
    try { localStorage.setItem('agrim-agency', agencyId); } catch { /* ignore */ }
  }, [agencyId]);

  const toggleLang = () => setLang((p) => (p === 'bn' ? 'en' : 'bn'));
  const toggleTheme = () => setTheme((p) => (p === 'light' ? 'dark' : 'light'));
  const openHelp = () => setHelpOpen(true);
  const closeHelp = () => setHelpOpen(false);

  // Derived lists — single source of truth is `contracts`.
  const offers = contracts.filter((c) => c.status === 'available');
  const deals = contracts.filter((c) => c.status !== 'awaiting-protection');
  const awaiting = contracts.filter((c) => c.status === 'awaiting-protection');
  const tradable = contracts.filter((c) => c.tradable && c.status === 'held');
  const myContracts = (farmerId) => contracts.filter((c) => c.farmerId === farmerId);

  // Farmer creates a contract → it goes to AWAITING PROTECTION first (not market).
  // Two dummy agency bids are seeded so the farmer can accept one right away in the demo.
  const addFarmerPriceLock = ({ crop, variety, quantityKg, harvestDate, pricePerKg: chosenPrice, districtId = 'bogura' }) => {
    const cropMeta = cropById(crop.id);
    const varietyMeta = variety || varietyOf(crop.id, crop.varieties[0].id);
    const district = districtById(districtId) || districtById('bogura');
    // Futures price is set by the farmer/creator — the suggested market price
    // is only a starting point; the farmer may override it.
    const pricePerKg = chosenPrice || Math.round(varietyMeta.basePerKg);
    const newId = `deal-custom-${Date.now()}`;
    const total = Math.round(quantityKg * pricePerKg);
    const newContract = {
      id: newId, cropId: crop.id, varietyId: varietyMeta.id,
      cropBn: cropMeta.nameBn, cropEn: cropMeta.nameEn,
      cropType: cropMeta.type || 'raw', cropUnit: cropMeta.unit || 'kg',
      varietyBn: varietyMeta.bn, varietyEn: varietyMeta.en,
      farmerBn: 'করিম', farmerEn: 'Karim', farmerId: 'karim',
      districtBn: district.bn, districtEn: district.en,
      pricePerKg,
      currentPricePerKg: pricePerKg, purchasePricePerKg: null,
      quantityKg,
      deliveryDate: harvestDate.value,
      deliveryShortBn: harvestDate.labelBn, deliveryShortEn: harvestDate.labelEn.replace(' 2027', ''),
      deliveryFullBn: `${harvestDate.labelBn} ২০২৭`, deliveryFullEn: harvestDate.labelEn,
      status: 'awaiting-protection', holderId: null, verified: true, tradable: false,
      volume: 0, tab: 'active', timelineStep: 1, seed: Math.floor(Math.random() * 200) + 10,
      history: [],
      searchTokens: `${cropMeta.nameBn} ${cropMeta.nameEn} ${varietyMeta.bn} ${varietyMeta.en} করিম karim ${district.bn} ${district.en}`,
      bids: [
        { id: `bid-${newId}-1`, agencyId: 'saferoute', feePct: 2.5, coverage: Math.round(total * 0.9), notesBn: 'পূর্ণ রুট সুরক্ষা।', notesEn: 'Full route cover.' },
        { id: `bid-${newId}-2`, agencyId: 'delta', feePct: 2.0, coverage: Math.round(total * 0.75), notesBn: 'কম ফি, মানসম্মত সুরক্ষা।', notesEn: 'Lowest fee, standard cover.' },
      ],
    };
    // Generate a price history for the new contract (deterministic-ish walk).
    const hist = [];
    let p = varietyMeta.basePerKg * 0.88;
    for (let d = 0; d < 90; d++) {
      p = Math.max(varietyMeta.basePerKg * 0.7, p * (1 + (Math.random() - 0.47) * 0.03));
      hist.push({ d, price: Math.round(p * 100) / 100 });
    }
    hist[89].price = varietyMeta.basePerKg;
    newContract.history = hist;
    setContracts((prev) => [newContract, ...prev]);
    return newId;
  };

  // Agency submits a bid on a pending contract.
  const submitBid = (contractId, { feePct, coverage, notes }) => {
    setContracts((prev) => prev.map((c) => {
      if (c.id !== contractId) return c;
      const bid = { id: `bid-${Date.now()}`, agencyId, feePct: Number(feePct), coverage: Number(coverage), notesBn: notes || '', notesEn: notes || '' };
      return { ...c, bids: [...(c.bids || []), bid] };
    }));
  };

  // Farmer accepts a bid → protection finalised → contract AUTOMATICALLY goes to market.
  const acceptBid = (contractId, bidId) => {
    setContracts((prev) => prev.map((c) => {
      if (c.id !== contractId) return c;
      const bid = (c.bids || []).find((b) => b.id === bidId);
      if (!bid) return c;
      return { ...c, status: 'available', agencyId: bid.agencyId, protectionFeePct: bid.feePct, acceptedBidId: bidId, timelineStep: 1 };
    }));
  };

  // Buy an initial contract (Offers) or trade a held contract (Trading).
  // The buyer becomes the new holder; purchase price = current price.
  const buyContract = (contractId, buyerId = 'rahim') => {
    const buyer = { rahim: { bn: 'রহিম উদ্দিন', en: 'Rahim Uddin' }, tanvir: { bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed' }, nusrat: { bn: 'নুসরাত জাহান', en: 'Nusrat Jahan' } }[buyerId] || { bn: 'রহিম উদ্দিন', en: 'Rahim Uddin' };
    setContracts((prev) => prev.map((c) => {
      if (c.id !== contractId) return c;
      return { ...c, status: 'held', holderId: buyerId, holderBn: buyer.bn, holderEn: buyer.en, purchasePricePerKg: c.currentPricePerKg, tradable: true, volume: (c.volume || 0) + 1, tab: 'active', timelineStep: 2 };
    }));
  };

  // Back-compat: confirm a deal booking (used by DealDetails).
  const confirmDealBooking = (item) => buyContract(item.id, 'rahim');

  return (
    <AppContext.Provider
      value={{
        lang, toggleLang, theme, toggleTheme, banglaFont, toggleBanglaFont, role, setRole,
        agencyId, setAgencyId, agency: agencyById(agencyId),
        helpOpen, openHelp, closeHelp,
        contracts, offers, deals, awaiting, tradable, myContracts,
        addFarmerPriceLock, submitBid, acceptBid, buyContract, confirmDealBooking,
        watchlist, toggleWatch, isWatched, alerts, addAlert, removeAlert,
        // COMMENTED OUT — group orders disabled: only one account can buy a contract.
        // groupOrder: null, groupJoined: false, joinGroupOrder: () => {},
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export function pickText(bn, en, lang) {
  return lang === 'bn' ? { primary: bn, secondary: en } : { primary: en, secondary: bn };
}

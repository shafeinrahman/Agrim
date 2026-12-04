import { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_DEALS, INITIAL_GROUP_ORDER, OFFERS } from '../data/mockData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState('bn');
  const [role, setRole] = useState('farmer');
  const [helpOpen, setHelpOpen] = useState(false);
  const [offers, setOffers] = useState(OFFERS);
  const [deals, setDeals] = useState(INITIAL_DEALS);
  const [groupOrder, setGroupOrder] = useState(INITIAL_GROUP_ORDER);
  const [groupJoined, setGroupJoined] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));
  };

  const openHelp = () => setHelpOpen(true);
  const closeHelp = () => setHelpOpen(false);

  const joinGroupOrder = () => {
    if (groupJoined) return;
    setGroupOrder((prev) => ({
      ...prev,
      joinedCount: Math.min(prev.targetCount, prev.joinedCount + 1),
    }));
    setGroupJoined(true);
  };

  const addFarmerPriceLock = ({ crop, quantityMaunds, harvestDate }) => {
    const newId = `deal-custom-${Date.now()}`;
    const totalAmount = quantityMaunds * crop.defaultPrice;
    const newOffer = {
      id: newId,
      cropId: crop.id,
      cropBn: crop.nameBn,
      cropEn: crop.nameEn,
      varietyBn: crop.varietyBn,
      varietyEn: crop.varietyEn,
      farmerBn: 'করিম',
      farmerEn: 'Karim',
      districtBn: 'বগুড়া',
      districtEn: 'Bogura',
      pricePerMaund: crop.defaultPrice,
      quantityMaunds,
      deliveryShortBn: harvestDate.labelBn,
      deliveryShortEn: harvestDate.labelEn.replace(' 2027', ''),
      deliveryFullBn: `${harvestDate.labelBn} ২০২৭`,
      deliveryFullEn: harvestDate.labelEn,
      verified: true,
      searchTokens: `${crop.nameBn} ${crop.nameEn} করিম karim বগুড়া bogura`,
    };

    const newDeal = {
      id: newId,
      cropId: crop.id,
      cropBn: crop.nameBn,
      cropEn: crop.nameEn,
      varietyBn: crop.varietyBn,
      varietyEn: crop.varietyEn,
      farmerBn: 'করিম',
      farmerEn: 'Karim',
      districtBn: 'বগুড়া',
      districtEn: 'Bogura',
      quantityMaunds,
      pricePerMaund: crop.defaultPrice,
      totalAmount,
      deliveryShortBn: harvestDate.labelBn,
      deliveryShortEn: harvestDate.labelEn.replace(' 2027', ''),
      deliveryFullBn: `${harvestDate.labelBn} ২০২৭`,
      deliveryFullEn: harvestDate.labelEn,
      status: 'locked',
      tab: 'active',
      timelineStep: 2,
    };

    setOffers((prev) => [newOffer, ...prev]);
    setDeals((prev) => [newDeal, ...prev]);
  };

  const confirmDealBooking = (item) => {
    setDeals((prev) => {
      const exists = prev.some((d) => d.id === item.id);
      if (exists) {
        return prev.map((d) =>
          d.id === item.id ? { ...d, status: 'locked', tab: 'active' } : d
        );
      }
      const newDeal = {
        id: item.id,
        cropId: item.cropId,
        cropBn: item.cropBn,
        cropEn: item.cropEn,
        varietyBn: item.varietyBn || '',
        varietyEn: item.varietyEn || '',
        farmerBn: item.farmerBn,
        farmerEn: item.farmerEn,
        districtBn: item.districtBn,
        districtEn: item.districtEn,
        quantityMaunds: item.quantityMaunds,
        pricePerMaund: item.pricePerMaund,
        totalAmount: item.quantityMaunds * item.pricePerMaund,
        deliveryShortBn: item.deliveryShortBn,
        deliveryShortEn: item.deliveryShortEn,
        deliveryFullBn: item.deliveryFullBn,
        deliveryFullEn: item.deliveryFullEn,
        status: 'locked',
        tab: 'active',
        timelineStep: 2,
      };
      return [newDeal, ...prev];
    });
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        toggleLang,
        role,
        setRole,
        helpOpen,
        openHelp,
        closeHelp,
        offers,
        deals,
        groupOrder,
        groupJoined,
        joinGroupOrder,
        addFarmerPriceLock,
        confirmDealBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}

export function pickText(bn, en, lang) {
  return lang === 'bn'
    ? { primary: bn, secondary: en }
    : { primary: en, secondary: bn };
}

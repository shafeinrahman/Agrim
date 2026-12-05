// ── Agrim demo data — frontend only, no backend ─────────────────────────────
// Prices: 1 maund = 37.32 kg, 1 ton = 1000 kg. Contracts store per-maund lock
// price AND per-kg prices (charts / trading use per-kg, like a stock price).
export const KG_PER_MAUND = 37.32;
export const KG_PER_TON = 1000;

function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Deterministic 90-day price series (per kg) so charts are stable per reload.
export function makeHistory(basePerKg, seed, days = 90) {
  const rand = seededRand(seed);
  const out = [];
  let price = basePerKg * 0.88;
  for (let d = 0; d < days; d++) {
    price = Math.max(basePerKg * 0.7, price * (1 + (rand() - 0.47) * 0.03));
    price += (basePerKg - price) * 0.02;
    out.push({ d, price: Math.round(price * 100) / 100 });
  }
  out[days - 1].price = basePerKg;
  return out;
}

export const FARMER_PROFILE = {
  nameBn: 'করিম ভাই',
  nameEn: 'Karim',
  districtBn: 'বগুড়া',
  districtEn: 'Bogura',
};

export const DISTRICTS = [
  { id: 'bogura', bn: 'বগুড়া', en: 'Bogura' },
  { id: 'rangpur', bn: 'রংপুর', en: 'Rangpur' },
  { id: 'jessore', bn: 'যশোর', en: 'Jessore' },
  { id: 'dinajpur', bn: 'দিনাজপুর', en: 'Dinajpur' },
  { id: 'kushtia', bn: 'কুষ্টিয়া', en: 'Kushtia' },
  { id: 'faridpur', bn: 'ফরিদপুর', en: 'Faridpur' },
  { id: 'rajshahi', bn: 'রাজশাহী', en: 'Rajshahi' },
];

// Few dummy examples per produce — demo only, NOT exhaustive.
export const CROPS = [
  {
    id: 'rice', nameBn: 'ধান', nameEn: 'Rice', icon: 'rice', type: 'raw',
    varieties: [
      { id: 'dhan28', bn: 'ব্রি ধান-২৮', en: 'BRRI Dhan-28', basePerKg: 37 },
      { id: 'dhan29', bn: 'ব্রি ধান-২৯', en: 'BRRI Dhan-29', basePerKg: 39 },
      { id: 'miniket', bn: 'মিনিকেট', en: 'Miniket', basePerKg: 42 },
      { id: 'nazirshail', bn: 'নাজিরশাইল', en: 'Nazirshail', basePerKg: 48 },
    ],
  },
  {
    id: 'potato', nameBn: 'আলু', nameEn: 'Potato', icon: 'potato', type: 'raw',
    varieties: [
      { id: 'diamant', bn: 'ডায়মন্ড', en: 'Diamant', basePerKg: 31.25 },
      { id: 'cardinal', bn: 'কার্ডিনাল', en: 'Cardinal', basePerKg: 29 },
      { id: 'granola', bn: 'গ্রানোলা', en: 'Granola', basePerKg: 33 },
    ],
  },
  {
    id: 'onion', nameBn: 'পেঁয়াজ', nameEn: 'Onion', icon: 'onion', type: 'raw',
    varieties: [
      { id: 'taherpuri', bn: 'তাহেরপুরী', en: 'Taherpuri', basePerKg: 60 },
      { id: 'bari1', bn: 'বারি পেঁয়াজ-১', en: 'BARI Piaz-1', basePerKg: 58 },
      { id: 'indian', bn: 'ভারতীয়', en: 'Indian', basePerKg: 55 },
    ],
  },
  {
    id: 'jute', nameBn: 'পাট', nameEn: 'Jute', icon: 'jute', type: 'raw',
    varieties: [
      { id: 'tosha', bn: 'তোষা', en: 'Tosha', basePerKg: 77.5 },
      { id: 'white', bn: 'সাদা পাট', en: 'White Jute', basePerKg: 72 },
    ],
  },
  // ── NEW: raw jute fibre — sold in maunds, graded A / B / C ──────────────
  // PLACEHOLDER: the grade labels below (Grade A / B / C) are intentionally
  // simple so Finn can rename them (e.g. to local grade names) in this file.
  {
    id: 'raw-jute', nameBn: 'কাঁচা পাট', nameEn: 'Raw Jute Fiber (Paat)', icon: 'raw-jute', type: 'raw',
    unit: 'maund', unitBn: 'মণ',
    districts: ['faridpur', 'kushtia', 'rajshahi', 'jessore'],
    buyersBn: 'বেসরকারি পাটকল ও রপ্তানি প্রতিষ্ঠান', buyersEn: 'Private jute mills and export houses',
    varieties: [
      { id: 'grade-a', bn: 'গ্রেড A', en: 'Grade A', basePerKg: 92 },
      { id: 'grade-b', bn: 'গ্রেড B', en: 'Grade B', basePerKg: 82 },
      { id: 'grade-c', bn: 'গ্রেড C', en: 'Grade C', basePerKg: 70 },
    ],
  },
  // ── NEW: jute yarn & twine — semi-processed, sold by kg or bale ─────────
  {
    id: 'jute-yarn', nameBn: 'পাটের সুতা ও দড়ি', nameEn: 'Jute Yarn & Twine', icon: 'jute-yarn', type: 'processed',
    unit: 'kg/bale', unitBn: 'কেজি/বেল',
    storageBn: 'নিরাপদে সংরক্ষণ করা যায় — পচনের ঝুঁকি কম', storageEn: 'Stores safely, lower spoilage risk',
    buyersBn: 'দড়ি-কারখানা, প্যাকেজিং ও রপ্তানি প্রতিষ্ঠান', buyersEn: 'Twine factories, packaging and export houses',
    varieties: [
      { id: 'yarn', bn: 'পাটের সুতা', en: 'Jute Yarn', basePerKg: 148 },
      { id: 'twine', bn: 'পাটের দড়ি', en: 'Jute Twine', basePerKg: 168 },
    ],
  },
  {
    id: 'wheat', nameBn: 'গম', nameEn: 'Wheat', icon: 'wheat', type: 'raw',
    varieties: [
      { id: 'gom30', bn: 'বারি গম-৩০', en: 'BARI Gom-30', basePerKg: 41 },
      { id: 'shatabdi', bn: 'শতাব্দী', en: 'Shatabdi', basePerKg: 38 },
    ],
  },
  {
    id: 'lentil', nameBn: 'মসুর ডাল', nameEn: 'Lentil (Masur)', icon: 'lentil', type: 'raw',
    varieties: [
      { id: 'masur', bn: 'দেশি মসুর', en: 'Deshi Masur', basePerKg: 110 },
      { id: 'bari-masur8', bn: 'বারি মসুর-৮', en: 'BARI Masur-8', basePerKg: 105 },
    ],
  },
  {
    id: 'chilli', nameBn: 'মরিচ', nameEn: 'Chilli', icon: 'chilli', type: 'raw',
    varieties: [
      { id: 'green', bn: 'কাঁচা মরিচ', en: 'Green Chilli', basePerKg: 90 },
      { id: 'dry-red', bn: 'শুকনো লাল মরিচ', en: 'Dry Red Chilli', basePerKg: 220 },
    ],
  },
  {
    id: 'tomato', nameBn: 'টমেটো', nameEn: 'Tomato', icon: 'tomato', type: 'raw',
    varieties: [
      { id: 'bari14', bn: 'বারি টমেটো-১৪', en: 'BARI Tomato-14', basePerKg: 22 },
      { id: 'roma', bn: 'রোমা', en: 'Roma', basePerKg: 25 },
    ],
  },
];

export function cropById(id) { return CROPS.find((c) => c.id === id); }
export function varietyOf(cropId, varietyId) {
  const crop = cropById(cropId);
  return crop?.varieties.find((v) => v.id === varietyId) || crop?.varieties[0];
}
export function districtById(id) { return DISTRICTS.find((d) => d.id === id); }

// Historical per-kg series for ANY produce/variety (Price History page).
export const PRICE_SERIES = {};
CROPS.forEach((crop, ci) => {
  crop.varieties.forEach((v, vi) => {
    PRICE_SERIES[`${crop.id}:${v.id}`] = makeHistory(v.basePerKg, 100 + ci * 17 + vi * 7);
  });
});

export const HARVEST_DATE_OPTIONS = [
  { value: '2027-03-15', labelBn: '১৫ মার্চ', labelEn: '15 Mar 2027' },
  { value: '2027-03-30', labelBn: '৩০ মার্চ', labelEn: '30 Mar 2027' },
  { value: '2027-04-10', labelBn: '১০ এপ্রিল', labelEn: '10 Apr 2027' },
];

export const AGENCIES = [
  { id: 'saferoute', bn: 'সেফরুট প্রটেকশন', en: 'SafeRoute Protection', rating: 4.9, completed: 128, coverageCap: 500000, feeRange: '2–3%' },
  { id: 'delta', bn: 'ডেল্টা শিল্ড', en: 'Delta Shield', rating: 4.7, completed: 96, coverageCap: 300000, feeRange: '2–2.5%' },
  { id: 'padma', bn: 'পদ্মা গার্ড', en: 'Padma Guard', rating: 4.8, completed: 112, coverageCap: 400000, feeRange: '2.5–3%' },
];
export function agencyById(id) { return AGENCIES.find((a) => a.id === id); }

// Dummy trader / buyer profiles (holders link to these).
export const PROFILES = [
  { id: 'rahim', bn: 'রহিম উদ্দিন', en: 'Rahim Uddin', districtBn: 'ঢাকা', districtEn: 'Dhaka', typeBn: 'ব্যবসায়ী', typeEn: 'Trader', rating: 4.8, deals: 42, phone: '+880 1712-000111', bioBn: 'ঢাকার পাইকারি ব্যবসায়ী। ধান ও ডালের চুক্তিতে বিশেষজ্ঞ।', bioEn: 'Wholesale trader from Dhaka. Specialises in rice and lentil contracts.' },
  { id: 'tanvir', bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed', districtBn: 'চট্টগ্রাম', districtEn: 'Chattogram', typeBn: 'ব্যবসায়ী', typeEn: 'Trader', rating: 4.6, deals: 27, phone: '+880 1813-000222', bioBn: 'চট্টগ্রামের আমদানি-রপ্তানি ব্যবসায়ী।', bioEn: 'Import-export trader from Chattogram.' },
  { id: 'nusrat', bn: 'নুসরাত জাহান', en: 'Nusrat Jahan', districtBn: 'ঢাকা', districtEn: 'Dhaka', typeBn: 'ক্রেতা', typeEn: 'Buyer', rating: 4.9, deals: 35, phone: '+880 1914-000333', bioBn: 'প্রাতিষ্ঠানিক রান্নাঘরের ক্রেতা — পেঁয়াজ ও আলু।', bioEn: 'Institutional kitchen buyer — onion and potato.' },
  { id: 'karim', bn: 'করিম ভাই', en: 'Karim', districtBn: 'বগুড়া', districtEn: 'Bogura', typeBn: 'কৃষক', typeEn: 'Farmer', rating: 4.7, deals: 18, phone: '+880 1715-000444', bioBn: 'বগুড়ার আলু চাষি। ১২ বছর ধরে চাষ করছেন।', bioEn: 'Potato farmer from Bogura, farming for 12 years.' },
  { id: 'rahima', bn: 'রহিমা', en: 'Rahima', districtBn: 'রংপুর', districtEn: 'Rangpur', typeBn: 'কৃষক', typeEn: 'Farmer', rating: 4.8, deals: 21, phone: '+880 1716-000555', bioBn: 'রংপুরের পেঁয়াজ চাষি।', bioEn: 'Onion farmer from Rangpur.' },
];
export function profileById(id) { return PROFILES.find((p) => p.id === id); }

// ── Contracts (single source of truth) ──────────────────────────────────────
// status: 'available' (listed on Offers) | 'held' (bought, tradable) |
//         'awaiting-protection' (not on market yet) | 'completed'
function contract(o) {
  const variety = varietyOf(o.cropId, o.varietyId);
  const crop = cropById(o.cropId);
  const district = districtById(o.districtId);
  return {
    ...o,
    cropBn: crop.nameBn, cropEn: crop.nameEn,
    cropType: crop.type || 'raw', cropUnit: crop.unit || 'maund',
    varietyBn: variety.bn, varietyEn: variety.en,
    districtBn: district.bn, districtEn: district.en,
    pricePerKg: Math.round((o.pricePerMaund / KG_PER_MAUND) * 100) / 100,
    quantityKg: Math.round(o.quantityMaunds * KG_PER_MAUND),
    history: makeHistory(o.currentPricePerKg, o.seed || 42),
    searchTokens: `${crop.nameBn} ${crop.nameEn} ${variety.bn} ${variety.en} ${o.farmerBn} ${o.farmerEn} ${district.bn} ${district.en}`,
  };
}

const BASE_CONTRACTS = [
  contract({ id: 'deal-karim-potato', cropId: 'potato', varietyId: 'diamant', farmerBn: 'করিম', farmerEn: 'Karim', farmerId: 'karim', districtId: 'bogura', pricePerMaund: 1250, currentPricePerKg: 34.5, purchasePricePerKg: 29, quantityMaunds: 40, deliveryDate: '2027-03-15', deliveryShortBn: '১৫ মার্চ', deliveryShortEn: '15 Mar', deliveryFullBn: '১৫ মার্চ ২০২৭', deliveryFullEn: '15 Mar 2027', status: 'held', holderId: 'rahim', holderBn: 'রহিম উদ্দিন', holderEn: 'Rahim Uddin', verified: true, tradable: true, volume: 12, tab: 'active', timelineStep: 2, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 11 }),
  contract({ id: 'deal-rahima-onion', cropId: 'onion', varietyId: 'taherpuri', farmerBn: 'রহিমা', farmerEn: 'Rahima', farmerId: 'rahima', districtId: 'rangpur', pricePerMaund: 2400, currentPricePerKg: 64, purchasePricePerKg: 57, quantityMaunds: 25, deliveryDate: '2027-03-22', deliveryShortBn: '২২ মার্চ', deliveryShortEn: '22 Mar', deliveryFullBn: '২২ মার্চ ২০২৭', deliveryFullEn: '22 Mar 2027', status: 'held', holderId: 'nusrat', holderBn: 'নুসরাত জাহান', holderEn: 'Nusrat Jahan', verified: true, tradable: true, volume: 9, tab: 'active', timelineStep: 3, agencyId: 'padma', protectionFeePct: 3, seed: 23 }),
  contract({ id: 'deal-jamal-rice', cropId: 'rice', varietyId: 'dhan28', farmerBn: 'জামাল', farmerEn: 'Jamal', farmerId: 'jamal', districtId: 'jessore', pricePerMaund: 1480, currentPricePerKg: 39.5, purchasePricePerKg: null, quantityMaunds: 60, deliveryDate: '2027-04-10', deliveryShortBn: '১০ এপ্রিল', deliveryShortEn: '10 Apr', deliveryFullBn: '১০ এপ্রিল ২০২৭', deliveryFullEn: '10 Apr 2027', status: 'available', holderId: null, verified: true, tradable: false, volume: 4, tab: 'active', timelineStep: 1, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 31 }),
  contract({ id: 'deal-farid-onion', cropId: 'onion', varietyId: 'indian', farmerBn: 'ফরিদ', farmerEn: 'Farid', farmerId: 'farid', districtId: 'kushtia', pricePerMaund: 2200, currentPricePerKg: 57, purchasePricePerKg: null, quantityMaunds: 30, deliveryDate: '2027-03-30', deliveryShortBn: '৩০ মার্চ', deliveryShortEn: '30 Mar', deliveryFullBn: '৩০ মার্চ ২০২৭', deliveryFullEn: '30 Mar 2027', status: 'available', holderId: null, verified: true, tradable: false, volume: 6, tab: 'active', timelineStep: 1, agencyId: 'delta', protectionFeePct: 2, seed: 47 }),
  contract({ id: 'deal-nasrin-chilli', cropId: 'chilli', varietyId: 'green', farmerBn: 'নাসরিন', farmerEn: 'Nasrin', farmerId: 'nasrin', districtId: 'bogura', pricePerMaund: 3600, currentPricePerKg: 94, purchasePricePerKg: null, quantityMaunds: 15, deliveryDate: '2027-03-25', deliveryShortBn: '২৫ মার্চ', deliveryShortEn: '25 Mar', deliveryFullBn: '২৫ মার্চ ২০২৭', deliveryFullEn: '25 Mar 2027', status: 'available', holderId: null, verified: true, tradable: false, volume: 3, tab: 'active', timelineStep: 1, agencyId: 'padma', protectionFeePct: 2.8, seed: 53 }),
  contract({ id: 'deal-hossain-rice29', cropId: 'rice', varietyId: 'dhan29', farmerBn: 'হোসেন', farmerEn: 'Hossain', farmerId: 'hossain', districtId: 'bogura', pricePerMaund: 1560, currentPricePerKg: 42.5, purchasePricePerKg: 36, quantityMaunds: 45, deliveryDate: '2027-04-10', deliveryShortBn: '১০ এপ্রিল', deliveryShortEn: '10 Apr', deliveryFullBn: '১০ এপ্রিল ২০২৭', deliveryFullEn: '10 Apr 2027', status: 'held', holderId: 'tanvir', holderBn: 'তানভীর আহমেদ', holderEn: 'Tanvir Ahmed', verified: true, tradable: true, volume: 18, tab: 'active', timelineStep: 2, agencyId: 'delta', protectionFeePct: 2, seed: 67 }),
  contract({ id: 'deal-karim-lentil', cropId: 'lentil', varietyId: 'masur', farmerBn: 'করিম', farmerEn: 'Karim', farmerId: 'karim', districtId: 'rangpur', pricePerMaund: 4400, currentPricePerKg: 118, purchasePricePerKg: 102, quantityMaunds: 20, deliveryDate: '2027-03-30', deliveryShortBn: '৩০ মার্চ', deliveryShortEn: '30 Mar', deliveryFullBn: '৩০ মার্চ ২০২৭', deliveryFullEn: '30 Mar 2027', status: 'held', holderId: 'rahim', holderBn: 'রহিম উদ্দিন', holderEn: 'Rahim Uddin', verified: true, tradable: true, volume: 7, tab: 'active', timelineStep: 2, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 71 }),
  contract({ id: 'deal-rahima-cardinal', cropId: 'potato', varietyId: 'cardinal', farmerBn: 'রহিমা', farmerEn: 'Rahima', farmerId: 'rahima', districtId: 'jessore', pricePerMaund: 1160, currentPricePerKg: 26.5, purchasePricePerKg: 27, quantityMaunds: 50, deliveryDate: '2027-03-22', deliveryShortBn: '২২ মার্চ', deliveryShortEn: '22 Mar', deliveryFullBn: '২২ মার্চ ২০২৭', deliveryFullEn: '22 Mar 2027', status: 'held', holderId: 'nusrat', holderBn: 'নুসরাত জাহান', holderEn: 'Nusrat Jahan', verified: true, tradable: true, volume: 11, tab: 'active', timelineStep: 2, agencyId: 'padma', protectionFeePct: 3, seed: 83 }),
  contract({ id: 'deal-salma-jute', cropId: 'jute', varietyId: 'tosha', farmerBn: 'সালমা', farmerEn: 'Salma', farmerId: 'salma', districtId: 'kushtia', pricePerMaund: 3100, currentPricePerKg: 79, purchasePricePerKg: 74, quantityMaunds: 35, deliveryDate: '2027-01-10', deliveryShortBn: '১০ জানু', deliveryShortEn: '10 Jan', deliveryFullBn: '১০ জানুয়ারি ২০২৭', deliveryFullEn: '10 Jan 2027', status: 'completed', holderId: 'tanvir', holderBn: 'তানভীর আহমেদ', holderEn: 'Tanvir Ahmed', verified: true, tradable: false, volume: 5, tab: 'completed', timelineStep: 4, agencyId: 'delta', protectionFeePct: 2, seed: 91 }),
  contract({ id: 'deal-nasrin-rice', cropId: 'rice', varietyId: 'miniket', farmerBn: 'নাসরিন', farmerEn: 'Nasrin', farmerId: 'nasrin', districtId: 'dinajpur', pricePerMaund: 1680, currentPricePerKg: 44, purchasePricePerKg: 40, quantityMaunds: 50, deliveryDate: '2027-01-04', deliveryShortBn: '০৪ জানু', deliveryShortEn: '04 Jan', deliveryFullBn: '০৪ জানুয়ারি ২০২৭', deliveryFullEn: '04 Jan 2027', status: 'completed', holderId: 'rahim', holderBn: 'রহিম উদ্দিন', holderEn: 'Rahim Uddin', verified: true, tradable: false, volume: 8, tab: 'completed', timelineStep: 4, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 97 }),
  // ── NEW: sample raw-jute + jute-yarn deals (2 per crop) ───────────────
  // Raw jute, Grade A — Faridpur, available on the market.
  contract({ id: 'deal-arif-rawjute-a', cropId: 'raw-jute', varietyId: 'grade-a', farmerBn: 'আরিফ', farmerEn: 'Arif', farmerId: 'arif', districtId: 'faridpur', pricePerMaund: 3430, currentPricePerKg: 92, purchasePricePerKg: null, quantityMaunds: 45, deliveryDate: '2027-04-10', deliveryShortBn: '১০ এপ্রিল', deliveryShortEn: '10 Apr', deliveryFullBn: '১০ এপ্রিল ২০২৭', deliveryFullEn: '10 Apr 2027', status: 'available', holderId: null, verified: true, tradable: false, volume: 5, tab: 'active', timelineStep: 1, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 113 }),
  // Raw jute, Grade B — Kushtia, already bought (in My Deals).
  contract({ id: 'deal-momena-rawjute-b', cropId: 'raw-jute', varietyId: 'grade-b', farmerBn: 'মোমেনা', farmerEn: 'Momena', farmerId: 'momena', districtId: 'kushtia', pricePerMaund: 3060, currentPricePerKg: 84, purchasePricePerKg: 76, quantityMaunds: 30, deliveryDate: '2027-03-30', deliveryShortBn: '৩০ মার্চ', deliveryShortEn: '30 Mar', deliveryFullBn: '৩০ মার্চ ২০২৭', deliveryFullEn: '30 Mar 2027', status: 'held', holderId: 'rahim', holderBn: 'রহিম উদ্দিন', holderEn: 'Rahim Uddin', verified: true, tradable: true, volume: 8, tab: 'active', timelineStep: 2, agencyId: 'padma', protectionFeePct: 3, seed: 127 }),
  // Jute twine — Jessore, available. Sold by kg/bale (32 maunds ≈ 1,194 kg).
  contract({ id: 'deal-shafiq-yarn-twine', cropId: 'jute-yarn', varietyId: 'twine', farmerBn: 'শফিক', farmerEn: 'Shafiq', farmerId: 'shafiq', districtId: 'jessore', pricePerMaund: 6270, currentPricePerKg: 168, purchasePricePerKg: null, quantityMaunds: 32, deliveryDate: '2027-04-10', deliveryShortBn: '১০ এপ্রিল', deliveryShortEn: '10 Apr', deliveryFullBn: '১০ এপ্রিল ২০২৭', deliveryFullEn: '10 Apr 2027', status: 'available', holderId: null, verified: true, tradable: false, volume: 4, tab: 'active', timelineStep: 1, agencyId: 'delta', protectionFeePct: 2, seed: 139 }),
  // Jute yarn — Rajshahi, already bought (in My Deals).
  contract({ id: 'deal-bilkis-yarn', cropId: 'jute-yarn', varietyId: 'yarn', farmerBn: 'বিলকিস', farmerEn: 'Bilkis', farmerId: 'bilkis', districtId: 'rajshahi', pricePerMaund: 5520, currentPricePerKg: 152, purchasePricePerKg: 138, quantityMaunds: 25, deliveryDate: '2027-03-22', deliveryShortBn: '২২ মার্চ', deliveryShortEn: '22 Mar', deliveryFullBn: '২২ মার্চ ২০২৭', deliveryFullEn: '22 Mar 2027', status: 'held', holderId: 'nusrat', holderBn: 'নুসরাত জাহান', holderEn: 'Nusrat Jahan', verified: true, tradable: true, volume: 6, tab: 'active', timelineStep: 2, agencyId: 'saferoute', protectionFeePct: 2.5, seed: 151 }),
  // ── Awaiting protection: NOT on the market yet ──
  contract({ id: 'deal-abdul-wheat', cropId: 'wheat', varietyId: 'gom30', farmerBn: 'আবদুল', farmerEn: 'Abdul', farmerId: 'abdul', districtId: 'dinajpur', pricePerMaund: 1640, currentPricePerKg: 42, purchasePricePerKg: null, quantityMaunds: 80, deliveryDate: '2027-04-10', deliveryShortBn: '১০ এপ্রিল', deliveryShortEn: '10 Apr', deliveryFullBn: '১০ এপ্রিল ২০২৭', deliveryFullEn: '10 Apr 2027', status: 'awaiting-protection', holderId: null, verified: true, tradable: false, volume: 0, tab: 'active', timelineStep: 1, seed: 103,
    bids: [
      { id: 'bid-aw1-1', agencyId: 'saferoute', feePct: 2.5, coverage: 120000, notesBn: 'দিনাজপুর–ঢাকা রুটে পূর্ণ সুরক্ষা।', notesEn: 'Full route cover, Dinajpur–Dhaka.' },
      { id: 'bid-aw1-2', agencyId: 'delta', feePct: 2.0, coverage: 100000, notesBn: 'কম ফি, মানসম্মত সুরক্ষা।', notesEn: 'Lowest fee, standard cover.' },
      { id: 'bid-aw1-3', agencyId: 'padma', feePct: 3.0, coverage: 150000, notesBn: 'সর্বোচ্চ কভারেজ, দ্রুত দাবি নিষ্পত্তি।', notesEn: 'Highest cover, fast claim settlement.' },
    ] }),
  contract({ id: 'deal-selina-tomato', cropId: 'tomato', varietyId: 'bari14', farmerBn: 'সেলিনা', farmerEn: 'Selina', farmerId: 'selina', districtId: 'jessore', pricePerMaund: 880, currentPricePerKg: 23.5, purchasePricePerKg: null, quantityMaunds: 30, deliveryDate: '2027-03-30', deliveryShortBn: '৩০ মার্চ', deliveryShortEn: '30 Mar', deliveryFullBn: '৩০ মার্চ ২০২৭', deliveryFullEn: '30 Mar 2027', status: 'awaiting-protection', holderId: null, verified: true, tradable: false, volume: 0, tab: 'active', timelineStep: 1, seed: 109,
    bids: [
      { id: 'bid-aw2-1', agencyId: 'delta', feePct: 2.2, coverage: 40000, notesBn: 'পচনশীল পণ্যের জন্য শীতাতপ নিয়ন্ত্রিত পরিবহন।', notesEn: 'Cold-chain transport for perishables.' },
      { id: 'bid-aw2-2', agencyId: 'padma', feePct: 2.8, coverage: 60000, notesBn: 'দ্রুত ডেলিভারি ও পূর্ণ কভারেজ।', notesEn: 'Fast delivery, full cover.' },
    ] }),
];


// ── Generated demo pool (deterministic, seeded) ──────────────────────────────
// ~75 extra contracts so Offers / Trading / Price History / Agency filters
// have real variety to demonstrate. NOT exhaustive real-world lists.
const FARMER_POOL = [
  { id: 'karim', bn: 'করিম', en: 'Karim' },
  { id: 'rahima', bn: 'রহিমা', en: 'Rahima' },
  { id: 'jamal', bn: 'জামাল', en: 'Jamal' },
  { id: 'farid', bn: 'ফরিদ', en: 'Farid' },
  { id: 'nasrin', bn: 'নাসরিন', en: 'Nasrin' },
  { id: 'hossain', bn: 'হোসেন', en: 'Hossain' },
  { id: 'salma', bn: 'সালমা', en: 'Salma' },
  { id: 'abdul', bn: 'আবদুল', en: 'Abdul' },
  { id: 'selina', bn: 'সেলিনা', en: 'Selina' },
  { id: 'arif', bn: 'আরিফ', en: 'Arif' },
  { id: 'momena', bn: 'মোমেনা', en: 'Momena' },
  { id: 'shafiq', bn: 'শফিক', en: 'Shafiq' },
  { id: 'bilkis', bn: 'বিলকিস', en: 'Bilkis' },
  { id: 'rakib', bn: 'রাকিব', en: 'Rakib' },
  { id: 'sumon', bn: 'সুমন', en: 'Sumon' },
];
const HOLDER_POOL = [
  { id: 'rahim', bn: 'রহিম উদ্দিন', en: 'Rahim Uddin' },
  { id: 'tanvir', bn: 'তানভীর আহমেদ', en: 'Tanvir Ahmed' },
  { id: 'nusrat', bn: 'নুসরাত জাহান', en: 'Nusrat Jahan' },
];
const DELIVERY_DATES = [
  { value: '2027-03-15', shortBn: '১৫ মার্চ', shortEn: '15 Mar', fullBn: '১৫ মার্চ ২০২৭', fullEn: '15 Mar 2027' },
  { value: '2027-03-22', shortBn: '২২ মার্চ', shortEn: '22 Mar', fullBn: '২২ মার্চ ২০২৭', fullEn: '22 Mar 2027' },
  { value: '2027-03-30', shortBn: '৩০ মার্চ', shortEn: '30 Mar', fullBn: '৩০ মার্চ ২০২৭', fullEn: '30 Mar 2027' },
  { value: '2027-04-10', shortBn: '১০ এপ্রিল', shortEn: '10 Apr', fullBn: '১০ এপ্রিল ২০২৭', fullEn: '10 Apr 2027' },
  { value: '2027-04-20', shortBn: '২০ এপ্রিল', shortEn: '20 Apr', fullBn: '২০ এপ্রিল ২০২৭', fullEn: '20 Apr 2027' },
  { value: '2027-05-05', shortBn: '০৫ মে', shortEn: '05 May', fullBn: '০৫ মে ২০২৭', fullEn: '05 May 2027' },
];
const COMPLETED_DATES = [
  { value: '2027-01-10', shortBn: '১০ জানু', shortEn: '10 Jan', fullBn: '১০ জানুয়ারি ২০২৭', fullEn: '10 Jan 2027' },
  { value: '2027-01-04', shortBn: '০৪ জানু', shortEn: '04 Jan', fullBn: '০৪ জানুয়ারি ২০২৭', fullEn: '04 Jan 2027' },
  { value: '2026-12-20', shortBn: '২০ ডিসে', shortEn: '20 Dec', fullBn: '২০ ডিসেম্বর ২০২৬', fullEn: '20 Dec 2026' },
];

function genContracts() {
  const rand = seededRand(20261204);
  // Planned mix: 42 available (Offers) + 20 held (Trading) + 5 completed + 8 awaiting protection.
  const plan = [
    ...Array(42).fill('available'),
    ...Array(20).fill('held'),
    ...Array(5).fill('completed'),
    ...Array(8).fill('awaiting-protection'),
  ];
  // Deterministic shuffle.
  for (let i = plan.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [plan[i], plan[j]] = [plan[j], plan[i]];
  }
  const out = [];
  let karimAvailable = 0, karimCompleted = 0;
  plan.forEach((status, i) => {
    const crop = CROPS[i % CROPS.length];
    const variety = crop.varieties[Math.floor(rand() * crop.varieties.length)];
    const district = DISTRICTS[Math.floor(rand() * DISTRICTS.length)];
    let farmer = FARMER_POOL[Math.floor(rand() * FARMER_POOL.length)];
    // Guarantee Karim (the demo farmer) has contracts in each home section.
    if (status === 'available' && karimAvailable < 2) { farmer = FARMER_POOL[0]; karimAvailable++; }
    if (status === 'completed' && karimCompleted < 1) { farmer = FARMER_POOL[0]; karimCompleted++; }
    const qty = 10 + Math.floor(rand() * 17) * 5; // 10–90 maunds
    const lockFactor = 0.92 + rand() * 0.2;
    const pricePerMaund = Math.round(variety.basePerKg * lockFactor * KG_PER_MAUND / 10) * 10;
    const currentFactor = 0.9 + rand() * 0.3;
    const currentPricePerKg = Math.round(variety.basePerKg * currentFactor * 100) / 100;
    const date = status === 'completed'
      ? COMPLETED_DATES[Math.floor(rand() * COMPLETED_DATES.length)]
      : DELIVERY_DATES[Math.floor(rand() * DELIVERY_DATES.length)];
    const holder = HOLDER_POOL[Math.floor(rand() * HOLDER_POOL.length)];
    const base = {
      id: `deal-gen-${i + 1}-${crop.id}-${variety.id}`,
      cropId: crop.id, varietyId: variety.id,
      farmerBn: farmer.bn, farmerEn: farmer.en, farmerId: farmer.id,
      districtId: district.id,
      pricePerMaund, currentPricePerKg,
      purchasePricePerKg: null,
      quantityMaunds: qty,
      deliveryDate: date.value, deliveryShortBn: date.shortBn, deliveryShortEn: date.shortEn,
      deliveryFullBn: date.fullBn, deliveryFullEn: date.fullEn,
      status, holderId: null, verified: true, tradable: false,
      volume: 2 + Math.floor(rand() * 24),
      tab: status === 'completed' ? 'completed' : 'active',
      timelineStep: 1, seed: 300 + i * 13,
    };
    if (status === 'held') {
      base.holderId = holder.id; base.holderBn = holder.bn; base.holderEn = holder.en;
      base.purchasePricePerKg = Math.round(currentPricePerKg * (0.86 + rand() * 0.1) * 100) / 100;
      base.tradable = true; base.timelineStep = 2 + Math.floor(rand() * 2);
      base.agencyId = AGENCIES[Math.floor(rand() * AGENCIES.length)].id;
      base.protectionFeePct = 2 + Math.round(rand() * 10) / 10;
    }
    if (status === 'completed') {
      base.holderId = holder.id; base.holderBn = holder.bn; base.holderEn = holder.en;
      base.purchasePricePerKg = Math.round(currentPricePerKg * (0.85 + rand() * 0.12) * 100) / 100;
      base.timelineStep = 4;
      base.agencyId = AGENCIES[Math.floor(rand() * AGENCIES.length)].id;
      base.protectionFeePct = 2 + Math.round(rand() * 10) / 10;
    }
    if (status === 'available') {
      base.agencyId = AGENCIES[Math.floor(rand() * AGENCIES.length)].id;
      base.protectionFeePct = 2 + Math.round(rand() * 10) / 10;
    }
    if (status === 'awaiting-protection') {
      const total = qty * pricePerMaund;
      const shuffled = [...AGENCIES].sort(() => rand() - 0.5);
      const nBids = 2 + Math.floor(rand() * 2);
      base.bids = shuffled.slice(0, nBids).map((a, bi) => ({
        id: `bid-gen-${i}-${bi}`,
        agencyId: a.id,
        feePct: 2 + Math.round(rand() * 10) / 10,
        coverage: Math.round(total * (0.75 + rand() * 0.2)),
        notesBn: bi === 0 ? 'পূর্ণ রুট সুরক্ষা।' : 'দ্রুত দাবি নিষ্পত্তি।',
        notesEn: bi === 0 ? 'Full route cover.' : 'Fast claim settlement.',
      }));
    }
    out.push(contract(base));
  });
  return out;
}

export const GENERATED_CONTRACTS = genContracts();
export const CONTRACTS = [...BASE_CONTRACTS, ...GENERATED_CONTRACTS];

export const OFFERS = CONTRACTS.filter((c) => c.status === 'available');
export const INITIAL_DEALS = CONTRACTS.filter((c) => c.status !== 'awaiting-protection');

// Legacy exports kept so old imports don't break (group orders & barter are
// COMMENTED OUT in the UI — only one account can buy a contract).
export const MARKET_PRICE_SUMMARY = {
  cropBn: 'আলু', cropEn: 'Potato', marketBn: 'বগুড়া বাজার', marketEn: 'Bogura Market',
  currentPrice: 1180, weeklyChange: 40,
  series: PRICE_SERIES['potato:diamant'].slice(-7).map((p, i) => ({ dayBn: `${7 - i} দিন আগে`, dayEn: `Day ${i + 1}`, price: Math.round(p.price * KG_PER_MAUND) })),
};
export const INITIAL_GROUP_ORDER = null;
export const BARTER_MATCHES = [];

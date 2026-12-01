// Sample demo data for Krishi Mitra (in-memory until backend/Supabase is connected)

export const initialCrops = [
  {
    id: 'crop-1',
    name: { en: 'Wheat (HD-2967)', hi: 'गेहूँ (HD-2967)' },
    season: 'rabi',
    area: 3.5,
    sowingDate: '2026-11-10',
    status: 'growing',
  },
  {
    id: 'crop-2',
    name: { en: 'Mustard (Pusa Bold)', hi: 'सरसों (पूसा बोल्ड)' },
    season: 'rabi',
    area: 2.0,
    sowingDate: '2026-10-22',
    status: 'growing',
  },
  {
    id: 'crop-3',
    name: { en: 'Basmati Rice', hi: 'बासमती धान' },
    season: 'kharif',
    area: 4.0,
    sowingDate: '2026-06-25',
    status: 'harvested',
  },
  {
    id: 'crop-4',
    name: { en: 'Moong Dal (Green Gram)', hi: 'मूंग दाल' },
    season: 'zaid',
    area: 1.5,
    sowingDate: '2026-03-15',
    status: 'planned',
  },
];

export const initialExpenses = [
  {
    id: 'exp-1',
    title: { en: 'Certified Wheat Seeds (140 kg)', hi: 'प्रमाणित गेहूँ बीज (140 किग्रा)' },
    cropName: { en: 'Wheat (HD-2967)', hi: 'गेहूँ (HD-2967)' },
    category: 'seeds',
    amount: 4900,
    date: '2026-11-08',
  },
  {
    id: 'exp-2',
    title: { en: 'DAP & Urea Fertilizer Bags', hi: 'डी.ए.पी. और यूरिया खाद की बोरियाँ' },
    cropName: { en: 'Mustard (Pusa Bold)', hi: 'सरसों (पूसा बोल्ड)' },
    category: 'fertilizer',
    amount: 3250,
    date: '2026-11-14',
  },
  {
    id: 'exp-3',
    title: { en: 'Diesel Pump Irrigation', hi: 'डीज़ल पंप से सिंचाई' },
    cropName: { en: 'Wheat (HD-2967)', hi: 'गेहूँ (HD-2967)' },
    category: 'irrigation',
    amount: 1800,
    date: '2026-11-24',
  },
  {
    id: 'exp-4',
    title: { en: 'Harvesting Labor Wages', hi: 'कटाई मजदूरी भुगतान' },
    cropName: { en: 'Basmati Rice', hi: 'बासमती धान' },
    category: 'labor',
    amount: 6400,
    date: '2026-10-28',
  },
];

export const initialActivities = [
  {
    id: 'act-1',
    title: { en: 'First crown-root irrigation', hi: 'पहली सिंचाई (क्राउन रूट अवस्था)' },
    cropName: { en: 'Wheat (HD-2967)', hi: 'गेहूँ (HD-2967)' },
    type: 'irrigation',
    date: '2026-11-29',
    notes: { en: 'Uniform water coverage across North plot', hi: 'उत्तरी खेत में समान सिंचाई की गई' },
  },
  {
    id: 'act-2',
    title: { en: 'Manual weeding between rows', hi: 'कतारों के बीच निराई-गुड़ाई' },
    cropName: { en: 'Mustard (Pusa Bold)', hi: 'सरसों (पूसा बोल्ड)' },
    type: 'weeding',
    date: '2026-11-26',
    notes: { en: 'Removed broadleaf weeds early', hi: 'शुरुआती खरपतवार साफ किए गए' },
  },
  {
    id: 'act-3',
    title: { en: 'Top dressing with Urea', hi: 'यूरिया की टॉप ड्रेसिंग' },
    cropName: { en: 'Wheat (HD-2967)', hi: 'गेहूँ (HD-2967)' },
    type: 'fertilizing',
    date: '2026-11-21',
    notes: { en: 'Applied 45 kg per acre after light rain', hi: 'हल्की बारिश के बाद प्रति एकड़ 45 किग्रा' },
  },
  {
    id: 'act-4',
    title: { en: 'Paddy harvesting & threshing', hi: 'धान की कटाई और मड़ाई' },
    cropName: { en: 'Basmati Rice', hi: 'बासमती धान' },
    type: 'harvesting',
    date: '2026-10-28',
    notes: { en: 'Stored dry grain bags in barn', hi: 'सूखे अनाज की बोरियाँ गोदाम में रखीं' },
  },
];

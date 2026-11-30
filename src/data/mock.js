export const crops = [
  { id: 1, name: 'Hybrid Tomatoes', emoji: '🍅', farmer: 'Ramesh Gowda', location: 'Kolar, Karnataka', qty: 2400, unit: 'kg', quality: 'Grade A', price: 28, harvest: '27 Nov 2026', bids: 7, top: 31, tone: 'from-red-100 to-red-200' },
  { id: 2, name: 'Red Onions', emoji: '🧅', farmer: 'Sunita Patil', location: 'Lasalgaon, Maharashtra', qty: 5000, unit: 'kg', quality: 'Grade A', price: 24, harvest: '25 Nov 2026', bids: 12, top: 26, tone: 'from-orange-100 to-amber-200' },
  { id: 3, name: 'Sona Masoori Rice', emoji: '🌾', farmer: 'Venkatesh Reddy', location: 'Guntur, Andhra Pradesh', qty: 12, unit: 'quintal', quality: 'Premium', price: 3650, harvest: '18 Nov 2026', bids: 9, top: 3720, tone: 'from-yellow-100 to-amber-100' },
  { id: 4, name: 'Lokwan Wheat', emoji: '🌿', farmer: 'Harpreet Singh', location: 'Ludhiana, Punjab', qty: 30, unit: 'quintal', quality: 'Grade A', price: 2425, harvest: '20 Nov 2026', bids: 5, top: 2460, tone: 'from-lime-100 to-yellow-200' },
  { id: 5, name: 'Shankar-6 Cotton', emoji: '☁️', farmer: 'Mahesh Chaudhary', location: 'Rajkot, Gujarat', qty: 18, unit: 'quintal', quality: 'Long Staple', price: 7200, harvest: '22 Nov 2026', bids: 14, top: 7385, tone: 'from-slate-100 to-sky-100' },
  { id: 6, name: 'Green Chillies', emoji: '🌶️', farmer: 'Lakshmi Devi', location: 'Shivamogga, Karnataka', qty: 600, unit: 'kg', quality: 'Grade B', price: 42, harvest: '28 Nov 2026', bids: 4, top: 44, tone: 'from-green-100 to-emerald-200' },
]

export const transactions = [
  { id: 'TX-4821', item: 'Red Onions · 3,000 kg', buyer: 'Mehta Agro Traders', amount: 75000, status: 'Paid', date: '28 Nov' },
  { id: 'TX-4807', item: 'Hybrid Tomatoes · 1,200 kg', buyer: 'FreshKart Pvt Ltd', amount: 36000, status: 'Paid', date: '24 Nov' },
  { id: 'TX-4790', item: 'Green Chillies · 400 kg', buyer: 'Sri Sai Wholesale', amount: 17200, status: 'Pending', date: '22 Nov' },
]

export const insights = [
  { crop: 'Tomato', market: 'Kolar APMC', price: 31, change: 8.2 },
  { crop: 'Onion', market: 'Lasalgaon', price: 26, change: -3.1 },
  { crop: 'Cotton', market: 'Rajkot', price: 7385, change: 2.4 },
]

export const inr = (n) => '₹' + n.toLocaleString('en-IN')

const buyers = [
  { name: 'Mehta Agro Traders', city: 'Mumbai', rating: 4.8 },
  { name: 'FreshKart Pvt Ltd', city: 'Bengaluru', rating: 4.9 },
  { name: 'Sri Sai Wholesale', city: 'Hyderabad', rating: 4.5 },
  { name: 'Kisan Mandi Exports', city: 'Chennai', rating: 4.6 },
  { name: 'GreenBasket Retail', city: 'Pune', rating: 4.7 },
]
export const makeBids = (crop) =>
  buyers.slice(0, 5).map((b, i) => ({
    id: i + 1,
    ...b,
    amount: Math.round(crop.top - i * Math.max(1, crop.top * 0.006)),
    time: `${(i + 1) * 7} min ago`,
  }))

export const suggestions = [
  'When should I sell my tomatoes?',
  'Which fertilizer is best for cotton?',
  'Which mandi pays the most for onions?',
  'How do I protect crops from pests?',
]
export const replyFor = (q) => {
  const s = q.toLowerCase()
  if (s.includes('tomato')) return 'Tomato prices at Kolar APMC are up 8% this week to ₹31/kg. Supply is expected to rise after 5 December, so selling within 3 days could give you the best price.'
  if (s.includes('cotton') || s.includes('fertilizer')) return 'For cotton, apply 40 kg urea and 25 kg DAP per acre at flowering, and add potash if leaves show yellow edges. Your Equipment Store has a 15% discount on NPK blends.'
  if (s.includes('onion') || s.includes('mandi')) return 'Lasalgaon currently pays ₹26/kg for Grade A red onions, about ₹2 higher than Pune APMC. Consider the transport cost before choosing.'
  if (s.includes('pest')) return 'Use yellow sticky traps and neem oil spray (5 ml per litre) every 10 days. Avoid spraying chemicals within a week of harvest.'
  return 'I can help with crop prices, fertilizers, pests, weather and choosing the best bid. Try asking about tomato or onion prices.'
}

export const priceTrend = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  Tomato: [24, 25, 27, 26, 29, 30, 31],
  Onion: [28, 27, 27, 26, 26, 25, 26],
  Cotton: [7100, 7120, 7180, 7150, 7260, 7320, 7385],
}
export const marketCompare = {
  Tomato: [
    { market: 'Kolar APMC', price: 31, km: 12 },
    { market: 'Koyambedu, Chennai', price: 30, km: 330 },
    { market: 'Yeshwanthpur, Bengaluru', price: 29, km: 70 },
    { market: 'Bowenpally, Hyderabad', price: 27, km: 610 },
  ],
  Onion: [
    { market: 'Lasalgaon', price: 26, km: 20 },
    { market: 'Pune APMC', price: 24, km: 210 },
    { market: 'Azadpur, Delhi', price: 25, km: 1400 },
    { market: 'Bengaluru APMC', price: 23, km: 980 },
  ],
  Cotton: [
    { market: 'Rajkot', price: 7385, km: 15 },
    { market: 'Adilabad', price: 7290, km: 900 },
    { market: 'Akola', price: 7240, km: 700 },
    { market: 'Warangal', price: 7210, km: 1000 },
  ],
}
export const recommendations = [
  { title: 'Sell tomatoes this week', text: 'Prices are at a 3-week high and supply is expected to rise after 5 December.', tone: 'green' },
  { title: 'Hold onions for 10 days', text: 'Lasalgaon arrivals are falling. Prices may recover by ₹2 to ₹3 per kg.', tone: 'gold' },
  { title: 'Cotton demand is strong', text: 'Export enquiries from Gujarat mills are up 14% compared with last month.', tone: 'green' },
]
export const rewardHistory = [
  { id: 1, text: 'Sold Red Onions to Mehta Agro Traders', points: 750, date: '28 Nov' },
  { id: 2, text: 'Sold Hybrid Tomatoes to FreshKart', points: 360, date: '24 Nov' },
  { id: 3, text: 'Redeemed: Neem oil 1 litre', points: -300, date: '18 Nov' },
  { id: 4, text: 'Profile verification bonus', points: 100, date: '10 Nov' },
]
export const storeProducts = [
  { id: 1, name: 'Hybrid Tomato Seeds (10 g)', category: 'Seeds', emoji: '🌱', price: 640, mrp: 760, points: 500 },
  { id: 2, name: 'Bt Cotton Seeds (450 g)', category: 'Seeds', emoji: '☁️', price: 864, mrp: 930, points: 700 },
  { id: 3, name: 'NPK 19:19:19 (5 kg)', category: 'Fertilizers', emoji: '🧪', price: 1020, mrp: 1200, points: 800 },
  { id: 4, name: 'Neem Oil Bio-Pesticide (1 L)', category: 'Fertilizers', emoji: '🌿', price: 420, mrp: 520, points: 300 },
  { id: 5, name: 'Pruning Shears Pro', category: 'Tools', emoji: '✂️', price: 480, mrp: 600, points: 400 },
  { id: 6, name: 'Battery Sprayer (16 L)', category: 'Equipment', emoji: '💧', price: 3499, mrp: 4299, points: 2500 },
  { id: 7, name: 'Drip Irrigation Kit (1 acre)', category: 'Equipment', emoji: '🚿', price: 8900, mrp: 10500, points: 6000 },
  { id: 8, name: 'Hand Weeder Set', category: 'Tools', emoji: '🔧', price: 350, mrp: 420, points: 250 },
]
export const walletTxns = [
  { id: 'WL-9012', text: 'Added via UPI', amount: 50000, status: 'Completed', date: '29 Nov' },
  { id: 'WL-8995', text: 'Bid hold: Red Onions', amount: -26000, status: 'Pending', date: '28 Nov' },
  { id: 'WL-8970', text: 'Paid: Shankar-6 Cotton', amount: -132930, status: 'Completed', date: '25 Nov' },
  { id: 'WL-8941', text: 'Added via Net Banking', amount: 150000, status: 'Completed', date: '24 Nov' },
]

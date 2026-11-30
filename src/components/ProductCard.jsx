import { Link } from 'react-router-dom'
import { MapPin, Gavel, ShieldCheck } from 'lucide-react'
import { Badge, Button } from './UI.jsx'
import { inr } from '../data/mock.js'

export default function ProductCard({ crop, onBid }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-soft transition hover:-translate-y-1">
      <div className={`relative grid h-40 place-items-center bg-gradient-to-br ${crop.tone}`}>
        <span className="text-7xl transition group-hover:scale-110">{crop.emoji}</span>
        <span className="absolute left-3 top-3"><Badge tone="gold">{crop.quality}</Badge></span>
      </div>
      <div className="space-y-3 p-5">
        <div>
          <Link to={`/marketplace/${crop.id}`} className="font-display text-lg font-bold hover:text-leaf-600">{crop.name}</Link>
          <p className="mt-1 flex items-center gap-1 text-sm text-forest-800/60"><MapPin size={14} />{crop.location}</p>
          <p className="flex items-center gap-1 text-sm text-forest-800/60"><ShieldCheck size={14} />{crop.farmer}</p>
        </div>
        <div className="flex justify-between text-sm">
          <span>{crop.qty.toLocaleString('en-IN')} {crop.unit}</span>
          <span className="font-semibold">{inr(crop.price)}/{crop.unit}</span>
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-cream-100 px-3 py-2 text-sm">
          <span className="text-forest-800/60">Top bid · {crop.bids} bids</span>
          <span className="font-bold text-leaf-600">{inr(crop.top)}</span>
        </div>
        <Button variant="leaf" className="w-full" onClick={() => onBid(crop)}><Gavel size={16} />Place Bid</Button>
      </div>
    </div>
  )
}

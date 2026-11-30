import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, CalendarDays, Package, ShieldCheck, Phone } from 'lucide-react'
import { Card, Badge, Button } from '../components/UI.jsx'
import { BidList, BidForm } from '../components/BidPanel.jsx'
import { crops, makeBids, inr } from '../data/mock.js'

export default function ProductDetails() {
  const { id } = useParams()
  const crop = crops.find((c) => c.id === Number(id)) || crops[0]
  const [bids, setBids] = useState(() => makeBids(crop))
  const facts = [
    [Package, 'Quantity', `${crop.qty.toLocaleString('en-IN')} ${crop.unit}`],
    [ShieldCheck, 'Quality', crop.quality],
    [CalendarDays, 'Harvest date', crop.harvest],
    [MapPin, 'Location', crop.location],
  ]
  return (
    <div className="space-y-6">
      <Link to="/marketplace" className="flex items-center gap-1 text-sm font-semibold text-leaf-600"><ArrowLeft size={16} />Back to marketplace</Link>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <div className={`grid h-64 place-items-center rounded-3xl bg-gradient-to-br ${crop.tone}`}><span className="text-9xl">{crop.emoji}</span></div>
          <Card>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-display text-3xl font-bold">{crop.name}</h1>
                <p className="text-forest-800/60">Expected price {inr(crop.price)} per {crop.unit}</p>
              </div>
              <Badge tone="gold">{crop.quality}</Badge>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {facts.map(([Icon, l, v]) => (
                <div key={l} className="flex items-center gap-3 rounded-2xl bg-cream-100 p-3">
                  <Icon size={18} className="text-leaf-500" />
                  <div><p className="text-xs text-forest-800/60">{l}</p><p className="font-semibold">{v}</p></div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-forest-900 font-bold text-gold-400">{crop.farmer.split(' ').map((w) => w[0]).join('')}</div>
            <div className="flex-1">
              <p className="font-semibold">{crop.farmer}</p>
              <p className="text-sm text-forest-800/60">Verified farmer · {crop.location}</p>
            </div>
            <Button variant="ghost"><Phone size={16} />Contact</Button>
          </Card>
        </div>
        <Card className="space-y-4 lg:col-span-2">
          <h2 className="font-display text-xl font-bold">Bids ({bids.length})</h2>
          <BidForm crop={crop} bids={bids} onBid={(b) => setBids([...bids, b])} />
          <BidList bids={bids} />
        </Card>
      </div>
    </div>
  )
}

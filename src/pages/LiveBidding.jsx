import { useState, useEffect } from 'react'
import { Timer, Trophy, CheckCircle2 } from 'lucide-react'
import { Card, Button } from '../components/UI.jsx'
import { BidList, BidForm } from '../components/BidPanel.jsx'
import { crops, makeBids, inr } from '../data/mock.js'

const fmt = (s) => [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0')).join(':')
const TOTAL = 3 * 3600

export default function LiveBidding() {
  const [crop, setCrop] = useState(crops[0])
  const [bids, setBids] = useState(() => makeBids(crops[0]))
  const [left, setLeft] = useState(2 * 3600 + 14 * 60)
  const [accepted, setAccepted] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000)
    return () => clearInterval(t)
  }, [])

  const choose = (c) => { setCrop(c); setBids(makeBids(c)); setAccepted(false) }
  const sorted = [...bids].sort((a, b) => b.amount - a.amount)
  const best = sorted[0]
  const max = best.amount

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Live Bidding</h1>
        <p className="text-forest-800/60">Compare offers in real time and accept the best one.</p>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {crops.map((c) => (
          <button key={c.id} onClick={() => choose(c)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${crop.id === c.id ? 'bg-forest-900 text-cream-50' : 'border border-cream-200 bg-white'}`}>
            {c.emoji} {c.name}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-forest-950 text-cream-100">
          <p className="flex items-center gap-2 text-sm text-cream-100/60"><Timer size={16} />Time remaining</p>
          <p className="mt-2 font-display text-4xl font-bold text-gold-400">{fmt(left)}</p>
          <div className="mt-4 h-2 rounded-full bg-white/10"><div className="h-2 rounded-full bg-leaf-400 transition-all" style={{ width: `${(left / TOTAL) * 100}%` }} /></div>
        </Card>
        <Card>
          <p className="flex items-center gap-2 text-sm text-forest-800/60"><Trophy size={16} className="text-gold-500" />Highest bid</p>
          <p className="mt-2 font-display text-4xl font-bold text-leaf-600">{inr(max)}</p>
          <p className="text-sm text-forest-800/60">per {crop.unit} · expected {inr(crop.price)}</p>
        </Card>
        <Card>
          <p className="text-sm text-forest-800/60">Leading buyer</p>
          <p className="mt-2 font-display text-xl font-bold">{best.name}</p>
          <p className="text-sm text-forest-800/60">{best.city} · rated {best.rating}</p>
          <Button variant="gold" className="mt-3 w-full" disabled={accepted || left === 0} onClick={() => setAccepted(true)}>
            {accepted ? <><CheckCircle2 size={16} />Offer accepted</> : 'Accept best bid'}
          </Button>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-display text-xl font-bold">Bid comparison</h2>
          <div className="mt-4 space-y-4">
            {sorted.map((b) => (
              <div key={b.id}>
                <div className="mb-1 flex justify-between text-sm"><span className="truncate font-medium">{b.name}</span><span className="font-bold">{inr(b.amount)}</span></div>
                <div className="h-3 rounded-full bg-cream-200"><div className="h-3 rounded-full bg-gradient-to-r from-leaf-500 to-leaf-400" style={{ width: `${(b.amount / max) * 100}%` }} /></div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <h2 className="font-display text-xl font-bold">Bid history</h2>
          <BidForm crop={crop} bids={bids} onBid={(b) => setBids([...bids, b])} />
          <BidList bids={bids} />
        </Card>
      </div>
    </div>
  )
}

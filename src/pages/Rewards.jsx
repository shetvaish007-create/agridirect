import { useState } from 'react'
import { Gift, Award } from 'lucide-react'
import { Card, Button } from '../components/UI.jsx'
import { rewardHistory, storeProducts } from '../data/mock.js'

export default function Rewards() {
  const [points, setPoints] = useState(2450)
  const [redeemed, setRedeemed] = useState([])
  const items = storeProducts.filter((p) => p.points <= 800)

  const redeem = (p) => {
    if (points < p.points || redeemed.includes(p.id)) return
    setPoints(points - p.points)
    setRedeemed([...redeemed, p.id])
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Rewards</h1>
      <div className="rounded-3xl bg-forest-950 p-8 text-cream-100">
        <p className="flex items-center gap-2 text-sm text-cream-100/60"><Award size={16} className="text-gold-400" />Your balance</p>
        <p className="mt-2 font-display text-5xl font-bold text-gold-400">{points.toLocaleString('en-IN')}</p>
        <p className="mt-1 text-sm text-cream-100/60">Earn 1 point for every ₹100 you sell.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <h2 className="font-display text-xl font-bold">Reward history</h2>
          <div className="mt-4 divide-y divide-cream-200">
            {rewardHistory.map((r) => (
              <div key={r.id} className="flex items-center justify-between gap-3 py-3">
                <div><p className="text-sm font-medium">{r.text}</p><p className="text-xs text-forest-800/50">{r.date}</p></div>
                <p className={`font-bold ${r.points > 0 ? 'text-leaf-600' : 'text-red-500'}`}>{r.points > 0 ? '+' : ''}{r.points}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
          {items.map((p) => (
            <Card key={p.id} className="flex flex-col">
              <span className="text-4xl">{p.emoji}</span>
              <p className="mt-3 flex-1 font-semibold">{p.name}</p>
              <p className="mt-2 flex items-center gap-1 text-sm font-bold text-gold-600"><Gift size={14} />{p.points} points</p>
              <Button variant={redeemed.includes(p.id) ? 'ghost' : 'gold'} className="mt-3" disabled={!redeemed.includes(p.id) && points < p.points} onClick={() => redeem(p)}>
                {redeemed.includes(p.id) ? 'Redeemed ✓' : points < p.points ? 'Not enough points' : 'Redeem'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

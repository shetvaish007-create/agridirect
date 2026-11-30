import { useState } from 'react'
import { Gavel, Star, CheckCircle2 } from 'lucide-react'
import { Button } from './UI.jsx'
import { inr } from '../data/mock.js'

export function BidList({ bids }) {
  const sorted = [...bids].sort((a, b) => b.amount - a.amount)
  return (
    <div className="divide-y divide-cream-200">
      {sorted.map((b, i) => (
        <div key={b.id} className="flex items-center gap-3 py-3">
          <span className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold ${i === 0 ? 'bg-gold-500 text-forest-950' : 'bg-cream-200'}`}>{i + 1}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{b.name}</p>
            <p className="flex items-center gap-1 text-xs text-forest-800/60">{b.city} · <Star size={11} className="text-gold-500" />{b.rating} · {b.time}</p>
          </div>
          <p className={`font-bold ${i === 0 ? 'text-leaf-600' : ''}`}>{inr(b.amount)}</p>
        </div>
      ))}
    </div>
  )
}

export function BidForm({ crop, bids, onBid }) {
  const top = Math.max(...bids.map((b) => b.amount))
  const [amount, setAmount] = useState(top + 1)
  const [ok, setOk] = useState(false)
  const valid = Number(amount) > top
  const submit = () => {
    onBid({
      id: Date.now(), name: 'You (Buyer)', city: 'Shivamogga', rating: 4.7, amount: Number(amount), time: 'just now',
    })
    setAmount(Number(amount) + 1)
    setOk(true)
    setTimeout(() => setOk(false), 2000)
  }
  return (
    <div className="rounded-2xl bg-cream-100 p-4">
      <p className="text-sm text-forest-800/60">Your bid per {crop.unit} (minimum {inr(top + 1)})</p>
      <div className="mt-2 flex gap-2">
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
          className="min-w-0 flex-1 rounded-full border border-cream-200 bg-white px-4 py-2.5 font-bold outline-none focus:ring-2 focus:ring-leaf-500" />
        <Button variant="leaf" disabled={!valid} onClick={submit}><Gavel size={16} />Bid</Button>
      </div>
      {!valid && <p className="mt-2 text-xs text-red-500">Bid must be higher than {inr(top)}.</p>}
      {ok && <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-leaf-600"><CheckCircle2 size={14} />Bid placed successfully</p>}
    </div>
  )
}

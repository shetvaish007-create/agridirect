import { useState } from 'react'
import { ShoppingCart, Gift } from 'lucide-react'
import { Card, Badge, Button } from '../components/UI.jsx'
import { storeProducts, inr } from '../data/mock.js'

const cats = ['All', 'Seeds', 'Fertilizers', 'Tools', 'Equipment']

export default function Store() {
  const [cat, setCat] = useState('All')
  const [cart, setCart] = useState([])
  const [points, setPoints] = useState(2450)
  const [redeemed, setRedeemed] = useState([])
  const list = storeProducts.filter((p) => cat === 'All' || p.category === cat)

  const redeem = (p) => {
    if (points < p.points) return
    setPoints(points - p.points)
    setRedeemed([...redeemed, p.id])
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">Equipment Store</h1>
          <p className="text-forest-800/60">Seeds, fertilizers, tools and equipment at farmer prices.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-gold-500/15 px-4 py-2 text-sm font-bold text-gold-600">{points} pts</span>
          <span className="flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2 text-sm font-semibold text-cream-50"><ShoppingCart size={16} />{cart.length}</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${cat === c ? 'bg-forest-900 text-cream-50' : 'border border-cream-200 bg-white'}`}>{c}</button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {list.map((p) => {
          const off = Math.round(((p.mrp - p.price) / p.mrp) * 100)
          const inCart = cart.includes(p.id)
          const done = redeemed.includes(p.id)
          return (
            <Card key={p.id} className="flex flex-col">
              <div className="relative grid h-28 place-items-center rounded-2xl bg-cream-100 text-6xl">
                {p.emoji}
                <span className="absolute left-2 top-2"><Badge tone="gold">{off}% off</Badge></span>
              </div>
              <p className="mt-3 text-xs text-forest-800/50">{p.category}</p>
              <p className="flex-1 font-semibold">{p.name}</p>
              <p className="mt-2"><span className="font-display text-xl font-bold">{inr(p.price)}</span> <span className="text-sm text-forest-800/40 line-through">{inr(p.mrp)}</span></p>
              <Button variant={inCart ? 'ghost' : 'leaf'} className="mt-3" onClick={() => setCart(inCart ? cart.filter((i) => i !== p.id) : [...cart, p.id])}>
                {inCart ? 'Remove from cart' : 'Add to cart'}
              </Button>
              <Button variant="gold" className="mt-2" disabled={done || points < p.points} onClick={() => redeem(p)}>
                <Gift size={14} />{done ? 'Redeemed ✓' : `Redeem · ${p.points} pts`}
              </Button>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

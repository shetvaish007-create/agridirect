import { useState } from 'react'
import { Search, X, CheckCircle2 } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { Button } from '../components/UI.jsx'
import { crops, inr } from '../data/mock.js'

const filters = ['All', 'Tomato', 'Onion', 'Rice', 'Wheat', 'Cotton', 'Chilli']

export default function Marketplace() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const [amount, setAmount] = useState('')
  const [done, setDone] = useState(false)

  const list = crops.filter(
    (c) =>
      (filter === 'All' || c.name.includes(filter)) &&
      (c.name + c.location + c.farmer).toLowerCase().includes(query.toLowerCase())
  )

  const open = (c) => { setActive(c); setAmount(c.top + 1); setDone(false) }
  const close = () => setActive(null)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Marketplace</h1>
        <p className="text-forest-800/60">Fresh produce direct from farms across India.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-800/40" size={18} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search crop, farmer or location"
          className="w-full rounded-full border border-cream-200 bg-white py-3 pl-11 pr-4 shadow-soft outline-none focus:ring-2 focus:ring-leaf-500"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === f ? 'bg-forest-900 text-cream-50' : 'border border-cream-200 bg-white text-forest-900'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {list.length === 0 && <p className="py-10 text-center text-forest-800/60">No crops match your search.</p>}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((c) => <ProductCard key={c.id} crop={c} onBid={open} />)}
      </div>

      {active && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={close}>
          <div className="w-full max-w-sm rounded-3xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between">
              <h3 className="font-display text-xl font-bold">{active.emoji} {active.name}</h3>
              <button onClick={close}><X size={20} /></button>
            </div>
            {done ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto text-leaf-500" size={40} />
                <p className="mt-3 font-semibold">Bid of {inr(Number(amount))} placed!</p>
                <Button className="mt-5" onClick={close}>Done</Button>
              </div>
            ) : (
              <>
                <p className="mt-2 text-sm text-forest-800/60">Current top bid {inr(active.top)} per {active.unit}</p>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-4 w-full rounded-2xl border border-cream-200 px-4 py-3 text-lg font-bold outline-none focus:ring-2 focus:ring-leaf-500"
                />
                <Button variant="leaf" className="mt-4 w-full" disabled={Number(amount) <= active.top} onClick={() => setDone(true)}>
                  Confirm bid
                </Button>
                {Number(amount) <= active.top && <p className="mt-2 text-xs text-red-500">Your bid must beat the current top bid.</p>}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

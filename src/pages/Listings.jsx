import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { Card, Button, Badge } from '../components/UI.jsx'
import { crops, inr } from '../data/mock.js'

export default function Listings() {
  const [items, setItems] = useState(crops.slice(0, 4))
  const [form, setForm] = useState({ crop: 0, qty: '', price: '' })
  const add = () => {
    if (!form.qty || !form.price) return
    const c = crops[form.crop]
    setItems([{ ...c, id: Date.now(), qty: Number(form.qty), price: Number(form.price), top: Number(form.price), bids: 0 }, ...items])
    setForm({ crop: 0, qty: '', price: '' })
  }
  const field = 'rounded-full border border-cream-200 bg-white px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-leaf-500'
  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">My Listings</h1>
      <Card>
        <h2 className="font-display text-xl font-bold">Add new listing</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <select className={field} value={form.crop} onChange={(e) => setForm({ ...form, crop: Number(e.target.value) })}>
            {crops.map((c, i) => <option key={c.id} value={i}>{c.emoji} {c.name}</option>)}
          </select>
          <input className={field} type="number" placeholder="Quantity" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} />
          <input className={field} type="number" placeholder="Expected price (₹)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <Button variant="leaf" onClick={add}><Plus size={16} />Publish</Button>
        </div>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((c) => (
          <Card key={c.id} className="flex items-center gap-4">
            <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-3xl ${c.tone}`}>{c.emoji}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{c.name}</p>
              <p className="text-xs text-forest-800/60">{c.qty.toLocaleString('en-IN')} {c.unit} · ask {inr(c.price)}</p>
              <div className="mt-1 flex gap-2"><Badge>{c.bids} bids</Badge><Badge tone="gold">Top {inr(c.top)}</Badge></div>
            </div>
            <button onClick={() => setItems(items.filter((i) => i.id !== c.id))} className="text-forest-800/40 hover:text-red-500"><Trash2 size={18} /></button>
          </Card>
        ))}
      </div>
    </div>
  )
}

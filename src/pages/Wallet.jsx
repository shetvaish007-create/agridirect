import { useState } from 'react'
import { Wallet as WalletIcon, Plus, ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { Card, Button, Badge } from '../components/UI.jsx'
import { walletTxns, inr } from '../data/mock.js'

const methods = ['UPI', 'Net Banking', 'Debit Card']
const presets = [5000, 10000, 25000, 50000]

export default function Wallet() {
  const [balance, setBalance] = useState(284500)
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('UPI')
  const [txns, setTxns] = useState(walletTxns)

  const add = () => {
    const n = Number(amount)
    if (n <= 0) return
    const id = 'WL-' + (9013 + txns.length)
    setTxns([{ id, text: `Added via ${method}`, amount: n, status: 'Processing', date: 'Today' }, ...txns])
    setAmount('')
    setTimeout(() => {
      setBalance((b) => b + n)
      setTxns((t) => t.map((x) => (x.id === id ? { ...x, status: 'Completed' } : x)))
    }, 1500)
  }

  const tone = { Completed: 'green', Pending: 'gold', Processing: 'gold' }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-3xl font-bold">Buyer Wallet</h1>
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-3xl bg-gradient-to-br from-forest-900 to-leaf-600 p-7 text-white shadow-soft">
            <p className="flex items-center gap-2 text-sm text-white/70"><WalletIcon size={16} />Available balance</p>
            <p className="mt-2 font-display text-4xl font-bold">{inr(balance)}</p>
            <p className="mt-6 text-xs text-white/60">Held for active bids: {inr(26000)}</p>
          </div>
          <Card className="space-y-4">
            <h2 className="font-display text-xl font-bold">Add funds</h2>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button key={p} onClick={() => setAmount(p)} className="rounded-full border border-cream-200 px-3 py-1.5 text-sm font-semibold hover:bg-cream-100">{inr(p)}</button>
              ))}
            </div>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount (₹)"
              className="w-full rounded-full border border-cream-200 px-5 py-3 outline-none focus:ring-2 focus:ring-leaf-500" />
            <div className="flex gap-2">
              {methods.map((m) => (
                <button key={m} onClick={() => setMethod(m)}
                  className={`flex-1 rounded-full px-2 py-2 text-xs font-semibold ${method === m ? 'bg-forest-900 text-cream-50' : 'border border-cream-200'}`}>{m}</button>
              ))}
            </div>
            <Button variant="leaf" className="w-full" disabled={Number(amount) <= 0} onClick={add}><Plus size={16} />Add funds</Button>
          </Card>
        </div>

        <Card className="lg:col-span-3">
          <h2 className="font-display text-xl font-bold">Transactions</h2>
          <div className="mt-4 divide-y divide-cream-200">
            {txns.map((t) => (
              <div key={t.id} className="flex items-center gap-3 py-3">
                <span className={`grid h-10 w-10 place-items-center rounded-full ${t.amount > 0 ? 'bg-leaf-500/10 text-leaf-600' : 'bg-red-100 text-red-500'}`}>
                  {t.amount > 0 ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{t.text}</p>
                  <p className="text-xs text-forest-800/50">{t.id} · {t.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">{t.amount > 0 ? '+' : '-'}{inr(Math.abs(t.amount))}</p>
                  <Badge tone={tone[t.status]}>{t.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

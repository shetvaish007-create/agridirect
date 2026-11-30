import { Sprout, BadgeIndianRupee, Gavel, Gift, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, StatCard, Badge } from '../components/UI.jsx'
import { crops, transactions, insights, inr } from '../data/mock.js'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Namaste, Ramesh 🙏</h1>
        <p className="text-forest-800/60">Tomato prices in Kolar are up 8% today. A good time to accept bids.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Sprout} label="Active listings" value="6" />
        <StatCard icon={BadgeIndianRupee} label="Total sales" value={inr(428500)} change={12.4} />
        <StatCard icon={Gavel} label="Current bids" value="51" change={6.1} />
        <StatCard icon={Gift} label="Reward points" value="2,450" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <h2 className="font-display text-xl font-bold">Active listings</h2>
          <div className="mt-4 divide-y divide-cream-200">
            {crops.slice(0, 4).map((c) => (
              <div key={c.id} className="flex items-center gap-4 py-3">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-2xl ${c.tone}`}>{c.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{c.name}</p>
                  <p className="text-xs text-forest-800/60">{c.qty.toLocaleString('en-IN')} {c.unit} · {c.bids} bids</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-forest-800/60">Top bid</p>
                  <p className="font-bold text-leaf-600">{inr(c.top)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-display text-xl font-bold">Market insights</h2>
          <div className="mt-4 space-y-3">
            {insights.map((i) => (
              <div key={i.crop} className="flex items-center justify-between rounded-2xl bg-cream-100 p-3">
                <div><p className="font-semibold">{i.crop}</p><p className="text-xs text-forest-800/60">{i.market}</p></div>
                <div className="text-right">
                  <p className="font-bold">{inr(i.price)}</p>
                  <p className={`flex items-center justify-end gap-1 text-xs font-semibold ${i.change >= 0 ? 'text-leaf-600' : 'text-red-500'}`}>
                    {i.change >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{Math.abs(i.change)}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="font-display text-xl font-bold">Recent transactions</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="text-xs uppercase text-forest-800/50">
              <tr><th className="pb-2">ID</th><th>Item</th><th>Buyer</th><th>Amount</th><th>Status</th></tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-t border-cream-200">
                  <td className="py-3 font-medium">{t.id}</td><td>{t.item}</td><td>{t.buyer}</td>
                  <td className="font-semibold">{inr(t.amount)}</td>
                  <td><Badge tone={t.status === 'Paid' ? 'green' : 'gold'}>{t.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

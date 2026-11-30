import { useState } from 'react'
import { TrendingUp, Lightbulb } from 'lucide-react'
import { Card } from '../components/UI.jsx'
import LineChart from '../components/LineChart.jsx'
import { priceTrend, marketCompare, recommendations, inr } from '../data/mock.js'

const crops = ['Tomato', 'Onion', 'Cotton']

export default function Intelligence() {
  const [crop, setCrop] = useState('Tomato')
  const data = priceTrend[crop]
  const change = (((data[data.length - 1] - data[0]) / data[0]) * 100).toFixed(1)
  const markets = marketCompare[crop]
  const best = Math.max(...markets.map((m) => m.price))
  const unit = crop === 'Cotton' ? 'quintal' : 'kg'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">Market Intelligence</h1>
        <p className="text-forest-800/60">Live mandi prices, trends and where to sell.</p>
      </div>
      <div className="flex gap-2">
        {crops.map((c) => (
          <button key={c} onClick={() => setCrop(c)}
            className={`rounded-full px-5 py-2 text-sm font-semibold ${crop === c ? 'bg-forest-900 text-cream-50' : 'border border-cream-200 bg-white'}`}>{c}</button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-display text-xl font-bold">7-day price trend</h2>
              <p className="text-sm text-forest-800/60">Average price per {unit}</p>
            </div>
            <div className="text-right">
              <p className="font-display text-2xl font-bold">{inr(data[data.length - 1])}</p>
              <p className={`flex items-center justify-end gap-1 text-xs font-semibold ${change >= 0 ? 'text-leaf-600' : 'text-red-500'}`}><TrendingUp size={12} />{change}% this week</p>
            </div>
          </div>
          <LineChart labels={priceTrend.labels} series={[{ name: crop, color: '#3a9d5d', data }]} />
        </Card>

        <Card>
          <h2 className="font-display text-xl font-bold">Market comparison</h2>
          <div className="mt-4 space-y-4">
            {markets.map((m) => (
              <div key={m.market}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{m.market}</span>
                  <span className={`font-bold ${m.price === best ? 'text-leaf-600' : ''}`}>{inr(m.price)}</span>
                </div>
                <div className="mt-1 h-2.5 rounded-full bg-cream-200">
                  <div className={`h-2.5 rounded-full ${m.price === best ? 'bg-gold-500' : 'bg-leaf-400'}`} style={{ width: `${(m.price / best) * 100}%` }} />
                </div>
                <p className="mt-1 text-xs text-forest-800/50">{m.km} km away</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {recommendations.map((r) => (
          <Card key={r.title} className="space-y-2">
            <Lightbulb className={r.tone === 'gold' ? 'text-gold-500' : 'text-leaf-500'} />
            <h3 className="font-bold">{r.title}</h3>
            <p className="text-sm text-forest-800/70">{r.text}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

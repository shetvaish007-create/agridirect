import { Link } from 'react-router-dom'
import { Leaf, ArrowRight, Sprout, Gavel, BadgeIndianRupee, Bot, LineChart, Gift } from 'lucide-react'
import { Button } from '../components/UI.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { crops } from '../data/mock.js'

const steps = [
  { icon: Sprout, title: 'List your harvest', text: 'Add crop, quantity and quality in under a minute.' },
  { icon: Gavel, title: 'Buyers bid live', text: 'Verified buyers compete openly. Every bid is visible.' },
  { icon: BadgeIndianRupee, title: 'Accept the best offer', text: 'Compare bids and get paid directly into your account.' },
]
const features = [
  { icon: Bot, title: 'AI crop assistant', text: 'Ask questions in Kannada, Hindi, Telugu and more.' },
  { icon: LineChart, title: 'Market intelligence', text: 'Live mandi prices and the best market to sell in.' },
  { icon: Gift, title: 'Farmer rewards', text: 'Earn points on every sale and redeem seeds and tools.' },
]

export default function Landing() {
  return (
    <div>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <span className="flex items-center gap-2 font-display text-xl font-bold">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-forest-900 text-leaf-400"><Leaf size={20} /></span>
          Agri<span className="text-gold-500">Direct</span>
        </span>
        <Link to="/dashboard"><Button variant="ghost">Sign in</Button></Link>
      </nav>

      <section className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest-950 px-6 py-16 text-cream-100 md:px-14 md:py-24">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-leaf-500/20 blur-3xl" />
          <span className="rounded-full border border-gold-500/40 px-4 py-1 text-xs font-semibold text-gold-400">Transparent live bidding for farmers</span>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Sell your harvest at the <span className="text-gold-400">price it deserves</span>
          </h1>
          <p className="mt-5 max-w-xl text-cream-100/70">
            AgriDirect connects farmers directly with buyers. No middlemen, no hidden cuts. Just open bids, fair prices and instant payment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/dashboard"><Button variant="gold">Start selling <ArrowRight size={16} /></Button></Link>
            <Link to="/marketplace"><Button variant="ghost">Browse marketplace</Button></Link>
          </div>
          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 text-center">
            {[['12,400+', 'Farmers'], ['₹48 Cr', 'Crops sold'], ['+18%', 'Avg. earnings']].map(([v, l]) => (
              <div key={l}><p className="font-display text-2xl font-bold text-gold-400">{v}</p><p className="text-xs text-cream-100/60">{l}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="font-display text-3xl font-bold">How it works</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="rounded-3xl bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-900 text-gold-400"><Icon /></span>
                <span className="font-display text-4xl text-cream-200">0{i + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
              <p className="mt-2 text-sm text-forest-800/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream-200/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-3xl font-bold">Built for the field</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl border border-cream-200 bg-cream-50 p-6">
                <Icon className="text-leaf-500" />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-forest-800/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl font-bold">Live on the marketplace</h2>
          <Link to="/marketplace" className="text-sm font-semibold text-leaf-600">View all →</Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {crops.slice(0, 3).map((c) => <ProductCard key={c.id} crop={c} onBid={() => {}} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="rounded-[2.5rem] bg-gradient-to-br from-leaf-500 to-forest-900 p-10 text-center text-white md:p-16">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Ready for a fairer harvest season?</h2>
          <div className="mt-8 flex justify-center gap-3">
            <Link to="/dashboard"><Button variant="gold">I am a farmer</Button></Link>
            <Link to="/marketplace"><Button variant="ghost">I am a buyer</Button></Link>
          </div>
        </div>
      </section>
    </div>
  )
}

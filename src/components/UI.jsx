import { TrendingUp, TrendingDown } from 'lucide-react'

export function Card({ className = '', children }) {
  return <div className={`rounded-3xl bg-white p-5 shadow-soft border border-cream-200 ${className}`}>{children}</div>
}

export function Button({ variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-forest-900 text-cream-50 hover:bg-forest-800',
    leaf: 'bg-leaf-500 text-white hover:bg-leaf-600',
    gold: 'bg-gold-500 text-forest-950 hover:bg-gold-400',
    ghost: 'bg-white text-forest-900 border border-cream-200 hover:bg-cream-100',
  }
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95 disabled:opacity-50 ${styles[variant]} ${className}`}
      {...props}
    />
  )
}

export function Badge({ children, tone = 'green' }) {
  const t = { green: 'bg-leaf-500/10 text-leaf-600', gold: 'bg-gold-500/15 text-gold-600', red: 'bg-red-100 text-red-600' }
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${t[tone]}`}>{children}</span>
}

export function StatCard({ icon: Icon, label, value, change }) {
  const up = change >= 0
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-900 text-gold-400"><Icon size={20} /></div>
        {change !== undefined && (
          <span className={`flex items-center gap-1 text-xs font-semibold ${up ? 'text-leaf-600' : 'text-red-500'}`}>
            {up ? <TrendingUp size={14} /> : <TrendingDown size={14} />}{Math.abs(change)}%
          </span>
        )}
      </div>
      <p className="mt-4 text-sm text-forest-800/60">{label}</p>
      <p className="font-display text-2xl font-bold">{value}</p>
    </Card>
  )
}

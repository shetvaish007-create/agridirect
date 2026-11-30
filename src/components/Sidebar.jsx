import { NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Store, Sprout, Gavel, Bot, LineChart, Gift, ShoppingBag, Wallet, User, Leaf } from 'lucide-react'

export const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/marketplace', label: 'Marketplace', icon: Store },
  { to: '/listings', label: 'My Listings', icon: Sprout },
  { to: '/bidding', label: 'Live Bidding', icon: Gavel },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/intelligence', label: 'Market Intelligence', icon: LineChart },
  { to: '/rewards', label: 'Rewards', icon: Gift },
  { to: '/store', label: 'Equipment Store', icon: ShoppingBag },
  { to: '/wallet', label: 'Wallet', icon: Wallet },
  { to: '/profile', label: 'Profile', icon: User },
]

export default function Sidebar({ onNavigate }) {
  return (
    <aside className="flex h-full w-72 flex-col bg-forest-950 p-5 text-cream-100">
      <Link to="/" className="mb-8 flex items-center gap-2 px-2">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-leaf-500"><Leaf size={20} /></span>
        <span className="font-display text-xl font-bold">Agri<span className="text-gold-400">Direct</span></span>
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-leaf-500 text-white shadow-soft' : 'text-cream-100/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-4 rounded-2xl bg-white/10 p-4">
        <p className="text-xs text-cream-100/60">Reward points</p>
        <p className="font-display text-2xl font-bold text-gold-400">2,450</p>
      </div>
    </aside>
  )
}

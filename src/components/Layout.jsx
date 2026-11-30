import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu, X, Bell } from 'lucide-react'
import Sidebar from './Sidebar.jsx'

export default function Layout() {
  const [open, setOpen] = useState(false)
  return (
    <div className="min-h-screen lg:flex">
      <div className="sticky top-0 hidden h-screen lg:block"><Sidebar /></div>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72"><Sidebar onNavigate={() => setOpen(false)} /></div>
        </div>
      )}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between bg-cream-100/90 px-4 py-3 backdrop-blur lg:px-8">
          <button className="rounded-full bg-white p-2 shadow-soft lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <p className="hidden text-sm text-forest-800/60 lg:block">Monday, 30 November 2026</p>
          <div className="flex items-center gap-3">
            <button className="rounded-full bg-white p-2 shadow-soft"><Bell size={18} /></button>
            <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-500 font-bold text-forest-950">RG</div>
          </div>
        </header>
        <main className="p-4 lg:p-8"><Outlet /></main>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { MapPin, Phone, ShieldCheck, Pencil, Check } from 'lucide-react'
import { Card, Button, Badge } from '../components/UI.jsx'

const rows = [['Full name', 'name'], ['Phone', 'phone'], ['Village', 'village'], ['State', 'state'], ['Land holding', 'land'], ['Main crops', 'crops']]

export default function Profile() {
  const [edit, setEdit] = useState(false)
  const [p, setP] = useState({
    name: 'Ramesh Gowda', phone: '+91 98450 12345', village: 'Bangarapet, Kolar', state: 'Karnataka', land: '6.5 acres', crops: 'Tomato, Ragi, Chilli',
  })

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <h1 className="font-display text-3xl font-bold">Profile</h1>
      <Card className="flex flex-wrap items-center gap-5">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-gold-500 font-display text-3xl font-bold text-forest-950">
          {p.name.split(' ').map((w) => w[0]).join('')}
        </div>
        <div className="flex-1">
          <h2 className="font-display text-2xl font-bold">{p.name}</h2>
          <p className="flex items-center gap-1 text-sm text-forest-800/60"><MapPin size={14} />{p.village}, {p.state}</p>
          <p className="flex items-center gap-1 text-sm text-forest-800/60"><Phone size={14} />{p.phone}</p>
          <div className="mt-2 flex gap-2"><Badge><ShieldCheck size={12} className="mr-1 inline" />Verified farmer</Badge><Badge tone="gold">Gold member</Badge></div>
        </div>
        <Button variant={edit ? 'leaf' : 'ghost'} onClick={() => setEdit(!edit)}>
          {edit ? <><Check size={16} />Save</> : <><Pencil size={16} />Edit</>}
        </Button>
      </Card>
      <Card>
        <h2 className="font-display text-xl font-bold">Farm details</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {rows.map(([label, key]) => (
            <div key={key}>
              <p className="text-xs text-forest-800/50">{label}</p>
              {edit ? (
                <input value={p[key]} onChange={(e) => setP({ ...p, [key]: e.target.value })}
                  className="mt-1 w-full rounded-full border border-cream-200 px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-leaf-500" />
              ) : (
                <p className="font-semibold">{p[key]}</p>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

import { Hammer } from 'lucide-react'
import { Card } from '../components/UI.jsx'

export default function ComingNext({ title }) {
  return (
    <Card className="mx-auto mt-10 max-w-lg text-center">
      <Hammer className="mx-auto text-gold-500" size={32} />
      <h1 className="mt-3 font-display text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-forest-800/60">This page does not exist. Use the sidebar to continue.</p>
    </Card>
  )
}

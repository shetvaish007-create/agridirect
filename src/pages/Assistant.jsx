import { useState, useRef, useEffect } from 'react'
import { Mic, Send, Bot, Globe } from 'lucide-react'
import { Card } from '../components/UI.jsx'
import { suggestions, replyFor } from '../data/mock.js'

const langs = { English: 'Ask about crops, prices or weather…', 'हिन्दी': 'फसल, भाव या मौसम के बारे में पूछें…', 'ಕನ್ನಡ': 'ಬೆಳೆ, ಬೆಲೆ ಅಥವಾ ಹವಾಮಾನದ ಬಗ್ಗೆ ಕೇಳಿ…', 'తెలుగు': 'పంటలు, ధరలు లేదా వాతావరణం గురించి అడగండి…' }

export default function Assistant() {
  const [lang, setLang] = useState('English')
  const [input, setInput] = useState('')
  const [listening, setListening] = useState(false)
  const [typing, setTyping] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: 'Namaste! I am your AgriDirect assistant. Ask me about prices, crop care or which bid to accept.' }])
  const end = useRef(null)
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs, typing])

  const send = (text) => {
    const q = (text ?? input).trim()
    if (!q) return
    setMsgs((m) => [...m, { from: 'user', text: q }])
    setInput('')
    setTyping(true)
    setTimeout(() => { setMsgs((m) => [...m, { from: 'bot', text: replyFor(q) }]); setTyping(false) }, 1000)
  }
  const mic = () => {
    if (listening) return
    setListening(true)
    setTimeout(() => { setListening(false); setInput(suggestions[0]) }, 2200)
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-7rem)] max-w-3xl flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold">AI Assistant</h1>
        <label className="flex items-center gap-2 rounded-full border border-cream-200 bg-white px-3 py-2 text-sm">
          <Globe size={16} className="text-leaf-500" />
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-transparent outline-none">
            {Object.keys(langs).map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
      </div>
      <Card className="flex-1 space-y-3 overflow-y-auto">
        {msgs.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.from === 'user' ? 'justify-end' : ''}`}>
            {m.from === 'bot' && <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest-900 text-gold-400"><Bot size={16} /></span>}
            <p className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm ${m.from === 'user' ? 'rounded-br-md bg-leaf-500 text-white' : 'rounded-bl-md bg-cream-100'}`}>{m.text}</p>
          </div>
        ))}
        {typing && <p className="text-sm text-forest-800/50">Assistant is typing…</p>}
        <div ref={end} />
      </Card>
      <div className="flex gap-2 overflow-x-auto">
        {suggestions.map((s) => (
          <button key={s} onClick={() => send(s)} className="whitespace-nowrap rounded-full border border-cream-200 bg-white px-4 py-2 text-xs font-semibold hover:bg-cream-100">{s}</button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <button onClick={mic} className={`grid h-12 w-12 place-items-center rounded-full ${listening ? 'animate-pulse bg-red-500 text-white' : 'bg-white text-forest-900 shadow-soft'}`}><Mic size={20} /></button>
        <input value={listening ? 'Listening…' : input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder={langs[lang]} className="min-w-0 flex-1 rounded-full border border-cream-200 bg-white px-5 py-3 outline-none focus:ring-2 focus:ring-leaf-500" />
        <button onClick={() => send()} className="grid h-12 w-12 place-items-center rounded-full bg-forest-900 text-gold-400"><Send size={18} /></button>
      </div>
    </div>
  )
}

export default function LineChart({ labels, series }) {
  const W = 600, H = 220, P = 30
  const all = series.flatMap((s) => s.data)
  const min = Math.min(...all), max = Math.max(...all)
  const span = max - min || 1
  const x = (i) => P + (i * (W - 2 * P)) / (labels.length - 1)
  const y = (v) => H - P - ((v - min) / span) * (H - 2 * P)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {[0, 0.5, 1].map((t) => (
        <line key={t} x1={P} x2={W - P} y1={H - P - t * (H - 2 * P)} y2={H - P - t * (H - 2 * P)} stroke="#f1ead8" strokeWidth="1" />
      ))}
      {series.map((s) => (
        <g key={s.name}>
          <polyline fill="none" stroke={s.color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            points={s.data.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
          {s.data.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r="4" fill="#fff" stroke={s.color} strokeWidth="2" />)}
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={l} x={x(i)} y={H - 8} textAnchor="middle" fontSize="12" fill="#1d4a38" opacity="0.6">{l}</text>
      ))}
    </svg>
  )
}

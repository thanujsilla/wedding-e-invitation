import { useMemo } from 'react'

// Mamidi toranam: the string of mango leaves and marigolds hung over every Telugu wedding entrance.
// Sized from the real screen width so it always spans edge to edge. Leaves sway in a travelling wave.
const f = (n) => +n.toFixed(2)
const rng = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647) }
const leaf = (L, w) => `M0 0C${f(w)} ${f(L * 0.2)} ${f(w * 1.08)} ${f(L * 0.62)} 0 ${f(L)}C${f(-w * 1.08)} ${f(L * 0.62)} ${f(-w)} ${f(L * 0.2)} 0 0Z`

function build(W, H) {
  const r = rng(11), top = 8
  const n = Math.max(2, Math.round(W / (H * 1.5))), sw = W / n, sag = H * 0.2
  const L = H * 0.5, strings = [], leaves = [], flowers = [], tassels = []
  for (let s = 0; s < n; s++) {
    const x0 = s * sw
    strings.push(`M${f(x0)} ${top}Q${f(x0 + sw / 2)} ${f(top + 2 * sag)} ${f(x0 + sw)} ${top}`)
    const m = Math.max(9, Math.floor(sw / (L * 0.3)))
    for (let j = 0; j < m; j++) {
      const t = (j + 0.5) / m, x = x0 + t * sw, y = top + 4 * sag * t * (1 - t)
      const len = L * (0.86 + r() * 0.2)
      leaves.push({ x: f(x), y: f(y), a: f((r() - 0.5) * 9), L: len, w: len * 0.17, g: j % 2, d: f(-(x / W) * 3 - r() * 0.5) })
      if (j % 3 === 1) flowers.push({ x: f(x + sw / m / 2), y: f(top + 4 * sag * (t + 0.5 / m) * (1 - t - 0.5 / m)), r: H * 0.052 })
    }
  }
  for (let s = 0; s <= n; s++) tassels.push({ x: f(s * sw), r: H * 0.062, d: f(-s * 0.5) })
  return { strings, leaves, flowers, tassels }
}

const Marigold = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 12 }, (_, k) => <ellipse key={k} cy={-r * 0.62} rx={r * 0.3} ry={r * 0.52} transform={`rotate(${k * 30})`} fill="#ff9a1f" />)}
    {Array.from({ length: 9 }, (_, k) => <ellipse key={k} cy={-r * 0.42} rx={r * 0.26} ry={r * 0.4} transform={`rotate(${k * 40 + 10})`} fill="#ffc43a" />)}
    <circle r={r * 0.26} fill="#c2540a" />
  </g>
)

export default function Toranam({ W, H }) {
  const { strings, leaves, flowers, tassels } = useMemo(() => build(W, H), [W, H])
  return (
    <svg className="toran" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true">
      <defs>
        <linearGradient id="tl0" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#14693f" /><stop offset=".5" stopColor="#3aa35e" /><stop offset="1" stopColor="#0e4d2e" /></linearGradient>
        <linearGradient id="tl1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0f5a37" /><stop offset=".5" stopColor="#2c8c52" /><stop offset="1" stopColor="#0a4027" /></linearGradient>
        <linearGradient id="tgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0c0" /><stop offset=".5" stopColor="#ecc56f" /><stop offset="1" stopColor="#a8761f" /></linearGradient>
      </defs>
      <rect x="0" y="0" width={W} height="7" fill="url(#tgold)" />
      {strings.map((d, i) => <path key={i} d={d} fill="none" stroke="#ecc56f" strokeWidth="1.6" />)}
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.a})`}>
          <g className="sw" style={{ '--d': l.d }}>
            <path d={leaf(l.L, l.w)} fill={`url(#tl${l.g})`} stroke="rgba(255,230,150,.35)" strokeWidth=".6" />
            <path d={`M0 2V${f(l.L * 0.9)}`} stroke="rgba(255,235,160,.5)" strokeWidth=".8" />
          </g>
        </g>
      ))}
      {flowers.map((p, i) => <Marigold key={i} {...p} />)}
      {tassels.map((t, i) => (
        <g key={i} transform={`translate(${t.x} 8)`}>
          <g className="sw big" style={{ '--d': t.d }}>
            <line y1="0" y2={H * 0.2} stroke="#ecc56f" strokeWidth="1.4" />
            <Marigold x={0} y={H * 0.2} r={t.r * 1.5} />
            <line y1={H * 0.2} y2={H * 0.43} stroke="#ecc56f" strokeWidth="1.2" />
            <circle cy={H * 0.3} r={t.r * 0.4} fill="url(#tgold)" />
            <path d={`M${-t.r * 0.55} ${H * 0.43}h${t.r * 1.1}l${t.r * 0.25} ${t.r * 0.9}h${-t.r * 1.6}z`} fill="url(#tgold)" />
            <circle cy={H * 0.43 + t.r * 1.05} r={t.r * 0.2} fill="#fff0c0" />
          </g>
        </g>
      ))}
    </svg>
  )
}

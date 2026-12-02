// The "muggu" (Telugu rangoli): a lotus drawn in glowing rice-flour lines around Lord Ganesha.
// Pure SVG. Every stroke draws itself with CSS (stroke-dashoffset); `--d` is its start time in seconds,
// so the whole choreography is edited right here.
const f = (n) => +n.toFixed(2)
const rad = (d) => (d * Math.PI) / 180
const polar = (r, deg) => [f(r * Math.sin(rad(deg))), f(-r * Math.cos(rad(deg)))]

// one lotus petal pointing "up" (towards -y), from radius r0 to a sharp tip at r1
function petal(r0, r1, w) {
  const L = r1 - r0
  const a = [f(w * 1.55), f(-(r0 + L * 0.1))], b = [f(w * 0.34), f(-(r0 + L * 0.64))]
  return `M0 ${-r0}C${a[0]} ${a[1]} ${b[0]} ${b[1]} 0 ${-r1}C${-b[0]} ${b[1]} ${-a[0]} ${a[1]} 0 ${-r0}Z`
}

const RINGS = [
  // class, petals, r0, r1, half-width, angle offset, first draw time, stagger
  { k: 'r2', n: 8, r0: 118, r1: 200, w: 40, off: 22.5, t0: 1.9, gap: 0.08 },
  { k: 'r1', n: 16, r0: 150, r1: 254, w: 27, off: 0, t0: 2.6, gap: 0.045 },
]

export default function Muggu() {
  const tips = Array.from({ length: 16 }, (_, i) => i * 22.5)
  return (
    <>
    <svg className="muggu" viewBox="-300 -300 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="mg-halo"><stop offset="0" stopColor="#fff4c8" stopOpacity=".95" /><stop offset=".25" stopColor="#ffbf5a" stopOpacity=".5" /><stop offset="1" stopColor="#f2b043" stopOpacity="0" /></radialGradient>
        <radialGradient id="mg-r1" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="258"><stop offset=".55" stopColor="#ffb347" stopOpacity=".14" /><stop offset="1" stopColor="#e03a2f" stopOpacity=".62" /></radialGradient>
        <radialGradient id="mg-r2" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="200"><stop offset=".42" stopColor="#ffd37a" stopOpacity=".2" /><stop offset="1" stopColor="#f2b043" stopOpacity=".66" /></radialGradient>
        <radialGradient id="mg-r3" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="134"><stop offset=".4" stopColor="#fff0c0" stopOpacity=".3" /><stop offset="1" stopColor="#ffc457" stopOpacity=".62" /></radialGradient>
        <linearGradient id="mg-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c0" /><stop offset=".45" stopColor="#ecc56f" /><stop offset="1" stopColor="#9a6a1c" /></linearGradient>
        <radialGradient id="mg-flame" cx=".5" cy=".72" r=".6"><stop offset="0" stopColor="#ffffff" /><stop offset=".3" stopColor="#fff0a0" /><stop offset=".7" stopColor="#ffa530" /><stop offset="1" stopColor="#ff6a1a" stopOpacity="0" /></radialGradient>
      </defs>

      {/* the lotus: three rings of petals, drawn from the inside out */}
      <g className="lines">
        <g className="spin a">
          {RINGS.map(({ k, n, r0, r1, w, off, t0, gap }) => (
            <g key={k} className={k}>
              {Array.from({ length: n }, (_, i) => {
                const d = f(t0 + i * gap), a = off + (i * 360) / n
                return (
                  <g key={i} transform={`rotate(${a})`}>
                    <path className="dr pt" pathLength="1" d={petal(r0, r1, w)} style={{ '--d': `${d}s` }} />
                    <path className="dr thin" pathLength="1" d={petal(r0 + (r1 - r0) * 0.14, r0 + (r1 - r0) * 0.78, w * 0.5)} style={{ '--d': `${f(d + 0.55)}s` }} />
                    <path className="dr thin" pathLength="1" d={`M0 ${-(r0 + (r1 - r0) * 0.08)}V${-(r0 + (r1 - r0) * 0.5)}`} style={{ '--d': `${f(d + 0.7)}s` }} />
                  </g>
                )
              })}
            </g>
          ))}
        </g>

        {/* pulli: the dots every kolam is built on */}
        <g className="dots">
          {tips.map((a, i) => <circle key={`c${i}`} className="dot" r="3.1" cx={polar(270, a)[0]} cy={polar(270, a)[1]} style={{ '--d': `${f(3.7 + i * 0.04)}s` }} />)}
          {tips.map((a, i) => <circle key={`d${i}`} className="dot sm" r="1.9" cx={polar(284, a + 11.25)[0]} cy={polar(284, a + 11.25)[1]} style={{ '--d': `${f(3.95 + i * 0.04)}s` }} />)}
        </g>

        {/* the scalloped kolam border */}
        <g className="spin b">
          {tips.map((a, i) => {
            const p = polar(266, a), q = polar(266, a + 22.5)
            return <path key={i} className="dr thin" pathLength="1" d={`M${p[0]} ${p[1]}A21 21 0 0 1 ${q[0]} ${q[1]}`} style={{ '--d': `${f(3.55 + i * 0.05)}s` }} />
          })}
        </g>
        <circle className="ring-out" r="294" />
      </g>

    </svg>

    {/* the rotating chakra behind Ganesha: plain images, so the browser turns them on the GPU without repainting anything */}
    <img className="chakra cb" src="ganesha/chakra-b.svg" alt="" />
    <img className="chakra ca" src="ganesha/chakra-a.svg" alt="" />

    {/* Lord Ganesha, in a gold-framed medallion */}
    <div className="deity"><img src="ganesha/medallion.webp" alt="Lord Ganesha" /></div>

    {/* the line-art Ganesha that opens the sequence, before the idol blooms */}
    <img className="sketch" src="ganesha/sketch.webp" alt="" />

    <svg className="muggu top" viewBox="-300 -300 600 600" aria-hidden="true">
      <g className="spark">
        <path d="M0 -60C2 -14 14 -2 60 0C14 2 2 14 0 60C-2 14 -14 2 -60 0C-14 -2 -2 -14 0 -60Z" fill="#fff8d8" />
        <circle className="shock" r="30" fill="none" stroke="#fff0c0" strokeWidth="1.6" />
      </g>
    </svg>
    </>
  )
}

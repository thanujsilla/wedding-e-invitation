const range = (n) => Array.from({ length: n }, (_, i) => i)

// Slowly rotating gold line-art mandala behind the hero.
export default function Mandala() {
  return (
    <div className="mandala" aria-hidden="true">
      <svg viewBox="0 0 600 600" fill="none" stroke="#ecc56f" strokeWidth="1">
        <g className="a">
          {range(36).map((i) => <ellipse key={i} cx="300" cy="82" rx="11" ry="52" transform={`rotate(${i * 10} 300 300)`} />)}
          <circle cx="300" cy="300" r="268" strokeDasharray="2 8" />
        </g>
        <g className="b">
          {range(16).map((i) => <path key={i} d="M300 130 C330 170 330 215 300 250 C270 215 270 170 300 130Z" transform={`rotate(${i * 22.5} 300 300)`} />)}
          <circle cx="300" cy="300" r="190" />
        </g>
        <g className="c">
          {range(12).map((i) => <path key={i} d="M300 205 C318 232 318 258 300 280 C282 258 282 232 300 205Z" stroke="#ff8f1f" transform={`rotate(${i * 30} 300 300)`} />)}
          <circle cx="300" cy="300" r="120" strokeDasharray="1 6" />
          <circle cx="300" cy="300" r="40" />
        </g>
      </svg>
    </div>
  )
}

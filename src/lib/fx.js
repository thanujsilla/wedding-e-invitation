import { clamp } from './dates'

const rnd = (a, b) => a + Math.random() * (b - a)

// Canvas particle engine: gold embers + marigold petals (ambient) and confetti bursts.
export function createFx(canvas) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const cx = canvas.getContext('2d')
  let cw = 0, ch = 0, on = false, raf = 0
  const P = []

  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    cw = innerWidth; ch = innerHeight
    canvas.width = cw * dpr; canvas.height = ch * dpr
    cx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  size()
  addEventListener('resize', size)

  const mk = {
    ember: (init) => ({ k: 'e', x: rnd(0, cw), y: init ? rnd(0, ch) : ch + 10, vy: -rnd(0.15, 0.55), ph: rnd(0, 6.28), r: rnd(0.8, 2.4), a: rnd(0.35, 0.9) }),
    petal: (init) => ({
      k: 'p', x: rnd(0, cw), y: init ? rnd(0, ch) : -20, vy: rnd(0.5, 1.2), vx: rnd(-0.3, 0.3),
      ph: rnd(0, 6.28), r: rnd(5, 9), rot: rnd(0, 6.28), vr: rnd(-0.03, 0.03),
      c: ['#ff8f1f', '#ffa733', '#f26b1d', '#ffc24a'][(Math.random() * 4) | 0],
    }),
  }

  if (!reduce) {
    const small = innerWidth < 700
    for (let i = 0; i < (small ? 26 : 46); i++) P.push(mk.ember(true))
    for (let i = 0; i < (small ? 9 : 16); i++) P.push(mk.petal(true))
  }

  const burst = (x, y, n = 140) => {
    if (reduce) return
    const cols = ['#ff8f1f', '#ecc56f', '#e03a2f', '#fbf1dc', '#ffc24a', '#0c4639']
    for (let i = 0; i < n; i++) {
      const a = rnd(0, 6.28), s = rnd(3, 13)
      P.push({ k: 'c', x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 6, w: rnd(5, 10), h: rnd(3, 6), rot: rnd(0, 6.28), vr: rnd(-0.3, 0.3), life: rnd(70, 130), c: cols[(Math.random() * cols.length) | 0] })
    }
  }

  const frame = (t) => {
    raf = requestAnimationFrame(frame)
    if (!on) return
    cx.clearRect(0, 0, cw, ch)
    for (let i = P.length - 1; i >= 0; i--) {
      const p = P[i]
      if (p.k === 'e') {
        p.y += p.vy; p.x += Math.sin(t / 1500 + p.ph) * 0.35
        const a = p.a * (0.55 + 0.45 * Math.sin(t / 380 + p.ph))
        cx.globalAlpha = a * 0.25; cx.fillStyle = '#ffb84a'; cx.beginPath(); cx.arc(p.x, p.y, p.r * 3.4, 0, 6.28); cx.fill()
        cx.globalAlpha = a; cx.fillStyle = '#ffe3a0'; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.28); cx.fill()
        if (p.y < -10) P[i] = mk.ember(false)
      } else if (p.k === 'p') {
        p.y += p.vy; p.x += p.vx + Math.sin(t / 900 + p.ph) * 0.6; p.rot += p.vr
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.scale(1, 0.55 + 0.45 * Math.sin(t / 700 + p.ph))
        cx.globalAlpha = 0.8; cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 6.28); cx.fill(); cx.restore()
        if (p.y > ch + 20) P[i] = mk.petal(false)
      } else {
        p.vy += 0.35; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); cx.globalAlpha = clamp(p.life / 40); cx.fillStyle = p.c
        cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore()
        if (p.life <= 0 || p.y > ch + 30) P.splice(i, 1)
      }
    }
    cx.globalAlpha = 1
  }
  raf = requestAnimationFrame(frame)

  return {
    start: () => { on = true },
    burst,
    destroy: () => { cancelAnimationFrame(raf); removeEventListener('resize', size) },
  }
}

// Canvas particles for the opening: embers that rise from the rings, then "talambralu" —
// the shower of glowing rice grains and marigold petals poured over the couple.
export function createRain(canvas) {
  const ctx = canvas.getContext('2d')
  let W = 0, H = 0, dpr = 1, raf = 0, last = 0, parts = [], cx = 0, cy = 0
  const mode = { embers: false, rain: false }
  let acc = { e: 0, r: 0, p: 0 }
  const R = (a, b) => a + Math.random() * (b - a)

  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2)
    W = canvas.clientWidth; H = canvas.clientHeight
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr)
  }
  const spawn = (kind) => {
    if (kind === 'ember') parts.push({ k: 'e', x: cx + R(-30, 30), y: cy + R(-6, 10), vx: R(-14, 14), vy: R(-70, -28), life: 0, max: R(2.2, 4.2), s: R(1, 2.4), ph: R(0, 6.3) })
    else if (kind === 'rice') parts.push({ k: 'r', x: R(-20, W + 20), y: -10, vx: R(-8, 8), vy: R(110, 230), life: 0, max: 9, s: R(1.3, 3), ph: R(0, 6.3), rot: R(0, 3) })
    else parts.push({ k: 'p', x: R(-20, W + 20), y: -16, vx: R(-14, 14), vy: R(55, 110), life: 0, max: 14, s: R(5, 9), ph: R(0, 6.3), rot: R(0, 6.3), vr: R(-2, 2), c: Math.random() < 0.5 ? '#ffb12e' : '#ff8a1f' })
  }
  const frame = (now) => {
    raf = requestAnimationFrame(frame)
    const dt = Math.min((now - last) / 1000, 0.05); last = now
    if (!W) return
    acc.e += mode.embers ? dt * 18 : 0; acc.r += mode.rain ? dt * 80 : 0; acc.p += mode.rain ? dt * 9 : 0
    while (acc.e >= 1) { acc.e--; spawn('ember') }
    while (acc.r >= 1) { acc.r--; spawn('rice') }
    while (acc.p >= 1) { acc.p--; spawn('petal') }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    ctx.globalCompositeOperation = 'lighter'
    parts = parts.filter((p) => {
      p.life += dt
      if (p.life > p.max || p.y > H + 20) return false
      p.ph += dt * 3
      if (p.k === 'e') {
        p.x += (p.vx + Math.sin(p.ph) * 10) * dt; p.y += p.vy * dt
        const a = Math.sin(Math.PI * Math.min(1, p.life / p.max)) * 0.9
        ctx.fillStyle = `rgba(255,${190 + (Math.sin(p.ph * 2) * 30) | 0},100,${a})`
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill()
      } else if (p.k === 'r') {
        p.x += (p.vx + Math.sin(p.ph) * 14) * dt; p.y += p.vy * dt
        const tw = 0.55 + 0.45 * Math.sin(p.ph * 2.2)
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot + p.ph * 0.2)
                ctx.fillStyle = `rgba(255,246,222,${0.55 + 0.4 * tw})`
        ctx.beginPath(); ctx.ellipse(0, 0, p.s * 1.7, p.s * 0.8, 0, 0, 7); ctx.fill()
        ctx.fillStyle = `rgba(255,200,110,${0.12 * tw})`; ctx.beginPath(); ctx.ellipse(0, 0, p.s * 3.4, p.s * 1.9, 0, 0, 7); ctx.fill(); ctx.restore()
      } else {
        p.x += (p.vx + Math.sin(p.ph * 0.8) * 26) * dt; p.y += p.vy * dt; p.rot += p.vr * dt
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(p.ph)))
        ctx.fillStyle = p.c; ctx.globalAlpha = 0.9
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, 7); ctx.fill(); ctx.restore()
      }
      return true
    })
    ctx.globalCompositeOperation = 'source-over'
  }

  resize()
  addEventListener('resize', resize)
  return {
    focus(x, y) { cx = x; cy = y },            // where the embers rise from
    set(name, on) { mode[name] = on },
    start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame) } },
    destroy() { cancelAnimationFrame(raf); raf = 0; removeEventListener('resize', resize) },
  }
}

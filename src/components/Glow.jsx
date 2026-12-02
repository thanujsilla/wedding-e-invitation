import { useEffect, useRef } from 'react'

// Soft marigold glow that trails the cursor + magnetic pull on buttons (desktop only).
export default function Glow() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, ty = gy, raf = 0, last = null
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      const b = e.target.closest?.('.btn,.music')
      if (last && last !== b) last.style.translate = ''
      last = b
      if (b) {
        const r = b.getBoundingClientRect()
        b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.15}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`
      }
    }
    const loop = () => {
      gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12
      if (ref.current) ref.current.style.transform = `translate(${gx}px,${gy}px)`
      raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move)
    loop()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return <div className="glow" ref={ref} aria-hidden="true" />
}

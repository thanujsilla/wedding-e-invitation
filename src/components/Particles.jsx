import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { createFx } from '../lib/fx'

// Full-screen canvas for embers, petals and confetti. `ref.burst(x, y, n)` fires confetti.
const Particles = forwardRef(function Particles({ active }, ref) {
  const canvas = useRef(null)
  const fx = useRef(null)

  useEffect(() => {
    fx.current = createFx(canvas.current)
    return () => fx.current?.destroy()
  }, [])
  useEffect(() => { if (active) fx.current?.start() }, [active])
  useImperativeHandle(ref, () => ({ burst: (x, y, n) => { fx.current?.start(); fx.current?.burst(x, y, n) } }), [])

  return <canvas id="fx" ref={canvas} aria-hidden="true" />
})
export default Particles

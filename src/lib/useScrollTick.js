import { useEffect, useRef } from 'react'

// Runs `cb` (throttled to animation frames) on scroll + resize, and once on mount.
export function useScrollTick(cb) {
  const ref = useRef(cb)
  useEffect(() => { ref.current = cb })
  useEffect(() => {
    let queued = false
    const run = () => { queued = false; ref.current() }
    const req = () => { if (!queued) { queued = true; requestAnimationFrame(run) } }
    addEventListener('scroll', req, { passive: true })
    addEventListener('resize', req)
    run()
    return () => { removeEventListener('scroll', req); removeEventListener('resize', req) }
  }, [])
}

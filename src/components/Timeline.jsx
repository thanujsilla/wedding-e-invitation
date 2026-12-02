import { useMemo, useRef } from 'react'
import WEDDING from '../config'
import { clamp, dayDate, part, t12 } from '../lib/dates'
import { useInView } from '../lib/useInView'
import { useScrollTick } from '../lib/useScrollTick'
import Reveal from './Reveal'

function EventCard({ ev, right }) {
  const [ref, seen] = useInView()

  // 3D tilt + glow that follows the cursor (desktop only)
  const move = (e) => {
    if (!matchMedia('(pointer:fine)').matches) return
    const c = e.currentTarget, r = c.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    c.style.setProperty('--ry', ((x - 0.5) * 8).toFixed(2) + 'deg')
    c.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg')
    c.style.setProperty('--gx', x * 100 + '%'); c.style.setProperty('--gy', y * 100 + '%')
  }
  const leave = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  return (
    <article ref={ref} className={`tl-item${right ? ' r' : ''}${seen ? ' in' : ''}`}>
      <div className="tl-node">{ev.icon}</div>
      <div className="tl-card" onPointerMove={move} onPointerLeave={leave}>
        <span className="tl-time">{t12(ev.time)}</span>
        <h4>{ev.title}</h4>
        <div className="te">{ev.te}</div>
        <p>{ev.text}</p>
        <div className="tl-meta">
          <p><span>Venue</span>{ev.venue}{ev.map && <> · <a className="tl-map" href={ev.map} target="_blank" rel="noopener noreferrer">View map ↗</a></>}</p>
        </div>
      </div>
    </article>
  )
}

export default function Timeline() {
  const boxRef = useRef(null)

  // group the flat event list into days, alternating cards left/right inside each day
  const days = useMemo(() => {
    const out = []
    WEDDING.events.forEach((ev) => {
      let g = out[out.length - 1]
      if (!g || g.day !== ev.day) { g = { day: ev.day, title: ev.dayTitle, items: [] }; out.push(g) }
      g.items.push(ev)
    })
    return out
  }, [])

  // fill the gold line as you scroll, light up each node once reached
  useScrollTick(() => {
    const box = boxRef.current
    if (!box) return
    const vh = innerHeight, r = box.getBoundingClientRect()
    box.style.setProperty('--p', clamp((vh * 0.55 - r.top) / r.height).toFixed(4))
    box.querySelectorAll('.tl-item').forEach((n) => {
      n.setAttribute('data-on', n.getBoundingClientRect().top + 40 < vh * 0.58 ? '1' : '0')
    })
  })

  return (
    <section id="events" className="sec tl-sec">
      <div className="wrap">
        <h2 className="h2 center">Celebrations</h2>
        <p className="sub center">Every ritual has a story. Here is how our wedding day unfolds, from the first blessing in the morning to the Sumuhurtham at night.</p>

        <div className="tl" ref={boxRef}>
          <div className="tl-line"><i /></div>
          {days.map((g, di) => {
            const dd = dayDate(g.day)
            return (
              <div key={g.day}>
                {g.items.map((ev, i) => <EventCard key={ev.title} ev={ev} right={i % 2 === 1} />)}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

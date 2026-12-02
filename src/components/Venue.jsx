import WEDDING from '../config'
import { longDate, t12 } from '../lib/dates'
import { useInView } from '../lib/useInView'

export default function Venue() {
  const { venue } = WEDDING
  const [ref, seen] = useInView()
  const q = encodeURIComponent(venue.mapQuery || `${venue.name} ${venue.address}`)

  return (
    <section id="venue" className="sec venue-sec">
      <div className="wrap">
        <p className="eyebrow center">Where · వేదిక</p>
        <h2 className="h2 center">The <em>venue</em></h2>

        <div ref={ref} className={`venue-card reveal ${seen ? 'in' : ''}`}>
          <div className="venue-info">
            <span className="pin">📍</span>
            <h3>{venue.name}</h3>
            <p>{venue.address}</p>
            <p className="v-when">{longDate} · {t12(WEDDING.time)}</p>
            <div className="v-actions">
              <a className="btn gold" target="_blank" rel="noopener noreferrer"
                href={venue.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`}>Open in Maps</a>
              <a className="btn ghost" target="_blank" rel="noopener noreferrer"
                href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}>Get directions</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

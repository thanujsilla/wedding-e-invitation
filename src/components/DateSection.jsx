import { useEffect, useState } from 'react'
import { downloadCalendar } from '../lib/ics'
import { instant, longDate, part, t12, weddingDay } from '../lib/dates'
import { useInView } from '../lib/useInView'
import WEDDING from '../config'

// Each digit is a vertical strip of 0-9-0-9 that rolls to its final number.
function Odometer({ value }) {
  return (
    <div className="odo-big">
      {[...value].map((c, i) => (
        <span className="od" key={i}>
          <span className="strip" style={{ '--t': Number(c) + 10, '--d': `${i * 0.15}s` }}>
            {Array.from({ length: 20 }, (_, n) => <b key={n}>{n % 10}</b>)}
          </span>
        </span>
      ))}
    </div>
  )
}

const calc = () => {
  const diff = Math.max(0, instant - Date.now()) / 1000
  return { d: Math.floor(diff / 86400), h: Math.floor((diff % 86400) / 3600), m: Math.floor((diff % 3600) / 60), s: Math.floor(diff % 60), done: instant - Date.now() <= 0 }
}

function Countdown() {
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  const box = (v, label) => {
    const s = String(v).padStart(2, '0')
    return (
      <div className="cd-box"><b key={s} className="tick">{s}</b><span>{label}</span></div>
    )
  }
  return (
    <>
      <p className="eyebrow center cd-title">{t.done ? 'The celebration has begun ✦' : 'Counting down to forever'}</p>
      <div className="cd" role="timer" aria-live="off">
        {box(t.d, 'Days')}{box(t.h, 'Hours')}{box(t.m, 'Minutes')}{box(t.s, 'Seconds')}
      </div>
    </>
  )
}

export default function DateSection() {
  const [rowRef, seen] = useInView()
  const rec = WEDDING.events.find((e) => e.title === 'Reception')
  const ordinal = (n) => `${n}${['th', 'st', 'nd', 'rd'][((n % 100) - 20) % 10] || ['th', 'st', 'nd', 'rd'][n % 100] || 'th'}`
  const cardDate = `${part(weddingDay, { weekday: 'long' })}, ${ordinal(Number(part(weddingDay, { day: 'numeric' })))} ${part(weddingDay, { month: 'long' })} ${part(weddingDay, { year: 'numeric' })}`
  return (
    <section id="date" className="sec date-sec">
      <div className="wrap">
        <p className="eyebrow center">Save the date · శుభ ముహూర్తం</p>
        <div ref={rowRef} className={`odo-row ${seen ? 'in' : ''}`}>
          <div className="odo-col"><Odometer value={part(weddingDay, { day: '2-digit' })} /><span className="lab">Day</span></div>
          <div className="odo-col">
            <div className="odo-big month"><span>{part(weddingDay, { month: 'long' })}</span></div>
            <span className="lab">Month</span>
          </div>
          <div className="odo-col"><Odometer value={part(weddingDay, { year: 'numeric' })} /><span className="lab">Year</span></div>
        </div>
        <p className="date-line">Sumuhurtham: {cardDate} · Night at {WEDDING.time} hrs (early hours of Monday)</p>
        {rec && <p className="date-rec">Reception &amp; Dinner · {cardDate}, {t12(rec.time)} onwards</p>}
        <p className="date-venue">{WEDDING.venue.name}, {WEDDING.venue.address}</p>
        <div className="date-actions">
          <button className="btn ghost" type="button" onClick={downloadCalendar}>＋ Add to calendar</button>
        </div>
        <Countdown />
      </div>
    </section>
  )
}

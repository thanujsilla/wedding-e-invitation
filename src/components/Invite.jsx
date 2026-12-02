import { useRef } from 'react'
import WEDDING from '../config'
import { clamp } from '../lib/dates'
import { useScrollTick } from '../lib/useScrollTick'
import Reveal from './Reveal'

const LEAD =
  'With the grace of the Almighty and the blessings of our elders, two families joyfully invite you to witness the wedding of their beloved children — and to bless the couple as they begin their life together.'
const HIGHLIGHT = ['Almighty', 'wedding', 'bless', 'together']
const WORDS = LEAD.split(' ')

export default function Invite() {
  const leadRef = useRef(null)
  const { bride, groom } = WEDDING

  // words light up one-by-one as you scroll
  useScrollTick(() => {
    const el = leadRef.current
    if (!el) return
    const vh = innerHeight, r = el.getBoundingClientRect()
    const p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.35))
    const n = Math.ceil(p * (WORDS.length + 1))
    el.querySelectorAll('.w').forEach((w, i) => w.classList.toggle('on', i < n))
  })

  return (
    <section id="invite" className="sec">
      <div className="wrap narrow">
        <p className="eyebrow center">Invitation · ఆహ్వానం</p>
        <p className="scrub lead" ref={leadRef}>
          {WORDS.map((w, i) => (
            <span key={i}>
              <span className={`w${HIGHLIGHT.some((h) => w.startsWith(h)) ? ' hl' : ''}`}>{w}</span>{' '}
            </span>
          ))}
        </p>

        <Reveal as="p" className="te-block">
          శుభ వివాహ మహోత్సవానికి మీరు కుటుంబ సమేతంగా విచ్చేసి వధూవరులను ఆశీర్వదించవలసిందిగా సవినయంగా ఆహ్వానిస్తున్నాము.
        </Reveal>

        <div className="families">
          <Reveal className="fam">
            <span className="role">The Groom</span>
            <h3>{groom.name}</h3>
            <p>Son of <b>{groom.parents}</b></p>
          </Reveal>
          <Reveal className="ring-ico" aria-hidden="true">
            <img src="kalasham.webp" alt="" width="480" height="736" />
          </Reveal>
          <Reveal className="fam">
            <span className="role">The Bride</span>
            <h3>{bride.name}</h3>
            <p>Daughter of <b>{bride.parents}</b></p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

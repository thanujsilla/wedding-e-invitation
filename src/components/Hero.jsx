import { useEffect, useRef } from 'react'
import WEDDING from '../config'
import { shortDate } from '../lib/dates'
import { useScrollTick } from '../lib/useScrollTick'
import Mandala from './Mandala'
import SplitText from './SplitText'

export default function Hero() {
  const ref = useRef(null)
  const { bride, groom } = WEDDING

  // scroll parallax for the mandala
  useScrollTick(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const y = scrollY
    if (y < innerHeight * 1.4) ref.current?.style.setProperty('--py', (y * 0.22).toFixed(1) + 'px')
  })

  // mouse parallax (desktop only)
  useEffect(() => {
    if (!matchMedia('(pointer:fine)').matches) return
    const move = (e) => {
      ref.current?.style.setProperty('--mx', ((e.clientX / innerWidth - 0.5) * -30).toFixed(1) + 'px')
      ref.current?.style.setProperty('--my', ((e.clientY / innerHeight - 0.5) * -30).toFixed(1) + 'px')
    }
    addEventListener('pointermove', move)
    return () => removeEventListener('pointermove', move)
  }, [])

  return (
    <header id="hero" ref={ref}>
      <Mandala />
      <p className="eyebrow hero-eyebrow">Together with their families</p>

      <div className="hero-grid">
        <h1 className="name left" aria-label={groom.name}>
          <SplitText text={groom.name} />
          <small className="te">{groom.te}</small>
        </h1>

        <div className="arch-wrap">
          <div className="arch-frame" />
          <div className="arch">
            <img src="couple.jpg" alt={`${groom.name} and ${bride.name}`} width="560" height="722" />
          </div>
          <span className="amp amp-d">&amp;</span>
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" /></defs>
              <text><textPath href="#circ" startOffset="0">శుభ వివాహం ✦ SHUBHA VIVAHAM ✦ WEDDING ✦</textPath></text>
            </svg>
            <img className="seal-logo" src="logo-monogram.webp" alt="" width="800" height="673" />
          </div>
        </div>

        <span className="amp amp-m">&amp;</span>

        <h1 className="name right" aria-label={bride.name}>
          <SplitText text={bride.name} />
          <small className="te">{bride.te}</small>
        </h1>
      </div>

      <p className="hero-sub">are getting married</p>
      <p className="hero-date">{shortDate}</p>

      <p className="hero-social">
        <span className="hero-hash">{WEDDING.hashtag}</span>
        <a className="hero-insta" href={WEDDING.instagram} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
          {WEDDING.instagramHandle}
        </a>
      </p>

      <div className="cue" aria-hidden="true"><span>Scroll</span><i /></div>
    </header>
  )
}

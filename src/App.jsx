import { useCallback, useEffect, useRef, useState } from 'react'
import { clamp } from './lib/dates'
import { createMusic } from './lib/music'
import { SECTIONS } from './lib/sections'
import { useScrollTick } from './lib/useScrollTick'
import DateSection from './components/DateSection'
import Dock from './components/Dock'
import Footer from './components/Footer'
import Gate from './components/Gate'
import Glow from './components/Glow'
import Hero from './components/Hero'
import Invite from './components/Invite'
import Marquee from './components/Marquee'
import MusicButton from './components/MusicButton'
import Particles from './components/Particles'
import Start from './components/Start'
import Rsvp from './components/Rsvp'
import Timeline from './components/Timeline'
import Venue from './components/Venue'

export default function App() {
  const [started, setStarted] = useState(false)
  const [startGone, setStartGone] = useState(false)
  const [gateOn, setGateOn] = useState(false)
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [active, setActive] = useState('')
  const music = useRef(null)
  const fx = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    music.current = createMusic()
    return () => music.current?.destroy()
  }, [])

  // The tap on the start screen is the browser-approved gesture: music and intro begin together.
  const start = async () => {
    setStarted(true)
    // The opening scene mounts while the tap-to-open screen is still fading, and both share the
    // same background, so the hand-over is a clean cross-fade (no dark flash, no half-drawn first frame).
    setTimeout(() => setGateOn(true), 420)
    setTimeout(() => setStartGone(true), 800)
    setMusicOn(await music.current?.setOn(true))
  }

  // body classes drive the intro choreography in index.css
  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
    document.body.classList.toggle('opened', opened)
  }, [opened])

  // top progress bar + which dock section is active
  useScrollTick(() => {
    const max = document.documentElement.scrollHeight - innerHeight
    if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`
    let cur = ''
    SECTIONS.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top < innerHeight * 0.5) cur = id
    })
    setActive(cur)
  })

  const onOpened = useCallback(() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); setOpened(true) }, [])
  const sfx = useCallback((name) => music.current?.sfx(name), [])
  const toggleMusic = async () => setMusicOn(await music.current?.setOn(!musicOn))
  const celebrate = () => [0.25, 0.5, 0.75].forEach((f, i) =>
    setTimeout(() => fx.current?.burst(innerWidth * f, Math.max(120, innerHeight * 0.45), 110), 500 + i * 220))

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Particles ref={fx} active={opened} />
      <Glow />
      <div className="progress" aria-hidden="true"><i ref={bar} /></div>

      {!startGone && <Start go={started} onStart={start} />}
      {gateOn && <Gate onOpened={onOpened} sfx={sfx} />}
      <MusicButton on={musicOn} onToggle={toggleMusic} />
      <Dock active={active} />

      <main>
        <Hero />
        <Marquee />
        <Invite />
        <DateSection />
        <Venue />
        <Timeline />
        <Rsvp onCelebrate={celebrate} />
      </main>
      <Footer />
    </>
  )
}

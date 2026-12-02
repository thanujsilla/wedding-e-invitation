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
import Rsvp from './components/Rsvp'
import Timeline from './components/Timeline'
import Venue from './components/Venue'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [active, setActive] = useState('')
  const music = useRef(null)
  const fx = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    const m = music.current = createMusic()
    // Start the song as soon as the browser allows it: try straight away, otherwise on the
    // guest's first tap / key press (ignoring taps on the Music button itself).
    let done = false
    const go = async (e) => {
      if (done || e?.target?.closest?.('.music')) return
      if (await m.setOn(true)) { done = true; setMusicOn(true); off() }
    }
    const evs = ['pointerdown', 'touchend', 'keydown']
    const off = () => evs.forEach((t) => removeEventListener(t, go, true))
    evs.forEach((t) => addEventListener(t, go, true))
    go()
    return () => { off(); m.destroy() }
  }, [])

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

      <Gate onOpened={() => { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); setOpened(true) }} sfx={sfx} />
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

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import WEDDING from '../config'
import { shortDate } from '../lib/dates'
import { createRain } from '../lib/rain'
import Muggu from './Muggu'
import Toranam from './Toranam'

/*  Opening sequence (plays by itself, ~8.6 s, skippable)
    0.4 s  Lord Ganesha is invoked — a gold line drawing that blooms into the idol, a chakra turning behind him
    1.2 s  the camera pulls back as a muggu lotus draws itself around him in rice-flour light
    3.0 s  the mamidi toranam (mango leaves + marigold) swings in over the entrance
    4.7 s  the traditional blessing: శ్రీరస్తు · శుభమస్తు · అవిఘ్నమస్తు
    5.3 s  talambralu — glowing rice and marigold petals rain down
    6.4 s  the couple's names appear
    8.6 s  the scene dissolves into the invitation (cross-fade, no blank gap)            */

const CUES = [
  [0.35, 'ignite'], [1.7, 'bell'], [1.75, 'chime'], [1.5, 'draw'], [3.05, 'shankh'], [4.7, 'bell'], [5.3, 'bell'], [5.9, 'bell'],
  [5.3, 'grains'], [8.2, 'chime'],
]
const ENTER_AT = 8.6

const { bride, groom } = WEDDING
const BLESS = [['శ్రీరస్తు', 'Sri Rastu'], ['శుభమస్తు', 'Shubhamastu'], ['అవిఘ్నమస్తు', 'Avighnamastu']]

export default function Gate({ onOpened, sfx }) {
  const [stage, setStage] = useState('play')
  const [geo, setGeo] = useState(null)
  const timers = useRef([])
  const stageEl = useRef(null), gateEl = useRef(null), canvasEl = useRef(null), lotusEl = useRef(null)
  const rain = useRef(null)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // measure the hall: the toranam is built for the real screen width
  useLayoutEffect(() => {
    const el = stageEl.current
    const measure = () => {
      const W = el.clientWidth, H = el.clientHeight
      setGeo({ W, H: Math.round(Math.min(Math.max(H * 0.2, 112), W > 900 ? 168 : 176)) })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // keep the latest callbacks in a ref so `enter` never changes (a changing `enter` re-ran the intro
  // timers on every page update, which left the opening screen mounted and animating behind the invitation)
  const cb = useRef({ onOpened, sfx })
  useEffect(() => { cb.current = { onOpened, sfx } })
  const entered = useRef(false)

  const enter = useCallback(() => {
    if (entered.current) return
    entered.current = true
    timers.current.forEach(clearTimeout); timers.current = []
    cb.current.sfx('whoosh')
    setStage('exit')
    timers.current.push(
      // the invitation starts revealing while the scene is still dissolving, so there is never an empty screen in between
      setTimeout(() => cb.current.onOpened(), 350),
      setTimeout(() => setStage('gone'), 1600),
    )
  }, [])

  // particles: embers from the rings, then the rice shower
  useEffect(() => {
    const fx = createRain(canvasEl.current)
    rain.current = fx
    const place = () => {
      const r = lotusEl.current?.getBoundingClientRect()
      if (r) fx.focus(r.left + r.width / 2, r.top + r.height / 2)
    }
    place(); fx.start()
    addEventListener('resize', place)
    return () => { removeEventListener('resize', place); fx.destroy() }
  }, [])

  // the timeline (CSS animations carry the visuals; these carry sound, particles and the exit)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { enter(); return }
    const fx = rain.current
    const at = (t, fn) => timers.current.push(setTimeout(fn, t * 1000))
    CUES.forEach(([t, id]) => at(t, () => {
      cb.current.sfx(id)
      if (id === 'grains') fx?.set('rain', true)
    }))
    at(0.8, () => fx?.set('embers', true))
    at(4.6, () => fx?.set('embers', false))
    at(ENTER_AT, enter)
    return () => { timers.current.forEach(clearTimeout); timers.current = [] }
  }, [enter])

  // a whisper of parallax
  const onMove = (e) => {
    const g = gateEl.current
    if (!g || stage !== 'play' || e.pointerType !== 'mouse') return // touch drags must not nudge the scene
    g.style.setProperty('--mx', `${((e.clientX / innerWidth) - 0.5) * 14}px`)
    g.style.setProperty('--my', `${((e.clientY / innerHeight) - 0.5) * 10}px`)
  }

  if (stage === 'gone') return null
  return (
    <section id="gate" ref={gateEl} className={stage === 'exit' ? 'exit' : 'play'} aria-label="Opening" onPointerMove={onMove}>
      <div className="scene">
        <div className="room" />
        <div className="vignette" />

        <div className="stage" ref={stageEl} style={geo ? { '--th': `${geo.H}px` } : undefined}>
          <div className="bless" lang="te">
            {BLESS.map(([te, en], i) => (
              <p key={te} style={{ '--i': i }}><span className="te">{te}</span><small>{en}</small></p>
            ))}
          </div>

          <div className="lotus" ref={lotusEl}>
            <div className="zoom"><div className="cam"><i className="halo" /><i className="rays" /><Muggu /></div></div>
          </div>

          <div className="names">
            <div className="nm">
              <span className="sc a">{groom.name}</span>
              <span className="and">&amp;</span>
              <span className="sc b">{bride.name}</span>
            </div>
            <div className="nt te" lang="te">{groom.te} <i>✦</i> {bride.te}</div>
            <div className="nd">{shortDate}</div>
          </div>

          {geo && <div className="toran-wrap" style={{ height: geo.H }}><Toranam W={geo.W} H={geo.H} /></div>}
        </div>

        <canvas className="rain" ref={canvasEl} aria-hidden="true" />
        <button className="skip" type="button" onClick={enter}>Skip <span aria-hidden="true">›</span></button>
        <i className="flash" />
      </div>
    </section>
  )
}

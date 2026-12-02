// Background music: the uploaded track (public/audio/background.mp3) plays on a loop.
// The old synthesised intro sound effects (chimes, bells, whoosh) have been removed.
// To change the song, replace public/audio/background.mp3 (keep the same file name).
const TRACK = `${import.meta.env.BASE_URL}audio/background.mp3`
const VOLUME = 0.55

export function createMusic() {
  let ac, master, el, fadeTimer, on = false

  const init = () => {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return false
    ac = new AC()
    master = ac.createGain(); master.gain.value = 0; master.connect(ac.destination)
    el = new Audio(TRACK)
    el.loop = true; el.preload = 'auto'; el.crossOrigin = 'anonymous'
    // route through WebAudio so volume fades work on iPhones too
    ac.createMediaElementSource(el).connect(master)
    // keep the loop seamless-ish and pause while the tab is hidden
    document.addEventListener('visibilitychange', () => {
      if (!el) return
      if (document.hidden) el.pause()
      else if (on) el.play().catch(() => {})
    })
    return true
  }

  return {
    sfx() {}, // intro sound effects removed: only the background track plays
    // Resolves true if the music is now playing. Browsers only allow audio after a tap/click,
    // so an early call can resolve false — the caller then retries on the first user gesture.
    async setOn(next) {
      if (!ac && !(next && init())) { on = false; return false }
      const now = ac.currentTime
      clearTimeout(fadeTimer)
      master.gain.cancelScheduledValues(now)
      if (next) {
        try {
          const playing = el.play() // called straight away so Safari counts it as part of the tap
          await Promise.all([ac.resume(), playing])
        } catch { on = false; return false }
        on = true
        master.gain.setValueAtTime(master.gain.value, now)
        master.gain.linearRampToValueAtTime(VOLUME, now + 2.5)
        return true
      }
      on = false
      master.gain.setValueAtTime(master.gain.value, now)
      master.gain.linearRampToValueAtTime(0, now + 0.8)
      fadeTimer = setTimeout(() => { if (!on) el.pause() }, 900)
      return false
    },
    destroy() { clearTimeout(fadeTimer); el?.pause(); if (ac) ac.close() },
  }
}

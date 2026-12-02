import WEDDING from '../config'

// "Tap to open" screen. Browsers only allow sound after a tap, so the tap here
// starts the music AND the opening animation together — the song plays from the very first second.
const { bride, groom } = WEDDING

export default function Start({ go, onStart }) {
  return (
    <section id="start" className={go ? 'go' : ''} aria-label="Open the invitation">
      <div className="st-room" />
      <div className="st-body">
        <p className="st-kicker">You are invited</p>
        <h1 className="st-names">
          <span>{groom.name}</span><i>&amp;</i><span>{bride.name}</span>
        </h1>
        <button className="st-btn" type="button" onClick={go ? undefined : onStart} autoFocus>
          <span>Tap to open</span>
        </button>
        <p className="st-hint">♪ Sound on for the best experience</p>
      </div>
    </section>
  )
}

export default function MusicButton({ on, onToggle }) {
  return (
    <button className={`music ${on ? 'on' : ''}`} type="button" aria-label="Toggle music" aria-pressed={on} onClick={onToggle}>
      <span className="bars"><i /><i /><i /><i /></span>
      <span>Music</span>
    </button>
  )
}

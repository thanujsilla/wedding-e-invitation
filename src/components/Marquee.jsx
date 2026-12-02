import WEDDING from '../config'

const hasTelugu = (t) => /[ఀ-౿]/.test(t)

function Row({ items, reverse }) {
  const list = [...items, ...items, ...items, ...items]
  return (
    <div className={`mq ${reverse ? 'rev' : ''}`}>
      <div className="mq-in">
        {list.map((t, i) => <span key={i} className={hasTelugu(t) ? 't' : undefined}>{t}</span>)}
      </div>
    </div>
  )
}

// Two diagonal, opposite-direction scrolling text bands.
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <Row items={[WEDDING.groom.name, 'శుభ వివాహం', WEDDING.bride.name, 'Wedding Celebration']} />
      <Row reverse items={['Two hearts', 'ఒక్కటైన హృదయాలు', 'One promise', 'Seven steps']} />
    </div>
  )
}

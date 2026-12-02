import { useState } from 'react'
import WEDDING from '../config'
import { clamp, part } from '../lib/dates'
import { buildMessage, loadSavedRsvp, mailLink, saveRsvp, whatsappLink } from '../lib/rsvp'

export default function Rsvp({ onCelebrate }) {
  const [name, setName] = useState(() => loadSavedRsvp()?.name || '')
  const [bad, setBad] = useState(false)
  const [contact, setContact] = useState('')
  const [phone, setPhone] = useState('')
  const [sameAsWhats, setSameAsWhats] = useState(false)
  const [attending, setAttending] = useState('yes')
  const [guests, setGuests] = useState(1)
  const [note, setNote] = useState('')
  const [sent, setSent] = useState(null) // submitted response, or null

  const yes = attending === 'yes'

  const submit = (e) => {
    e.preventDefault()
    const n = name.trim()
    if (!n) { setBad(true); return }
    const d = {
      name: n, contact: contact.trim(), phone: (sameAsWhats ? contact : phone).trim(), attending,
      guests: yes ? guests : 0, note: note.trim(), at: new Date().toISOString(),
    }
    saveRsvp(d)
    setSent(d)
    setTimeout(() => document.getElementById('thanks')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
    if (yes) onCelebrate?.()
  }

  let deadline = ''
  if (WEDDING.rsvp.deadline) {
    const dl = new Date(WEDDING.rsvp.deadline + 'T00:00:00Z')
    deadline = `Kindly reply by ${part(dl, { day: 'numeric' })} ${part(dl, { month: 'long' })} ${part(dl, { year: 'numeric' })}`
  }

  return (
    <section id="rsvp" className="sec rsvp-sec">
      <div className="wrap narrow">
        <p className="eyebrow center dark">RSVP · మీ రాక తెలియజేయండి</p>
        <h2 className="h2 center dark">Will you <em>join us?</em></h2>
        <p className="sub center dark">Your presence is the greatest gift. Please let us know so we can welcome you properly.</p>

        {!sent ? (
          <form className="rsvp" onSubmit={submit} noValidate>
            <label className={`field${bad ? ' bad' : ''}`}>
              <span>Your name <i>*</i></span>
              <input type="text" autoComplete="name" placeholder="Full name" value={name}
                onChange={(e) => { setName(e.target.value); setBad(false) }} />
              <em className="err">Please tell us your name</em>
            </label>

            <label className="field">
              <span>WhatsApp number</span>
              <input type="tel" autoComplete="tel" placeholder="Your WhatsApp number" value={contact} onChange={(e) => setContact(e.target.value)} />
            </label>

            <label className="field">
              <span>Phone number to call</span>
              <input type="tel" autoComplete="tel" placeholder="Number we can call you on" value={sameAsWhats ? contact : phone} disabled={sameAsWhats} onChange={(e) => setPhone(e.target.value)} />
            </label>
            <label className="same-check">
              <input type="checkbox" checked={sameAsWhats} onChange={(e) => setSameAsWhats(e.target.checked)} /> Same as WhatsApp number
            </label>

            <div className="field">
              <span>Will you attend?</span>
              <div className="seg" role="radiogroup" aria-label="Attendance">
                <input type="radio" id="att-y" name="attending" checked={yes} onChange={() => setAttending('yes')} />
                <label htmlFor="att-y">🎉 Joyfully accept</label>
                <input type="radio" id="att-n" name="attending" checked={!yes} onChange={() => setAttending('no')} />
                <label htmlFor="att-n">💌 Regretfully decline</label>
                <i className="seg-thumb" />
              </div>
            </div>

            <div id="attendDetails" className={yes ? '' : 'off'}>
              <div className="field">
                <span>Number of guests (including you)</span>
                <div className="stepper">
                  <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => clamp(g - 1, 1, 12))}>−</button>
                  <output>{guests}</output>
                  <button type="button" aria-label="More guests" onClick={() => setGuests((g) => clamp(g + 1, 1, 12))}>+</button>
                </div>
              </div>

            </div>

            <label className="field">
              <span>A blessing or note for the couple</span>
              <textarea rows="3" placeholder="Write something from the heart…" value={note} onChange={(e) => setNote(e.target.value)} />
            </label>

            <button className="btn submit" type="submit"><span>Send my RSVP</span></button>
            {deadline && <p className="deadline">{deadline}</p>}
          </form>
        ) : (
          <Thanks d={sent} onEdit={() => setSent(null)} />
        )}
      </div>
    </section>
  )
}

function Thanks({ d, onEdit }) {
  const yes = d.attending === 'yes'
  const msg = buildMessage(d)
  const rows = [['Name', d.name], ['Attending', yes ? 'Yes, joyfully' : 'Regretfully no']]
  if (d.phone) rows.push(['Phone', d.phone])
  if (yes) rows.push(['Guests', d.guests])
  if (d.note) rows.push(['Note', d.note])
  return (
    <div className="thanks" id="thanks">
      <div className="thanks-ico">{yes ? '🪔' : '💌'}</div>
      <h3>{yes ? `Thank you, ${d.name.split(' ')[0]}!` : "We'll miss you"}</h3>
      <p>{yes
        ? "We can't wait to celebrate with you. Your response is noted — see you at the wedding!"
        : "Thank you for letting us know. You'll be in our hearts on the day, and we hope to celebrate with you soon."}</p>
      <div className="summary">
        {rows.map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
      </div>
      <div className="thanks-actions">
        <a className="btn gold" target="_blank" rel="noopener noreferrer" href={whatsappLink(msg)}>Send via WhatsApp</a>
        {WEDDING.rsvp.email && <a className="btn ghost dark" href={mailLink(d.name, msg)}>Send by e-mail</a>}
        <button className="btn ghost dark" type="button" onClick={onEdit}>Edit response</button>
      </div>
    </div>
  )
}

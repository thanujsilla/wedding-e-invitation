import WEDDING from '../config'

const safe = (fn) => { try { return fn() } catch { return null } }

export const loadSavedRsvp = () => safe(() => JSON.parse(localStorage.getItem('wedding_rsvp') || 'null'))

// Saves locally and (optionally) posts to the endpoint set in config.js
export function saveRsvp(d) {
  safe(() => localStorage.setItem('wedding_rsvp', JSON.stringify(d)))
  if (WEDDING.rsvp.endpoint) {
    safe(() =>
      fetch(WEDDING.rsvp.endpoint, {
        method: 'POST', mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(d),
      }).catch(() => {}),
    )
  }
}

export function buildMessage(d) {
  const yes = d.attending === 'yes'
  return [
    `RSVP — Wedding of ${WEDDING.groom.name} & ${WEDDING.bride.name}`, '',
    `Name: ${d.name}`,
    d.contact && `WhatsApp: ${d.contact}`,
    d.phone && `Phone: ${d.phone}`,
    `Attending: ${yes ? 'Yes' : 'No'}`,
    yes && `Guests: ${d.guests}`,
    d.note && `Note: ${d.note}`,
  ].filter((x) => x !== false && x !== '' && x != null).join('\n')
}

export const whatsappLink = (msg) =>
  `https://wa.me/${WEDDING.rsvp.whatsapp || ''}?text=${encodeURIComponent(msg)}`
export const mailLink = (name, msg) =>
  `mailto:${WEDDING.rsvp.email}?subject=${encodeURIComponent('RSVP — ' + name)}&body=${encodeURIComponent(msg)}`

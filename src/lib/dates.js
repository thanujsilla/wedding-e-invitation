import WEDDING from '../config'

// Wedding is in IST. Countdown uses the real instant; labels use the wedding's own calendar
// so a guest in another timezone still sees the right date.
// Sumuhurtham is 4:02 AM on the night of 13 Dec (early hours of 14 Dec IST),
// so the real countdown/calendar instant is the following morning.
export const instant = new Date(new Date(`${WEDDING.date}T${WEDDING.time}:00+05:30`).getTime() + 24 * 3600 * 1000)

export const dayDate = (off = 0) => {
  const [y, m, d] = WEDDING.date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d + off))
}

export const part = (dt, opts) => dt.toLocaleDateString('en-GB', { timeZone: 'UTC', ...opts })

export const t12 = (t) => {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

const D = dayDate(0)
export const weddingDay = D
export const shortDate = `${part(D, { day: 'numeric' })} ${part(D, { month: 'long' })} ${part(D, { year: 'numeric' })}`
export const longDate = `${part(D, { weekday: 'long' })}, ${shortDate}`

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

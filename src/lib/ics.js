import WEDDING from '../config'
import { instant } from './dates'

// Downloads a calendar file (.ics) for the wedding muhurtham.
export function downloadCalendar() {
  const z = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '')
  const end = new Date(instant.getTime() + 4 * 3600e3)
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding//EN', 'BEGIN:VEVENT',
    `UID:${z(instant)}@wedding`, `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(instant)}`, `DTEND:${z(end)}`,
    `SUMMARY:Wedding of ${WEDDING.groom.name} & ${WEDDING.bride.name}`,
    `LOCATION:${WEDDING.venue.name}\\, ${WEDDING.venue.address}`,
    'DESCRIPTION:Please join us to bless the couple.', 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  a.download = 'wedding.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}

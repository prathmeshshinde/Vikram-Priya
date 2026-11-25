import { WEDDING } from '../content/wedding'

const DETAILS =
  'Vikram & Priyanka · ॥ शुभविवाह ॥\nInvited by the Lore & Rokade Families.\nMaps: ' + WEDDING.mapsUrl

export function googleCalendarUrl(ev) {
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${ev.start}/${ev.end}`,
    details: DETAILS,
    location: WEDDING.addressEn,
    ctz: 'Asia/Kolkata',
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;')

export function buildIcs(events) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vikram & Priyanka//Wedding//EN', 'CALSCALE:GREGORIAN']
  for (const ev of events) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.id}-vikram-priyanka-2026@invite`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${ev.start}`,
      `DTEND:${ev.end}`,
      `SUMMARY:${esc(ev.title)}`,
      `DESCRIPTION:${esc(DETAILS)}`,
      `LOCATION:${esc(WEDDING.addressEn)}`,
      'BEGIN:VALARM',
      'TRIGGER:-PT2H',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(ev.title)}`,
      'END:VALARM',
      'END:VEVENT',
    )
  }
  lines.push('END:VCALENDAR')
  return lines.join('\r\n')
}

export async function downloadIcs(events, filename = 'vikram-priyanka-wedding.ics') {
  const ics = buildIcs(events)
  // Inside a sandboxed host that mediates downloads (e.g. a Claude artifact preview), use its API.
  if (typeof window !== 'undefined' && typeof window.claude?.use === 'function') {
    try {
      const downloads = await window.claude.use('downloads')
      if (downloads) {
        await downloads.save({ filename, data: ics })
        return
      }
    } catch {
      return // viewer declined
    }
  }
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

import { WEDDING_DATA } from '../data/weddingData.js'

function escapeIcsText(value) {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

/**
 * Builds a Google Calendar template URL anchored to 20 Dec 2026 03:45 AM IST.
 * End date matches start instant so no unstated wedding end time is fabricated.
 */
export function getGoogleCalendarUrl(t, lang) {
  const venue = WEDDING_DATA.venue[lang]?.fullAddress || WEDDING_DATA.venue.en.fullAddress
  const stamp = WEDDING_DATA.utcCalendarStamp
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: t.details.calendarTitle,
    dates: `${stamp}/${stamp}`,
    ctz: WEDDING_DATA.timezone,
    details: `${t.details.calendarDescription}\n\nLocation Map: ${WEDDING_DATA.venue.mapUrl}`,
    location: venue,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function buildIcsContent(t, lang) {
  const venue = WEDDING_DATA.venue[lang]?.fullAddress || WEDDING_DATA.venue.en.fullAddress
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z')
  const description = `${t.details.calendarDescription}\n\nLocation Map: ${WEDDING_DATA.venue.mapUrl}`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ajay and Nikhila Wedding//Shubhalekha//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Asia/Kolkata',
    'X-LIC-LOCATION:Asia/Kolkata',
    'BEGIN:STANDARD',
    'TZOFFSETFROM:+0530',
    'TZOFFSETTO:+0530',
    'TZNAME:IST',
    'DTSTART:19700101T000000',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${WEDDING_DATA.eventId}@ajay-nikhila-wedding`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART;TZID=Asia/Kolkata:${WEDDING_DATA.istCalendarLocal}`,
    `SUMMARY:${escapeIcsText(t.details.calendarTitle)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `LOCATION:${escapeIcsText(venue)}`,
    `URL:${WEDDING_DATA.venue.mapUrl}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return `${lines.join('\r\n')}\r\n`
}

export function downloadIcsFile(t, lang) {
  try {
    const content = buildIcsContent(t, lang)
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'ajay-nikhila-wedding-muhurtham.ics'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    return true
  } catch {
    return false
  }
}

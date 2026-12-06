/**
 * Downloads a standards-compliant .ics calendar invite for Apple Calendar, Outlook, and mobile devices.
 */
export function downloadWeddingICS() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ravinder & Sravanthi Wedding//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:ravinder-sravanthi-wedding-20261213@wedding',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261213T050000Z',
    'DTEND:20261213T083000Z',
    'SUMMARY:Ravinder ❤️ Sravanthi — Wedding Ceremony',
    'DESCRIPTION:Together with our families\\, we invite you to celebrate the wedding of Chi. Ravinder Mudiraj & Chi. La.Sou. Sravanthi. Shubha Muhurtham: 10:30 AM (Sravana Nakshatram\\, Dhanussu Lagnam). Lunch follows the ceremony.',
    'LOCATION:S.L.N. Function Hall\\, Beside Kasthurba School\\, Jangaon Road\\, Palakurthy\\, Jangaon District\\, Telangana\\, India',
    'URL:https://maps.app.goo.gl/M11h9V3kqSFcCcbQ6',
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  const blob = new Blob([icsLines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'Ravinder-Sravanthi-Wedding.ics'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

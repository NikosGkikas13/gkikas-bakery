export const OPEN = '06:00'
export const CLOSE = '20:30'

// Current HH:MM in Athens, so visitors abroad see the bakery's own clock
const athensTime = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Athens',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date)

// Zero-padded HH:MM strings compare correctly as strings
export const isOpenNow = (date = new Date()) => {
  const now = athensTime(date)
  return now >= OPEN && now < CLOSE
}

if (import.meta.env.DEV) {
  // Athens is UTC+2 in winter: 03:59Z = 05:59, 04:00Z = 06:00, 18:29Z = 20:29, 18:30Z = 20:30
  const at = (iso) => isOpenNow(new Date(iso))
  console.assert(!at('2026-01-15T03:59:00Z'), 'hours: 05:59 should be closed')
  console.assert(at('2026-01-15T04:00:00Z'), 'hours: 06:00 should be open')
  console.assert(at('2026-01-15T18:29:00Z'), 'hours: 20:29 should be open')
  console.assert(!at('2026-01-15T18:30:00Z'), 'hours: 20:30 should be closed')
}

export type OfficeHours = Record<number, [number, number]>

export type OpenStatus = {
  open: boolean
  label: string
}

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const kenyaParts = (date: Date) => {
  const shifted = new Date(date.getTime() + 3 * 60 * 60 * 1000)
  return {
    day: shifted.getUTCDay(),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  }
}

const formatClock = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  const suffix = hours >= 12 ? 'pm' : 'am'
  const hour12 = hours % 12 || 12
  const mins = minutes % 60
  return mins === 0 ? `${hour12}${suffix}` : `${hour12}:${String(mins).padStart(2, '0')}${suffix}`
}

/** Office open/closed label in Kenya time (UTC+3, no daylight saving). */
export function getOpenStatus(hours: OfficeHours, now = new Date()): OpenStatus {
  const { day, minutes } = kenyaParts(now)
  const today = hours[day]

  if (today && minutes >= today[0] && minutes < today[1]) {
    return { open: true, label: `Open now · closes ${formatClock(today[1])}` }
  }

  for (let offset = 0; offset < 7; offset += 1) {
    const nextDay = (day + offset) % 7
    const window = hours[nextDay]
    if (!window) continue
    if (offset === 0 && minutes >= window[0]) continue
    const when = formatClock(window[0])
    if (offset === 0) return { open: false, label: `Closed · opens today ${when}` }
    if (offset === 1) return { open: false, label: `Closed · opens tomorrow ${when}` }
    return { open: false, label: `Closed · opens ${WEEKDAY_SHORT[nextDay]} ${when}` }
  }

  return { open: false, label: 'Closed' }
}

import { useEffect, useState } from 'react'
import { getOpenStatus } from '../lib/openStatus'

export function useOpenStatus(hours) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60000)
    return () => window.clearInterval(id)
  }, [])

  return getOpenStatus(hours, now)
}

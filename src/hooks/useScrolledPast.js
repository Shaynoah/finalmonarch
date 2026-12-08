import { useEffect, useState } from 'react'

/** True once the watched element has left the viewport. */
export function useScrolledPast(ref) {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      setPast(!entry.isIntersecting)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  return past
}

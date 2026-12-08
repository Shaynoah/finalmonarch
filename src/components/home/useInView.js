import { useEffect, useRef, useState } from 'react'

export function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return undefined
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShown(true)
      observer.disconnect()
    }, { threshold: Math.min(threshold, 0.15), rootMargin: '0px 0px -8% 0px' })
    observer.observe(node)

    // Fallback so content never stays invisible if IO misses (overflow/clip quirks).
    const fallback = window.setTimeout(() => {
      const rect = node.getBoundingClientRect()
      const visible = rect.bottom > 0 && rect.top < window.innerHeight
      if (visible) setShown(true)
    }, 1200)

    return () => {
      observer.disconnect()
      window.clearTimeout(fallback)
    }
  }, [threshold])

  return [ref, shown]
}

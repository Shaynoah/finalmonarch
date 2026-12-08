import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      let cancelled = false
      const scrollToHash = () => {
        const target = document.getElementById(targetId)
        if (!target) return false
        const header = document.querySelector('.site-header') || document.querySelector('.navbar')
        const headerHeight = header ? header.getBoundingClientRect().height : 96
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({
          top: Math.max(0, top),
          behavior: reduceMotion ? 'auto' : 'smooth',
        })
        return true
      }

      const attempt = (triesLeft) => {
        if (cancelled) return
        if (scrollToHash() || triesLeft <= 0) return
        window.setTimeout(() => attempt(triesLeft - 1), 60)
      }
      attempt(10)
      return () => {
        cancelled = true
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default ScrollToTop

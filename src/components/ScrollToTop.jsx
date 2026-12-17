import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname, search, hash } = useLocation()

  useLayoutEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    if (hash) {
      const targetId = hash.replace('#', '')
      let cancelled = false
      const scrollToHash = (smooth = true) => {
        const target = document.getElementById(targetId)
        if (!target) return false
        const header = document.querySelector('.site-header') || document.querySelector('header')
        const spacer = document.querySelector('.header-spacer')
        const headerHeight = Math.max(
          header ? header.getBoundingClientRect().height : 0,
          spacer ? spacer.getBoundingClientRect().height : 0,
          140
        )
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 28
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({
          top: Math.max(0, top),
          behavior: !smooth || reduceMotion ? 'instant' : 'smooth',
        })
        return true
      }

      const timers = []
      const attempt = (triesLeft) => {
        if (cancelled) return
        if (scrollToHash(false)) {
          timers.push(window.setTimeout(() => !cancelled && scrollToHash(false), 80))
          timers.push(window.setTimeout(() => !cancelled && scrollToHash(false), 200))
          timers.push(window.setTimeout(() => !cancelled && scrollToHash(false), 450))
          return
        }
        if (triesLeft <= 0) return
        timers.push(window.setTimeout(() => attempt(triesLeft - 1), 60))
      }
      attempt(10)
      return () => {
        cancelled = true
        timers.forEach((id) => window.clearTimeout(id))
      }
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0

    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      document.documentElement.scrollTop = 0
      document.body.scrollTop = 0
    })

    return () => window.cancelAnimationFrame(rafId)
  }, [pathname, search, hash])

  return null
}

export default ScrollToTop

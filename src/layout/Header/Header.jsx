import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import MainBar from './MainBar'
import MobileMenu from './MobileMenu'
import TopBar from './TopBar'
import './header.css'

export default function Header() {
  const location = useLocation()
  const headerRef = useRef(null)
  const spacerRef = useRef(null)
  const topBarRef = useRef(null)
  const topNatural = useRef(40)
  const panelRef = useRef(null)
  const triggerRefs = useRef({})
  const menuButtonFocus = useRef(null)
  const [openId, setOpenId] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [topHidden, setTopHidden] = useState(false)

  useEffect(() => {
    const measure = () => {
      const header = headerRef.current
      const spacer = spacerRef.current
      const top = topBarRef.current
      const main = header?.querySelector('.mainbar')
      if (!spacer || !main) return
      if (!top || getComputedStyle(top).display === 'none') {
        topNatural.current = 0
      } else {
        const height = top.querySelector('.topbar-inner')?.offsetHeight || 0
        if (height > 8) topNatural.current = height
      }
      spacer.style.height = `${main.offsetHeight + topNatural.current}px`
      if (header) {
        document.documentElement.style.setProperty('--site-header-height', `${header.offsetHeight}px`)
      }
    }
    measure()
    const header = headerRef.current
    const main = header?.querySelector('.mainbar')
    const observer = header ? new ResizeObserver(measure) : null
    if (header) observer.observe(header)
    if (main && main !== header) observer.observe(main)
    window.addEventListener('resize', measure)
    return () => {
      observer?.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const delta = y - last
      if (y <= topNatural.current + 8) setTopHidden(false)
      else if (delta > 6) setTopHidden(true)
      else if (delta < -6) setTopHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const hoverCloseTimer = useRef(null)

  const clearHoverClose = useCallback(() => {
    if (hoverCloseTimer.current) {
      clearTimeout(hoverCloseTimer.current)
      hoverCloseTimer.current = null
    }
  }, [])

  const closeMobile = useCallback(() => {
    setMobileOpen(false)
    if (menuButtonFocus.current instanceof HTMLElement) menuButtonFocus.current.focus()
  }, [])

  useEffect(() => {
    setOpenId(null)
    setMobileOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!openId) return undefined
    const onPointerDown = (event) => {
      if (!event.target.closest('.site-header')) setOpenId(null)
    }
    const onKey = (event) => {
      if (event.key !== 'Escape') return
      const trigger = triggerRefs.current[openId]
      setOpenId(null)
      trigger?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [openId])

  useEffect(() => () => clearHoverClose(), [clearHoverClose])

  const toggle = (id) => {
    clearHoverClose()
    setOpenId((current) => (current === id ? null : id))
  }

  const openOnHover = (id) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches === false) {
      return
    }
    clearHoverClose()
    setOpenId(id)
  }

  const scheduleHoverClose = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches === false) {
      return
    }
    clearHoverClose()
    hoverCloseTimer.current = setTimeout(() => {
      setOpenId(null)
      hoverCloseTimer.current = null
    }, 180)
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="header-spacer" ref={spacerRef} />
      <header className={`site-header${topHidden ? ' is-top-hidden' : ''}`} ref={headerRef}>
        <div className="topbar-slot" inert={topHidden ? true : undefined}>
          <TopBar pathname={location.pathname} hash={location.hash} barRef={topBarRef} />
        </div>
        <MainBar
          openId={openId}
          pathname={location.pathname}
          hash={location.hash}
          onToggle={toggle}
          onHoverOpen={openOnHover}
          onHoverLeave={scheduleHoverClose}
          onHoverStay={clearHoverClose}
          onOpenMobile={() => {
            menuButtonFocus.current = document.activeElement
            setOpenId(null)
            setMobileOpen(true)
          }}
          triggerRefs={triggerRefs}
        />
      </header>
      <MobileMenu
        open={mobileOpen}
        onClose={closeMobile}
        pathname={location.pathname}
        hash={location.hash}
        panelRef={panelRef}
      />
    </>
  )
}

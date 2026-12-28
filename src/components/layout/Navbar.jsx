import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { NAV_ITEMS, PROFILE } from '@/data/profile'
import { SocialLinks } from '@/components/common/SocialLinks'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import './Navbar.css'

export function Navbar({
  activeSection,
  onNavigate,
  onPlaceholderClick,
  theme = 'dark',
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isScrolled = useScrollPosition(20)
  const reducedMotion = useReducedMotion()
  const navRef = useRef(null)
  const mobileLinksRef = useRef(null)

  useEffect(() => {
    if (reducedMotion || !navRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -14,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
    })
    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    let ctx
    if (!reducedMotion && mobileLinksRef.current) {
      ctx = gsap.context(() => {
        gsap.from('.mobile-nav__item', {
          y: 18,
          opacity: 0,
          duration: 0.42,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        })
      }, mobileLinksRef)
    }

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      ctx?.revert()
    }
  }, [menuOpen, reducedMotion])

  const handleLinkClick = (event, item) => {
    event.preventDefault()
    setMenuOpen(false)
    onNavigate(item)
  }

  return (
    <>
      <header
        ref={navRef}
        className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
      >
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${PROFILE.displayName} — Back to top`}
            onClick={(event) => handleLinkClick(event, NAV_ITEMS[0])}
          >
            <span className="navbar__brand-text">{PROFILE.displayName}</span>
            <span className="navbar__brand-dot" aria-hidden="true" />
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleLinkClick(event, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="navbar__right">
            <button
              type="button"
              className="navbar__theme-toggle"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
            >
              {theme === 'dark' ? (
                <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>

            <div className="navbar__actions">
              <SocialLinks
                variant="icon"
                iconSize={15}
                onPlaceholderClick={onPlaceholderClick}
              />
            </div>

            <button
              type="button"
              className="navbar__menu-toggle"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={20} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav__inner">
            <ul ref={mobileLinksRef} className="mobile-nav__list">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id} className="mobile-nav__item">
                    <a
                      href={item.href}
                      className={`mobile-nav__link ${isActive ? 'mobile-nav__link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(event) => handleLinkClick(event, item)}
                    >
                      <span className="mobile-nav__index" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mobile-nav__footer">
              <p className="mobile-nav__meta">
                {PROFILE.college} · {PROFILE.location} · {PROFILE.graduationYear}
              </p>
              <SocialLinks
                variant="labeled"
                iconSize={16}
                onPlaceholderClick={(msg) => {
                  setMenuOpen(false)
                  onPlaceholderClick?.(msg)
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

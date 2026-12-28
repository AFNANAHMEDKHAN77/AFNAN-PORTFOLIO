import { Suspense, lazy, useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, Mail } from 'lucide-react'
import { PortraitPlaceholder } from '@/components/common/PortraitPlaceholder'
import { SocialLinks } from '@/components/common/SocialLinks'
import { NAV_ITEMS, PROFILE } from '@/data/profile'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import '@/canvas/scenes/HeroScene.css'
import './Hero.css'

const HeroScene = lazy(() =>
  import('@/canvas/scenes/HeroScene').then((mod) => ({
    default: mod.HeroScene,
  })),
)

function HeroScenePlaceholder() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <div className="hero-scene__glow" />
      <div className="hero-scene__fallback">
        <div className="hero-scene__fallback-ring hero-scene__fallback-ring--outer" />
        <div className="hero-scene__fallback-ring hero-scene__fallback-ring--inner" />
        <div className="hero-scene__fallback-core" />
      </div>
    </div>
  )
}

export function Hero({ onNavigate, onPlaceholderClick, theme = 'dark' }) {
  const heroRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !heroRef.current) return undefined

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('[data-hero="eyebrow"]', {
        y: 12,
        opacity: 0,
        duration: 0.55,
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-hero="line"]',
          {
            yPercent: 108,
            duration: 0.82,
            stagger: 0.1,
            clearProps: 'transform',
          },
          '-=0.3',
        )
        .from(
          '[data-hero="intro"], [data-hero="actions"]',
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.45',
        )
        .from(
          '[data-hero="meta"], [data-hero="footer"]',
          {
            y: 12,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          '-=0.4',
        )
        .from(
          '[data-hero="visual"]',
          {
            opacity: 0,
            scale: 0.96,
            duration: 1.0,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.18,
        )
    }, heroRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const projectsItem = NAV_ITEMS.find((item) => item.id === 'projects')
  const contactItem = NAV_ITEMS.find((item) => item.id === 'contact')
  const aboutItem = NAV_ITEMS.find((item) => item.id === 'about')

  return (
    <section id="home" ref={heroRef} className="hero" aria-labelledby="hero-heading">
      <div className="container hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__eyebrow" data-hero="eyebrow">
              <span className="hero__eyebrow-rule" aria-hidden="true" />
              <span className="hero__eyebrow-text">{PROFILE.title}</span>
            </div>

            <h1 id="hero-heading" className="hero__title">
              <span className="hero__title-mask">
                <span className="hero__title-line" data-hero="line">
                  HEY, I&apos;M
                </span>
              </span>
              <span className="hero__title-mask">
                <span className="hero__title-line" data-hero="line">
                  {PROFILE.displayName}
                  <span className="hero__title-dot">.</span>
                </span>
              </span>
            </h1>

            <p className="hero__intro" data-hero="intro">
              {PROFILE.intro}
            </p>

            <div className="hero__actions" data-hero="actions">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => onNavigate(projectsItem)}
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  size={17}
                  strokeWidth={2}
                  className="btn__icon"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => onNavigate(contactItem)}
              >
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Get In Touch</span>
              </button>
            </div>

            <div className="hero__identity" data-hero="meta">
              <PortraitPlaceholder
                src={PROFILE.photo}
                alt={PROFILE.fullName}
                label={PROFILE.portraitPlaceholder.label}
                size="md"
              />

              <div className="hero__identity-details">
                <p className="hero__identity-name">{PROFILE.fullName}</p>
                <p className="hero__identity-sub">
                  {PROFILE.subtitle} · {PROFILE.college}, {PROFILE.location}
                </p>
                <div className="hero__stats" aria-label="Academic details">
                  <span className="hero__stat">CGPA {PROFILE.cgpa}</span>
                  <span className="hero__stat">
                    Class of {PROFILE.graduationYear}
                  </span>
                  {!PROFILE.photo && (
                    <span className="hero__stat hero__stat--muted">
                      {PROFILE.portraitPlaceholder.label}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="hero__visual" data-hero="visual">
            <Suspense fallback={<HeroScenePlaceholder />}>
              <HeroScene theme={theme} />
            </Suspense>
          </div>
        </div>

        <footer className="hero__footer" data-hero="footer">
          <SocialLinks
            variant="labeled"
            iconSize={15}
            onPlaceholderClick={onPlaceholderClick}
          />

          <button
            type="button"
            className="hero__scroll-cue"
            onClick={() => onNavigate(aboutItem)}
            aria-label="Scroll to next section"
          >
            <span>Scroll</span>
            <ArrowDown
              size={14}
              strokeWidth={1.75}
              className="hero__scroll-icon"
              aria-hidden="true"
            />
          </button>
        </footer>
      </div>
    </section>
  )
}

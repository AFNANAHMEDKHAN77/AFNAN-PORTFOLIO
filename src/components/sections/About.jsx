import { useEffect, useRef } from 'react'
import {
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  GraduationCap,
  MapPin,
} from 'lucide-react'
import { ABOUT_DATA } from '@/data/about'
import { PROFILE } from '@/data/profile'
import { PortraitPlaceholder } from '@/components/common/PortraitPlaceholder'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import './About.css'

const FOCUS_ICONS = {
  code: Code2,
  brain: BrainCircuit,
  cloud: Cloud,
  compass: Compass,
}

export function About() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-about="header"]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about="header-group"]',
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('[data-about="narrative"]', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about="narrative-group"]',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('[data-about="card"]', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about="aside"]',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('[data-about="focus-item"]', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-about="focus-grid"]',
          start: 'top 86%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="container about__container">
        {/* Editorial header */}
        <header className="about__header" data-about="header-group">
          <div className="about__eyebrow" data-about="header">
            <span className="about__eyebrow-rule" aria-hidden="true" />
            <span className="about__eyebrow-text">{ABOUT_DATA.eyebrow}</span>
          </div>

          <h2 id="about-heading" className="about__heading" data-about="header">
            {ABOUT_DATA.heading}
          </h2>
        </header>

        {/* Main editorial grid */}
        <div className="about__grid">
          <div className="about__narrative" data-about="narrative-group">
            <p className="about__lead" data-about="narrative">
              {ABOUT_DATA.introduction}
            </p>

            <div className="about__body">
              {ABOUT_DATA.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} data-about="narrative">
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="about__closing" data-about="narrative">
              {ABOUT_DATA.closingStatement}
            </blockquote>
          </div>

          <aside className="about__aside" data-about="aside">
            {/* Editorial profile card showcasing larger portrait */}
            <div className="about__profile-card" data-about="card">
              <PortraitPlaceholder
                src={PROFILE.photo}
                alt={PROFILE.fullName}
                label={PROFILE.portraitPlaceholder.label}
                size="lg"
              />
              <div className="about__profile-meta">
                <p className="about__profile-name">{PROFILE.fullName}</p>
                <p className="about__profile-role">{PROFILE.title}</p>
                <p className="about__profile-location">
                  <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {PROFILE.college}, {PROFILE.location}
                  </span>
                </p>
              </div>
            </div>

            {/* Education card */}
            <article
              className="about__education-card"
              aria-labelledby="education-heading"
              data-about="card"
            >
              <div className="about__card-head">
                <span className="about__card-label" id="education-heading">
                  {ABOUT_DATA.education.label}
                </span>
                <span className="about__card-icon" aria-hidden="true">
                  <GraduationCap size={18} strokeWidth={1.65} />
                </span>
              </div>

              <h3 className="about__degree">{ABOUT_DATA.education.degree}</h3>
              <p className="about__institution">
                {ABOUT_DATA.education.institution}
              </p>

              <dl className="about__education-list">
                {ABOUT_DATA.education.details.map((detail) => (
                  <div key={detail.label} className="about__education-row">
                    <dt>{detail.label}</dt>
                    <dd>{detail.value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </aside>
        </div>

        {/* Current focus editorial band */}
        <div className="about__focus">
          <div className="about__focus-head">
            <span className="about__focus-label">{ABOUT_DATA.focusLabel}</span>
            <span className="about__focus-line" aria-hidden="true" />
          </div>

          <ul className="about__focus-grid" data-about="focus-grid">
            {ABOUT_DATA.currentFocus.map((item) => {
              const Icon = FOCUS_ICONS[item.icon]
              return (
                <li
                  key={item.index}
                  className="about__focus-item"
                  data-about="focus-item"
                >
                  <div className="about__focus-top">
                    <span className="about__focus-index" aria-hidden="true">
                      {item.index}
                    </span>
                    {Icon && (
                      <Icon
                        size={18}
                        strokeWidth={1.6}
                        className="about__focus-icon"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <p className="about__focus-title">{item.title}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

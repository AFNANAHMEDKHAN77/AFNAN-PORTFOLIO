import { useEffect, useRef } from 'react'
import {
  BarChart3,
  Cloud,
  Database,
  LayoutTemplate,
  Terminal,
} from 'lucide-react'
import { SKILLS_DATA } from '@/data/skills'
import { TechIcon } from '@/components/common/TechIcons'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import './Skills.css'

const CATEGORY_ICONS = {
  terminal: Terminal,
  layout: LayoutTemplate,
  database: Database,
  cloud: Cloud,
  chart: BarChart3,
}

export function Skills() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-skills="header"]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-skills="header-group"]',
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('[data-skills="card"]', {
        y: 24,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-skills="grid"]',
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  const totalTools = SKILLS_DATA.categories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  )

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="skills"
      aria-labelledby="skills-heading"
    >
      <div className="container skills__container">
        <header className="skills__header" data-skills="header-group">
          <div className="skills__header-top">
            <div className="skills__eyebrow" data-skills="header">
              <span className="skills__eyebrow-rule" aria-hidden="true" />
              <span className="skills__eyebrow-text">{SKILLS_DATA.eyebrow}</span>
            </div>

            <p className="skills__summary" data-skills="header">
              {SKILLS_DATA.categories.length} categories · {totalTools} tools &amp; technologies
            </p>
          </div>

          <h2 id="skills-heading" className="skills__heading" data-skills="header">
            {SKILLS_DATA.heading}
          </h2>

          <p className="skills__subtitle" data-skills="header">
            {SKILLS_DATA.subtitle}
          </p>
        </header>

        <div className="skills__grid" data-skills="grid">
          {SKILLS_DATA.categories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.icon]
            return (
              <article
                key={category.id}
                className={`skills-card skills-card--${category.span}`}
                aria-labelledby={`skills-cat-${category.id}`}
                data-skills="card"
              >
                <div className="skills-card__head">
                  <div className="skills-card__title-group">
                    <span className="skills-card__index" aria-hidden="true">
                      {category.index}
                    </span>
                    <h3
                      id={`skills-cat-${category.id}`}
                      className="skills-card__title"
                    >
                      {category.title}
                    </h3>
                  </div>

                  {CategoryIcon && (
                    <span className="skills-card__badge" aria-hidden="true">
                      <CategoryIcon size={17} strokeWidth={1.65} />
                    </span>
                  )}
                </div>

                <ul
                  className={`skills-card__list skills-card__list--${category.span}`}
                >
                  {category.items.map((item) => (
                    <li key={item.id} className="skill-tile">
                      <span className="skill-tile__icon-wrap">
                        <TechIcon
                          id={item.id}
                          size={20}
                          className="skill-tile__icon"
                        />
                      </span>
                      <span className="skill-tile__name">{item.name}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

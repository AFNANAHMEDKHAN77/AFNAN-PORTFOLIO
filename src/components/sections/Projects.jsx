import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  PROJECTS_DATA,
} from '@/data/projects'
import { ProjectCard } from '@/components/common/ProjectCard'
import { ProjectModal } from '@/components/sections/ProjectModal'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { gsap } from '@/utils/gsap'
import './Projects.css'

export function Projects() {
  const sectionRef = useRef(null)
  const triggerRef = useRef(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const reducedMotion = useReducedMotion()

  const handleOpenCaseStudy = useCallback((project, triggerElement) => {
    triggerRef.current = triggerElement ?? null
    setSelectedProject(project)
  }, [])

  const handleCloseCaseStudy = useCallback(() => {
    setSelectedProject(null)
    window.requestAnimationFrame(() => {
      if (triggerRef.current && typeof triggerRef.current.focus === 'function') {
        triggerRef.current.focus()
      }
      triggerRef.current = null
    })
  }, [])

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return undefined

    const ctx = gsap.context(() => {
      gsap.from('[data-projects="header"]', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-projects="header-group"]',
          start: 'top 82%',
          once: true,
        },
      })

      gsap.from('[data-projects="featured-card"]', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-projects="featured-grid"]',
          start: 'top 80%',
          once: true,
        },
      })

      gsap.from('[data-projects="additional-card"]', {
        y: 22,
        opacity: 0,
        duration: 0.64,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-projects="additional-grid"]',
          start: 'top 84%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container projects__container">
        <header className="projects__header" data-projects="header-group">
          <div className="projects__header-top">
            <div className="projects__eyebrow" data-projects="header">
              <span className="projects__eyebrow-rule" aria-hidden="true" />
              <span className="projects__eyebrow-text">
                {PROJECTS_DATA.eyebrow}
              </span>
            </div>

            <p className="projects__summary" data-projects="header">
              {FEATURED_PROJECTS.length} featured · {ADDITIONAL_PROJECTS.length}{' '}
              additional
            </p>
          </div>

          <h2
            id="projects-heading"
            className="projects__heading"
            data-projects="header"
          >
            {PROJECTS_DATA.heading}
          </h2>

          <p className="projects__subtitle" data-projects="header">
            {PROJECTS_DATA.subtitle}
          </p>
        </header>

        {/* Featured tier */}
        <div className="projects__group">
          <div className="projects__group-head">
            <span className="projects__group-label">
              {PROJECTS_DATA.featuredLabel}
            </span>
            <span className="projects__group-line" aria-hidden="true" />
          </div>

          <div
            className="projects__featured-grid"
            data-projects="featured-grid"
          >
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={handleOpenCaseStudy}
              />
            ))}
          </div>
        </div>

        {/* Additional tier */}
        <div className="projects__group">
          <div className="projects__group-head">
            <span className="projects__group-label">
              {PROJECTS_DATA.additionalLabel}
            </span>
            <span className="projects__group-line" aria-hidden="true" />
          </div>

          <div
            className="projects__additional-grid"
            data-projects="additional-grid"
          >
            {ADDITIONAL_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCaseStudy={handleOpenCaseStudy}
              />
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseCaseStudy}
      />
    </section>
  )
}

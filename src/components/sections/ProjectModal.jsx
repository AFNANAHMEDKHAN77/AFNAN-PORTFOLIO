import { useEffect, useRef } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Lock,
  User,
  X,
} from 'lucide-react'
import { ProjectArtwork } from '@/components/common/ProjectArtwork'
import './ProjectModal.css'

export function ProjectModal({ project, onClose }) {
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="project-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div
        ref={modalRef}
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="project-modal__media">
          <ProjectArtwork
            projectId={project.id}
            variant="modal"
            image={project.image}
            imageAlt={project.imageAlt}
          />
          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="project-modal__body">
          <div className="project-modal__meta-row">
            <span className="project-modal__index">
              Project {project.index}
            </span>
            <span
              className={`project-badge ${project.isSimulated ? 'project-badge--sim' : ''}`}
            >
              {project.status}
            </span>
          </div>

          <h3 id="project-modal-title" className="project-modal__title">
            {project.title}
          </h3>

          <p className="project-modal__overview">{project.description}</p>

          {project.disclosure && (
            <div className="project-modal__disclosure" role="note">
              <AlertTriangle size={16} strokeWidth={1.75} aria-hidden="true" />
              <p>{project.disclosure}</p>
            </div>
          )}

          <div className="project-modal__sections">
            <section className="project-modal__section">
              <h4 className="project-modal__section-label">Problem Solved</h4>
              <p className="project-modal__section-text">
                {project.problemSolved}
              </p>
            </section>

            <section className="project-modal__section">
              <h4 className="project-modal__section-label">Key Features</h4>
              <ul className="project-modal__features">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="project-modal__feature-item">
                    <CheckCircle2
                      size={15}
                      strokeWidth={1.75}
                      className="project-modal__feature-icon"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="project-modal__section">
              <h4 className="project-modal__section-label">Technologies</h4>
              <ul className="project-tags">
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-tag">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="project-modal__footer">
            <div className="project-modal__credits">
              <span className="project-modal__credit">
                <User size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{project.role}</span>
              </span>
              <span className="project-modal__credit project-modal__credit--muted">
                <Lock size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{project.repoStatus}</span>
              </span>
            </div>

            <div className="project-modal__actions">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                className="btn btn--secondary"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </footer>
        </div>
      </div>
    </div>
  )
}

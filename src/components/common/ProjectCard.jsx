import { ArrowUpRight } from 'lucide-react'
import { ProjectArtwork } from '@/components/common/ProjectArtwork'

export function ProjectCard({ project, onOpenCaseStudy }) {
  const isFeatured = project.tier === 'featured'

  return (
    <article
      className={`project-card ${isFeatured ? 'project-card--featured' : 'project-card--additional'}`}
      data-projects={isFeatured ? 'featured-card' : 'additional-card'}
    >
      <div
        className="project-card__media"
        onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
        aria-hidden={!project.image}
      >
        <ProjectArtwork
          projectId={project.id}
          variant={isFeatured ? 'card' : 'compact'}
          image={project.image}
          imageAlt={project.imageAlt}
        />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__index">{project.index}</span>
          <span
            className={`project-badge ${project.isSimulated ? 'project-badge--sim' : ''}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>

        <p className="project-card__description">{project.description}</p>

        {project.isSimulated && project.disclosure && (
          <p className="project-card__disclosure">{project.disclosure}</p>
        )}

        <ul className="project-tags" aria-label={`Technologies used in ${project.title}`}>
          {project.technologies.map((tech) => (
            <li key={tech} className="project-tag">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card__footer">
          <button
            type="button"
            className="project-card__action"
            onClick={(event) => onOpenCaseStudy(project, event.currentTarget)}
            aria-label={`View case study for ${project.title}`}
          >
            <span>View Case Study</span>
            <ArrowUpRight
              size={15}
              strokeWidth={1.85}
              className="project-card__action-icon"
              aria-hidden="true"
            />
          </button>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="project-card__demo"
              aria-label={`Open live demo for ${project.title}`}
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function ProjectCard({ project }) {
  const portrait = project.imageLayout === 'portrait'
  return (
    <article className="project" data-reveal>
      {project.href && (
        <a className="project-detail-link" href={project.href}
          aria-label={`${project.title} 프로젝트 상세 보기`} />
      )}
      <div className={`project-visual ${project.tone} ${portrait ? 'project-visual-portrait' : ''}`}>
        {project.image ? (
          <img src={project.image} alt={project.imageAlt} loading="lazy"
            width={project.imageWidth} height={project.imageHeight} />
        ) : (
          <div className="project-cover" aria-hidden="true">
            <strong>{project.title}</strong>
            <span>{project.coverLabel}</span>
          </div>
        )}
        {project.href && <span className="project-hint" aria-hidden="true">View Project ↗</span>}
      </div>
      <div className="project-info">
        <div>
          <p className="project-category">{project.category}{project.year && <span>/ {project.year}</span>}</p>
          <h3>{project.title}</h3>
          {project.status && <span className="status-label">{project.status}</span>}
          <p className="project-subtitle">{project.subtitle}</p>
        </div>
        <div className="project-description">
          <p>{project.description}</p>
          {project.technologies.length > 0 && (
            <ul className="tags">{project.technologies.map(tag => <li key={tag}>{tag}</li>)}</ul>
          )}
        </div>
      </div>
    </article>
  )
}

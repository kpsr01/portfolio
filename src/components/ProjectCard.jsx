function ProjectCard({ title, description, githubUrl, tech }) {
  return (
    <article className="project-card">
      <div className="project-card-content">
        <p className="project-eyebrow">Featured build</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <ul className="tech-list" aria-label={`${title} technologies`}>
        {tech.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <a
        className="project-link"
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`View ${title} on GitHub`}
      >
        View GitHub repository
      </a>
    </article>
  )
}

export default ProjectCard

import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/projects.js'

function Projects() {
  return (
    <div className="page projects-page">
      <section className="projects-hero" aria-labelledby="projects-title">
        <p className="section-kicker">Selected projects</p>
        <h1 id="projects-title">AI products, video tooling, and real-time collaboration.</h1>
        <p>
          A focused set of builds spanning browser extensions, full-stack AI video
          generation, and low-latency collaborative editing.
        </p>
      </section>

      <section className="projects-grid" aria-label="Project cards">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </section>
    </div>
  )
}

export default Projects

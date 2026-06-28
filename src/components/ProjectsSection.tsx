import { projects } from '../data/projects'
import { ScrollReveal } from './ScrollReveal'

const columns = [
  projects.filter((_, index) => index % 3 === 0),
  projects.filter((_, index) => index % 3 === 1),
  projects.filter((_, index) => index % 3 === 2),
]

export function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-header">
        <ScrollReveal>
          <h2>Selected projects.</h2>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <span>004 - WORK</span>
        </ScrollReveal>
      </div>

      <div className="kanban-board">
        {columns.map((column, columnIndex) => (
        <div className="kanban-column" key={`column-${columnIndex + 1}`}>
          <div className="kanban-column-label">{`0${columnIndex + 1}`}</div>
            {column.map((project) => {
              const absoluteIndex = projects.findIndex((item) => item.title === project.title)

              return (
                <ScrollReveal
                  className="kanban-card"
                  delay={absoluteIndex * 100}
                  key={project.title}
                >
                  <div className="kanban-card-image-wrap">
                    <img
                      className="kanban-card-image"
                      src={project.image}
                      alt={project.title}
                    />
                  </div>
                  <div className="kanban-card-body">
                    <span className="kanban-card-index">{`0${absoluteIndex + 1}`}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <div className="kanban-card-footer">
                    <div className="project-tags">
                      {project.stack.map((item) => (
                        <span className="tag" key={`${project.title}-${item}`}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <span className="arrow-icon">↗</span>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        ))}
      </div>
    </section>
  )
}

import { projects } from "../data/portfolioData.js";

function ProjectsSection() {
  return (
    <section id="projects" className="section-pad">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <p className="eyebrow">SELECTED PERSONAL WORK</p>
            <h2 className="section-title mb-0">Projects in practice.</h2>
          </div>
          <a
            className="text-link"
            href="https://github.com/smtswaraj"
            target="_blank"
            rel="noreferrer"
          >
            All repositories <i className="bi bi-arrow-up-right"></i>
          </a>
        </div>
        <div className="row g-3">
          {projects.map((project) => (
            <div className="col-12 col-md-6" key={project.number}>
              <article className="project-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <span className="project-number">{project.number}</span>
                  <span className="project-type">{project.type}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {project.stack.map((item) => (
                    <span className="tech-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <a
                  className="project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source code <i className="bi bi-arrow-up-right"></i>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;

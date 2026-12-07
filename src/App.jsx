import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

const projects = [
  {
    number: "01",
    type: "AI · Python · MCP",
    title: "Agentic AI Harness",
    description: "An experimental local agent framework exploring tool calling, MCP-style integrations and file operations with local or OpenAI-compatible models.",
    stack: ["Python", "MCP", "Ollama", "Tool Calling"],
    url: "https://github.com/smtswaraj/Agentic_Harness"
  },
  {
    number: "02",
    type: "Generative AI · RAG",
    title: "Local AI RAG Application",
    description: "A local question-answering workflow over restaurant review data, combining retrieval, embeddings and locally hosted language models.",
    stack: ["Python", "LangChain", "ChromaDB", "Ollama"],
    url: "https://github.com/smtswaraj/Build-a-Local-AI-Agent-With-Python-Ollama-LangChain-RAG-"
  },
  {
    number: "03",
    type: "Backend · Web",
    title: "Django E-commerce",
    description: "A Django-based shopping application. Explore the repository for implementation details and the available source code.",
    stack: ["Python", "Django", "SQLite"],
    url: "https://github.com/smtswaraj/Shopping_website_V2"
  },
  {
    number: "04",
    type: "Backend · API",
    title: "Django REST Framework",
    description: "Backend API development practice using Django REST Framework.",
    stack: ["Python", "Django REST Framework", "REST API"],
    url: "https://github.com/smtswaraj/django_rest_framework"
  },
  {
    number: "05",
    type: "Computer Vision",
    title: "Third Umpire Review System",
    description: "A desktop review-system project exploring video handling and a graphical interface.",
    stack: ["Python", "OpenCV", "Tkinter"],
    url: "https://github.com/smtswaraj/Drs-Review-System"
  },
  {
    number: "06",
    type: "Python Utility",
    title: "Image Background Remover",
    description: "A Python utility project for removing image backgrounds with image-processing libraries.",
    stack: ["Python", "rembg", "Pillow"],
    url: "https://github.com/smtswaraj/IMG_Bg_Remove"
  }
];

const skills = [
  ["Backend", "Python", "Django", "Django REST Framework", "Flask", "REST APIs"],
  ["Frontend", "React", "JavaScript", "Bootstrap", "HTML", "CSS"],
  ["AI & GenAI", "RAG", "LangChain", "Ollama", "Embeddings", "MCP"],
  ["Data & Tools", "MySQL", "SQL", "ChromaDB", "Git", "GitHub", "Docker"]
];

const currentYear = new Date().getFullYear();

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top glass-nav">
        <div className="container">
          <a className="navbar-brand fw-semibold" href="#home">Swaraj Nayak<span className="brand-dot">.</span></a>
          <button className="navbar-toggler" type="button" aria-controls="navLinks" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(open => !open)}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className={`collapse navbar-collapse${menuOpen ? " show" : ""}`} id="navLinks">
            <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <a className="nav-link" href="#about" onClick={() => setMenuOpen(false)}>About</a>
              <a className="nav-link" href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
              <a className="nav-link" href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
              <a className="nav-link" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
              <a className="btn btn-dark btn-sm rounded-pill px-3" href="https://github.com/smtswaraj" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>GitHub <i className="bi bi-arrow-up-right"></i></a>
            </div>
          </div>
        </div>
      </nav>

      <main id="home">
        <section className="hero-section">
          <div className="container hero-inner">
            <div className="availability"><span></span> Open to junior developer opportunities</div>
            <div className="avatar-mark" aria-label="Swaraj initials">SN</div>
            <p className="eyebrow">PYTHON · DJANGO · BACKEND · AI</p>
            <h1>Building useful<br/><span>software experiences.</span></h1>
            <p className="hero-copy">I’m Swaraj, a Python-focused developer building web applications, backend APIs and exploring local AI, RAG and agentic workflows.</p>
            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              <a className="btn btn-dark btn-lg rounded-pill px-4" href="#projects">Explore projects <i className="bi bi-arrow-down-right"></i></a>
              <a className="btn btn-outline-dark btn-lg rounded-pill px-4" href="https://www.youtube.com/@codewithswaraj6386" target="_blank" rel="noreferrer">Watch my videos <i className="bi bi-play-circle"></i></a>
            </div>
            <div className="hero-note">Independent projects · Continuous learning · Practical development</div>
          </div>
        </section>

        <section id="about" className="section-pad">
          <div className="container narrow">
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2 className="section-title">Backend thinking.<br/><span>Curiosity for what’s next.</span></h2>
            <p className="lead-copy">My primary focus is Python and Django backend development. I build personal projects to practise application development, APIs and integrations, while expanding into Generative AI through RAG, local language models and MCP-based tool workflows.</p>
            <div className="about-links">
              <a href="https://github.com/smtswaraj" target="_blank" rel="noreferrer">GitHub <i className="bi bi-arrow-up-right"></i></a>
              <a href="https://www.youtube.com/@codewithswaraj6386" target="_blank" rel="noreferrer">Code With Swaraj on YouTube <i className="bi bi-arrow-up-right"></i></a>
            </div>
          </div>
        </section>

        <section id="skills" className="section-pad skills-section">
          <div className="container">
            <p className="eyebrow">TOOLS I WORK WITH</p>
            <h2 className="section-title">My technical toolkit.</h2>
            <div className="row g-3 mt-3">
              {skills.map(([group, ...items]) => (
                <div className="col-12 col-md-6 col-lg-3" key={group}>
                  <div className="skill-card h-100">
                    <h3>{group}</h3>
                    <div className="d-flex flex-wrap gap-2">{items.map(item => <span className="skill-pill" key={item}>{item}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-pad">
          <div className="container">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
              <div><p className="eyebrow">SELECTED PERSONAL WORK</p><h2 className="section-title mb-0">Projects in practice.</h2></div>
              <a className="text-link" href="https://github.com/smtswaraj" target="_blank" rel="noreferrer">All repositories <i className="bi bi-arrow-up-right"></i></a>
            </div>
            <div className="row g-3">
              {projects.map(project => (
                <div className="col-12 col-md-6" key={project.number}>
                  <article className="project-card h-100">
                    <div className="d-flex justify-content-between align-items-center mb-4"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="d-flex flex-wrap gap-2 mb-4">{project.stack.map(s => <span className="tech-tag" key={s}>{s}</span>)}</div>
                    <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View source code <i className="bi bi-arrow-up-right"></i></a>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="youtube-band">
          <div className="container d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <div><p className="eyebrow">LEARN · BUILD · SHARE</p><h2>Code With Swaraj.</h2><p className="mb-0">Coding walkthroughs and technical learning videos.</p></div>
            <a className="btn btn-light rounded-pill px-4" href="https://www.youtube.com/@codewithswaraj6386" target="_blank" rel="noreferrer">Visit YouTube channel <i className="bi bi-arrow-up-right"></i></a>
          </div>
        </section>

        <section id="contact" className="section-pad contact-section">
          <div className="container narrow text-center">
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="section-title">Let’s build something<br/><span>useful together.</span></h2>
            <p className="lead-copy">Interested in a junior Python or Django opportunity, or want to discuss a project? Feel free to reach out.</p>
            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              <a className="btn btn-dark rounded-pill px-4" href="tel:+917978441057"><i className="bi bi-telephone"></i> Call</a>
              <a className="btn btn-outline-dark rounded-pill px-4" href="https://wa.me/917978441057" target="_blank" rel="noreferrer"><i className="bi bi-whatsapp"></i> WhatsApp</a>
              <a className="btn btn-outline-dark rounded-pill px-4" href="https://github.com/smtswaraj" target="_blank" rel="noreferrer"><i className="bi bi-github"></i> GitHub</a>
            </div>
          </div>
        </section>
      </main>
      <footer><div className="container d-flex flex-column flex-md-row justify-content-between gap-2"><span>© {currentYear} Swaraj Nayak</span><span>Designed with clarity and purpose.</span></div></footer>
    </>
  );
}

export default App;
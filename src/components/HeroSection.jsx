function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-inner">
        <div className="availability">
          <span></span> Open to junior developer opportunities
        </div>
        <div className="avatar-mark" aria-label="Swaraj initials">
          SN
        </div>
        <p className="eyebrow">PYTHON · DJANGO · BACKEND · AI</p>
        <h1>
          Building useful
          <br />
          <span>software experiences.</span>
        </h1>
        <p className="hero-copy">
          I’m Swaraj, a Python-focused developer building web applications,
          backend APIs and exploring local AI, RAG and agentic workflows.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
          <a className="btn btn-dark btn-lg rounded-pill px-4" href="#projects">
            Explore projects <i className="bi bi-arrow-down-right"></i>
          </a>
          <a
            className="btn btn-outline-dark btn-lg rounded-pill px-4"
            href="https://www.youtube.com/@codewithswaraj6386"
            target="_blank"
            rel="noreferrer"
          >
            Watch my videos <i className="bi bi-play-circle"></i>
          </a>
        </div>
        <div className="hero-note">
          Independent projects · Continuous learning · Practical development
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

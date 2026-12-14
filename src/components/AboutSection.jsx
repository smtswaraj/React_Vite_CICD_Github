function AboutSection() {
  return (
    <section id="about" className="section-pad">
      <div className="container narrow">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2 className="section-title">
          Backend thinking.
          <br />
          <span>Curiosity for what’s next.</span>
        </h2>
        <p className="lead-copy">
          With 6+ years of experience in software development, my primary focus
          is Python and Django backend engineering. I build reliable
          applications, APIs and integrations, while expanding into Generative
          AI through RAG, local language models and MCP-based tool workflows.
        </p>
        <div className="about-links">
          <a href="https://github.com/smtswaraj" target="_blank" rel="noreferrer">
            GitHub <i className="bi bi-arrow-up-right"></i>
          </a>
          <a
            href="https://www.youtube.com/@codewithswaraj6386"
            target="_blank"
            rel="noreferrer"
          >
            Code With Swaraj on YouTube <i className="bi bi-arrow-up-right"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

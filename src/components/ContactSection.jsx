function ContactSection() {
  return (
    <section id="contact" className="section-pad contact-section">
      <div className="container narrow text-center">
        <p className="eyebrow">GET IN TOUCH</p>
        <h2 className="section-title">
          Let’s build something
          <br />
          <span>useful together.</span>
        </h2>
        <p className="lead-copy">
          Looking for an experienced Python or Django developer with 6+ years
          of experience, or want to discuss a project? Feel free to reach out.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
          <a className="btn btn-dark rounded-pill px-4" href="tel:+917978441057">
            <i className="bi bi-telephone"></i> Call
          </a>
          <a
            className="btn btn-outline-dark rounded-pill px-4"
            href="https://wa.me/917978441057"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-whatsapp"></i> WhatsApp
          </a>
          <a
            className="btn btn-outline-dark rounded-pill px-4"
            href="https://github.com/smtswaraj"
            target="_blank"
            rel="noreferrer"
          >
            <i className="bi bi-github"></i> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

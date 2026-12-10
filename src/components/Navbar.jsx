import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-lg fixed-top glass-nav">
      <div className="container">
        <a className="navbar-brand fw-semibold" href="#home">
          Swaraj NayakK<span className="brand-dot">.</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navLinks"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse${menuOpen ? " show" : ""}`}
          id="navLinks"
        >
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <a className="nav-link" href="#about" onClick={closeMenu}>
              About
            </a>
            <a className="nav-link" href="#skills" onClick={closeMenu}>
              Skills
            </a>
            <a className="nav-link" href="#projects" onClick={closeMenu}>
              Projects
            </a>
            <a className="nav-link" href="#contact" onClick={closeMenu}>
              Contact
            </a>
            <a
              className="btn btn-dark btn-sm rounded-pill px-3"
              href="https://github.com/smtswaraj"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              GitHub <i className="bi bi-arrow-up-right"></i>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

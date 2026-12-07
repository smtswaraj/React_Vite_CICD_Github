const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer>
      <div className="container d-flex flex-column flex-md-row justify-content-between gap-2">
        <span>© {currentYear} Swaraj Nayak</span>
        <span>Designed with clarity and purpose.</span>
      </div>
    </footer>
  );
}

export default Footer;

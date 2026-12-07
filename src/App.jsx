import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";
import AboutSection from "./components/AboutSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection.jsx";
import Navbar from "./components/Navbar.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import SkillsSection from "./components/SkillsSection.jsx";
import YoutubeBand from "./components/YoutubeBand.jsx";

function App() {
  return (
    <>
      <Navbar />
      <main id="home">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <YoutubeBand />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;

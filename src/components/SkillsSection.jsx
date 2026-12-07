import { skills } from "../data/portfolioData.js";

function SkillsSection() {
  return (
    <section id="skills" className="section-pad skills-section">
      <div className="container">
        <p className="eyebrow">TOOLS I WORK WITH</p>
        <h2 className="section-title">My technical toolkit.</h2>
        <div className="row g-3 mt-3">
          {skills.map(([group, ...items]) => (
            <div className="col-12 col-md-6 col-lg-3" key={group}>
              <div className="skill-card h-100">
                <h3>{group}</h3>
                <div className="d-flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;

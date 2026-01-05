import { useEffect } from "react";

function Skills() {
  useEffect(() => {
    const cards = document.querySelectorAll(".skill-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            entry.target.style.transitionDelay = `${index * 0.12}s`;
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      className="section fade skills-section section-bg skills-section"
    >
      <div className="section-content">
        <h2 className="section-title">Skills & Expertise</h2>

        <div className="skills-grid">
          <div className="skill-card">Video Editing</div>
          <div className="skill-card">Color Grading</div>
          <div className="skill-card">Beat Sync</div>
          <div className="skill-card">Cinematic Transitions</div>
          <div className="skill-card">Sound Design</div>
          <div className="skill-card">Visual Storytelling</div>
        </div>
      </div>
    </section>
  );
}

export default Skills;



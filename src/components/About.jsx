import { useEffect } from "react";
import aboutImg from "../assets/about.jpg";

function About() {
  useEffect(() => {
    const section = document.querySelector("#about");

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("show");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      className="section fade section-bg about-section"
    >
      <div className="section-content">
        <div className="about-wrapper">

          {/* TEXT */}
          <div className="about-content">
            <h2 className="section-title">About Me</h2>

            <p className="about-quote">
              “Every frame should feel intentional.”
            </p>

            <p className="about-text">
              I’m a creative video editor driven by cinematic storytelling,
              rhythm, and visual emotion. My work focuses on crafting edits
              that feel immersive, timeless, and deeply human.
            </p>

            <p className="about-text muted">
              From social media reels to event highlights and promotional films,
              I draw inspiration from photography and cinema to create narratives
              that connect and linger.
            </p>
          </div>

          {/* IMAGE */}
          <div className="about-image">
            <img
              src={aboutImg}
              alt="Portrait of Hithesh"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;